// Generated with endpoints/operation-types.ts from Sixtyfour's OpenAPI spec:
// one entry per operation in sixtyfour-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { sixtyfourSchemaEntry } from './openapi-schema';
import { createSixtyfourOperation as op } from './operations';

export const sixtyfourEndpointsNested = {
	account: {
		getBalance: op('account.getBalance'),
		getCapabilities: op('account.getCapabilities'),
	},
	atlas: {
		continueInvestigation: op('atlas.continueInvestigation'),
		exportIdentifiers: op('atlas.exportIdentifiers'),
		generateReport: op('atlas.generateReport'),
		getAtlasAccess: op('atlas.getAtlasAccess'),
		getEvents: op('atlas.getEvents'),
		getGraph: op('atlas.getGraph'),
		getHistoryPdf: op('atlas.getHistoryPdf'),
		getInvestigation: op('atlas.getInvestigation'),
		getReportDocument: op('atlas.getReportDocument'),
		getReportHistory: op('atlas.getReportHistory'),
		getReportJob: op('atlas.getReportJob'),
		getReportStatus: op('atlas.getReportStatus'),
		investigationOutput: op('atlas.investigationOutput'),
		listFileEntries: op('atlas.listFileEntries'),
		listFiles: op('atlas.listFiles'),
		listFindings: op('atlas.listFindings'),
		listInvestigations: op('atlas.listInvestigations'),
		listLinks: op('atlas.listLinks'),
		reviseReport: op('atlas.reviseReport'),
		startBatch: op('atlas.startBatch'),
		startInvestigation: op('atlas.startInvestigation'),
	},
	connections: {
		deleteConnection: op('connections.deleteConnection'),
		getConnection: op('connections.getConnection'),
		listConnections: op('connections.listConnections'),
		saveConnection: op('connections.saveConnection'),
	},
	contacts: {
		find: op('contacts.find'),
		reverseLookup: op('contacts.reverseLookup'),
		verifyEmail: op('contacts.verifyEmail'),
	},
	feedback: {
		getFeedback: op('feedback.getFeedback'),
		listFeedback: op('feedback.listFeedback'),
		sendFeedback: op('feedback.sendFeedback'),
	},
	files: {
		createFile: op('files.createFile'),
		getFile: op('files.getFile'),
		getFiles: op('files.getFiles'),
		removeFile: op('files.removeFile'),
	},
	intelligence: {
		enrichLinkedIn: op('intelligence.enrichLinkedIn'),
		researchCompanies: op('intelligence.researchCompanies'),
		researchPeople: op('intelligence.researchPeople'),
		verifyBusiness: op('intelligence.verifyBusiness'),
	},
	jobs: {
		cancelJob: op('jobs.cancelJob'),
		createJobDownloadLinks: op('jobs.createJobDownloadLinks'),
		getJob: op('jobs.getJob'),
		listJobItems: op('jobs.listJobItems'),
		listJobs: op('jobs.listJobs'),
		startExport: op('jobs.startExport'),
	},
	lists: {
		createList: op('lists.createList'),
		deleteList: op('lists.deleteList'),
		getList: op('lists.getList'),
		listLists: op('lists.listLists'),
		listRows: op('lists.listRows'),
	},
	monitors: {
		addMonitorRows: op('monitors.addMonitorRows'),
		atlasMonitorCheckPrice: op('monitors.atlasMonitorCheckPrice'),
		cancelMonitor: op('monitors.cancelMonitor'),
		createMonitor: op('monitors.createMonitor'),
		downloadSnapshot: op('monitors.downloadSnapshot'),
		exportSnapshots: op('monitors.exportSnapshots'),
		getMonitor: op('monitors.getMonitor'),
		getMonitorRow: op('monitors.getMonitorRow'),
		investigationMonitors: op('monitors.investigationMonitors'),
		listLatestChanges: op('monitors.listLatestChanges'),
		listLinkedinFields: op('monitors.listLinkedinFields'),
		listMonitorRows: op('monitors.listMonitorRows'),
		listMonitorRuns: op('monitors.listMonitorRuns'),
		listMonitors: op('monitors.listMonitors'),
		listRowEvents: op('monitors.listRowEvents'),
		listRunChanges: op('monitors.listRunChanges'),
		listSnapshots: op('monitors.listSnapshots'),
		markRead: op('monitors.markRead'),
		prepareAtlasMonitorEndpoint: op('monitors.prepareAtlasMonitorEndpoint'),
		startMonitorRun: op('monitors.startMonitorRun'),
		updateMonitor: op('monitors.updateMonitor'),
		updateMonitorRow: op('monitors.updateMonitorRow'),
		updates: op('monitors.updates'),
	},
	schedules: {
		createSchedule: op('schedules.createSchedule'),
		deleteSchedule: op('schedules.deleteSchedule'),
		getSchedule: op('schedules.getSchedule'),
		listSchedules: op('schedules.listSchedules'),
		updateSchedule: op('schedules.updateSchedule'),
	},
	search: {
		companies: op('search.companies'),
		getCompanyFieldValues: op('search.getCompanyFieldValues'),
		getPeopleFieldValues: op('search.getPeopleFieldValues'),
		listCompanyFields: op('search.listCompanyFields'),
		listPeopleFields: op('search.listPeopleFields'),
		people: op('search.people'),
	},
	skills: {
		deleteSkill: op('skills.deleteSkill'),
		getSkill: op('skills.getSkill'),
		listSkills: op('skills.listSkills'),
		saveSkill: op('skills.saveSkill'),
	},
	templates: {
		getTemplate: op('templates.getTemplate'),
		listTemplates: op('templates.listTemplates'),
	},
	webhooks: {
		getTestEvent: op('webhooks.getTestEvent'),
		listTestEvents: op('webhooks.listTestEvents'),
		sendTestEvent: op('webhooks.sendTestEvent'),
	},
	workflows: {
		deleteWorkflow: op('workflows.deleteWorkflow'),
		getWorkflow: op('workflows.getWorkflow'),
		listBlocks: op('workflows.listBlocks'),
		listWorkflows: op('workflows.listWorkflows'),
	},
} as const;

