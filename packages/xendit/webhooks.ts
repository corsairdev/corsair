import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { XenditContext } from './index';

const event = z.object({
	event: z.string().regex(/^[a-zA-Z0-9_.-]+$/),
	created: z.string().optional(),
	data: z
		.object({ payment_id: z.string().optional(), id: z.string().optional() })
		.optional(),
});
function header(req: Pick<RawWebhookRequest, 'headers'>, key: string) {
	const matches = Object.entries(req.headers).filter(
		([k]) => k.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}
export function match(req: RawWebhookRequest) {
	return Boolean(header(req, 'x-callback-token'));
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
		signature = header(req, 'x-callback-token');
	if (!secret || !signature || !raw || signature.length > 2048) return false;
	return equal(signature, secret);
}
const receive: CorsairWebhook<
	XenditContext,
	unknown,
	z.output<typeof event>
> = {
	match,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Xendit webhook',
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
