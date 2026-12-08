import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { IcypeasContext } from '../index';

const delivery = z.looseObject({
	signature: z.string().regex(/^[a-f0-9]{40}$/i),
	timestamp: z.iso.datetime({ offset: true }),
});
const item = delivery.extend({
	data: z.looseObject({
		_id: z.string(),
		status: z.string(),
		user: z.string().optional(),
	}),
});
const bulk = delivery.extend({
	data: z.looseObject({
		file: z.string(),
		total: z.number(),
		done: z.number(),
	}),
});
const envelope = z.union([item, bulk]);
export type IcypeasWebhookPayload = z.infer<typeof envelope>;

function asJson(body: unknown): unknown {
	try {
		return typeof body === 'string' ? JSON.parse(body) : body;
	} catch {
		return undefined;
	}
}

export function matchIcypeasWebhook(request: RawWebhookRequest): boolean {
	return envelope.safeParse(asJson(request.body)).success;
}

export function matchIcypeasTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = request.query?.icypeas_user_id;
	return typeof id === 'string' && id.length > 0 && matchIcypeasWebhook(request)
		? { linkType: 'icypeas_user_id', externalId: id }
		: null;
}

export const signingCredentials = z.object({
	path: z.string().regex(/^\/[^?#]*$/),
	secret: z.string().min(1),
});

function webhook(
	schema: typeof item | typeof bulk,
): CorsairWebhook<
	IcypeasContext,
	IcypeasWebhookPayload,
	IcypeasWebhookPayload
> {
	return {
		match: (request) => schema.safeParse(asJson(request.body)).success,
		handler: async (ctx, request) => {
			const event = schema.safeParse(
				asJson(request.rawBody ?? request.payload),
			);
			if (!event.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Icypeas event',
				};
			}
			const parsed = signingCredentials.safeParse(asJson(ctx.key));
			if (
				request.hubVerified !== true &&
				(!parsed.success ||
					!timingSafeEqual(
						createHmac('sha1', parsed.data.secret)
							.update((parsed.data.path + event.data.timestamp).toLowerCase())
							.digest(),
						Buffer.from(event.data.signature, 'hex'),
					))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Icypeas signature',
				};
			}
			const user = request.query?.icypeas_user_id;
			if (
				user &&
				typeof event.data.data.user === 'string' &&
				user !== event.data.data.user
			) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Icypeas event account',
				};
			}
			return { success: true, data: event.data };
		},
	};
}

export const icypeasWebhooksNested = {
	search: { processed: webhook(item) },
	bulkJob: { completed: webhook(bulk) },
};

export const icypeasWebhookSchemas = {
	'search.processed': {
		description: 'A search item was processed',
		payload: item,
		response: item,
	},
	'bulkJob.completed': {
		description: 'All rows in a bulk search were processed',
		payload: bulk,
		response: bulk,
	},
};
