import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { BeehiivContext } from '../index';

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

function eventType(body: unknown): string | undefined {
	if (typeof body !== 'object' || body === null || !('event_type' in body))
		return undefined;
	return typeof body.event_type === 'string' ? body.event_type : undefined;
}

function parseBody(body: string): unknown {
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function verifyBeehiivSignature(
	request: WebhookRequest,
	secret: string,
	now = Date.now(),
): boolean {
	const id = header(request.headers, 'svix-id');
	const timestamp = header(request.headers, 'svix-timestamp');
	const signatures = header(request.headers, 'svix-signature');
	if (
		!id ||
		!timestamp ||
		!signatures ||
		!request.rawBody ||
		!secret.startsWith('whsec_')
	)
		return false;
	if (
		!/^\d+$/.test(timestamp) ||
		Math.abs(now - Number(timestamp) * 1000) > 300_000
	)
		return false;
	const encoded = secret.slice('whsec_'.length);
	if (!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return false;
	const key = Buffer.from(encoded, 'base64');
	if (key.length === 0) return false;

	const expected = createHmac('sha256', key)
		.update(`${id}.${timestamp}.${request.rawBody}`)
		.digest();
	return signatures.split(/\s+/).some((entry) => {
		const match = /^v1,([A-Za-z0-9+/]+={0,2})$/.exec(entry);
		if (!match?.[1]) return false;
		const actual = Buffer.from(match[1], 'base64');
		return (
			actual.length === expected.length && timingSafeEqual(actual, expected)
		);
	});
}

function payloadSchema<Name extends string>(name: Name) {
	return z.looseObject({
		event_type: z.literal(name),
		event_timestamp: z.number().int().optional(),
		uid: z.string().optional(),
		// Each event type uses its own payload. Retain all provider fields.
		data: z.looseObject({}).optional(),
	});
}

function delivery<Name extends EventName>(name: Name) {
	const schema = payloadSchema(name);
	type Payload = z.infer<typeof schema>;
	const handler: CorsairWebhook<BeehiivContext, unknown, Payload> = {
		match: (request) => matchBeehiivEvent(request) === name,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyBeehiivSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid beehiiv webhook signature',
				};
			}
			const parsed = schema.safeParse(parseBody(request.rawBody ?? ''));
			return parsed.success
				? { success: true, data: parsed.data }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid beehiiv webhook payload',
					};
		},
	};
	return { handler, schema };
}

const events = {
	newsletterListSubscriptions: {
		subscribed: 'newsletter_list_subscription.subscribed',
		unsubscribed: 'newsletter_list_subscription.unsubscribed',
		paused: 'newsletter_list_subscription.paused',
		resumed: 'newsletter_list_subscription.resumed',
	},
	podcastEpisodes: {
		published: 'podcasts.episode.published',
		updated: 'podcasts.episode.updated',
		archived: 'podcasts.episode.archived',
		deleted: 'podcasts.episode.deleted',
	},
	podcastPrivateFeeds: {
		activated: 'podcasts.private_feed.activated',
		accessRevoked: 'podcasts.private_feed.access_revoked',
		deactivated: 'podcasts.private_feed.deactivated',
	},
	posts: {
		sent: 'post.sent',
		updated: 'post.updated',
		scheduled: 'post.scheduled',
	},
	subscriptions: {
		created: 'subscription.created',
		confirmed: 'subscription.confirmed',
		deleted: 'subscription.deleted',
		upgraded: 'subscription.upgraded',
		downgraded: 'subscription.downgraded',
		paused: 'subscription.paused',
		resumed: 'subscription.resumed',
	},
	subscriptionTiers: {
		created: 'subscription.tier.created',
		deleted: 'subscription.tier.deleted',
		paused: 'subscription.tier.paused',
		resumed: 'subscription.tier.resumed',
	},
	surveys: { responseSubmitted: 'survey.response_submitted' },
} as const;

type Events = typeof events;
type EventName = {
	[Group in keyof Events]: Events[Group][keyof Events[Group]];
}[keyof Events];
const knownTypes = new Set<string>(
	Object.values(events).flatMap((group) => Object.values(group)),
);

function matchBeehiivEvent(request: RawWebhookRequest): string | undefined {
	const body =
		typeof request.body === 'string' ? parseBody(request.body) : request.body;
	const name = eventType(body);
	return name && knownTypes.has(name) ? name : undefined;
}

export const matchBeehiivWebhook = (request: RawWebhookRequest) =>
	Boolean(header(request.headers, 'svix-signature')) &&
	matchBeehiivEvent(request) !== undefined;

export function matchBeehiivTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!matchBeehiivWebhook(request)) return null;
	const publicationId = request.query?.publication_id;
	return typeof publicationId === 'string' && publicationId.startsWith('pub_')
		? { linkType: 'publication_id', externalId: publicationId }
		: null;
}

type Webhooks = {
	[Group in keyof Events]: {
		[Action in keyof Events[Group]]: CorsairWebhook<
			BeehiivContext,
			unknown,
			z.infer<
				ReturnType<typeof payloadSchema<Extract<Events[Group][Action], string>>>
			>
		>;
	};
};
const webhookSchemas: Record<string, { payload: z.ZodType }> = {};
const entries = Object.entries(events).map(([group, groupEvents]) => [
	group,
	Object.fromEntries(
		Object.entries(groupEvents).map(([action, name]) => {
			const { handler, schema } = delivery(name);
			webhookSchemas[`${group}.${action}`] = { payload: schema };
			return [action, handler];
		}),
	),
]);
// The entries are created directly from the same event groups and actions.
export const beehiivWebhooks = Object.fromEntries(entries) as Webhooks;
export const beehiivWebhookSchemas = webhookSchemas;
