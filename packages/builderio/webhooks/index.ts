import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { BuilderioContext } from '../index';
import { filterBuilderioOutput } from '../privacy';

const spaceHeader = 'x-builder-space-id';

const operations = z.enum([
	'publish',
	'archive',
	'delete',
	'unpublish',
	'scheduledStart',
	'scheduledEnd',
]);
const content = z.looseObject({
	id: z.string().optional(),
	published: z.string().optional(),
	name: z.string().optional(),
});
const payload = z.looseObject({
	operation: operations,
	modelName: z.string().min(1),
	newValue: content.nullable(),
	previousValue: content.nullable(),
});
type Event = z.infer<typeof payload>;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string' && value.length <= 1024 ? value : undefined;
}

function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function matchBuilderioWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(header(request.headers, spaceHeader)) &&
		payload.safeParse(decode(request.body)).success
	);
}

export function matchBuilderioTenant(request: RawWebhookRequest) {
	const space = header(request.headers, spaceHeader);
	return space ? { linkType: 'webhook_space', externalId: space } : null;
}

function verified(
	headers: RawWebhookRequest['headers'],
	secret: string,
): boolean {
	const provided = Buffer.from(header(headers, 'authorization') ?? '');
	const expected = Buffer.from(`Bearer ${secret}`);
	return (
		Boolean(secret) &&
		provided.length === expected.length &&
		timingSafeEqual(provided, expected)
	);
}

function receive(
	operation: Event['operation'],
): CorsairWebhook<BuilderioContext, unknown, Event> {
	return {
		match: (request) => {
			const event = payload.safeParse(decode(request.body));
			return event.success && event.data.operation === operation;
		},
		handler: async (ctx, request) => {
			if (!request.hubVerified) {
				const space = await ctx.keys?.get_webhook_space?.();
				if (
					!space ||
					!verified(request.headers, ctx.key) ||
					header(request.headers, spaceHeader) !== space
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Builder webhook credentials',
					};
				}
			}
			const event = payload.safeParse(
				filterBuilderioOutput(decode(request.rawBody ?? request.payload)),
			);
			if (!event.success || event.data.operation !== operation) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Builder content event',
				};
			}
			return { success: true, statusCode: 200, data: event.data };
		},
	};
}

export const builderioWebhooks = {
	entries: {
		published: receive('publish'),
		archived: receive('archive'),
		deleted: receive('delete'),
		unpublished: receive('unpublish'),
		scheduleStarted: receive('scheduledStart'),
		scheduleEnded: receive('scheduledEnd'),
	},
};

export const builderioWebhookSchemas = {
	'entries.published': {
		payload,
		description: 'A Builder content entry was published.',
	},
	'entries.archived': {
		payload,
		description: 'A Builder content entry was archived.',
	},
	'entries.deleted': {
		payload,
		description: 'A Builder content entry was deleted.',
	},
	'entries.unpublished': {
		payload,
		description: 'A Builder content entry was unpublished.',
	},
	'entries.scheduleStarted': {
		payload,
		description: 'A scheduled content entry became active.',
	},
	'entries.scheduleEnded': {
		payload,
		description: 'A scheduled content entry stopped being active.',
	},
};
