import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { send } from '../client';
import type {
	DotdigitalContext,
	DotdigitalPlugin,
	DotdigitalPluginOptions,
} from '../index';

/** Vendor event name to its place in this plugin's webhook tree. */
const events = {
	'message.sent': 'message.sent',
	'message.sentRequest': 'message.requested',
	'message.delivered': 'message.delivered',
	'message.read': 'message.read',
	'message.expired': 'message.expired',
	'message.failed': 'message.failed',
	'message.inbound': 'message.received',
	'interaction.click': 'message.linkClicked',
	'complaint.received': 'message.complaintReceived',
	'profile.create': 'profile.created',
	'profile.update': 'profile.updated',
	'profile.delete': 'profile.deleted',
	'profile.undelete': 'profile.restored',
	'profile.devicesUpdated': 'profile.devicesChanged',
	'facebook.optin': 'profile.facebookOptedIn',
	'conversation.create': 'conversation.created',
	'conversation.update': 'conversation.updated',
	'conversation.delete': 'conversation.deleted',
	'conversation.undelete': 'conversation.restored',
	'conversation.participantAdded': 'conversation.participantAdded',
	'conversation.participantUpdated': 'conversation.participantUpdated',
	'conversation.participantDeleted': 'conversation.participantRemoved',
	'conversationMessage.sent': 'conversation.messageSent',
	'conversationMessage.delivered': 'conversation.messageDelivered',
	'conversationMessage.read': 'conversation.messageRead',
	'chat.create': 'chat.created',
	'chat.update': 'chat.updated',
	'chat.channelUpdated': 'chat.channelChanged',
	'chat.teamChanged': 'chat.teamChanged',
	'chat.status': 'chat.statusChanged',
	'chat.closed': 'chat.closed',
	'chat.delete': 'chat.deleted',
	'chat.participantAdded': 'chat.participantAdded',
	'chat.participantRemoved': 'chat.participantRemoved',
	'chatMessage.sent': 'chat.messageSent',
	'chatMessage.delivered': 'chat.messageDelivered',
	'chatMessage.read': 'chat.messageRead',
	'session.sessionStarted': 'session.started',
	'presence.available': 'presence.available',
	'presence.away': 'presence.away',
	'presence.offline': 'presence.offline',
} as const;
type Event = keyof typeof events;
const descriptions: Record<Event, string> = {
	'message.sent': 'A message went out.',
	'message.sentRequest': 'A message was handed over for sending.',
	'message.delivered': 'A message reached the recipient.',
	'message.read': 'A message was read.',
	'message.expired': 'A message expired before it was delivered.',
	'message.failed': "A message couldn't be sent on any channel.",
	'message.inbound': 'A message came in, with its text.',
	'interaction.click': 'Someone clicked a link in a message.',
	'complaint.received': 'A recipient marked an email as spam.',
	'profile.create': 'A messaging profile was created.',
	'profile.update': 'A messaging profile changed.',
	'profile.delete': 'A messaging profile was deleted.',
	'profile.undelete': 'A deleted messaging profile was restored.',
	'profile.devicesUpdated': "A profile's devices changed.",
	'facebook.optin': 'Someone opted in through Facebook.',
	'conversation.create': 'A conversation was created.',
	'conversation.update': 'A conversation changed.',
	'conversation.delete': 'A conversation was deleted.',
	'conversation.undelete': 'A deleted conversation was restored.',
	'conversation.participantAdded': 'Someone joined a conversation.',
	'conversation.participantUpdated': 'A conversation participant changed.',
	'conversation.participantDeleted': 'Someone left a conversation.',
	'conversationMessage.sent':
		'A message was posted to a conversation, with its text.',
	'conversationMessage.delivered': 'A conversation message was delivered.',
	'conversationMessage.read': 'A conversation message was read.',
	'chat.create': 'A chat started.',
	'chat.update': "A chat's name or description changed.",
	'chat.channelUpdated': 'A chat moved to another channel.',
	'chat.teamChanged': 'A chat moved to another team.',
	'chat.status': "A chat's status changed.",
	'chat.closed': 'A chat was closed.',
	'chat.delete': 'A chat was deleted.',
	'chat.participantAdded': 'Someone joined a chat.',
	'chat.participantRemoved': 'Someone left a chat.',
	'chatMessage.sent': 'A message was posted to a chat, with its text.',
	'chatMessage.delivered': 'A chat message was delivered.',
	'chatMessage.read': 'A chat message was read.',
	'session.sessionStarted': 'An App Messaging session started.',
	'presence.available': 'An agent became available.',
	'presence.away': 'An agent went away.',
	'presence.offline': 'An agent went offline.',
};

