import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { NylasContext, NylasPluginOptions } from '../index';

const receipt = z.object({
	id: z.string().min(1),
	type: z.string().regex(/^[a-z_]+\.[a-z_]+(?:\.[a-z_]+)*$/),
	time: z.number().optional(),
});
export const nylasWebhookSchemas = {
	'events.received': {
		payload: receipt,
		response: receipt,
		description: 'A signed Nylas notification arrived.',
	},
};
type Action = 'events.received';
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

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
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	const signature = header(request.headers, 'x-nylas-signature');
	if (
		!secret?.trim() ||
		!request.rawBody ||
		!signature ||
		!/^[a-fA-F0-9]{64}$/.test(signature)
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'x-nylas-signature') &&
		actionOf(request.body) !== null
	);
}
export const webhookContract = {
	verify,
	handshake(request) {
		const value = request.query.challenge;
		if (!value || typeof value !== 'string' || request.rawBody) return null;
		return {
			status: 200,
			body: value,
			headers: { 'Content-Type': 'text/plain' },
		};
	},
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
): CorsairWebhook<NylasContext, T, T> {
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

export const nylasWebhooks = {
	events: { received: receiver('events.received', receipt) },
};
type DeliveryResult<T> = BeforeHookResult<NylasContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<NylasContext, T, T>,
	hooks?: {
		before?: (
			ctx: NylasContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: NylasContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: NylasContext, args: WebhookRequest<T>) {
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
	hooks: NylasPluginOptions['webhookHooks'],
): NylasPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		events: {
			received: guard(nylasWebhooks.events.received, hooks.events?.received),
		},
	};
}
