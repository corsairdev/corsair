import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookContractRequest,
	WebhookHandshakeResponse,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { TeamupcalendarContext } from '../index';

/** The name the plugin gives each event, by the name Teamup Calendar sends. */
const events = {
	'event.created': 'calendarEvent.created',
	'event.modified': 'calendarEvent.changed',
	'event.removed': 'calendarEvent.deleted',
	'event_signup.created': 'signup.created',
	'event_signup.modified': 'signup.changed',
	'event_signup.removed': 'signup.deleted',
	'event_comment.created': 'comment.created',
	'event_comment.modified': 'comment.changed',
	'event_comment.removed': 'comment.deleted',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'calendarEvent.created':
		'A calendar event was created. A delivery can carry several triggers: it is named after the first one, and changes lists them all.',
	'calendarEvent.changed':
		'A calendar event was changed. A delivery can carry several triggers: it is named after the first one, and changes lists them all.',
	'calendarEvent.deleted':
		'A calendar event was deleted. A delivery can carry several triggers: it is named after the first one, and changes lists them all.',
	'signup.created':
		'A signup for an event was created. A delivery can carry several triggers: it is named after the first one, and changes lists them all.',
	'signup.changed':
		'A signup for an event was changed. A delivery can carry several triggers: it is named after the first one, and changes lists them all.',
	'signup.deleted':
		'A signup for an event was deleted. A delivery can carry several triggers: it is named after the first one, and changes lists them all.',
	'comment.created':
		'A comment on an event was created. A delivery can carry several triggers: it is named after the first one, and changes lists them all.',
	'comment.changed':
		'A comment on an event was changed. A delivery can carry several triggers: it is named after the first one, and changes lists them all.',
	'comment.deleted':
		'A comment on an event was deleted. A delivery can carry several triggers: it is named after the first one, and changes lists them all.',
};

const id = z.union([z.string(), z.number()]).nullish().catch(undefined);
const incoming = z.looseObject({
	id: z.string().min(1),
	calendar: z.string(),
	// The guide shows one change here. Deliveries carry a list of them.
	dispatch: z.preprocess(
		(value) => (Array.isArray(value) ? value : [value]),
		z.array(
			z.looseObject({
				trigger: z.string(),
				event: z.looseObject({
					id,
					series_id: id,
					remote_id: id,
					subcalendar_ids: z.array(z.number()).nullish().catch(undefined),
				}),
			}),
		),
	),
});
// Titles, names, addresses and comments stay out: events.get returns them by this id.
const change = z.object({
	trigger: z.string(),
	eventId: id,
	seriesId: id,
	remoteId: id,
	subcalendarIds: z.array(z.number()).nullish(),
});
const normalized = z.object({
	/** The first change in the delivery that this plugin knows. */
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The same for each try of one delivery, so use it to skip repeats. */
	deliveryId: z.string(),
	calendar: z.string(),
	changes: z.array(change),
});

function read({
	id: deliveryId,
	calendar,
	dispatch,
}: z.output<typeof incoming>): Payload | undefined {
	const first = dispatch.find(({ trigger }) => Object.hasOwn(events, trigger));
	return (
		first && {
			event: first.trigger as Event,
			deliveryId,
			calendar,
			changes: dispatch.map(({ trigger, event }) => ({
				trigger,
				eventId: event.id,
				seriesId: event.series_id,
				remoteId: event.remote_id,
				subcalendarIds: event.subcalendar_ids,
			})),
		}
	);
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
	/^[a-f0-9]{64}$/.test(header(headers, 'teamup-signature') ?? '');

/** Teamup signs the raw body with the secret of the webhook. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const digest = header(headers, 'teamup-signature') ?? '';
	return Boolean(
		rawBody &&
			secret.trim() &&
			/^[a-f0-9]{64}$/.test(digest) &&
			timingSafeEqual(
				Buffer.from(digest, 'hex'),
				createHmac('sha256', secret).update(rawBody).digest(),
			),
	);
}

/** Teamup makes long secrets. Until one is saved there is none, or the one of 43 characters that Hub makes for itself. */
const unsaved = (secret: string) => /^([\w-]{43})?$/.test(secret.trim());

/**
 * Teamup tests a new address before it shows the secret, and wants a status 2xx.
 * It does not document that request, so only a body that cannot be an event is
 * answered, and only until a secret is saved. The answer tells nothing.
 */
function handshake(
	{ rawBody }: WebhookContractRequest,
	secret: string,
): WebhookHandshakeResponse | null {
	return unsaved(secret ?? '') && !eventLike(rawBody)
		? { status: 200, body: { ok: true } }
		: null;
}

/** Whether a body could be an event, also one of a kind that is not known here. */
function eventLike(rawBody: string) {
	if (!rawBody.trim()) return false;
	try {
		const body = JSON.parse(rawBody);
		return (
			Object(body) !== body ||
			Array.isArray(body) ||
			'event' in body ||
			'trigger' in body ||
			(body.dispatch !== undefined &&
				!(Array.isArray(body.dispatch) && !body.dispatch.length))
		);
	} catch {
		return true;
	}
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<TeamupcalendarContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Teamup Calendar signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Teamup Calendar event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	calendarEvent: {
		created: receive('event.created'),
		changed: receive('event.modified'),
		deleted: receive('event.removed'),
	},
	signup: {
		created: receive('event_signup.created'),
		changed: receive('event_signup.modified'),
		deleted: receive('event_signup.removed'),
	},
	comment: {
		created: receive('event_comment.created'),
		changed: receive('event_comment.modified'),
		deleted: receive('event_comment.removed'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Teamup Calendar sends.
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
	handshake,
};

type Result = BeforeHookResult<TeamupcalendarContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: TeamupcalendarContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: TeamupcalendarContext,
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
			async before(
				ctx: TeamupcalendarContext,
				request: WebhookRequest<Incoming>,
			) {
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
