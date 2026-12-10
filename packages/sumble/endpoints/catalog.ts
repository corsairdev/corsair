// Generated with endpoints/operation-types.ts from Sumble's OpenAPI spec:
// one entry per operation in sumble-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { sumbleSchemaEntry } from './openapi-schema';
import { createSumbleOperation as op } from './operations';

export const sumbleEndpointsNested = {
	contactLists: {
		addPeople: op('contactLists.addPeople'),
		create: op('contactLists.create'),
		get: op('contactLists.get'),
		list: op('contactLists.list'),
	},
	conversations: {
		downloadFile: op('conversations.downloadFile'),
		get: op('conversations.get'),
		list: op('conversations.list'),
	},
	documentation: {
		search: op('documentation.search'),
	},
	events: {
		get: op('events.get'),
		search: op('events.search'),
	},
	jobs: {
		lookupTitles: op('jobs.lookupTitles'),
		query: op('jobs.query'),
	},
	locations: {
		find: op('locations.find'),
	},
	organizationLists: {
		addOrganizations: op('organizationLists.addOrganizations'),
		create: op('organizationLists.create'),
		get: op('organizationLists.get'),
		list: op('organizationLists.list'),
		rename: op('organizationLists.rename'),
		setDeleted: op('organizationLists.setDeleted'),
		setSignals: op('organizationLists.setSignals'),
	},
	organizations: {
		getIntelligenceBrief: op('organizations.getIntelligenceBrief'),
		getTechStack: op('organizations.getTechStack'),
		listSignals: op('organizations.listSignals'),
		query: op('organizations.query'),
	},
	people: {
		enrich: op('people.enrich'),
	},
	projects: {
		lookup: op('projects.lookup'),
	},
	signals: {
		getConfigHealth: op('signals.getConfigHealth'),
		listConfigs: op('signals.listConfigs'),
		search: op('signals.search'),
		searchPriority: op('signals.searchPriority'),
		setFeedback: op('signals.setFeedback'),
		setRelevance: op('signals.setRelevance'),
	},
	support: {
		reportDataQuality: op('support.reportDataQuality'),
		submitRequest: op('support.submitRequest'),
	},
	teams: {
		query: op('teams.query'),
	},
	technologies: {
		find: op('technologies.find'),
		lookup: op('technologies.lookup'),
		lookupCategories: op('technologies.lookupCategories'),
	},
} as const;

export const sumbleEndpointSchemas = {
	'contactLists.addPeople': sumbleSchemaEntry('contactLists.addPeople'),
	'contactLists.create': sumbleSchemaEntry('contactLists.create'),
	'contactLists.get': sumbleSchemaEntry('contactLists.get'),
	'contactLists.list': sumbleSchemaEntry('contactLists.list'),
	'conversations.downloadFile': sumbleSchemaEntry('conversations.downloadFile'),
	'conversations.get': sumbleSchemaEntry('conversations.get'),
	'conversations.list': sumbleSchemaEntry('conversations.list'),
	'documentation.search': sumbleSchemaEntry('documentation.search'),
	'events.get': sumbleSchemaEntry('events.get'),
	'events.search': sumbleSchemaEntry('events.search'),
	'jobs.lookupTitles': sumbleSchemaEntry('jobs.lookupTitles'),
	'jobs.query': sumbleSchemaEntry('jobs.query'),
	'locations.find': sumbleSchemaEntry('locations.find'),
	'organizationLists.addOrganizations': sumbleSchemaEntry(
		'organizationLists.addOrganizations',
	),
	'organizationLists.create': sumbleSchemaEntry('organizationLists.create'),
	'organizationLists.get': sumbleSchemaEntry('organizationLists.get'),
	'organizationLists.list': sumbleSchemaEntry('organizationLists.list'),
	'organizationLists.rename': sumbleSchemaEntry('organizationLists.rename'),
	'organizationLists.setDeleted': sumbleSchemaEntry(
		'organizationLists.setDeleted',
	),
	'organizationLists.setSignals': sumbleSchemaEntry(
		'organizationLists.setSignals',
	),
	'organizations.getIntelligenceBrief': sumbleSchemaEntry(
		'organizations.getIntelligenceBrief',
	),
	'organizations.getTechStack': sumbleSchemaEntry('organizations.getTechStack'),
	'organizations.listSignals': sumbleSchemaEntry('organizations.listSignals'),
	'organizations.query': sumbleSchemaEntry('organizations.query'),
	'people.enrich': sumbleSchemaEntry('people.enrich'),
	'projects.lookup': sumbleSchemaEntry('projects.lookup'),
	'signals.getConfigHealth': sumbleSchemaEntry('signals.getConfigHealth'),
	'signals.listConfigs': sumbleSchemaEntry('signals.listConfigs'),
	'signals.search': sumbleSchemaEntry('signals.search'),
	'signals.searchPriority': sumbleSchemaEntry('signals.searchPriority'),
	'signals.setFeedback': sumbleSchemaEntry('signals.setFeedback'),
	'signals.setRelevance': sumbleSchemaEntry('signals.setRelevance'),
	'support.reportDataQuality': sumbleSchemaEntry('support.reportDataQuality'),
	'support.submitRequest': sumbleSchemaEntry('support.submitRequest'),
	'teams.query': sumbleSchemaEntry('teams.query'),
	'technologies.find': sumbleSchemaEntry('technologies.find'),
	'technologies.lookup': sumbleSchemaEntry('technologies.lookup'),
	'technologies.lookupCategories': sumbleSchemaEntry(
		'technologies.lookupCategories',
	),
} satisfies RequiredPluginEndpointSchemas<typeof sumbleEndpointsNested>;

