import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { Unchecked } from './client';
import type { AryeoContext, AryeoPluginOptions } from './index';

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
	'users.loggedIn': 'USER_LOGGED_IN',
	'users.loggedOut': 'USER_LOGGED_OUT',
	'users.registered': 'USER_REGISTERED',
	'orders.feeCreated': 'ORDER_FEE_CREATED',
	'orders.feeDeleted': 'ORDER_FEE_DELETED',
	'orders.mediaDownloaded': 'ORDER_MEDIA_DOWNLOADED',
	'orders.placed': 'ORDER_PLACED',
	'orders.received': 'ORDER_RECEIVED',
	'orders.created': 'ORDER_CREATED',
	'orders.viewed': 'ORDER_VIEWED',
	'orders.refunded': 'ORDER_REFUNDED',
	'orders.paymentCompleted': 'ORDER_PAYMENT_COMPLETED',
	'orders.paymentDeleted': 'ORDER_PAYMENT_DELETED',
	'orders.paymentEntered': 'ORDER_PAYMENT_ENTERED',
	'orders.attachedToListing': 'ORDER_ATTACHED_TO_LISTING',
	'orders.syncedToQuickbooks': 'ORDER_SYNCED_TO_QUICKBOOKS',
	'orders.syncToQuickbooksFailed': 'ORDER_SYNC_TO_QUICKBOOKS_FAILED',
	'orders.paymentSyncedToQuickbooks': 'ORDER_PAYMENT_SYNCED_TO_QUICKBOOKS',
	'appointments.accepted': 'APPOINTMENT_ACCEPTED',
	'appointments.declined': 'APPOINTMENT_DECLINED',
	'appointments.scheduled': 'APPOINTMENT_SCHEDULED',
	'appointments.requested': 'APPOINTMENT_REQUESTED',
	'appointments.rescheduled': 'APPOINTMENT_RESCHEDULED',
	'appointments.postponed': 'APPOINTMENT_POSTPONED',
	'appointments.canceled': 'APPOINTMENT_CANCELED',
	'appointments.assigned': 'APPOINTMENT_ASSIGNED',
	'appointments.unassigned': 'APPOINTMENT_UNASSIGNED',
	'appointments.creatorReminderSent': 'APPOINTMENT_CREATOR_REMINDER_SENT',
	'appointments.customerReminderSent': 'APPOINTMENT_CUSTOMER_REMINDER_SENT',
	'listings.created': 'LISTING_CREATED',
	'listings.updated': 'LISTING_UPDATED',
	'listings.delivered': 'LISTING_DELIVERED',
	'listings.contentDownloaded': 'LISTING_CONTENT_DOWNLOADED',
	'listings.viewed': 'LISTING_VIEWED',
	'marketingMaterials.created': 'MARKETING_MATERIAL_CREATED',
	'notifications.sent': 'NOTIFICATION_SENT',
	'customerTeams.created': 'CUSTOMER_TEAM_CREATED',
	'customerTeams.archived': 'CUSTOMER_TEAM_ARCHIVED',
	'customerTeams.pricingPlanApplied': 'CUSTOMER_TEAM_PRICING_PLAN_APPLIED',
	'customerTeams.pricingPlanRemoved': 'CUSTOMER_TEAM_PRICING_PLAN_REMOVED',
	'customerTeams.internalNoteUpdated': 'CUSTOMER_TEAM_INTERNAL_NOTE_UPDATED',
	'customerTeams.preselectedProductsUpdated':
		'CUSTOMER_TEAM_PRESELECTED_PRODUCTS_UPDATED',
	'customerTeams.downloadSettingsUpdated':
		'CUSTOMER_TEAM_DOWNLOAD_SETTINGS_UPDATED',
	'customerTeams.billingTeamMembershipUpdated':
		'CUSTOMER_TEAM_BILLING_TEAM_MEMBERSHIP_UPDATED',
	'customerTeams.billingTeamMembershipRemoved':
		'CUSTOMER_TEAM_BILLING_TEAM_MEMBERSHIP_REMOVED',
	'customerTeams.priceOverridesUpdated':
		'CUSTOMER_TEAM_PRICE_OVERRIDES_UPDATED',
	'memberships.created': 'CUSTOMER_TEAM_MEMBERSHIP_CREATED',
	'memberships.archived': 'CUSTOMER_TEAM_MEMBERSHIP_ARCHIVED',
	'memberships.deleted': 'CUSTOMER_TEAM_MEMBERSHIP_DELETED',
	'memberships.reactivated': 'CUSTOMER_TEAM_MEMBERSHIP_REACTIVATED',
	'memberships.invitationAccepted':
		'CUSTOMER_TEAM_MEMBERSHIP_INVITATION_ACCEPTED',
	'memberships.revoked': 'CUSTOMER_TEAM_MEMBERSHIP_REVOKED',
	'memberships.defaultAdded': 'DEFAULT_CUSTOMER_TEAM_MEMBERSHIP_ADDED',
	'memberships.defaultRemoved': 'DEFAULT_CUSTOMER_TEAM_MEMBERSHIP_REMOVED',
	'invoices.canceled': 'INVOICE_CANCELED',
	'invoices.generated': 'INVOICE_GENERATED',
	'invoices.paymentReminderSent': 'INVOICE_PAYMENT_REMINDER_SENT',
	'invoices.regenerated': 'INVOICE_REGENERATED',
	'invoices.sent': 'INVOICE_SENT',
	'mediaRequests.created': 'MEDIA_REQUEST_CREATED',
	'mediaRequests.canceled': 'MEDIA_REQUEST_CANCELED',
	'mediaRequests.accepted': 'MEDIA_REQUEST_ACCEPTED',
	'mediaRequests.assigned': 'MEDIA_REQUEST_ASSIGNED',
	'mediaRequests.declined': 'MEDIA_REQUEST_DECLINED',
	'mediaRequests.delivered': 'MEDIA_REQUEST_DELIVERED',
	'mediaRequests.transferred': 'MEDIA_REQUEST_TRANSFERRED',
} as const;
// placed becomes "An event of Aryeo: order placed."
const describe = (event: Event) =>
	'Aryeo event ' +
	events[event].toLowerCase().replaceAll('_', ' ') +
	'. Read the record with its own operation.';
