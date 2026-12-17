import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { GoCardlessContext } from './index';

const event = z.object({
	events: z
		.array(
			z.object({
				id: z.string().min(1),
				resource_type: z.string().min(1),
				action: z.string().min(1),
				links: z
					.object({
						payment: z.string().nullish(),
						mandate: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().optional(),
			}),
		)
		.min(1),
});
function header(req: Pick<RawWebhookRequest, 'headers'>, key: string) {
	const matches = Object.entries(req.headers).filter(
		([k]) => k.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}
export function match(req: RawWebhookRequest) {
	if (!header(req, 'webhook-signature')) return false;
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
function verify(
	req: Pick<RawWebhookRequest, 'headers'> & { rawBody?: string },
	secret: string,
) {
	const raw = req.rawBody,
		signature = header(req, 'webhook-signature');
	if (!secret || !signature || !raw || signature.length > 2048) return false;
	return equal(
		signature,
		createHmac('sha256', secret).update(raw).digest('hex'),
	);
}
const receive: CorsairWebhook<
	GoCardlessContext,
	unknown,
	z.output<typeof event>
> = {
	match,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid GoCardless webhook',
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
