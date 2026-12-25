import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { TokenStore } from './auth';
import type { Unchecked } from './client';
import { sendAuthorized } from './client';
import type { Route } from './endpoints/routes';
import type { GuestyContext, GuestyPluginOptions } from './index';

type Headers = RawWebhookRequest['headers'];
type Delivery = { headers: Headers; rawBody?: string; url?: string };

// A header given twice is ambiguous, so it counts as missing.
function header(headers: Headers, name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}
// The body is untrusted until the signature is checked.
function json(body: Unchecked): Unchecked {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return;
	}
}

const events = {
	'reservations.created': 'reservation.created.v2',
	'reservations.updated': 'reservation.updated.v2',
	'reservations.paymentsUpdated': 'reservation.payments.updated',
	'messages.received': 'reservation.messageReceived',
	'messages.sent': 'reservation.messageSent',
	'listings.created': 'listing.new',
	'listings.updated': 'listing.updated',
	'listings.deleted': 'listing.removed',
	'calendars.updated': 'calendar.updated.v2',
	'guests.created': 'guest.created',
	'guests.updated': 'guest.updated',
	'guests.deleted': 'guest.deleted',
	'tasks.created': 'task.created',
	'tasks.updated': 'task.updated',
	'tasks.deleted': 'task.deleted',
	'payments.received': 'payments.received',
	'payments.failed': 'payments.failed',
	'payments.refunded': 'payments.refunded',
	'payments.refundFailed': 'payments.refund.failed',
	'payments.overdue': 'payments.overdue',
	'payments.overcharged': 'payments.overcharged',
	'payments.overchargeExpected': 'payments.overcharge.expected',
	'payments.disputed': 'payments.disputes',
	'payments.methodReceived': 'payments.method.received',
	'payments.methodInvalid': 'payments.invalidPaymentMethod',
	'payments.bookingComCardInvalid': 'payments.invalidBcomCard',
	'payments.bookingComSecondCardInvalid': 'payments.invalidSecondBcomCard',
	'payments.authenticationRequired': 'payments.authenticationRequired',
	'payments.authenticationFailed': 'payments.authenticationFailed',
	'payments.authorizationHoldFailed': 'payments.authorizationHoldFailed',
} as const;
const about: Record<Event, string> = {
	'reservations.created': 'A reservation or inquiry was made.',
	'reservations.updated': 'A reservation changed. changedFields says what.',
	'reservations.paymentsUpdated': 'The payments of a reservation changed.',
	'messages.received': 'A guest wrote a message.',
	'messages.sent': 'A message went out to a guest.',
	'listings.created': 'A listing was added.',
	'listings.updated': 'A listing changed.',
	'listings.deleted': 'A listing was removed.',
	'calendars.updated':
		'Prices or availability of a listing changed for a range of dates. Read them with calendar.get.',
	'guests.created': 'A guest was added.',
	'guests.updated': 'A guest changed.',
	'guests.deleted': 'A guest was deleted.',
	'tasks.created': 'A task was added.',
	'tasks.updated': 'A task changed.',
	'tasks.deleted': 'A task was deleted.',
	'payments.received': 'A payment succeeded.',
	'payments.failed': 'A payment failed.',
	'payments.refunded': 'A payment was refunded.',
	'payments.refundFailed': 'A refund failed.',
	'payments.overdue': 'A payment is overdue.',
	'payments.overcharged': 'A guest paid more than was due.',
	'payments.overchargeExpected':
		'The scheduled payments of a reservation add up to more than is due.',
	'payments.disputed': 'A payment was disputed by the card holder.',
	'payments.methodReceived': 'A payment method was added to a reservation.',
	'payments.methodInvalid': 'A payment method does not work.',
	'payments.bookingComCardInvalid':
		'The card that Booking.com gave does not work.',
	'payments.bookingComSecondCardInvalid':
		'The second card that Booking.com gave does not work.',
	'payments.authenticationRequired':
		'The guest has to confirm a payment with their bank.',
	'payments.authenticationFailed':
		'The guest did not confirm a payment with their bank.',
	'payments.authorizationHoldFailed': 'A hold on a card failed.',
};
const describe = (event: Event) => about[event];
const id = z.string().nullish();
const record = z.looseObject({ _id: id, id }).nullish();
// Each group of events has its own envelope: data, payment, task, guest, listing
// or message, with the name of the event beside it.
const payload = z.looseObject({
	event: z.string(),
	meta: z
		.looseObject({
			eventId: id,
			subType: z.string().nullish(),
			changedFields: z.array(z.string()).nullish(),
		})
		.nullish(),
	accountId: id,
	reservationId: id,
	listingId: id,
	dateRange: z.looseObject({ start: z.string(), end: z.string() }).nullish(),
	data: z
		.looseObject({
			reservationId: id,
			guestId: id,
			unitTypeId: id,
			conversationId: id,
			status: z.string().nullish(),
		})
		.nullish(),
	payment: z
		.looseObject({ paymentId: id, reservationId: id, listingId: id })
		.nullish(),
	task: z
		.looseObject({
			_id: id,
			listingId: id,
			reservationId: id,
			status: z.string().nullish(),
		})
		.nullish(),
	guest: record,
	listing: record,
	conversation: z.looseObject({ _id: id, id, guestId: id }).nullish(),
	message: z
		.looseObject({
			postId: id,
			module: z.string().nullish(),
			type: z.string().nullish(),
			from: z.string().nullish(),
			subject: z.string().nullish(),
			body: z.string().nullish(),
		})
		.nullish(),
});
const response = z.object({
	event: z.string(),
	deliveryId: z
		.string()
		.optional()
		.describe('The same when Guesty sends an event again.'),
	reservationId: z.string().optional(),
	listingId: z.string().optional(),
	guestId: z.string().optional(),
	conversationId: z.string().optional(),
	paymentId: z.string().optional(),
	taskId: z.string().optional(),
	status: z.string().optional(),
	changedFields: z.array(z.string()).optional(),
	startDate: z.string().optional().describe('First day that changed.'),
	endDate: z.string().optional().describe('Last day that changed.'),
	message: z
		.object({
			id: z.string().optional(),
			module: z.string().optional().describe('email, sms, whatsapp and so on.'),
			from: z.string().optional(),
			subject: z.string().optional(),
			body: z.string().optional(),
		})
		.optional()
		.describe('Only on messages.received and messages.sent.'),
});
const typeOf = (_: Headers, body: Unchecked) =>
	payload.safeParse(body).data?.event;
