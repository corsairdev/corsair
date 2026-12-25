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
import type { OfficeRnDContext } from '../index';
import { subscriber } from './subscribe';

/** The name the plugin gives each event, by the name OfficeRnD Flex sends. */
const events = {
	'company.created': 'company.created',
	'company.updated': 'company.changed',
	'company.removed': 'company.deleted',
	'member.created': 'member.created',
	'member.updated': 'member.changed',
	'member.removed': 'member.deleted',
	'invoice.created': 'invoice.created',
	'invoice.updated': 'invoice.changed',
	'invoice.removed': 'invoice.deleted',
	'fee.created': 'fee.created',
	'fee.updated': 'fee.changed',
	'fee.removed': 'fee.deleted',
	'membership.created': 'membership.created',
	'membership.updated': 'membership.changed',
	'membership.removed': 'membership.deleted',
	'booking.created': 'booking.created',
	'booking.updated': 'booking.changed',
	'booking.removed': 'booking.deleted',
	'contract.created': 'contract.created',
	'contract.updated': 'contract.changed',
	'contract.removed': 'contract.deleted',
	'ticket.created': 'ticket.created',
	'ticket.updated': 'ticket.changed',
	'ticket.removed': 'ticket.deleted',
	'invoice.charge.created': 'charge.created',
	'invoice.charge.updated': 'charge.changed',
	'invoice.charge.removed': 'charge.deleted',
	'company.paymentdetails.created': 'paymentDetails.companyAdded',
	'company.paymentdetails.removed': 'paymentDetails.companyRemoved',
	'member.paymentdetails.created': 'paymentDetails.memberAdded',
	'member.paymentdetails.removed': 'paymentDetails.memberRemoved',
	'invoice.allocation.created': 'allocation.created',
	'invoice.allocation.removed': 'allocation.deleted',
	'pass.created': 'dayPass.created',
	'pass.updated': 'dayPass.changed',
	'occupancyslot.created': 'occupancySlot.created',
	'occupancyslot.removed': 'occupancySlot.deleted',
	'integration.removed': 'integration.removed',
	'proposal.created': 'proposal.created',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'company.created': 'A company was created.',
	'company.changed': 'A company was changed.',
	'company.deleted': 'A company was removed.',
	'member.created': 'A member was created.',
	'member.changed': 'A member was changed.',
	'member.deleted': 'A member was removed.',
	'invoice.created': 'An invoice, credit note or overpayment was created.',
	'invoice.changed': 'An invoice, credit note or overpayment was changed.',
	'invoice.deleted': 'An invoice, credit note or overpayment was removed.',
	'fee.created': 'A one-off fee was created.',
	'fee.changed': 'A one-off fee was changed.',
	'fee.deleted': 'A one-off fee was removed.',
	'membership.created': 'A membership was created.',
	'membership.changed': 'A membership was changed.',
	'membership.deleted': 'A membership was removed.',
	'booking.created': 'A booking was created.',
	'booking.changed': 'A booking was changed.',
	'booking.deleted': 'A booking was removed.',
	'contract.created': 'A contract was created.',
	'contract.changed': 'A contract was changed.',
	'contract.deleted': 'A contract was removed.',
	'ticket.created': 'A ticket was created.',
	'ticket.changed': 'A ticket was changed.',
	'ticket.deleted': 'A ticket was removed.',
	'charge.created': 'A payment for an invoice was created.',
	'charge.changed': 'A payment for an invoice was changed.',
	'charge.deleted': 'A payment for an invoice was removed.',
	'paymentDetails.companyAdded': 'Payment details of a company were added.',
	'paymentDetails.companyRemoved': 'Payment details of a company were removed.',
	'paymentDetails.memberAdded': 'Payment details of a member were added.',
	'paymentDetails.memberRemoved': 'Payment details of a member were removed.',
	'allocation.created': 'A credit was used to pay an invoice.',
	'allocation.deleted': 'A credit was taken off an invoice again.',
	'dayPass.created': 'Day passes were given to a member or company.',
	'dayPass.changed': 'The day passes of a member or company changed.',
	'occupancySlot.created':
		'A single booking was planned, also as part of a repeating one.',
	'occupancySlot.deleted': 'A single booking was taken off the plan.',
	'integration.removed': 'An integration was disconnected.',
	'proposal.created': 'A proposal was created.',
};

