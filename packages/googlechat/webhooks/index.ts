import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { z } from 'zod';
import type { GoogleChatContext } from '../index';
import type { PubSubOptions } from './pubsub-auth';
import { verifyPubSub } from './pubsub-auth';

/**
 * Given the tenant a delivery reached and the Workspace Events subscription
 * it came from (`subscriptions/ID`, the CloudEvent's `ce-source`), returns the
 * Pub/Sub push identity to verify, or undefined when that tenant did not
 * create that subscription. The push subscription in the result is only the
 * channel (JWT audience and service account): Hub may share it across tenants.
 */
export type EventsSubscriptionResolver = (
	tenantId: string | undefined,
	eventsSubscription: string,
) => PubSubOptions | undefined | Promise<PubSubOptions | undefined>;

// Google Workspace Events delivers Chat events to a Cloud Pub/Sub topic as CloudEvents.
// An authenticated push subscription forwards each one wrapped as
// { message: { attributes: { 'ce-type', 'ce-source', ... }, data: base64(JSON) }, subscription }.
// `ce-source` names the Workspace Events subscription that produced the event, which belongs to
// one tenant; the Pub/Sub push subscription (`subscription`) is only the delivery channel.
// https://developers.google.com/workspace/events#structure
// https://developers.google.com/workspace/events/guides/events-chat

function readPayload(request: RawWebhookRequest): unknown {
	if (typeof request.body !== 'string') return request.body;
	try {
		return JSON.parse(request.body);
	} catch {
		return undefined;
	}
}

const envelope = z.looseObject({
	message: z.looseObject({
		attributes: z.looseObject({
			'ce-type': z.string().min(1),
			'ce-id': z.string().min(1),
			'ce-source': z.string().nullish(),
			'ce-subject': z.string().nullish(),
			'ce-time': z.string().nullish(),
			'ce-specversion': z.string().nullish(),
			'ce-datacontenttype': z.string().nullish(),
		}),
		data: z.string().nullish(),
		messageId: z.string().min(1),
		publishTime: z.string().nullish(),
		orderingKey: z.string().nullish(),
	}),
	subscription: z.string().min(1),
	deliveryAttempt: z.number().nullish(),
});

type Envelope = z.infer<typeof envelope>;

/** `//workspaceevents.googleapis.com/subscriptions/ID`, the `ce-source` of every Chat and lifecycle event. */
const EVENTS_SOURCE =
	/^\/\/workspaceevents\.googleapis\.com\/(subscriptions\/[A-Za-z0-9_-]+)$/;

/** The Workspace Events subscription (`subscriptions/ID`) a delivery came from. */
function eventsSubscriptionOf(push: Envelope): string | undefined {
	return EVENTS_SOURCE.exec(push.message.attributes['ce-source'] ?? '')?.[1];
}

/** The CloudEvent carried by one Pub/Sub delivery, with its `data` decoded from base64 JSON. */
const chatEvent = z.looseObject({
	/** The Pub/Sub push subscription that delivered the event. */
	subscription: z.string(),
	/** The Workspace Events subscription that produced it (`subscriptions/ID`). */
	eventsSubscription: z.string(),
	messageId: z.string(),
	publishTime: z.string().nullish(),
	type: z.string(),
	id: z.string(),
	source: z.string().nullish(),
	subject: z.string().nullish(),
	time: z.string().nullish(),
	/** True for the batch variant of the event type (`...batchCreated` and so on). */
	batch: z.boolean(),
	/** The event payload, e.g. `{ message: {...} }` or, for a batch, `{ messages: [{ message: {...} }] }`. */
	data: z.record(z.string(), z.unknown()),
});

export type GoogleChatEvent = z.infer<typeof chatEvent>;

function decodeData(
	data: string | null | undefined,
): Record<string, unknown> | undefined {
	if (!data) return {};
	try {
		const parsed: unknown = JSON.parse(
			Buffer.from(data, 'base64').toString('utf8'),
		);
		return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
			? (parsed as Record<string, unknown>)
			: undefined;
	} catch {
		return undefined;
	}
}

function toEvent(
	push: Envelope,
	eventsSubscription: string,
): GoogleChatEvent | undefined {
	const data = decodeData(push.message.data);
	if (!data) return undefined;
	const attributes = push.message.attributes;
	const type = attributes['ce-type'];
	return {
		subscription: push.subscription,
		eventsSubscription,
		messageId: push.message.messageId,
		publishTime: push.message.publishTime ?? null,
		type,
		id: attributes['ce-id'],
		source: attributes['ce-source'] ?? null,
		subject: attributes['ce-subject'] ?? null,
		time: attributes['ce-time'] ?? null,
		batch: /\.batch[A-Z]\w*$/.test(type),
		data,
	};
}

function eventTypes(resource: string, actions: string[], batch: boolean) {
	return actions.flatMap((action) => {
		const single = `google.workspace.${resource}.${action}`;
		const batched = `google.workspace.${resource}.batch${action[0]?.toUpperCase()}${action.slice(1)}`;
		return batch ? [single, batched] : [single];
	});
}

function typeOf(request: RawWebhookRequest): string | undefined {
	const push = envelope.safeParse(readPayload(request));
	return push.success ? push.data.message.attributes['ce-type'] : undefined;
}

/** Every event type a webhook below accepts, for the plugin-level matcher. */
const knownTypes = new Set<string>();

