import {
	createHash,
	createPublicKey,
	verify as verifySignature,
} from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { MailChannelsContext, MailChannelsPluginOptions } from '../index';

const receipt = z
	.array(
		z.object({
			event: z.string().regex(/^[a-zA-Z_-]{1,60}$/),
			timestamp: z.number().int(),
		}),
	)
	.min(1);
export const mailchannelsWebhookSchemas = {
	'events.received': {
		payload: receipt,
		response: receipt,
		description: 'An authenticated batch of MailChannels events.',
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

// Accept only the documented single-component signature profile. The signing
// key is shared by customers, so every event must also match this account.
function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	const input = header(request.headers, 'signature-input');
	const digest = header(request.headers, 'content-digest');
	const signature = header(request.headers, 'signature');
	const raw = request.rawBody;
	if (
		!input ||
		!digest ||
		!signature ||
		!raw ||
		input.length > 512 ||
		signature.length > 256
	)
		return false;
	const params =
		/^([a-z0-9_-]+)=(\("content-digest"\);created=(\d{10});alg="ed25519";keyid="([A-Za-z0-9_.-]+)")$/.exec(
			input,
		);
	const signed = /^([a-z0-9_-]+)=:([A-Za-z0-9+/]{86}==):$/.exec(signature);
	if (
		!params ||
		!signed ||
		signed[1] !== params[1] ||
		Math.abs(Date.now() / 1000 - Number(params[3])) > 300
	)
		return false;
	if (
		digest !==
		'sha-256=:' + createHash('sha256').update(raw).digest('base64') + ':'
	)
		return false;
	try {
		const config = z
			.object({
				keyId: z.string(),
				publicKey: z.string(),
				customerHandle: z.string().min(1),
			})
			.parse(JSON.parse(secret));
		if (config.keyId !== params[4]) return false;
		const key = createPublicKey(config.publicKey);
		const canonical =
			'"content-digest": ' + digest + '\n"@signature-params": ' + params[2];
		if (
			key.asymmetricKeyType !== 'ed25519' ||
			!verifySignature(
				null,
				Buffer.from(canonical),
				key,
				Buffer.from(signed[2]!, 'base64'),
			)
		)
			return false;
		return z
			.array(z.object({ customer_handle: z.literal(config.customerHandle) }))
			.min(1)
			.safeParse(parseBody(raw)).success;
	} catch {
		return false;
	}
}
export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'signature-input') &&
		actionOf(request.body) !== null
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
): CorsairWebhook<MailChannelsContext, T, T> {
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

export const mailchannelsWebhooks = {
	events: { received: receiver('events.received', receipt) },
};
type DeliveryResult<T> = BeforeHookResult<
	MailChannelsContext,
	WebhookRequest<T>
>;

function guard<T>(
	receiver: CorsairWebhook<MailChannelsContext, T, T>,
	hooks?: {
		before?: (
			ctx: MailChannelsContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: MailChannelsContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: MailChannelsContext, args: WebhookRequest<T>) {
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
	hooks: MailChannelsPluginOptions['webhookHooks'],
): MailChannelsPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		events: {
			received: guard(
				mailchannelsWebhooks.events.received,
				hooks.events?.received,
			),
		},
	};
}
