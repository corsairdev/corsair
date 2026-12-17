import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { RecurlyContext } from './index';

const event = z.object({
	object_type: z.string().min(1),
	event_type: z.string().min(1),
	event_time: z.iso.datetime({ offset: true }),
	id: z.string().optional(),
});
function header(req: Pick<RawWebhookRequest, 'headers'>, key: string) {
	const matches = Object.entries(req.headers).filter(
		([k]) => k.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}
export function match(req: RawWebhookRequest) {
	return Boolean(header(req, 'recurly-signature'));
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
		signature = header(req, 'recurly-signature');
	if (!secret || !signature || !raw || signature.length > 2048) return false;
	const [ts, ...macs] = signature.split(',');
	if (
		!ts ||
		!/^\d{10}$/.test(ts) ||
		Math.abs(Math.floor(Date.now() / 1000) - Number(ts)) > 300 ||
		macs.some((mac) => !/^[a-f0-9]{64}$/.test(mac))
	)
		return false;
	const mac = createHmac('sha256', secret)
		.update(ts + '.' + raw)
		.digest('hex');
	return macs.filter((value) => equal(mac, value)).length === 1;
}
const receive: CorsairWebhook<
	RecurlyContext,
	unknown,
	z.output<typeof event>
> = {
	match,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Recurly webhook',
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
