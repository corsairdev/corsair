import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { CashfreeContext } from './index';

const event = z.object({
	type: z.string().regex(/^[a-zA-Z0-9_.-]+$/),
	event_time: z.string().min(1),
});
function header(req: Pick<RawWebhookRequest, 'headers'>, key: string) {
	const matches = Object.entries(req.headers).filter(
		([k]) => k.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}
export function match(req: RawWebhookRequest) {
	if (
		!header(req, 'x-webhook-signature') ||
		!header(req, 'x-webhook-timestamp')
	)
		return false;
	try {
		const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
		return event.safeParse(body).success;
	} catch {
		return false;
	}
}
function equal(a: string, b: string) {
	const x = Buffer.from(a),
		y = Buffer.from(b);
	return x.length === y.length && timingSafeEqual(x, y);
}
function verify(req: WebhookRequest, secret: string) {
	const ts = header(req, 'x-webhook-timestamp');
	if (!ts || !/^\d{10}(?:\d{3})?$/.test(ts)) return false;
	const time = Number(ts) * (ts.length === 10 ? 1000 : 1);
	if (Math.abs(Date.now() - time) > 300000) return false;
	// The authenticated envelope includes the original provider timestamp.
	if (req.hubVerified === true) return true;
	const raw = req.rawBody,
		signature = header(req, 'x-webhook-signature');
	if (!secret || !signature || !raw || signature.length > 2048) return false;
	return equal(
		signature,
		createHmac('sha256', secret)
			.update(ts + raw)
			.digest('base64'),
	);
}
const receive: CorsairWebhook<
	CashfreeContext,
	unknown,
	z.output<typeof event>
> = {
	match,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Cashfree webhook',
		};
		if (!req.rawBody || !verify(req, ctx.key)) return invalid;
		try {
			const result = event.safeParse(JSON.parse(req.rawBody));
			if (result.success) return { success: true, data: result.data };
		} catch {
			return invalid;
		}
		return invalid;
	},
};
export const webhooks = { events: { receive } };
export const webhookSchemas = { 'events.receive': { response: event } };
