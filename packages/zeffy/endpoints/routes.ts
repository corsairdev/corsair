export const routes = {
	'payments.list': {
		method: 'GET',
		path: '/api/v1/payments',
		query: [
			'currency',
			'contact',
			'campaign',
			'type',
			'status',
			'created',
			'ending_before',
			'starting_after',
			'limit',
		],
		description:
			'List payments, newest first. Filter by donor, campaign, status, type, currency or date. Pass next_cursor as starting_after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'payments.get': {
		method: 'GET',
		path: '/api/v1/payments/{id}',
		query: [],
		description:
			'Get one payment with its line items, refunds, dispute, tax receipt link and recurring details.',
		riskLevel: 'read',
		empty: false,
	},
	'payments.create': {
		method: 'POST',
		path: '/api/v1/payments',
		query: [],
		description:
			"Record an offline payment (cash, cheque, in kind or other). It counts toward the campaign, finds or creates the donor by email, and can email the donor a tax receipt or a confirmation. The account's automations may message the donor. A donation form takes `amount`. A ticketed campaign takes `tickets` with rate IDs from campaigns.get. Auctions aren't supported.",
		riskLevel: 'destructive',
		empty: false,
	},
	'payments.remove': {
		method: 'DELETE',
		path: '/api/v1/payments/{id}',
		query: [],
		description:
			'Permanently delete a manual or imported payment and cancel its tax receipt. The contact stays, and Zeffy sends no email. Online payments are refused.',
		riskLevel: 'destructive',
		empty: false,
	},
	'contacts.list': {
		method: 'GET',
		path: '/api/v1/contacts',
		query: [
			'email',
			'updated',
			'created',
			'ending_before',
			'starting_after',
			'limit',
		],
		description:
			'List donors and other contacts with their giving totals. Filter by exact email, or by when they were created or updated. Pass next_cursor as starting_after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.get': {
		method: 'GET',
		path: '/api/v1/contacts/{id}',
		query: [],
		description: 'Get one contact with address and giving history.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.create': {
		method: 'POST',
		path: '/api/v1/contacts',
		query: [],
		description:
			"Create a contact. Give an email, or a first and last name. A contact that already has this email is refused, so use contacts.upsert to update it. The account's automations may message the contact.",
		riskLevel: 'write',
		empty: false,
	},
	'contacts.upsert': {
		method: 'PUT',
		path: '/api/v1/contacts',
		query: [],
		description:
			"Update the contact with this email, or create it. Only the fields you send change, and null clears a field. The email itself never changes here: use contacts.update for that. The account's automations may message the contact.",
		riskLevel: 'write',
		empty: false,
	},
	'contacts.update': {
		method: 'PATCH',
		path: '/api/v1/contacts/{id}',
		query: [],
		description:
			'Edit a contact. Only the fields you send change, and null clears a field. This is the only way to change an email.',
		riskLevel: 'write',
		empty: false,
	},
	'contacts.remove': {
		method: 'DELETE',
		path: '/api/v1/contacts/{id}',
		query: [],
		description:
			'Permanently delete a contact. Zeffy refuses one with an active membership or recurring donation.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'campaigns.list': {
		method: 'GET',
		path: '/api/v1/campaigns',
		query: [
			'creator_user_id',
			'created',
			'ending_before',
			'starting_after',
			'limit',
		],
		description:
			'List donation forms, events and other campaigns with their goal and amount raised. Pass next_cursor as starting_after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'campaigns.get': {
		method: 'GET',
		path: '/api/v1/campaigns/{id}',
		query: [],
		description:
			'Get one campaign with its rates, questions and occurrences. payments.create needs these IDs.',
		riskLevel: 'read',
		empty: false,
	},
	'users.list': {
		method: 'GET',
		path: '/api/v1/users',
		query: ['status', 'created', 'ending_before', 'starting_after', 'limit'],
		description:
			'List the team members who can sign in to the Zeffy dashboard. Set status to removed for former members.',
		riskLevel: 'read',
		empty: false,
	},
	'users.get': {
		method: 'GET',
		path: '/api/v1/users/{id}',
		query: [],
		description:
			"Get one team member, removed ones included, so a campaign's creator_user_id always resolves.",
		riskLevel: 'read',
		empty: false,
	},
} as const;
