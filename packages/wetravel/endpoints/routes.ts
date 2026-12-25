import type { Route } from '../transport';

// https://developer.wetravel.com/v3/reference/authentication
export const routes = {
	'library.list': {
		method: 'GET',
		path: '/v3/library/entries',
		query: ['query', 'type', 'order_by', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the library: sections and items that itineraries can use again.',
	},
	'library.create': {
		method: 'POST',
		path: '/v3/library/entries',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a section or item to the library. Its name must not be in use there.',
	},
	'paymentLinks.list': {
		method: 'GET',
		path: '/v3/payment_links',
		query: [
			'per_page',
			'page',
			'query',
			'owner_id',
			'archived',
			'deactivated',
			'currency',
			'departure_date[gte]',
			'departure_date[lte]',
			'sort_by',
			'sort_order',
		],
		riskLevel: 'read',
		description:
			'List payment links, or search by title or your own reference.',
	},
	'paymentLinks.create': {
		method: 'POST',
		path: '/v3/payment_links',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a payment link that works at once. It is meant for one participant. The reply has the address to send them; WeTravel sends nothing itself.',
	},
	'trips.list': {
		method: 'GET',
		path: '/v3/trips',
		query: [
			'per_page',
			'page',
			'query',
			'owner_id',
			'archived',
			'deactivated',
			'currency',
			'departure_date[gte]',
			'departure_date[lte]',
			'recurring',
			'visibility',
			'sort_by',
			'sort_order',
		],
		riskLevel: 'read',
		description: 'List trips, or search by title or your own reference.',
	},
	'trips.create': {
		method: 'POST',
		path: '/v3/trips',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Create a trip and publish its booking page at once.',
	},
	'library.get': {
		method: 'GET',
		path: '/v3/library/entries/{id}',
		riskLevel: 'read',
		description: 'Get one library entry with its content.',
	},
	'library.update': {
		method: 'PATCH',
		path: '/v3/library/entries/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the name or content of a library entry. data replaces the whole content.',
	},
	'library.delete': {
		method: 'DELETE',
		path: '/v3/library/entries/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a library entry for good.',
	},
	'paymentLinks.get': {
		method: 'GET',
		path: '/v3/payment_links/{uuid}',
		riskLevel: 'read',
		description:
			'Get one payment link with its address, price and payment plan.',
	},
	'paymentLinks.update': {
		method: 'PATCH',
		path: '/v3/payment_links/{uuid}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a payment link, also its price. It takes effect at once.',
	},
	'paymentLinks.delete': {
		method: 'DELETE',
		path: '/v3/payment_links/{uuid}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a payment link.',
	},
	'trips.get': {
		method: 'GET',
		path: '/v3/trips/{uuid}',
		riskLevel: 'read',
		description:
			'Get one trip with its packages, add-ons, discounts, surveys and texts.',
	},
	'trips.update': {
		method: 'PATCH',
		path: '/v3/trips/{uuid}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a trip. The published page changes at once. Values you leave out stay. In lists, an entry with an id is changed, one without an id is added, and _delete true removes it.',
	},
	'trips.delete': {
		method: 'DELETE',
		path: '/v3/trips/{uuid}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a trip.',
	},
	'images.getUpload': {
		method: 'GET',
		path: '/v3/images/jobs/{job_id}',
		mixed: true,
		riskLevel: 'read',
		description:
			'See how far an image upload is, and get the image when it is completed.',
	},
	'itineraries.get': {
		method: 'GET',
		path: '/v3/trips/{uuid}/itinerary',
		riskLevel: 'read',
		description: 'Get the itinerary of a trip that uses the advanced editor.',
	},
	'itineraries.update': {
		method: 'PATCH',
		path: '/v3/trips/{uuid}/itinerary',
		body: 'json',
		readOnly: [
			'id',
			'title',
			'updated_at',
			'organizer_id',
			'allow_search_engine_indexing',
		],
		noNull: [
			'sections',
			'custom_brochure',
			'hide_dated_sections',
			'pdf_download_mode',
		],
		riskLevel: 'destructive',
		description:
			'Change the itinerary of a trip that uses the advanced editor. The trip is published again at once. sections replaces all sections, so read them with itineraries.get first and send all of them back.',
	},
	'availability.list': {
		method: 'GET',
		path: '/v3/availabilities',
		query: [
			'product_ids[]',
			'departure_date[gte]',
			'departure_date[lte]',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'See which dates of trips and payment links can be booked and how many places are left, for up to 100 days and 100 products.',
	},
	'images.upload': {
		method: 'POST',
		path: '/v3/images',
		body: 'multipart',
		files: ['file'],
		mixed: true,
		riskLevel: 'write',
		description:
			'Upload an image of up to 10 MB, from content or an https address. The image in the reply goes into itineraries and library entries.',
	},
	'images.uploadFromUrl': {
		method: 'POST',
		path: '/v3/images/by_url',
		body: 'json',
		mixed: true,
		riskLevel: 'write',
		description:
			'Let WeTravel fetch an image from a public address that works for at least an hour. It runs in the background: read images.getUpload until the status is completed.',
	},
	'bookings.setPaymentPlan': {
		method: 'PUT',
		path: '/v2/bookings/orders/{order_id}/edit_payment_plan',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the payment plan of an order: when which amount is due, and whether it is charged by itself. Send every installment: WeTravel does not say what happens to the ones left out. WeTravel does not say which unit amount has: read the order with bookings.get first and use the unit of total in its installments. With notification_message, WeTravel sends the participant that message.',
	},
	'bookings.setPaymentPlans': {
		method: 'PUT',
		path: '/v2/bookings/orders/batch/edit_payment_plan',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Change the payment plans of several orders. An error may not name its order, so read each order with bookings.get before you try one again. Send every installment: WeTravel does not say what happens to the ones left out. WeTravel does not say which unit amount has: read the order with bookings.get first and use the unit of total in its installments. Some can fail: compare successful_count and errors. With notification_message, WeTravel sends the participant that message.',
	},
	'leads.get': {
		method: 'GET',
		path: '/v2/lead/{id}',
		riskLevel: 'read',
		description: 'Get one lead with the questions they asked.',
	},
	'leads.list': {
		method: 'POST',
		path: '/v2/lead',
		body: 'json',
		riskLevel: 'read',
		description:
			'List leads: people who asked a question or downloaded a brochure.',
	},
	'bookings.get': {
		method: 'GET',
		path: '/v2/bookings/trips/{trip_uuid}/orders/{order_id}',
		riskLevel: 'read',
		description: 'Get one order with its options, installments and amounts.',
	},
	'bookings.list': {
		method: 'GET',
		path: '/v2/bookings/trips/{trip_uuid}/bookings',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the buyers of a trip with what they paid and still owe.',
	},
	'bookings.listByBuyer': {
		method: 'GET',
		path: '/v2/bookings/trips/{trip_uuid}/bookings/{buyer_id}',
		query: ['departure_date'],
		riskLevel: 'read',
		description: 'List the orders of one buyer for a trip.',
	},
	'suppliers.get': {
		method: 'GET',
		path: '/v2/suppliers/{supplier_id}',
		riskLevel: 'read',
		description: 'Get one supplier.',
	},
	'suppliers.list': {
		method: 'GET',
		path: '/v2/suppliers',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List suppliers.',
	},
	'transactions.get': {
		method: 'GET',
		path: '/v2/transactions/{uuid}',
		riskLevel: 'read',
		description: 'Get one transaction with its amounts and fees.',
	},
	'transactions.list': {
		method: 'POST',
		path: '/v2/transactions',
		body: 'json',
		riskLevel: 'read',
		description:
			'List transactions, such as payments, refunds, payouts and fees, for the account or for a trip, order, currency or type.',
	},
	'bookings.setCustomPrice': {
		method: 'PUT',
		path: '/v2/bookings/orders/{order_id}/set_custom_price',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set another price for an option of an order. WeTravel does not say which unit the price has: read the order with bookings.get and use the unit its prices have. The amounts of its payment plan are adjusted. With notification_message, WeTravel sends the participant that message.',
	},
	'bookings.setCustomPrices': {
		method: 'PUT',
		path: '/v2/bookings/orders/batch/set_custom_price',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Set another price for options of several orders. An error may not name its order, so read each order with bookings.get before you try one again. WeTravel does not say which unit the price has: read the order with bookings.get and use the unit its prices have. Some can fail: compare successful_count and errors. With notification_message, WeTravel sends the participant that message.',
	},
} as const satisfies Record<string, Route>;
