import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { AirwallexContext } from './index';

const event = z.object({
	name: z.string().regex(/^[a-zA-Z0-9_.-]+$/),
	id: z.string().min(1),
	created_at: z.string().optional(),
});
function header(req: Pick<RawWebhookRequest, 'headers'>, key: string) {
	const matches = Object.entries(req.headers).filter(
		([k]) => k.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}
export function match(req: RawWebhookRequest) {
	return (
		Boolean(header(req, 'x-signature')) &&
		/^\d{13}$/.test(header(req, 'x-timestamp') ?? '')
	);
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
		signature = header(req, 'x-signature');
	if (!secret || !signature || !raw || signature.length > 2048) return false;
	const ts = header(req, 'x-timestamp');
	if (!ts || !/^\d{13}$/.test(ts) || Math.abs(Date.now() - Number(ts)) > 300000)
		return false;
	return equal(
		signature,
		createHmac('sha256', secret)
			.update(ts + raw)
			.digest('hex'),
	);
}
const receive: CorsairWebhook<
	AirwallexContext,
	unknown,
	z.output<typeof event>
> = {
	match,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Airwallex webhook',
		};
		// Core sets hubVerified only after authenticating the tunnel envelope.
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
