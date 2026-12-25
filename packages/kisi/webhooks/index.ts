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
import type { KisiContext } from '../index';
import { subscriber } from './subscribe';

/** The name the plugin gives each event, by the name Kisi sends. */
const events = {
	'lock.unlock': 'lock.unlocked',
	'lock.opened': 'lock.opened',
	'lock.closed': 'lock.closed',
	'lock.locked': 'lock.locked',
	'lock.forced_open': 'lock.forcedOpen',
	'lock.held_open': 'lock.heldOpen',
	'lock.tailgate': 'lock.tailgated',
	'lock.lock_down': 'lock.lockedDown',
	'lock.cancel_lockdown': 'lock.lockdownEnded',
	'place.lock_down': 'place.lockedDown',
	'place.cancel_lockdown': 'place.lockdownEnded',
	'controller.tamper': 'controller.tampered',
	'reader.tamper': 'reader.tampered',
	'user.create': 'user.created',
	'user.update': 'user.changed',
	'user.destroy': 'user.deleted',
	'guest.create': 'guest.created',
	'guest.destroy': 'guest.deleted',
	'role_assignment.create': 'roleAssignment.created',
	'role_assignment.update': 'roleAssignment.changed',
	'role_assignment.destroy': 'roleAssignment.deleted',
	'group_link.create': 'groupLink.created',
	'group_link.destroy': 'groupLink.deleted',
	'card.assign': 'card.assigned',
	'card.deassign': 'card.unassigned',
	'incident.create': 'incident.created',
	'incident.update': 'incident.changed',
	'report.finish': 'report.finished',
	'wireless_lock.battery_warning': 'wirelessLock.batteryLow',
	'integration.disable_due_to_error': 'integration.disabled',
	'zone.policy_violate': 'zone.alarmRaised',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'lock.unlocked': 'Someone unlocked a door, or tried to: success says which.',
	'lock.opened': 'A door was opened.',
	'lock.closed': 'A door was closed.',
	'lock.locked': 'A door was locked.',
	'lock.forcedOpen': 'A door was forced open.',
	'lock.heldOpen': 'A door was held open too long.',
	'lock.tailgated': 'More people went through a door than unlocked it.',
	'lock.lockedDown': 'A door was locked down.',
	'lock.lockdownEnded': 'The lockdown of a door ended.',
	'place.lockedDown': 'A place was locked down.',
	'place.lockdownEnded': 'The lockdown of a place ended.',
	'controller.tampered': 'A controller was tampered with.',
	'reader.tampered': 'A reader was tampered with.',
	'user.created': 'A person was added.',
	'user.changed': 'A person was changed.',
	'user.deleted': 'A person was deleted.',
	'guest.created': 'A guest was added.',
	'guest.deleted': 'A guest was deleted.',
	'roleAssignment.created': 'Someone got a role.',
	'roleAssignment.changed': 'The role of someone was changed.',
	'roleAssignment.deleted': 'Someone lost a role.',
	'groupLink.created': 'An access link was created.',
	'groupLink.deleted': 'An access link was deleted.',
	'card.assigned': 'A card was given to someone.',
	'card.unassigned': 'A card was taken away from someone.',
	'incident.created': 'An incident was opened.',
	'incident.changed': 'An incident was changed.',
	'report.finished':
		'A report is ready. Get its link with reports.getDownloadUrl.',
	'wirelessLock.batteryLow': 'The battery of a wireless lock is low.',
	'integration.disabled': 'Kisi switched an integration off after errors.',
	'zone.alarmRaised': 'The rules of an alarm zone were broken.',
};

