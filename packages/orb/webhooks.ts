import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { OrbContext } from './index';

const event = z.object({
	id: z.string().min(1),
	type: z.string().regex(/^[a-z_]+\.[a-z_]+$/),
	created_at: z.iso.datetime({ offset: true }),
});
function header(req: Pick<RawWebhookRequest, 'headers'>, key: string) {
	const matches = Object.entries(req.headers).filter(
		([k]) => k.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}
export function match(req: RawWebhookRequest) {
	return Boolean(header(req, 'x-orb-signature'));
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
		signature = header(req, 'x-orb-signature');
	if (!secret || !signature || !raw || signature.length > 2048) return false;
	const ts = header(req, 'x-orb-timestamp');
	if (!ts) return false;
	const time = Date.parse(/Z|[+-]\d\d:\d\d$/.test(ts) ? ts : ts + 'Z');
	if (!Number.isFinite(time) || Math.abs(Date.now() - time) > 300000)
		return false;
	const expected =
		'v1=' +
		createHmac('sha256', secret)
			.update('v1:' + ts + ':' + raw)
			.digest('hex');
	// Orb signs with both secrets while a webhook secret is being rotated.
	return signature.split(' ').some((candidate) => equal(candidate, expected));
}
const receive: CorsairWebhook<OrbContext, unknown, z.output<typeof event>> = {
	match,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Orb webhook',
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
