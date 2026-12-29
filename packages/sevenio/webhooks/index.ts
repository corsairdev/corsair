import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { SevenIoContext, SevenIoPluginOptions } from '../index';

const receipt = z.object({
	webhook_event: z.enum([
		'sms_mo',
		'dlr',
		'hlr',
		'rcs',
		'tracking',
		'voice_call',
		'voice_dtmf',
		'voice_status',
		'wa_mo',
	]),
	webhook_timestamp: z.string().min(1),
});
export const sevenioWebhookSchemas = {
	'events.received': {
		payload: receipt,
		response: receipt,
		description: 'A signed seven.io notification arrived.',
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
	request: Pick<WebhookRequest, 'headers' | 'rawBody'> & { url?: string },
	secret: string,
) {
	const sig = header(request.headers, 'x-signature'),
		time = header(request.headers, 'x-timestamp'),
		nonce = header(request.headers, 'x-nonce');
	if (
		!sig ||
		!/^[a-f0-9]{64}$/.test(sig) ||
		!time ||
		!/^\d{10}$/.test(time) ||
		Math.abs(Math.floor(Date.now() / 1000) - Number(time)) > 30 ||
		!nonce ||
		!/^[A-Za-z0-9]{32}$/.test(nonce) ||
		!secret?.trim() ||
		!request.rawBody ||
		!request.url?.startsWith('https://')
	)
		return false;
	const digest = createHash('md5').update(request.rawBody).digest('hex');
	const expected = createHmac('sha256', secret)
		.update([time, nonce, 'POST', request.url, digest].join('\n'))
		.digest();
	return timingSafeEqual(expected, Buffer.from(sig, 'hex'));
}
export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'x-signature') && actionOf(request.body) !== null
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
): CorsairWebhook<SevenIoContext, T, T> {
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

export const sevenioWebhooks = {
	events: { received: receiver('events.received', receipt) },
};
type DeliveryResult<T> = BeforeHookResult<SevenIoContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<SevenIoContext, T, T>,
	hooks?: {
		before?: (
			ctx: SevenIoContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: SevenIoContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: SevenIoContext, args: WebhookRequest<T>) {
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
	hooks: SevenIoPluginOptions['webhookHooks'],
): SevenIoPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		events: {
			received: guard(sevenioWebhooks.events.received, hooks.events?.received),
		},
	};
}
