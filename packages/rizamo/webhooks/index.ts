import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { asRecord, getHeader, logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { RizamoContext } from '../index';
import type {
	PostFailedEvent,
	PostPublishedEvent,
	WebhookTestEvent,
} from './payloads';
import {
	PostFailedEventSchema,
	PostPublishedEventSchema,
	WebhookTestEventSchema,
} from './payloads';
import { verifyRizamoSignature } from './verify';

/** Rizamo's event types, by their path in this plugin's webhooks. They are the same words. */
const EVENTS = ['post.published', 'post.failed', 'webhook.test'] as const;
type RizamoEventType = (typeof EVENTS)[number];

// unknown: a body from an unknown sender, as text or already parsed.
function readBody(body: unknown): Record<string, unknown> | undefined {
	if (typeof body !== 'string') return asRecord(body) ?? undefined;
	try {
		return asRecord(JSON.parse(body)) ?? undefined;
	} catch {
		return undefined;
	}
}

/** The event a body is, from the body alone: Hub's retries come without the signature headers. */
// unknown: see readBody.
function eventOf(body: unknown): RizamoEventType | undefined {
	const event = readBody(body);
	const resource = asRecord(event?.resource);
	if (typeof event?.id !== 'string' || typeof event.at !== 'string') {
		return undefined;
	}
	const type = EVENTS.find((name) => name === event.type);
	const about = type === 'webhook.test' ? 'webhook_endpoint' : 'post';
	return resource?.type === about ? type : undefined;
}

/** Whether a delivery is Rizamo's: other services sign with the same headers, so the body has to be Rizamo's too. */
export function matchRizamoWebhook(request: RawWebhookRequest): boolean {
	return (
		getHeader(request.headers, 'webhook-signature') !== undefined &&
		eventOf(request.body) !== undefined
	);
}

type RizamoEvent = PostPublishedEvent | PostFailedEvent | WebhookTestEvent;

function webhookFor<TEvent extends RizamoEvent>(
	type: TEvent['type'],
	schema: z.ZodType<TEvent>,
): CorsairWebhook<RizamoContext, TEvent, TEvent> {
	return {
		match: (request) => eventOf(request.body) === type,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verifyRizamoSignature(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: ctx.key
						? 'Invalid Rizamo webhook signature'
						: 'No Rizamo signing secret: set webhookSecret, or store it as the webhook signature',
				};
			}
			const parsed = schema.safeParse(
				request.rawBody ? readBody(request.rawBody) : request.payload,
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Unexpected Rizamo ${type} payload`,
				};
			}
			const event = parsed.data;
			await logEventFromContext(
				ctx,
				`rizamo.webhook.${type}`,
				{ id: event.id, resourceId: event.resource.id },
				'completed',
			);
			return { success: true, data: event };
		},
	};
}

export const rizamoWebhooks = {
	post: {
		published: webhookFor('post.published', PostPublishedEventSchema),
		failed: webhookFor('post.failed', PostFailedEventSchema),
	},
	webhook: {
		test: webhookFor('webhook.test', WebhookTestEventSchema),
	},
} as const;

export const rizamoWebhookSchemas = {
	'post.published': {
		description:
			'Every network of a post is done, and at least one published it. `data.failed` lists the ones that did not.',
		payload: PostPublishedEventSchema,
		response: PostPublishedEventSchema,
	},
	'post.failed': {
		description:
			'Every network of a post is done, and none published it. `data.failed` says why for each.',
		payload: PostFailedEventSchema,
		response: PostFailedEventSchema,
	},
	'webhook.test': {
		description: 'The test delivery Rizamo sends when asked. Nothing changed.',
		payload: WebhookTestEventSchema,
		response: WebhookTestEventSchema,
	},
} as const;

/** What Hub runs on each delivery. */
export const rizamoWebhookContract: PluginWebhookContract = {
	verify: (request, secret) => verifyRizamoSignature(request, secret),
	eventName: (request) => eventOf(request.rawBody) ?? null,
};

export type {
	PostFailedEvent,
	PostPublishedEvent,
	WebhookTestEvent,
} from './payloads';
export { verifyRizamoSignature } from './verify';
