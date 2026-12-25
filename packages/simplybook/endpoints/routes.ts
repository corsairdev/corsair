import type { Route } from '../transport';

// https://simplybook.me/en/api/developer-api/tab/rest_api
export const routes = {
	'company.get': {
		method: 'GET',
		path: '/admin/company/info',
		riskLevel: 'read',
		description:
			'Get the company behind this key: name, contacts, address and time zone.',
	},
	'company.getSettings': {
		method: 'GET',
		path: '/admin/config',
		riskLevel: 'read',
		description:
			'Get the booking settings: time zone, step of the timeline, group booking limit, first day of the week and tax settings.',
	},
	'bookings.list': {
		method: 'GET',
		path: '/admin/bookings',
		query: [
			'page',
			'on_page',
			'filter[upcoming_only]',
			'filter[status]',
			'filter[services]',
			'filter[providers]',
			'filter[client_id]',
			'filter[date]',
			'filter[date_from]',
			'filter[date_to]',
			'filter[record_date_from]',
			'filter[record_date_to]',
			'filter[edited_date_from]',
			'filter[edited_date_to]',
			'filter[search]',
			'filter[additional_fields]',
		],
		riskLevel: 'read',
		description:
			'List bookings, also cancelled ones unless you filter by status. Without filters it goes through every booking ever made, so give dates. Both dates count as part of the range.',
	},
	'bookings.create': {
		method: 'POST',
		path: '/admin/bookings',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Book an appointment. It is confirmed at once, and SimplyBook.me can send messages to the client and the provider. Take the time from schedule.listAvailableSlots, because staff bookings skip some limits. When a membership is required, give client_membership_id, or skip_membership if the business agrees. accept_payment also makes a payment order.',
	},
	'bookings.get': {
		method: 'GET',
		path: '/admin/bookings/{id}',
		riskLevel: 'read',
		description:
			'Get one booking with its client, service, provider, intake form answers, invoice and history.',
	},
	'bookings.update': {
		method: 'PUT',
		path: '/admin/bookings/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Move or change a booking. SimplyBook.me can send messages about it. Read the booking first and send every value that must stay: the vendor does not say what happens to values that are left out.',
	},
	'bookings.cancel': {
		method: 'DELETE',
		path: '/admin/bookings/{id}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a booking. SimplyBook.me can send messages about it.',
	},
	'bookings.approve': {
		method: 'PUT',
		path: '/admin/bookings/{id}/approve',
		riskLevel: 'destructive',
		description:
			'Approve a booking that waits for approval. SimplyBook.me can send the client a confirmation. Needs the Approve booking feature.',
	},
	'bookings.decline': {
		method: 'PUT',
		path: '/admin/bookings/{id}/decline',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Decline a booking that waits for approval. SimplyBook.me can tell the client. Needs the Approve booking feature.',
	},
	'bookings.setStatus': {
		method: 'PUT',
		path: '/admin/bookings/{id}/status',
		body: 'json',
		riskLevel: 'write',
		description:
			'Give a booking one of the company\'s own statuses, such as "client has arrived". Needs the Status feature.',
	},
	'bookings.getLinks': {
		method: 'GET',
		path: '/admin/bookings/{id}/links',
		riskLevel: 'read',
		description:
			'Get the links with which the client can see, cancel or move the booking. Whoever has a link can use it.',
	},
	'bookings.setComment': {
		method: 'PUT',
		path: '/admin/bookings/{id}/comment',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set the staff comment of a booking. It replaces the comment that is there.',
	},
	'bookings.getHostMeetingLink': {
		method: 'GET',
		path: '/admin/bookings/{id}/online-meeting-link',
		riskLevel: 'read',
		description:
			'Get the link with which the provider opens the online meeting of a booking. Give it only to the provider. Needs the Online meetings feature.',
	},
	'bookings.getMeetingLink': {
		method: 'GET',
		path: '/admin/bookings/{id}/client-online-meeting-link',
		riskLevel: 'read',
		description:
			'Get the link with which the client joins the online meeting of a booking.',
	},
	'schedule.listDays': {
		method: 'GET',
		path: '/admin/schedule',
		query: ['service_id', 'provider_id', 'date_from', 'date_to'],
		riskLevel: 'read',
		description:
			'List the working hours and days off of a provider for a service, day by day.',
	},
	'schedule.listSlots': {
		method: 'GET',
		path: '/admin/schedule/slots',
		query: ['service_id', 'provider_id', 'date'],
		riskLevel: 'read',
		description:
			'List the schedule of one day divided into start times. For the times that are free use schedule.listAvailableSlots.',
	},
	'schedule.listAvailableSlots': {
		method: 'GET',
		path: '/admin/schedule/available-slots',
		query: ['service_id', 'provider_id', 'date', 'count', 'products'],
		riskLevel: 'read',
		description:
			'List the free start times on one day. The id of a slot is the start_datetime for bookings.create. An empty list means there is nothing free.',
	},
	'schedule.getFirstAvailableSlot': {
		method: 'GET',
		path: '/admin/schedule/first-available-slot',
		query: ['service_id', 'provider_id', 'date', 'count'],
		riskLevel: 'read',
		description:
			'Get the first free start time on or after a day. The answer is null when nothing is free.',
	},
	'schedule.getEndTime': {
		method: 'GET',
		path: '/admin/schedule/calculate-end-time',
		query: ['service_id', 'provider_id', 'start_datetime', 'products'],
		riskLevel: 'read',
		description: 'Work out when a booking would end, with its add-ons.',
	},
	'schedule.listTimeline': {
		method: 'GET',
		path: '/admin/timeline/slots',
		query: [
			'service_id',
			'date_from',
			'date_to',
			'provider_id',
			'count',
			'with_available_slots',
			'booking_id',
			'product_ids',
			'skip_min_max_restriction',
		],
		riskLevel: 'read',
		description:
			'List the free start times for up to 45 days at once. Leave provider_id out for any provider. The times are the ones clients see on the booking page, unless skip_min_max_restriction is true.',
	},
	'calendar.get': {
		method: 'GET',
		path: '/admin/calendar',
		query: [
			'page',
			'on_page',
			'mode',
			'filter[upcoming_only]',
			'filter[status]',
			'filter[services]',
			'filter[providers]',
			'filter[client_id]',
			'filter[date_from]',
			'filter[date_to]',
			'filter[search]',
		],
		riskLevel: 'read',
		description:
			'Get the calendar by day, week, provider or service, with bookings, notes, breaks and blocked times.',
	},
	'reports.create': {
		method: 'POST',
		path: '/admin/detailed-report',
		body: 'json',
		riskLevel: 'write',
		description:
			'Start a detailed booking report. Read it with reports.get once it is ready.',
	},
	'reports.get': {
		method: 'GET',
		path: '/admin/detailed-report/{id}',
		riskLevel: 'read',
		description: 'Get a detailed booking report by its id.',
	},
	'bookings.setTestResult': {
		method: 'PUT',
		path: '/admin/medical-test/status/{id}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Set the result of a medical test on a booking. The client may be told. Needs the medical test feature.',
	},
	'clients.list': {
		method: 'GET',
		path: '/admin/clients',
		query: ['page', 'on_page', 'filter[search]'],
		riskLevel: 'read',
		description:
			'List clients, or search by name, email or phone. The search is loose, so compare the email yourself before you use a client.',
	},
	'clients.create': {
		method: 'POST',
		path: '/admin/clients',
		body: 'json',
		riskLevel: 'write',
		description:
			"Add a client. Look with clients.list first, so that nobody is added twice. Some companies require a phone number: clients.listFields shows which fields are not optional. The account's automations may message the client.",
	},
	'clients.get': {
		method: 'GET',
		path: '/admin/clients/{id}',
		riskLevel: 'read',
		description: 'Get one client with their contacts and address.',
	},
	'clients.update': {
		method: 'PUT',
		path: '/admin/clients/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name, contacts or address of a client. Send the values that must stay too: the vendor does not say what happens to values that are left out.',
	},
	'clients.delete': {
		method: 'DELETE',
		path: '/admin/clients/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a client.',
	},
	'clients.block': {
		method: 'PUT',
		path: '/admin/clients/{id}/block',
		riskLevel: 'destructive',
		description: 'Block a client, so they can no longer book.',
	},
	'clients.unblock': {
		method: 'PUT',
		path: '/admin/clients/{id}/unblock',
		riskLevel: 'destructive',
		description: 'Let a blocked client book again.',
	},
	'clients.listMemberships': {
		method: 'GET',
		path: '/admin/clients/memberships',
		query: [
			'page',
			'on_page',
			'filter[client_id]',
			'filter[service_id]',
			'filter[service_start_date]',
			'filter[count]',
			'filter[active_only]',
			'filter[search]',
		],
		riskLevel: 'read',
		description:
			'List the memberships clients have, with how many bookings are left. Use the id as client_membership_id in bookings.create and in memberships.cancel.',
	},
	'clients.listFields': {
		method: 'GET',
		path: '/admin/clients/fields',
		riskLevel: 'read',
		description:
			'List the client fields of the company, built in and its own, and which are optional.',
	},
	'clients.getFields': {
		method: 'GET',
		path: '/admin/clients/field-values/{id}',
		riskLevel: 'read',
		description:
			"Get all fields of a client, the company's own fields included.",
	},
	'clients.setFields': {
		method: 'PUT',
		path: '/admin/clients/field-values/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			"Change fields of a client, the company's own fields included. Take the field ids from clients.listFields.",
	},
	'clients.createWithFields': {
		method: 'POST',
		path: '/admin/clients/field-values',
		body: 'json',
		riskLevel: 'write',
		description:
			"Add a client with the company's own fields filled in. Look with clients.list first, so that nobody is added twice. The account's automations may message the client.",
	},
	'services.list': {
		method: 'GET',
		path: '/admin/services',
		query: ['filter[search]', 'page', 'on_page'],
		riskLevel: 'read',
		description: 'List services with their duration, price and providers.',
	},
	'services.create': {
		method: 'POST',
		path: '/admin/services',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a service that is hidden from the booking page. Without providers, any provider can do it. Set its price and show it with services.update.',
	},
	'services.get': {
		method: 'GET',
		path: '/admin/services/{id}',
		riskLevel: 'read',
		description: 'Get one service.',
	},
	'services.update': {
		method: 'PUT',
		path: '/admin/services/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a service, its price, or whether clients see it. providers replaces the whole list: leave it out to keep the list, while an empty list means that any provider can do the service. For other values the vendor does not say what happens when they are left out, so read the service first and send what must stay.',
	},
	'services.delete': {
		method: 'DELETE',
		path: '/admin/services/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a service.',
	},
	'services.listProducts': {
		method: 'GET',
		path: '/admin/services/products',
		query: ['filter[service_id]', 'filter[type]'],
		riskLevel: 'read',
		description:
			'List the products and add-ons of a service with their usual quantity.',
	},
	'services.listCategories': {
		method: 'GET',
		path: '/admin/categories',
		query: ['page', 'on_page'],
		riskLevel: 'read',
		description:
			'List service categories. Needs the Service categories feature.',
	},
	'providers.list': {
		method: 'GET',
		path: '/admin/providers',
		query: ['filter[search]', 'filter[service_id]', 'page', 'on_page'],
		riskLevel: 'read',
		description:
			'List providers: the people or rooms that can be booked. Filter by service to see who offers it.',
	},
	'providers.create': {
		method: 'POST',
		path: '/admin/providers',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a provider who is hidden from the booking page. Show them with providers.update.',
	},
	'providers.get': {
		method: 'GET',
		path: '/admin/providers/{id}',
		riskLevel: 'read',
		description: 'Get one provider.',
	},
	'providers.update': {
		method: 'PUT',
		path: '/admin/providers/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a provider, or whether clients see them. services replaces the whole list: leave it out to keep the list, while an empty list clears it. For other values the vendor does not say what happens when they are left out, so read the provider first and send what must stay.',
	},
	'providers.delete': {
		method: 'DELETE',
		path: '/admin/providers/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a provider.',
	},
	'locations.list': {
		method: 'GET',
		path: '/admin/locations',
		query: ['page', 'on_page'],
		riskLevel: 'read',
		description:
			'List locations with their address and providers. Needs the Multiple locations feature.',
	},
	'locations.create': {
		method: 'POST',
		path: '/admin/locations',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a location that is hidden from the booking page. Show it with locations.update.',
	},
	'locations.get': {
		method: 'GET',
		path: '/admin/locations/{id}',
		riskLevel: 'read',
		description: 'Get one location.',
	},
	'locations.update': {
		method: 'PUT',
		path: '/admin/locations/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a location, or whether clients see it. providers replaces the whole list. Read it first and send every value that must stay: the vendor does not say what happens to values that are left out.',
	},
	'locations.delete': {
		method: 'DELETE',
		path: '/admin/locations/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a location.',
	},
	'bookings.listFields': {
		method: 'GET',
		path: '/admin/additional-fields',
		query: ['filter[service_id]', 'page', 'on_page'],
		riskLevel: 'read',
		description:
			'List the intake form questions. In bookings.create, give the name of a question as field, not its field_name, which is the label.',
	},
	'products.list': {
		method: 'GET',
		path: '/admin/products',
		query: [
			'filter[service_id]',
			'filter[search]',
			'filter[type]',
			'filter[visible_only]',
			'page',
			'on_page',
		],
		riskLevel: 'read',
		description:
			'List products for sale and service add-ons. Add-ons have the type attribute.',
	},
	'products.get': {
		method: 'GET',
		path: '/admin/products/{id}',
		riskLevel: 'read',
		description: 'Get one product or add-on.',
	},
	'bookings.listStatuses': {
		method: 'GET',
		path: '/admin/statuses',
		riskLevel: 'read',
		description:
			'List the booking statuses the company made. Use an id in bookings.setStatus.',
	},
	'notes.list': {
		method: 'GET',
		path: '/admin/calendar-notes',
		query: [
			'page',
			'on_page',
			'filter[providers]',
			'filter[services]',
			'filter[types]',
			'filter[search]',
			'filter[date_from]',
			'filter[date_to]',
		],
		riskLevel: 'read',
		description: 'List calendar notes.',
	},
	'notes.create': {
		method: 'POST',
		path: '/admin/calendar-notes',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a note to the calendar. It leaves the time open for bookings. To close the time use notes.blockTime.',
	},
	'notes.blockTime': {
		method: 'POST',
		path: '/admin/calendar-notes',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a note that also blocks the time, so clients cannot book it. mode says for whom: one provider, one service, or all, which closes the time for everyone.',
	},
	'notes.get': {
		method: 'GET',
		path: '/admin/calendar-notes/{id}',
		riskLevel: 'read',
		description: 'Get one calendar note.',
	},
	'notes.update': {
		method: 'PUT',
		path: '/admin/calendar-notes/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a calendar note, or whether it blocks the time. Read it first and send every value that must stay: the vendor does not say what happens to values that are left out.',
	},
	'notes.delete': {
		method: 'DELETE',
		path: '/admin/calendar-notes/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a calendar note. If it blocked time, that time can be booked again.',
	},
	'notes.listTypes': {
		method: 'GET',
		path: '/admin/calendar-notes/types',
		riskLevel: 'read',
		description: 'List the types a calendar note can have.',
	},
	'notes.getDefaultType': {
		method: 'GET',
		path: '/admin/calendar-notes/types/default',
		riskLevel: 'read',
		description: 'Get the type a calendar note has by default.',
	},
	'invoices.list': {
		method: 'GET',
		path: '/admin/invoices',
		query: [
			'page',
			'on_page',
			'filter[client_id]',
			'filter[datetime_from]',
			'filter[datetime_to]',
			'filter[status]',
			'filter[booking_code]',
		],
		riskLevel: 'read',
		description:
			'List orders and invoices. Some values come only with invoices.get.',
	},
	'invoices.get': {
		method: 'GET',
		path: '/admin/invoices/{id}',
		riskLevel: 'read',
		description:
			'Get one order or invoice with its lines, taxes, applied codes and packages.',
	},
	'invoices.getLink': {
		method: 'GET',
		path: '/admin/invoices/{id}/link',
		riskLevel: 'read',
		description: 'Get the address of the printable invoice.',
	},
	'invoices.acceptPayment': {
		method: 'PUT',
		path: '/admin/invoices/{id}/accept-payment',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Mark an order as paid, for money received outside SimplyBook.me. It confirms the bookings on it, and SimplyBook.me can send messages.',
	},
	'invoices.chargeSavedMethod': {
		method: 'PUT',
		path: '/admin/invoices/{id}/rebill',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Charge a payment method the client has saved. The order counts as paid once the payment system confirms: check with invoices.get.',
	},
	'invoices.getPaymentLink': {
		method: 'GET',
		path: '/admin/invoices/{id}/payment-link',
		empty: true,
		riskLevel: 'read',
		description:
			'Get a link with which the client can pay. To send it to the client, use invoices.sendPaymentLink.',
	},
	'invoices.sendPaymentLink': {
		method: 'PUT',
		path: '/admin/invoices/{id}/send-payment-link',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Send the client a payment link by email or text message.',
	},
	'invoices.applyPromoCode': {
		method: 'PUT',
		path: '/admin/invoices/{id}/apply-promo-code',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Use a coupon or gift card on an order that is new or pending. It lowers what the client pays.',
	},
	'invoices.removePromoCode': {
		method: 'DELETE',
		path: '/admin/invoices/{id}/promo-code/{instanceId}',
		riskLevel: 'destructive',
		description:
			'Take a coupon or gift card off an order that is new or pending.',
	},
	'invoices.addTip': {
		method: 'PUT',
		path: '/admin/invoices/{id}/tip',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a tip to an order that is new or pending, as a percentage or an amount. It raises what the client pays.',
	},
	'invoices.removeTip': {
		method: 'DELETE',
		path: '/admin/invoices/{id}/tip',
		riskLevel: 'destructive',
		description: 'Take the tip off an order that is new or pending.',
	},
	'invoices.chargeTerminal': {
		method: 'POST',
		path: '/admin/invoices/{id}/make-terminal-payment',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Start a payment on a card reader. The invoice becomes pending: check with invoices.get whether it was paid.',
	},
	'invoices.listTerminalReaders': {
		method: 'GET',
		path: '/admin/invoices/terminal/reader/list',
		riskLevel: 'read',
		description: 'List the card readers of all payment systems.',
	},
	'invoices.applyPackage': {
		method: 'POST',
		path: '/admin/invoices/{id}/package',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Use a package the client bought on an invoice. It takes credits from the package.',
	},
	'invoices.removePackage': {
		method: 'DELETE',
		path: '/admin/invoices/{id}/package/{instanceId}',
		riskLevel: 'destructive',
		description: 'Take a package off an invoice.',
	},
	'clients.listPaymentMethods': {
		method: 'GET',
		path: '/admin/payment-methods/{id}',
		riskLevel: 'read',
		description: 'List the saved payment methods of a client.',
	},
	'tickets.get': {
		method: 'GET',
		path: '/admin/tickets/{code}',
		riskLevel: 'read',
		description:
			'Get a ticket by its code, with its booking and whether it can be checked in now.',
	},
	'tickets.checkIn': {
		method: 'PUT',
		path: '/admin/tickets/{code}/check-in',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Check in a ticket, which marks it as used. If that is not possible, the answer says why in unavailable_check_in_reason.',
	},
	'promotions.list': {
		method: 'GET',
		path: '/admin/promotions',
		query: [
			'filter[service_id]',
			'filter[visible_only]',
			'filter[promotion_type]',
			'page',
			'on_page',
		],
		riskLevel: 'read',
		description: 'List the kinds of gift cards and coupons a company offers.',
	},
	'promotions.listGiftCards': {
		method: 'GET',
		path: '/admin/promotions/gift-cards',
		query: [
			'filter[purchased_by_client_id]',
			'filter[used_by_client_id]',
			'filter[service_id]',
			'filter[user_id]',
			'filter[duration]',
			'filter[duration_type]',
			'filter[price_from]',
			'filter[price_to]',
			'filter[status]',
			'filter[expired_date_from]',
			'filter[expired_date_to]',
			'filter[start_date_from]',
			'filter[start_date_to]',
			'filter[discount_from]',
			'filter[discount_to]',
			'filter[used_amount_from]',
			'filter[used_amount_to]',
			'filter[code]',
			'page',
			'on_page',
		],
		riskLevel: 'read',
		description:
			'List issued gift cards with their codes and what is left on them.',
	},
	'promotions.listCoupons': {
		method: 'GET',
		path: '/admin/promotions/coupons',
		query: [
			'filter[used_by_client_id]',
			'filter[service_id]',
			'filter[user_id]',
			'filter[duration]',
			'filter[duration_type]',
			'filter[status]',
			'filter[expired_date_from]',
			'filter[expired_date_to]',
			'filter[start_date_from]',
			'filter[start_date_to]',
			'filter[discount_from]',
			'filter[discount_to]',
			'filter[code]',
			'page',
			'on_page',
		],
		riskLevel: 'read',
		description: 'List issued coupons with their codes.',
	},
	'promotions.issueGiftCards': {
		method: 'POST',
		path: '/admin/promotions/issue-gift-card',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Issue gift cards that can be spent at once. Personalized cards need clients, and can be sent by email or text message. Other cards need count.',
	},
	'memberships.assign': {
		method: 'POST',
		path: '/admin/memberships/make-membership-instance',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Give clients a membership. It can also make an invoice, and renew by itself. Find a membership_id on a membership someone has, in clients.listMemberships. The answer is empty: read clients.listMemberships after it.',
	},
	'memberships.cancel': {
		method: 'DELETE',
		path: '/admin/memberships/cancel-client-membership/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel the membership of a client.',
	},
	'company.getPlan': {
		method: 'GET',
		path: '/admin/tariff/current',
		riskLevel: 'read',
		description: 'Get the SimplyBook.me plan of the company and when it ends.',
	},
	'company.getStatistics': {
		method: 'GET',
		path: '/admin/statistic',
		riskLevel: 'read',
		description:
			'Get booking counts for today, this week and in total, with the most booked provider and service.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/admin/webhooks',
		query: ['is_active'],
		riskLevel: 'read',
		description:
			'List webhooks with their address, event and whether they are active.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/admin/webhooks',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send one kind of event to an address. Each event keeps 5 active webhooks: a sixth switches off the oldest one.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/admin/webhooks/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a webhook.',
	},
	'company.listFeatures': {
		method: 'GET',
		path: '/admin/plugins',
		riskLevel: 'read',
		description:
			'List the custom features and whether each is switched on. Many operations need one.',
	},
} as const satisfies Record<string, Route>;
