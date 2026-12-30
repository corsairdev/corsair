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
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Paging comes in the headers. It is returned beside the items. */
	paged?: true;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'analytics.listViews': {
		method: 'GET',
		path: '/analytics/videos/views',
		query: ['page', 'per_page', 'user_id', 'content_id', 'from', 'to'],
		riskLevel: 'read',
		description:
			'List single views: who watched what, when, for how long and on which device. It covers the last six months unless you send from, and at most twelve. Pass nextPage as page for more, until it is missing. Uscreen allows 20 of these calls a minute.',
		paged: true,
	},
	'analytics.getWatchTime': {
		method: 'GET',
		path: '/analytics/videos/views/total_watch_time',
		query: ['user_id', 'content_id', 'from', 'to'],
		riskLevel: 'read',
		description:
			'Add up the seconds watched, for a customer, a video or the whole store.',
	},
	'analytics.summarize': {
		method: 'GET',
		path: '/analytics/videos/views/summary',
		query: ['page', 'per_page', 'from', 'to'],
		riskLevel: 'read',
		description:
			'Count views and seconds watched for each customer and video in a period. It covers the last six months unless you send from. Pass nextPage as page for more, until it is missing.',
		paged: true,
	},
	'customers.list': {
		method: 'GET',
		path: '/customers',
		query: ['page', 'from', 'to', 'date_field'],
		riskLevel: 'read',
		description:
			'List the customers of the store with their tags and whether they subscribe, 18 a page. Pass nextPage as page for more, until it is missing.',
		paged: true,
	},
	'customers.get': {
		method: 'GET',
		path: '/customers/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one customer by ID or email address.',
	},
	'customers.create': {
		method: 'POST',
		path: '/customers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a customer. Uscreen emails them an invitation unless skip_invite is true, and signs them up for news emails unless you send false for the two opted_in fields. Someone who is already a lead is updated.',
	},
	'customers.update': {
		method: 'PUT',
		path: '/customers/{id}',
		query: [],
		riskLevel: 'write',
		description:
			"Change a customer's name, custom fields or tags. Other tags stay. New tags are created, and the store's automations may email people with a tag.",
	},
	'customers.updateAccount': {
		method: 'PUT',
		path: '/customers/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change what a customer signs in with, their Stripe ID or which emails they get. tags replaces all their tags. unsubscribed_topic_ids only unsubscribes.',
	},
	'customers.createSignInLink': {
		method: 'POST',
		path: '/customers/{customer_id}/tokenized_url',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a link that signs its holder in as this customer. Give it to that customer only.',
	},
	'emailTopics.list': {
		method: 'GET',
		path: '/email_topics',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the email topics people can unsubscribe from, at most ten.',
		paged: true,
	},
	'accesses.list': {
		method: 'GET',
		path: '/customers/{customer_id}/accesses',
		query: ['page', 'from', 'to'],
		riskLevel: 'read',
		description:
			'List what a customer can watch: subscriptions, rentals, bought and free products. Pass nextPage as page for more, until it is missing.',
		paged: true,
	},
	'accesses.get': {
		method: 'GET',
		path: '/customers/{customer_id}/accesses/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one access of a customer.',
	},
	'accesses.grant': {
		method: 'POST',
		path: '/customers/{customer_id}/accesses',
		query: [],
		riskLevel: 'destructive',
		description:
			"Give a customer access to a product without a payment through Uscreen's checkout. The store's automations may email them unless skip_automations is true.",
	},
	'accesses.revoke': {
		method: 'DELETE',
		path: '/customers/{customer_id}/accesses/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Take an access away from a customer at once.',
		empty: true,
	},
	'subscriptions.get': {
		method: 'GET',
		path: '/customers/{customer_id}/subscription',
		query: [],
		riskLevel: 'read',
		description:
			'Read the active subscription of a customer. The result is null when they have none.',
	},
	'subscriptions.create': {
		method: 'POST',
		path: '/customers/{customer_id}/subscription',
		query: [],
		riskLevel: 'destructive',
		description:
			"Put a customer on a paid plan. Uscreen can charge them. Someone who never had a trial gets the free trial of the plan, unless you send with_manual_billing true or perform_action_at. The store's automations may email them unless skip_automations is true.",
	},
	'subscriptions.cancel': {
		method: 'DELETE',
		path: '/customers/{customer_id}/subscription',
		query: [],
		riskLevel: 'destructive',
		description:
			'Cancel the active subscription of a customer. It ends at once, not at the end of the billing period. Subscriptions bought through Apple, Google, Roku or Amazon cannot be canceled here. The result is null when they have none.',
	},
	'groups.list': {
		method: 'GET',
		path: '/groups',
		query: ['page', 'from', 'to', 'date_field'],
		riskLevel: 'read',
		description:
			'List the group subscriptions, with their seats. Groups are a paid add-on of Uscreen. Pass nextPage as page for more, until it is missing.',
		paged: true,
	},
	'groups.create': {
		method: 'POST',
		path: '/groups',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a group on a plan, billed to an email address. Without number_of_seats it has no limit.',
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/groups/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a group.',
		empty: true,
	},
	'groupMembers.list': {
		method: 'GET',
		path: '/groups/{group_id}/members',
		query: ['page', 'from', 'to', 'date_field'],
		riskLevel: 'read',
		description:
			'List the members of a group. Pass nextPage as page for more, until it is missing.',
		paged: true,
	},
	'groupMembers.add': {
		method: 'POST',
		path: '/groups/{group_id}/members',
		query: [],
		riskLevel: 'destructive',
		description:
			"Add someone to a group, which gives them its plan. A manager can manage the group. The store's automations may email them unless skip_automations is true.",
	},
	'groupMembers.remove': {
		method: 'DELETE',
		path: '/groups/{group_id}/members/{user_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Take someone out of a group, so they lose its plan.',
		empty: true,
	},
	'invoices.list': {
		method: 'GET',
		path: '/invoices',
		query: ['page', 'from', 'to', 'date_field'],
		riskLevel: 'read',
		description:
			'List invoices with amounts, discounts and taxes, 30 a page. Amounts are in the smallest unit of the currency, such as cents. Pass nextPage as page for more, until it is missing. total stops at 10,000.',
		paged: true,
	},
	'invoices.get': {
		method: 'GET',
		path: '/invoices/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one invoice.',
	},
	'offers.list': {
		method: 'GET',
		path: '/offers',
		query: ['page', 'from', 'to'],
		riskLevel: 'read',
		description:
			'List the published plans, bundles and other offers. subscriptions.create and accesses.grant take their IDs. Pass nextPage as page for more, until it is missing.',
		paged: true,
	},
	'offers.get': {
		method: 'GET',
		path: '/offers/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one offer.',
	},
	'contents.list': {
		method: 'GET',
		path: '/contents',
		query: ['page', 'include', 'from', 'to', 'content_type'],
		riskLevel: 'read',
		description:
			'List videos, collections and live events with their release stage and price. Pass nextPage as page for more, until it is missing.',
		paged: true,
	},
	'contents.get': {
		method: 'GET',
		path: '/contents/{id}',
		query: ['include'],
		riskLevel: 'read',
		description: 'Read one video, collection or live event.',
	},
	'contents.publish': {
		method: 'POST',
		path: '/contents/{content_id}/visibility/publish',
		query: ['event_launch_datetime'],
		riskLevel: 'destructive',
		description:
			'Publish a video, collection or live event, so that people see it now. For a live event, event_launch_datetime sets when it starts, and people can register.',
	},
	'contents.unpublish': {
		method: 'POST',
		path: '/contents/{content_id}/visibility/unpublish',
		query: [],
		riskLevel: 'destructive',
		description: 'Hide a video, collection or live event from everyone.',
	},
	'contents.schedule': {
		method: 'POST',
		path: '/contents/{content_id}/visibility/schedule',
		query: ['scheduled_datetime', 'schedule_published'],
		riskLevel: 'destructive',
		description:
			'Publish a video or collection by itself at a later time. When it is public now, it is hidden until then, and you have to send schedule_published as true. For live events use contents.publish.',
	},
	'playlistItems.list': {
		method: 'GET',
		path: '/contents/{content_id}/playlist_items',
		query: [],
		riskLevel: 'read',
		description: 'List the videos and files inside a collection.',
	},
	'playlistItems.get': {
		method: 'GET',
		path: '/contents/{content_id}/playlist_items/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one item of a collection.',
	},
	'videos.list': {
		method: 'GET',
		path: '/videos',
		query: ['page', 'include', 'from', 'to'],
		riskLevel: 'read',
		description:
			'List the videos of the store. Pass nextPage as page for more, until it is missing.',
		paged: true,
	},
	'videos.get': {
		method: 'GET',
		path: '/videos/{id}',
		query: ['include'],
		riskLevel: 'read',
		description: 'Read one video.',
	},
} as const satisfies Record<string, Route>;
