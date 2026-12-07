import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { ZernioContext } from '../index';

const post = z
	.object({
		id: z.string(),
		status: z.string(),
		content: z.string().nullish(),
		scheduledFor: z.string().nullish(),
		publishedAt: z.string().nullish(),
		platforms: z
			.array(z.object({ platform: z.string(), status: z.string() }).loose())
			.optional(),
	})
	.loose();
const envelope = z
	.object({
		id: z.string().min(1),
		timestamp: z.string(),
		test: z.boolean().optional(),
	})
	.loose();

function header(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

export function verifyZernioSignature(
	request: Pick<WebhookRequest, 'rawBody' | 'headers'>,
	secret: string,
): boolean {
	const signature = header(request.headers, 'x-zernio-signature');
	if (
		!secret ||
		request.rawBody === undefined ||
		!signature ||
		!/^[0-9a-f]{64}$/.test(signature)
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(request.rawBody, 'utf8')
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

function definition<T extends string, S extends z.ZodType>(
	event: T,
	schema: S,
	description: string,
) {
	const webhook: CorsairWebhook<ZernioContext, z.infer<S>, z.infer<S>> = {
		match: (request) => header(request.headers, 'x-zernio-event') === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verifyZernioSignature(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Zernio signature',
				};
			// JSON.parse and the HTTP adapter can supply any JSON value. Each event schema narrows it for its hook.
			let body: unknown = request.payload;
			if (request.rawBody !== undefined) {
				try {
					body = JSON.parse(request.rawBody);
				} catch {
					return {
						success: false,
						statusCode: 400,
						error: 'Invalid Zernio JSON',
					};
				}
			}
			const parsed = schema.safeParse(body);
			if (
				!parsed.success ||
				header(request.headers, 'x-zernio-event') !== event
			)
				return {
					success: false,
					statusCode: 400,
					error: 'Unexpected Zernio event',
				};
			return { success: true, data: parsed.data };
		},
	};
	return {
		webhook,
		metadata: { description, payload: schema, response: schema },
	};
}

function postEvent<T extends string>(name: T, description: string) {
	return definition(
		name,
		envelope.extend({ event: z.literal(name), post }),
		description,
	);
}
const events = {
	scheduled: postEvent('post.scheduled', 'A social post was scheduled.'),
	pendingApproval: postEvent(
		'post.pending_approval',
		'A post is waiting for approval.',
	),
	published: postEvent(
		'post.published',
		'The post was published to its intended platforms.',
	),
	failed: postEvent('post.failed', 'The post failed to publish.'),
	partial: postEvent(
		'post.partial',
		'The post published to some platforms and failed on others.',
	),
	cancelled: postEvent('post.cancelled', 'A scheduled post was cancelled.'),
	recycled: postEvent(
		'post.recycled',
		'A post was recycled for another publication.',
	),
};
const test = definition(
	'webhook.test',
	envelope.extend({
		event: z.literal('webhook.test'),
		message: z.string().optional(),
	}),
	'Test delivery from Zernio.',
);
export const zernioWebhooks = {
	posts: {
		scheduled: events.scheduled.webhook,
		pendingApproval: events.pendingApproval.webhook,
		published: events.published.webhook,
		failed: events.failed.webhook,
		partial: events.partial.webhook,
		cancelled: events.cancelled.webhook,
		recycled: events.recycled.webhook,
	},
	webhooks: { test: test.webhook },
};
export const zernioWebhookSchemas = {
	'posts.scheduled': events.scheduled.metadata,
	'posts.pendingApproval': events.pendingApproval.metadata,
	'posts.published': events.published.metadata,
	'posts.failed': events.failed.metadata,
	'posts.partial': events.partial.metadata,
	'posts.cancelled': events.cancelled.metadata,
	'posts.recycled': events.recycled.metadata,
	'webhooks.test': test.metadata,
} satisfies RequiredPluginWebhookSchemas<typeof zernioWebhooks>;
export function matchZernioWebhook(request: RawWebhookRequest): boolean {
	return (
		test.webhook.match(request) ||
		Object.values(events).some(({ webhook }) => webhook.match(request))
	);
}
