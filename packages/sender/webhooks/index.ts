import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { SenderContext } from '../context';
import { SubscriberSchema } from '../endpoints/outputs';

/**
 * Sender account webhooks (https://api.sender.net/account-webhooks/webhook-payload-example/).
 *
 * Sender POSTs the event's record as the whole body: no envelope, topic,
 * event id or timestamp. Each delivery carries `X-Sender-Hmac-Sha256`, the
 * lowercase hex HMAC-SHA256 of the raw body keyed with the account's signing
 * secret (one secret for all of the account's webhooks).
 *
 * The topic comes from the `topic` query value of the webhook URL
 * (`https://.../sender?topic=subscribers/new`), as Sender's reference
 * suggests. Without it, the payload tells groups/new, campaigns/new and
 * bounces/new apart; the five subscriber topics share one payload and need
 * the query value.
 */

export const SENDER_WEBHOOK_TOPICS = [
	'subscribers/new',
	'subscribers/updated',
	'subscribers/unsubscribed',
	'groups/new-subscriber',
	'groups/unsubscribed',
	'groups/new',
	'campaigns/new',
	'bounces/new',
] as const;
export type SenderWebhookTopic = (typeof SENDER_WEBHOOK_TOPICS)[number];
const TopicSchema = z.enum(SENDER_WEBHOOK_TOPICS);

export const SenderGroupPayloadSchema = z
	.object({
		id: z.union([z.string(), z.number()]),
		title: z.string().nullish(),
	})
	.loose();

export const SenderCampaignPayloadSchema = z
	.object({
		id: z.union([z.string(), z.number()]),
		title: z.string().nullish(),
		subject: z.string().nullish(),
		from: z.string().nullish(),
		reply_to: z.string().nullish(),
	})
	.loose();

export const SenderBouncePayloadSchema = z
	.object({
		/** The bounced email: the emailId returned when it was sent. */
		email_id: z.string().nullish(),
		subscriber: SubscriberSchema.partial().loose().nullish(),
		email_campaign_data: z
			.object({
				campaign_id: z.union([z.string(), z.number()]).nullish(),
				smtp_response: z.string().nullish(),
			})
			.loose()
			.nullish(),
		transactional_campaign_id: z.union([z.string(), z.number()]).nullish(),
		transactional_campaign_data: z
			.object({
				domain_id: z.union([z.string(), z.number()]).nullish(),
				smtp_response: z.string().nullish(),
				variables: z.record(z.string(), z.unknown()).nullish(),
			})
			.loose()
			.nullish(),
	})
	.loose();

export type SenderWebhookPayload =
	| z.infer<typeof SubscriberSchema>
	| z.infer<typeof SenderGroupPayloadSchema>
	| z.infer<typeof SenderCampaignPayloadSchema>
	| z.infer<typeof SenderBouncePayloadSchema>;

const PAYLOADS = {
	'subscribers/new': SubscriberSchema,
	'subscribers/updated': SubscriberSchema,
	'subscribers/unsubscribed': SubscriberSchema,
	'groups/new-subscriber': SubscriberSchema,
	'groups/unsubscribed': SubscriberSchema,
	'groups/new': SenderGroupPayloadSchema,
	'campaigns/new': SenderCampaignPayloadSchema,
	'bounces/new': SenderBouncePayloadSchema,
} as const satisfies Record<SenderWebhookTopic, z.ZodType>;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value) ? value[0] : value;
}

// `unknown` because the body is the raw request body, a string or parsed JSON.
function bodyObject(body: unknown): Record<string, unknown> | undefined {
	let parsed = body;
	if (typeof body === 'string') {
		try {
			parsed = JSON.parse(body);
		} catch {
			return undefined;
		}
	}
	return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
		? (parsed as Record<string, unknown>)
		: undefined;
}

/**
 * The topic of a Sender-signed request: the URL's `topic` query value, else
 * the one the payload's shape gives away (bounce, campaign or group).
 */
export function senderWebhookTopic(
	request: RawWebhookRequest,
): SenderWebhookTopic | undefined {
	if (!header(request.headers, 'x-sender-hmac-sha256')) return undefined;
	const fromQuery = request.query?.topic;
	const named = TopicSchema.safeParse(
		Array.isArray(fromQuery) ? fromQuery[0] : fromQuery,
	);
	if (named.success) return named.data;
	const body = bodyObject(request.body);
	if (!body) return undefined;
	if ('email_id' in body || 'subscriber' in body) return 'bounces/new';
	if ('email' in body) return undefined;
	if ('subject' in body || 'reply_to' in body) return 'campaigns/new';
	if ('id' in body && 'title' in body) return 'groups/new';
	return undefined;
}

