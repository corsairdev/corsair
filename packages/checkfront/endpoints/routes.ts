import type { Route } from '../transport';

// https://api.checkfront.com/
export const routes = {
	'company.get': {
		method: 'GET',
		path: '/api/3.0/company',
		riskLevel: 'read',
		description:
			'Get the company of this sign-in: contacts, currency, time zone and formats.',
	},
	'company.listStaff': {
		method: 'GET',
		path: '/api/3.0/account',
		riskLevel: 'read',
		description: 'List staff accounts with their name, email and last sign-in.',
	},
	'bookings.list': {
		method: 'GET',
		path: '/api/3.0/booking/index',
		query: [
			'status_id',
			'customer_id',
			'customer_email',
			'start_date',
			'end_date',
			'created_date',
			'last_modified',
			'partner_id',
			'item_id',
			'limit',
			'page',
		],
		riskLevel: 'read',
		description: 'List bookings, or filter by status, customer, item or date.',
	},
	'bookings.get': {
		method: 'GET',
		path: '/api/3.0/booking/{booking_id}',
		riskLevel: 'read',
		description: 'Get one booking with its customer, items and payments.',
	},
	'bookings.getInvoice': {
		method: 'GET',
		path: '/api/3.0/booking/{booking_id}/invoice',
		reply: 'text',
		riskLevel: 'read',
		description:
			'Get the invoice of a booking, formatted by Checkfront to show to the customer.',
	},
	'bookings.checkIn': {
		method: 'POST',
		path: '/api/3.0/booking/{booking_id}/checkin',
		riskLevel: 'write',
		description:
			'Check a booking in. Checkfront adds a note about it. Void and cancelled bookings cannot be checked in.',
	},
	'bookings.checkOut': {
		method: 'POST',
		path: '/api/3.0/booking/{booking_id}/checkout',
		riskLevel: 'write',
		description:
			'Check a booking out. Checkfront adds a note about it. Void and cancelled bookings cannot be checked out.',
	},
	'bookings.setStatus': {
		method: 'POST',
		path: '/api/3.0/booking/{booking_id}/update',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Change the status of a booking, which can also cancel it or make it void. With notify true, Checkfront sends the messages the company has set up for the change.',
	},
	'bookings.markPaid': {
		method: 'POST',
		path: '/api/3.0/booking/{booking_id}/update',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Set an unpaid booking to PAID and record a point of sale payment for the rest of its price. It charges no card.',
	},
	'bookings.setBookmark': {
		method: 'POST',
		path: '/api/3.0/booking/{booking_id}/bookmark',
		body: 'form',
		riskLevel: 'write',
		description:
			'Add or remove the bookmark of the signed-in staff member on a booking.',
	},
	'bookings.addNote': {
		method: 'POST',
		path: '/api/3.0/booking/{booking_id}/note',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Add a note to a booking in the name of the signed-in staff member. Checkfront does not say whether the note is private, so it may show on the invoice the customer sees. bookings.listNotes says so in private.',
	},
	'bookings.listNotes': {
		method: 'POST',
		path: '/api/3.0/booking/notes',
		body: 'form',
		riskLevel: 'read',
		description:
			'List the notes of all bookings from the past 30 days, or from one day or month. private true means the note is not on the invoice of the customer.',
	},
	'bookings.getForm': {
		method: 'GET',
		path: '/api/3.0/booking/form',
		riskLevel: 'read',
		description:
			'Get the customer fields for a booking and which are required, for staff and for customers.',
	},
	'sessions.get': {
		method: 'GET',
		path: '/api/3.0/booking/session',
		query: ['session_id'],
		riskLevel: 'read',
		description:
			'Get the items and price of a booking that is being put together.',
	},
	'sessions.update': {
		method: 'POST',
		path: '/api/3.0/booking/session',
		body: 'form',
		riskLevel: 'write',
		description:
			'Start or change a session, the cart for a new booking. It adds slips, or with alter changes quantities, takes package add-ons in or out and removes lines. Checkfront keeps the items for the session, to stop them from being booked twice.',
	},
	'sessions.clear': {
		method: 'POST',
		path: '/api/3.0/booking/session/clear',
		body: 'form',
		riskLevel: 'write',
		description: 'Take all items out of a session.',
	},
	'sessions.end': {
		method: 'POST',
		path: '/api/3.0/booking/session/end',
		body: 'form',
		riskLevel: 'write',
		description: 'Close a session and let its items go.',
	},
	'bookings.create': {
		method: 'POST',
		path: '/api/3.0/booking/create',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Create a booking from slips or a session, with the customer details. The company can have messages set up for new bookings. The reply can have a link where the customer pays.',
	},
	'items.listCategories': {
		method: 'GET',
		path: '/api/3.0/category',
		riskLevel: 'read',
		description: 'List item categories.',
	},
	'customers.list': {
		method: 'GET',
		path: '/api/3.0/customer',
		query: [
			'customer_id',
			'customer_email',
			'customer_name',
			'customer_phone',
			'page',
		],
		riskLevel: 'read',
		description:
			'List customers, or find them by the exact email, full name or phone number.',
	},
	'customers.get': {
		method: 'GET',
		path: '/api/3.0/customer/{customer_id}',
		riskLevel: 'read',
		description: 'Get one customer with their bookings.',
	},
	'items.list': {
		method: 'GET',
		path: '/api/3.0/item',
		query: [
			'category_id',
			'keyword',
			'item_id',
			'packages',
			'available',
			'start_date',
			'end_date',
			'date',
			'start_time',
			'end_time',
			'discount_code',
			'rules',
			'param',
		],
		comma: ['item_id'],
		riskLevel: 'read',
		description:
			'List items. With dates and param, each item also has its price, how many are left and a slip for booking it.',
	},
	'items.get': {
		method: 'GET',
		path: '/api/3.0/item/{item_id}',
		query: [
			'start_date',
			'end_date',
			'date',
			'start_time',
			'end_time',
			'discount_code',
			'rules',
			'param',
		],
		riskLevel: 'read',
		description:
			'Get one item. With dates and param, the reply also has the price, how many are left and the slip for booking it.',
	},
	'items.listCalendar': {
		method: 'GET',
		path: '/api/3.0/item/cal',
		query: ['item_id[]', 'category_id', 'start_date', 'end_date'],
		riskLevel: 'read',
		description:
			'See how many of several items, or of a category, are left on each day.',
	},
	'items.getCalendar': {
		method: 'GET',
		path: '/api/3.0/item/{item_id}/cal',
		query: ['start_date', 'end_date'],
		riskLevel: 'read',
		description: 'See how many of one item are left on each day.',
	},
	'events.list': {
		method: 'GET',
		path: '/api/3.0/event',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List events: the seasons, specials and discounts that change prices or availability.',
	},
	'events.get': {
		method: 'GET',
		path: '/api/3.0/event/{id}',
		riskLevel: 'read',
		description:
			'Get one event with its dates, price change and the items it applies to.',
	},
} as const satisfies Record<string, Route>;
