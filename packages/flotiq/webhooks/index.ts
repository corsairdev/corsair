import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { scrubOutput, storedValue } from '../client';
import type { FlotiqContext } from '../index';

const payload = z.object({
	webhookId: z.string().min(1),
	action: z.enum(['Create', 'Update', 'Delete', 'Custom']),
	contentTypeName: z.string().min(1),
	ref: z.string(),
	payload: z.looseObject({ id: z.string().min(1) }),
});
type Payload = z.infer<typeof payload>;
type Hook = CorsairWebhook<FlotiqContext, unknown, Payload>;

function parse(body: unknown) {
	if (typeof body !== 'string') return payload.safeParse(body);
	try {
		return payload.safeParse(JSON.parse(body));
	} catch {
		return payload.safeParse(undefined);
	}
}

function auth(headers: RawWebhookRequest['headers']) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'auth',
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	return typeof value === 'string' && value.length <= 1024 ? value : '';
}

export function matchFlotiqWebhook(request: RawWebhookRequest) {
	return Boolean(auth(request.headers)) && parse(request.body).success;
}

export function matchFlotiqTenant(request: RawWebhookRequest) {
	const result = parse(request.body);
	return result.success
		? { linkType: 'webhook_id', externalId: result.data.webhookId }
		: null;
}

function receive(action: Payload['action']): Hook {
	return {
		match: (request) => {
			const event = parse(request.body);
			return event.success && event.data.action === action;
		},
		handler: async (ctx, request) => {
			const result = parse(request.rawBody ?? request.payload);
			if (!result.success || result.data.action !== action)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Flotiq webhook event',
				};
			if (!request.hubVerified) {
				const saved = await storedValue(() => ctx.keys?.get_webhook_id?.());
				const expectedId =
					saved ||
					((ctx.tenantId ?? 'default') === 'default'
						? ctx.options.webhookId
						: undefined);
				const received = Buffer.from(auth(request.headers));
				const expected = Buffer.from(ctx.key ?? '');
				if (
					!expectedId ||
					result.data.webhookId !== expectedId ||
					!expected.length ||
					received.length !== expected.length ||
					!timingSafeEqual(received, expected)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Flotiq webhook credentials',
					};
				}
			}
			return {
				success: true,
				statusCode: 200,
				data: {
					...result.data,
					payload: payload.shape.payload.parse(
						scrubOutput(result.data.payload, ctx.key ? [ctx.key] : [], true),
					),
				},
			};
		},
	};
}
export const flotiqWebhooks = {
	objects: {
		created: receive('Create'),
		updated: receive('Update'),
		deleted: receive('Delete'),
		custom: receive('Custom'),
	},
};
export const flotiqWebhookSchemas = {
	'objects.created': {
		payload,
		description: 'Flotiq created a content object.',
	},
	'objects.updated': {
		payload,
		description: 'Flotiq updated a content object.',
	},
	'objects.deleted': {
		payload,
		description: 'Flotiq deleted a content object.',
	},
	'objects.custom': {
		payload,
		description: 'A configured Custom action ran from the Flotiq editor.',
	},
};