const dataOf = (headers: Headers, body: Unchecked) => {
	const e = payload.safeParse(body).data;
	if (!e) return;
	const { data, payment, task, guest, listing, conversation, message } = e;
	return {
		event: e.event,
		deliveryId: header(headers, 'svix-id') ?? e.meta?.eventId ?? undefined,
		reservationId:
			data?.reservationId ??
			payment?.reservationId ??
			task?.reservationId ??
			e.reservationId ??
			undefined,
		listingId:
			data?.unitTypeId ??
			payment?.listingId ??
			task?.listingId ??
			listing?._id ??
			e.listingId ??
			undefined,
		guestId:
			data?.guestId ??
			guest?._id ??
			guest?.id ??
			conversation?.guestId ??
			undefined,
		conversationId:
			data?.conversationId ??
			conversation?._id ??
			conversation?.id ??
			undefined,
		paymentId: payment?.paymentId ?? undefined,
		taskId: task?._id ?? undefined,
		status: data?.status ?? task?.status ?? undefined,
		changedFields: e.meta?.changedFields ?? undefined,
		startDate: e.dateRange?.start,
		endDate: e.dateRange?.end,
		message: message
			? {
					id: message.postId ?? undefined,
					module: message.module ?? undefined,
					from: message.from ?? undefined,
					subject: message.subject ?? undefined,
					body: message.body ?? undefined,
				}
			: undefined,
	};
};
const fromVendor = (headers: Headers) =>
	['svix-id', 'svix-timestamp', 'svix-signature'].every((name) =>
		header(headers, name),
	);
// Guesty delivers through Svix: base64 HMAC-SHA256 over "id.timestamp.body", with
// the part of the secret after whsec_ as its key. Several signatures can be given.
function verify({ headers, rawBody }: Delivery, secret: string) {
	const id = header(headers, 'svix-id');
	const time = header(headers, 'svix-timestamp');
	const signatures = header(headers, 'svix-signature');
	if (!secret || !id || !time || !signatures || rawBody === undefined)
		return false;
	if (!(Math.abs(Date.now() / 1000 - Number(time)) <= 300)) return false;
	const key = Buffer.from(secret.replace(/^whsec_/, ''), 'base64');
	if (!key.length) return false;
	const want = createHmac('sha256', key)
		.update(id + '.' + time + '.' + rawBody)
		.digest();
	return signatures.split(' ').some((item) => {
		const [version, value] = item.split(',');
		const got = Buffer.from(value ?? '', 'base64');
		return (
			version === 'v1' &&
			got.length === want.length &&
			timingSafeEqual(got, want)
		);
	});
}

type Subscribed = { _id?: string; url?: string; events?: string[] };
const wanted: string[] = Object.values(events);
async function call(
	ctx: TokenStore,
	method: Route['method'],
	path: string,
	body?: object,
): Promise<Unchecked> {
	try {
		return await sendAuthorized(
			ctx,
			'webhooks',
			{ body },
			{
				method,
				path,
				query: [],
				riskLevel: method === 'GET' ? 'read' : 'destructive',
				description: '',
			},
		);
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('missing_scope', 'webhooks');
		throw error;
	}
}
// The reference leaves the shape of this reply open. Svix secrets start with whsec_.
async function secretOf(ctx: TokenStore, url: string) {
	const reply = await call(
		ctx,
		'GET',
		'/webhooks-v2/secret?url=' + encodeURIComponent(url),
	);
	const values =
		reply && typeof reply === 'object' ? Object.values(reply) : [reply];
	const secret = values.find(
		(value) => typeof value === 'string' && value.startsWith('whsec_'),
	);
	if (typeof secret !== 'string')
		throw new Error('Guesty did not return the signing secret of the webhook.');
	return secret;
}
async function subscribe(
	ctx: TokenStore,
	{ target }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	// The address is ours alone, so a webhook with it is one we made. A saved ID
	// could belong to another Guesty account after a reconnect.
	const list = await call(ctx, 'GET', '/webhooks');
	if (!Array.isArray(list))
		throw new Error('Guesty returned an unexpected list of webhooks.');
	const mine: Subscribed | undefined = list.find(
		(hook) => hook?.url === target,
	);
	let vendorId = mine?._id;
	if (!vendorId) {
		const made = await call(ctx, 'POST', '/webhooks', {
			url: target,
			events: wanted,
		});
		vendorId =
			made && typeof made === 'object' && '_id' in made
				? String(made._id)
				: undefined;
		if (!vendorId) throw new Error('Guesty did not return the new webhook.');
	} else if (!wanted.every((event) => mine?.events?.includes(event)))
		await call(ctx, 'PUT', '/webhooks/' + encodeURIComponent(vendorId), {
			url: target,
			events: wanted,
		});
	return { vendorId, secret: await secretOf(ctx, target) };
}

