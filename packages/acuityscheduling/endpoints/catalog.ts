// Generated with endpoints/operation-types.ts from Acuity's reference pages:
// one entry per operation in acuityscheduling-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { acuityschedulingSchemaEntry } from './openapi-schema';
import { createAcuitySchedulingOperation as op } from './operations';

export const acuityschedulingEndpointsNested = {
	appointmentAddons: {
		list: op('appointmentAddons.list'),
	},
	appointmentTypes: {
		list: op('appointmentTypes.list'),
	},
	appointments: {
		cancel: op('appointments.cancel'),
		create: op('appointments.create'),
		get: op('appointments.get'),
		list: op('appointments.list'),
		listPayments: op('appointments.listPayments'),
		reschedule: op('appointments.reschedule'),
		update: op('appointments.update'),
	},
	availability: {
		checkTimes: op('availability.checkTimes'),
		listClasses: op('availability.listClasses'),
		listDates: op('availability.listDates'),
		listTimes: op('availability.listTimes'),
	},
	blocks: {
		create: op('blocks.create'),
		delete: op('blocks.delete'),
		get: op('blocks.get'),
		list: op('blocks.list'),
	},
	calendars: {
		list: op('calendars.list'),
	},
	certificates: {
		check: op('certificates.check'),
		create: op('certificates.create'),
		delete: op('certificates.delete'),
		list: op('certificates.list'),
	},
	clients: {
		create: op('clients.create'),
		delete: op('clients.delete'),
		list: op('clients.list'),
		update: op('clients.update'),
	},
	forms: {
		list: op('forms.list'),
	},
	labels: {
		list: op('labels.list'),
	},
	me: {
		get: op('me.get'),
	},
	meta: {
		get: op('meta.get'),
	},
	orders: {
		get: op('orders.get'),
		list: op('orders.list'),
	},
	products: {
		list: op('products.list'),
	},
	webhookSubscriptions: {
		create: op('webhookSubscriptions.create'),
		delete: op('webhookSubscriptions.delete'),
		list: op('webhookSubscriptions.list'),
	},
} as const;

export const acuityschedulingEndpointSchemas = {
	'appointmentAddons.list': acuityschedulingSchemaEntry(
		'appointmentAddons.list',
	),
	'appointmentTypes.list': acuityschedulingSchemaEntry('appointmentTypes.list'),
	'appointments.cancel': acuityschedulingSchemaEntry('appointments.cancel'),
	'appointments.create': acuityschedulingSchemaEntry('appointments.create'),
	'appointments.get': acuityschedulingSchemaEntry('appointments.get'),
	'appointments.list': acuityschedulingSchemaEntry('appointments.list'),
	'appointments.listPayments': acuityschedulingSchemaEntry(
		'appointments.listPayments',
	),
	'appointments.reschedule': acuityschedulingSchemaEntry(
		'appointments.reschedule',
	),
	'appointments.update': acuityschedulingSchemaEntry('appointments.update'),
	'availability.checkTimes': acuityschedulingSchemaEntry(
		'availability.checkTimes',
	),
	'availability.listClasses': acuityschedulingSchemaEntry(
		'availability.listClasses',
	),
	'availability.listDates': acuityschedulingSchemaEntry(
		'availability.listDates',
	),
	'availability.listTimes': acuityschedulingSchemaEntry(
		'availability.listTimes',
	),
	'blocks.create': acuityschedulingSchemaEntry('blocks.create'),
	'blocks.delete': acuityschedulingSchemaEntry('blocks.delete'),
	'blocks.get': acuityschedulingSchemaEntry('blocks.get'),
	'blocks.list': acuityschedulingSchemaEntry('blocks.list'),
	'calendars.list': acuityschedulingSchemaEntry('calendars.list'),
	'certificates.check': acuityschedulingSchemaEntry('certificates.check'),
	'certificates.create': acuityschedulingSchemaEntry('certificates.create'),
	'certificates.delete': acuityschedulingSchemaEntry('certificates.delete'),
	'certificates.list': acuityschedulingSchemaEntry('certificates.list'),
	'clients.create': acuityschedulingSchemaEntry('clients.create'),
	'clients.delete': acuityschedulingSchemaEntry('clients.delete'),
	'clients.list': acuityschedulingSchemaEntry('clients.list'),
	'clients.update': acuityschedulingSchemaEntry('clients.update'),
	'forms.list': acuityschedulingSchemaEntry('forms.list'),
	'labels.list': acuityschedulingSchemaEntry('labels.list'),
	'me.get': acuityschedulingSchemaEntry('me.get'),
	'meta.get': acuityschedulingSchemaEntry('meta.get'),
	'orders.get': acuityschedulingSchemaEntry('orders.get'),
	'orders.list': acuityschedulingSchemaEntry('orders.list'),
	'products.list': acuityschedulingSchemaEntry('products.list'),
	'webhookSubscriptions.create': acuityschedulingSchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.delete': acuityschedulingSchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.list': acuityschedulingSchemaEntry(
		'webhookSubscriptions.list',
	),
} satisfies RequiredPluginEndpointSchemas<
	typeof acuityschedulingEndpointsNested
