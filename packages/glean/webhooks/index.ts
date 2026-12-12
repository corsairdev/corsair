import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { GleanContext, InternalGleanPlugin } from '../index';

const base = z.looseObject({
	version: z.literal('1'),
	trigger_id: z.string().min(1),
	datasource: z.string(),
	reason: z.string(),
	doc_type: z.string(),
	doc_id: z.string(),
	view_url: z.string(),
	title: z.string(),
	event_time: z.string().optional(),
});
const document = base.extend({
	event_type: z.literal('DOCUMENT_CHANGE'),
	content: z.string().optional(),
	content_truncated: z.boolean().optional(),
	facets: z.record(z.string(), z.array(z.string())).optional(),
});
const schedule = base.extend({
	event_type: z.literal('CONTENT_SCHEDULE'),
	time_offset_seconds: z.number().int(),
});

function header(request: RawWebhookRequest, name: string) {
	const value = Object.entries(request.headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value) ? value[0] : value;
}

function parseBody(value: unknown): unknown {
	try {
		return typeof value === 'string' ? JSON.parse(value) : value;
	} catch {
		return undefined;
	}
}

function eventType(request: RawWebhookRequest) {
	const value = parseBody(request.body);
	return value && typeof value === 'object' && 'event_type' in value
		? value.event_type
		: undefined;
}

export function matchGleanTenant(request: RawWebhookRequest) {
	const parsed = base.safeParse(parseBody(request.body));
	return parsed.success
		? { linkType: 'trigger_id', externalId: parsed.data.trigger_id }
		: null;
}

export function matchGleanWebhook(request: RawWebhookRequest) {
	const type = eventType(request);
	return (
		Boolean(header(request, 'webhook-signature')) &&
		(type === 'DOCUMENT_CHANGE' || type === 'CONTENT_SCHEDULE') &&
		matchGleanTenant(request) !== null
	);
}

const auth = z.object({
	triggerId: z.string(),
	secret: z.string().regex(/^whsec_[A-Za-z0-9+/]+={0,2}$/),
});

/** Glean Trigger deliveries use Standard Webhooks, signed over the original bytes. */
export function verifyGleanSignature(
	headers: RawWebhookRequest['headers'],
	body: string,
	secret: string,
	now: number = Math.floor(Date.now() / 1000),
) {
	const id = header({ headers, body }, 'webhook-id');
	const timestamp = header({ headers, body }, 'webhook-timestamp');
	const signatures = header({ headers, body }, 'webhook-signature');
	if (
		!id ||
		!timestamp ||
		!signatures ||
		!/^\d{1,12}$/.test(timestamp) ||
		Math.abs(now - Number(timestamp)) > 300
	)
		return false;
	const signingKey = Buffer.from(secret.slice('whsec_'.length), 'base64');
	if (!signingKey.length) return false;
	const valid = createHmac('sha256', signingKey)
		.update(`${id}.${timestamp}.`)
		.update(body)
		.digest();
	return signatures.split(' ').some((signature) => {
		const match = /^v1,([A-Za-z0-9+/]{43}=)$/.exec(signature);
		const provided = match?.[1] ? Buffer.from(match[1], 'base64') : undefined;
		return (
			!!provided &&
			provided.length === valid.length &&
			timingSafeEqual(provided, valid)
		);
	});
}

const receivedAt = Symbol('gleanReceivedAt');
type GleanWebhookRequest = WebhookRequest & { [receivedAt]?: number };

function authenticDelivery(
	ctx: GleanContext,
	request: GleanWebhookRequest,
	triggerId: string,
): boolean {
	if (request.hubVerified === true) return true;
	const stored = auth.safeParse(parseBody(ctx.key));
	return (
		stored.success &&
		stored.data.triggerId === triggerId &&
		request.rawBody !== undefined &&
		verifyGleanSignature(
			request.headers,
			request.rawBody,
			stored.data.secret,
			request[receivedAt],
		)
	);
}

type GleanWebhookHooks = NonNullable<InternalGleanPlugin['webhookHooks']>;
type TriggerHook = NonNullable<GleanWebhookHooks['triggers']>['documentChange'];

export function guardGleanHooks(hooks: GleanWebhookHooks): GleanWebhookHooks {
	const triggers = hooks.triggers;
	if (!triggers) return hooks;
	const guard = (
		schema: typeof document | typeof schedule,
		hook: TriggerHook,
	): TriggerHook => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			before: (ctx, request) => {
				const parsed = schema.safeParse(
					parseBody(request.rawBody ?? request.payload),
				);
				const observed = {
					...request,
					[receivedAt]: Math.floor(Date.now() / 1000),
				};
				if (
					!parsed.success ||
					!authenticDelivery(ctx, observed, parsed.data.trigger_id)
				) {
					return { ctx, args: observed, continue: true };
				}
				return before(ctx, observed);
			},
		};
	};
	return {
		...hooks,
		triggers: {
			documentChange: guard(document, triggers.documentChange),
			contentSchedule: guard(schedule, triggers.contentSchedule),
		},
	};
}

function event<Schema extends typeof document | typeof schedule>(
	schema: Schema,
	type: 'DOCUMENT_CHANGE' | 'CONTENT_SCHEDULE',
): CorsairWebhook<GleanContext> {
	return {
		match: (request) => eventType(request) === type,
		handler: async (ctx, request) => {
			const parsed = schema.safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Glean trigger payload',
				};
			if (!authenticDelivery(ctx, request, parsed.data.trigger_id)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Glean trigger signature or connection',
				};
			}
			return {
				success: true,
				data: {
					event_type: parsed.data.event_type,
					trigger_id: parsed.data.trigger_id,
					doc_type: parsed.data.doc_type,
					doc_id: parsed.data.doc_id,
					event_time: parsed.data.event_time,
					...('time_offset_seconds' in parsed.data
						? { time_offset_seconds: parsed.data.time_offset_seconds }
						: {}),
					...('content_truncated' in parsed.data
						? { content_truncated: parsed.data.content_truncated }
						: {}),
				},
			};
		},
	};
}

export const gleanWebhooks = {
	triggers: {
		documentChange: event(document, 'DOCUMENT_CHANGE'),
		contentSchedule: event(schedule, 'CONTENT_SCHEDULE'),
	},
};
export const gleanWebhookSchemas = {
	'triggers.documentChange': {
		description:
			'An indexed document changed and matched a Glean trigger preset.',
		payload: document,
	},
	'triggers.contentSchedule': {
		description: 'A scheduled content event matched a Glean trigger preset.',
		payload: schedule,
	},
};