export const sixtyfourEndpointSchemas = {
	'account.getBalance': sixtyfourSchemaEntry('account.getBalance'),
	'account.getCapabilities': sixtyfourSchemaEntry('account.getCapabilities'),
	'atlas.continueInvestigation': sixtyfourSchemaEntry(
		'atlas.continueInvestigation',
	),
	'atlas.exportIdentifiers': sixtyfourSchemaEntry('atlas.exportIdentifiers'),
	'atlas.generateReport': sixtyfourSchemaEntry('atlas.generateReport'),
	'atlas.getAtlasAccess': sixtyfourSchemaEntry('atlas.getAtlasAccess'),
	'atlas.getEvents': sixtyfourSchemaEntry('atlas.getEvents'),
	'atlas.getGraph': sixtyfourSchemaEntry('atlas.getGraph'),
	'atlas.getHistoryPdf': sixtyfourSchemaEntry('atlas.getHistoryPdf'),
	'atlas.getInvestigation': sixtyfourSchemaEntry('atlas.getInvestigation'),
	'atlas.getReportDocument': sixtyfourSchemaEntry('atlas.getReportDocument'),
	'atlas.getReportHistory': sixtyfourSchemaEntry('atlas.getReportHistory'),
	'atlas.getReportJob': sixtyfourSchemaEntry('atlas.getReportJob'),
	'atlas.getReportStatus': sixtyfourSchemaEntry('atlas.getReportStatus'),
	'atlas.investigationOutput': sixtyfourSchemaEntry(
		'atlas.investigationOutput',
	),
	'atlas.listFileEntries': sixtyfourSchemaEntry('atlas.listFileEntries'),
	'atlas.listFiles': sixtyfourSchemaEntry('atlas.listFiles'),
	'atlas.listFindings': sixtyfourSchemaEntry('atlas.listFindings'),
	'atlas.listInvestigations': sixtyfourSchemaEntry('atlas.listInvestigations'),
	'atlas.listLinks': sixtyfourSchemaEntry('atlas.listLinks'),
	'atlas.reviseReport': sixtyfourSchemaEntry('atlas.reviseReport'),
	'atlas.startBatch': sixtyfourSchemaEntry('atlas.startBatch'),
	'atlas.startInvestigation': sixtyfourSchemaEntry('atlas.startInvestigation'),
	'connections.deleteConnection': sixtyfourSchemaEntry(
		'connections.deleteConnection',
	),
	'connections.getConnection': sixtyfourSchemaEntry(
		'connections.getConnection',
	),
	'connections.listConnections': sixtyfourSchemaEntry(
		'connections.listConnections',
	),
	'connections.saveConnection': sixtyfourSchemaEntry(
		'connections.saveConnection',
	),
	'contacts.find': sixtyfourSchemaEntry('contacts.find'),
	'contacts.reverseLookup': sixtyfourSchemaEntry('contacts.reverseLookup'),
	'contacts.verifyEmail': sixtyfourSchemaEntry('contacts.verifyEmail'),
	'feedback.getFeedback': sixtyfourSchemaEntry('feedback.getFeedback'),
	'feedback.listFeedback': sixtyfourSchemaEntry('feedback.listFeedback'),
	'feedback.sendFeedback': sixtyfourSchemaEntry('feedback.sendFeedback'),
	'files.createFile': sixtyfourSchemaEntry('files.createFile'),
	'files.getFile': sixtyfourSchemaEntry('files.getFile'),
	'files.getFiles': sixtyfourSchemaEntry('files.getFiles'),
	'files.removeFile': sixtyfourSchemaEntry('files.removeFile'),
	'intelligence.enrichLinkedIn': sixtyfourSchemaEntry(
		'intelligence.enrichLinkedIn',
	),
	'intelligence.researchCompanies': sixtyfourSchemaEntry(
		'intelligence.researchCompanies',
	),
	'intelligence.researchPeople': sixtyfourSchemaEntry(
		'intelligence.researchPeople',
	),
	'intelligence.verifyBusiness': sixtyfourSchemaEntry(
		'intelligence.verifyBusiness',
	),
	'jobs.cancelJob': sixtyfourSchemaEntry('jobs.cancelJob'),
	'jobs.createJobDownloadLinks': sixtyfourSchemaEntry(
		'jobs.createJobDownloadLinks',
	),
	'jobs.getJob': sixtyfourSchemaEntry('jobs.getJob'),
	'jobs.listJobItems': sixtyfourSchemaEntry('jobs.listJobItems'),
	'jobs.listJobs': sixtyfourSchemaEntry('jobs.listJobs'),
	'jobs.startExport': sixtyfourSchemaEntry('jobs.startExport'),
	'lists.createList': sixtyfourSchemaEntry('lists.createList'),
	'lists.deleteList': sixtyfourSchemaEntry('lists.deleteList'),
	'lists.getList': sixtyfourSchemaEntry('lists.getList'),
	'lists.listLists': sixtyfourSchemaEntry('lists.listLists'),
	'lists.listRows': sixtyfourSchemaEntry('lists.listRows'),
	'monitors.addMonitorRows': sixtyfourSchemaEntry('monitors.addMonitorRows'),
	'monitors.atlasMonitorCheckPrice': sixtyfourSchemaEntry(
		'monitors.atlasMonitorCheckPrice',
	),
	'monitors.cancelMonitor': sixtyfourSchemaEntry('monitors.cancelMonitor'),
	'monitors.createMonitor': sixtyfourSchemaEntry('monitors.createMonitor'),
	'monitors.downloadSnapshot': sixtyfourSchemaEntry(
		'monitors.downloadSnapshot',
	),
	'monitors.exportSnapshots': sixtyfourSchemaEntry('monitors.exportSnapshots'),
	'monitors.getMonitor': sixtyfourSchemaEntry('monitors.getMonitor'),
	'monitors.getMonitorRow': sixtyfourSchemaEntry('monitors.getMonitorRow'),
	'monitors.investigationMonitors': sixtyfourSchemaEntry(
		'monitors.investigationMonitors',
	),
	'monitors.listLatestChanges': sixtyfourSchemaEntry(
		'monitors.listLatestChanges',
	),
	'monitors.listLinkedinFields': sixtyfourSchemaEntry(
		'monitors.listLinkedinFields',
	),
	'monitors.listMonitorRows': sixtyfourSchemaEntry('monitors.listMonitorRows'),
	'monitors.listMonitorRuns': sixtyfourSchemaEntry('monitors.listMonitorRuns'),
	'monitors.listMonitors': sixtyfourSchemaEntry('monitors.listMonitors'),
	'monitors.listRowEvents': sixtyfourSchemaEntry('monitors.listRowEvents'),
	'monitors.listRunChanges': sixtyfourSchemaEntry('monitors.listRunChanges'),
	'monitors.listSnapshots': sixtyfourSchemaEntry('monitors.listSnapshots'),
	'monitors.markRead': sixtyfourSchemaEntry('monitors.markRead'),
	'monitors.prepareAtlasMonitorEndpoint': sixtyfourSchemaEntry(
		'monitors.prepareAtlasMonitorEndpoint',
	),
	'monitors.startMonitorRun': sixtyfourSchemaEntry('monitors.startMonitorRun'),
	'monitors.updateMonitor': sixtyfourSchemaEntry('monitors.updateMonitor'),
	'monitors.updateMonitorRow': sixtyfourSchemaEntry(
		'monitors.updateMonitorRow',
	),
	'monitors.updates': sixtyfourSchemaEntry('monitors.updates'),
	'schedules.createSchedule': sixtyfourSchemaEntry('schedules.createSchedule'),
	'schedules.deleteSchedule': sixtyfourSchemaEntry('schedules.deleteSchedule'),
	'schedules.getSchedule': sixtyfourSchemaEntry('schedules.getSchedule'),
	'schedules.listSchedules': sixtyfourSchemaEntry('schedules.listSchedules'),
	'schedules.updateSchedule': sixtyfourSchemaEntry('schedules.updateSchedule'),
	'search.companies': sixtyfourSchemaEntry('search.companies'),
	'search.getCompanyFieldValues': sixtyfourSchemaEntry(
		'search.getCompanyFieldValues',
	),
	'search.getPeopleFieldValues': sixtyfourSchemaEntry(
		'search.getPeopleFieldValues',
	),
	'search.listCompanyFields': sixtyfourSchemaEntry('search.listCompanyFields'),
	'search.listPeopleFields': sixtyfourSchemaEntry('search.listPeopleFields'),
	'search.people': sixtyfourSchemaEntry('search.people'),
	'skills.deleteSkill': sixtyfourSchemaEntry('skills.deleteSkill'),
	'skills.getSkill': sixtyfourSchemaEntry('skills.getSkill'),
	'skills.listSkills': sixtyfourSchemaEntry('skills.listSkills'),
	'skills.saveSkill': sixtyfourSchemaEntry('skills.saveSkill'),
	'templates.getTemplate': sixtyfourSchemaEntry('templates.getTemplate'),
	'templates.listTemplates': sixtyfourSchemaEntry('templates.listTemplates'),
	'webhooks.getTestEvent': sixtyfourSchemaEntry('webhooks.getTestEvent'),
	'webhooks.listTestEvents': sixtyfourSchemaEntry('webhooks.listTestEvents'),
	'webhooks.sendTestEvent': sixtyfourSchemaEntry('webhooks.sendTestEvent'),
	'workflows.deleteWorkflow': sixtyfourSchemaEntry('workflows.deleteWorkflow'),
	'workflows.getWorkflow': sixtyfourSchemaEntry('workflows.getWorkflow'),
	'workflows.listBlocks': sixtyfourSchemaEntry('workflows.listBlocks'),
	'workflows.listWorkflows': sixtyfourSchemaEntry('workflows.listWorkflows'),
} satisfies RequiredPluginEndpointSchemas<typeof sixtyfourEndpointsNested>;

