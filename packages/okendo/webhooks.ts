import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { OkendoContext } from './index';

const event = z.object({
	resourceType: z.enum([
		'review',
		'survey_response',
		'quiz_response',
		'loyalty_customer',
		'loyalty_adjustment_transaction',
		'loyalty_earning_transaction',
		'loyalty_redemption_transaction',
	]),
	topic: z.enum(['create', 'update', 'delete']),
	sequenceNumber: z.string().regex(/^\d+$/),
	messageId: z.string().regex(/^msg_[a-zA-Z0-9]+$/),
});
const envelope = event.extend({
	resource: z.object({ subscriberId: z.string().min(1).optional() }),
});
function header(headers: RawWebhookRequest['headers'], name: string) {
	const values = Object.entries(headers).filter(
		([k]) => k.toLowerCase() === 'svix-' + name,
	);
	const value = values[0]?.[1];
	return values.length === 1 && typeof value === 'string' ? value : '';
}
export function match(req: RawWebhookRequest) {
	return (
		Boolean(header(req.headers, 'signature')) &&
		Boolean(header(req.headers, 'id')) &&
		JSON.stringify(req.body ?? '').includes('resourceType')
	);
}
const receive: CorsairWebhook<
	OkendoContext,
	unknown,
	z.output<typeof event>
> = {
	match,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Okendo delivery',
		};
		const [user, secret] = ctx.key.split('\n');
		const id = header(req.headers, 'id'),
			time = header(req.headers, 'timestamp'),
			signature = header(req.headers, 'signature');
		if (
			!user ||
			!secret ||
			!/^whsec_[a-zA-Z0-9+/]{16,}={0,2}$/.test(secret) ||
			!req.rawBody ||
			!id ||
			!/^\d{10}$/.test(time) ||
			Math.abs(Math.floor(Date.now() / 1000) - Number(time)) > 300
		)
			return invalid;
		const digest = createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
			.update(id + '.' + time + '.' + req.rawBody)
			.digest();
		if (
			!signature
				.split(' ')
				.some(
					(s) =>
						/^v1,[a-zA-Z0-9+/]{43}=$/.test(s) &&
						timingSafeEqual(digest, Buffer.from(s.slice(3), 'base64')),
				)
		)
			return invalid;
		try {
			const body = envelope.safeParse({
				...JSON.parse(req.rawBody),
				messageId: id,
			});
			if (
				!body.success ||
				(body.data.resource.subscriberId !== undefined &&
					body.data.resource.subscriberId !== user)
			)
				return invalid;
			return { success: true, data: event.parse(body.data) };
		} catch {
			return invalid;
		}
	},
};
export const webhooks = { events: { receive } };
export const webhookSchemas = { 'events.receive': { response: event } };