function createWebhook(
	types: readonly string[],
): CorsairWebhook<GoogleChatContext, Envelope, GoogleChatEvent> {
	const accepted = new Set(types);
	for (const type of types) knownTypes.add(type);
	return {
		match: (request) => accepted.has(typeOf(request) ?? ''),
		handler: async (ctx, request) => {
			const push = envelope.safeParse(request.payload);
			const eventsSubscription = push.success
				? eventsSubscriptionOf(push.data)
				: undefined;
			if (
				!push.success ||
				!eventsSubscription ||
				!accepted.has(push.data.message.attributes['ce-type'])
			) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Google Chat event delivery',
				};
			}
			if (!request.hubVerified) {
				// The tenant must own the Workspace Events subscription; the push
				// subscription and its token only prove the delivery came from Pub/Sub.
				const expected = await ctx.options.pubsub?.(
					ctx.tenantId,
					eventsSubscription,
				);
				if (!expected || push.data.subscription !== expected.subscription) {
					return {
						success: false,
						statusCode: 400,
						error: 'Invalid Google Chat event delivery',
					};
				}
				if (!(await verifyPubSub(request.headers, expected))) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Pub/Sub identity',
					};
				}
			}
			const event = toEvent(push.data, eventsSubscription);
			if (!event) {
				return {
					success: false,
					statusCode: 400,
					error: 'Google Chat event data is not base64 JSON',
				};
			}
			return { success: true, statusCode: 200, data: event };
		},
	};
}

const chat = (resource: string, action: string, batch = true) =>
	createWebhook(eventTypes(`chat.${resource}.v1`, [action], batch));

export const webhooks = {
	messages: {
		created: chat('message', 'created'),
		updated: chat('message', 'updated'),
		deleted: chat('message', 'deleted'),
	},
	reactions: {
		created: chat('reaction', 'created'),
		deleted: chat('reaction', 'deleted'),
	},
	memberships: {
		created: chat('membership', 'created'),
		updated: chat('membership', 'updated'),
		deleted: chat('membership', 'deleted'),
	},
	spaces: {
		updated: chat('space', 'updated'),
		// Google sends no batch variant for deleted spaces.
		deleted: chat('space', 'deleted', false),
	},
	readState: {
		spaceUpdated: chat('spaceReadState', 'updated'),
		threadUpdated: chat('threadReadState', 'updated'),
	},
	availability: {
		updated: chat('availability', 'updated', false),
	},
	subscriptions: {
		expirationReminder: createWebhook([
			'google.workspace.events.subscription.v1.expirationReminder',
		]),
		suspended: createWebhook([
			'google.workspace.events.subscription.v1.suspended',
		]),
		expired: createWebhook(['google.workspace.events.subscription.v1.expired']),
	},
} as const;

const schemas = { payload: envelope, response: chatEvent };

export const webhookSchemas = {
	'messages.created': {
		...schemas,
		description:
			'A message was posted in a subscribed space (single or batch).',
	},
	'messages.updated': {
		...schemas,
		description: 'A message was edited (single or batch).',
	},
	'messages.deleted': {
		...schemas,
		description: 'A message was deleted (single or batch).',
	},
	'reactions.created': {
		...schemas,
		description: 'A reaction was added to a message (single or batch).',
	},
	'reactions.deleted': {
		...schemas,
		description: 'A reaction was removed from a message (single or batch).',
	},
	'memberships.created': {
		...schemas,
		description: 'A member joined or was added to a space (single or batch).',
	},
	'memberships.updated': {
		...schemas,
		description: "A member's role or state changed (single or batch).",
	},
	'memberships.deleted': {
		...schemas,
		description: 'A member left or was removed from a space (single or batch).',
	},
	'spaces.updated': {
		...schemas,
		description:
			'The space name, description or settings changed (single or batch).',
	},
	'spaces.deleted': { ...schemas, description: 'The space was deleted.' },
	'readState.spaceUpdated': {
		...schemas,
		description: "The subscribed user's space read state changed.",
	},
	'readState.threadUpdated': {
		...schemas,
		description: "The subscribed user's thread read state changed.",
	},
	'availability.updated': {
		...schemas,
		description: "The subscribed user's availability or custom status changed.",
	},
	'subscriptions.expirationReminder': {
		...schemas,
		description:
			'The Workspace Events subscription expires soon. Renew it with subscriptions.update.',
	},
	'subscriptions.suspended': {
		...schemas,
		description:
			'Google suspended the subscription, for example after lost access. Fix the cause, then call subscriptions.reactivate.',
	},
	'subscriptions.expired': {
		...schemas,
		description: 'The subscription expired and sends no more events.',
	},
} satisfies RequiredPluginWebhookSchemas<typeof webhooks>;

export function pluginWebhookMatcher(request: RawWebhookRequest) {
	return knownTypes.has(typeOf(request) ?? '');
}

/**
 * Routes a delivery by the Workspace Events subscription in `ce-source`, which
 * one tenant created, never by the Pub/Sub push subscription, which Hub may
 * share across tenants. Self-hosted, core keeps one `events_subscription`
 * link per account (a second replaces the first), so a tenant with several
 * subscriptions connects one account per subscription; Hub's link table
 * keeps several per tenant.
 */
export function pluginTenantWebhookMatcher(request: RawWebhookRequest) {
	const push = envelope.safeParse(readPayload(request));
	const eventsSubscription = push.success
		? eventsSubscriptionOf(push.data)
		: undefined;
	return eventsSubscription
		? { linkType: 'events_subscription', externalId: eventsSubscription }
		: null;
}
