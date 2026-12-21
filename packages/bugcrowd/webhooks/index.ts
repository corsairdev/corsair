import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { BugcrowdContext } from '../index';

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
	return Boolean(header(req.headers, 'x-bugcrowd-digest') && parse(req.body));
}
function verify(
	req: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const raw = req.rawBody;
	const sig = header(req.headers, 'x-bugcrowd-digest');
	if (!secret?.trim() || !raw || !sig || !parse(raw)) return false;

	if (!/^sha256=[0-9a-f]{64}$/i.test(sig)) return false;
	return timingSafeEqual(
		Buffer.from(sig.slice(7), 'hex'),
		createHmac('sha256', secret).update(raw).digest(),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName: (req) => (parse(req.rawBody) ? 'events.received' : null),
};
const received: CorsairWebhook<
	BugcrowdContext,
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
		description: 'Signed Bugcrowd delivery. Customer content is omitted.',
	},
};
