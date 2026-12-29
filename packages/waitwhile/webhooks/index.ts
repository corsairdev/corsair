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
import type { WaitwhileContext } from '../index';
import { subscriber } from './subscribe';

/** The name the plugin gives each event, by the name Waitwhile sends. */
const events = {
	'visit.created': 'visit.created',
	'visit.updated': 'visit.changed',
	'visit.removed': 'visit.deleted',
	'message.created': 'message.created',
	'message.updated': 'message.changed',
	'location-status.updated': 'locationStatus.changed',
	'location.created': 'location.created',
	'location.updated': 'location.changed',
	'location.removed': 'location.deleted',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'visit.created': 'A guest joined a waitlist or a booking was made.',
	'visit.changed':
		'A visit changed. previousState says what it was before, when its state changed.',
	'visit.deleted':
		'A visit was deleted through the API, or with its customer. Staff who take a guest off the list cause visit.changed instead, with the state COMPLETE.',
	'message.created': 'A message was sent to a guest or came in from one.',
	'message.changed': 'A message changed, such as its delivery.',
	'locationStatus.changed':
		'How busy a location is changed. It can come often.',
	'location.created': 'A location was created.',
	'location.changed': 'The settings of a location changed.',
	'location.deleted': 'A location was deleted.',
};

const id = z.string().min(1);
// A part of the record that is missing or odd is left out. It never drops the event.
const maybe = id
	.nullish()
	.transform((value) => value ?? undefined)
	.catch(undefined);
const record = z.looseObject({
	id: maybe,
	locationId: maybe,
	customerId: maybe,
	visitId: maybe,
	state: maybe,
	tags: z.array(z.string()).optional().catch(undefined),
	isIncoming: z.boolean().optional().catch(undefined),
});
const incoming = z.looseObject({
	/** The id of the event. */
	id,
	created: z.string(),
	type: z.enum(Object.keys(events) as [Event, ...Event[]]),
	accountId: maybe,
	data: record.optional().catch(undefined),
	// A change comes as the record before and after it.
	before: record.nullish().catch(undefined),
	after: record.nullish().catch(undefined),
});
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The same when Waitwhile sends an event again. */
	eventId: id,
	createdAt: z.string(),
	accountId: z.string().optional(),
	/** The visit, message or location the event is about. */
	id: z.string().optional(),
	locationId: z.string().optional(),
	customerId: z.string().optional(),
	/** Of a message: the visit it belongs to. */
	visitId: z.string().optional(),
	/** Of a visit, such as WAITING or SERVING, or of a message. */
	state: z.string().optional(),
	previousState: z.string().optional(),
	/** Of a visit, such as ARRIVED or CANCELLED. */
	tags: z.array(z.string()).optional(),
	/** Of a message: whether it came from the guest. */
	incoming: z.boolean().optional(),
});

function read(value: z.output<typeof incoming>): Payload {
	const { type, before } = value;
	const about = value.data ?? value.after;
	const was = before?.state;
	return normalized.parse({
		event: type,
		eventId: value.id,
		createdAt: value.created,
		accountId: value.accountId,
		id: about?.id ?? before?.id,
		locationId: about?.locationId,
		customerId: about?.customerId,
		visitId: about?.visitId,
		state: about?.state,
		previousState: was === about?.state ? undefined : was,
		tags: about?.tags,
		incoming: about?.isIncoming,
	});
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
function parse(
	headers: RawWebhookRequest['headers'],
	body: unknown,
): Payload | undefined {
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
	Boolean(header(headers, 'x-waitwhile-signature'));

/**
 * Waitwhile signs the address of the webhook and the raw body: https://developers.waitwhile.com/reference/postwebhooks.
 * The saved secret holds that address after a space, because a server behind a proxy sees another one.
 */
function verify(
	{ headers, rawBody, url }: Delivery & { url?: string },
	secret: string,
) {
	const [key, address = url] = secret.trim().split(/\s+/);
	if (!rawBody || !key || !address) return false;
	const given = Buffer.from(
		header(headers, 'x-waitwhile-signature') ?? '',
		'base64',
	);
	const expected = createHmac('sha256', key)
		.update(address + rawBody, 'utf8')
		.digest();
	return given.length === expected.length && timingSafeEqual(given, expected);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.headers, request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<WaitwhileContext, Incoming, Payload> {
	return {
		match: (request) =>
			match(request) && parse(request.headers, request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Waitwhile signature',
				};
			const data =
				changed.get(request) ??
				parse(request.headers, request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Waitwhile event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	visit: {
		created: receive('visit.created'),
		changed: receive('visit.updated'),
		deleted: receive('visit.removed'),
	},
	message: {
		created: receive('message.created'),
		changed: receive('message.updated'),
	},
	locationStatus: { changed: receive('location-status.updated') },
	location: {
		created: receive('location.created'),
		changed: receive('location.updated'),
		deleted: receive('location.removed'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Waitwhile sends.
			payload: normalized.extend({ event: z.literal(event as Event) }),
			response: normalized,
			description: descriptions[path],
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.headers, request.rawBody);
		return data ? events[data.event] : null;
	},
	...subscriber(Object.keys(events)),
};

type Result = BeforeHookResult<WaitwhileContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: WaitwhileContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: WaitwhileContext,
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
			async before(ctx: WaitwhileContext, request: WebhookRequest<Incoming>) {
				const payload =
					request.hubVerified === true || (await verify(request, ctx.key))
						? parse(request.headers, request.rawBody ?? request.payload)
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
