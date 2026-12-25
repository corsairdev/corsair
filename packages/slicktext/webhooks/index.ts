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
import type { SlicktextContext } from '../index';

/** The name the plugin gives each event, by the name SlickText sends. */
const events = {
	contact_created: 'contact.created',
	contact_updated: 'contact.updated',
	contact_deleted: 'contact.deleted',
	campaign_sent: 'campaign.sent',
	campaign_failed: 'campaign.failed',
	inbox_message_received: 'conversation.messageReceived',
	inbox_thread_status_changed: 'conversation.statusChanged',
	inbox_thread_assignee_changed: 'conversation.assigneeChanged',
	inbox_thread_tags_changed: 'conversation.tagsChanged',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'contact.created':
		'A contact was added, by hand, by an import, the API, a popup, a landing page, a keyword, the inbox or another app.',
	'contact.updated': 'The details or the opt-in status of a contact changed.',
	'contact.deleted': 'A contact was deleted.',
	'campaign.sent': 'A campaign was sent.',
	'campaign.failed':
		'A campaign failed. campaigns.get has the reason in status_detail.',
	'conversation.messageReceived':
		'Someone wrote to the inbox. The event has ids only; conversations.get has the text.',
	'conversation.statusChanged':
		'A conversation was opened, set to pending or closed.',
	'conversation.assigneeChanged':
		'A conversation went to a teammate, or has none any more.',
	'conversation.tagsChanged':
		'The tags of a conversation changed. tagIds has the new ones.',
};

// Only the name is required: one odd field must not lose the event.
const words = z.string().nullish().catch(undefined);
const ref = z.union([z.number(), z.string()]).nullish().catch(undefined);
const incoming = z.looseObject({
	name: z.enum(Object.keys(events) as [Event, ...Event[]]),
	id: words,
	attempts: z.number().nullish().catch(undefined),
	date: words,
	data: z
		.looseObject({
			_id: words,
			contact_id: ref,
			campaign_id: ref,
			_brand_id: ref,
			status: words,
			opt_in_status: words,
			unread: ref,
			_last_message_id: words,
			_assigned_to_user_id: ref,
			_inbox_tag_ids: z
				.array(z.union([z.number(), z.string()]))
				.nullish()
				.catch(undefined),
		})
		.nullish()
		.catch(undefined),
});
// Names, phone numbers and texts stay out.
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The same for every attempt to deliver this event. */
	eventId: words,
	attempt: z.number().nullish(),
	date: words,
	brandId: ref,
	contactId: ref,
	campaignId: ref,
	conversationId: words,
	/** Of a campaign or a conversation. */
	status: words,
	/** Such as subscribed. */
	optInStatus: words,
	/** 1 while nobody has read it. */
	unread: ref,
	lastMessageId: words,
	assignedUserId: ref,
	tagIds: z.array(z.union([z.number(), z.string()])).nullish(),
});

function read({
	name,
	id,
	attempts,
	date,
	data,
}: z.output<typeof incoming>): Payload {
	return {
		event: name,
		eventId: id,
		attempt: attempts,
		date,
		brandId: data?._brand_id,
		contactId: data?.contact_id,
		campaignId: data?.campaign_id,
		conversationId: data?._id,
		status: data?.status,
		optInStatus: data?.opt_in_status,
		unread: data?.unread,
		lastMessageId: data?._last_message_id,
		assignedUserId: data?._assigned_to_user_id,
		tagIds: data?._inbox_tag_ids,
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
	Boolean(header(headers, 'x-slicktext-signature'));

/** SlickText signs the raw body with the secret of the webhook. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const signature = header(headers, 'x-slicktext-signature') ?? '';
	if (!secret || !rawBody) return false;
	const expected = createHmac('sha256', secret).update(rawBody).digest();
	// The documentation does not say how the 32 bytes are written.
	const given = /^[a-f0-9]{64}$/i.test(signature)
		? Buffer.from(signature, 'hex')
		: /^[A-Za-z0-9+/]{43}=$/.test(signature)
			? Buffer.from(signature, 'base64')
			: undefined;
	return given !== undefined && timingSafeEqual(given, expected);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<SlicktextContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid SlickText signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid SlickText event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	contact: {
		created: receive('contact_created'),
		updated: receive('contact_updated'),
		deleted: receive('contact_deleted'),
	},
	campaign: {
		sent: receive('campaign_sent'),
		failed: receive('campaign_failed'),
	},
	conversation: {
		messageReceived: receive('inbox_message_received'),
		statusChanged: receive('inbox_thread_status_changed'),
		assigneeChanged: receive('inbox_thread_assignee_changed'),
		tagsChanged: receive('inbox_thread_tags_changed'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what SlickText sends.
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

type Result = BeforeHookResult<SlicktextContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: SlicktextContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: SlicktextContext,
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
			async before(ctx: SlicktextContext, request: WebhookRequest<Incoming>) {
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
