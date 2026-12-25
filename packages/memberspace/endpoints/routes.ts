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
	/** The reply is the customer's own object. Any key in it, even error, is data. */
	record?: true;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'sites.list': {
		method: 'GET',
		path: '/sites',
		query: [],
		riskLevel: 'read',
		description:
			'Read the site this key belongs to, with its domain, currency and totals.',
	},
	'plans.list': {
		method: 'GET',
		path: '/plans',
		query: ['type', 'status'],
		riskLevel: 'read',
		description:
			'List the plans of the site that are not archived, with price, trial and number of active members. Pass nextCursor as cursor for more, until it is missing.',
		headers: { 'X-Cursor': 'cursor', 'X-Items-After': 'limit' },
		paged: true,
	},
	'plans.get': {
		method: 'GET',
		path: '/plans/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one plan.',
	},
	'members.list': {
		method: 'GET',
		path: '/members',
		query: [
			'memberIds',
			'firstName',
			'lastName',
			'email',
			'status',
			'customSignupFieldId',
			'customSignupFieldValue',
			'createdAfter',
			'createdBefore',
		],
		riskLevel: 'read',
		description:
			'List members, or find one by exact email or name. To match an answer in the signup form, send customSignupFieldId with customSignupFieldValue. Pass nextCursor as cursor for more, until it is missing.',
		headers: { 'X-Cursor': 'cursor', 'X-Items-After': 'limit' },
		lists: 'brackets',
		paged: true,
	},
	'memberMetadata.get': {
		method: 'GET',
		path: '/members/{memberId}/metadata',
		query: [],
		riskLevel: 'read',
		description:
			"Read the metadata that is stored on a member. The member's browser can read and change it too, so keep private notes out. The result is an empty object when there is none.",
		record: true,
	},
	'memberMetadata.update': {
		method: 'PATCH',
		path: '/members/{memberId}/metadata',
		query: [],
		riskLevel: 'write',
		description:
			"Change the metadata of a member. The member's browser can read and change it too, so keep private notes out. Keys you leave out stay, null removes a key, and a list replaces the old list. The whole object can be 25,000 bytes. It returns everything that is stored after the change.",
		record: true,
	},
	'memberships.list': {
		method: 'GET',
		path: '/memberships',
		query: [
			'planId',
			'memberId',
			'status',
			'createdAfter',
			'createdBefore',
			'renewsAfter',
			'renewsBefore',
			'expiresAfter',
			'expiresBefore',
		],
		riskLevel: 'read',
		description:
			'List who is on which plan, with the renewal, the expiration and the coupon. Filter by plan, member, status or date, such as active memberships that renew next month. Pass nextCursor as cursor for more, until it is missing.',
		headers: { 'X-Cursor': 'cursor', 'X-Items-After': 'limit' },
		paged: true,
	},
	'memberEvents.list': {
		method: 'GET',
		path: '/memberEvents',
		query: ['memberId', 'eventType', 'createdAfter', 'createdBefore'],
		riskLevel: 'read',
		description:
			'List what members did: logins, plan changes, charges, emails and more, with a rough location. Pass nextCursor as cursor for more, until it is missing.',
		headers: { 'X-Cursor': 'cursor', 'X-Items-After': 'limit' },
		lists: 'brackets',
		paged: true,
	},
	'customSignupFields.list': {
		method: 'GET',
		path: '/customSignupFields',
		query: [],
		riskLevel: 'read',
		description:
			'List the custom fields of the signup form with their options. Their IDs filter members.list.',
	},
	'coupons.list': {
		method: 'GET',
		path: '/coupons',
		query: ['code'],
		riskLevel: 'read',
		description:
			'List coupons with their discount, limits and how often they were used. One code can belong to two coupons, for one-time and for repeating payments. Pass nextCursor as cursor for more, until it is missing.',
		headers: { 'X-Cursor': 'cursor', 'X-Items-After': 'limit' },
		paged: true,
	},
	'coupons.listRedemptions': {
		method: 'GET',
		path: '/coupons/{couponId}/redemptions',
		query: [],
		riskLevel: 'read',
		description:
			'List who used a coupon and on which plan, newest first. Pass nextCursor as cursor for more, until it is missing.',
		headers: { 'X-Cursor': 'cursor', 'X-Items-After': 'limit' },
		paged: true,
	},
	'contentViews.list': {
		method: 'GET',
		path: '/contentLibrary/views',
		query: ['memberId', 'nodeId', 'viewedAfter', 'viewedBefore'],
		riskLevel: 'read',
		description:
			'List which member opened which item of the content library, and when. Pass nextCursor as cursor for more, until it is missing.',
		headers: { 'X-Cursor': 'cursor', 'X-Items-After': 'limit' },
		paged: true,
	},
} as const satisfies Record<string, Route>;
