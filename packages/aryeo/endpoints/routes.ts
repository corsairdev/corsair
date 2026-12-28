export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** Query lists the vendor reads as one text with commas. */
	csv?: readonly string[];
	/** The body goes out as a form instead of JSON. */
	form?: true;
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Milliseconds to wait for the answer. One minute unless set. */
	timeout?: number;
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Credentials in the reply, left out by path. * stands for every item or key. */
	hide?: readonly string[];
	/** Webhook addresses in the reply. People put keys in them, so only the host shows. */
	maskUrls?: readonly string[];
	/** The reference gives no shape for the reply, or only a sentence. A record, a list, a
	 * blank body or a sentence that says it worked is a finished change. With tells, the
	 * sentence has to be there. */
	open?: true;
	/** Only the status of the answer is documented. Any answer is a finished change, unless
	 * it names an error. */
	anyAnswer?: true;
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** A finished change answers with at least one of these fields, such as data.id. */
	tells?: readonly string[];
	/** A finished change answers with all of these fields. */
	shows?: readonly string[];
	/** Fields of the request, and where the reply repeats them. Another value there means
	 * that something else was saved. */
	repeats?: Readonly<Record<string, string>>;
	/** What a finished change leaves in these fields of the reply. */
	becomes?: Readonly<Record<string, readonly (string | number | boolean)[]>>;
	/** What to do when the reply shows something else than was asked for. */
	advice?: string;
	/** The field that holds the record in some replies. */
	frame?: string;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** The reply is a file. It comes back as base64 with its type and size. */
	binary?: true;
};

