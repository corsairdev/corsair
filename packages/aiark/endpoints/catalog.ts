// Generated with endpoints/operation-types.ts from Aiark's OpenAPI spec:
// one entry per operation in aiark-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { aiarkSchemaEntry } from './openapi-schema';
import { createAiarkOperation as op } from './operations';

export const aiarkEndpointsNested = {
	companies: {
		search: op('companies.search'),
	},
	credits: {
		getBalance: op('credits.getBalance'),
	},
	emailJobs: {
		getStatus: op('emailJobs.getStatus'),
		list: op('emailJobs.list'),
		listResults: op('emailJobs.listResults'),
		resendWebhook: op('emailJobs.resendWebhook'),
		start: op('emailJobs.start'),
	},
	exports: {
		getStatus: op('exports.getStatus'),
		list: op('exports.list'),
		listResults: op('exports.listResults'),
		resendWebhook: op('exports.resendWebhook'),
		start: op('exports.start'),
	},
	jobs: {
		search: op('jobs.search'),
	},
	lists: {
		save: op('lists.save'),
	},
	people: {
		analyzePersonality: op('people.analyzePersonality'),
		enrich: op('people.enrich'),
		enrichForClay: op('people.enrichForClay'),
		preview: op('people.preview'),
		reverseLookup: op('people.reverseLookup'),
		search: op('people.search'),
	},
	phones: {
		find: op('phones.find'),
		findForClay: op('phones.findForClay'),
	},
} as const;

export const aiarkEndpointSchemas = {
	'companies.search': aiarkSchemaEntry('companies.search'),
	'credits.getBalance': aiarkSchemaEntry('credits.getBalance'),
	'emailJobs.getStatus': aiarkSchemaEntry('emailJobs.getStatus'),
	'emailJobs.list': aiarkSchemaEntry('emailJobs.list'),
	'emailJobs.listResults': aiarkSchemaEntry('emailJobs.listResults'),
	'emailJobs.resendWebhook': aiarkSchemaEntry('emailJobs.resendWebhook'),
	'emailJobs.start': aiarkSchemaEntry('emailJobs.start'),
	'exports.getStatus': aiarkSchemaEntry('exports.getStatus'),
	'exports.list': aiarkSchemaEntry('exports.list'),
	'exports.listResults': aiarkSchemaEntry('exports.listResults'),
	'exports.resendWebhook': aiarkSchemaEntry('exports.resendWebhook'),
	'exports.start': aiarkSchemaEntry('exports.start'),
	'jobs.search': aiarkSchemaEntry('jobs.search'),
	'lists.save': aiarkSchemaEntry('lists.save'),
	'people.analyzePersonality': aiarkSchemaEntry('people.analyzePersonality'),
	'people.enrich': aiarkSchemaEntry('people.enrich'),
	'people.enrichForClay': aiarkSchemaEntry('people.enrichForClay'),
	'people.preview': aiarkSchemaEntry('people.preview'),
	'people.reverseLookup': aiarkSchemaEntry('people.reverseLookup'),
	'people.search': aiarkSchemaEntry('people.search'),
	'phones.find': aiarkSchemaEntry('phones.find'),
	'phones.findForClay': aiarkSchemaEntry('phones.findForClay'),
} satisfies RequiredPluginEndpointSchemas<typeof aiarkEndpointsNested>;

