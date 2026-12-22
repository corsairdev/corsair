import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { PredictleadsContext } from '../index';

const event = z.looseObject({
	data: z.array(z.looseObject({ id: z.string(), type: z.string() })).length(1),
	meta: z.looseObject({
		schema_version: z.string(),
		record_state: z.enum(['active', 'deleted']),
	}),
});
export type PredictleadsWebhookPayload = z.infer<typeof event>;
type RecordState = PredictleadsWebhookPayload['meta']['record_state'];

function signatureOf(
	headers: RawWebhookRequest['headers'],
): string | undefined {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === 'x-predict-signature',
	);
	if (entries.length !== 1) return undefined;
	const value = entries[0]?.[1];
	const signature =
		Array.isArray(value) && value.length === 1 ? value[0] : value;
	return typeof signature === 'string' && /^[0-9a-f]{40}$/i.test(signature)
		? signature
		: undefined;
}

function parse(body: unknown): PredictleadsWebhookPayload | undefined {
	try {
		return event.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}

const events = [
	[
		'company.redirectChanged',
		'company',
		'active',
		'A followed company changed its redirect',
	],
	[
		'jobOpening.updated',
		'job_opening',
		'active',
		'A followed company’s job opening was detected or updated',
	],
	[
		'jobOpening.deleted',
		'job_opening',
		'deleted',
		'A followed company’s job opening was deleted',
	],
	[
		'technology.detected',
		'technology_detection',
		'active',
		'Technology was detected at a followed company',
	],
	[
		'newsEvent.updated',
		'news_event',
		'active',
		'News about a followed company was detected or updated',
	],
	[
		'newsEvent.deleted',
		'news_event',
		'deleted',
		'A followed company’s news event was deleted',
	],
	[
		'connection.detected',
		'connection',
		'active',
		'A connection involving a followed company was detected',
	],
] as const satisfies ReadonlyArray<
	readonly [string, string, RecordState, string]
>;

function isEvent(
	payload: PredictleadsWebhookPayload | undefined,
	type: string,
	state: RecordState,
): boolean {
	return payload?.data[0]?.type === type && payload.meta.record_state === state;
}

export function matchPredictleadsWebhook(request: RawWebhookRequest): boolean {
	if (!signatureOf(request.headers)) return false;
	const payload = parse(request.body);
	return events.some(([, type, state]) => isEvent(payload, type, state));
}

export function matchPredictleadsTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = request.query?.trigger_id;
	return typeof id === 'string' &&
		id.length > 0 &&
		matchPredictleadsWebhook(request)
		? { linkType: 'trigger_id', externalId: id }
		: null;
}

function webhook(
	type: string,
	state: RecordState,
): CorsairWebhook<
	PredictleadsContext,
	PredictleadsWebhookPayload,
	PredictleadsWebhookPayload
> {
	return {
		match: (request) => isEvent(parse(request.body), type, state),
		handler: async (ctx, request) => {
			const raw = request.rawBody;
			const signature = signatureOf(request.headers);
			if (
				request.hubVerified !== true &&
				(!raw ||
					!signature ||
					!ctx.key ||
					!timingSafeEqual(
						createHmac('sha1', ctx.key).update(raw).digest(),
						Buffer.from(signature, 'hex'),
					))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid PredictLeads signature',
				};
			}
			const payload = parse(raw ?? request.payload);
			if (!payload || !isEvent(payload, type, state)) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid PredictLeads event',
				};
			}
			return { success: true, data: payload };
		},
	};
}

export const predictleadsWebhooksNested = {
	company: { redirectChanged: webhook('company', 'active') },
	jobOpening: {
		updated: webhook('job_opening', 'active'),
		deleted: webhook('job_opening', 'deleted'),
	},
	technology: { detected: webhook('technology_detection', 'active') },
	newsEvent: {
		updated: webhook('news_event', 'active'),
		deleted: webhook('news_event', 'deleted'),
	},
	connection: { detected: webhook('connection', 'active') },
};

export const predictleadsWebhookSchemas = Object.fromEntries(
	events.map(([name, type, state, description]) => {
		const schema = event.extend({
			data: z
				.array(z.looseObject({ id: z.string(), type: z.literal(type) }))
				.length(1),
			meta: z.looseObject({
				schema_version: z.string(),
				record_state: z.literal(state),
			}),
		});
		return [name, { description, payload: schema, response: schema }];
	}),
);
