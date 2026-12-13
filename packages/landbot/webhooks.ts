import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { LandbotContext } from './index';

const payload = z.object({
	messages: z.tuple([
		z.object({
			type: z.string().min(1),
			timestamp: z.number(),
			channel: z.object({ id: z.int().positive() }),
			customer: z.object({ id: z.int().positive() }),
			_raw: z.object({ uuid: z.string().nullish() }).nullish(),
		}),
	]),
});
function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}
// Adapters may supply raw text or unvalidated JSON. Check the shape before dispatch.
function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function matchTenant({ body }: RawWebhookRequest) {
	const event = payload.safeParse(decode(body));
	return event.success
		? {
				linkType: 'webhook_id',
				externalId: String(event.data.messages[0].channel.id),
			}
		: null;
}
function authorized(
	headers: RawWebhookRequest['headers'],
	secret: string,
	_raw?: string,
) {
	const token = header(headers, 'authorization');
	if (!secret || !token || !/^[!-~]+$/.test(secret)) return false;
	const actual = Buffer.from(token);
	const expected = Buffer.from('Token ' + secret);
	return actual.length === expected.length && timingSafeEqual(actual, expected);
}
// The adapter can deliver arbitrary JSON or raw text. Validate it before exposing a typed event.
type Delivery = CorsairWebhook<
	LandbotContext,
	unknown,
	z.infer<typeof payload>
>;
type DeliveryContext = {
	key: string;
	keys: Pick<NonNullable<LandbotContext['keys']>, 'get_webhook_id'>;
};

export async function handle(
	ctx: DeliveryContext,
	request: Parameters<Delivery['handler']>[1],
): ReturnType<Delivery['handler']> {
	if (
		request.hubVerified !== true &&
		!authorized(request.headers, ctx.key, request.rawBody)
	)
		return { success: false, statusCode: 401 };
	const event = payload.safeParse(decode(request.rawBody ?? request.payload));
	if (!event.success) return { success: false, statusCode: 400 };
	if (
		String(event.data.messages[0].channel.id) !==
		(await ctx.keys?.get_webhook_id?.())
	)
		return { success: false, statusCode: 401 };
	return { success: true, statusCode: 200, data: event.data };
}
const received: Delivery = {
	match: (request) => !!matchTenant(request),
	handler: handle,
};
export const webhooks = { events: { received } };
export const webhookSchemas = {
	'events.received': {
		payload,
		description:
			'Receive Platform message metadata after token and channel checks.',
	},
};