export const aiarkEndpointMeta = {
	'companies.search': {
		riskLevel: 'destructive',
		description:
			'Search companies by account filters or up to five lookalike domains. Costs 0.1 credits per company returned. The request accepts a maximum of 100 results per page, with at most 10,000 results reachable by paging.',
	},
	'credits.getBalance': {
		riskLevel: 'read',
		description:
			'Retrieves the number of remaining credits in your account. Free — this endpoint never costs credits. Call it before large jobs to make sure your balance covers the estimated cost (e.g. an Export People with Email of 1,000 people can cost up to 1,000 credits). 💡 What credits buy (quick reference): • People Search : 0.5 / result • Company Search (incl. Lookalike): 0.1 / result • Find Emails by Track ID : 1 / found valid email (0 if not found) • Export People with Email : 0.5 / person + 0.5 / found valid email • Export Single Person : 1 if email found, 0 if not • Mobile Phone Finder : 5 / result • Reverse People Lookup : 0.5 / request • Personality Analysis : 4 / request • Lists : free The header Content-Type: application/json must be included in the request.',
	},
	'emailJobs.getStatus': {
		riskLevel: 'read',
		description:
			'Free — polling never costs credits (you already paid at submission). Use this to track state and statistics until the job is DONE (Email Finder: total, found · Export: total, success, failed, found). A fully refunded ( STUCK_* ) trackId returns 403 with the refund reason — resubmit it. Returns email-finding statistics for a given trackId . The trackId is from the Find Emails by Track ID endpoint. Use this endpoint to poll progress (e.g. statistics.total , statistics.found ) and state until the job completes. All emails (SMTP & CATCH_ALL) returned by the API are verified in real time by BounceBan . Fully-refunded submissions: if the submission was auto-refunded for non-delivery ( STUCK_HARD_REFUND / STUCK_SOFT_REFUND ), this endpoint returns 403 Forbidden with an actionable message — the results are not retrievable, so submit the request again. If it was refunded because there was no deliverable result ( SEARCH_NO_RESULTS / NO_EMAILS_FOUND ), it returns 200 with zeroed statistics. The header Content-Type: application/json must be included in the request.',
	},
	'emailJobs.list': {
		riskLevel: 'read',
		description:
			"Free. Your own submission history, including refund status ( fullyRefunded , refundReason : STUCK_SOFT_REFUND / STUCK_HARD_REFUND ) — check here if a charged job was never delivered (auto-refund within up to 10 hours). Returns the caller's own Email-Finder submission history, paged and filterable. The list is automatically scoped to the authenticated token's customer — no special role is required. Each item is a submission summary including its trackId , state , refund status ( fullyRefunded , refundReason ) and timestamps. refundReason is null unless the submission was fully refunded. The header Content-Type: application/json must be included in the request.",
	},
	'emailJobs.listResults': {
		riskLevel: 'read',
		description:
			'Free — fetching results never costs credits (you already paid at submission). Paginate with page (zero-based) and size (1–100, default 10). Export People Results: returns 409 while the export is still in progress — poll Statistics until state: DONE . Email Finder Results: readable while running; unfinished items show state: PROCESSING . A fully refunded ( STUCK_* ) trackId returns 403 — resubmit it. Returns paginated email finder results for a given trackId . The trackId is from the Find Emails by Track ID response. Use the page and size query parameters to paginate through results. Each item includes a refId , state , input (firstname, lastname, domain), and output (email results with verification details). All emails (SMTP & CATCH_ALL) returned by the API are verified in real time by BounceBan . Fully-refunded submissions: if the submission was auto-refunded for non-delivery ( STUCK_HARD_REFUND / STUCK_SOFT_REFUND ), this endpoint returns 403 Forbidden with an actionable message — the results are not retrievable, so submit the request again. If it was refunded because there was no deliverable result ( SEARCH_NO_RESULTS / NO_EMAILS_FOUND ), it returns 200 with an empty page.',
	},
	'emailJobs.resendWebhook': {
		riskLevel: 'destructive',
		description:
			'Free. Re-sends the completion webhook for a trackId to the URL you specify — use it when the initial delivery (auto-retried 3×) failed or you need to notify a different URL. Resends the webhook notification for a given trackId to the specified webhook URL. Use this when the initial webhook delivery failed or you need to trigger a new notification to a different URL. All emails (SMTP & CATCH_ALL) returned by the API are verified in real time by BounceBan . Returns a structured WebhookDeliveryResult : delivered tells you whether your webhook accepted the delivery (HTTP 2xx) and webhook.status echoes the status your endpoint returned. A rejected or unreachable webhook still returns 200 with delivered: false — inspect those fields rather than the HTTP status. A failure on our side likewise returns 200 with delivered: false and fault: SERVICE (contact support). If the submission was auto-refunded for non-delivery ( STUCK_HARD_REFUND / STUCK_SOFT_REFUND ) it returns 403 and is not retrievable — resubmit. If it was fully refunded with no deliverable result ( SEARCH_NO_RESULTS / NO_EMAILS_FOUND ), the re-delivered webhook carries the full-refund payload. The header Content-Type: application/json must be included in the request.',
	},
	'emailJobs.start': {
		riskLevel: 'destructive',
		description:
			'Start email finding for a people search track ID. The track ID is valid for six hours and single-use. Each valid email found costs one credit. Provide a public HTTPS callback. Poll emailJobs.getStatus.',
	},
	'exports.getStatus': {
		riskLevel: 'read',
		description:
			'Free — polling never costs credits (you already paid at submission). Use this to track state and statistics until the job is DONE (Email Finder: total, found · Export: total, success, failed, found). A fully refunded ( STUCK_* ) trackId returns 403 with the refund reason — resubmit it. Returns export statistics for a given trackId . The trackId is from the Export People with Email endpoint. Use this endpoint to poll progress (e.g. statistics.total , statistics.found ) and state until the job completes. All emails (SMTP & CATCH_ALL) returned by the API are verified in real time by BounceBan . Fully-refunded submissions: if the submission was auto-refunded for non-delivery ( STUCK_HARD_REFUND / STUCK_SOFT_REFUND ), this endpoint returns 403 Forbidden with an actionable message — the results are not retrievable, so submit the request again. If it was refunded because there was no deliverable result ( SEARCH_NO_RESULTS / NO_EMAILS_FOUND ), it returns 200 with zeroed statistics. The header Content-Type: application/json must be included in the request.',
	},
	'exports.list': {
		riskLevel: 'read',
		description:
			"Free. Your own submission history, including refund status ( fullyRefunded , refundReason : STUCK_SOFT_REFUND / STUCK_HARD_REFUND ) — check here if a charged job was never delivered (auto-refund within up to 10 hours). Returns the caller's own People-Export submission history, paged and filterable. The list is automatically scoped to the authenticated token's customer — no special role is required. Each item is a submission summary including its trackId , state , refund status ( fullyRefunded , refundReason ) and timestamps. refundReason is null unless the submission was fully refunded. The header Content-Type: application/json must be included in the request.",
	},
	'exports.listResults': {
		riskLevel: 'read',
		description:
			'Free — fetching results never costs credits (you already paid at submission). Paginate with page (zero-based) and size (1–100, default 10). Export People Results: returns 409 while the export is still in progress — poll Statistics until state: DONE . Email Finder Results: readable while running; unfinished items show state: PROCESSING . A fully refunded ( STUCK_* ) trackId returns 403 — resubmit it. Returns paginated export results for a given trackId . The trackId is from the Export People with Email response. Use the page and size query parameters to paginate through results. Returns full people data with email, company, and profile information. When email finding is still in progress, items may have email.state PROCESSING and an empty email.output array. When complete, email.state is DONE and email.output contains the found email(s). All emails (SMTP & CATCH_ALL) returned by the API are verified in real time by BounceBan . Returns 409 Conflict when the track ID is still in progress. Fully-refunded submissions: if the submission was auto-refunded for non-delivery ( STUCK_HARD_REFUND / STUCK_SOFT_REFUND ), this endpoint returns 403 Forbidden with an actionable message — the results are not retrievable, so submit the request again. If it was refunded because there was no deliverable result ( SEARCH_NO_RESULTS / NO_EMAILS_FOUND ), it returns 200 with an empty page.',
	},
	'exports.resendWebhook': {
		riskLevel: 'destructive',
		description:
			'Free. Re-sends the completion webhook for a trackId to the URL you specify — use it when the initial delivery (auto-retried 3×) failed or you need to notify a different URL. Resends the webhook notification for a given trackId to the specified webhook URL. All emails (SMTP & CATCH_ALL) returned by the API are verified in real time by BounceBan . Returns a structured WebhookDeliveryResult : delivered tells you whether your webhook accepted the delivery (HTTP 2xx) and webhook.status echoes the status your endpoint returned. A rejected or unreachable webhook still returns 200 with delivered: false — inspect those fields rather than the HTTP status. A failure on our side likewise returns 200 with delivered: false and fault: SERVICE (contact support). If the submission was auto-refunded for non-delivery ( STUCK_HARD_REFUND / STUCK_SOFT_REFUND ) it returns 403 and is not retrievable — resubmit. If it was fully refunded with no deliverable result ( SEARCH_NO_RESULTS / NO_EMAILS_FOUND ), the re-delivered webhook carries the full-refund payload. The header Content-Type: application/json must be included in the request.',
	},
	'exports.start': {
		riskLevel: 'destructive',
		description:
			'Start an asynchronous export and return its track ID. Up to 10,000 people per job. Each person costs 0.5 credits and a found valid email adds 0.5 credits, up to 10,000 credits. Provide a public HTTPS callback and poll exports.getStatus.',
	},
	'jobs.search': {
		riskLevel: 'destructive',
		description:
			'Find hiring companies by their job posts and company filters. Costs 0.1 credits per result. The request accepts a maximum of 100 results per page, with at most 10,000 results reachable by paging.',
	},
	'lists.save': {
		riskLevel: 'destructive',
		description:
			'Create a list or update an existing list by ID. A call can overwrite its values, so it requires approval. Lists are free.',
	},
	'people.analyzePersonality': {
		riskLevel: 'read',
		description:
			'Get AI Ark’s personality profile for one LinkedIn profile URL. Costs four credits per request.',
	},
	'people.enrich': {
		riskLevel: 'read',
		description:
			'Find and verify an email for one person by AI Ark ID or LinkedIn URL. Costs one credit if an email is found.',
	},
	'people.enrichForClay': {
		riskLevel: 'read',
		description:
			'Use the Clay response envelope to find one person by AI Ark ID or LinkedIn URL. The envelope carries null data when no person matches. A verified email costs one credit.',
	},
	'people.preview': {
		riskLevel: 'read',
		description:
			'Preview a matching people page with the total count. Each page costs one credit regardless of results. Returned records do not include contact points.',
	},
	'people.reverseLookup': {
		riskLevel: 'read',
		description:
			'Find one person from an email address or a mobile number. Costs 0.5 credits per request.',
	},
	'people.search': {
		riskLevel: 'destructive',
		description:
			'Search for people by contact or company filters. Costs 0.5 credits per returned person. Page with page and size. A track ID can submit one email job before it expires in six hours. The request accepts a maximum of 100 results per page, with at most 10,000 results reachable by paging.',
	},
	'phones.find': {
		riskLevel: 'destructive',
		description:
			'Find mobile numbers from a LinkedIn URL or a company domain and full name. Each number found costs five credits. A miss is free.',
	},
	'phones.findForClay': {
		riskLevel: 'destructive',
		description:
			'Find mobile numbers with the Clay response envelope. Each number found costs five credits. No match returns a successful HTTP response with null data.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof aiarkEndpointsNested>;
