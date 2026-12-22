import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { ZuoraContext } from './index';

const event = z.object({
	event_type: z.string().regex(/^[A-Za-z0-9_.-]{1,100}$/),
	object_id: z.string().regex(/^[A-Za-z0-9_-]{1,128}$/),
});
function header(req: Pick<RawWebhookRequest, 'headers'>, key: string) {
	const matches = Object.entries(req.headers).filter(
		([k]) => k.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}
export function match(req: RawWebhookRequest) {
	return Boolean(header(req, 'x-zuora-signature'));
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
		signature = header(req, 'x-zuora-signature');
	if (!secret || !signature || !raw || signature.length > 2048) return false;
	return equal(
		signature,
		createHmac('sha256', secret).update(raw).digest('base64'),
	);
}
const receive: CorsairWebhook<ZuoraContext, unknown, z.output<typeof event>> = {
	match,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Zuora webhook',
		};
		if (!verify(req, ctx.key) || !req.rawBody) return invalid;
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