const id = z.union([z.string(), z.number()]);
const text = z.string().nullish();
const party = z.object({ id: id.nullish(), profileId: text }).nullish();
// A part's data is text, or an object for a button reply.
const parts = z
	.array(
		z.object({
			name: text,
			type: text,
			url: text,
			// Only read when it is text. The rest belongs to the message type.
			data: z.union([z.string(), z.record(z.string(), z.unknown())]).nullish(),
			size: z.number().nullish(),
		}),
	)
	.nullish();
const envelope = z.object({
	eventId: text,
	name: z.string(),
	timestamp: text,
	/** Presence events name the agent here. */
	profileId: text,
	payload: z
		.object({
			id: id.nullish(),
			profileId: text,
			conversationId: text,
			chatId: text,
			teamId: text,
			channelId: text,
			channel: text,
			status: text,
			direction: text,
			role: text,
			body: text,
			from: z.looseObject({ profileId: text }).nullish(),
			messageParts: parts,
			parts,
			details: z.object({ channel: text, reason: text }).nullish(),
			request: z.object({ channel: text, to: party }).nullish(),
			context: z
				.object({
					from: party,
					conversationId: text,
					chatId: text,
					teamId: text,
					direction: text,
				})
				.nullish(),
			correlation: z.object({ channel: text, messageId: text }).nullish(),
		})
		.nullish(),
});
// What the vendor sends, as far as this plugin reads it.
const incoming = z.union([envelope, z.array(envelope)]);
// These carry a message someone wrote, so it is passed on.
const messages = [
	'message.inbound',
	'chatMessage.sent',
	'conversationMessage.sent',
];
// What a hook receives: IDs to look the record up with, and the text of a message.
const delivery = z.object({
	/** The first event of the delivery. In a batch, others can follow in items. */
	event: z.enum(Object.keys(events) as Event[]),
	items: z.array(
		z.object({
			event: z.string(),
			/** The same for a repeat of the same event. */
			eventId: text,
			timestamp: text,
			/** The message, chat, conversation or profile. For a link click, the address. */
			id: id.nullish(),
			/** The message that a reply, click or complaint belongs to. */
			messageId: text,
			profileId: text,
			conversationId: text,
			chatId: text,
			teamId: text,
			channel: text,
			status: text,
			direction: text,
			role: text,
			reason: text,
			/** Only on messages people sent or posted. */
			message: z
				.object({ from: z.looseObject({}).nullish(), body: text, parts })
				.nullish(),
		}),
	),
});
type Incoming = z.input<typeof incoming>;
type Delivery = z.output<typeof delivery>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}

