export const routes = {
	'members.list': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			'List members with contact details, spend and metadata. Filter by state for those with or without an active subscription. Pass pageInfo.endCursor as after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'members.get': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			'Get one member with their subscriptions. Returns null when no member has this ID.',
		riskLevel: 'read',
		empty: false,
	},
	'members.getByEmail': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			'Find a member by their exact email, with their subscriptions. Returns null when nobody has it.',
		riskLevel: 'read',
		empty: false,
	},
	'members.create': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			"Add a member with Memberful's welcome and password emails off and no free access. Use members.invite for those, or subscriptions.create to give them a plan. The account's automations may message the member.",
		riskLevel: 'write',
		empty: false,
	},
	'members.invite': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			"Add a member and email them a welcome or password link, set their password, or open everything to them for free. The account's automations may message the member.",
		riskLevel: 'destructive',
		empty: false,
	},
	'members.update': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			"Edit a member's name, phone, address, metadata or tracking values. Only the fields you send change.",
		riskLevel: 'write',
		empty: false,
	},
	'members.updateAccess': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			'Change how a member signs in (email, username, password) or whether everything is open to them for free.',
		riskLevel: 'destructive',
		empty: false,
	},
	'members.remove': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description: 'Delete a member for good.',
		riskLevel: 'destructive',
		empty: false,
	},
	'subscriptions.list': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			'List subscriptions with their member, plan, renewal and expiry. Pass pageInfo.endCursor as after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'subscriptions.get': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			'Get one subscription. expiresAt is null for lifetime plans. Returns null when none has this ID.',
		riskLevel: 'read',
		empty: false,
	},
	'subscriptions.listMembers': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			'List who shares a group subscription, and whether each is the owner, the payer or a member. Pass pageInfo.endCursor as after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'subscriptions.create': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			"Give a member a plan. It opens access at once, and chargeMember charges them the plan price. The account's automations may message the member.",
		riskLevel: 'destructive',
		empty: false,
	},
	'subscriptions.changeExpiration': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			"Move a subscription's expiry or next renewal. It can end access early or delay a payment. The account's automations may message the member.",
		riskLevel: 'destructive',
		empty: false,
	},
	'subscriptions.setAutoRenew': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			"Turn automatic renewal on or off. On means Memberful charges the member at the next renewal. Off lets the plan run out. The account's automations may message the member.",
		riskLevel: 'destructive',
		empty: false,
	},
	'subscriptions.addCoupon': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			'Put a coupon on a subscription. It replaces any coupon already there and restarts its redemption count.',
		riskLevel: 'destructive',
		empty: false,
	},
	'subscriptions.remove': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			"Delete a subscription for good and end its access. It doesn't refund anything. The account's automations may message the member.",
		riskLevel: 'destructive',
		empty: false,
	},
	'orders.list': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			'List orders with what was bought, the total, tax, coupon and status. Filter by when they were made. Pass pageInfo.endCursor as after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'orders.get': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description: 'Get one order by its UUID. Returns null when none has it.',
		riskLevel: 'read',
		empty: false,
	},
	'activities.list': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			'List what happened in the account: purchases, renewals, failed payments, refunds, free signups and cancellations. One type per call. Pass pageInfo.endCursor as after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'coupons.list': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			'List coupons with their discount, limits and the plans they cover. Pass pageInfo.endCursor as after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'coupons.create': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description: 'Create a discount code that works right away.',
		riskLevel: 'destructive',
		empty: false,
	},
	'coupons.createMany': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			"Create many codes that share an existing coupon's discount and limits. Copy discountId from the Edit coupon page in the dashboard: the API doesn't return it, and the id of a coupon is not it. Codes that failed come back in errors, and the rest work right away.",
		riskLevel: 'destructive',
		empty: false,
	},
	'coupons.remove': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description: 'Delete a coupon by its code.',
		riskLevel: 'destructive',
		empty: false,
	},
	'plans.list': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			'List prices, each with the pass (the dashboard plan) it belongs to.',
		riskLevel: 'read',
		empty: false,
	},
	'plans.get': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description: 'Get one price. Returns null when none has this ID.',
		riskLevel: 'read',
		empty: false,
	},
	'passes.list': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description:
			'List passes, which the dashboard calls plans. A pass decides what a member can open.',
		riskLevel: 'read',
		empty: false,
	},
	'passes.get': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description: 'Get one pass. Returns null when none has this ID.',
		riskLevel: 'read',
		empty: false,
	},
	'downloads.list': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description: 'List downloads that members can buy or get with a plan.',
		riskLevel: 'read',
		empty: false,
	},
	'downloads.get': {
		method: 'POST',
		path: '/api/graphql',
		query: [],
		description: 'Get one download. Returns null when none has this ID.',
		riskLevel: 'read',
		empty: false,
	},
} as const;
