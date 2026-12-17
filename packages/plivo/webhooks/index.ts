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
import type { PlivoContext, PlivoPluginOptions } from '../index';

const status = z.object({
	CallUUID: z.string().uuid(),
	CallStatus: z.enum([
		'ringing',
		'in-progress',
		'completed',
		'busy',
		'failed',
		'timeout',
		'no-answer',
		'cancel',
		'canceled',
	]),
});
// Messaging V2 authenticates only the callback URI and nonce. No payload field
// (including the message ID, sender or delivery state) is authenticated.
const receipt = z.object({}).transform(() => ({ received: true as const }));
export const plivoWebhookSchemas = {
	'messages.notification': {
		payload: receipt,
		response: receipt,
		description:
			'A messaging callback reached the registered URL. Its content is unsigned.',
	},
	'calls.status': {
		payload: status,
		response: status,
		description: 'A call changed status.',
	},
};
type Action = keyof typeof plivoWebhookSchemas;
function parseBody(body: unknown) {
	if (typeof body !== 'string') return body;
	return Object.fromEntries(new URLSearchParams(body));
}
function actionOf(body: unknown): Action | null {
	const data = parseBody(body);
	if (status.safeParse(data).success) return 'calls.status';
	if (
		z
			.object({
				MessageUUID: z.string().min(1),
				CallUUID: z.never().optional(),
				CallStatus: z.never().optional(),
			})
			.safeParse(data).success
	)
		return 'messages.notification';
	return null;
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
	if (
		!request.url?.startsWith('https://') ||
		!secret?.trim() ||
		!request.rawBody ||
		request.rawBody.length > 131072
	)
		return false;
	const action = actionOf(request.rawBody);
	if (!action) return false;
	const version = action === 'calls.status' ? 'v3' : 'v2';
	const signature = header(request.headers, 'x-plivo-signature-' + version);
	const nonce = header(
		request.headers,
		'x-plivo-signature-' + version + '-nonce',
	);
	if (!signature || !nonce) return false;
	if (version === 'v2') {
		if (!/^[A-Za-z0-9+/]{43}=$/.test(signature)) return false;
		const expected = createHmac('sha256', secret)
			.update(request.url.split('?')[0]!)
			.update(nonce)
			.digest();
		return timingSafeEqual(expected, Buffer.from(signature, 'base64'));
	}
	const fields = new URLSearchParams(request.rawBody);
	if (new Set(fields.keys()).size !== fields.size) return false;
	fields.sort();
	const mac = createHmac('sha256', secret).update(request.url);
	for (const [name, value] of fields) mac.update(name).update(value);
	const expected = mac.update(nonce).digest();
	return signature.split(',').some((part) => {
		if (!/^[A-Za-z0-9+/]{43}=$/.test(part.trim())) return false;
		return timingSafeEqual(expected, Buffer.from(part.trim(), 'base64'));
	});
}
export function matchWebhook(request: RawWebhookRequest) {
	const action = actionOf(request.body);
	return (
		action !== null &&
		!!header(
			request.headers,
			action === 'calls.status'
				? 'x-plivo-signature-v3'
				: 'x-plivo-signature-v2',
		)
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
): CorsairWebhook<PlivoContext, T, T> {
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
			if (!fromHook && actionOf(body) !== action)
				return {
					success: false,
					statusCode: 400,
					error: 'Unexpected webhook type',
				};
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

export const plivoWebhooks = {
	messages: { notification: receiver('messages.notification', receipt) },
	calls: { status: receiver('calls.status', status) },
};
type DeliveryResult<T> = BeforeHookResult<PlivoContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<PlivoContext, T, T>,
	hooks?: {
		before?: (
			ctx: PlivoContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: PlivoContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: PlivoContext, args: WebhookRequest<T>) {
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
	hooks: PlivoPluginOptions['webhookHooks'],
): PlivoPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		messages: {
			notification: guard(
				plivoWebhooks.messages.notification,
				hooks.messages?.notification,
			),
		},
		calls: { status: guard(plivoWebhooks.calls.status, hooks.calls?.status) },
	};
}
