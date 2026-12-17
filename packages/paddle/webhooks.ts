import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { PaddleContext } from './index';

const event = z.object({
	event_id: z.string().min(1),
	event_type: z.string().regex(/^[a-z_]+\.[a-z_]+$/),
	occurred_at: z.iso.datetime({ offset: true }),
	notification_id: z.string().optional(),
});
function header(req: Pick<RawWebhookRequest, 'headers'>, key: string) {
	const matches = Object.entries(req.headers).filter(
		([k]) => k.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}
export function match(req: RawWebhookRequest) {
	return Boolean(header(req, 'paddle-signature'));
}
function equal(a: string, b: string) {
	const x = Buffer.from(a),
		y = Buffer.from(b);
	return x.length === y.length && timingSafeEqual(x, y);
}
function verify(
	req: Pick<RawWebhookRequest, 'headers'> & { rawBody?: string },
	secret: string,
) {
	const raw = req.rawBody,
		signature = header(req, 'paddle-signature');
	if (!secret || !signature || !raw || signature.length > 2048) return false;
	const parts = signature.split(';').map((part) => part.trim());
	const timestamps = parts.filter((p) => p.startsWith('ts='));
	if (timestamps.length !== 1) return false;
	const ts = timestamps[0]?.slice(3);
	if (
		!ts ||
		!/^\d{10}$/.test(ts) ||
		Math.abs(Math.floor(Date.now() / 1000) - Number(ts)) > 5
	)
		return false;
	const mac = createHmac('sha256', secret)
		.update(ts + ':' + raw)
		.digest('hex');
	return parts.some((p) => p.startsWith('h1=') && equal(mac, p.slice(3)));
}
const receive: CorsairWebhook<
	PaddleContext,
	unknown,
	z.output<typeof event>
> = {
	match,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Paddle webhook',
		};
		// Only the authenticated Hub adapter can set this flag. Direct deliveries
		// must pass the provider's signature and timestamp checks.
		if (!req.rawBody || (req.hubVerified !== true && !verify(req, ctx.key)))
			return invalid;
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
