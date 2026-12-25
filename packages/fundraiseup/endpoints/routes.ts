export const routes = {
	'campaigns.list': {
		method: 'GET',
		path: '/v1/campaigns',
		query: [
			'livemode',
			'created',
			'starting_after',
			'ending_before',
			'limit',
			'account',
			'designation',
			'types',
		],
		description:
			'List campaigns with their type and status. Returns regular campaigns unless types names others. Pass the last ID as starting_after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'campaigns.get': {
		method: 'GET',
		path: '/v1/campaigns/{id}',
		query: ['livemode'],
		description:
			'Get a Checkout Modal or Campaign Page campaign with its settings, content, frequencies and media. Other types answer 422.',
		riskLevel: 'read',
		empty: false,
	},
	'campaigns.create': {
		method: 'POST',
		path: '/v1/campaigns',
		query: [],
		description:
			'Create a campaign that donors can give to. Anything you leave out takes the dashboard defaults, and one invalid value means nothing is created.',
		riskLevel: 'destructive',
		empty: false,
	},
	'campaigns.update': {
		method: 'POST',
		path: '/v1/campaigns/{id}',
		query: [],
		description:
			'Change a campaign donors may be using now: settings, content, frequencies, formats or end date. Fields you leave out stay, null clears a field, and an empty list empties it.',
		riskLevel: 'destructive',
		empty: false,
	},
	'campaigns.updateDetails': {
		method: 'POST',
		path: '/v1/campaigns/{id}',
		query: [],
		description:
			'Rename a campaign or change its export code. Nothing else about the campaign changes.',
		riskLevel: 'write',
		empty: false,
	},
	'campaigns.enable': {
		method: 'POST',
		path: '/v1/campaigns/{id}/enable',
		query: ['livemode'],
		description:
			'Open a campaign to donations. An archived campaign also leaves the archive.',
		riskLevel: 'destructive',
		empty: false,
	},
	'campaigns.disable': {
		method: 'POST',
		path: '/v1/campaigns/{id}/disable',
		query: ['livemode'],
		description:
			'Stop a campaign from taking donations and remove its end date.',
		riskLevel: 'destructive',
		empty: false,
	},
	'campaigns.archive': {
		method: 'POST',
		path: '/v1/campaigns/{id}/archive',
		query: ['livemode'],
		description:
			"Archive a campaign. It stops taking donations, loses its end date and can't be updated until you unarchive it.",
		riskLevel: 'destructive',
		empty: false,
	},
	'campaigns.unarchive': {
		method: 'POST',
		path: '/v1/campaigns/{id}/unarchive',
		query: ['livemode'],
		description:
			'Return a campaign from the archive. It stays closed to donations until campaigns.enable.',
		riskLevel: 'write',
		empty: false,
	},
	'campaigns.assignDesignations': {
		method: 'POST',
		path: '/v1/campaigns/{id}/designations/assign',
		query: [],
		description:
			'Offer designations in a campaign for the frequencies you name. Donors see the change at checkout. The reply has a result for each item.',
		riskLevel: 'destructive',
		empty: false,
	},
	'campaigns.unassignDesignations': {
		method: 'POST',
		path: '/v1/campaigns/{id}/designations/unassign',
		query: [],
		description:
			'Stop offering designations in a campaign. Donors see the change at checkout. The reply has a result for each item.',
		riskLevel: 'destructive',
		empty: false,
	},
	'designationConfigurations.list': {
		method: 'GET',
		path: '/v1/designation_configurations',
		query: [
			'livemode',
			'starting_after',
			'ending_before',
			'limit',
			'campaign',
			'designation',
			'repeat',
		],
		description:
			'List which designations each campaign offers, and for one-time or recurring gifts. Pass the last ID as starting_after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'designationConfigurations.get': {
		method: 'GET',
		path: '/v1/designation_configurations/{id}',
		query: ['livemode'],
		description: 'Get one campaign and designation pairing.',
		riskLevel: 'read',
		empty: false,
	},
	'designations.list': {
		method: 'GET',
		path: '/v1/designations',
		query: [
			'livemode',
			'starting_after',
			'ending_before',
			'limit',
			'created',
			'campaign',
		],
		description:
			'List designations (the funds and programs a gift can go to), including those from a parent account. Pass the last ID as starting_after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'designations.get': {
		method: 'GET',
		path: '/v1/designations/{id}',
		query: ['livemode'],
		description: 'Get one designation.',
		riskLevel: 'read',
		empty: false,
	},
	'designations.create': {
		method: 'POST',
		path: '/v1/designations',
		query: [],
		description:
			'Create a designation with a name and an optional code. Donors see it only after a campaign offers it.',
		riskLevel: 'write',
		empty: false,
	},
	'designations.update': {
		method: 'POST',
		path: '/v1/designations/{id}',
		query: [],
		description:
			'Rename a designation or change its code. Null clears the code.',
		riskLevel: 'write',
		empty: false,
	},
	'designations.remove': {
		method: 'DELETE',
		path: '/v1/designations/{id}',
		query: [],
		description:
			'Delete a designation. Fundraise Up refuses the default one and any in use by donations, plans, campaigns or gift catalogs.',
		riskLevel: 'destructive',
		empty: false,
	},
	'designations.createMany': {
		method: 'POST',
		path: '/v1/designations/batch/create',
		query: [],
		description:
			'Create up to 100 designations. Each item gets its own result, so check for errors when status is partial.',
		riskLevel: 'write',
		empty: false,
	},
	'designations.updateMany': {
		method: 'POST',
		path: '/v1/designations/batch/update',
		query: [],
		description:
			'Rename or recode up to 100 designations. Each item gets its own result, so check for errors when status is partial.',
		riskLevel: 'write',
		empty: false,
	},
	'designations.removeMany': {
		method: 'POST',
		path: '/v1/designations/batch/delete',
		query: [],
		description:
			'Delete up to 100 designations. Each item gets its own result, and any in use are refused.',
		riskLevel: 'destructive',
		empty: false,
	},
	'designationGroups.list': {
		method: 'GET',
		path: '/v1/designation_groups',
		query: [
			'livemode',
			'starting_after',
			'ending_before',
			'limit',
			'created',
			'designation',
		],
		description:
			'List designation groups with the designations and groups inside them. Pass the last ID as starting_after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'designationGroups.get': {
		method: 'GET',
		path: '/v1/designation_groups/{id}',
		query: ['livemode'],
		description: 'Get one designation group with everything inside it.',
		riskLevel: 'read',
		empty: false,
	},
	'designationGroups.assignDesignations': {
		method: 'POST',
		path: '/v1/designation_groups/{id}/designations/assign',
		query: [],
		description:
			'Put designations into a group. Campaigns that offer the group show them to donors. The reply has a result for each item.',
		riskLevel: 'destructive',
		empty: false,
	},
	'designationGroups.unassignDesignations': {
		method: 'POST',
		path: '/v1/designation_groups/{id}/designations/unassign',
		query: [],
		description:
			'Take designations out of a group. Campaigns that offer the group stop showing them. The reply has a result for each item.',
		riskLevel: 'destructive',
		empty: false,
	},
	'donations.create': {
		method: 'POST',
		path: '/v1/donations',
		query: [],
		description:
			"Charge a donation, or start a recurring plan when you pass recurring_plan. The payment method is a Stripe PaymentMethod ID from the same Stripe account. Fundraise Up emails the supporter a receipt, following the campaign's email settings. skip_thank_you_email stops it only for the first installment of a recurring plan, and a one-time donation that sends it is refused. The account's automations may message the supporter.",
		riskLevel: 'destructive',
		empty: false,
	},
	'donations.list': {
		method: 'GET',
		path: '/v1/donations',
		query: ['livemode', 'starting_after', 'ending_before', 'limit', 'created'],
		description:
			'List donations with their supporter, campaign, designation, payment, fees and answers. Pass the last ID as starting_after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'donations.get': {
		method: 'GET',
		path: '/v1/donations/{id}',
		query: ['livemode'],
		description: 'Get one donation in full.',
		riskLevel: 'read',
		empty: false,
	},
	'donations.update': {
		method: 'POST',
		path: '/v1/donations/{id}',
		query: [],
		description:
			'Change a donation made through the API within the last 24 hours. Its receipt changes too, and on a recurring plan so do all future installments. No email is sent.',
		riskLevel: 'destructive',
		empty: false,
	},
	'donations.getFee': {
		method: 'GET',
		path: '/v1/donations/fee',
		query: ['livemode', 'currency', 'amount'],
		description:
			'Work out the processing fee for an amount before charging it. Needs the Donations write permission.',
		riskLevel: 'read',
		empty: false,
	},
	'events.list': {
		method: 'GET',
		path: '/v1/events',
		query: [
			'livemode',
			'created',
			'starting_after',
			'ending_before',
			'limit',
			'types',
		],
		description:
			'List what changed in the account: donations, plans, payment attempts, tributes and supporters. Pass up to 10 types. The IDs are in payments[]. Pass the last ID as starting_after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'fundraisers.create': {
		method: 'POST',
		path: '/v1/fundraisers',
		query: [],
		description:
			'Publish a supporter-led fundraising page for a campaign. Set status to paused to keep it from taking donations.',
		riskLevel: 'destructive',
		empty: false,
	},
	'fundraisers.list': {
		method: 'GET',
		path: '/v1/fundraisers',
		query: [
			'livemode',
			'created',
			'updated',
			'starting_after',
			'ending_before',
			'limit',
			'campaign_id',
			'parent_id',
			'version',
		],
		description:
			'List fundraising pages with their goal and amounts raised. Pass version 2 for team, member and offline totals. Pass the last ID as starting_after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'fundraisers.get': {
		method: 'GET',
		path: '/v1/fundraisers/{id}',
		query: ['livemode', 'version'],
		description:
			'Get one fundraising page. Pass version 2 for team, member and offline totals.',
		riskLevel: 'read',
		empty: false,
	},
	'fundraisers.update': {
		method: 'POST',
		path: '/v1/fundraisers/{id}',
		query: [],
		description:
			"Change a fundraising page people can see: its title, text, goal, image, campaign or status. A parent account can't edit a subaccount's page.",
		riskLevel: 'destructive',
		empty: false,
	},
	'recurringPlans.list': {
		method: 'GET',
		path: '/v1/recurring_plans',
		query: ['livemode', 'starting_after', 'ending_before', 'limit', 'created'],
		description:
			'List recurring plans with their amount, frequency, status and next installment. Pass the last ID as starting_after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'recurringPlans.get': {
		method: 'GET',
		path: '/v1/recurring_plans/{id}',
		query: ['livemode'],
		description: 'Get one recurring plan in full.',
		riskLevel: 'read',
		empty: false,
	},
	'subaccounts.list': {
		method: 'GET',
		path: '/v1/subaccounts',
		query: ['livemode', 'starting_after', 'ending_before', 'limit'],
		description:
			'List the subaccounts of this account. Closed ones are left out. Pass the last ID as starting_after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'subaccounts.get': {
		method: 'GET',
		path: '/v1/subaccounts/{id}',
		query: ['livemode'],
		description: 'Get one subaccount.',
		riskLevel: 'read',
		empty: false,
	},
	'subaccounts.create': {
		method: 'POST',
		path: '/v1/subaccounts',
		query: [],
		description:
			"Create a subaccount that takes donations with the parent's payment methods. Its country and currency come from the parent.",
		riskLevel: 'destructive',
		empty: false,
	},
	'subaccounts.update': {
		method: 'POST',
		path: '/v1/subaccounts/{id}',
		query: [],
		description:
			"Change a subaccount, including whether its donor emails follow the parent's sender, design and texts.",
		riskLevel: 'destructive',
		empty: false,
	},
	'subaccounts.updateDetails': {
		method: 'POST',
		path: '/v1/subaccounts/{id}',
		query: [],
		description:
			'Rename a subaccount or change its export code. Null clears the code.',
		riskLevel: 'write',
		empty: false,
	},
	'supporters.list': {
		method: 'GET',
		path: '/v1/supporters',
		query: ['livemode', 'created', 'starting_after', 'ending_before', 'limit'],
		description:
			'List supporters with their latest contact details. Pass the last ID as starting_after for the next page.',
		riskLevel: 'read',
		empty: false,
	},
	'supporters.get': {
		method: 'GET',
		path: '/v1/supporters/{id}',
		query: ['livemode'],
		description: 'Get one supporter with their latest contact details.',
		riskLevel: 'read',
		empty: false,
	},
	'donorLinks.createForSupporter': {
		method: 'POST',
		path: '/v1/donor_portal/access_links/supporters/{id}',
		query: [],
		description:
			"Create a link that opens a supporter's Donor Portal without a login. Anyone with the link gets in, so send it only to that supporter. Live data only.",
		riskLevel: 'destructive',
		empty: false,
	},
	'donorLinks.createForPlan': {
		method: 'POST',
		path: '/v1/donor_portal/access_links/recurring_plans/{id}',
		query: [],
		description:
			'Create a link that lets a supporter change one recurring plan without a login. Anyone with the link gets in, so send it only to that supporter. Live data only.',
		riskLevel: 'destructive',
		empty: false,
	},
	'donorLinks.createUpgrade': {
		method: 'POST',
		path: '/v1/upgrade_links/donations/{id}',
		query: [],
		description:
			'Create a permanent link where a supporter can turn a one-time donation into a recurring plan without a login. Send it only to that supporter.',
		riskLevel: 'destructive',
		empty: false,
	},
} as const;