// A direct delivery supplies the raw text, while Hub can supply a parsed body.
// The body is whatever was sent. The schemas read it field by field.
function parse(body: unknown, headers: RawWebhookRequest['headers']) {
	try {
		const message = typeof body === 'string' ? JSON.parse(body) : body;
		const known = [incoming.parse(message)]
			.flat()
			.filter(({ name }) => Object.hasOwn(events, name));
		if (!known.length) return undefined;
		return delivery.parse({
			event: known[0]?.name,
			items: known.map(
				({ name, eventId, timestamp, profileId, payload: v }) => ({
					event: name,
					eventId,
					timestamp,
					id: v?.id,
					messageId: v?.correlation?.messageId,
					profileId:
						profileId ??
						v?.profileId ??
						v?.from?.profileId ??
						v?.request?.to?.profileId ??
						v?.context?.from?.id?.toString(),
					conversationId: v?.conversationId ?? v?.context?.conversationId,
					chatId: v?.chatId ?? v?.context?.chatId,
					teamId: v?.teamId ?? v?.context?.teamId,
					channel:
						v?.channel ??
						v?.channelId ??
						v?.details?.channel ??
						v?.request?.channel ??
						v?.correlation?.channel,
					status: v?.status,
					direction: v?.direction ?? v?.context?.direction,
					role: v?.role,
					reason: v?.details?.reason,
					message: messages.includes(name)
						? {
								from: v?.from ?? v?.context?.from,
								body: v?.body,
								parts: v?.messageParts ?? v?.parts,
							}
						: undefined,
				}),
			),
		});
	} catch {
		return undefined;
	}
}

/** Compares bytes, since an odd character can make equal texts differ in length. */
function sameText(sent: string, expected: string) {
	const [a, b] = [Buffer.from(sent), Buffer.from(expected)];
	return a.length === b.length && timingSafeEqual(a, b);
}

function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const sent = header(request.headers, 'x-comapi-signature');
	if (!secret?.trim() || !request.rawBody || !sent) return false;
	const expected = createHmac('sha1', secret)
		.update(request.rawBody)
		.digest('hex');
	return sameText(sent.toLowerCase(), expected);
}

export function match(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'x-comapi-signature') &&
			parse(request.body, request.headers),
	);
}

// Remembers what a before hook changed, so the handler doesn't parse the original again.
const changed = new WeakMap<WebhookRequest, Delivery>();

function receive(
	event: (typeof events)[Event],
): CorsairWebhook<DotdigitalContext, Incoming, Delivery> {
	return {
		match: (request) => {
			const kind =
				match(request) && parse(request.body, request.headers)?.event;
			return Boolean(kind) && events[kind as Event] === event;
		},
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'The Dotdigital signature is missing or wrong',
				};
			const data = changed.has(request)
				? delivery.safeParse(changed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || events[data.event] !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'The body is not this Dotdigital event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	message: {
		sent: receive('message.sent'),
		requested: receive('message.requested'),
		delivered: receive('message.delivered'),
		read: receive('message.read'),
		expired: receive('message.expired'),
		failed: receive('message.failed'),
		received: receive('message.received'),
		linkClicked: receive('message.linkClicked'),
		complaintReceived: receive('message.complaintReceived'),
	},
	profile: {
		created: receive('profile.created'),
		updated: receive('profile.updated'),
		deleted: receive('profile.deleted'),
		restored: receive('profile.restored'),
		devicesChanged: receive('profile.devicesChanged'),
		facebookOptedIn: receive('profile.facebookOptedIn'),
	},
	conversation: {
		created: receive('conversation.created'),
		updated: receive('conversation.updated'),
		deleted: receive('conversation.deleted'),
		restored: receive('conversation.restored'),
		participantAdded: receive('conversation.participantAdded'),
		participantUpdated: receive('conversation.participantUpdated'),
		participantRemoved: receive('conversation.participantRemoved'),
		messageSent: receive('conversation.messageSent'),
		messageDelivered: receive('conversation.messageDelivered'),
		messageRead: receive('conversation.messageRead'),
	},
	chat: {
		created: receive('chat.created'),
		updated: receive('chat.updated'),
		channelChanged: receive('chat.channelChanged'),
		teamChanged: receive('chat.teamChanged'),
		statusChanged: receive('chat.statusChanged'),
		closed: receive('chat.closed'),
		deleted: receive('chat.deleted'),
		participantAdded: receive('chat.participantAdded'),
		participantRemoved: receive('chat.participantRemoved'),
		messageSent: receive('chat.messageSent'),
		messageDelivered: receive('chat.messageDelivered'),
		messageRead: receive('chat.messageRead'),
	},
	session: { started: receive('session.started') },
	presence: {
		available: receive('presence.available'),
		away: receive('presence.away'),
		offline: receive('presence.offline'),
	},
};