type Event = keyof typeof events;
type Data = z.infer<typeof response>;

function eventOf(headers: Headers, body: Unchecked): Event | undefined {
	const type = typeOf(headers, json(body));
	// Object.keys widens the names of our own constant to string.
	return (Object.keys(events) as Event[]).find((name) => events[name] === type);
}
export const match = ({ headers, body }: RawWebhookRequest) =>
	fromVendor(headers) && eventOf(headers, body) !== undefined;

export const webhookContract = {
	verify: (request, secret) => verify(request, secret),
	eventName: ({ headers, rawBody }) => eventOf(headers, rawBody) ?? null,
	subscribe,
	// Guesty answers 204 when the webhook is already gone.
	unsubscribe: async (ctx: TokenStore, { vendorId }) => {
		await call(
			ctx,
			'DELETE',
			'/webhooks/' + encodeURIComponent(vendorId),
		).catch((error) => {
			// Already gone is what was asked for.
			if (!(error instanceof ApiError && error.status === 404)) throw error;
		});
	},
} satisfies PluginWebhookContract;

function hook(
	event: Event,
): CorsairWebhook<GuestyContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Guesty signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Guesty event',
				};
			return { success: true, data: data.data };
		},
	};
}

// Built from the names in events, so each one is there. fromEntries only knows strings.
export const webhookSchemas = Object.fromEntries(
	(Object.keys(events) as Event[]).map((event) => [
		event,
		{ payload, response, description: describe(event) },
	]),
) as Record<
	Event,
	{ description: string; payload: typeof payload; response: typeof response }
>;

export const webhooks = {
	reservations: {
		created: hook('reservations.created'),
		updated: hook('reservations.updated'),
		paymentsUpdated: hook('reservations.paymentsUpdated'),
	},
	messages: {
		received: hook('messages.received'),
		sent: hook('messages.sent'),
	},
	listings: {
		created: hook('listings.created'),
		updated: hook('listings.updated'),
		deleted: hook('listings.deleted'),
	},
	calendars: { updated: hook('calendars.updated') },
	guests: {
		created: hook('guests.created'),
		updated: hook('guests.updated'),
		deleted: hook('guests.deleted'),
	},
	tasks: {
		created: hook('tasks.created'),
		updated: hook('tasks.updated'),
		deleted: hook('tasks.deleted'),
	},
	payments: {
		received: hook('payments.received'),
		failed: hook('payments.failed'),
		refunded: hook('payments.refunded'),
		refundFailed: hook('payments.refundFailed'),
		overdue: hook('payments.overdue'),
		overcharged: hook('payments.overcharged'),
		overchargeExpected: hook('payments.overchargeExpected'),
		disputed: hook('payments.disputed'),
		methodReceived: hook('payments.methodReceived'),
		methodInvalid: hook('payments.methodInvalid'),
		bookingComCardInvalid: hook('payments.bookingComCardInvalid'),
		bookingComSecondCardInvalid: hook('payments.bookingComSecondCardInvalid'),
		authenticationRequired: hook('payments.authenticationRequired'),
		authenticationFailed: hook('payments.authenticationFailed'),
		authorizationHoldFailed: hook('payments.authorizationHoldFailed'),
	},
};

type Hooks = GuestyPluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<
	NonNullable<NonNullable<Hooks>['reservations']>['created']
>;

// A `before` hook would otherwise run on a delivery nobody has checked yet.
function guard(hook: EventHook): EventHook {
	const { before } = hook;
	if (!before) return hook;
	return {
		...hook,
		before: async (ctx, request) =>
			request.hubVerified || verify(request, ctx.key)
				? before(ctx, request)
				: { ctx, args: request, continue: true },
	};
}
export function protect(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	const tree: Tree = {};
	for (const [group, entries] of Object.entries(hooks)) {
		tree[group] = {};
		// Every event shares one hook type. Object.entries loses which one it was.
		for (const [name, entry] of Object.entries(entries ?? {}))
			if (entry) tree[group][name] = guard(entry as EventHook);
	}
	return tree;
}
