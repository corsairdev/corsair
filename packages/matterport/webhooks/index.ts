import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedValue } from '../client';
import type { MatterportContext } from '../index';

const id = z.string().min(1).max(256);
const eventTypes = [
	'activation_state_changed',
	'bundle_updated',
	'created',
	'deleted',
	'details_changed',
	'processed',
	'restored',
	'transferred_in',
	'transferred_out',
	'visibility_changed',
] as const;
type EventType = (typeof eventTypes)[number];
const callback = z.object({
	modelId: id,
	webhookId: id,
	version: z.union([z.int().nonnegative(), z.string().regex(/^\d+$/)]),
	timestamp: z.iso.datetime({ offset: true }),
	type: z.enum(eventTypes),
});
const detail = z
	.object({
		type: z
			.enum(['copy', 'demo', 'transfer', 'processing', 'unknown'])
			.optional(),
		status: z
			.enum(['requested', 'delivered', 'canceled', 'failed', 'succeeded'])
			.optional(),
		bundleId: id.optional(),
	})
	.optional();
const resultSchema = callback.extend({ body: detail });
type Event = z.output<typeof resultSchema>;

function parse(value: unknown) {
	if (typeof value === 'string') {
		try {
			return callback.safeParse(JSON.parse(value));
		} catch {
			return callback.safeParse(undefined);
		}
	}
	return callback.safeParse(value);
}

function auth(headers: RawWebhookRequest['headers']) {
	const entries = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'authorization',
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string'
		? /^Basic ([A-Za-z0-9+/]{3,4096}={0,2})$/i.exec(value)?.[1]
		: undefined;
}

export function matchMatterportTenant(request: RawWebhookRequest) {
	const parsed = parse(request.body);
	return parsed.success
		? { linkType: 'webhook_id', externalId: parsed.data.webhookId }
		: null;
}

export function matchMatterportWebhook(request: RawWebhookRequest) {
	return (
		Boolean(auth(request.headers)) && Boolean(matchMatterportTenant(request))
	);
}

function handler(
	kind: EventType,
): CorsairWebhook<MatterportContext, unknown, Event> {
	return {
		match: (request) => {
			const event = parse(request.body);
			return event.success && event.data.type === kind;
		},
		handler: async (ctx, request) => {
			const event = parse(request.rawBody ?? request.payload);
			if (!event.success || event.data.type !== kind) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Matterport webhook event',
				};
			}
			const savedId = await storedValue(() => ctx.keys?.get_webhook_id?.());
			const webhookId =
				savedId ||
				((ctx.tenantId ?? 'default') === 'default'
					? ctx.options.webhookId
					: undefined);
			const received = auth(request.headers);
			const expected = Buffer.from(ctx.key ?? '', 'base64');
			const supplied = received ? Buffer.from(received, 'base64') : undefined;
			const authorized =
				request.hubVerified === true
					? !webhookId || webhookId === event.data.webhookId
					: webhookId === event.data.webhookId &&
						Boolean(
							expected.length &&
								supplied &&
								supplied.length === expected.length &&
								timingSafeEqual(supplied, expected),
						);
			if (!authorized) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Matterport webhook credentials or registration',
				};
			}
			const raw: unknown =
				typeof request.rawBody === 'string'
					? JSON.parse(request.rawBody)
					: request.payload;
			const body =
				raw && typeof raw === 'object' && Object.hasOwn(raw, 'body')
					? detail.safeParse((raw as Record<string, unknown>).body)
					: undefined;
			const data = {
				...event.data,
				...(body?.success && body.data && { body: body.data }),
			};
			return { success: true, statusCode: 200, data };
		},
	};
}

export const matterportWebhooks = {
	models: {
		activationChanged: handler('activation_state_changed'),
		bundleUpdated: handler('bundle_updated'),
		created: handler('created'),
		deleted: handler('deleted'),
		detailsChanged: handler('details_changed'),
		processed: handler('processed'),
		restored: handler('restored'),
		transferredIn: handler('transferred_in'),
		transferredOut: handler('transferred_out'),
		visibilityChanged: handler('visibility_changed'),
	},
};

export const matterportWebhookSchemas = {
	'models.activationChanged': {
		payload: resultSchema.extend({
			type: z.literal('activation_state_changed'),
		}),
		description: 'A model activation status changed.',
	},
	'models.bundleUpdated': {
		payload: resultSchema.extend({ type: z.literal('bundle_updated') }),
		description: 'An add-on bundle changed its status.',
	},
	'models.created': {
		payload: resultSchema.extend({ type: z.literal('created') }),
		description: 'A new model was created.',
	},
	'models.deleted': {
		payload: resultSchema.extend({ type: z.literal('deleted') }),
		description: 'A model was removed.',
	},
	'models.detailsChanged': {
		payload: resultSchema.extend({ type: z.literal('details_changed') }),
		description: 'A model changed its details.',
	},
	'models.processed': {
		payload: resultSchema.extend({ type: z.literal('processed') }),
		description: 'Model processing completed or failed.',
	},
	'models.restored': {
		payload: resultSchema.extend({ type: z.literal('restored') }),
		description: 'A model was restored.',
	},
	'models.transferredIn': {
		payload: resultSchema.extend({ type: z.literal('transferred_in') }),
		description: 'A model was transferred into the organization.',
	},
	'models.transferredOut': {
		payload: resultSchema.extend({ type: z.literal('transferred_out') }),
		description: 'A model was transferred out of the organization.',
	},
	'models.visibilityChanged': {
		payload: resultSchema.extend({ type: z.literal('visibility_changed') }),
		description: 'A model changed its visibility.',
	},
};
