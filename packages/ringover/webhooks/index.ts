import { createHmac, timingSafeEqual } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { RingoverContext, RingoverPluginOptions } from '../index';

const receipt = z.object({
	resource: z.enum(['call', 'sms', 'fax', 'aftercall']),
	event: z.string().regex(/^[a-zA-Z._-]{1,90}$/),
	timestamp: z.number(),
});
export const ringoverWebhookSchemas = {
	'events.received': {
		payload: receipt,
		response: receipt,
		description: 'A signed Ringover notification arrived.',
	},
};
type Action = 'events.received';
// Webhooks arrive as text or decoded JSON. Parsing alone cannot establish the event shape.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

// Only the receipt schema can narrow an untrusted payload to a supported event.
function actionOf(body: unknown): Action | null {
	return receipt.safeParse(parseBody(body)).success ? 'events.received' : null;
}
function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (entries.length !== 1) return;
	const value = entries[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'> & { url?: string },
	secret: string,
) {
	const { rawBody, url, headers } = request;
	if (!rawBody || !url?.startsWith('https://')) return false;
	const parsed = receipt.safeParse(parseBody(rawBody));
	const keys = z
		.object({
			signingKey: z.string().min(1),
			contactKey: z.string().min(1).optional(),
		})
		.safeParse(parseBody(secret));
	if (!parsed.success || !keys.success || parsed.data.event === 'search')
		return false;
	const contact = parsed.data.event === 'contact';
	const key = contact ? keys.data.contactKey : keys.data.signingKey;
	if (!key) return false;
	const v3 = header(headers, 'x-ringover-webhook-signature-v3');
	if (v3 !== undefined) {
		const stamp = header(headers, 'x-ringover-request-signature-v3-timestamp');
		if (
			contact ||
			!stamp ||
			!/^\d{10}$/.test(stamp) ||
			Math.abs(Date.now() / 1000 - Number(stamp)) > 300 ||
			!/^[a-zA-Z0-9+/]{43}=$/.test(v3)
		)
			return false;
		const hash = createHmac('sha256', key)
			.update('POST' + url + rawBody + stamp)
			.digest();
		return timingSafeEqual(hash, Buffer.from(v3, 'base64'));
	}
	const token = header(headers, 'x-ringover-webhook-signature');
	if (!token || token.length > 1048576) return false;
	const [head, body, mac, ...extra] = token.split('.');
	if (
		!head ||
		!body ||
		!mac ||
		extra.length ||
		!/^[A-Za-z0-9_-]{86}$/.test(mac)
	)
		return false;
	const expected = createHmac('sha512', key)
		.update(head + '.' + body)
		.digest('base64url');
	if (!timingSafeEqual(Buffer.from(expected), Buffer.from(mac))) return false;
	const metadata = z
		.object({ alg: z.literal('HS512') })
		.safeParse(parseBody(Buffer.from(head, 'base64url').toString()));
	const claims = z
		.object({
			url: z.literal(url),
			payload: z.json(),
			exp: z.number().optional(),
			nbf: z.number().optional(),
		})
		.safeParse(parseBody(Buffer.from(body, 'base64url').toString()));
	if (!metadata.success || !claims.success) return false;
	const now = Date.now() / 1000;
	return (
		(claims.data.exp === undefined || claims.data.exp > now) &&
		(claims.data.nbf === undefined || claims.data.nbf <= now) &&
		isDeepStrictEqual(claims.data.payload, parseBody(rawBody))
	);
}
export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!(
			header(request.headers, 'x-ringover-webhook-signature') ||
			header(request.headers, 'x-ringover-webhook-signature-v3')
		) && actionOf(request.body) !== null
	);
}
export const webhookContract = {
	verify,
	eventName(request) {
		return actionOf(request.rawBody);
	},
} as const satisfies PluginWebhookContract;

// A one-use handoff between the guard and this receiver. Only a fresh,
// internal request can carry verification across an asynchronous caller hook.
const verified = new WeakSet<WebhookRequest>();

function receiver<T>(
	action: Action,
	schema: z.ZodType<T>,
): CorsairWebhook<RingoverContext, T, T> {
	return {
		// Hub can identify the plugin and remove the provider signature before routing.
		match: (request) => actionOf(request.body) === action,
		handler: async (ctx, request): Promise<WebhookResponse<T>> => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			// A parsed payload may differ from the signed bytes. Prefer those bytes.
			const body =
				fromHook || request.rawBody === undefined
					? request.payload
					: parseBody(request.rawBody);
			const parsed = schema.safeParse(body);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			return { success: true, data: parsed.data };
		},
	};
}

export const ringoverWebhooks = {
	events: { received: receiver('events.received', receipt) },
};
type DeliveryResult<T> = BeforeHookResult<RingoverContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<RingoverContext, T, T>,
	hooks?: {
		before?: (
			ctx: RingoverContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: RingoverContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: RingoverContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			const signingKey = ctx.key;
			const next = await before(
				{ ...ctx },
				{
					...args,
					headers: structuredClone(args.headers),
					payload: result.data,
				},
			);
			if (next.continue === false) return next;
			// Hooks can change the payload. Keep the original signed bytes, headers and Hub provenance.
			const request = { ...args, payload: next.args.payload };
			// Hub authentication does not depend on the provider signing key.
			if (args.hubVerified === true || next.ctx.key === signingKey)
				verified.add(request);
			return { ...next, args: request };
		},
	};
}

export function authenticatedHooks(
	hooks: RingoverPluginOptions['webhookHooks'],
): RingoverPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		events: {
			received: guard(ringoverWebhooks.events.received, hooks.events?.received),
		},
	};
}