export const sumbleEndpointMeta = {
	'contactLists.addPeople': {
		riskLevel: 'write',
		description:
			'Add up to 100 people per call. Existing contacts are skipped. Free and Pro lists return 403 contact_list_full when the addition would exceed 10,000 contacts.',
	},
	'contactLists.create': {
		riskLevel: 'write',
		description: 'Create a contact list.',
	},
	'contactLists.get': {
		riskLevel: 'read',
		description:
			'Get the entire contact list at 1 credit per contact. Free and Pro lists hold up to 10,000 contacts and Enterprise lists have no published maximum. Read people_count from contactLists.list before requesting a large list.',
	},
	'contactLists.list': {
		riskLevel: 'read',
		description:
			'List contact lists. Costs 1 credit for each contact list returned.',
	},
	'conversations.downloadFile': {
		riskLevel: 'destructive',
		description:
			'Download a generated file up to 16 MiB from a conversation you own. Use the file ID and message offset from conversations.get. When Sumble requires a signed-in browser, open the conversation’s sumble_url and use its file controls.',
	},
	'conversations.get': {
		riskLevel: 'read',
		description:
			"Read the durable transcript, file IDs, and its credit usage. Files can be retrieved with conversations.downloadFile or from the Sumble web app. Free. Returns messages from `message_offset` on, up to about 60,000 characters of message text. Pass `next_message_offset` back to read the rest. Only the owner can read a conversation here, including when it is shared in the web app. Missing conversations and other users' conversations return the same 404. Historical messages may have no credit accounting.",
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			'Return 30 conversations per page, most recently updated first. Free.',
	},
	'documentation.search': {
		riskLevel: 'read',
		description:
			'Search the documentation corpus and return whole-page matches. Free.',
	},
	'events.get': {
		riskLevel: 'read',
		description:
			'Read one event, its matching sponsors and a page of attendees. Use events.search to find event IDs. The plugin defaults to 50 people and allows up to 50 per page at 1 credit each. Set limit to 0 to return event and sponsors for free. total_people counts attendees across pages.',
	},
	'events.search': {
		riskLevel: 'read',
		description:
			"Conferences and other industry events, with the people Sumble matched as their speakers, and the companies their sites list as sponsors. Filter by the event (`period`, `locations`, `sizes`, `keywords`), by its sponsors, and by its people (person IDs, employer, organization list, job function, job level, CRM status); an event matches when any of its people do. `organization_ids` and `account_list_ids` match an event those organizations speak at or sponsor; `speaker_organization_ids` and `sponsor_organization_ids` match one side only. Each event carries up to 2 matching people, best fit to your ICP first, and up to 2 matching sponsors; `matching_people_count` and `matching_sponsor_count` count every match, and `people_count` and `sponsor_count` everyone at the event. Use events.get to read the rest. Your ICP ranks events and people but doesn't filter them; without one, `has_icp` is false. The plugin defaults to 20 events and caps pages at 50. Each event returned costs 1 credit.",
	},
	'jobs.lookupTitles': {
		riskLevel: 'read',
		description:
			'Look up the function and level for job titles. One credit per 100 matched titles. The plugin caps each call at 100 titles to bound the lookup.',
	},
	'jobs.query': {
		riskLevel: 'read',
		description:
			'Search by filters or match jobs by ID or URL. At most 50 jobs per call. Each match costs 1 credit plus 1 per paid attribute and up to 10 credits for related people returned. The conservative maximum is 1,050 credits.',
	},
	'locations.find': {
		riskLevel: 'read',
		description:
			"Find codes for hq_location and country filters. Search names with query, list a location's children with parent, or omit both fields to list top-level regions and countries. Passing both fields or a blank value returns a 422 error. Name searches return up to 100 results. City listings return up to 500. A request with results costs 1 credit. A request with no matches costs no credits.",
	},
	'organizationLists.addOrganizations': {
		riskLevel: 'destructive',
		description:
			'Add up to 100 organization IDs and slugs combined per call. Added accounts can start charged deliveries when an Enterprise webhook includes the list.',
	},
	'organizationLists.create': {
		riskLevel: 'destructive',
		description:
			'Create an organization list included in signals by default. Accounts added to it can start charged deliveries on an enabled Enterprise webhook.',
	},
	'organizationLists.get': {
		riskLevel: 'read',
		description:
			'Get the full organization list at 1 credit per organization. Check organizations_count in organizationLists.list before requesting a large list. This endpoint has no paging.',
	},
	'organizationLists.list': {
		riskLevel: 'read',
		description:
			'List organization lists. Costs 1 credit for each organization list returned.',
	},
	'organizationLists.rename': {
		riskLevel: 'write',
		description:
			"Rename one of your organization lists. Only the list's name changes: its id, url, and organizations are untouched. Names are not unique, so renaming never conflicts with another list. Group lists (read-only territories synced from your CRM) cannot be renamed.",
	},
	'organizationLists.setDeleted': {
		riskLevel: 'destructive',
		description:
			'Soft-delete or restore an organization list. Soft-deletion is reversible: pass ``deleted=false`` to restore a list. Deleting or restoring a list does not delete or restore individual organizations in the list. Pass ``include_deleted=true`` to the list/detail endpoints to see deleted lists.',
	},
	'organizationLists.setSignals': {
		riskLevel: 'destructive',
		description:
			"Include or exclude an organization list's accounts from your signals feed. Pass ``include_in_signals=false`` to exclude this list's accounts from your signals, or ``true`` to include them again. Lists are included by default. This mirrors the per-list signals toggle in the dashboard. Enabling inclusion can result in recurring charged webhook deliveries.",
	},
	'organizations.getIntelligenceBrief': {
		riskLevel: 'destructive',
		description:
			'Retrieve the intelligence brief for an organization. Calling may start generation. A completed brief costs 50 credits. A 202 response is free and includes retryAfterSeconds when the Retry-After header is present.',
	},
	'organizations.getTechStack': {
		riskLevel: 'read',
		description:
			'Get organization tech stack. Costs 1 credit per confirmed technology returned. Empty results are free.',
	},
	'organizations.listSignals': {
		riskLevel: 'read',
		description:
			'Get organization signals. Costs 1 credit per signal returned. Empty results are free.',
	},
	'organizations.query': {
		riskLevel: 'read',
		description:
			'Search by filters or match organizations by ID, URL or name. At most 50 organizations per request. Each match costs 1 credit plus 1 per paid attribute and up to 50 requested entity metrics. The conservative maximum is 6,250 credits per call. Unmatched entries are free.',
	},
	'people.enrich': {
		riskLevel: 'destructive',
		description:
			'Match people by ID, profile, or email, or start a filtered search. Starts a job or polls one with request_id alone. At most 25 people per job. Email and phone reveals and filter.search require Pro or Enterprise. The job is gated because it can reveal contact details. A match costs 1 credit plus 1 per paid attribute, up to 20 for an email identifier and up to 90 for first contact reveals. The conservative maximum is 3,150 credits per job, charged once on the first successful poll. Failed jobs and unmatched inputs are free.',
	},
	'projects.lookup': {
		riskLevel: 'read',
		description:
			'Look up projects by name. One credit per 100 matched projects. The plugin caps each call at 100 inputs to bound the lookup.',
	},
	'signals.getConfigHealth': {
		riskLevel: 'read',
		description:
			"Return delivery and engagement metrics for every signal config visible to your account. Metrics cover your own deliveries, except when you are a customer admin whose readable configs are the customer's shared configs, in which case they are aggregated across that customer. Read-only and free.",
	},
	'signals.listConfigs': {
		riskLevel: 'read',
		description:
			"List the signal configs that decide which signals you receive -- their names, types, priorities, lookback windows, and filters, plus how many signals each has produced in the last 7 days and a link to its settings page. Read-only, and scoped exactly as the web app's signal settings page is: your own configs, your Sumble Enterprise account's shared configs, or your email domain's shared configs, whichever apply to you. Normal listings exclude deleted configs; an explicit ID lookup can return an authorized deleted config without a settings link. Free -- does not consume credits.",
	},
	'signals.search': {
		riskLevel: 'read',
		description:
			"Signals are sales-relevant events such as champion job changes, recent hires and promotions, technology and product mentions, projects and initiatives, and technology and job-function trends. Job-post signals (technology and product mentions, projects, and first mentions) also include `suggested_contacts`: the top few people to consider reaching out to at the account, plus a link to view all of them. Each signal also carries `account_status`: the CRM relationship between the signal's organization and the calling account ('customer', 'prospect', or 'not_in_crm'). Only populated when the calling account has a linked CRM seat (Salesforce or HubSpot). Results are paginated with `limit` (plugin default and maximum 50) and `offset` (default 0, maximum 10,000). Costs 1 credit per returned signal, up to 50 per call. Empty results are free.",
	},
	'signals.searchPriority': {
		riskLevel: 'read',
		description:
			"Priority signals are AI-generated digest items summarizing the most important signals in a user's account feed. They optionally can be searched by signal, organization, person, or job post IDs attached to their source signals. Returns the most recent priority signals based on the specified filters, or omit filters to simply return the latest. Results are paginated with `limit` (default 20, plugin maximum 50) and `offset` (default 0, maximum 10,000). Costs 1 credit per returned signal, up to 50 per call. Empty results are free.",
	},
	'signals.setFeedback': {
		riskLevel: 'write',
		description:
			"Record why a priority signal (identified by its `id` from Search Priority Signals) was or wasn't relevant, in your own words. Replaces any earlier feedback; pass `feedback: null` to clear it. Sumble uses this feedback when it writes your future priority signals. Free -- does not consume credits.",
	},
	'signals.setRelevance': {
		riskLevel: 'write',
		description:
			'Mark a priority signal (identified by its `id` from Search Priority Signals) as relevant or not relevant, or clear previously-set feedback by passing `is_relevant: null`. Mirrors the relevant / not relevant feedback available in the web app. Free -- does not consume credits.',
	},
	'support.reportDataQuality': {
		riskLevel: 'destructive',
		description:
			'Report a data quality issue. Routed to the data team for triage.',
	},
	'support.submitRequest': {
		riskLevel: 'destructive',
		description: 'Submit a general support request.',
	},
	'teams.query': {
		riskLevel: 'read',
		description:
			'Search by filters or match teams by ID. At most 50 teams per call. Each match costs 1 credit plus 1 per paid attribute, up to 10 related people and up to 10 job posts. The conservative maximum is 1,500 credits.',
	},
	'technologies.find': {
		riskLevel: 'read',
		description:
			'Find technologies by name. Costs one credit when there are results.',
	},
	'technologies.lookup': {
		riskLevel: 'read',
		description:
			'Look up technologies by name, slug, or alias. One credit per 100 matched technologies. The plugin caps each call at 100 inputs to bound the lookup.',
	},
	'technologies.lookupCategories': {
		riskLevel: 'read',
		description:
			'Look up technology categories by slug or name. One credit per 100 matched categories. The plugin caps each call at 100 inputs to bound the lookup.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof sumbleEndpointsNested>;
