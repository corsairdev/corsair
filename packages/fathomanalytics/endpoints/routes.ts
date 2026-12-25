import type { Route } from '../transport';

// https://usefathom.com/api/v1
export const routes = {
	'account.get': {
		method: 'GET',
		path: '/account',
		riskLevel: 'read',
		description:
			'Get the name and email address of the account the token belongs to.',
	},
	'account.getToken': {
		method: 'GET',
		path: '/token',
		riskLevel: 'read',
		description:
			'Get the name, permissions and expiry date of the API token in use. The token itself is not in the reply.',
	},
	'sites.list': {
		method: 'GET',
		path: '/sites',
		query: ['limit', 'starting_after', 'ending_before'],
		riskLevel: 'read',
		description: 'List the sites of the account, oldest first.',
	},
	'sites.create': {
		method: 'POST',
		path: '/sites',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a site. Its dashboard is private to the account, see sites.setSharing. Without a timezone it gets the one of the account.',
	},
	'sites.get': {
		method: 'GET',
		path: '/sites/{site_id}',
		riskLevel: 'read',
		description: 'Get one site.',
	},
	'sites.update': {
		method: 'POST',
		path: '/sites/{site_id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name, the timezone or the domains of a site. What is not given stays. A new timezone moves the hours and days in its reports.',
	},
	'sites.setSharing': {
		method: 'POST',
		path: '/sites/{site_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set who can see the dashboard of a site: only the account (none), anyone with the password (private) or everyone (public).',
	},
	'sites.delete': {
		method: 'DELETE',
		path: '/sites/{site_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a site. Fathom cannot undo this, and the site id in your tracking code stops working. It needs a token with full access.',
	},
	'events.list': {
		method: 'GET',
		path: '/sites/{site_id}/events',
		query: ['starting_after', 'ending_before'],
		riskLevel: 'read',
		description:
			'List the events a site has tracked, by name, up to 1000 a page. currency is null when the event uses the default of the site.',
	},
	'events.resetCurrency': {
		method: 'DELETE',
		path: '/sites/{site_id}/events',
		query: ['name'],
		riskLevel: 'destructive',
		description:
			'Remove the currency set for an event, so it has the default of the site again. The data of the event stays.',
	},
	'events.setCurrency': {
		method: 'POST',
		path: '/sites/{site_id}/events/currency',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set the currency for the values of an event. It can be set before the event is tracked for the first time.',
	},
	'milestones.list': {
		method: 'GET',
		path: '/sites/{site_id}/milestones',
		query: ['limit', 'starting_after', 'ending_before'],
		riskLevel: 'read',
		description:
			'List the milestones of a site, the dates marked in its reports. The oldest comes first.',
	},
	'milestones.create': {
		method: 'POST',
		path: '/sites/{site_id}/milestones',
		body: 'json',
		riskLevel: 'write',
		description: 'Mark a date in the reports of a site.',
	},
	'milestones.get': {
		method: 'GET',
		path: '/sites/{site_id}/milestones/{milestone_id}',
		riskLevel: 'read',
		description: 'Get one milestone.',
	},
	'milestones.update': {
		method: 'POST',
		path: '/sites/{site_id}/milestones/{milestone_id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a milestone. Fathom needs both the name and the date, so give the one that stays as well.',
	},
	'milestones.delete': {
		method: 'DELETE',
		path: '/sites/{site_id}/milestones/{milestone_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a milestone. Fathom cannot undo this.',
	},
	'reports.traffic': {
		method: 'GET',
		path: '/aggregations',
		query: [
			'site_id',
			'aggregates',
			'field_grouping',
			'date_grouping',
			'sort_by',
			'date_from',
			'date_to',
			'limit',
			'filters',
		],
		comma: ['aggregates', 'field_grouping', 'filters'],
		riskLevel: 'read',
		description:
			'Report the visits of a site, in total or grouped by page, source, campaign, country, device or date. Numbers come as texts. visits and uniques are the same number, the unique visitors. Right for dates from March 2021. Each call counts as a pageview of your plan.',
	},
	'reports.events': {
		method: 'GET',
		path: '/aggregations',
		query: [
			'site_id',
			'entity_name',
			'aggregates',
			'field_grouping',
			'date_grouping',
			'sort_by',
			'date_from',
			'date_to',
			'limit',
			'filters',
		],
		comma: ['aggregates', 'field_grouping', 'filters'],
		riskLevel: 'read',
		description:
			'Report how often an event happened on a site, in total or grouped by page, source, campaign, country, device or date. Numbers come as texts, and value is in cents. Each call counts as a pageview of your plan.',
	},
	'reports.currentVisitors': {
		method: 'GET',
		path: '/current_visitors',
		query: ['site_id', 'detailed'],
		riskLevel: 'read',
		description:
			'Count the people on a site right now. detailed also gives the top 150 pages and the top 150 sources. Each call counts as a pageview of your plan. So do not ask again and again.',
	},
} as const satisfies Record<string, Route>;
