import { timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { OwnerRezContext } from '../index';

/** The name the plugin gives each event, by the name OwnerRez sends. */
const events = {
	'booking.entity_create': 'booking.created',
	'booking.entity_update': 'booking.updated',
	'booking.entity_delete': 'booking.deleted',
	'guest.entity_create': 'guest.created',
	'guest.entity_update': 'guest.updated',
	'guest.entity_delete': 'guest.deleted',
	'inquiry.entity_create': 'inquiry.created',
	'inquiry.entity_update': 'inquiry.updated',
	'inquiry.entity_delete': 'inquiry.deleted',
	'property.entity_create': 'property.created',
	'property.entity_update': 'property.updated',
	'property.entity_delete': 'property.deleted',
	'quote.entity_create': 'quote.created',
	'quote.entity_update': 'quote.updated',
	'quote.entity_delete': 'quote.deleted',
	'thread_message.entity_create': 'message.created',
	'thread_message.entity_update': 'message.updated',
	'thread_message.entity_delete': 'message.deleted',
	'thread.entity_create': 'thread.created',
	'thread.entity_update': 'thread.updated',
	'thread.entity_delete': 'thread.deleted',
	'surcharge.entity_create': 'surcharge.created',
	'surcharge.entity_update': 'surcharge.updated',
	'surcharge.entity_delete': 'surcharge.deleted',
	'task.entity_create': 'task.created',
	'task.entity_update': 'task.updated',
	'task.entity_delete': 'task.deleted',
	'expense.entity_create': 'expense.created',
	'expense.entity_update': 'expense.updated',
	'expense.entity_delete': 'expense.deleted',
	'review.entity_create': 'review.created',
	'review.entity_update': 'review.updated',
	'review.entity_delete': 'review.deleted',
	'note.entity_create': 'note.created',
	'note.entity_update': 'note.updated',
	'note.entity_delete': 'note.deleted',
	application_authorization_revoked: 'application.revoked',
	'api_application.webhook_test': 'application.tested',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'booking.created': 'A booking was created.',
	'booking.updated': 'A booking was updated.',
	'booking.deleted': 'A booking was deleted.',
	'guest.created': 'A guest or other contact was created.',
	'guest.updated': 'A guest or other contact was updated.',
	'guest.deleted': 'A guest or other contact was deleted.',
	'inquiry.created': 'An inquiry was created.',
	'inquiry.updated': 'An inquiry was updated.',
	'inquiry.deleted': 'An inquiry was deleted.',
	'property.created': 'A property was created.',
	'property.updated': 'A property was updated.',
	'property.deleted': 'A property was deleted.',
	'quote.created': 'A quote was created.',
	'quote.updated': 'A quote was updated.',
	'quote.deleted': 'A quote was deleted.',
	'message.created': 'A message in a thread was created.',
	'message.updated': 'A message in a thread was updated.',
	'message.deleted': 'A message in a thread was deleted.',
	'thread.created': 'A thread was created.',
	'thread.updated': 'A thread was updated.',
	'thread.deleted': 'A thread was deleted.',
	'surcharge.created': 'A surcharge or discount was created.',
	'surcharge.updated': 'A surcharge or discount was updated.',
	'surcharge.deleted': 'A surcharge or discount was deleted.',
	'task.created': 'A task was created.',
	'task.updated': 'A task was updated.',
	'task.deleted': 'A task was deleted.',
	'expense.created': 'An expense was created.',
	'expense.updated': 'An expense was updated.',
	'expense.deleted': 'An expense was deleted.',
	'review.created': 'A review was created.',
	'review.updated': 'A review was updated.',
	'review.deleted': 'A review was deleted.',
	'note.created': 'A note was created.',
	'note.updated': 'A note was updated.',
	'note.deleted': 'A note was deleted.',
	'application.revoked':
		'The account removed the OAuth app, so its sign-in no longer works.',
	'application.tested':
		'OwnerRez sent the test delivery that you asked for in the settings of the OAuth app.',
};

const incoming = z.looseObject({
	/** The same for a delivery that is sent again. */
	id: z.string().min(1),
	user_id: z.number(),
	action: z.string(),
	entity_type: z.string().nullish(),
	entity_id: z.number().nullish(),
	categories: z.array(z.string()).nullish(),
});
// The record itself stays out: it holds the details of guests. Read it with the id.
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	deliveryId: z.string(),
	userId: z.number(),
	entityId: z.number().optional(),
	categories: z.array(z.string()).optional(),
});