export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([name, path]) => [
		path,
		{
			// What the hooks receive. The vendor's own shape is `incoming`.
			payload: delivery.extend({ event: z.literal(name) }),
			response: delivery.extend({ event: z.literal(name) }),
			description: descriptions[name as Event],
		},
	]),
);

// Frequent events that are only sent to a webhook made by hand.
const byHand = /^(presence|session)\.|^message\.sentRequest$/;

const hook = z.object({ id, name: z.string().nullish() });

// Our webhooks carry this mark as their name, so nobody else's is ever touched.
const markOf = (target: string) =>
	`Corsair ${createHash('sha256').update(target).digest('hex').slice(0, 24)}`;

async function remove(key: string, webhookId: string | number) {
	try {
		await send(key, 'webhooks.delete', { webhookId });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

async function needsAccess<T>(run: () => Promise<T>) {
	try {
		return await run();
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('missing_scope', 'webhooks');
		throw error;
	}
}

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.rawBody, request.headers);
		return data ? events[data.event] : null;
	},
	async subscribe({ key }: { key: string }, { target, secret, current }) {
		return needsAccess(async () => {
			const mark = markOf(target);
			const [all, offered] = await Promise.all([
				send(key, 'webhooks.list', {}).then((r) => z.array(hook).parse(r)),
				send(key, 'webhooks.listEvents', {}).then((r) =>
					z.array(z.object({ type: z.string() })).parse(r),
				),
			]);
			const same = all.filter((row) => row.name === mark);
			// The webhook Hub knows moves to a new address in place.
			const have =
				all.find((row) => String(row.id) === current?.vendorId) ?? same[0];
			const settings = {
				name: mark,
				url: target,
				secret,
				batch: false,
				// An account is only offered the events its features can send.
				subscriptions: offered
					.filter(
						({ type }) => Object.hasOwn(events, type) && !byHand.test(type),
					)
					.map(({ type }) => ({ type, filters: [] })),
			};
			// Saving again also repairs a changed secret or list of events.
			const saved = hook.parse(
				have
					? await send(key, 'webhooks.update', {
							webhookId: have.id,
							...settings,
						})
					: await send(key, 'webhooks.create', settings),
			);
			const vendorId = String(saved.id);
			for (const row of same)
				if (String(row.id) !== vendorId) await remove(key, row.id);
			return { vendorId };
		});
	},
	async unsubscribe({ key }: { key: string }, { vendorId }) {
		// The ID Hub stored for the webhook that subscribe made.
		await needsAccess(() => remove(key, vendorId));
	},
};

type Before = BeforeHookResult<DotdigitalContext, WebhookRequest<Delivery>>;
type SafeHook = {
	before?: (
		ctx: DotdigitalContext,
		request: WebhookRequest<Delivery>,
	) => Before | Promise<Before>;
	after?: (
		ctx: DotdigitalContext,
		response: WebhookResponse<Delivery>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};

/** Runs a before hook only after the delivery has proved where it came from. */
export function protectHooks(
	hooks: SafeHooks | undefined,
): DotdigitalPlugin<DotdigitalPluginOptions>['webhookHooks'] {
	if (!hooks) return hooks;
	const guard = (path: string, hook: SafeHook | undefined) => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			async before(ctx: DotdigitalContext, request: WebhookRequest<Incoming>) {
				const proven = request.hubVerified === true || verify(request, ctx.key);
				const payload = proven
					? parse(request.rawBody ?? request.payload, request.headers)
					: undefined;
				if (!payload || events[payload.event] !== path)
					return { ctx, args: request, continue: true };
				const next = await before(ctx, {
					headers: { ...request.headers },
					query: request.query,
					payload,
				});
				const args = { ...request };
				changed.set(args, next.args.payload);
				return { ...next, args };
			},
		};
	};
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => [
					action,
					guard(`${group}.${action}`, hook),
				]),
			),
		]),
		// The guarded hooks keep the shape the caller passed in.
	) as DotdigitalPlugin<DotdigitalPluginOptions>['webhookHooks'];
}