export function matchSenderWebhook(request: RawWebhookRequest): boolean {
	return senderWebhookTopic(request) !== undefined;
}

/**
 * `X-Sender-Hmac-Sha256` must be the lowercase hex HMAC-SHA256 of the raw
 * body, keyed with the signing secret as UTF-8. Compared in constant time.
 *
 * After "Rotate secret", Sender may sign with the old secret for up to 10
 * minutes. For that window, store both separated by a comma
 * (`<new>,<old>`) and drop the old one afterwards: a delivery signed with
 * either is accepted.
 */
export function verifySenderSignature(
	request: Pick<WebhookRequest<unknown>, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const supplied = header(request.headers, 'x-sender-hmac-sha256')?.trim();
	if (!supplied || request.rawBody === undefined) return false;
	if (!/^[a-f0-9]{64}$/i.test(supplied)) return false;
	const given = Buffer.from(supplied, 'hex');
	const rawBody = request.rawBody;
	return secret
		.split(',')
		.map((part) => part.trim())
		.filter(Boolean)
		.some((key) =>
			timingSafeEqual(
				given,
				createHmac('sha256', key).update(rawBody, 'utf8').digest(),
			),
		);
}

function webhookFor<T extends SenderWebhookTopic>(
	topic: T,
): CorsairWebhook<
	SenderContext,
	z.infer<(typeof PAYLOADS)[T]>,
	z.infer<(typeof PAYLOADS)[T]>
> {
	const schema = PAYLOADS[topic];
	return {
		match: (request) => senderWebhookTopic(request) === topic,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifySenderSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			}
			try {
				// Parse the verified bytes when there are any.
				const raw =
					request.rawBody !== undefined
						? JSON.parse(request.rawBody)
						: request.payload;
				return {
					success: true,
					data: schema.parse(raw) as z.infer<(typeof PAYLOADS)[T]>,
				};
			} catch {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			}
		},
	};
}

export const senderWebhooksNested = {
	subscribers: {
		created: webhookFor('subscribers/new'),
		updated: webhookFor('subscribers/updated'),
		unsubscribed: webhookFor('subscribers/unsubscribed'),
	},
	groups: {
		created: webhookFor('groups/new'),
		subscriberAdded: webhookFor('groups/new-subscriber'),
		subscriberUnsubscribed: webhookFor('groups/unsubscribed'),
	},
	campaigns: {
		created: webhookFor('campaigns/new'),
	},
	bounces: {
		created: webhookFor('bounces/new'),
	},
} as const;

export const senderWebhookSchemas = {
	'subscribers.created': {
		description: 'A subscriber was added (subscribers/new).',
		payload: SubscriberSchema,
		response: SubscriberSchema,
	},
	'subscribers.updated': {
		description: 'A subscriber was changed (subscribers/updated).',
		payload: SubscriberSchema,
		response: SubscriberSchema,
	},
	'subscribers.unsubscribed': {
		description: 'A subscriber unsubscribed (subscribers/unsubscribed).',
		payload: SubscriberSchema,
		response: SubscriberSchema,
	},
	'groups.created': {
		description: 'A group was created (groups/new).',
		payload: SenderGroupPayloadSchema,
		response: SenderGroupPayloadSchema,
	},
	'groups.subscriberAdded': {
		description:
			'A subscriber joined the group the webhook watches (groups/new-subscriber).',
		payload: SubscriberSchema,
		response: SubscriberSchema,
	},
	'groups.subscriberUnsubscribed': {
		description:
			'A subscriber left the group the webhook watches (groups/unsubscribed).',
		payload: SubscriberSchema,
		response: SubscriberSchema,
	},
	'campaigns.created': {
		description: 'A campaign was created (campaigns/new).',
		payload: SenderCampaignPayloadSchema,
		response: SenderCampaignPayloadSchema,
	},
	'bounces.created': {
		description:
			'A campaign or transactional email bounced (bounces/new), with the SMTP response.',
		payload: SenderBouncePayloadSchema,
		response: SenderBouncePayloadSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof senderWebhooksNested>;