>;

export const acuityschedulingEndpointMeta = {
	'appointmentAddons.list': {
		riskLevel: 'read',
		description:
			'Lists the add-ons: extra services that add time and price to an appointment when booked (pass their ids as addonIDs).',
	},
	'appointmentTypes.list': {
		riskLevel: 'read',
		description:
			'Lists the appointment types: name, duration, price, category, class size, calendars, forms, add-ons and scheduling URL. includeDeleted adds deleted ones.',
	},
	'appointments.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels an appointment, as the client would unless admin is true (which skips the cancellation rules and can set noShow). Clients may be refused: cancel_not_allowed or cancel_too_close. A canceled appointment cannot be un-canceled; unless noEmail is true, the client gets a cancellation email and SMS (with cancelNote).',
	},
	'appointments.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Books an appointment for a client at datetime, validated like a client booking unless admin is true (needs calendarID; skips availability checks and allows notes). Find open slots with availability.listDates and availability.listTimes (or availability.listClasses). fields sets intake form answers, certificate applies a package or coupon code and addonIDs adds add-ons. Live 12-08 (trial account): an admin booking with noEmail true went through and its dynamic webhook fired. Books the time and, unless noEmail is true, emails and texts the client a confirmation.',
	},
	'appointments.get': {
		riskLevel: 'read',
		description:
			'Returns one appointment with its client, type, calendar, price, payment state and intake form answers (pastFormAnswers adds earlier answers). A canceled one carries noShow; scheduledBy names the user or signed-in client who booked it. Its confirmation page link and package or coupon code are left out: they work for whoever holds them.',
	},
	'appointments.list': {
		riskLevel: 'read',
		description:
			"Lists scheduled appointments, newest first by default (direction), at most max (default 100). Filter by date range, calendar, appointment type or the client's name, email or phone. canceled=true lists canceled ones instead and showall=true lists both; canceled appointments carry noShow. excludeForms leaves out intake form answers (faster). Confirmation page links and the package or coupon code are left out: they work for whoever holds them. The phone filter takes a leading + as %2B (the SDK URL-encodes it).",
	},
	'appointments.listPayments': {
		riskLevel: 'read',
		description:
			'Lists the payment transactions of one appointment: processor (stripe, paypal, paypal_pro, braintree or authorizenet), its transactionID, amount and created date.',
	},
	'appointments.reschedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Moves an appointment to a new datetime, calendar or both, validated against availability unless admin is true. To move into an overlapping slot, read availability.listTimes with ignoreAppointmentIDs set to this appointment. Moves the appointment; unless noEmail is true, the client gets a rescheduling email and SMS.',
	},
	'appointments.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Changes an appointment's client details, intake form answers (fields), label, SMS opt-in, or, with admin true, its notes and certificate. Only the fields sent change; firstName and lastName cannot be cleared. Use appointments.reschedule and appointments.cancel to move or cancel it. Overwrites the fields sent, intake form answers included; the old values are not kept.",
	},
	'availability.checkTimes': {
		riskLevel: 'read',
		description:
			'Checks whether a datetime is a valid, open slot for an appointment type (and calendar). The answer carries valid, and a reason when it is false. Reads only.',
	},
	'availability.listClasses': {
		riskLevel: 'read',
		description:
			'Lists the class sessions offered in a month (or a date range), with their open spots, calendar and time.',
	},
	'availability.listDates': {
		riskLevel: 'read',
		description:
			'Lists the dates in a month with open slots for an appointment type, as the client scheduling page shows them.',
	},
	'availability.listTimes': {
		riskLevel: 'read',
		description:
			'Lists the open time slots on one date for an appointment type, as the client scheduling page shows them.',
	},
	'blocks.create': {
		riskLevel: 'write',
		description:
			'Blocks off time on a calendar so nothing can be booked in it, with optional notes. Answers 422 when start or end cannot be parsed.',
	},
	'blocks.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a block of blocked-off time. Answers 404 when there is none with that id. The time opens for booking again. Answers 200 with an empty body.',
	},
	'blocks.get': {
		riskLevel: 'read',
		description:
			'Returns one block of blocked-off time: its calendar, start, end and notes.',
	},
	'blocks.list': {
		riskLevel: 'read',
		description:
			'Lists blocked-off time, at most max (default 100), optionally for one calendar or a date range.',
	},
	'calendars.list': {
		riskLevel: 'read',
		description:
			'Lists the calendars the user can see: name, email, description, location and timezone.',
	},
	'certificates.check': {
		riskLevel: 'read',
		description:
			'Checks that a certificate code can be used for an appointment type (and, for single-use coupons, by a client email) before it is set on an appointment.',
	},
	'certificates.create': {
		riskLevel: 'destructive',
		description:
			'Creates a certificate code for a package (productID) or a coupon (couponID). certificate picks the code (Acuity makes one up otherwise); email assigns a package code to a client. Give productID or couponID. The code books appointments (a package) or takes money off (a coupon) for whoever uses it.',
	},
	'certificates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a package or coupon certificate code. The code stops working, with any appointments left on a package. Live 12-08: an id that is not one of the account's codes answers 403 Forbidden.",
	},
	'certificates.list': {
		riskLevel: 'destructive',
		description:
			'Lists package and coupon certificate codes, optionally for one product, order, appointment type or client email, with remaining counts or minutes and expiry. The answer holds the codes themselves, which book or discount appointments for whoever has them, so the call needs approval like certificates.create.',
	},
	'clients.create': {
		riskLevel: 'write',
		description:
			'Adds a client to the client list. Answers 400 when the client already exists.',
	},
	'clients.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the client found by firstName, lastName (and phone). Answers 400 when no client matches. Removes the client from the client list. Answers 200 with an empty body.',
	},
	'clients.list': {
		riskLevel: 'read',
		description:
			'Lists the clients in the client list, optionally only those whose name, email or phone matches search.',
	},
	'clients.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Finds the client by firstName, lastName (and phone) and writes the new values: newFirstName, newLastName, newPhone, email and notes. Answers 400 client_not_found when no client matches. Overwrites the client's name, phone, email or notes; the old values are not kept.",
	},
	'forms.list': {
		riskLevel: 'read',
		description:
			'Lists the intake forms with their fields (id, name, type, options, required) and the appointment types they appear on.',
	},
	'labels.list': {
		riskLevel: 'read',
		description:
			'Lists the labels that can be set on appointments: id, name and color.',
	},
	'me.get': {
		riskLevel: 'read',
		description:
			'Returns the account behind the key: name, email, timezone, currency, plan and scheduling page URL.',
	},
	'meta.get': {
		riskLevel: 'read',
		description:
			'Returns the IPv4 and IPv6 CIDRs Acuity sends webhooks from (hooks). Acuity answers it without credentials, but the plugin still needs a connected account and sends its key.',
	},
	'orders.get': {
		riskLevel: 'read',
		description:
			'Returns one store order: status, total, the client and the products ordered. Answers 404 when there is no order with that id.',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			"Lists the store's orders, newest first, at most max (default 100): status (paid or unpaid), total, the client and title (the product names, separated by semicolons).",
	},
	'products.list': {
		riskLevel: 'read',
		description:
			"Lists the store's products and packages: name, description, price and type. deleted adds deleted ones.",
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Subscribes a URL (port 443 or 80) to one event. Acuity then POSTs the appointment or order id to it each time the event happens, signed with the API key of the user who created it. At most 25 per account (400 after that). Live 12-08: deliveries name the event in full (action=appointment.scheduled). Acuity sends each matching appointment or order id to this URL from then on.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a webhook subscription; Acuity stops notifying its URL.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			'Lists the webhook subscriptions made with the API: id, event, target URL and status (disabled after five days of failed deliveries).',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof acuityschedulingEndpointsNested
>;
