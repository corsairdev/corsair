import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { HeliconeContext } from '../index';

// Route all signed deliveries through one handler. Only the delivery category leaves the receiver.
const opaque = z.union([z.string().min(1), z.number().int()]).transform(String);
const eventSchema = z.object({
	eventType: z.string().min(1).max(128),
	deliveryId: opaque,
	resourceId: opaque,
	sessionId: opaque.optional().catch(undefined),
	promptId: opaque.optional().catch(undefined),
});
function header(headers: RawWebhookRequest['headers'], key: string) {
	const values = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const value = values[0]?.[1];
	return values.length === 1 && typeof value === 'string' ? value : undefined;
}
// Values from the wire are untrusted until the response or event schema validates them.
function parse(raw: unknown, headers?: RawWebhookRequest['headers']) {
	try {
		if (!raw || (typeof raw !== 'object' && typeof raw !== 'string')) return;
		const body = typeof raw === 'string' ? JSON.parse(raw) : raw;
		const data = {
			sessionId: body?.session_id,
			promptId: body?.prompt_id,
			eventType: 'request',
			resourceId: body?.request_id,
			deliveryId: body?.request_id,
		};
		return eventSchema.safeParse(data).data;
	} catch {
		return undefined;
	}
}
export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'helicone-signature') && parse(req.body, req.headers),
	);
}
function verify(
	req: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const raw = req.rawBody;
	const sig = header(req.headers, 'helicone-signature');
	if (!secret?.trim() || !raw || !sig || !parse(raw, req.headers)) return false;

	if (!/^[0-9a-f]{64}$/i.test(sig)) return false;
	return timingSafeEqual(
		Buffer.from(sig, 'hex'),
		createHmac('sha256', secret).update(raw).digest(),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName: (req) =>
		parse(req.rawBody, req.headers) ? 'events.received' : null,
};
const received: CorsairWebhook<
	HeliconeContext,
	unknown,
	z.output<typeof eventSchema>
> = {
	match,
	handler: async (ctx, req) => {
		if (req.hubVerified !== true && !verify(req, ctx.key))
			return { success: false, statusCode: 401, error: 'Invalid signature' };
		const data = parse(req.rawBody ?? req.payload, req.headers);
		if (!data)
			return { success: false, statusCode: 400, error: 'Invalid event' };
		return { success: true, data };
	},
};
export const webhooks = { events: { received } };
export const webhookSchemas = {
	'events.received': {
		payload: z.looseObject({
			request_id: opaque,
			session_id: opaque.optional().catch(undefined),
			prompt_id: opaque.optional().catch(undefined),
		}),
		response: eventSchema,
		description: 'Signed Helicone delivery. Customer content is omitted.',
	},
};

import type { HeliconePluginOptions } from '../index';

type Hooks = HeliconePluginOptions['webhookHooks'];
export function protectHooks(hooks: Hooks): Hooks {
	const handler = hooks?.events?.received;
	const before = handler?.before;
	if (!before) return hooks;
	return {
		events: {
			received: {
				...handler,
				before(ctx, request) {
					if (
						(request.hubVerified || verify(request, ctx.key)) &&
						parse(request.rawBody ?? request.payload, request.headers)
					)
						return before(ctx, request);
					return { ctx, args: request, continue: true as const };
				},
			},
		},
	};
}
