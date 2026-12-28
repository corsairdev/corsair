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
import type { PushPressContext } from '../index';
import { subscribe, unsubscribe } from '../subscribe';
import type { Raw } from '../transport';

/** The name the plugin gives each event, by the name PushPress sends. */
const events = {
	'appointment.scheduled': 'appointment.scheduled',
	'appointment.rescheduled': 'appointment.rescheduled',
	'appointment.noshowed': 'appointment.noShowed',
	'appointment.canceled': 'appointment.canceled',
	'checkin.created': 'checkin.created',
	'checkin.updated': 'checkin.updated',
	'checkin.failed': 'checkin.failed',
	'checkin.deleted': 'checkin.deleted',
	'class.canceled': 'class.canceled',
	'customer.created': 'customer.created',
	'customer.details.changed': 'customer.detailsChanged',
	'customer.status.changed': 'customer.statusChanged',
	'customer.deleted': 'customer.deleted',
	'enrollment.created': 'enrollment.created',
	'enrollment.status.changed': 'enrollment.statusChanged',
	'enrollment.deleted': 'enrollment.deleted',
	'reservation.created': 'reservation.created',
	'reservation.waitlisted': 'reservation.waitlisted',
	'reservation.canceled': 'reservation.canceled',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'appointment.scheduled':
		'An appointment was made. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'appointment.rescheduled':
		'An appointment got another time. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'appointment.noShowed':
		'A person did not come to an appointment. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'appointment.canceled':
		'An appointment was canceled. lateCancel says whether it was late. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'checkin.created':
		'A person checked in to a class, an event, an appointment or open hours. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'checkin.updated':
		'A check-in was changed. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'checkin.failed':
		'A person was refused at check-in. checkins.getClass gives the reason. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'checkin.deleted':
		'A check-in was deleted. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'class.canceled':
		'A class was canceled. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'customer.created':
		'A person was added, such as a lead or a member. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'customer.detailsChanged':
		'The details of a person changed. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'customer.statusChanged':
		'The status of a person changed, such as from lead to member. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'customer.deleted':
		'A person was deleted. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'enrollment.created':
		'A person was put on a plan. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'enrollment.statusChanged':
		'An enrollment got another state, such as paused or canceled. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'enrollment.deleted':
		'An enrollment was deleted, most often because the first payment failed. Only its ID comes. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'reservation.created':
		'A person booked a class or an event. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'reservation.waitlisted':
		'A person came on the waitlist of a class or an event. PushPress does not sign the kind of event, so look the record up before you act on it.',
	'reservation.canceled':
		'A reservation was canceled. PushPress does not sign the kind of event, so look the record up before you act on it.',
};

// Only the event and the id are required: one odd field must not lose the event.
const words = z.string().nullish().catch(undefined);
const amount = z.number().nullish().catch(undefined);
const incoming = z.looseObject({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	created: amount,
	data: z.looseObject({
		id: z.string().min(1),
		// A check-in has these two names, everything else the two below.
		company: words,
		customer: words,
		companyId: words,
		customerId: words,
		staffId: words,
		coachUuid: words,
		status: words,
		role: words,
		kind: words,
		result: words,
		classId: words,
		eventId: words,
		appointmentId: words,
		reservedId: words,
		enrollmentId: words,
		planId: words,
		timestamp: amount,
		registrationTimestamp: amount,
		startTimestamp: amount,
		start: amount,
		end: amount,
		isLateCancel: z.boolean().nullish().catch(undefined),
	}),
});
// Names, contact details, birthdays and the reasons for a refusal stay out.
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The check-in, person, class, appointment, enrollment or reservation it is about. */
	id: z.string(),
	/** When PushPress made the event, as a Unix timestamp. */
	created: amount,
	companyId: words,
	customerId: words,
	/** The staff member of an appointment, or the coach of a class. */
	staffId: words,
	/** Of an enrollment or a reservation. */
	status: words,
	/** Of a person, such as lead or member, or their part in a class. */
	role: words,
	/** What the check-in was for: class, event, appointment or open. */
	kind: words,
	/** success or failure of a check-in to a class. */
	result: words,
	classId: words,
	eventId: words,
	appointmentId: words,
	/** The class or event that is booked. */
	reservedId: words,
	enrollmentId: words,
	planId: words,
	/** When the person checked in or booked, as a Unix timestamp. */
	time: amount,
	/** Start and end of the class or the appointment, as Unix timestamps. */
	start: amount,
	end: amount,
	lateCancel: z.boolean().nullish(),
});

const read = ({
	event,
	created,
	data,
}: z.output<typeof incoming>): Payload => ({
	event,
	id: data.id,
	created,
	companyId: data.companyId ?? data.company,
	customerId: data.customerId ?? data.customer,
	staffId: data.staffId ?? data.coachUuid,
	status: data.status,
	role: data.role,
	kind: data.kind,
	result: data.result,
	classId: data.classId,
	eventId: data.eventId,
	appointmentId: data.appointmentId,
	reservedId: data.reservedId,
	enrollmentId: data.enrollmentId,
	planId: data.planId,
	time: data.timestamp ?? data.registrationTimestamp,
	start: data.startTimestamp ?? data.start,
	end: data.end,
	lateCancel: data.isLateCancel,
});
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
function parse(body: Raw): Payload | undefined {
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
	Boolean(header(headers, 'webhook-signature'));

/**
 * PushPress signs `data` written as JSON again, and not the name of the event or its time.
 * The official SDK checks it the same way.
 */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const sent = header(headers, 'webhook-signature');
	if (!secret || !rawBody || !sent || !/^[0-9a-f]{64}$/.test(sent))
		return false;
	try {
		const { data } = JSON.parse(rawBody);
		if (!data || typeof data !== 'object') return false;
		const expected = createHmac('sha256', secret)
			.update(JSON.stringify(data))
			.digest();
		return timingSafeEqual(Buffer.from(sent, 'hex'), expected);
	} catch {
		return false;
	}
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<PushPressContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid PushPress signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid PushPress event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	appointment: {
		scheduled: receive('appointment.scheduled'),
		rescheduled: receive('appointment.rescheduled'),
		noShowed: receive('appointment.noshowed'),
		canceled: receive('appointment.canceled'),
	},
	checkin: {
		created: receive('checkin.created'),
		updated: receive('checkin.updated'),
		failed: receive('checkin.failed'),
		deleted: receive('checkin.deleted'),
	},
	class: { canceled: receive('class.canceled') },
	customer: {
		created: receive('customer.created'),
		detailsChanged: receive('customer.details.changed'),
		statusChanged: receive('customer.status.changed'),
		deleted: receive('customer.deleted'),
	},
	enrollment: {
		created: receive('enrollment.created'),
		statusChanged: receive('enrollment.status.changed'),
		deleted: receive('enrollment.deleted'),
	},
	reservation: {
		created: receive('reservation.created'),
		waitlisted: receive('reservation.waitlisted'),
		canceled: receive('reservation.canceled'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what PushPress sends.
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
	subscribe: (ctx, request) => subscribe(ctx, request, Object.keys(events)),
	unsubscribe,
};

type Result = BeforeHookResult<PushPressContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: PushPressContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: PushPressContext,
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
			async before(ctx: PushPressContext, request: WebhookRequest<Incoming>) {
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
