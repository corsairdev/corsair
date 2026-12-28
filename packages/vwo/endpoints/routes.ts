import type { Route } from '../transport';

// https://developers.wingify.com/reference/introduction-1
export const routes = {
	'workspaces.list': {
		method: 'GET',
		path: '/accounts',
		query: ['includeCurrent', 'status'],
		riskLevel: 'read',
		description:
			'List the other workspaces of this VWO account. With includeCurrent the workspace of the token is in the list too.',
	},
	'workspaces.create': {
		method: 'POST',
		path: '/accounts',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a workspace to the VWO account.',
	},
	'workspaces.get': {
		method: 'GET',
		path: '/accounts/{account_id}',
		riskLevel: 'read',
		description: 'Get one workspace: name, time zone and company.',
	},
	'workspaces.update': {
		method: 'PATCH',
		path: '/accounts/{account_id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name, time zone or company details of a workspace.',
	},
	'workspaces.setEnabled': {
		method: 'PATCH',
		path: '/accounts/{account_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switch a workspace on or off. VWO asks to use this with caution: a workspace that is off is disabled for everyone in it. Name it by its ID.',
	},
	'workspaces.listActivity': {
		method: 'GET',
		path: '/accounts/{account_id}/feeds',
		query: ['limit', 'offset', 'startTime', 'endTime'],
		riskLevel: 'read',
		description:
			'See what happened in a workspace and who did it, newest first.',
	},
	'drafts.list': {
		method: 'GET',
		path: '/accounts/{account_id}/drafts',
		riskLevel: 'read',
		description: 'List the unfinished campaigns of a workspace.',
	},
	'drafts.get': {
		method: 'GET',
		path: '/accounts/{account_id}/drafts/{draft_id}',
		riskLevel: 'read',
		description:
			'Get one unfinished campaign with its pages, variations, goals and settings.',
	},
	'drafts.update': {
		method: 'PATCH',
		path: '/accounts/{account_id}/drafts/{draft_id}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Save an unfinished campaign. VWO shows the whole draft in the request and does not say what happens to parts left out, so read the draft with drafts.get, change it, and give all of it back. Values that show as [set] are hidden here and are refused: such a draft has to be changed in VWO.',
	},
	'drafts.delete': {
		method: 'DELETE',
		path: '/accounts/{account_id}/drafts/{draft_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an unfinished campaign.',
	},
	'campaigns.list': {
		method: 'GET',
		path: '/accounts/{account_id}/campaigns',
		query: [
			'limit',
			'offset',
			'type',
			'platform',
			'label',
			'showDetailedInfo',
			'projectId',
		],
		comma: ['label'],
		riskLevel: 'read',
		description:
			'List the campaigns of a workspace, 25 at a time: A/B tests, split tests, heatmaps, surveys, recordings and more. Results of a test are in campaigns.get.',
	},
	'campaigns.create': {
		method: 'POST',
		path: '/accounts/{account_id}/campaigns',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a campaign. It does not start: use campaigns.setStatus for that. A split test needs two or more variations with their own urls. VWO does not say how many visitors take part without percentTraffic; its examples show 100, so give it when only a part should.',
	},
	'campaigns.get': {
		method: 'GET',
		path: '/accounts/{account_id}/campaigns/{campaign_id}',
		riskLevel: 'read',
		description:
			'Get one campaign with its settings, goals and variations, and the results per variation and goal in variationGoalData.',
	},
	'campaigns.update': {
		method: 'PATCH',
		path: '/accounts/{account_id}/campaigns/{campaign_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a campaign: name, traffic, pages or thresholds. On a running campaign visitors see the change at once, and changed pages or traffic affect the results. A list of pages replaces the old one.',
	},
	'campaigns.setStatus': {
		method: 'PATCH',
		path: '/accounts/{account_id}/campaigns/status',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Start, pause, stop, trash or restore campaigns. RUNNING shows the test to real visitors at once. The reply names the status they have now: check that it is the one you asked for.',
	},
	'goals.list': {
		method: 'GET',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/goals',
		riskLevel: 'read',
		description: 'List the goals of a campaign.',
	},
	'goals.create': {
		method: 'POST',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/goals',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a goal to a campaign. A running campaign starts to count it.',
	},
	'goals.get': {
		method: 'GET',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/goals/{goal_id}',
		riskLevel: 'read',
		description: 'Get one goal of a campaign.',
	},
	'goals.update': {
		method: 'PATCH',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/goals/{goal_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a goal. VWO warns that a new type can affect the data that is collected.',
	},
	'goals.delete': {
		method: 'DELETE',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/goals/{goal_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a goal of a campaign.',
	},
	'variations.list': {
		method: 'GET',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/variations',
		riskLevel: 'read',
		description:
			'List the variations of a campaign with their share of the traffic.',
	},
	'variations.create': {
		method: 'POST',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/variations',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a variation to a campaign. VWO then shares the traffic equally among all variations. In a running campaign visitors can get it at once.',
	},
	'variations.get': {
		method: 'GET',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/variations/{variation_id}',
		riskLevel: 'read',
		description: 'Get one variation.',
	},
	'variations.update': {
		method: 'PATCH',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/variations/{variation_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a variation. changes replaces all earlier changes of this variation. percentSplit 0 switches it off. VWO does not say what a new percentSplit does to the share of the other variations, so read variations.list afterwards.',
	},
	'variations.delete': {
		method: 'DELETE',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/variations/{variation_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a variation. The later ones move up: after deleting 2 of 1, 2 and 3, the old 3 is now 2. Read variations.list again before the next change.',
	},
	'sections.list': {
		method: 'GET',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/sections',
		riskLevel: 'read',
		description: 'List the page sections of a multivariate campaign.',
	},
	'sections.create': {
		method: 'POST',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/sections',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a section to a multivariate campaign. This changes which combinations visitors get.',
	},
	'sections.get': {
		method: 'GET',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/sections/{section_id}',
		riskLevel: 'read',
		description:
			'Get one section of a multivariate campaign with its variations.',
	},
	'sections.rename': {
		method: 'PATCH',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/sections/{section_id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the name of a section.',
	},
	'sections.delete': {
		method: 'DELETE',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/sections/{section_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a section of a multivariate campaign with its variations.',
	},
	'labels.list': {
		method: 'GET',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/labels',
		riskLevel: 'read',
		description: 'List the labels on a campaign.',
	},
	'labels.add': {
		method: 'POST',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/labels',
		body: 'json',
		riskLevel: 'write',
		description:
			'Put labels on a campaign. Give id for a label the workspace has, or name to make a new one.',
	},
	'labels.remove': {
		method: 'DELETE',
		path: '/accounts/{account_id}/campaigns/{campaign_id}/labels/{label_id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Take a label off a campaign.',
	},
	'metricReports.list': {
		method: 'GET',
		path: '/accounts/{account_id}/insights-metrics',
		query: ['limit', 'offset', 'status'],
		riskLevel: 'read',
		description: 'List the metric reports of a workspace, 25 at a time.',
	},
	'metricReports.get': {
		method: 'GET',
		path: '/accounts/{account_id}/insights-metrics/{report_id}',
		riskLevel: 'read',
		description: 'Get one metric report with its data.',
	},
	'widgets.list': {
		method: 'GET',
		path: '/accounts/{account_id}/changesets',
		riskLevel: 'read',
		description: 'List the custom widgets of a workspace.',
	},
	'widgets.create': {
		method: 'POST',
		path: '/accounts/{account_id}/changesets',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Create a custom widget. With isGlobal, later changes to the widget reach every running campaign that uses it.',
	},
	'widgets.get': {
		method: 'GET',
		path: '/accounts/{account_id}/changesets/{widget_id}',
		riskLevel: 'read',
		description: 'Get one custom widget with its HTML, JavaScript and CSS.',
	},
	'widgets.update': {
		method: 'PATCH',
		path: '/accounts/{account_id}/changesets/{widget_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a custom widget. code replaces all code of the widget, so give HTML, JavaScript and CSS together. A global widget changes in every running campaign that uses it.',
	},
	'widgets.delete': {
		method: 'DELETE',
		path: '/accounts/{account_id}/changesets/{widget_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a custom widget. Every running campaign that uses a global widget is affected. See them with widgets.listCampaigns.',
	},
	'widgets.listCampaigns': {
		method: 'GET',
		path: '/accounts/{account_id}/changesets/{widget_id}/experiments',
		riskLevel: 'read',
		description: 'List the campaigns that use a widget.',
	},
	'widgets.createMany': {
		method: 'POST',
		path: '/accounts/{account_id}/changesets/bulk',
		body: 'json',
		riskLevel: 'write',
		description: 'Create up to 25 custom widgets at once.',
	},
	'flags.list': {
		method: 'GET',
		path: '/accounts/{account_id}/features',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description: 'List the feature flags of a workspace, 10 at a time.',
	},
	'flags.create': {
		method: 'POST',
		path: '/accounts/{account_id}/features',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Create a feature flag. Who gets it is set with flagRules.create and flags.setEnabled.',
	},
	'flags.get': {
		method: 'GET',
		path: '/accounts/{account_id}/features/{feature}',
		riskLevel: 'read',
		description:
			'Get one feature flag with its variables, variations and metrics.',
	},
	'flags.update': {
		method: 'PATCH',
		path: '/accounts/{account_id}/features/{feature}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Change a feature flag. Apps that use it get the new values. VWO does not say what happens to variables, variations and metrics you leave out of a list, so read the flag first and give the whole list, each entry with its id.',
	},
	'flags.delete': {
		method: 'DELETE',
		path: '/accounts/{account_id}/features/{feature}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a feature flag. Apps that still ask for it no longer get it.',
	},
	'flags.setEnabled': {
		method: 'PATCH',
		path: '/accounts/{account_id}/environments/{environment}/features/{feature}/toggle',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Switch a feature flag on or off in one environment. In production this changes the live app at once.',
	},
	'projects.list': {
		method: 'GET',
		path: '/accounts/{account_id}/projects',
		riskLevel: 'read',
		description:
			'List the Feature Experimentation projects with their environments. SDK keys show as [set].',
	},
	'flagRules.list': {
		method: 'GET',
		path: '/accounts/{account_id}/environments/{environment}/features/{feature}/rules',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description:
			'List the rules that decide who gets a feature flag in one environment, 10 at a time. For all of them, go on with offset until a page has fewer.',
	},
	'flagRules.create': {
		method: 'POST',
		path: '/accounts/{account_id}/environments/{environment}/features/{feature}/rules',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Add a rule that gives a feature flag to part of the users: a rollout, a personalization, an A/B test or a multivariate test. It can reach real users at once.',
	},
	'flagRules.get': {
		method: 'GET',
		path: '/accounts/{account_id}/environments/{environment}/features/{feature}/rules/{rule}',
		riskLevel: 'read',
		description: 'Get one rule of a feature flag.',
	},
	'flagRules.update': {
		method: 'PATCH',
		path: '/accounts/{account_id}/environments/{environment}/features/{feature}/rules/{rule}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Change how many users a rule reaches and with which variations. Real users get the change at once. VWO does not say what happens to variations you leave out, so read the rule with flagRules.get first and give all of them.',
	},
	'flagRules.delete': {
		method: 'DELETE',
		path: '/accounts/{account_id}/environments/{environment}/features/{feature}/rules/{rule}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a rule of a feature flag. Users it reached no longer get the feature through it.',
	},
	'flagRules.setEnabled': {
		method: 'PATCH',
		path: '/accounts/{account_id}/environments/{environment}/features/{feature}/rules/{rule}/toggle',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description: 'Switch one rule of a feature flag on or off.',
	},
	'websites.list': {
		method: 'GET',
		path: '/accounts/{account_id}/websites',
		riskLevel: 'read',
		description:
			'List the websites and apps of a workspace and whether the VWO code was found on them.',
	},
	'websites.get': {
		method: 'GET',
		path: '/accounts/{account_id}/websites/{website_id}',
		riskLevel: 'read',
		description: 'Get one website.',
	},
	'websites.getCode': {
		method: 'GET',
		path: '/accounts/{account_id}/websites/{website_id}/smartcode',
		riskLevel: 'read',
		description: 'Get the VWO code to put on one website.',
	},
	'websites.getCodeSettings': {
		method: 'GET',
		path: '/accounts/{account_id}/websites/{website_id}/smartcode/configuration',
		riskLevel: 'read',
		description:
			'Get the settings of the VWO code of one website: type, timeouts and page hiding.',
	},
	'websites.updateCodeSettings': {
		method: 'PATCH',
		path: '/accounts/{account_id}/websites/{website_id}/smartcode/configuration',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the settings of the VWO code of one website. This changes how fast and in which way the live site loads. Only the settings you give are sent.',
	},
	'workspaces.getCode': {
		method: 'GET',
		path: '/accounts/{account_id}/smartcode',
		riskLevel: 'read',
		description:
			'Get the VWO code of a workspace, for loading at once (sync) and beside the page (async).',
	},
	'pageInsights.get': {
		method: 'GET',
		path: '/accounts/{account_id}/dashboard/insights/stats/overview-api',
		query: ['from', 'to', 'pageUrl'],
		riskLevel: 'read',
		description:
			'See how visitors get on with one page: sessions, rage clicks, dead clicks, friction and experience score per day.',
	},
	'users.list': {
		method: 'GET',
		path: '/accounts/{account_id}/users',
		riskLevel: 'read',
		description: 'List the people in a workspace with email and permission.',
	},
	'users.get': {
		method: 'GET',
		path: '/accounts/{account_id}/users/{user_id}',
		riskLevel: 'read',
		description: 'Get one person in a workspace.',
	},
	'users.update': {
		method: 'PATCH',
		path: '/accounts/{account_id}/users/{user_id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name, phone, country, department or title of a person.',
	},
	'users.setPermission': {
		method: 'PATCH',
		path: '/accounts/{account_id}/users/{user_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change what a person may do in the workspace. Admin gives full access.',
	},
	'users.delete': {
		method: 'DELETE',
		path: '/accounts/{account_id}/users/{user_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a person from a workspace. They lose access at once.',
	},
	'thresholds.get': {
		method: 'GET',
		path: '/accounts/{account_id}/thresholds',
		riskLevel: 'read',
		description:
			'See when a workspace counts a variation as a winner or loser.',
	},
	'thresholds.update': {
		method: 'PATCH',
		path: '/accounts/{account_id}/thresholds',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change when a workspace counts a variation as a winner or loser. This changes which results are reported as winners.',
	},
	'integrations.list': {
		method: 'GET',
		path: '/accounts/{account_id}/integrations',
		riskLevel: 'read',
		description:
			'See which other tools a workspace is connected to. Keys, tokens and web addresses in the settings of a connection show as [set].',
	},
	'integrations.delete': {
		method: 'DELETE',
		path: '/accounts/{account_id}/connection/{connection_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove the connection to another tool. Data no longer goes there.',
	},
	'billing.get': {
		method: 'GET',
		path: '/accounts/billing-details',
		riskLevel: 'read',
		description:
			'Get the payment method and billing address of the VWO account.',
	},
	'billing.listCycles': {
		method: 'GET',
		path: '/accounts/billing-cycles',
		riskLevel: 'read',
		description:
			'List the billing periods with plan, visitors allowed and visitors used.',
	},
	'billing.getInvoice': {
		method: 'GET',
		path: '/accounts/invoice',
		query: ['billing-cycle'],
		reply: 'file',
		accept: 'application/pdf',
		riskLevel: 'read',
		description: 'Download the invoice of one billing period as a PDF.',
	},
	'partners.get': {
		method: 'GET',
		path: '/accounts/partners',
		riskLevel: 'read',
		description:
			'Get the partner details of the account: referred users, sales and commission.',
	},
	'attributeLists.create': {
		method: 'POST',
		path: '/accounts/{account_id}/attribute-list',
		query: ['name', 'description'],
		body: 'raw',
		whole: true,
		riskLevel: 'write',
		description:
			'Create a list of values to target visitors by. Campaigns match against new values once a day, at the hour the list was made.',
	},
	'attributeLists.replace': {
		method: 'POST',
		path: '/accounts/{account_id}/attribute-list/{list_id}',
		query: ['name', 'description'],
		body: 'raw',
		empty: true,
		whole: true,
		riskLevel: 'destructive',
		description:
			'Replace all values of a list. Values you leave out are gone, and running campaigns that target by the list follow within a day.',
	},
} as const satisfies Record<string, Route>;