const id = z.string().min(1);
const incoming = z.looseObject({
	/** The id of the event. */
	event: id,
	eventType: z.enum(Object.keys(events) as [Event, ...Event[]]),
	createdAt: z.string(),
	// Holds the record in object, and the member or company it belongs to.
	data: z.record(z.string(), z.json()),
});
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The id of the event. */
	eventId: id,
	createdAt: z.string(),
	/** The record the event is about. */
	id: id.optional(),
	/** Of a charge or allocation: the invoice, credit note or overpayment it belongs to. */
	paymentId: id.optional(),
	memberId: id.optional(),
	companyId: id.optional(),
	locationId: id.optional(),
	resourceId: id.optional(),
});

/** A record comes as its id or as an object that holds it. */
// Parts of an untrusted delivery.
const idOf = (part: unknown) => {
	const found = typeof part === 'string' ? part : Object(part)._id;
	return typeof found === 'string' && found ? found : undefined;
};

function read({ data, ...value }: z.output<typeof incoming>): Payload {
	const record = Object(data.object);
	const found = {
		id: idOf(data.object),
		// Of a charge or allocation: the invoice, credit note or overpayment it belongs to.
		paymentId: idOf(record.payment),
		memberId: idOf(data.member) ?? idOf(record.member),
		companyId: idOf(data.company) ?? idOf(record.company) ?? idOf(record.team),
		locationId: idOf(record.location) ?? idOf(record.office),
		resourceId: idOf(record.resource) ?? idOf(record.resourceId),
	};
	return {
		event: value.eventType,
		eventId: value.event,
		createdAt: value.createdAt,
		...Object.fromEntries(Object.entries(found).filter(([, part]) => part)),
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

const SIGNATURE = /^t=(\d+),\s*signature=([a-f0-9]{64})$/;
const marked = (headers: RawWebhookRequest['headers']) =>
	SIGNATURE.test(header(headers, 'officernd-signature') ?? '');

/** OfficeRnD signs the raw body, a dot and the time: https://github.com/OfficeRnD/webhooks-demo. An old delivery is refused, so nobody can send it again. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const [, time, digest] =
		SIGNATURE.exec(header(headers, 'officernd-signature') ?? '') ?? [];
	// The examples show seconds. Milliseconds would be a thousand times larger.
	const seconds = Number(time) > 1e11 ? Number(time) / 1000 : Number(time);
	return Boolean(
		rawBody &&
			secret.trim() &&
			digest &&
			Math.abs(Date.now() / 1000 - seconds) <= 300 &&
			timingSafeEqual(
				Buffer.from(digest, 'hex'),
				createHmac('sha256', secret).update(`${rawBody}.${time}`).digest(),
			),
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<OfficeRnDContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid OfficeRnD Flex signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid OfficeRnD Flex event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	company: {
		created: receive('company.created'),
		changed: receive('company.updated'),
		deleted: receive('company.removed'),
	},
	member: {
		created: receive('member.created'),
		changed: receive('member.updated'),
		deleted: receive('member.removed'),
	},
	invoice: {
		created: receive('invoice.created'),
		changed: receive('invoice.updated'),
		deleted: receive('invoice.removed'),
	},
	fee: {
		created: receive('fee.created'),
		changed: receive('fee.updated'),
		deleted: receive('fee.removed'),
	},
	membership: {
		created: receive('membership.created'),
		changed: receive('membership.updated'),
		deleted: receive('membership.removed'),
	},
	booking: {
		created: receive('booking.created'),
		changed: receive('booking.updated'),
		deleted: receive('booking.removed'),
	},
	contract: {
		created: receive('contract.created'),
		changed: receive('contract.updated'),
		deleted: receive('contract.removed'),
	},
	ticket: {
		created: receive('ticket.created'),
		changed: receive('ticket.updated'),
		deleted: receive('ticket.removed'),
	},
	charge: {
		created: receive('invoice.charge.created'),
		changed: receive('invoice.charge.updated'),
		deleted: receive('invoice.charge.removed'),
	},
	paymentDetails: {
		companyAdded: receive('company.paymentdetails.created'),
		companyRemoved: receive('company.paymentdetails.removed'),
		memberAdded: receive('member.paymentdetails.created'),
		memberRemoved: receive('member.paymentdetails.removed'),
	},
	allocation: {
		created: receive('invoice.allocation.created'),
		deleted: receive('invoice.allocation.removed'),
	},
	dayPass: {
		created: receive('pass.created'),
		changed: receive('pass.updated'),
	},
	occupancySlot: {
		created: receive('occupancyslot.created'),
		deleted: receive('occupancyslot.removed'),
	},
	integration: { removed: receive('integration.removed') },
	proposal: { created: receive('proposal.created') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what OfficeRnD Flex sends.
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

type Result = BeforeHookResult<OfficeRnDContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: OfficeRnDContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: OfficeRnDContext,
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
			async before(ctx: OfficeRnDContext, request: WebhookRequest<Incoming>) {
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
