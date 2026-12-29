import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { BugcrowdContext } from '../index';

// Route all signed deliveries through one handler. Only the delivery category leaves the receiver.
const opaque = z.union([z.string().min(1), z.number().int()]).transform(String);
const eventSchema = z.object({
	eventType: z.string().min(1).max(128),
	deliveryId: opaque,
	resourceId: opaque,
	submissionId: opaque.optional().catch(undefined),
	programId: opaque.optional().catch(undefined),
	organizationId: opaque.optional().catch(undefined),
	actorId: opaque.optional().catch(undefined),
	blockerId: opaque.optional().catch(undefined),
	targetId: opaque.optional().catch(undefined),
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
		const event = body?.data;
		if (
			event?.type !== 'event' ||
			![
				'blocker.created',
				'blocker.updated',
				'submission.created',
				'submission.updated',
			].includes(event.attributes?.key)
		)
			return;
		const data = {
			submissionId: event.relationships?.submission?.data?.id,
			programId: event.relationships?.program?.data?.id,
			organizationId: event.relationships?.organization?.data?.id,
			actorId: event.relationships?.actor?.data?.id,
			blockerId: event.relationships?.blocker?.data?.id,
			targetId: event.relationships?.target?.data?.id,
			eventType: event.attributes.key,
			resourceId: event.relationships?.resource?.data?.id,
			deliveryId: event.id,
		};
		return eventSchema.safeParse(data).data;
	} catch {
		return undefined;
	}
}
export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'x-bugcrowd-digest') && parse(req.body, req.headers),
	);
}
function verify(
	req: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const raw = req.rawBody;
	const sig = header(req.headers, 'x-bugcrowd-digest');
	if (!secret?.trim() || !raw || !sig || !parse(raw, req.headers)) return false;

	const match = /^timestamp=([^;]+);sha256=([a-f0-9]{64})$/i.exec(sig);
	if (!match) return false;
	return timingSafeEqual(
		Buffer.from(match[2]!, 'hex'),
		createHmac('sha256', secret)
			.update(raw + match[1])
			.digest(),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName: (req) =>
		parse(req.rawBody, req.headers) ? 'events.received' : null,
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
			data: z.looseObject({
				id: opaque,
				type: z.literal('event'),
				attributes: z.looseObject({ key: z.string() }),
				relationships: z.looseObject({
					resource: z.looseObject({ data: z.looseObject({ id: opaque }) }),
				}),
			}),
		}),
		response: eventSchema,
		description: 'Signed Bugcrowd delivery. Customer content is omitted.',
	},
};

import type { BugcrowdPluginOptions } from '../index';

type Hooks = BugcrowdPluginOptions['webhookHooks'];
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