export const routes = {
	'orders.list': {
		method: 'GET',
		path: '/orders',
		query: [
			'include',
			'search',
			'payment_status',
			'fulfillment_status',
			'appointment_start_at_gte',
			'appointment_start_at_lte',
			'creator_group_id',
			'tag_ids',
			'user_ids',
			'sort',
			'per_page',
			'page',
		],
		riskLevel: 'read',
		description:
			'List the orders, and search them by address, customer, payment or fulfillment.',
		csv: ['include'],
		rename: {
			search: 'filter[search]',
			payment_status: 'filter[payment_status]',
			fulfillment_status: 'filter[fulfillment_status]',
			appointment_start_at_gte: 'filter[appointment_start_at_gte]',
			appointment_start_at_lte: 'filter[appointment_start_at_lte]',
			creator_group_id: 'filter[creator_group_id]',
			tag_ids: 'filter[tag_ids]',
			user_ids: 'filter[user_ids]',
		},
		lists: 'brackets',
	},
	'orders.get': {
		method: 'GET',
		path: '/orders/{order_id}',
		query: ['include'],
		riskLevel: 'read',
		description:
			'Read one order. Use include for its items, customer, listing and appointments. Its payment, status and invoice links are left out, because anybody who has one can open it: orders.revealLinks reads them.',
		csv: ['include'],
	},
	'orders.revealLinks': {
		method: 'GET',
		path: '/orders/{order_id}',
		query: ['include'],
		riskLevel: 'destructive',
		description:
			'Read one order with its payment, status and invoice links. Anybody who has a link can open it without a sign-in, so give them only to the customer.',
		csv: ['include'],
		tells: ['data.id'],
	},
	'orders.create': {
		method: 'POST',
		path: '/orders',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create an order for a customer, who then owes its total. With notify true the customer and the team hear about it, which needs an address and a customer. Amounts of custom items are in cents.',
		tells: ['data.id'],
	},
	'orders.setNotes': {
		method: 'PUT',
		path: '/orders/{order_id}/notes',
		query: [],
		riskLevel: 'write',
		description:
			'Replace the internal notes of an order. Only the team sees them. null removes them.',
		tells: ['data.id'],
	},
	'orders.setBillingAddress': {
		method: 'PUT',
		path: '/orders/{order_id}/billing-address',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the billing address of an order. Send the whole address: Aryeo does not say what happens to the parts you leave out.',
		tells: ['data.id'],
	},
	'orders.recordPayment': {
		method: 'POST',
		path: '/orders/{order_id}/payments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record that an order was paid outside of Aryeo, such as in cash or by check. It takes no money, but the customer then owes less. Amounts are in cents.',
		repeats: { tip_amount: 'data.tip_amount' },
		advice:
			'The payment is recorded by now. Read the order with orders.get, and do not send it again.',
		tells: ['data.id'],
	},
	'orders.refundPayment': {
		method: 'POST',
		path: '/refunds/{payment_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Refund a payment of an order. Money can go back to the customer, and the API has no way to undo it. Aryeo names no unit for these two amounts, while its other amounts are in cents: read the payment with orders.get first. An error says so when Aryeo recorded another amount.',
		repeats: { amount: 'data.amount', tip_amount: 'data.tip_amount' },
		shows: [
			'data.id',
			'data.amount',
			'data.tip_amount',
			'data.total_amount',
			'data.completed_at',
		],
		advice:
			'The refund was made by now. Read the order with orders.get, and do not send it again.',
		tells: ['data.id'],
	},
	'orders.getPaymentInfo': {
		method: 'GET',
		path: '/orders/{order_id}/payment-info',
		query: [],
		riskLevel: 'read',
		description:
			'Read what is due on an order, in which currency, and which ways to pay the customer has.',
	},
	'orders.addDiscount': {
		method: 'POST',
		path: '/discounts',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a discount off an order, from a saved coupon or for this order only. The customer owes less.',
		repeats: {
			'coupon_data.percent_off': 'data.coupon.percent_off',
			'coupon_data.amount_off': 'data.coupon.amount_off',
		},
		advice: 'Read the order with orders.get, and do not send this again.',
		tells: ['data.id'],
	},
	'orders.removeDiscount': {
		method: 'DELETE',
		path: '/discounts/{discount_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Take a discount off an order again. The customer owes more.',
		empty: true,
	},
	'orders.redeemPromotionCode': {
		method: 'POST',
		path: '/promotion-codes/redeem/{discounted_type}/{discounted_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Use a promotion code on an order, a product in it or a fee. It counts as one use of the code.',
		open: true,
		tells: ['message'],
	},
	'orders.addTax': {
		method: 'POST',
		path: '/taxes',
		query: [],
		riskLevel: 'destructive',
		description: 'Add a tax to an order. The customer owes more.',
		repeats: { 'tax_rate_data.applied_rate': 'data.applied_rate' },
		advice: 'Read the order with orders.get, and do not send this again.',
		tells: ['data.id'],
	},
	'orders.removeTax': {
		method: 'DELETE',
		path: '/taxes/{tax_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Take a tax off an order. The customer owes less.',
		empty: true,
	},
	'orders.addTag': {
		method: 'POST',
		path: '/orders/{order_id}/tags',
		query: [],
		riskLevel: 'write',
		description:
			'Put a tag on an order. Take one from Aryeo by tag_id, or make a new one with tag.',
		tells: ['data.id'],
	},
	'orders.setTags': {
		method: 'PUT',
		path: '/orders/{order_id}/tags',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace all tags of an order. Tags that are not in the list come off, and an empty list takes all of them off.',
		tells: ['data.id'],
	},
	'orders.removeTag': {
		method: 'DELETE',
		path: '/orders/{order_id}/tags/{tag_id}',
		query: [],
		riskLevel: 'write',
		description: 'Take a tag off an order. The tag itself stays in Aryeo.',
		empty: true,
	},
	'orderItems.get': {
		method: 'GET',
		path: '/order-items/{order_item_id}',
		query: ['include'],
		riskLevel: 'read',
		description: 'Read one item of an order.',
		csv: ['include'],
	},
	'orderItems.create': {
		method: 'POST',
		path: '/order-items',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add an item to an order. The customer owes more. Take it from a product variant, or give title, subtitle, description and unit_price_amount for a custom one. Amounts are in cents.',
		repeats: {
			quantity: 'data.quantity',
			unit_price_amount: 'data.unit_price_amount',
		},
		advice: 'Read the order with orders.get, and do not send this again.',
		tells: ['data.id'],
	},
	'orderItems.update': {
		method: 'PUT',
		path: '/order-items/{order_item_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an item of an order. A new quantity or price changes what the customer owes. Amounts are in cents.',
		repeats: {
			quantity: 'data.quantity',
			unit_price_amount: 'data.unit_price_amount',
		},
		tells: ['data.id'],
	},
	'orderItems.delete': {
		method: 'DELETE',
		path: '/order-items/{order_item_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Take an item off an order. The customer owes less.',
		empty: true,
	},
	'orderItems.listPayDefaults': {
		method: 'GET',
		path: '/order-items/{order_item_id}/pay-run-item-defaults',
		query: [],
		riskLevel: 'read',
		description: 'List what the team members would be paid for an order item.',
	},
	'appointments.list': {
		method: 'GET',
		path: '/appointments',
		query: [
			'include',
			'tense',
			'statuses',
			'start_at_gte',
			'start_at_lte',
			'user_ids',
			'sort',
			'per_page',
			'page',
		],
		riskLevel: 'read',
		description:
			'List the appointments. Without statuses only scheduled ones come back.',
		csv: ['include'],
		rename: {
			tense: 'filter[tense]',
			statuses: 'filter[statuses]',
			start_at_gte: 'filter[start_at_gte]',
			start_at_lte: 'filter[start_at_lte]',
			user_ids: 'filter[user_ids]',
		},
		lists: 'brackets',
	},
	'appointments.get': {
		method: 'GET',
		path: '/appointments/{appointment_id}',
		query: ['include'],
		riskLevel: 'read',
		description: 'Read one appointment.',
		csv: ['include'],
	},
	'appointments.create': {
		method: 'POST',
		path: '/appointments/store',
		query: [],
		riskLevel: 'destructive',
		description:
			'Book an appointment for an order. Check scheduling.listTimeslots first. The team and the customer get a message when you say so.',
		tells: ['data.id'],
	},
	'appointments.schedule': {
		method: 'PUT',
		path: '/appointments/{appointment_id}/schedule',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give an appointment that has no time yet its time and its team.',
		tells: ['data.id'],
	},
	'appointments.reschedule': {
		method: 'PUT',
		path: '/appointments/{appointment_id}/reschedule',
		query: [],
		riskLevel: 'destructive',
		description: 'Move an appointment to another time.',
		tells: ['data.id'],
	},
	'appointments.update': {
		method: 'PUT',
		path: '/appointments/{appointment_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the team, items, time or length of an appointment. The lists replace the saved ones. appointments.reschedule is the usual way to move one.',
		tells: ['data.id'],
	},
	'appointments.setItems': {
		method: 'PUT',
		path: '/appointments/{appointment_id}/items',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the order items that are done at an appointment. Items that are not in the list come off. Aryeo does not say whether anybody gets a message: appointments.update can change the items too, and asks for it.',
		tells: ['data.id'],
	},
	'appointments.postpone': {
		method: 'PUT',
		path: '/appointments/{appointment_id}/postpone',
		query: [],
		riskLevel: 'destructive',
		description: 'Take the time off an appointment until a new one is found.',
		becomes: { 'data.status': ['POSTPONED', 'UNSCHEDULED'] },
		tells: ['data.id'],
	},
	'appointments.cancel': {
		method: 'PUT',
		path: '/appointments/{appointment_id}/cancel',
		query: [],
		riskLevel: 'destructive',
		description: 'Cancel an appointment.',
		becomes: { 'data.status': ['CANCELED'] },
		tells: ['data.id'],
	},
	'appointments.accept': {
		method: 'PUT',
		path: '/appointments/{appointment_id}/accept',
		query: [],
		riskLevel: 'destructive',
		description: 'Accept an appointment that was offered to a team member.',
		tells: ['data.id'],
	},
	'appointments.decline': {
		method: 'PUT',
		path: '/appointments/{appointment_id}/decline',
		query: [],
		riskLevel: 'destructive',
		description:
			'Decline an appointment that was offered to a team member. The reason has to be one of those the company set up.',
		tells: ['data.id'],
	},
	'appointments.deleteDraft': {
		method: 'DELETE',
		path: '/appointments/{appointment_id}/draft',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a draft appointment.',
		empty: true,
	},
	'appointments.checkAvailability': {
		method: 'GET',
		path: '/appointments/{appointment_id}/availability',
		query: ['assignee_id', 'duration'],
		riskLevel: 'read',
		description:
			'Check whether a team member is free at the time of an appointment.',
	},
	'appointments.get3dHomeLink': {
		method: 'GET',
		path: '/appointments/{appointment_id}/3dh-tour-link',
		query: [],
		riskLevel: 'read',
		description:
			'Read the link with which the photographer starts the Zillow 3D Home tour of an appointment.',
	},
	'scheduling.listDates': {
		method: 'GET',
		path: '/scheduling/available-dates',
		query: [
			'order_id',
			'order_item_ids',
			'user_ids',
			'appointment_id',
			'start_at',
			'end_at',
			'timeframe',
			'duration',
			'interval',
			'timezone',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List the days with free time, for an order or an existing appointment. Say which time zone the customer is in.',
		rename: {
			user_ids: 'filter[user_ids]',
			appointment_id: 'filter[appointment_id]',
			start_at: 'filter[start_at]',
			end_at: 'filter[end_at]',
			timeframe: 'filter[timeframe]',
		},
		lists: 'brackets',
	},
	'scheduling.listTimeslots': {
		method: 'GET',
		path: '/scheduling/available-timeslots',
		query: [
			'order_id',
			'order_item_ids',
			'user_ids',
			'appointment_id',
			'duration',
			'interval',
			'page',
			'per_page',
			'date',
			'timezone',
		],
		riskLevel: 'read',
		description:
			'List the free times of one day, for an order or an existing appointment. The times in the reply are in UTC. Say which time zone the customer is in.',
		rename: {
			user_ids: 'filter[user_ids]',
			appointment_id: 'filter[appointment_id]',
		},
		lists: 'brackets',
	},
	'scheduling.getAssignment': {
		method: 'GET',
		path: '/scheduling/assignment',
		query: [
			'order_id',
			'company_team_member_ids',
			'strategy_type',
			'appointment_date',
			'appointment_duration',
		],
		riskLevel: 'read',
		description:
			'Ask Aryeo which team member fits an appointment best, by distance, priority or turn.',
		lists: 'brackets',
	},
	'scheduling.listItemGroupings': {
		method: 'GET',
		path: '/scheduling/item-groupings',
		query: ['item_ids', 'appointment_id'],
		riskLevel: 'read',
		description: 'List how order items can be put together into appointments.',
		lists: 'brackets',
	},
	'scheduling.createBlock': {
		method: 'POST',
		path: '/blocks',
		query: [],
		riskLevel: 'write',
		description:
			'Block time in the calendar of team members, so that nobody books them.',
		tells: ['data.id'],
	},
	'scheduling.getBlock': {
		method: 'GET',
		path: '/blocks/{block_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one blocked time.',
	},
	'scheduling.deleteBlock': {
		method: 'DELETE',
		path: '/blocks/{block_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a blocked time. Customers can book it again.',
		empty: true,
	},
	'listings.list': {
		method: 'GET',
		path: '/listings',
		query: [
			'include',
			'search',
			'address',
			'list_agent',
			'status',
			'active',
			'price_gte',
			'price_lte',
			'square_feet_gte',
			'square_feet_lte',
			'bedrooms_gte',
			'bedrooms_lte',
			'bathrooms_gte',
			'bathrooms_lte',
			'delivery_status',
			'showcase',
			'sort',
			'per_page',
			'page',
		],
		riskLevel: 'read',
		description:
			'List the listings, and search them by address, agent, status, price or size.',
		csv: ['include'],
		rename: {
			search: 'filter[search]',
			address: 'filter[address]',
			list_agent: 'filter[list_agent]',
			status: 'filter[status]',
			active: 'filter[active]',
			price_gte: 'filter[price_gte]',
			price_lte: 'filter[price_lte]',
			square_feet_gte: 'filter[square_feet_gte]',
			square_feet_lte: 'filter[square_feet_lte]',
			bedrooms_gte: 'filter[bedrooms_gte]',
			bedrooms_lte: 'filter[bedrooms_lte]',
			bathrooms_gte: 'filter[bathrooms_gte]',
			bathrooms_lte: 'filter[bathrooms_lte]',
			delivery_status: 'filter[delivery_status]',
			showcase: 'filter[showcase]',
		},
	},
	'listings.get': {
		method: 'GET',
		path: '/listings/{listing_id}',
		query: ['include'],
		riskLevel: 'read',
		description:
			'Read one listing. Use include for its images, videos, floor plans, orders and agents.',
		csv: ['include'],
	},
	'listings.create': {
		method: 'POST',
		path: '/listings',
		query: [],
		riskLevel: 'write',
		description:
			'Create a listing for an address, to which photos and videos can be added in Aryeo.',
		tells: ['data.id'],
	},
	'listings.update': {
		method: 'PUT',
		path: '/listings/{listing_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the title, description, size, rooms, MLS number or type of a listing. The property website shows it. Aryeo does not say whether fields you leave out stay, so read the listing first and send all of these that it should keep. listings.updateStatus changes status and price.',
		tells: ['data.id'],
	},
	'listings.updateStatus': {
		method: 'PUT',
		path: '/listings/{listing_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the status, price, address, showcase or draft state of a listing. The property website shows it at once.',
		repeats: {
			status: 'data.status',
			price: 'data.price.list_price',
			is_showcase: 'data.is_showcase',
			address_id: 'data.address.id',
		},
		tells: ['data.id'],
	},
	'listings.searchDetails': {
		method: 'GET',
		path: '/listings/{listing_id}/details/search',
		query: [],
		riskLevel: 'read',
		description:
			'Look up public facts about the property of a listing, such as rooms and size.',
	},
	'listings.getStats': {
		method: 'GET',
		path: '/listings/{listing_id}/stats',
		query: [],
		riskLevel: 'read',
		description: 'Read how often a listing was viewed.',
	},
	'listings.getFloorPlan': {
		method: 'GET',
		path: '/listings/{listing_id}/cubi-casa',
		query: [],
		riskLevel: 'read',
		description: 'Read the CubiCasa floor plan data of a listing.',
	},
	'videos.get': {
		method: 'GET',
		path: '/videos/{video_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one video of a listing, with its links.',
	},
	'videos.rename': {
		method: 'PUT',
		path: '/videos/{video_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the title of a video. The property website can show it.',
		tells: ['data.id'],
	},
	'videos.delete': {
		method: 'DELETE',
		path: '/videos/{video_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a video from its listing. The API has no way to bring it back.',
		empty: true,
	},
	'addresses.create': {
		method: 'POST',
		path: '/addresses',
		query: [],
		riskLevel: 'write',
		description: 'Save an address for an order or a listing.',
		tells: ['data.id'],
	},
	'addresses.get': {
		method: 'GET',
		path: '/addresses/{address_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one address.',
	},
	'addresses.update': {
		method: 'PATCH',
		path: '/addresses/{address_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Correct an address. Every order, listing and appointment that uses it changes too: the property website shows the new address, and a booked photographer goes to it. Aryeo does not say that anybody is told. For another place, make a new address with addresses.create.',
		tells: ['data.id'],
	},
	'customers.list': {
		method: 'GET',
		path: '/customers',
		query: [
			'include',
			'exclude_ids',
			'email_domain',
			'search',
			'email',
			'phone',
			'customer_team_ids',
			'name',
			'sort',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List the customers: agents and teams who order. Search them by name, email or phone.',
		csv: ['include', 'exclude_ids', 'customer_team_ids'],
		rename: {
			exclude_ids: 'filter[exclude_ids]',
			email_domain: 'filter[email_domain]',
			search: 'filter[search]',
			email: 'filter[email]',
			phone: 'filter[phone]',
			customer_team_ids: 'filter[customer_team_ids]',
			name: 'filter[name]',
		},
	},
	'customers.create': {
		method: 'POST',
		path: '/customers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a customer who can sign in and order. With customer_team_id they join that team and see its orders. Aryeo has activation emails for customers and does not say whether this sends one.',
		tells: ['data.id'],
	},
	'customers.listUsers': {
		method: 'GET',
		path: '/customer-users',
		query: [
			'include',
			'exclude_customers_in_team',
			'exclude_customers_in_pricing_plan',
			'exclude_customers_with_individual_pricing_plan',
			'exclude_customers_with_team_pricing_plan',
			'customer_team_ids',
			'has_active_team_memberships',
			'search',
			'sort',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List the people behind the customers, with their teams and pricing plans.',
		csv: ['include', 'customer_team_ids'],
		rename: {
			exclude_customers_in_team: 'filter[exclude_customers_in_team]',
			exclude_customers_in_pricing_plan:
				'filter[exclude_customers_in_pricing_plan]',
			exclude_customers_with_individual_pricing_plan:
				'filter[exclude_customers_with_individual_pricing_plan]',
			exclude_customers_with_team_pricing_plan:
				'filter[exclude_customers_with_team_pricing_plan]',
			customer_team_ids: 'filter[customer_team_ids]',
			has_active_team_memberships: 'filter[has_active_team_memberships]',
			search: 'filter[search]',
		},
	},
	'customers.createUser': {
		method: 'POST',
		path: '/customer-users',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a person who can sign in as a customer, in an existing team or a new one. An admin of a team can manage it. Aryeo has activation emails for customers and does not say whether this sends one.',
		tells: ['id'],
	},
	'customers.addCredit': {
		method: 'POST',
		path: '/customer-users/{customer_user_id}/credit-transactions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give a customer credit for later orders, or take credit away with type debit. The amount is in cents.',
		repeats: { type: 'data.type', amount: 'data.amount' },
		advice: 'The credit is recorded by now. Do not send it again.',
		tells: ['data.user_id'],
	},
	'customerTeams.getMember': {
		method: 'GET',
		path: '/customer-team-members/{customer_team_member_id}',
		query: ['include'],
		riskLevel: 'read',
		description: 'Read one member of a customer team.',
		csv: ['include'],
	},
	'customerTeams.listMembers': {
		method: 'GET',
		path: '/customer-teams/{customer_team_id}/memberships',
		query: ['search', 'email_domains', 'sort', 'per_page', 'page'],
		riskLevel: 'read',
		description: 'List the members of a customer team.',
		rename: {
			search: 'filter[search]',
			email_domains: 'filter[email_domains]',
		},
		lists: 'brackets',
	},
	'customerTeams.addAffiliateMember': {
		method: 'POST',
		path: '/customer-teams/affiliate-memberships',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a person to the customer team with this affiliate ID. They can then see and place orders of the team.',
		becomes: { 'data.status': ['active', 'invited'] },
		tells: ['data.id'],
	},
	'customerTeams.addTag': {
		method: 'POST',
		path: '/customer-teams/{customer_team_id}/tags',
		query: [],
		riskLevel: 'write',
		description:
			'Put a tag on a customer team. Take one from Aryeo by tag_id, or make a new one with tag.',
		tells: ['data.id'],
	},
	'customerTeams.setTags': {
		method: 'PUT',
		path: '/customer-teams/{customer_team_id}/tags',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace all tags of a customer team. Tags that are not in the list come off, and an empty list takes all of them off.',
		open: true,
	},
	'customerTeams.removeTag': {
		method: 'DELETE',
		path: '/customer-teams/{customer_team_id}/tags/{tag_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Take a tag off a customer team. The tag itself stays in Aryeo.',
		empty: true,
	},
	'team.list': {
		method: 'GET',
		path: '/company-team-members',
		query: ['search', 'ids', 'include', 'per_page', 'page'],
		riskLevel: 'read',
		description:
			'List the people who work in the company, such as photographers and editors.',
		rename: { search: 'filter[search]', ids: 'filter[ids]' },
		csv: ['ids', 'include'],
	},
	'team.get': {
		method: 'GET',
		path: '/company-team-members/{company_team_member_id}',
		query: ['include'],
		riskLevel: 'read',
		description: 'Read one team member.',
		csv: ['include'],
	},
	'team.listEvents': {
		method: 'GET',
		path: '/company-team-members/{company_team_member_id}/events',
		query: ['start', 'end', 'type', 'include_unscheduled'],
		riskLevel: 'read',
		description:
			'List what is in the calendar of a team member: appointments, blocked times and outside events.',
	},
	'products.list': {
		method: 'GET',
		path: '/products',
		query: [
			'sort',
			'per_page',
			'page',
			'search',
			'include_inactive',
			'category_ids',
			'type',
			'always_display_addons',
			'main_product_ids',
		],
		riskLevel: 'read',
		description:
			'List the products and packages with their variants and prices. A variant ID is what an order takes.',
		rename: {
			search: 'filter[search]',
			include_inactive: 'filter[include_inactive]',
			category_ids: 'filter[category_ids]',
			type: 'filter[type]',
			always_display_addons: 'filter[always_display_addons]',
			main_product_ids: 'filter[main_product_ids]',
		},
		lists: 'brackets',
	},
	'products.listCategories': {
		method: 'GET',
		path: '/product-categories',
		query: ['sort', 'per_page', 'page', 'search'],
		riskLevel: 'read',
		description: 'List the product categories.',
		rename: { search: 'filter[search]' },
	},
	'products.addTag': {
		method: 'POST',
		path: '/products/{product_id}/tags',
		query: [],
		riskLevel: 'write',
		description:
			'Put a tag on a product. Take one from Aryeo by tag_id, or make a new one with tag.',
		tells: ['data.id'],
	},
	'products.setTags': {
		method: 'PUT',
		path: '/products/{product_id}/tags',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace all tags of a product. Tags that are not in the list come off, and an empty list takes all of them off.',
		tells: ['data.id'],
	},
	'products.removeTag': {
		method: 'DELETE',
		path: '/products/{product_id}/tags/{tag_id}',
		query: [],
		riskLevel: 'write',
		description: 'Take a tag off a product. The tag itself stays in Aryeo.',
		empty: true,
	},
	'coupons.list': {
		method: 'GET',
		path: '/coupons',
		query: ['search', 'include', 'sort', 'per_page', 'page'],
		riskLevel: 'read',
		description: 'List the coupons.',
		rename: { search: 'filter[search]' },
		csv: ['include'],
	},
	'orderForms.list': {
		method: 'GET',
		path: '/order-forms',
		query: ['per_page', 'page'],
		riskLevel: 'read',
		description: 'List the order forms that customers book with.',
	},
	'orderForms.createSession': {
		method: 'POST',
		path: '/order-form-sessions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Prepare a filled-in order form and get its link. The link opens without a sign-in and shows the data of the customer, so give it only to them. Nobody gets a message, and nothing is ordered until they send the form.',
		tells: ['data.id'],
	},
	'tags.create': {
		method: 'POST',
		path: '/tags',
		query: [],
		riskLevel: 'write',
		description: 'Create a tag.',
		tells: ['data.id'],
	},
	'tags.update': {
		method: 'PUT',
		path: '/tags/{tag_id}',
		query: [],
		riskLevel: 'write',
		description: 'Change the name or color of a tag, everywhere it is used.',
		empty: true,
	},
	'tasks.list': {
		method: 'GET',
		path: '/tasks',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the tasks of the team.',
	},
	'tasks.get': {
		method: 'GET',
		path: '/tasks/{task_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one task.',
	},
	'tasks.create': {
		method: 'POST',
		path: '/tasks',
		query: [],
		riskLevel: 'write',
		description: 'Create a task for a team member.',
		tells: ['data.id'],
	},
	'tasks.update': {
		method: 'PUT',
		path: '/tasks/{task_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a task. Aryeo does not say whether fields you leave out stay, so read it first and send all of them.',
		tells: ['data.id'],
	},
	'tasks.complete': {
		method: 'PUT',
		path: '/tasks/{task_id}/complete',
		query: [],
		riskLevel: 'write',
		description: 'Mark a task as done.',
		becomes: { 'data.is_completed': [true] },
		tells: ['data.id'],
	},
	'tasks.reopen': {
		method: 'PUT',
		path: '/tasks/{task_id}/reinstate',
		query: [],
		riskLevel: 'write',
		description: 'Open a task again that was done.',
		becomes: { 'data.is_completed': [false] },
		tells: ['data.id'],
	},
	'tasks.delete': {
		method: 'DELETE',
		path: '/tasks/{task_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a task.',
		empty: true,
	},
	'regions.list': {
		method: 'GET',
		path: '/regions',
		query: ['type', 'country_code', 'state_code', 'per_page', 'page'],
		riskLevel: 'read',
		description: 'List countries, states or counties with their codes.',
		rename: {
			type: 'filter[type]',
			country_code: 'filter[country_code]',
			state_code: 'filter[state_code]',
		},
	},
	'territories.list': {
		method: 'GET',
		path: '/territories',
		query: ['address_id', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the areas that the company serves, or those around one address.',
		rename: { address_id: 'filter[address_id]' },
	},
} as const satisfies Record<string, Route>;
