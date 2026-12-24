import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { WebinargeekContext } from '../index';

/** The name the plugin gives each event, by the name WebinarGeek sends. */
const events = {
	webinar_subscribed: 'registration.created',
	webinar_question_request: 'questionRequest.created',
	activity: 'activity.received',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'registration.created': 'Someone registered for a broadcast.',
	'questionRequest.created':
		'Someone asked a Q&A question, during a webinar or while registering. Needs the trigger "New Q&A question (before moderation)".',
	'activity.received':
		'Any other trigger, such as an unsubscribe, a payment, a viewer, a no-show or a webinar that ended. eventName says which.',
};

// Only the ids are read from most records, and one odd id must not lose the event.
const id = z.union([z.string(), z.number()]).nullish().catch(undefined);
const linked = z
	.looseObject({ id, webinar_id: id, episode_id: id, broadcast_id: id })
	.nullish()
	.catch(undefined);
const incoming = z.looseObject({
	id: z.union([z.string(), z.number()]),
	event: z.string().min(1),
	entity_type: z.string(),
	timestamp: z.union([z.string(), z.number()]).nullish(),
	entity: z.looseObject({
		id,
		webinar_id: id,
		episode_id: id,
		broadcast_id: id,
		subscription_id: id,
		webinar: linked,
		episode: linked,
		broadcast: linked,
		subscription: linked,
		question: z.string().nullish().catch(undefined),
	}),
});
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The name WebinarGeek gave the event. */
	eventName: z.string(),
	deliveryId: z.string(),
	timestamp: z.union([z.string(), z.number()]).nullish(),
	entityType: z.string(),
	entityId: id,
	webinarId: id,
	episodeId: id,
	broadcastId: id,
	subscriptionId: id,
	question: z.string().nullish(),
});

function read(value: z.output<typeof incoming>): Payload {
	const { entity, event, entity_type } = value;
	const { subscription, broadcast, episode } = entity;
	return {
		event:
			event !== 'activity' && Object.hasOwn(events, event)
				? (event as Event)
				: 'activity',
		eventName: event,
		deliveryId: String(value.id),
		timestamp: value.timestamp,
		entityType: entity_type,
		entityId: entity.id,
		webinarId: entity.webinar_id ?? entity.webinar?.id ?? episode?.webinar_id,
		episodeId: entity.episode_id ?? episode?.id ?? broadcast?.episode_id,
		broadcastId:
			entity.broadcast_id ??
			broadcast?.id ??
			(entity_type === 'Broadcast' ? entity.id : undefined),
		subscriptionId:
			entity.subscription_id ??
			subscription?.id ??
			(entity_type === 'Subscription' ? entity.id : undefined),
		...(event === 'webinar_question_request' && { question: entity.question }),
	};
}
type Incoming = z.input<typeof incoming>;
type Payload = z.output<typeof normalized>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	// A header sent twice could show one value to the check and another to the reader.
	const value = found.length === 1 ? found[0]![1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

// A delivery is untrusted until its signature and shape have been checked.
function parse(body: unknown): Payload | undefined {
	try {
		const value = incoming.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return value.success ? read(value.data) : undefined;
	} catch {
		return undefined;
	}
}

type Delivery = { headers: RawWebhookRequest['headers']; rawBody?: string };

const marked = (headers: RawWebhookRequest['headers']) =>
	/^webinargeek\b/i.test(header(headers, 'user-agent') ?? '') &&
	(header(headers, 'signature') ?? '').startsWith('sha256=');

/** WebinarGeek signs the raw body with the secret set on the webhook. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const digest = /^sha256=([a-f0-9]{64})$/.exec(
		header(headers, 'signature') ?? '',
	)?.[1];
	return Boolean(
		rawBody &&
			secret.trim() &&
			digest &&
			timingSafeEqual(
				Buffer.from(digest, 'hex'),
				createHmac('sha256', secret).update(rawBody).digest(),
			) &&
			parse(rawBody),
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<WebinargeekContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid WebinarGeek signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid WebinarGeek event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	registration: { created: receive('webinar_subscribed') },
	questionRequest: { created: receive('webinar_question_request') },
	activity: { received: receive('activity') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what WebinarGeek sends.
			payload: normalized.extend({ event: z.literal(event as Event) }),
			response: normalized,
			description: descriptions[path],
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.rawBody);
		return data ? events[data.event] : null;
	},
};

type Result = BeforeHookResult<WebinargeekContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: WebinargeekContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: WebinargeekContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: Hook;
	};
};
type HookMap = Record<string, Record<string, Hook | undefined> | undefined>;

/** Runs a caller's `before` hook only on a delivery whose signature holds, and only with its normalized fields. */
export function protectHooks(hooks: SafeHooks | undefined) {
	const guard = (path: string, hook: Hook | undefined) => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			async before(ctx: WebinargeekContext, request: WebhookRequest<Incoming>) {
				const payload =
					request.hubVerified === true || (await verify(request, ctx.key))
						? parse(request.rawBody ?? request.payload)
						: undefined;
				if (!payload || events[payload.event] !== path)
					return { ctx, args: request, continue: true };
				const next = await before(ctx, {
					headers: { ...request.headers },
					query: request.query,
					payload,
				});
				const args = { ...request };
				changed.set(args, normalized.parse(next.args.payload));
				return { ...next, args };
			},
		};
	};
	return (
		hooks &&
		Object.fromEntries(
			Object.entries(hooks as HookMap).map(([group, actions]) => [
				group,
				Object.fromEntries(
					Object.entries(actions ?? {}).map(([name, hook]) => [
						name,
						guard(`${group}.${name}`, hook),
					]),
				),
			]),
		)
	);
}
