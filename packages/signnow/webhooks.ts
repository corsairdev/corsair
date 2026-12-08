import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader, readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { SignNowContext } from './index';
import { signNowEvents } from './webhook-events';

type EventName = keyof typeof signNowEvents;
function schemaFor<T extends EventName>(name: T) {
	return z
		.object({
			meta: z
				.object({
					event: z.literal(signNowEvents[name]),
					timestamp: z.number().nullish(),
					environment: z.string().nullish(),
					callback_url: z.string().nullish(),
					access_token: z.string().nullish(),
					initiator_id: z.string().nullish(),
					metadata: z
						.union([z.record(z.string(), z.unknown()), z.tuple([])])
						.nullish(),
				})
				.passthrough(),
			content: z.record(z.string(), z.unknown()).nullish(),
		})
		.passthrough();
}
type Payload = z.output<ReturnType<typeof schemaFor>>;

function readMeta(request: RawWebhookRequest): Record<string, unknown> | null {
	const meta = readBodyRecord(request)?.meta;
	return meta && typeof meta === 'object' && !Array.isArray(meta)
		? (meta as Record<string, unknown>)
		: null;
}

export function matchSignNowTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const callback = readMeta(request)?.callback_url;
	if (typeof callback !== 'string' || !URL.canParse(callback)) return null;
	const url = new URL(callback);
	const id = url.searchParams.get('subscription_id');
	return url.protocol === 'https:' && id
		? { linkType: 'signnow_subscription_id', externalId: id }
		: null;
}

export function verifySignNowDelivery(
	secret: string,
	rawBody: string,
	signature: string,
): boolean {
	if (!secret || !/^[A-Za-z0-9+/]{43}=$/.test(signature)) return false;
	const digest = createHmac('sha256', secret).update(rawBody).digest();
	return timingSafeEqual(digest, Buffer.from(signature, 'base64'));
}

function webhookFor(
	name: EventName,
): CorsairWebhook<SignNowContext, Payload, Payload> {
	const schema = schemaFor(name);
	return {
		match: (request) => readMeta(request)?.event === signNowEvents[name],
		handler: async (ctx, request) => {
			const signature = getHeader(request.headers, 'x-signnow-signature');
			if (
				!request.hubVerified &&
				(!request.rawBody ||
					!signature ||
					!verifySignNowDelivery(ctx.key, request.rawBody, signature))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid SignNow webhook signature',
				};
			}
			const result = schema.safeParse(request.payload);
			if (!result.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid SignNow webhook field ${result.error.issues[0]?.path.join('.') || 'payload'}`,
				};
			}
			const { access_token: _token, callback_url, ...meta } = result.data.meta;
			const safeCallback = callback_url?.split(/[?#]/, 1)[0] ?? callback_url;
			// Core returns the original parsed envelope alongside the handler result.
			// Mutate only the sensitive metadata after checking the signed raw bytes.
			const receivedMeta = readMeta({
				headers: request.headers,
				body: request.payload,
			});
			if (receivedMeta) {
				Reflect.deleteProperty(receivedMeta, 'access_token');
				if (typeof callback_url === 'string')
					receivedMeta.callback_url = safeCallback;
			}
			return {
				success: true,
				data: {
					...result.data,
					meta: { ...meta, callback_url: safeCallback },
				},
			};
		},
	};
}

const events = Object.keys(signNowEvents) as EventName[];
export const signNowWebhooks = Object.fromEntries(
	events.map((name) => [name, webhookFor(name)]),
) as Record<EventName, ReturnType<typeof webhookFor>>;
export const signNowWebhookSchemas = Object.fromEntries(
	events.map((name) => [
		name,
		{
			description: `SignNow ${signNowEvents[name]} events.`,
			payload: schemaFor(name),
		},
	]),
);
