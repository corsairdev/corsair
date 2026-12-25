import type { Route } from '../transport';

// https://docs.smoobu.com/
export const routes = {
	'account.get': {
		method: 'GET',
		path: '/api/me',
		riskLevel: 'read',
		description:
			'Get the Smoobu user behind this sign-in. The id is the customerId for availability.check.',
	},
	'availability.check': {
		method: 'POST',
		path: '/booking/checkApartmentAvailability',
		body: 'json',
		riskLevel: 'read',
		description:
			'Check which apartments are free for a stay and what it costs. For the others errorMessages says why not: 400 too many guests, 401 stay too short, 402 no arrival on that day, 403 too close to today, 404 too little time between bookings. It does not reserve anything.',
	},
	'bookings.list': {
		method: 'GET',
		path: '/api/reservations',
		query: [
			'from',
			'to',
			'arrivalFrom',
			'arrivalTo',
			'departureFrom',
			'departureTo',
			'created_from',
			'created_to',
			'modifiedFrom',
			'modifiedTo',
			'apartmentId',
			'includeRelated',
			'showCancellation',
			'excludeBlocked',
			'includePriceElements',
			'page',
			'pageSize',
		],
		riskLevel: 'read',
		description:
			'List bookings, or filter by stay, arrival, departure, creation or change date, and by apartment. Cancelled bookings come only with showCancellation.',
	},
	'bookings.create': {
		method: 'POST',
		path: '/api/reservations',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Make a booking. Smoobu closes the dates on the connected channels. The account's automations may message the guest. It is refused when the apartment is taken. Check with availability.check first.",
	},
	'bookings.get': {
		method: 'GET',
		path: '/api/reservations/{reservationId}',
		query: ['includePriceElements'],
		riskLevel: 'read',
		description: 'Get one booking with its guest, times, notes and price.',
	},
	'bookings.update': {
		method: 'PUT',
		path: '/api/reservations/{reservationId}',
		body: 'json',
		riskLevel: 'write',
		description:
			"Change the times, notes, guest details or number of guests of a booking. Only what you send changes. This call has no field for the dates or the apartment. For prices use bookings.setPrice. The account's automations may message the guest.",
	},
	'bookings.setPrice': {
		method: 'PUT',
		path: '/api/reservations/{reservationId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Set the price, prepayment or deposit of a booking, or mark one as paid or open. Only what you send changes. The account's automations may message the guest.",
	},
	'bookings.cancel': {
		method: 'DELETE',
		path: '/api/reservations/{reservationId}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Cancel a booking. It stays in Smoobu as a cancelled booking, and its dates open again. The account's automations may message the guest.",
	},
	'priceElements.list': {
		method: 'GET',
		path: '/api/reservations/{reservationId}/price-elements',
		riskLevel: 'read',
		description: 'List the lines that make up the price of a booking.',
	},
	'priceElements.create': {
		method: 'POST',
		path: '/api/reservations/{reservationId}/price-elements',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a line, such as a fee or a discount, to the price of a booking. It can change what the guest owes.',
	},
	'priceElements.get': {
		method: 'GET',
		path: '/api/reservations/{reservationId}/price-elements/{priceElementId}',
		riskLevel: 'read',
		description: 'Get one line of the price of a booking.',
	},
	'priceElements.update': {
		method: 'POST',
		path: '/api/reservations/{reservationId}/price-elements/{priceElementId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a line of the price of a booking. It can change what the guest owes. Send every value, because Smoobu does not say what happens to those left out.',
	},
	'priceElements.delete': {
		method: 'DELETE',
		path: '/api/reservations/{reservationId}/price-elements/{priceElementId}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a line of the price of a booking. It can change what the guest owes.',
	},
	'bookings.listPlaceholders': {
		method: 'GET',
		path: '/api/reservations/{reservationId}/placeholders',
		riskLevel: 'read',
		description:
			'List all placeholders of a booking with their values, as message templates fill them in.',
	},
	'rates.list': {
		method: 'GET',
		path: '/api/rates',
		query: ['start_date', 'end_date', 'apartments[]'],
		riskLevel: 'read',
		description:
			'List the price, minimum stay and free units of apartments for each day. available 0 means that the day is taken.',
	},
	'rates.update': {
		method: 'POST',
		path: '/api/rates',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the price or the minimum stay of apartments for days or ranges. It replaces the values of those days, and Smoobu passes them on to every channel with price sync. Smoobu does not say whether a price sent alone keeps the minimum stay, so read rates.list first and send both.',
	},
	'apartments.list': {
		method: 'GET',
		path: '/api/apartments',
		riskLevel: 'read',
		description: 'List your apartments with their ids and names.',
	},
	'apartments.get': {
		method: 'GET',
		path: '/api/apartments/{apartmentId}',
		riskLevel: 'read',
		description:
			'Get one apartment with its address, rooms, equipment and price range.',
	},
	'messages.list': {
		method: 'GET',
		path: '/api/reservations/{reservationId}/messages',
		query: ['page', 'onlyRelatedToGuest'],
		riskLevel: 'read',
		description:
			'List the messages of a booking. type 1 came in, type 2 was sent.',
	},
	'messages.listThreads': {
		method: 'GET',
		path: '/api/threads',
		query: ['page_number', 'page_size', 'apartments[]'],
		riskLevel: 'read',
		description:
			'List conversations with guests, each with its latest message, and the number of unread messages.',
	},
	'addons.list': {
		method: 'GET',
		path: '/api/addons',
		riskLevel: 'read',
		description:
			'List the add-ons guests can book, such as towels. calculationType is 0 per booking, 1 per person, 2 per night, 3 per person and night. whereVisible is 1 for the booking tool, 2 for the guest app, otherwise both.',
	},
	'addons.listForApartment': {
		method: 'GET',
		path: '/api/addons/{apartmentId}',
		riskLevel: 'read',
		description: 'List the add-ons of one apartment.',
	},
	'messages.sendToGuest': {
		method: 'POST',
		path: '/api/reservations/{reservationId}/messages/send-message-to-guest',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Send a message to the guest of a booking.',
	},
	'messages.sendToHost': {
		method: 'POST',
		path: '/api/reservations/{reservationId}/messages/send-message-to-host',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send a message to the host, the Smoobu user, in the conversation of a booking. internal true hides it from the guest, false shows it to them too.',
	},
	'placeholders.list': {
		method: 'GET',
		path: '/api/custom-placeholders',
		riskLevel: 'read',
		description: 'List your own placeholders for message templates.',
	},
	'placeholders.create': {
		method: 'POST',
		path: '/api/custom-placeholders',
		body: 'json',
		riskLevel: 'write',
		description: 'Create a placeholder for message templates.',
	},
	'placeholders.get': {
		method: 'GET',
		path: '/api/custom-placeholders/{customPlaceHolderId}',
		riskLevel: 'read',
		description: 'Get one of your own placeholders.',
	},
	'placeholders.update': {
		method: 'POST',
		path: '/api/custom-placeholders/{customPlaceHolderId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a placeholder. Messages that use it show the new text to guests. Send type and foreignId again when it has them, because Smoobu does not say what happens to values left out.',
	},
	'placeholders.delete': {
		method: 'DELETE',
		path: '/api/custom-placeholders/{customPlaceHolderId}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one of your own placeholders. Check first that no message template uses it.',
	},
	'placeholderTranslations.list': {
		method: 'GET',
		path: '/api/custom-placeholders/{customPlaceHolderId}/translations',
		riskLevel: 'read',
		description: 'List the translations of a placeholder.',
	},
	'placeholderTranslations.create': {
		method: 'POST',
		path: '/api/custom-placeholders/{customPlaceHolderId}/translations',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a translation of a placeholder. Messages in that language show it to guests.',
	},
	'placeholderTranslations.get': {
		method: 'GET',
		path: '/api/custom-placeholders/{customPlaceHolderId}/translations/{customPlaceHolderTranslationId}',
		riskLevel: 'read',
		description: 'Get one translation of a placeholder.',
	},
	'placeholderTranslations.update': {
		method: 'POST',
		path: '/api/custom-placeholders/{customPlaceHolderId}/translations/{customPlaceHolderTranslationId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a translation of a placeholder. Messages in that language show the new text to guests.',
	},
	'placeholderTranslations.delete': {
		method: 'DELETE',
		path: '/api/custom-placeholders/{customPlaceHolderId}/translations/{customPlaceHolderTranslationId}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a translation of a placeholder. Messages then show the default text.',
	},
	'guests.list': {
		method: 'GET',
		path: '/api/guests',
		query: ['query', 'page', 'pageSize'],
		riskLevel: 'read',
		description:
			'List guests with their contacts and bookings, or search them.',
	},
	'guests.get': {
		method: 'GET',
		path: '/api/guests/{guestId}',
		riskLevel: 'read',
		description:
			'Get one guest with their contacts, address, notes and bookings.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/api/users/webhooks',
		riskLevel: 'read',
		description:
			'List the addresses that get the events of the account, each only as far as its host.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/api/users/webhooks',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send all events of the account to an address: new, changed and cancelled bookings with guest details, prices, and notices of messages. Smoobu does not sign them.',
	},
	'webhooks.get': {
		method: 'GET',
		path: '/api/users/webhooks/{id}',
		riskLevel: 'read',
		description:
			'Get one webhook. Its address is shown only as far as its host.',
	},
	'webhooks.update': {
		method: 'PATCH',
		path: '/api/users/webhooks/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Send the events of a webhook to another address.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/api/users/webhooks/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a webhook. Its address gets no more events.',
	},
} as const satisfies Record<string, Route>;
