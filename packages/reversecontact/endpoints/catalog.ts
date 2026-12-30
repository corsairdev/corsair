// Generated with endpoints/operation-types.ts from Reversecontact's OpenAPI spec:
// one entry per operation in reversecontact-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { reversecontactSchemaEntry } from './openapi-schema';
import { createReversecontactOperation as op } from './operations';

export const reversecontactEndpointsNested = {
	companies: {
		checkProfile: op('companies.checkProfile'),
		count: op('companies.count'),
		enrich: op('companies.enrich'),
		getProfile: op('companies.getProfile'),
		getSearchFields: op('companies.getSearchFields'),
		search: op('companies.search'),
		searchByPrompt: op('companies.searchByPrompt'),
		startLiveProfile: op('companies.startLiveProfile'),
	},
	contacts: {
		startEmailSearch: op('contacts.startEmailSearch'),
		startEmailVerification: op('contacts.startEmailVerification'),
		startPhoneSearch: op('contacts.startPhoneSearch'),
	},
	credits: {
		getUsage: op('credits.getUsage'),
	},
	feedback: {
		send: op('feedback.send'),
	},
	lists: {
		addMembers: op('lists.addMembers'),
		cancelImport: op('lists.cancelImport'),
		create: op('lists.create'),
		exportFile: op('lists.exportFile'),
		get: op('lists.get'),
		getImport: op('lists.getImport'),
		list: op('lists.list'),
		listMembers: op('lists.listMembers'),
		remove: op('lists.remove'),
		removeMembers: op('lists.removeMembers'),
		startImport: op('lists.startImport'),
	},
	lookups: {
		getResult: op('lookups.getResult'),
	},
	people: {
		autocomplete: op('people.autocomplete'),
		checkProfile: op('people.checkProfile'),
		count: op('people.count'),
		enrich: op('people.enrich'),
		findSimilar: op('people.findSimilar'),
		getProfile: op('people.getProfile'),
		getSearchFields: op('people.getSearchFields'),
		search: op('people.search'),
		searchByPrompt: op('people.searchByPrompt'),
		startLiveProfile: op('people.startLiveProfile'),
	},
	tasks: {
		cancel: op('tasks.cancel'),
		downloadResults: op('tasks.downloadResults'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		listRows: op('tasks.listRows'),
		startEnrichment: op('tasks.startEnrichment'),
	},
} as const;

export const reversecontactEndpointSchemas = {
	'companies.checkProfile': reversecontactSchemaEntry('companies.checkProfile'),
	'companies.count': reversecontactSchemaEntry('companies.count'),
	'companies.enrich': reversecontactSchemaEntry('companies.enrich'),
	'companies.getProfile': reversecontactSchemaEntry('companies.getProfile'),
	'companies.getSearchFields': reversecontactSchemaEntry(
		'companies.getSearchFields',
	),
	'companies.search': reversecontactSchemaEntry('companies.search'),
	'companies.searchByPrompt': reversecontactSchemaEntry(
		'companies.searchByPrompt',
	),
	'companies.startLiveProfile': reversecontactSchemaEntry(
		'companies.startLiveProfile',
	),
	'contacts.startEmailSearch': reversecontactSchemaEntry(
		'contacts.startEmailSearch',
	),
	'contacts.startEmailVerification': reversecontactSchemaEntry(
		'contacts.startEmailVerification',
	),
	'contacts.startPhoneSearch': reversecontactSchemaEntry(
		'contacts.startPhoneSearch',
	),
	'credits.getUsage': reversecontactSchemaEntry('credits.getUsage'),
	'feedback.send': reversecontactSchemaEntry('feedback.send'),
	'lists.addMembers': reversecontactSchemaEntry('lists.addMembers'),
	'lists.cancelImport': reversecontactSchemaEntry('lists.cancelImport'),
	'lists.create': reversecontactSchemaEntry('lists.create'),
	'lists.exportFile': reversecontactSchemaEntry('lists.exportFile'),
	'lists.get': reversecontactSchemaEntry('lists.get'),
	'lists.getImport': reversecontactSchemaEntry('lists.getImport'),
	'lists.list': reversecontactSchemaEntry('lists.list'),
	'lists.listMembers': reversecontactSchemaEntry('lists.listMembers'),
	'lists.remove': reversecontactSchemaEntry('lists.remove'),
	'lists.removeMembers': reversecontactSchemaEntry('lists.removeMembers'),
	'lists.startImport': reversecontactSchemaEntry('lists.startImport'),
	'lookups.getResult': reversecontactSchemaEntry('lookups.getResult'),
	'people.autocomplete': reversecontactSchemaEntry('people.autocomplete'),
	'people.checkProfile': reversecontactSchemaEntry('people.checkProfile'),
	'people.count': reversecontactSchemaEntry('people.count'),
	'people.enrich': reversecontactSchemaEntry('people.enrich'),
	'people.findSimilar': reversecontactSchemaEntry('people.findSimilar'),
	'people.getProfile': reversecontactSchemaEntry('people.getProfile'),
	'people.getSearchFields': reversecontactSchemaEntry('people.getSearchFields'),
	'people.search': reversecontactSchemaEntry('people.search'),
	'people.searchByPrompt': reversecontactSchemaEntry('people.searchByPrompt'),
	'people.startLiveProfile': reversecontactSchemaEntry(
		'people.startLiveProfile',
	),
	'tasks.cancel': reversecontactSchemaEntry('tasks.cancel'),
	'tasks.downloadResults': reversecontactSchemaEntry('tasks.downloadResults'),
	'tasks.get': reversecontactSchemaEntry('tasks.get'),
	'tasks.list': reversecontactSchemaEntry('tasks.list'),
	'tasks.listRows': reversecontactSchemaEntry('tasks.listRows'),
	'tasks.startEnrichment': reversecontactSchemaEntry('tasks.startEnrichment'),
} satisfies RequiredPluginEndpointSchemas<typeof reversecontactEndpointsNested>;

export const reversecontactEndpointMeta = {
	'companies.checkProfile': {
		riskLevel: 'read',
		description:
			'Checks whether a company profile exists and when it was last updated, without returning the full profile. Credits: 0 on a paid plan. On the Free plan, 1 when the company is found, 0 when it is not. The call needs 1 credit on the balance (402 INSUFFICIENT_CREDITS below that). Free on a paid plan. On the Free plan, 1 credit when the company is found, 0 when it is not.',
	},
	'companies.count': {
		riskLevel: 'read',
		description:
			'Count organizations matching the same filters as Organization Search without returning profiles. Credits: 0 on a paid plan, 1 per count on the Free plan. Free on a paid plan. 1 credit per count on the Free plan.',
	},
	'companies.enrich': {
		riskLevel: 'read',
		description:
			'Synchronously resolves a company from a domain. Returns the full profile of the matched company nested under data.company, with data.isFullProfile telling whether the full profile could be assembled. Credits: 5 when a company is found, full profile included. 404 is free. 5 credits when a company is found, full profile included. A 404 is free.',
	},
	'companies.getProfile': {
		riskLevel: 'read',
		description:
			'Retrieves a full company profile from cache using a Social URL or Reverse Contact company id. Credits: 1 on cache hit, 0 within the daily cached allowance of a paid plan. 0 on 404 cache miss. 1 credit when the company is found in saved data. Free within the daily cached allowance of a paid plan. A 404 is free.',
	},
	'companies.getSearchFields': {
		riskLevel: 'read',
		description:
			'Returns metadata for every filter accepted by organization search. Credits: 0 (free). Free.',
	},
	'companies.search': {
		riskLevel: 'destructive',
		description:
			'Search the Reverse Contact database for organizations matching filters (AND-combined) and return full organization profiles. Pass metadata.nextCursor back as cursor for the next page. perPage defaults to 25 and is capped at 100. Results are at data.data and cursor metadata at data.metadata. Filters are strictly validated: unknown fields, blank values and values outside a closed vocabulary return 422 with the offending field and suggestions, and cost 0 credits. Credits: 1 per organization delivered, 0 within the daily cached allowance of a paid plan. A page with no organization costs 0. 1 credit per company delivered. Free within the daily cached allowance of a paid plan. A page with no company is free.',
	},
	'companies.searchByPrompt': {
		riskLevel: 'destructive',
		description:
			'Describe the organizations to find in plain language: the prompt is read into Organization Search filters, then the matching full organization profiles are returned as an Organization Search page. The filters applied and anything the prompt asked for that no filter covers are returned at data.interpretation. Pass metadata.nextCursor back as cursor with the same prompt for the next page: a prompt keeps the filters it was read into for 24 hours, so every page runs on the same filters. Send filters only through the prompt; to set them explicitly, use /v2/search/companies. A prompt no filter can be read from returns 422 NO_FILTERS_INTERPRETED and costs 0 credits. Credits: 1 per request for the search itself, even when no organization matches, plus 1 per organization delivered. A prompt refused before the search costs 0. 1 credit per request for the search, even when no company matches, plus 1 credit per company delivered. Outside the daily cached allowance.',
	},
	'companies.startLiveProfile': {
		riskLevel: 'destructive',
		description:
			'Triggers a fresh scrape of a company profile from either a Social URL or Reverse Contact company id. Provide exactly one; replies immediately with a webhookId. Retrieve the result via GET /v2/webhooks/{webhookId} or an optional webhookUrl callback. Credits: 3 (live), debited when the task is created and kept when the company is not found (company-not-found). 3 credits, taken when the task is created and kept when the company is not found (`company-not-found`).',
	},
	'contacts.startEmailSearch': {
		riskLevel: 'destructive',
		description:
			'Asynchronously finds email addresses from a Social profile URL, a Reverse Contact person id (prs_...), or a person name with company domain. emailType chooses professional (default), personal, or either. The request is acknowledged with data.webhookId and data.pollUrl. Poll GET /v2/webhooks/{webhookId} for the email array in data.result, or receive it on the optional webhookUrl callback. Credits: billed on the emails found, not on emailType: 10 for a professional email, 30 for a personal one, so an any lookup costs 10, 30 or 40 (40 only when it finds both); 0 when no email is found. The request debits 10 (30 for personal and any) and the result settles the difference. 10 credits when a professional email is found, 30 for a personal one, 40 when an any lookup finds both. Taken when the task is created and settled on what is found: a lookup that finds no email is refunded.',
	},
	'contacts.startEmailVerification': {
		riskLevel: 'destructive',
		description:
			'Asynchronously checks whether an email address can receive mail and returns valid, risky, invalid or unknown. The request is acknowledged with data.webhookId and data.pollUrl. Poll GET /v2/webhooks/{webhookId} for the verdict in data.result (ContactEmailVerifyResult), or receive it on the optional webhookUrl callback. Credits: 3 per verdict, whatever it says, an invalid address included. A check that fails is refunded. 3 credits per verdict, an invalid address included. A check that fails before its verdict is refunded.',
	},
	'contacts.startPhoneSearch': {
		riskLevel: 'destructive',
		description:
			'Asynchronously finds phone numbers from a Social profile URL, a Reverse Contact person id (prs_...), or a person name with company domain. The request is acknowledged with data.webhookId and data.pollUrl. Poll GET /v2/webhooks/{webhookId} for the phone array in data.result, or receive it on the optional webhookUrl callback. Credits: 100 when a phone number is found, 0 when no phone number is found. Enabled by default; the endpoint returns 410 for a workspace without phone finding access. 100 credits when a phone number is found. Taken when the task is created: a lookup that finds no number is refunded.',
	},
	'credits.getUsage': {
		riskLevel: 'read',
		description:
			'Returns workspace credit balance and rate limit status. For plans with cached allowances, data.cachedAllowance reports the daily allowance (day, allowance, used, billedResults, remaining, resetsAt and history). The optional historyDays query parameter selects 0 to 90 days of history and defaults to 30. Other plans return null for data. The balance and the rate limits are in the quotas block. Credits: 0 (free). Free.',
	},
	'feedback.send': {
		riskLevel: 'destructive',
		description:
			'Sends a product suggestion or problem report to the Reverse Contact support team. Replies reach the API key owner or the workspace owner. Optional requestId attaches server-side diagnostics for a request from the same workspace. Up to five new feedback or MCP support tickets per workspace per UTC day. Unavailable during a trial. An identical report from the same requester returns the existing ticket for 24 hours. Credits: 0 (free). Free.',
	},
	'lists.addMembers': {
		riskLevel: 'destructive',
		description:
			'Adds up to 1,000 Signals and answers when they are done, with one result per Signal in request order (results[]: added, already_present, not_found, refused, failed, not_reached). A person is found from a Social URL, an email, or a first and last name with a company. It reads saved data only: a new member is charged its identity price, 1 credit for a Social URL (0 within the daily cached allowance of a paid plan), 5 for an email or a name. A member already on the List is free and left as it is; a Signal no one matches is kept as Pending Intake, free. A Social URL not in saved data comes back not_found with reason not_in_database: to fetch it live, use the import (intake/signals) with live: true. One invalid Signal refuses the request with details.signalIndex. For more Signals, data families, a credit ceiling, a live fetch or a webhook, use the import (intake/signals). Free to call. It reads saved data only. Each new person costs 1 credit from a Social profile URL found in saved data (free within the daily cached allowance of a paid plan), 5 from an email or a name. Each new company costs 1 credit from a company page URL or a company id, 5 from a domain. A member already on the List or a Signal no one matches is free.',
	},
	'lists.cancelImport': {
		riskLevel: 'destructive',
		description:
			'Stops an import of this workspace, whichever key started it. Lines already in flight finish and are charged as usual; lines not started are never charged and read not_reached in the per-line results. Cancelling is final: replaying the import with the same operationId returns the cancelled operation, and a new run needs a new operationId. Cancelling a cancelled operation answers it again. The import webhookUrl receives the cancelled state. Credits: 0. Free. Lines that had not started are never charged.',
	},
	'lists.create': {
		riskLevel: 'write',
		description:
			'Creates a people or companies List (never mixed; 200 Lists per workspace, 1 on a trial). Send an Idempotency-Key header to retry safely: the same key returns the List the first request created instead of a second "Name (2)". Credits: 0. Free.',
	},
	'lists.exportFile': {
		riskLevel: 'read',
		description:
			'Downloads the List as the dashboard shows it, streamed: one row per line of the List, members and Not found rows (Pending Intake) mixed in the order they were added. format=csv (default) is the file the dashboard downloads: a member carries its stored data, where a value typed over a cell replaces the enriched one; a Not found row carries what was pasted or typed on it. fields chooses its columns. format=ndjson (JSON Lines) gives one ListExportLine per line: the row GET /v2/lists/{listId}/members returns, plus person (a persons List, in the /v2/enrich/persons shape), company (a companies List, or the Company details of a person member, in the /v2/enrich/companies shape), isFullProfile and customColumns. An NDJSON line carries every field: fields is refused with it (400 LIST_INVALID_INPUT). A workspace exports one List at a time: while one runs, another answers 429 LIST_EXPORT_IN_PROGRESS; 429 LIST_EXPORT_BUSY means the server is serving another workspace, retry after Retry-After. Credits: 0 (free). Free.',
	},
	'lists.get': {
		riskLevel: 'read',
		description:
			'Returns the List and one page of its rows: List Members (kind member) and Not found lines kept as Pending Intake (kind pending), ordered by added date. Pass nextCursor back as cursor, with the same kind, for the next page; a malformed cursor, or one sent with other filters, is refused with 400. Credits: 0. Free.',
	},
	'lists.getImport': {
		riskLevel: 'read',
		description:
			'Reads an operation started by an import (its pollUrl). While clientAction is poll, read again no sooner than pollAfterSeconds; with wait=N (0 to 20) the request is held and answers as soon as the operation settles, pauses or stops, or still running when the wait ends. completed means the data can be read. When it stops (clientAction resume), stopReason and nextStep say what to do. With rows=true, also returns one page of per-line results (index in the request, externalId, outcome, memberId); pass rows.nextCursor back as cursor for the next page, with perPage from 1 to 1000 (default 200). Free, also at a zero balance, and never counted against rate limits. Credits: 0. Free, also at a zero balance, and never counted against the rate limits.',
	},
	'lists.list': {
		riskLevel: 'read',
		description:
			'Returns the workspace Lists with their member and Pending Intake counts, newest first. A page holds 200 Lists by default, the most a workspace can have; pass nextCursor back as cursor for the next page. Credits: 0. Free.',
	},
	'lists.listMembers': {
		riskLevel: 'read',
		description:
			'Returns one page of List rows. Each row has kind member or pending (a Not found line kept as Pending Intake). Use kind=members for List Members only, kind=pending for Pending Intake only, or kind=all to mix both by added date. Pass nextCursor back as cursor, with the same filters, for the next page. With externalId, returns the members carrying that identifier of yours, paged the same way. Credits: 0. Free.',
	},
	'lists.remove': {
		riskLevel: 'destructive',
		description:
			'Deletes the List, its members, their stored data and its Pending Intake. Credits: 0. Free.',
	},
	'lists.removeMembers': {
		riskLevel: 'destructive',
		description:
			'Removes List Members and their stored data, and/or dismisses Pending Intake rows. Removing members never dismisses Pending Intake unless pendingIds are given. Credits: 0. Free.',
	},
	'lists.startImport': {
		riskLevel: 'destructive',
		description:
			'Queues up to 25,000 Signals (or a public CSV / Google Sheet URL) as one operation and answers at once with operationId and pollUrl. Each line is identified like an add, from saved data; with live: true, a Social URL not in saved data is fetched live (3 credits, charged only when it becomes a new member; not found or failed costs 0). With families, the data you ask for (profile, company, contact_email, contact_phone) is then fetched for each member, new or already on the List. Data a member already holds is not bought again. Above 25 credits of worst-case estimate, a request with families needs maxCredits, the most it may spend: the operation stops at that ceiling (stopReason max_credits) and can be resumed with a higher one. With webhookUrl (public HTTPS), that URL receives one POST each time the operation stops moving (completed, stopped, cancelled); the event carries no member data, read the operation at its pollUrl. Lines naming the same identity with the same externalId are deduplicated. Replaying with the same operationId returns the same operation and never charges twice. To stop it, cancel it (operations/{operationId}/cancel): cancelling is final, a new run needs a new operationId. Free to queue. Each new member costs its identity price (1 credit from a Social URL in saved data, 3 when it is read live, 5 from an email, a name or a domain). Each data family you ask for costs what its endpoint costs, up to your maxCredits.',
	},
	'lookups.getResult': {
		riskLevel: 'read',
		description:
			'Returns the status and result of an async task created by the live or contact endpoints. When status is succeeded, data.result contains the task result. With wait=N (0 to 20), the request is held up to N seconds while the task is running and answers as soon as the result is ready; it may also answer earlier with the task still in progress. While the task is not finished, the response carries Retry-After: 2; poll again no sooner than that. Credits: 0 (free). Does not increment per-minute rate limit counters. Free, and not counted in the per-minute rate limit.',
	},
	'people.autocomplete': {
		riskLevel: 'read',
		description:
			'Returns the values of a People Search filter that complete what someone has typed, best first, to build a search box in your own product. skills, languages, positionTitle, currentPositionTitle, companyName, currentCompanyName, schoolName, city and region are read from the profiles: the values that start with the query, most common first. industry, countryCode and area come from closed lists: a code typed whole comes first (FR, DE, DACH), then a name equal to the query, a name starting with it, and a name each of whose words starts one typed word (dev for Software Development). Job titles and company names answer from 3 characters, the other fields read from the profiles from 2, the closed lists from 1: a shorter query returns 422. Send value in the filter and show label. Credits: 0 (free). Free.',
	},
	'people.checkProfile': {
		riskLevel: 'read',
		description:
			'Checks whether a person profile exists and when it was last updated, without returning the full profile. Credits: 0 on a paid plan. On the Free plan, 1 when the profile is found, 0 when it is not. The call needs 1 credit on the balance (402 INSUFFICIENT_CREDITS below that). Free on a paid plan. On the Free plan, 1 credit when the profile is found, 0 when it is not.',
	},
	'people.count': {
		riskLevel: 'read',
		description:
			'Count profiles matching the same filters as People Search without returning profiles. Credits: 0 on a paid plan, 1 per count on the Free plan. Free on a paid plan. 1 credit per count on the Free plan.',
	},
	'people.enrich': {
		riskLevel: 'read',
		description:
			'Synchronously resolves a person from any combination of email, first name, last name, and company domain/name. Returns the full profile of the matched person nested under data.person, with the full profiles of the alternative candidates under data.alternativePersons and data.isFullProfile telling whether the full profile could be assembled. Credits: 5 when a person is found, full profile included. 404 is free. 5 credits when a person is found, full profile included. A 404 is free.',
	},
	'people.findSimilar': {
		riskLevel: 'destructive',
		description:
			'Find the people who look like one seed profile, given by Social profile URL or Reverse Contact person id. The search is built from the seed: its current function and sub-function, seniority and location. The seed is never among the results. Returns full profiles as a People Search page: results at data.data and cursor metadata at data.metadata. Pass metadata.nextCursor back as cursor with the same seed for the next page. Search filters are refused with 422 LOOKALIKE_FILTERS_NOT_SUPPORTED and cost 0 credits. A seed not yet in the search index returns 404 and costs 0 credits. Credits: 1 per profile delivered. A page with no profile costs 0. 1 credit per profile delivered, outside the daily cached allowance. A page with no profile is free.',
	},
	'people.getProfile': {
		riskLevel: 'read',
		description:
			'Retrieves a full person profile from cache using a Social URL or Reverse Contact person id. Credits: 1 on cache hit, 0 within the daily cached allowance of a paid plan. 0 on 404 cache miss. 1 credit when the profile is found in saved data. Free within the daily cached allowance of a paid plan. A 404 is free.',
	},
	'people.getSearchFields': {
		riskLevel: 'read',
		description:
			'Returns metadata for every filter accepted by people search. Credits: 0 (free). Free.',
	},
	'people.search': {
		riskLevel: 'destructive',
		description:
			'Search the Reverse Contact database for people matching filters (AND-combined) and return full profiles. Pass metadata.nextCursor back as cursor for the next page. perPage defaults to 25 and is capped at 100. Results are at data.data and cursor metadata at data.metadata. Filters are strictly validated: unknown fields, blank values and values outside a closed vocabulary return 422 with the offending field and suggestions, and cost 0 credits. Credits: 1 per profile delivered after privacy filtering, 0 within the daily cached allowance of a paid plan. Zero results are free. 1 credit per profile delivered. Free within the daily cached allowance of a paid plan. A page with no profile is free.',
	},
	'people.searchByPrompt': {
		riskLevel: 'destructive',
		description:
			'Describe the people to find in plain language: the prompt is read into People Search filters, then the matching full profiles are returned as a People Search page. The filters applied and anything the prompt asked for that no filter covers are returned at data.interpretation. Pass metadata.nextCursor back as cursor with the same prompt for the next page: a prompt keeps the filters it was read into for 24 hours, so every page runs on the same filters. A cursor sent with filters other than the ones that produced it returns 400 and costs 0 credits. Send filters only through the prompt; to set them explicitly, use /v2/search/people. A prompt no filter can be read from returns 422 NO_FILTERS_INTERPRETED and costs 0 credits. Credits: 1 per request for the search itself, even when no profile matches, plus 1 per profile delivered. A prompt refused before the search costs 0. 1 credit per request for the search, even when no profile matches, plus 1 credit per profile delivered. Outside the daily cached allowance.',
	},
	'people.startLiveProfile': {
		riskLevel: 'destructive',
		description:
			'Triggers a fresh scrape of a person profile from either a Social URL or Reverse Contact person id. Provide exactly one; replies immediately with a webhookId. Retrieve the result via GET /v2/webhooks/{webhookId} or an optional webhookUrl callback. Credits: 3 (live), debited when the task is created and kept when the profile is not found (person-not-found). 3 credits, taken when the task is created and kept when the profile is not found (`person-not-found`).',
	},
	'tasks.cancel': {
		riskLevel: 'destructive',
		description:
			'Stops a task an API key or an AI assistant started; a task a person started is stopped in the dashboard (403 TASK_STARTED_BY_A_PERSON). Items already in flight may finish and settle; items not started are never charged and read skipped. Final: idempotent on a cancelled task; a task that already ended answers 409 TASK_NOT_CANCELLABLE. Credits: 0. Free. Items that had not started are never charged.',
	},
	'tasks.downloadResults': {
		riskLevel: 'read',
		description:
			'The results of an enrich_persons task, one per item, in the order sent, streamed. format=csv (default) is the file the dashboard downloads: your columns come first (linkedinUrl, email, firstName, lastName, companyDomain, companyName, externalId), then rc_status and rc_message (what happened, with the credits it cost), the finder columns the task asked for (rc_email, rc_phone and their status), and the rc_ person columns (only rc_linkedin_url when the task did not ask for the profile). format=ndjson (JSON Lines) gives one TaskResultLine per line: the same outcome, typed, with the person in the /v2/enrich/persons shape. The file exists once the task is completed or cancelled, when links.results is set: before, 409 TASK_RESULTS_NOT_READY. A task stored before NDJSON existed has its CSV only: 409 TASK_RESULTS_FORMAT_UNAVAILABLE. Once the file retention period has passed since the task ended, the results are deleted: then 410 TASK_RESULTS_EXPIRED, and resultsExpiredAt on the task says when. A cancelled task still finishes the items it had started: each reads running until it ends, within the hour, and the file downloaded after that gives its outcome. Credits: 0 (free). Free, also at a zero balance.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Reads one task. With wait=N (0 to 20), the request is held while the task is queued or running and answers as soon as it settles or pauses; it may also answer earlier with the task still running. While the task moves, the response carries Retry-After: 2; read it again no sooner than that. Credits: 0 (free). Does not increment per-minute rate limit counters. Free, also at a zero balance, and never counted against the rate limits.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Every background task of the workspace the key may read, newest first, whoever started it: Bulk enrich tasks, List imports and enrichments, Search exports. Pass nextCursor back as cursor for the next page. Credits: 0. Free.',
	},
	'tasks.listRows': {
		riskLevel: 'read',
		description:
			'The results of an enrich_persons task in the order sent, one TaskResultLine per item, as in the NDJSON file, readable from the start of the run. While the task runs, a page stops at the first item not finished: items is empty, with Retry-After, while the next one runs, and a cursor never skips an item. A cancelled task still finishes the items it had started, within the hour: a page waits for them the same way. Pass nextCursor back as cursor; it is null once nothing more will come. A page can hold fewer items than limit (at most 100, 2 MB of JSON). A cursor keeps working once the task settles. A task stored before reading by page existed: 409 TASK_RESULTS_FORMAT_UNAVAILABLE, its CSV stays available at /v2/tasks/{taskId}/results. Results deleted at the end of the file retention period: 410 TASK_RESULTS_EXPIRED. Too many pages read at once: 429 TASK_ROWS_BUSY, retry after Retry-After. Credits: 0 (free). Free, also at a zero balance. Each page counts toward the rate limits.',
	},
	'tasks.startEnrichment': {
		riskLevel: 'destructive',
		description:
			'Enriches up to 25,000 people in one call. Each item is what /v2/enrich/persons (email, or name with a company) or /v2/fetch/persons (LinkedIn URL) takes, priced like it. The credits of every item are reserved at once, up to the balance (items past it read insufficient_credits and cost nothing), and given back for what is not found. Duplicates of an earlier item are enriched once and cost nothing. Answers 202 at once with the task: follow it at links.self (wait=N holds the request until it settles), or pass webhookUrl to receive one POST when it settles; once it is completed or cancelled, links.results gives the results CSV, one row per item in the order sent. families adds the contact finders (contact_email, contact_phone) and needs their permission; emailType chooses the kind of email. families ["check"] runs the free /v2/fetch/persons/check on each item that has a LinkedIn URL instead: is the profile in the database, when was it last updated, how much of it is there. It runs alone (not with another family, not with live or liveIfOlderThanDays), costs what the unit check costs: nothing on a paid plan, 1 credit per profile found on the Free plan. Items without a LinkedIn URL read skipped. liveIfOlderThanDays, a live mode of its own that needs no live: true, decides per LinkedIn URL item: a profile our database updated less than that many days ago is returned from the database at the /v2/fetch/persons price (1 credit, 0 within the daily cached allowance of a paid plan), any other (older, undated or not in the database) is scraped live (3 credits). The date compared is the lastUpdate of /v2/fetch/persons/check, so a free check task (families: ["check"]) shows beforehand which items would go live. Every URL item is reserved at the live price and the difference is given back when the task settles. The results add an rc_source column (cache or live, source in NDJSON), and rc_update_date gives the date of every profile. Items with an email or a name are not affected. A field the body or an item does not define is refused with 422 UNKNOWN_FIELD (the field, the one it most likely stands for, the accepted fields), never ignored: the task would otherwise run without it. An API key with credit limits must hold the whole reservation: a task that would take it over its daily, monthly or total limit is refused with KEY_CREDIT_LIMIT_REACHED before anything is reserved, and a started task counts against the key what it reserved, then only what it spent once it settles. The open tasks of a workspace (queued, running or paused, Bulk Import files of the app included) hold at most 50,000 items in all, in at most 50 tasks: two full tasks side by side. Past either limit the request is refused with 429 BULK_TASK_LIMIT_REACHED before anything is reserved (error.details: limit, openTasks, openItems, maxOpenTasks, maxOpenItems, items, retryAfter): send it again once a task has settled, or cancel one. Tasks open at once share the per-minute limit, so they do not finish sooner than one after the other. Following a task, cancelling it and downloading its results stay open at a zero balance. Credits: the unit price of each item, as /v2/enrich/persons, /v2/fetch/persons and /v2/contact/*. The request itself is free. Free to send. Each item costs what its unit call costs (1 credit for a profile from a Social URL in saved data, 3 read live, 5 from an email or a name, 10 for a professional email, 100 for a phone number), reserved when the task is created and refunded for what is not found.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof reversecontactEndpointsNested
>;