// Aryeo sends the record with the event. Only its type and ID are used.
const payload = z.looseObject({
	object: z.literal('ACTIVITY'),
	id: z.string(),
	name: z.string(),
	occurred_at: z.string().nullish(),
	resource: z
		.looseObject({ object: z.string().nullish(), id: z.string().nullish() })
		.nullish(),
});
const response = z.object({
	event: z.string(),
	eventId: z.string(),
	occurredAt: z.string().optional(),
	resourceType: z.string().optional(),
	resourceId: z.string().optional(),
});
const typeOf = (_: Headers, body: Unchecked) =>
	payload.safeParse(body).data?.name;
const dataOf = (_: Headers, body: Unchecked) => {
	const found = payload.safeParse(body).data;
	if (!found) return;
	return {
		event: found.name,
		eventId: found.id,
		occurredAt: found.occurred_at ?? undefined,
		resourceType: found.resource?.object ?? undefined,
		resourceId: found.resource?.id ?? undefined,
	};
};
// Other apps use this header name too, so the body has to be an Aryeo activity as well.
const fromVendor = (headers: Headers) =>
	header(headers, 'signature') !== undefined;

// hash_hmac('sha256', $payloadJson, $secret) in Aryeo's guide.
function verify({ headers, rawBody }: Delivery, secret: string) {
	const given = header(headers, 'signature')?.trim() ?? '';
	if (!secret || rawBody === undefined || !/^[0-9a-f]{64}$/i.test(given))
		return false;
	return timingSafeEqual(
		Buffer.from(given, 'hex'),
		createHmac('sha256', secret).update(rawBody).digest(),
	);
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
} satisfies PluginWebhookContract;