export const sixtyfourEndpointMeta = {
	'account.getBalance': {
		riskLevel: 'read',
		description: "Returns your organization's credit balance. Free.",
	},
	'account.getCapabilities': {
		riskLevel: 'read',
		description:
			'Returns available features and search pricing for this credential and active team. Free. An unavailable feature check omits that feature. Each operation enforces its own permissions.',
	},
	'atlas.continueInvestigation': {
		riskLevel: 'destructive',
		description:
			'Run again in an investigation you have, building on its graph and workspace.',
	},
	'atlas.exportIdentifiers': {
		riskLevel: 'destructive',
		description:
			"Every email address, phone number, IP address, name, organization, account and domain the investigation's live findings name, one row each: its `Type`, `Value` and `Confidence`, whom it is `About` and how (`Relation`), a `Source URL`, the `Finding` that names it with its `Finding ID`, and when it was `First Seen`. Retired findings are left out. Emails and IP addresses are also read from findings about something else; those rows leave `About` and `Relation` empty.",
	},
	'atlas.generateReport': {
		riskLevel: 'destructive',
		description:
			'Start writing a PDF report from the current findings, or join the build already running. An up-to-date report returns `completed` with `cached: true`. Poll `GET …/report` until it is `completed` and `follow_up` is `false`, then download `…/report.pdf`.',
	},
	'atlas.getAtlasAccess': {
		riskLevel: 'read',
		description:
			"Whether your organization can use Atlas, and the engines it can run with each engine's price in credits per unit.",
	},
	'atlas.getEvents': {
		riskLevel: 'read',
		description:
			"The agents' sessions and turn summaries, oldest first. With activity access, also includes tool events; when an event's `payload.args`, `payload.result` and `payload.thinking` are all null, read its full payload from `GET …/events/{event_id}/payload`. For a live feed, use `GET …/events/stream`. Omit `before` to page forward from the start. Use `before=latest` to page backward; each window is oldest first.",
	},
	'atlas.getGraph': {
		riskLevel: 'read',
		description:
			'The attribution graph: `nodes` (findings with source URLs and quotes) and `edges` (confidence-weighted links).',
	},
	'atlas.getHistoryPdf': {
		riskLevel: 'destructive',
		description:
			"Downloads an earlier report's stored PDF. X-Report-Name contains its URL-encoded name.",
	},
	'atlas.getInvestigation': {
		riskLevel: 'read',
		description:
			'One investigation, in the shape `GET /v1/atlas/investigations` lists: its name, status, subject (`lead_info`), cost and, when another team shared it with yours, who shared it.',
	},
	'atlas.getReportDocument': {
		riskLevel: 'read',
		description:
			'Reads the latest published report without forcing a rewrite. If none exists, starts a build unless cached_only is true.',
	},
	'atlas.getReportHistory': {
		riskLevel: 'read',
		description:
			'Lists reports published before the current one, newest first. Pass next_cursor as cursor for the next older page.',
	},
	'atlas.getReportJob': {
		riskLevel: 'read',
		description:
			"Reads one report build's status and download readiness, including earlier completed builds.",
	},
	'atlas.getReportStatus': {
		riskLevel: 'read',
		description:
			'The most recent report job. 404 until generation has been requested.',
	},
	'atlas.investigationOutput': {
		riskLevel: 'read',
		description:
			'Read the latest structured output for the investigation, including org chart people, teams, and reporting relationships. Org chart relationship certainty and its confidence entries are omitted. Empty data means the current run has not published output yet.',
	},
	'atlas.listFileEntries': {
		riskLevel: 'read',
		description: 'A page of workspace file metadata, without file contents.',
	},
	'atlas.listFiles': {
		riskLevel: 'read',
		description:
			'Every file in the workspace. Attachments carry their metadata inline; fetch bytes via the file endpoint.',
	},
	'atlas.listFindings': {
		riskLevel: 'read',
		description: 'A bounded page of attribution-graph findings, oldest first.',
	},
	'atlas.listInvestigations': {
		riskLevel: 'read',
		description:
			"Your team's Atlas investigations and the ones shared with it, newest first. `shared` is `null` for your team's own. Page with `next_cursor` (send it as `after`) until it is `null`; a page can be short before the end.",
	},
	'atlas.listLinks': {
		riskLevel: 'read',
		description:
			'A bounded page of confidence-weighted links between findings, oldest first.',
	},
	'atlas.reviseReport': {
		riskLevel: 'destructive',
		description:
			'Rewrites the report using feedback and evidence uploaded by the caller. People may use their own uploads; API keys may use only files uploaded by that key. An empty feedback string clears the custom brief. Requires Idempotency-Key; unchanged retries return the accepted job. New revisions wait until research finishes.',
	},
	'atlas.startBatch': {
		riskLevel: 'destructive',
		description:
			'One balance check covers all new runs; results follow input order. Replayed dispatches cost nothing extra. Attached files must be uploaded by the caller: API keys may attach only files uploaded by that same key, and people may attach only their own uploads.',
	},
	'atlas.startInvestigation': {
		riskLevel: 'destructive',
		description:
			"Start researching a subject in a new Atlas investigation. The investigation is returned at once, so its workspace and graph can be read while the run works. It belongs to your credential's team, which decides who else can see it.",
	},
	'connections.deleteConnection': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a connection and its secret. Runs already in progress can no longer call it.',
	},
	'connections.getConnection': {
		riskLevel: 'read',
		description:
			'Returns one connection. The secret is never returned, only its last four characters.',
	},
	'connections.listConnections': {
		riskLevel: 'read',
		description:
			"Lists your team's connections. A connection lets your team's research agents call one of your own APIs.",
	},
	'connections.saveConnection': {
		riskLevel: 'destructive',
		description:
			'Creates the connection `name`, or replaces its settings. Runs already in progress use the new settings on their next call.',
	},
	'contacts.find': {
		riskLevel: 'destructive',
		description:
			'Start a contact job for up to 25 people. Work email, personal email and phone cost 0.5, 2 and 3 credits per result. Confirming discovered email addresses costs up to 0.1 credit per verification.',
	},
	'contacts.reverseLookup': {
		riskLevel: 'destructive',
		description:
			'Start reverse lookup for up to 25 inputs. Matches cost 0.5 credits per email or 3 per phone, up to 75 credits per request.',
	},
	'contacts.verifyEmail': {
		riskLevel: 'read',
		description: 'Verify one email at 0.1 credit per request.',
	},
	'feedback.getFeedback': {
		riskLevel: 'read',
		description: 'Returns one feedback submission your team sent.',
	},
	'feedback.listFeedback': {
		riskLevel: 'read',
		description: 'Lists the feedback your team sent, newest first.',
	},
	'feedback.sendFeedback': {
		riskLevel: 'write',
		description:
			'Tells Sixtyfour a result was right or wrong: a rating, a comment, or corrected field values. Send at least one of `comment`, `rating` or `corrections`. Name the Job with `job_id` so the feedback reaches the result it is about. Free.',
	},
	'files.createFile': {
		riskLevel: 'write',
		description:
			'Uploads a CSV, JSON, JSONL or NDJSON file. Send a multipart file up to 45 MiB. For larger files, POST `{filename, bytes}`, PUT the file to `upload_url`, then POST `{upload_ticket}` to finish. Maximum: 100 MB and 100,000 rows. Finish the upload within two hours.',
	},
	'files.getFile': {
		riskLevel: 'read',
		description:
			'Reads file metadata and creates a fresh download URL valid for 15 minutes.',
	},
	'files.getFiles': {
		riskLevel: 'read',
		description: 'Lists files you can access, from newest to oldest.',
	},
	'files.removeFile': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a file from your library. Existing Jobs keep their data.',
	},
	'intelligence.enrichLinkedIn': {
		riskLevel: 'destructive',
		description:
			'Request enrichment for one LinkedIn profile at up to 0.3 credits when data is returned.',
	},
	'intelligence.researchCompanies': {
		riskLevel: 'destructive',
		description:
			'Start a paid company research job. At most 25 rows. Pricing is 0.3, 1, 5 or 15 credits per row by tier, up to 375 credits per request.',
	},
	'intelligence.researchPeople': {
		riskLevel: 'destructive',
		description:
			'Start a paid person research job. At most 25 rows. Pricing is 0.3, 1, 20 or 40 credits per row by tier, up to 1,000 credits per request.',
	},
	'intelligence.verifyBusiness': {
		riskLevel: 'destructive',
		description:
			'Checks the facts you send about a business against public sources and finds the new facts you ask for, with the sources behind every answer.',
	},
	'jobs.cancelJob': {
		riskLevel: 'destructive',
		description:
			'Requests cancellation. Finished Jobs stay unchanged. Completed work stays charged.',
	},
	'jobs.createJobDownloadLinks': {
		riskLevel: 'destructive',
		description:
			"Creates private download links valid for up to ten minutes for the highest result block's downloadable CSV and NDJSON files. Requires a signed-in person with export access to the Job. API keys and organization machine clients cannot mint these links; download the Job's existing `download_url` with your own API key instead. Uses the file-download rate limit.",
	},
	'jobs.getJob': {
		riskLevel: 'read',
		description:
			'Returns a Job with its current status and results. Poll again after `next_poll_after` seconds while it is queued or running.',
	},
	'jobs.listJobItems': {
		riskLevel: 'read',
		description: 'Lists the results for each input record.',
	},
	'jobs.listJobs': {
		riskLevel: 'read',
		description: 'Lists Jobs you can access, from newest to oldest.',
	},
	'jobs.startExport': {
		riskLevel: 'destructive',
		description: 'Exports Job results or list members to CSV, JSON or NDJSON.',
	},
	'lists.createList': {
		riskLevel: 'write',
		description:
			'Creates a fixed list of people or companies from IDs, a file or search results.',
	},
	'lists.deleteList': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a list. Source files and searches stay unchanged.',
	},
	'lists.getList': {
		riskLevel: 'read',
		description: "Returns a list's size and build status.",
	},
	'lists.listLists': {
		riskLevel: 'read',
		description: 'Lists saved lists your team can access.',
	},
	'lists.listRows': {
		riskLevel: 'read',
		description: 'Lists the people or company IDs in a saved list.',
	},
	'monitors.addMonitorRows': {
		riskLevel: 'destructive',
		description:
			'Add either `rows` (1–100) or `input_file_id` (CSV: up to 100,000 rows and 100 MB), plus `key_columns`. CSV identity columns must match the monitor; watched columns are optional. Invalid or duplicate rows reject the batch. Adding rows is free, preserves settings and starts no check. Retry the same body and `Idempotency-Key` for the same result. CSV returns a row count; inline input returns rows. See [examples, column rules and billing](https://docs.sixtyfour.ai/api-reference/monitors/monitors-endpoints#add-rows).',
	},
	'monitors.atlasMonitorCheckPrice': {
		riskLevel: 'read',
		description:
			'Returns this account’s initial Atlas investigation price and recurring check price in credits. A check costs one fifth of the account’s investigation rate.',
	},
	'monitors.cancelMonitor': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels a monitor for good. It stops checking and cannot be resumed. Its history stays readable. To stop a monitor for a while, update it with `is_active: false` instead.',
	},
	'monitors.createMonitor': {
		riskLevel: 'destructive',
		description:
			"Creates a monitor that checks a table of companies or people on a schedule and reports the fields that changed. Each check is charged per row at the monitor's `tier`. A check your balance cannot cover is reported as failed.",
	},
	'monitors.downloadSnapshot': {
		riskLevel: 'destructive',
		description:
			'Downloads the whole table as it was at one point in time, as CSV.',
	},
	'monitors.exportSnapshots': {
		riskLevel: 'destructive',
		description:
			'Downloads several snapshots as one ZIP archive with a CSV per snapshot.',
	},
	'monitors.getMonitor': {
		riskLevel: 'read',
		description: 'Returns a monitor, its status and its next check times.',
	},
	'monitors.getMonitorRow': {
		riskLevel: 'read',
		description: 'Returns one row and the current value of each watched field.',
	},
	'monitors.investigationMonitors': {
		riskLevel: 'read',
		description:
			'Lists visible monitors attached to this investigation, including their settings and edit permission. Includes paused and stopped monitors; follow next_cursor to continue.',
	},
	'monitors.listLatestChanges': {
		riskLevel: 'read',
		description:
			'Returns when each watched field last changed on each row, as row ID to field name to time.',
	},
	'monitors.listLinkedinFields': {
		riskLevel: 'read',
		description:
			'Lists the LinkedIn profile fields a LinkedIn monitor can watch.',
	},
	'monitors.listMonitorRows': {
		riskLevel: 'read',
		description:
			"Lists a monitor's rows with the current value of each watched field.",
	},
	'monitors.listMonitorRuns': {
		riskLevel: 'read',
		description: "Lists a monitor's checks, newest first.",
	},
	'monitors.listMonitors': {
		riskLevel: 'read',
		description: "Lists your team's monitors, newest first.",
	},
	'monitors.listRowEvents': {
		riskLevel: 'read',
		description: 'Lists what changed on one row over time, newest first.',
	},
	'monitors.listRunChanges': {
		riskLevel: 'read',
		description:
			'Lists the rows that changed in one finished run, with the previous and current value of each changed field.',
	},
	'monitors.listSnapshots': {
		riskLevel: 'read',
		description:
			'Lists the points in time when the table changed, newest first. Each one can be downloaded as a CSV.',
	},
	'monitors.markRead': {
		riskLevel: 'write',
		description:
			'Marks this exact update as read for the signed-in user. Repeated calls are safe and do not mark later updates as read.',
	},
	'monitors.prepareAtlasMonitorEndpoint': {
		riskLevel: 'write',
		description:
			'Saves monitor settings for an existing Atlas investigation without running research. Prefer creating directly with atlas.investigation_id on POST /v1/monitors; preparation remains available for existing clients.',
	},
	'monitors.startMonitorRun': {
		riskLevel: 'destructive',
		description:
			'Checks every active row now, without waiting for the schedule. Charged like a scheduled check.',
	},
	'monitors.updateMonitor': {
		riskLevel: 'destructive',
		description:
			'Updates a monitor. Fields you omit keep their current value. Atlas monitors accept new watched fields and instructions. Other monitor types keep their watched fields fixed.',
	},
	'monitors.updateMonitorRow': {
		riskLevel: 'destructive',
		description:
			'Switches one row on or off. A row that is off is not checked and not charged.',
	},
	'monitors.updates': {
		riskLevel: 'read',
		description:
			'Changes visible to this caller, newest first. Requires Atlas monitoring access. Filter by investigation or folder; follow next_cursor even after an empty page.',
	},
	'schedules.createSchedule': {
		riskLevel: 'destructive',
		description:
			'Creates a schedule that runs a workflow on a cron expression. Each run starts a Job, the same as running the workflow yourself. New scheduled runs appear in `GET /v1/jobs?workflow_id={workflow_id}` after a short delay. The schedule keeps running if the person who created it leaves the team.',
	},
	'schedules.deleteSchedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a schedule. Runs it already started keep going, and the workflow is unchanged.',
	},
	'schedules.getSchedule': {
		riskLevel: 'read',
		description: 'Returns a schedule and its next run times.',
	},
	'schedules.listSchedules': {
		riskLevel: 'read',
		description: "Lists your team's schedules, newest first.",
	},
	'schedules.updateSchedule': {
		riskLevel: 'destructive',
		description:
			'Updates a schedule. Fields you omit keep their current value. To pause a schedule, send `is_active: false`. Resuming it clears `disabled_reason`.',
	},
	'search.companies': {
		riskLevel: 'destructive',
		description:
			'Start a company search. Up to 100 returned results at 0.1 credit per result, at most 10 credits.',
	},
	'search.getCompanyFieldValues': {
		riskLevel: 'read',
		description: 'Lists the most frequent values of one company search field.',
	},
	'search.getPeopleFieldValues': {
		riskLevel: 'read',
		description: 'Lists the most frequent values of one people search field.',
	},
	'search.listCompanyFields': {
		riskLevel: 'read',
		description:
			'Lists supported fields and query limits for company searches.',
	},
	'search.listPeopleFields': {
		riskLevel: 'read',
		description: 'Lists supported fields and query limits for people searches.',
	},
	'search.people': {
		riskLevel: 'destructive',
		description:
			'Start a people search. Up to 100 returned results at 0.1 credit per result, at most 10 credits.',
	},
	'skills.deleteSkill': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a skill at the `version` you last read. An outdated `version` fails with `aborted`.',
	},
	'skills.getSkill': {
		riskLevel: 'read',
		description: 'Returns one skill and its current `version`.',
	},
	'skills.listSkills': {
		riskLevel: 'read',
		description:
			"Lists your team's skills. A skill is a set of instructions your team's research agents read when it applies.",
	},
	'skills.saveSkill': {
		riskLevel: 'destructive',
		description:
			'Creates the skill `name`, or replaces it when you send its current `version`. A replace with an outdated `version` fails with `aborted`, so two people editing the same skill cannot overwrite each other. Read the skill again and retry with the new `version`.',
	},
	'templates.getTemplate': {
		riskLevel: 'read',
		description:
			'Returns one template with its blocks. Free. A template your organization owns needs your API key.',
	},
	'templates.listTemplates': {
		riskLevel: 'read',
		description:
			"Lists ready-made workflows you can copy. Free. Without an API key you get Sixtyfour's templates. With one you also get the templates your organization owns.",
	},
	'webhooks.getTestEvent': {
		riskLevel: 'read',
		description: 'Returns one webhook event with its example body.',
	},
	'webhooks.listTestEvents': {
		riskLevel: 'read',
		description:
			'Lists the webhook events you can test, each with an example body. Free. Nothing is sent.',
	},
	'webhooks.sendTestEvent': {
		riskLevel: 'destructive',
		description:
			'Sends an example event to your HTTPS receiver, signed and retried as a real delivery is. Free. The call waits for your receiver and can take up to 100 seconds. Each call sends a new event, so do not retry it automatically.',
	},
	'workflows.deleteWorkflow': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a workflow and its run history. Schedules for the workflow stop running.',
	},
	'workflows.getWorkflow': {
		riskLevel: 'read',
		description: 'Returns a workflow and its definition.',
	},
	'workflows.listBlocks': {
		riskLevel: 'read',
		description:
			'Lists the blocks you can use in a workflow definition, with the settings each one accepts.',
	},
	'workflows.listWorkflows': {
		riskLevel: 'read',
		description:
			'Lists the workflows you can access, without their definitions.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof sixtyfourEndpointsNested
>;
