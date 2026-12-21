import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { VantaContext } from '../index';

// Route all signed deliveries through one handler. Only the delivery category leaves the receiver.
const eventSchema = z.object({ kind: z.literal('notification') });
function header(headers: RawWebhookRequest['headers'], key: string) {
	const values = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const value = values[0]?.[1];
	return values.length === 1 && typeof value === 'string' ? value : undefined;
}
function parse(raw: unknown) {
	try {
		const body = typeof raw === 'string' ? JSON.parse(raw) : raw;
		return body &&
			typeof body === 'object' &&
			!Array.isArray(body) &&
			Object.keys(body).length
			? { kind: 'notification' as const }
			: undefined;
	} catch {
		return undefined;
	}
}
export function match(req: RawWebhookRequest) {
	return Boolean(header(req.headers, 'svix-signature') && parse(req.body));
}
function verify(
	req: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const raw = req.rawBody;
	const sig = header(req.headers, 'svix-signature');
	if (!secret?.trim() || !raw || !sig || !parse(raw)) return false;

	const id = header(req.headers, 'svix-id');
	const ts = header(req.headers, 'svix-timestamp');
	if (
		!id ||
		!ts ||
		!/^\d{10}$/.test(ts) ||
		Math.abs(Math.floor(Date.now() / 1000) - Number(ts)) > 300
	)
		return false;
	const key = Buffer.from(secret.replace(/^whsec_/, ''), 'base64');
	if (!key.length) return false;
	const expected = createHmac('sha256', key)
		.update(id + '.' + ts + '.' + raw)
		.digest('base64');
	return sig
		.split(' ')
		.some(
			(part) =>
				part.startsWith('v1,') &&
				Buffer.byteLength(part.slice(3)) === expected.length &&
				timingSafeEqual(Buffer.from(expected), Buffer.from(part.slice(3))),
		);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName: (req) => (parse(req.rawBody) ? 'events.received' : null),
};
const received: CorsairWebhook<
	VantaContext,
	unknown,
	z.output<typeof eventSchema>
> = {
	match,
	handler: async (ctx, req) => {
		if (req.hubVerified !== true && !verify(req, ctx.key))
			return { success: false, statusCode: 401, error: 'Invalid signature' };
		const data = parse(req.rawBody ?? req.payload);
		if (!data)
			return { success: false, statusCode: 400, error: 'Invalid event' };
		return { success: true, data };
	},
};
export const webhooks = { events: { received } };
export const webhookSchemas = {
	'events.received': {
		payload: eventSchema,
		response: eventSchema,
		description: 'Signed Vanta delivery. Customer content is omitted.',
	},
};