const id = z.union([z.number(), z.string().min(1)]);
const maybe = id.nullish().catch(undefined);
const word = z.string().nullish().catch(undefined);
const incoming = z.looseObject({
	uuid: z.string().min(1),
	type: z.enum(Object.keys(events) as [Event, ...Event[]]),
	created_at: z.string(),
	success: z.boolean().nullish().catch(undefined),
	object_type: word,
	object_id: maybe,
	actor_type: word,
	actor_id: maybe,
	authenticated_by_type: word,
	authenticated_by_id: maybe,
	place_id: maybe,
	organization_id: maybe,
	error_code: word,
	sequence: word,
});
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The same when Kisi sends the event again. */
	uuid: z.string(),
	createdAt: z.string(),
	/** false when the action was refused, such as an unlock without access. */
	success: z.boolean().optional(),
	/** The code of a refusal. */
	errorCode: z.string().optional(),
	/** What it happened to, such as Lock. */
	objectType: z.string().optional(),
	objectId: id.optional(),
	/** User, Guest, GroupLink or MarketplaceInstallation. Missing for an exit button. */
	actorType: z.string().optional(),
	actorId: id.optional(),
	/** What was used to get in, such as Card or Login. */
	credentialType: z.string().optional(),
	credentialId: id.optional(),
	placeId: id.optional(),
	organizationId: id.optional(),
	/** The same for events that belong to one action. */
	sequence: z.string().optional(),
});

function read(value: z.output<typeof incoming>): Payload {
	const found = {
		success: value.success,
		errorCode: value.error_code,
		objectType: value.object_type,
		objectId: value.object_id,
		actorType: value.actor_type,
		actorId: value.actor_id,
		credentialType: value.authenticated_by_type,
		credentialId: value.authenticated_by_id,
		placeId: value.place_id,
		organizationId: value.organization_id,
		sequence: value.sequence,
	};
	return {
		event: value.type,
		uuid: value.uuid,
		createdAt: value.created_at,
		...Object.fromEntries(
			Object.entries(found).filter(([, part]) => part != null),
		),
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

const SIGNATURE = /^(?:sha256=)?([a-f0-9]{64})$/;
const marked = (headers: RawWebhookRequest['headers']) =>
	SIGNATURE.test(header(headers, 'x-signature') ?? '');

/** Kisi signs the raw body with the key of the integration: `X-Signature: sha256=<hex>`. It signs no time, so compare the uuid to spot a repeat. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const digest = SIGNATURE.exec(header(headers, 'x-signature') ?? '')?.[1];
	return Boolean(
		rawBody &&
			secret.trim() &&
			digest &&
			timingSafeEqual(
				Buffer.from(digest, 'hex'),
				createHmac('sha256', secret).update(rawBody).digest(),
			),
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(event: Event): CorsairWebhook<KisiContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Kisi signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Kisi event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	lock: {
		unlocked: receive('lock.unlock'),
		opened: receive('lock.opened'),
		closed: receive('lock.closed'),
		locked: receive('lock.locked'),
		forcedOpen: receive('lock.forced_open'),
		heldOpen: receive('lock.held_open'),
		tailgated: receive('lock.tailgate'),
		lockedDown: receive('lock.lock_down'),
		lockdownEnded: receive('lock.cancel_lockdown'),
	},
	place: {
		lockedDown: receive('place.lock_down'),
		lockdownEnded: receive('place.cancel_lockdown'),
	},
	controller: { tampered: receive('controller.tamper') },
	reader: { tampered: receive('reader.tamper') },
	user: {
		created: receive('user.create'),
		changed: receive('user.update'),
		deleted: receive('user.destroy'),
	},
	guest: {
		created: receive('guest.create'),
		deleted: receive('guest.destroy'),
	},
	roleAssignment: {
		created: receive('role_assignment.create'),
		changed: receive('role_assignment.update'),
		deleted: receive('role_assignment.destroy'),
	},
	groupLink: {
		created: receive('group_link.create'),
		deleted: receive('group_link.destroy'),
	},
	card: {
		assigned: receive('card.assign'),
		unassigned: receive('card.deassign'),
	},
	incident: {
		created: receive('incident.create'),
		changed: receive('incident.update'),
	},
	report: { finished: receive('report.finish') },
	wirelessLock: { batteryLow: receive('wireless_lock.battery_warning') },
	integration: { disabled: receive('integration.disable_due_to_error') },
	zone: { alarmRaised: receive('zone.policy_violate') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Kisi sends.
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
	...subscriber(Object.keys(events)),
};

type Result = BeforeHookResult<KisiContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: KisiContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: KisiContext,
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
			async before(ctx: KisiContext, request: WebhookRequest<Incoming>) {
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