function read(value: z.output<typeof incoming>): Payload | undefined {
	const name = value.entity_type
		? `${value.entity_type}.${value.action}`
		: value.action;
	if (!Object.hasOwn(events, name)) return undefined;
	return {
		// The line above checked that the name is one of the events.
		event: name as Event,
		deliveryId: value.id,
		userId: value.user_id,
		...(typeof value.entity_id === 'number' && { entityId: value.entity_id }),
		...(value.categories && { categories: value.categories }),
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
	/^Basic [\w+/]+=*$/i.test(header(headers, 'authorization') ?? '');

/** OwnerRez sends the user name and password from the settings of the OAuth app. */
function verify({ headers }: Pick<Delivery, 'headers'>, secret: string) {
	if (!marked(headers) || !secret.trim()) return false;
	const sent = Buffer.from(
		header(headers, 'authorization')!.slice('Basic '.length),
		'base64',
	).toString('utf8');
	if (!sent.includes(':')) return false;
	const password = Buffer.from(sent.slice(sent.indexOf(':') + 1));
	const expected = Buffer.from(secret.trim());
	return (
		password.length === expected.length && timingSafeEqual(password, expected)
	);
}

/** The account an event is about. An OAuth app has one address for every account that signed in. */
export function matchTenant({ body }: RawWebhookRequest) {
	const data = parse(body);
	return data
		? { linkType: 'ownerrez_user_id', externalId: String(data.userId) }
		: null;
}

/** All accounts share the password of the app, so an event also has to name the user behind this account. */
async function foreign({ keys }: OwnerRezContext, data: Payload) {
	if (!keys || !('get_ownerrez_user_id' in keys)) return false;
	try {
		const user = await keys.get_ownerrez_user_id();
		return Boolean(user) && user !== String(data.userId);
	} catch (error) {
		// Nothing was ever stored for this account.
		if (error instanceof Error && /no dek found/i.test(error.message))
			return false;
		throw error;
	}
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<OwnerRezContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid OwnerRez signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid OwnerRez event',
				};
			if (await foreign(ctx, data))
				return {
					success: false,
					statusCode: 403,
					error: 'The OwnerRez event is about another account',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	booking: {
		created: receive('booking.entity_create'),
		updated: receive('booking.entity_update'),
		deleted: receive('booking.entity_delete'),
	},
	guest: {
		created: receive('guest.entity_create'),
		updated: receive('guest.entity_update'),
		deleted: receive('guest.entity_delete'),
	},
	inquiry: {
		created: receive('inquiry.entity_create'),
		updated: receive('inquiry.entity_update'),
		deleted: receive('inquiry.entity_delete'),
	},
	property: {
		created: receive('property.entity_create'),
		updated: receive('property.entity_update'),
		deleted: receive('property.entity_delete'),
	},
	quote: {
		created: receive('quote.entity_create'),
		updated: receive('quote.entity_update'),
		deleted: receive('quote.entity_delete'),
	},
	message: {
		created: receive('thread_message.entity_create'),
		updated: receive('thread_message.entity_update'),
		deleted: receive('thread_message.entity_delete'),
	},
	thread: {
		created: receive('thread.entity_create'),
		updated: receive('thread.entity_update'),
		deleted: receive('thread.entity_delete'),
	},
	surcharge: {
		created: receive('surcharge.entity_create'),
		updated: receive('surcharge.entity_update'),
		deleted: receive('surcharge.entity_delete'),
	},
	task: {
		created: receive('task.entity_create'),
		updated: receive('task.entity_update'),
		deleted: receive('task.entity_delete'),
	},
	expense: {
		created: receive('expense.entity_create'),
		updated: receive('expense.entity_update'),
		deleted: receive('expense.entity_delete'),
	},
	review: {
		created: receive('review.entity_create'),
		updated: receive('review.entity_update'),
		deleted: receive('review.entity_delete'),
	},
	note: {
		created: receive('note.entity_create'),
		updated: receive('note.entity_update'),
		deleted: receive('note.entity_delete'),
	},
	application: {
		revoked: receive('application_authorization_revoked'),
		tested: receive('api_application.webhook_test'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what OwnerRez sends.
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

type Result = BeforeHookResult<OwnerRezContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: OwnerRezContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: OwnerRezContext,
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
			async before(ctx: OwnerRezContext, request: WebhookRequest<Incoming>) {
				const payload =
					request.hubVerified === true || (await verify(request, ctx.key))
						? parse(request.rawBody ?? request.payload)
						: undefined;
				if (
					!payload ||
					events[payload.event] !== path ||
					(await foreign(ctx, payload))
				)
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