function hook(
	event: Event,
): CorsairWebhook<AryeoContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Aryeo signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Aryeo event',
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
	users: {
		loggedIn: hook('users.loggedIn'),
		loggedOut: hook('users.loggedOut'),
		registered: hook('users.registered'),
	},
	orders: {
		feeCreated: hook('orders.feeCreated'),
		feeDeleted: hook('orders.feeDeleted'),
		mediaDownloaded: hook('orders.mediaDownloaded'),
		placed: hook('orders.placed'),
		received: hook('orders.received'),
		created: hook('orders.created'),
		viewed: hook('orders.viewed'),
		refunded: hook('orders.refunded'),
		paymentCompleted: hook('orders.paymentCompleted'),
		paymentDeleted: hook('orders.paymentDeleted'),
		paymentEntered: hook('orders.paymentEntered'),
		attachedToListing: hook('orders.attachedToListing'),
		syncedToQuickbooks: hook('orders.syncedToQuickbooks'),
		syncToQuickbooksFailed: hook('orders.syncToQuickbooksFailed'),
		paymentSyncedToQuickbooks: hook('orders.paymentSyncedToQuickbooks'),
	},
	appointments: {
		accepted: hook('appointments.accepted'),
		declined: hook('appointments.declined'),
		scheduled: hook('appointments.scheduled'),
		requested: hook('appointments.requested'),
		rescheduled: hook('appointments.rescheduled'),
		postponed: hook('appointments.postponed'),
		canceled: hook('appointments.canceled'),
		assigned: hook('appointments.assigned'),
		unassigned: hook('appointments.unassigned'),
		creatorReminderSent: hook('appointments.creatorReminderSent'),
		customerReminderSent: hook('appointments.customerReminderSent'),
	},
	listings: {
		created: hook('listings.created'),
		updated: hook('listings.updated'),
		delivered: hook('listings.delivered'),
		contentDownloaded: hook('listings.contentDownloaded'),
		viewed: hook('listings.viewed'),
	},
	marketingMaterials: { created: hook('marketingMaterials.created') },
	notifications: { sent: hook('notifications.sent') },
	customerTeams: {
		created: hook('customerTeams.created'),
		archived: hook('customerTeams.archived'),
		pricingPlanApplied: hook('customerTeams.pricingPlanApplied'),
		pricingPlanRemoved: hook('customerTeams.pricingPlanRemoved'),
		internalNoteUpdated: hook('customerTeams.internalNoteUpdated'),
		preselectedProductsUpdated: hook(
			'customerTeams.preselectedProductsUpdated',
		),
		downloadSettingsUpdated: hook('customerTeams.downloadSettingsUpdated'),
		billingTeamMembershipUpdated: hook(
			'customerTeams.billingTeamMembershipUpdated',
		),
		billingTeamMembershipRemoved: hook(
			'customerTeams.billingTeamMembershipRemoved',
		),
		priceOverridesUpdated: hook('customerTeams.priceOverridesUpdated'),
	},
	memberships: {
		created: hook('memberships.created'),
		archived: hook('memberships.archived'),
		deleted: hook('memberships.deleted'),
		reactivated: hook('memberships.reactivated'),
		invitationAccepted: hook('memberships.invitationAccepted'),
		revoked: hook('memberships.revoked'),
		defaultAdded: hook('memberships.defaultAdded'),
		defaultRemoved: hook('memberships.defaultRemoved'),
	},
	invoices: {
		canceled: hook('invoices.canceled'),
		generated: hook('invoices.generated'),
		paymentReminderSent: hook('invoices.paymentReminderSent'),
		regenerated: hook('invoices.regenerated'),
		sent: hook('invoices.sent'),
	},
	mediaRequests: {
		created: hook('mediaRequests.created'),
		canceled: hook('mediaRequests.canceled'),
		accepted: hook('mediaRequests.accepted'),
		assigned: hook('mediaRequests.assigned'),
		declined: hook('mediaRequests.declined'),
		delivered: hook('mediaRequests.delivered'),
		transferred: hook('mediaRequests.transferred'),
	},
};

type Hooks = AryeoPluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<
	NonNullable<NonNullable<Hooks>['users']>['loggedIn']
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
