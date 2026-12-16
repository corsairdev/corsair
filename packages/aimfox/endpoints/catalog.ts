// Generated with endpoints/operation-types.ts from Aimfox's OpenAPI spec:
// one entry per operation in aimfox-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { aimfoxSchemaEntry } from './openapi-schema';
import { createAimfoxOperation as op } from './operations';

export const aimfoxEndpointsNested = {
	accounts: {
		downloadFile: op('accounts.downloadFile'),
		get: op('accounts.get'),
		getLimits: op('accounts.getLimits'),
		list: op('accounts.list'),
		setLimits: op('accounts.setLimits'),
	},
	analytics: {
		listInteractions: op('analytics.listInteractions'),
		listRecentLeads: op('analytics.listRecentLeads'),
	},
	blacklist: {
		addCompanies: op('blacklist.addCompanies'),
		addProfile: op('blacklist.addProfile'),
		addProfiles: op('blacklist.addProfiles'),
		listCompanies: op('blacklist.listCompanies'),
		removeCompany: op('blacklist.removeCompany'),
		removeProfile: op('blacklist.removeProfile'),
		searchProfiles: op('blacklist.searchProfiles'),
	},
	campaigns: {
		addAccount: op('campaigns.addAccount'),
		addTargets: op('campaigns.addTargets'),
		create: op('campaigns.create'),
		delete: op('campaigns.delete'),
		deleteTargets: op('campaigns.deleteTargets'),
		exportTargets: op('campaigns.exportTargets'),
		get: op('campaigns.get'),
		getMetrics: op('campaigns.getMetrics'),
		getTargetVariables: op('campaigns.getTargetVariables'),
		list: op('campaigns.list'),
		listCancelledTargets: op('campaigns.listCancelledTargets'),
		listCustomVariables: op('campaigns.listCustomVariables'),
		removeAccount: op('campaigns.removeAccount'),
		removeTarget: op('campaigns.removeTarget'),
		searchTargets: op('campaigns.searchTargets'),
		setTargetVariables: op('campaigns.setTargetVariables'),
		update: op('campaigns.update'),
	},
	labels: {
		create: op('labels.create'),
		delete: op('labels.delete'),
		list: op('labels.list'),
		update: op('labels.update'),
	},
	leads: {
		addLabel: op('leads.addLabel'),
		count: op('leads.count'),
		createNote: op('leads.createNote'),
		deleteNote: op('leads.deleteNote'),
		get: op('leads.get'),
		getCustomVariables: op('leads.getCustomVariables'),
		listFacets: op('leads.listFacets'),
		listNotes: op('leads.listNotes'),
		removeLabel: op('leads.removeLabel'),
		search: op('leads.search'),
		updateNote: op('leads.updateNote'),
	},
	lists: {
		create: op('lists.create'),
		createSource: op('lists.createSource'),
		delete: op('lists.delete'),
		get: op('lists.get'),
		list: op('lists.list'),
		listCustomVariables: op('lists.listCustomVariables'),
		listSources: op('lists.listSources'),
		searchLeads: op('lists.searchLeads'),
		setTargetVariables: op('lists.setTargetVariables'),
		update: op('lists.update'),
	},
	messages: {
		delete: op('messages.delete'),
		edit: op('messages.edit'),
		getConversation: op('messages.getConversation'),
		getLeadConversation: op('messages.getLeadConversation'),
		listConversations: op('messages.listConversations'),
		markRead: op('messages.markRead'),
		react: op('messages.react'),
		send: op('messages.send'),
		sendAudio: op('messages.sendAudio'),
		startConversation: op('messages.startConversation'),
		startWithAudio: op('messages.startWithAudio'),
		uploadFile: op('messages.uploadFile'),
	},
	templates: {
		create: op('templates.create'),
		delete: op('templates.delete'),
		get: op('templates.get'),
		list: op('templates.list'),
		update: op('templates.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
} as const;

export const aimfoxEndpointSchemas = {
	'accounts.downloadFile': aimfoxSchemaEntry('accounts.downloadFile'),
	'accounts.get': aimfoxSchemaEntry('accounts.get'),
	'accounts.getLimits': aimfoxSchemaEntry('accounts.getLimits'),
	'accounts.list': aimfoxSchemaEntry('accounts.list'),
	'accounts.setLimits': aimfoxSchemaEntry('accounts.setLimits'),
	'analytics.listInteractions': aimfoxSchemaEntry('analytics.listInteractions'),
	'analytics.listRecentLeads': aimfoxSchemaEntry('analytics.listRecentLeads'),
	'blacklist.addCompanies': aimfoxSchemaEntry('blacklist.addCompanies'),
	'blacklist.addProfile': aimfoxSchemaEntry('blacklist.addProfile'),
	'blacklist.addProfiles': aimfoxSchemaEntry('blacklist.addProfiles'),
	'blacklist.listCompanies': aimfoxSchemaEntry('blacklist.listCompanies'),
	'blacklist.removeCompany': aimfoxSchemaEntry('blacklist.removeCompany'),
	'blacklist.removeProfile': aimfoxSchemaEntry('blacklist.removeProfile'),
	'blacklist.searchProfiles': aimfoxSchemaEntry('blacklist.searchProfiles'),
	'campaigns.addAccount': aimfoxSchemaEntry('campaigns.addAccount'),
	'campaigns.addTargets': aimfoxSchemaEntry('campaigns.addTargets'),
	'campaigns.create': aimfoxSchemaEntry('campaigns.create'),
	'campaigns.delete': aimfoxSchemaEntry('campaigns.delete'),
	'campaigns.deleteTargets': aimfoxSchemaEntry('campaigns.deleteTargets'),
	'campaigns.exportTargets': aimfoxSchemaEntry('campaigns.exportTargets'),
	'campaigns.get': aimfoxSchemaEntry('campaigns.get'),
	'campaigns.getMetrics': aimfoxSchemaEntry('campaigns.getMetrics'),
	'campaigns.getTargetVariables': aimfoxSchemaEntry(
		'campaigns.getTargetVariables',
	),
	'campaigns.list': aimfoxSchemaEntry('campaigns.list'),
	'campaigns.listCancelledTargets': aimfoxSchemaEntry(
		'campaigns.listCancelledTargets',
	),
	'campaigns.listCustomVariables': aimfoxSchemaEntry(
		'campaigns.listCustomVariables',
	),
	'campaigns.removeAccount': aimfoxSchemaEntry('campaigns.removeAccount'),
	'campaigns.removeTarget': aimfoxSchemaEntry('campaigns.removeTarget'),
	'campaigns.searchTargets': aimfoxSchemaEntry('campaigns.searchTargets'),
	'campaigns.setTargetVariables': aimfoxSchemaEntry(
		'campaigns.setTargetVariables',
	),
	'campaigns.update': aimfoxSchemaEntry('campaigns.update'),
	'labels.create': aimfoxSchemaEntry('labels.create'),
	'labels.delete': aimfoxSchemaEntry('labels.delete'),
	'labels.list': aimfoxSchemaEntry('labels.list'),
	'labels.update': aimfoxSchemaEntry('labels.update'),
	'leads.addLabel': aimfoxSchemaEntry('leads.addLabel'),
	'leads.count': aimfoxSchemaEntry('leads.count'),
	'leads.createNote': aimfoxSchemaEntry('leads.createNote'),
	'leads.deleteNote': aimfoxSchemaEntry('leads.deleteNote'),
	'leads.get': aimfoxSchemaEntry('leads.get'),
	'leads.getCustomVariables': aimfoxSchemaEntry('leads.getCustomVariables'),
	'leads.listFacets': aimfoxSchemaEntry('leads.listFacets'),
	'leads.listNotes': aimfoxSchemaEntry('leads.listNotes'),
	'leads.removeLabel': aimfoxSchemaEntry('leads.removeLabel'),
	'leads.search': aimfoxSchemaEntry('leads.search'),
	'leads.updateNote': aimfoxSchemaEntry('leads.updateNote'),
	'lists.create': aimfoxSchemaEntry('lists.create'),
	'lists.createSource': aimfoxSchemaEntry('lists.createSource'),
	'lists.delete': aimfoxSchemaEntry('lists.delete'),
	'lists.get': aimfoxSchemaEntry('lists.get'),
	'lists.list': aimfoxSchemaEntry('lists.list'),
	'lists.listCustomVariables': aimfoxSchemaEntry('lists.listCustomVariables'),
	'lists.listSources': aimfoxSchemaEntry('lists.listSources'),
	'lists.searchLeads': aimfoxSchemaEntry('lists.searchLeads'),
	'lists.setTargetVariables': aimfoxSchemaEntry('lists.setTargetVariables'),
	'lists.update': aimfoxSchemaEntry('lists.update'),
	'messages.delete': aimfoxSchemaEntry('messages.delete'),
	'messages.edit': aimfoxSchemaEntry('messages.edit'),
	'messages.getConversation': aimfoxSchemaEntry('messages.getConversation'),
	'messages.getLeadConversation': aimfoxSchemaEntry(
		'messages.getLeadConversation',
	),
	'messages.listConversations': aimfoxSchemaEntry('messages.listConversations'),
	'messages.markRead': aimfoxSchemaEntry('messages.markRead'),
	'messages.react': aimfoxSchemaEntry('messages.react'),
	'messages.send': aimfoxSchemaEntry('messages.send'),
	'messages.sendAudio': aimfoxSchemaEntry('messages.sendAudio'),
	'messages.startConversation': aimfoxSchemaEntry('messages.startConversation'),
	'messages.startWithAudio': aimfoxSchemaEntry('messages.startWithAudio'),
	'messages.uploadFile': aimfoxSchemaEntry('messages.uploadFile'),
	'templates.create': aimfoxSchemaEntry('templates.create'),
	'templates.delete': aimfoxSchemaEntry('templates.delete'),
	'templates.get': aimfoxSchemaEntry('templates.get'),
	'templates.list': aimfoxSchemaEntry('templates.list'),
	'templates.update': aimfoxSchemaEntry('templates.update'),
	'webhooks.create': aimfoxSchemaEntry('webhooks.create'),
	'webhooks.delete': aimfoxSchemaEntry('webhooks.delete'),
	'webhooks.list': aimfoxSchemaEntry('webhooks.list'),
	'webhooks.update': aimfoxSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof aimfoxEndpointsNested>;

export const aimfoxEndpointMeta = {
	'accounts.downloadFile': {
		riskLevel: 'read',
		description:
			'Fetch the LinkedIn attachment through the selected account. Pass the attachment URL as issued by LinkedIn.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			'This GET request retrieves the details of a specific account.',
	},
	'accounts.getLimits': {
		riskLevel: 'read',
		description:
			'This GET request retrieves the interaction limits for an account: its Connect and InMail limits (the workspace default unless set for this account) and its warm-up state. When warm-up is enabled, `warmup.connect` and `warmup.inmail` are the limits currently in effect while the account ramps up; otherwise `warmup` is `{ "enabled": false }`. See Set Account Limits for how warm-up works.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'This GET request retrieves all LinkedIn accounts in a specific workspace.',
	},
	'accounts.setLimits': {
		riskLevel: 'destructive',
		description:
			"This PATCH request updates the interaction limits for a specific account. Send only the fields you want to change; the response is the account's limits after the update (as in Get Account Limits). Warm-up ramps an account's limits up gradually. While `warmup.enabled` is `true`, the effective limits start at `warmup.connect` / `warmup.inmail` and rise towards the account limits by 100 every 4 weeks (`LOW`), 2 weeks (`MEDIUM`, the default) or week (`HIGH`). The ramp restarts from the starting values each time the warm-up settings are updated.",
	},
	'analytics.listInteractions': {
		riskLevel: 'read',
		description:
			'This POST request retrieves all interactions for a specific workspace. By default, interactions for all accounts are returned. Use the optional `account_ids` field in the request body to filter results by specific accounts. If the optional `campaign_id` query parameter is provided, interactions will be returned only for the provided campaign.',
	},
	'analytics.listRecentLeads': {
		riskLevel: 'read',
		description:
			"This POST request retrieves the workspace's most recent leads: campaign targets that recently became leads (for example by accepting a connection request), with the campaign and the lead's profile.",
	},
	'blacklist.addCompanies': {
		riskLevel: 'write',
		description: 'This POST request blacklists multiple LinkedIn companies.',
	},
	'blacklist.addProfile': {
		riskLevel: 'write',
		description:
			'This POST request adds a LinkedIn profile to your workspace blacklist using their URN, preventing any further interactions or campaign operations from targeting that profile.',
	},
	'blacklist.addProfiles': {
		riskLevel: 'write',
		description:
			'This POST request adds one or more LinkedIn profiles to your workspace blacklist using their LinkedIn URLs, preventing any further interactions or campaign operations from targeting those profiles.',
	},
	'blacklist.listCompanies': {
		riskLevel: 'read',
		description:
			'This GET request retrieves one page of the LinkedIn companies blacklisted in your workspace. `page` starts at `0`; `size` defaults to `20` (maximum `1000`). `total` is the number of blacklisted companies across all pages.',
	},
	'blacklist.removeCompany': {
		riskLevel: 'destructive',
		description:
			"This DELETE request removes a LinkedIn company from your workspace blacklist using their URN. The response says whether the company was on the blacklist when the request arrived: `was_blacklisted` is `false` when it wasn't, which often means a mistyped URN. The request succeeds either way, and nothing is removed in that case. `removed` repeats the URN you sent.",
	},
	'blacklist.removeProfile': {
		riskLevel: 'destructive',
		description:
			"This DELETE request removes a LinkedIn profile from your workspace blacklist using their URN. The response says whether the profile was on the blacklist when the request arrived: `was_blacklisted` is `false` when it wasn't, which often means a mistyped URN. The request succeeds either way, and nothing is removed in that case.",
	},
	'blacklist.searchProfiles': {
		riskLevel: 'read',
		description:
			'This POST request searches the LinkedIn profiles blacklisted in your workspace and returns one page of results. All body fields are optional filters; send an empty body (`{}`) to list every blacklisted profile. `page` starts at `0` and `size` defaults to `10`. `total` is the number of matching profiles across all pages, and `facets` holds the counts behind each filter for the current search.',
	},
	'campaigns.addAccount': {
		riskLevel: 'destructive',
		description:
			"This POST request adds one of your workspace's LinkedIn accounts to a campaign, so it starts sending for it alongside the campaign's other accounts. The campaign's accounts are its `account_ids` in Get Campaign. A drip campaign has exactly one account, so you can't add another (`400 CannotAddDrip`). Archived campaigns can't be changed (`400 CampaignArchived`).",
	},
	'campaigns.addTargets': {
		riskLevel: 'destructive',
		description:
			"This POST request adds one or more LinkedIn profiles as targets to an Aimfox campaign, each with its own custom variables. `type` (required) selects how each profile is identified: `profile_url`, `public_identifier` or `urn`. Every entry in `profiles` needs that field plus `custom_variables` (use `{}` when there are none). To add a single profile, send a `profiles` array with one entry. Newly added profiles are returned in `profiles`. Profiles that were already in the campaign's list are returned in `already_in_list`, as you sent them. Profiles that could not be parsed or added are returned in `failed`. The request still succeeds in every case. Targets are added to the campaign's list. They appear there as manually added leads (not tied to any source), count toward the list's lead total, and are enrolled into the campaign on its next sync, so they may not show as campaign targets immediately. Their custom variables are saved on the list. Blacklisted profiles are still added to the list, flagged as blacklisted, and are not contacted. A profile that is already in the list is not added again and keeps its place in the campaign, but the custom variables you send for it are saved: they are merged into the ones it already has, and a variable with the same name is overwritten. - Applicable campaign states: `ACTIVE`, `PAUSED`, `DONE`, `CREATED`.",
	},
	'campaigns.create': {
		riskLevel: 'destructive',
		description:
			"This POST request creates a new Aimfox campaign in the `INIT` state. A campaign's targets come from a list. Pass `list_id` to run the campaign on an existing list; leave it out and a new, empty list named `<campaign name> (list)` is created for the campaign. To add targets afterwards, use Add Targets to Campaign, or fill the campaign's list with Create List Source. Note that this request only creates the campaign itself — the schedule and the campaign's flow need to be configured separately through the Aimfox dashboard.",
	},
	'campaigns.delete': {
		riskLevel: 'destructive',
		description:
			"This DELETE request deletes a campaign from your workspace and cancels all of its targets. It can't be undone through the API; the campaign's list is kept. To stop a campaign but keep it, set its `state` to `ARCHIVED` with Update Campaign instead.",
	},
	'campaigns.deleteTargets': {
		riskLevel: 'destructive',
		description:
			'This POST request removes targets from an Aimfox campaign, either by an explicit list of URNs or by filter. Send either `urns` (at least one) or filters: ``` { "states": ["init"], "owner": "", "keyword": "" } ``` When filtering, at least one of `states`, `owner`, `cancel_transitions` or `keyword` is required — an empty filter is rejected so a request can\'t remove every target by accident.',
	},
	'campaigns.exportTargets': {
		riskLevel: 'destructive',
		description:
			'Export campaign targets as CSV. The plugin fetches the result file immediately and returns its contents.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description:
			'This GET request retrieves detailed information about a specific campaign, including its attributes, current status, and associated data. `created_at` is a Unix timestamp in milliseconds, and `autolabel_ids` and `autolabels` are empty lists when the campaign has no auto-labels.',
	},
	'campaigns.getMetrics': {
		riskLevel: 'read',
		description:
			'This POST request retrieves the interaction metrics for a specific campaign.',
	},
	'campaigns.getTargetVariables': {
		riskLevel: 'read',
		description:
			'This GET request retrieves all custom variables associated with a specific target within an Aimfox campaign.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			"This POST request retrieves all campaigns in your workspace, including each campaign's details and current status. `created_at` is a Unix timestamp in milliseconds. All query parameters are optional — if omitted, all campaigns are returned. - outreach_type — *Ignored.* This filter no longer filters: every campaign is returned whatever value you send.",
	},
	'campaigns.listCancelledTargets': {
		riskLevel: 'read',
		description:
			"This GET request lists the targets that were cancelled in a campaign and why, oldest first. Each target has the `transition` that cancelled it, for example `manual_cancel`, `removed` (the lead was removed from the campaign's list), `blacklisted` (the lead was blacklisted, at any step of the flow), `doesnt_match_filters`, `missing_variables`, `message_too_long`, `already_connected` or `blocked`. `timestamp` is in milliseconds. `metadata` adds detail for some transitions (the missing variables, or why the target didn't match the filters) and is `null` otherwise.",
	},
	'campaigns.listCustomVariables': {
		riskLevel: 'read',
		description:
			'This GET request retrieves all custom variables associated with a specific campaign.',
	},
	'campaigns.removeAccount': {
		riskLevel: 'destructive',
		description:
			"This DELETE request takes a LinkedIn account off a campaign, so it stops sending for it. The campaign's other accounts keep running. Every target the account was working on in this campaign is then cancelled in the background, wherever it was in the flow. Leads on the campaign's list that hadn't started yet are picked up by the remaining accounts as usual. The campaign's accounts are its `account_ids` in Get Campaign. The route doesn't stop you from removing the last one; a campaign with no accounts sends nothing until you add one with Add Account to Campaign. Archived campaigns can't be changed (`400 CampaignArchived`).",
	},
	'campaigns.removeTarget': {
		riskLevel: 'destructive',
		description:
			"This DELETE request removes a specific target from an Aimfox campaign using their Public Identifier. The Public Identifier can be extracted from the profile's LinkedIn URL: `https://www.linkedin.com/in/ognjen-bjeletic-bb1869208/` → `ognjen-bjeletic-bb1869208` To remove targets by URN, or several at once, use Delete Campaign Targets (`POST /campaigns/:campaign_id/targets:delete`).",
	},
	'campaigns.searchTargets': {
		riskLevel: 'read',
		description:
			"This POST request searches the targets of an Aimfox campaign and returns a page of matching targets together with facet counts. All body fields are optional; send an empty body (`{}`) to list every target. An empty array doesn't filter. `page` starts at `0` and `size` defaults to `20` (maximum `100`).",
	},
	'campaigns.setTargetVariables': {
		riskLevel: 'write',
		description:
			'This POST request adds custom variables to a specific target within an Aimfox campaign.',
	},
	'campaigns.update': {
		riskLevel: 'destructive',
		description:
			"This PATCH request updates a campaign's settings or changes its state. Send only the fields you want to change; the response is the updated campaign (as in Get Campaign). Its `created_at` is a Unix timestamp in milliseconds, and `autolabel_ids` and `autolabels` are empty lists when the campaign has no auto-labels.",
	},
	'labels.create': {
		riskLevel: 'write',
		description: 'This POST request adds a new label to your workspace.',
	},
	'labels.delete': {
		riskLevel: 'destructive',
		description:
			'This DELETE request removes a specific label from your workspace.',
	},
	'labels.list': {
		riskLevel: 'read',
		description:
			'This GET request retrieves all labels associated with your workspace.',
	},
	'labels.update': {
		riskLevel: 'write',
		description:
			'This PATCH request updates an existing label in your workspace.',
	},
	'leads.addLabel': {
		riskLevel: 'write',
		description: 'This POST request adds a label to a specific lead.',
	},
	'leads.count': {
		riskLevel: 'read',
		description:
			'This POST request retrieves the total count of leads matching the provided filters.',
	},
	'leads.createNote': {
		riskLevel: 'write',
		description:
			'This POST request adds a note to a specific lead. `lead_id` must be a lead of the workspace; any other ID returns `400` `NotLeadError`, the same as the label routes.',
	},
	'leads.deleteNote': {
		riskLevel: 'destructive',
		description:
			'This DELETE request removes a specific note from a lead. `lead_id` must be a lead of the workspace; any other ID returns `400` `NotLeadError`, the same as the label routes.',
	},
	'leads.get': {
		riskLevel: 'read',
		description:
			"This POST request retrieves all data associated with a specific lead. Why is reading a lead a POST? The optional `account_ids` filter is a list of the workspace's LinkedIn accounts, which can grow too long for a query string, so it travels in the request body — and a request with a body is a POST. Nothing is created or changed. Send an empty body (`{}`) to include all of the workspace's accounts.",
	},
	'leads.getCustomVariables': {
		riskLevel: 'read',
		description:
			'This GET request retrieves all custom variables associated with a specific lead.',
	},
	'leads.listFacets': {
		riskLevel: 'read',
		description:
			'This POST request returns the values of one filter — the `:name` facet — among the leads matching the search, with the number of leads for each value. Use it to build filter options; the body takes the same filters as Search Leads.',
	},
	'leads.listNotes': {
		riskLevel: 'read',
		description:
			'This GET request retrieves all notes associated with a specific lead. `lead_id` must be a lead of the workspace; any other ID returns `400` `NotLeadError`, the same as the label routes.',
	},
	'leads.removeLabel': {
		riskLevel: 'destructive',
		description:
			"This POST request removes a label from a specific lead. Why a POST to `/delete`? Like other v3 lead routes, it takes the optional `account_ids` filter in the request body (send `{}` to include all of the workspace's accounts). `POST /leads/:lead_id/labels/:label_id` already adds the label, so removal has its own `/delete` path rather than a `DELETE` with a body.",
	},
	'leads.search': {
		riskLevel: 'read',
		description:
			'This POST request searches through all leads in your workspace.',
	},
	'leads.updateNote': {
		riskLevel: 'write',
		description:
			'This PATCH request updates a specific note associated with a lead. `lead_id` must be a lead of the workspace; any other ID returns `400` `NotLeadError`, the same as the label routes.',
	},
	'lists.create': {
		riskLevel: 'write',
		description:
			'This POST request creates a new, empty list. Add leads to it by creating a source (Create List Source).',
	},
	'lists.createSource': {
		riskLevel: 'destructive',
		description:
			'This POST request adds a source to a list and immediately starts collecting the matching LinkedIn profiles into it. Track progress with Get List Sources.',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		description:
			'This DELETE request deletes a list and cancels any of its sources that are still collecting leads. A list can only be deleted when every campaign using it is archived or deleted; otherwise the request fails with `409 HasActiveCampaigns`, and `error.campaigns` lists the IDs of the campaigns to archive or delete first.',
	},
	'lists.get': {
		riskLevel: 'read',
		description:
			'This GET request retrieves a single list with its sources, the IDs of the campaigns using it, and the time the last lead was added (`last_updated_at`).',
	},
	'lists.list': {
		riskLevel: 'read',
		description:
			'This GET request retrieves all lists in the workspace, with their lead count and the time the last lead was added (`last_updated_at`). Sources are not included; use Get List for those.',
	},
	'lists.listCustomVariables': {
		riskLevel: 'read',
		description:
			'This GET request retrieves the custom variable keys used in a list and the values stored for each lead. `custom_variables` holds values set through Add Custom Variables to List or a CSV upload; `source_variables` holds values that came from a source, keyed by lead URN.',
	},
	'lists.listSources': {
		riskLevel: 'read',
		description:
			'This GET request retrieves the sources feeding a list, with their type, state, settings, collection progress (`progress`, 0–100) and the number of leads each one contributed (`total`).',
	},
	'lists.searchLeads': {
		riskLevel: 'read',
		description:
			'This POST request searches the leads in a list and returns a page of matching leads together with facet counts. All body fields are optional; send an empty body (`{}`) to list every lead. `page` starts at `0` and `size` defaults to `10`.',
	},
	'lists.setTargetVariables': {
		riskLevel: 'write',
		description:
			'This POST request creates or updates custom variables for leads in a list. They can then be used to personalize message templates in campaigns that use the list.',
	},
	'lists.update': {
		riskLevel: 'write',
		description: 'This PATCH request renames a list.',
	},
	'messages.delete': {
		riskLevel: 'destructive',
		description:
			'This DELETE request deletes a specific message from a conversation.',
	},
	'messages.edit': {
		riskLevel: 'destructive',
		description:
			'This PATCH request edits a specific message in a conversation.',
	},
	'messages.getConversation': {
		riskLevel: 'read',
		description:
			'This GET request retrieves the details of a specific conversation using the conversation URN.',
	},
	'messages.getLeadConversation': {
		riskLevel: 'read',
		description:
			'This GET request retrieves the conversation URN for a conversation with a specific lead.',
	},
	'messages.listConversations': {
		riskLevel: 'read',
		description:
			'This POST request retrieves all conversations associated with your workspace.',
	},
	'messages.markRead': {
		riskLevel: 'write',
		description:
			'This POST request marks a specific conversation as read, setting its status to `seen`.',
	},
	'messages.react': {
		riskLevel: 'destructive',
		description:
			'This POST request adds a reaction to a specific message in a conversation.',
	},
	'messages.send': {
		riskLevel: 'destructive',
		description:
			'This POST request sends a message to an existing conversation.',
	},
	'messages.sendAudio': {
		riskLevel: 'destructive',
		description:
			'This POST request sends a voice note to an existing conversation.',
	},
	'messages.startConversation': {
		riskLevel: 'destructive',
		description:
			'This POST request starts a conversation from the given account with one or more LinkedIn members and sends the first message. If a conversation with the specified recipient already exists, the message will be sent to that existing conversation instead. > ⚠️ Disclaimer: Adding multiple recipients does not send individual messages to each recipient. Instead, a group conversation is created with all recipients and the message is sent to the group.',
	},
	'messages.startWithAudio': {
		riskLevel: 'destructive',
		description:
			'This POST request starts a new conversation and sends a voice note as the initial message.',
	},
	'messages.uploadFile': {
		riskLevel: 'destructive',
		description:
			'This POST request uploads a file and returns a `file_identifier` that can be included in a subsequent message request via `file_identifiers[]`.',
	},
	'templates.create': {
		riskLevel: 'write',
		description: 'This POST request creates a new template in your workspace.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		description:
			'This DELETE request removes a specific template from your workspace.',
	},
	'templates.get': {
		riskLevel: 'read',
		description:
			'This GET request retrieves the details of a specific template in your workspace.',
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			'This GET request retrieves all templates associated with your workspace.',
	},
	'templates.update': {
		riskLevel: 'write',
		description:
			'This PATCH request updates a specific template in your workspace.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: 'This POST request creates a new webhook in your workspace.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			"This DELETE request removes a specific webhook from your workspace. Deleting a webhook that's already deleted returns `200` again, so a retry is safe.",
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			"This GET request retrieves all webhooks associated with your workspace, including each webhook's attributes and configuration details.",
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'This PATCH request updates an existing webhook in your workspace and returns the updated webhook. A deleted webhook returns `404`.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof aimfoxEndpointsNested>;
