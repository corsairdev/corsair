import { z } from 'zod';

// The events Rizamo sends, as its docs describe them:
// https://docs.rizamo.com/webhooks. Unknown keys are kept: Rizamo may add fields.

const Actor = z
	.object({
		type: z.string().describe('user, api_key, agent or automation'),
		name: z.string(),
	})
	.loose();

const Envelope = z
	.object({
		id: z
			.string()
			.describe(
				'The event, the same on every retry: use it to skip one you already have.',
			),
		at: z.string().describe('When it happened, in UTC.'),
		actor: Actor.nullable().describe(
			'Who made the change. Null when Rizamo did it on its own, such as publishing at the scheduled time.',
		),
		summary: z.string().describe('What happened, in one line for a person.'),
	})
	.loose();

const PublishedTarget = z
	.object({
		accountId: z.string(),
		network: z.string(),
		format: z.string(),
		url: z
			.string()
			.nullable()
			.optional()
			.describe('The post on its network, where the network gives a link.'),
	})
	.loose();

const FailedTarget = z
	.object({
		accountId: z.string(),
		network: z.string(),
		format: z.string(),
		status: z
			.enum(['failed', 'unknown'])
			.optional()
			.describe(
				'unknown: it may have gone out. Check the network before publishing it again.',
			),
		error: z.string().nullable().optional(),
	})
	.loose();

const PostResult = Envelope.extend({
	resource: z.object({ type: z.literal('post'), id: z.string() }).loose(),
	data: z
		.object({
			status: z.enum(['published', 'partially_published', 'failed']),
			published: z.array(PublishedTarget),
			failed: z.array(FailedTarget),
		})
		.loose(),
});

export const PostPublishedEventSchema = PostResult.extend({
	type: z.literal('post.published'),
});
export type PostPublishedEvent = z.infer<typeof PostPublishedEventSchema>;

export const PostFailedEventSchema = PostResult.extend({
	type: z.literal('post.failed'),
});
export type PostFailedEvent = z.infer<typeof PostFailedEventSchema>;

export const WebhookTestEventSchema = Envelope.extend({
	type: z.literal('webhook.test'),
	resource: z
		.object({ type: z.literal('webhook_endpoint'), id: z.string() })
		.loose(),
});
export type WebhookTestEvent = z.infer<typeof WebhookTestEventSchema>;
