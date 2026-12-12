// Generated with endpoints/operation-types.ts from Autobound's OpenAPI spec:
// one entry per operation in autobound-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { autoboundSchemaEntry } from './openapi-schema';
import { createAutoboundOperation as op } from './operations';

export const autoboundEndpointsNested = {
	account: {
		get: op('account.get'),
		getRateLimit: op('account.getRateLimit'),
		getStats: op('account.getStats'),
		listFilters: op('account.listFilters'),
	},
	alerts: {
		create: op('alerts.create'),
		delete: op('alerts.delete'),
		get: op('alerts.get'),
		list: op('alerts.list'),
		listRuns: op('alerts.listRuns'),
		listSignalOptions: op('alerts.listSignalOptions'),
		listSignals: op('alerts.listSignals'),
		preview: op('alerts.preview'),
		update: op('alerts.update'),
	},
	buyerIntent: {
		downloadExport: op('buyerIntent.downloadExport'),
		exportCompanies: op('buyerIntent.exportCompanies'),
		exportContacts: op('buyerIntent.exportContacts'),
		getCompanyTimeline: op('buyerIntent.getCompanyTimeline'),
		getExport: op('buyerIntent.getExport'),
		listFilters: op('buyerIntent.listFilters'),
		listTopics: op('buyerIntent.listTopics'),
		searchCompanies: op('buyerIntent.searchCompanies'),
		searchContacts: op('buyerIntent.searchContacts'),
	},
	companies: {
		countSearch: op('companies.countSearch'),
		enrich: op('companies.enrich'),
		previewSearch: op('companies.previewSearch'),
		search: op('companies.search'),
	},
	contacts: {
		countSearch: op('contacts.countSearch'),
		enrich: op('contacts.enrich'),
		previewSearch: op('contacts.previewSearch'),
		search: op('contacts.search'),
	},
	credits: {
		get: op('credits.get'),
		listCosts: op('credits.listCosts'),
	},
	emails: {
		verify: op('emails.verify'),
		verifyMany: op('emails.verifyMany'),
	},
	monitoring: {
		add: op('monitoring.add'),
	},
	requestLogs: {
		list: op('requestLogs.list'),
	},
	service: {
		getHealth: op('service.getHealth'),
	},
	signals: {
		get: op('signals.get'),
		getTypeHistory: op('signals.getTypeHistory'),
		listFieldValues: op('signals.listFieldValues'),
		listFields: op('signals.listFields'),
		listTypes: op('signals.listTypes'),
	},
} as const;

export const autoboundEndpointSchemas = {
	'account.get': autoboundSchemaEntry('account.get'),
	'account.getRateLimit': autoboundSchemaEntry('account.getRateLimit'),
	'account.getStats': autoboundSchemaEntry('account.getStats'),
	'account.listFilters': autoboundSchemaEntry('account.listFilters'),
	'alerts.create': autoboundSchemaEntry('alerts.create'),
	'alerts.delete': autoboundSchemaEntry('alerts.delete'),
	'alerts.get': autoboundSchemaEntry('alerts.get'),
	'alerts.list': autoboundSchemaEntry('alerts.list'),
	'alerts.listRuns': autoboundSchemaEntry('alerts.listRuns'),
	'alerts.listSignalOptions': autoboundSchemaEntry('alerts.listSignalOptions'),
	'alerts.listSignals': autoboundSchemaEntry('alerts.listSignals'),
	'alerts.preview': autoboundSchemaEntry('alerts.preview'),
	'alerts.update': autoboundSchemaEntry('alerts.update'),
	'buyerIntent.downloadExport': autoboundSchemaEntry(
		'buyerIntent.downloadExport',
	),
	'buyerIntent.exportCompanies': autoboundSchemaEntry(
		'buyerIntent.exportCompanies',
	),
	'buyerIntent.exportContacts': autoboundSchemaEntry(
		'buyerIntent.exportContacts',
	),
	'buyerIntent.getCompanyTimeline': autoboundSchemaEntry(
		'buyerIntent.getCompanyTimeline',
	),
	'buyerIntent.getExport': autoboundSchemaEntry('buyerIntent.getExport'),
	'buyerIntent.listFilters': autoboundSchemaEntry('buyerIntent.listFilters'),
	'buyerIntent.listTopics': autoboundSchemaEntry('buyerIntent.listTopics'),
	'buyerIntent.searchCompanies': autoboundSchemaEntry(
		'buyerIntent.searchCompanies',
	),
	'buyerIntent.searchContacts': autoboundSchemaEntry(
		'buyerIntent.searchContacts',
	),
	'companies.countSearch': autoboundSchemaEntry('companies.countSearch'),
	'companies.enrich': autoboundSchemaEntry('companies.enrich'),
	'companies.previewSearch': autoboundSchemaEntry('companies.previewSearch'),
	'companies.search': autoboundSchemaEntry('companies.search'),
	'contacts.countSearch': autoboundSchemaEntry('contacts.countSearch'),
	'contacts.enrich': autoboundSchemaEntry('contacts.enrich'),
	'contacts.previewSearch': autoboundSchemaEntry('contacts.previewSearch'),
	'contacts.search': autoboundSchemaEntry('contacts.search'),
	'credits.get': autoboundSchemaEntry('credits.get'),
	'credits.listCosts': autoboundSchemaEntry('credits.listCosts'),
	'emails.verify': autoboundSchemaEntry('emails.verify'),
	'emails.verifyMany': autoboundSchemaEntry('emails.verifyMany'),
	'monitoring.add': autoboundSchemaEntry('monitoring.add'),
	'requestLogs.list': autoboundSchemaEntry('requestLogs.list'),
	'service.getHealth': autoboundSchemaEntry('service.getHealth'),
	'signals.get': autoboundSchemaEntry('signals.get'),
	'signals.getTypeHistory': autoboundSchemaEntry('signals.getTypeHistory'),
	'signals.listFieldValues': autoboundSchemaEntry('signals.listFieldValues'),
	'signals.listFields': autoboundSchemaEntry('signals.listFields'),
	'signals.listTypes': autoboundSchemaEntry('signals.listTypes'),
} satisfies RequiredPluginEndpointSchemas<typeof autoboundEndpointsNested>;

export const autoboundEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			"Returns your account details including name, rate limit, and current credit balance. For the full per-endpoint cost table, see `GET /v1/credits`. A plan workspace (for example an AppSumo tier) also gets `plan` (`name`, `tier`), and `rate_limit` is the plan's limit. The monthly plan credits and their split are on `GET /v1/credits`. Credit cost: free.",
	},
	'account.getRateLimit': {
		riskLevel: 'read',
		description:
			'How many requests your account has made in the current rate-limit window (one minute), and the limit. The count is the one the rate limiter uses, shared by all keys of the account (all members of a plan workspace). This call is not counted against your rate limit, and it works when you are over the limit (`remaining` is then `0`). It returns `503` when the count cannot be read. Treat that as "not known". Credit cost: free.',
	},
	'account.getStats': {
		riskLevel: 'read',
		description:
			'Aggregate signal counts by type, total corpus size, and last-ingested-at timestamp. Credit cost: free.',
	},
	'account.listFilters': {
		riskLevel: 'read',
		description:
			'Returns every closed-list entity filter in one place: the accepted values, the match semantics, and which endpoints accept it (`applies_to`). This is the endpoint the `invalid_filter_value` 400 bodies point at (`valid_values_endpoint: "/v1/filters"`). - `industries` — case-insensitive substring match ("Software" matches "Software Development"); a value matching zero labels returns 400 with did-you-mean suggestions. Search endpoints take `industries` (array); buyer-intent endpoints take singular `industry`. - `seniority` / `department` — exact after normalization (common synonyms like "C-Suite" → `Cxo`, "VP" → `Vp` are accepted). - `country` — ISO 3166-1 alpha-2 codes; full country names are accepted and normalized. Buyer-intent contact endpoints only. - `search_country` — the company HQ country codes for the `country` / `company_country` params of companies and contacts search (ISO 3166-1 alpha-2 plus XK). Present only for workspaces where the search country filter is on (rolling out by workspace). - `ticker` — the stock ticker lookup of companies enrich and search (`ticker` + optional `exchange`; `exchanges` lists the accepted exchange codes and MICs). Present only for workspaces where the ticker lookup is on (rolling out by workspace). - `revenue_buckets` / `size_buckets` / `company_size_buckets` — ordered bucket labels (the two size vocabularies differ between the contact- and company-intent datasets). - `signal_subtypes` and `topic_ids` are large open catalogs — the response points at their dedicated discovery endpoints. `GET /v1/buyer-intent/filters` remains as the buyer-intent-shaped alias (it additionally carries the intent topic category tree). Never returns 5xx for a cold vocabulary: an industries list that has not loaded yet is served as an empty array, and an unloaded country catalog omits its `values` with a "still loading" note. Credit cost: free.',
	},
	'alerts.create': {
		riskLevel: 'destructive',
		description:
			'Watch companies or people for new signals. Autobound checks on the schedule you pick and sends only the signals it has not sent before. The same alert shows on the portal Alerts page, and back. What to watch (`target.kind`): - `domains`: up to 2,000 company domains. Company signals by default; pick people signals in `choices` to also watch people at those companies. - `saved_companies` / `saved_contacts`: the records your workspace saved. - `any` / `any_contacts`: every company or every person that matches `filters`. These need at least one filter (400 without one). - `hubspot_list`: a list in your connected HubSpot. Each send reads the list and watches its companies by website domain. Which signals (`choices`): ids from `GET /v1/alerts/signal-options`, or `type:<signal_type>` / `sub:<signal_type>:<subtype>`. Empty = every signal. At most 60 choices and 25 subtypes for companies or for people. `filters.signalFilters` (behind a flag) filters on the data of each signal, like the search\'s `signal_filters`; every pick must have the field, and the schedule must fit the days these filters read (see `AlertFilters`). Without the flag they are refused (400). Where it goes (`channels`, at least one on): email, Slack, HubSpot (a note on the company or person, and an optional task), or the pull API (`GET /v1/alerts/{id}/signals`). The pull API works for every alert. Email limits: up to 10 addresses per alert. Across all its alerts, a workspace can email 25 different addresses outside its team (workspace members do not count); a save that adds the 26th is a 400. A workspace gets at most 500 alert emails a day; signals over the limit wait for the next send. Emails and Slack messages can show two links for each company or person: "Find contacts" (the portal Search page, People tab, for that company) and "Draft outreach" (the portal Sandbox with a draft prompt; nothing is sent until you press Send). How often (`schedule.cadence`): `daily`, `weekly`, `every_2_weeks` or `monthly`, at a local time. At most once a day. The first send looks back 7 days (14 for every 2 weeks, 30 for monthly). A send with nothing new sends no message. Credit cost: 0 to create. Each send of a `domains`, `any`, `any_contacts` or `hubspot_list` alert runs the paid search: 2 credits for each company or person it returns with new signals, at most 50 per send (100 credits). `saved_companies` and `saved_contacts` alerts are free. When credits run out, the alert pauses (`paused_reason: credits`) and the owner gets an email. Limits: 200 alerts per workspace. The key must belong to a workspace. Configure incoming Slack webhook URLs in the Autobound portal. The API integration accepts connected Slack channels.',
	},
	'alerts.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the alert and its send history. This cannot be undone. To stop it for a while, pause it instead (`PATCH` with `{"on": false}`). Credit cost: 0.',
	},
	'alerts.get': {
		riskLevel: 'read',
		description:
			"One alert of the API key's workspace, with its settings and its last and next send. Credit cost: 0.",
	},
	'alerts.list': {
		riskLevel: 'read',
		description:
			"Every alert of the API key's workspace, newest first. This includes alerts made on the portal. Each alert shows when it last ran, when it runs next, and how many signals it sent in the last 30 days. Credit cost: 0.",
	},
	'alerts.listRuns': {
		riskLevel: 'read',
		description:
			'The last sends, newest first. Each send says when it ran, which time window it read, how many signals it found and sent, and what happened to the email and the Slack message. A send with nothing new has `status: empty` and sends no message. Credit cost: 0.',
	},
	'alerts.listSignalOptions': {
		riskLevel: 'read',
		description:
			'The values the alert settings take: - `groups`: the ready-made signal choices, grouped like the portal. Use each `id` in `choices`. - `library_choice_formats`: the other ids `choices` takes, for any signal type or subtype in `GET /v1/signals/types`. - `targets` and `cadences`: the values of `target.kind` and `schedule.cadence`. `hubspot_list` also works as a target; it needs HubSpot connected on the portal. Filter values come from `GET /v1/filters`. Credit cost: 0.',
	},
	'alerts.listSignals': {
		riskLevel: 'read',
		description:
			"The pull API: the signals of the alert's sends, oldest send first. Use it to load alert signals into your own system on your own schedule. There is no push to your server. 1. The first call has no `after`. It returns the signals of the last 50 sends. 2. Keep the `cursor` of the answer. 3. Next time, pass it as `after`. You get only the sends after it. 4. `has_more: true` = more sends are waiting. Call again with the new `cursor`. A send is never split across calls, so the cursor never skips a signal. A call can return fewer signals than `limit`. One send that alone is bigger than `limit` comes back whole. The pull reads only the last 50 sends of an alert, so call at least once every 50 sends. Credit cost: 0. The send already paid for its signals.",
	},
	'alerts.preview': {
		riskLevel: 'read',
		description:
			'What the saved alert would have found in the last 7 days, and what that would cost. It uses the free preview search and sends nothing. No request body. One page is read and scaled up to the whole target: the first 25 matches, or the first 100 companies of a `domains` list. `note` says when a number is an estimate or a lowest value. A `hubspot_list` alert cannot be dry run yet: every number is `null` and `note` says why. Credit cost: 0.',
	},
	'alerts.update': {
		riskLevel: 'destructive',
		description:
			'Send only the fields to change. - Pause: `{"on": false}`. Resume: `{"on": true}`. Resume also clears `paused_reason` and sets a new next send. - `schedule` and each channel in `channels` merge with the saved values. For example, `{"channels": {"slack": {"on": false}}}` turns off Slack and keeps the email. - `target`, `choices` and `filters` replace the saved value whole. - A new schedule sets a new next send. An `any` or `any_contacts` alert with no filter keeps running, and you can pause or resume it. Any other change needs at least one filter (400 without one). Credit cost: 0. Configure incoming Slack webhook URLs in the Autobound portal. The API integration accepts connected Slack channels.',
	},
	'buyerIntent.downloadExport': {
		riskLevel: 'read',
		description:
			'Download the JSONL file for a ready buyer-intent export. Poll buyerIntent.getExport for job status. The download supports files up to 25 MiB.',
	},
	'buyerIntent.exportCompanies': {
		riskLevel: 'destructive',
		description:
			'Submit an asynchronous bulk export of week-pinned company intent rows for the requested topics. Streams the result set as JSONL to cloud storage; returns an `export_id` to poll via `GET /v1/buyer-intent/exports/{exportId}` (`cexp_`-prefixed). Credit cost: topic-based, charged at submit time — `base + perTopic × (number of distinct topics)`: a 50-credit base plus 5 credits per distinct topic, or 15 per topic on accounts with the new company intent pricing (`GET /v1/credits/costs` shows your rate). Duplicate `topic_ids` are de-duplicated before the charge. A failed or timed-out job is refunded. Limit: at most 3 exports at once per account (contact and company exports together, running or queued). A 4th answers `429` `export_limit_reached` before any charge.',
	},
	'buyerIntent.exportContacts': {
		riskLevel: 'destructive',
		description:
			'Submit an asynchronous bulk export of intent-scored contacts for the requested topics. Unlike `POST /v1/buyer-intent/contacts`, which returns a single paginated page, this endpoint queues a job that streams the full result set (up to 10,000,000 rows) as JSONL to cloud storage. Each line is a contact object identical in shape to a `/v1/buyer-intent/contacts` result element. The call returns immediately with HTTP `202` and an `export_id`. Then poll `GET /v1/buyer-intent/exports/{exportId}` until `status` is `ready` (a 24-hour signed `download_url` is returned) or `failed`. Credit cost: topic-based, charged at submit time — `base + perTopic × (number of distinct topics)`; the schedule is a 50-credit base plus 5 credits per distinct topic. Duplicate `topic_ids` are de-duplicated before the charge. A failed or timed-out job is refunded under the new pricing. Unknown `topic_ids` are rejected with `400` before any charge. Limit: at most 3 exports at once per account (contact and company exports together, running or queued). A 4th answers `429` `export_limit_reached` before any charge.',
	},
	'buyerIntent.getCompanyTimeline': {
		riskLevel: 'read',
		description:
			'Returns the intent-score timeline for a single company across all topics, drawn from the latest loaded Market Pulse intent snapshot. An unknown domain returns `200` with an empty `timeline` and null firmographics (a company with no intent this week is indistinguishable from an unknown one). Credit cost: 1 credit per company-topic row returned (0 rows free), rows sorted by `composite_score` (highest first), at most 1,000 rows per call. `limit`, `topic_ids` and `composite_min` cut the rows and the cost, and the answer carries `credits_charged` and `truncated` (`true` when more rows matched than the call returned: raise `limit`, up to 1,000, or narrow with `topic_ids` / `composite_min`). A key with 0 credits gets `402` before the lookup, also for a company with no rows.',
	},
	'buyerIntent.getExport': {
		riskLevel: 'read',
		description:
			'Unified status poll for bulk export jobs. Handles both contact exports (`exp_`-prefixed IDs, from `POST /v1/buyer-intent/contacts/export`) and company exports (`cexp_`-prefixed IDs, from `POST /v1/buyer-intent/companies/export`) — the ID prefix selects the handler. Poll until `status` is `ready` or `failed`: - `processing` — job still running (or queued). A job that fails is marked `failed` at once (and refunded under the new pricing). A job can run for up to 60 minutes. - `ready` — includes a 24-hour signed `download_url` to the JSONL result file (auto-deleted after 24 hours). - `failed` — includes a generic `error` message and any refunded credits. Credit cost: free (status reads are not charged). Fetch the result with buyerIntent.downloadExport when status is ready.',
	},
	'buyerIntent.listFilters': {
		riskLevel: 'read',
		description:
			"Returns the valid enum values for seniority, department, revenue buckets, employee-count buckets, countries, and industries accepted by `POST /v1/buyer-intent/contacts`. This is the buyer-intent-shaped alias of `GET /v1/filters`, which covers every endpoint's entity filters with match semantics. Credit cost: free.",
	},
	'buyerIntent.listTopics': {
		riskLevel: 'read',
		description:
			'Returns the full catalog of ~38K buyer-intent topics. Use `q` for fuzzy search, or filter by `category` / `sub_category`. Results are paginated. Credit cost: free.',
	},
	'buyerIntent.searchCompanies': {
		riskLevel: 'read',
		description:
			'Given one or more topic IDs, returns companies surging on those topics from the latest loaded Market Pulse intent snapshot, ranked by composite intent score and keyset-paginated. Serving floor: the weekly snapshot keeps composite scores `>= 50` (`composite_min` defaults to 75), with or without company filters. A `composite_min` below the floor is accepted but cannot return lower-scoring companies; the response then includes `effective_floor` + `notice` disclosing this. An empty result at a `composite_min` below the floor does not mean no lower-scoring intent exists — use `/v1/buyer-intent/contacts` for lower-threshold, contact-level checks. Company filters and the time limit: with a company filter (`industry`, a size or revenue filter, `country`, `has_linkedin`) the search checks the companies of each topic in score order. A rare filter value can need many checks. When the search reaches its time limit, it returns the companies it found so far with `partial: true`, a `notice` and a `next_cursor`. Pass `next_cursor` to continue. A partial page can hold fewer than `page_size` companies, or none. Credit cost: 1 per company-topic row returned (zero results are free).',
	},
	'buyerIntent.searchContacts': {
		riskLevel: 'read',
		description:
			'Given one or more topic IDs (from `/v1/buyer-intent/topics`), returns enriched contacts at companies showing intent for those topics. Results include contact details, company firmographics, and matched filter values. Uses cursor-based keyset pagination. Pass `next_cursor` from a previous response as `cursor` to fetch the next page. `since` window: omit `since` for the most recent 14 days. A `since` older than 30 days is clamped to 30 days; the response then includes `effective_since` and a `notice`. Page size: `page_size` (1-250, default 20). `limit` is also read as `page_size` (see "Common input variations"). Sending both with different values is a 400. Empty vs unavailable: zero matching contacts is a 200 with `contacts: []` and a `hint`. If the intent data backend fails, the response is a 503 `intent_backend_unavailable` with `Retry-After`, never an empty 200. A 503 is not charged. Credit cost: 1 per contact returned.',
	},
	'companies.countSearch': {
		riskLevel: 'read',
		description:
			'The count of every filter value for the current companies search, so a page can show "Engineering (82)" next to each value. Same body as `POST /v1/companies/search` (with or without `signal_types`), plus `facets`. Paging fields (`limit`, `offset`, `cursor`, `include_total`, `signals_per_entity`, `view`) are accepted and ignored. Behind a workspace switch: a workspace without it gets 404. Each facet counts with every OTHER filter applied, not its own: the count next to a value is what picking that value gives. `total` applies every filter. Every value of a closed list is listed, with 0 when nothing matches (the zeros come last), unless the engine\'s list was cut off; then a value that is not listed is unknown. Signals come from the search engine\'s daily facts, so a signal from today counts tomorrow. The range maps to the closest window of those facts (7, 30, 90 or 365 days; 180 counts 365 for now): `range_days` names it. `exact` is false, with a plain `note`, when the range is not one of those windows, when `detected_before` is in the past, and when the body has `signal_filters` or `content_filters` (counts do not include filters on signal details). Limits: 120 calls a minute per workspace (429 `rate_limited`). The engine has 2.5 seconds. When the total does not finish: 503 `search_engine_unavailable` (show no counts, never 0). When one facet does not finish: 200 without it, named in `missing_facets`. Counts with no filter at all run in the background the first time (503 with `Retry-After: 10`), then stay for some hours. Answers are kept up to 30 minutes. Credit cost: 0.',
	},
	'companies.enrich': {
		riskLevel: 'read',
		description:
			'Returns every signal Autobound has for a given company, identified by `domain` (preferred), `company_name`, or `linkedin_url`. Or returns the signals of one Twitter, YouTube or Glassdoor account (see "Look up by account"). ### Look up by account Send exactly one account key instead of `domain`, `linkedin_url` or `company_name`: | Key | Accepted values | `match_basis` | Signal type found | |---|---|---|---| | `twitter_url` | `https://x.com/<handle>` or `https://twitter.com/<handle>` (a post URL also works) | `twitter_handle` | `twitter-company-posts` | | `twitter_handle` | `<handle>` or `@<handle>` | `twitter_handle` | `twitter-company-posts` | | `youtube_url` | `https://www.youtube.com/channel/UC<22 characters>`, the bare `UC...` channel ID, `https://www.youtube.com/@<handle>` or `@<handle>` | `youtube_channel_id` | `youtube-company` | | `glassdoor_url` | a Glassdoor URL with `EI_IE<id>`, e.g. `https://www.glassdoor.com/Overview/Working-at-Acme-EI_IE7834.htm` | `glassdoor_id` | `glassdoor-company` | | `glassdoor_id` | the numeric Glassdoor employer ID (a number or a string of digits) | `glassdoor_id` | `glassdoor-company` | - The answer holds the signals of that account, newest first. We do not match the account to a company first, so a signal of the account comes back also when it has no company. The top-level `company` is `null`. Each signal keeps its own `company` (`null` when the signal has no company) and has a `source_account`. - Twitter handles are not case-sensitive (`Stripe`, `@stripe` and `x.com/stripe` find the same signals). YouTube channel IDs are case-sensitive. - A YouTube handle (`@stripe` or `youtube.com/@stripe`, not case-sensitive) is looked up on YouTube at request time and becomes its channel ID; `account.handle` then shows the handle. An unknown handle is a 404 `youtube_handle_not_found`. When YouTube does not answer, the API returns 503 `youtube_handle_unavailable`: retry, or send the channel URL. Both cost 0 credits. `/c/` and `/user/` URLs are not accepted. - A YouTube channel on a signal is often the channel that posted about the company, not the company\'s own channel. - `signal_types`, `signal_subtypes`, `signal_subtype`, `detected_after` and `limit` work as usual. A `signal_types` value that is not the account\'s type is ignored, with a `warnings[]` entry. - An account key with any other lookup key (a second account key, `domain`, `linkedin_url` or `company_name`) returns `400 conflicting_lookup_keys`. A value that is not a valid account returns `400 invalid_account_key` with the accepted formats. We never fall back to a company lookup. - For an X or YouTube account, the answer also has the account\'s newest public posts, fetched live at request time (X: about the last 5-10 posts; YouTube: about the last 15 videos). A live post has `source: "live"`, the same type, subtype and `data` keys as a stored one, and no AI fields (`summary` null, lists empty). Posts we already store are not repeated, posts older than 180 days are left out, and a live post takes a `limit` slot like a stored one. When the live fetch is slow or fails, the answer has only the stored signals; the `X-Ingress-Status` header says why. - An account with no stored and no recent live posts returns `200` with `signals: []` and `meta.hint`. - Credits: 2 per returned signal, stored or live, the same as a company lookup. A `400` or an empty answer costs 0. ### Look up by ticker (staged rollout) Send `ticker` instead of `domain`, `linkedin_url` or `company_name`. We find the company of the ticker, then run the normal lookup by its domain, so the signals are the same as a lookup by that domain. - A ticker without a suffix is the US listing (`AAPL`, `BF-B`, `BRK-A`). A foreign listing has its exchange suffix (`T.TO`, `SAP.DE`, `7203.T`). `BRK.B`, `BRK/B` and `BRK-B` find the same listing. - `exchange` is optional. It takes an exchange code or a MIC (`NYSE`, `XNYS`, `TSX`, `XTSE`, `XETRA`, `JPX`, ...) and stands for the suffix: `{"ticker":"T","exchange":"TSX"}` is `T.TO`. An unknown exchange returns `400 unknown_exchange` with the accepted values. An exchange that does not agree with the ticker\'s suffix returns `400 ticker_exchange_conflict`. - A `domain` or `linkedin_url` sent with `ticker` must be the same company (`www.`, a URL, an alias host or the registrable domain count as the same). Then the answer is the normal one, with no warning. When it is another company, or a company we do not know, the request returns `400 conflicting_identifiers`, names both keys, and costs 0 credits. An unknown ticker with a `domain` is a `400` too. `company_name` is a soft key: `ticker` wins, with a `warnings[]` entry. - A workspace without the ticker lookup that sends `ticker` or `exchange` gets `400 ticker_lookup_not_enabled` and pays 0 credits. - An old ticker finds the same company (`MMC` -> `MRSH`, Marsh McLennan). An acquired, delisted or private company\'s ticker still finds that company. The `ticker` object says `status`, `alias_of` and `acquired_by`, and a `warnings[]` entry explains it. - The answer adds `match_basis: "ticker"`, `company_id` (the Atlas company id) and `ticker` (`symbol`, `exchange`, `status`, `alias_of`, `acquired_by`). Each signal adds `match_basis` and `company_id`. - A ticker we do not know returns `200` with `signals: []`, `ticker: null` and `meta.hint`. A known ticker with no stored signals returns `200` with the company and `signals: []`. Both cost 0 credits. ### Subtype filtering Pass `signal_subtypes` (array, max 25 — OR semantics) to narrow to specific subtypes, e.g. only `hiringSalesRoles` within `hiring-trends`. The list is CROSS-TYPE: it applies across all requested `signal_types`, and SEC filing types share content-tag subtypes — `{"signal_types":["sec-8k","sec-10k"], "signal_subtypes":["aiInvestment"]}` is a first-class pattern. Discover valid values via the per-type `subtypes` array on `GET /v1/signals/types?include_counts=true`. Matching is case-insensitive against the known vocabulary; unknown values fall back to exact match (0 results, never a 400). The singular `signal_subtype` remains supported and is unioned with the array. Signals excluded by the filter are not returned and not billed (enrichment bills per returned signal). ### Contact-association signal types This endpoint returns company-association signals only. Contact types (for example `work-milestones`) carry a person, not a company. - If every requested `signal_types` value is a contact type, the request fails with a 400 (`invalid_request`). No credits are charged. The error names the rejected types and gives a `POST /v1/contacts/search` body with `company_domains` to use instead. - If the request mixes company and contact types, only the company types are returned and billed. A `warnings[]` entry names the dropped contact types. ### Profile-only answers (Atlas-enabled workspaces) For workspaces enabled for Atlas entity data, a company with no signals still returns `200` when Atlas knows it (alias hosts and the registrable domain included): `signals: []`, `profile_only: true` and the company profile. `company.domain` is the company\'s canonical domain (a lookup of `mycareer.verizon.com` answers `verizon.com`). A profile-only answer costs the workspace\'s `enrich_profile` price (default 1 credit), and `x-credits-action-cost` reports that price. When the company has signals but the request\'s filters exclude all of them, the answer is the same profile with `signals: []` and `profile_only: true`, for 0 credits. Turn profile-only answers off with `include_profile: false`, or for the whole workspace in the portal (Workspace, API settings tab). A company with no signals then answers `404 company_not_found` for 0 credits. `include_profile: true` asks for the profile even when the workspace setting is off. Workspaces with company search without signals also get a profile for a company that search shows with `data_level: limited`: when the full company data has no row for the `domain`, the answer is that company\'s limited profile (`company.data_level: limited`, `signals: []`, `profile_only: true`), at the same `enrich_profile` price. `include_profile: false` keeps the `404`. If the search engine does not answer, the request gets the `404`, never a `503`. For these workspaces the `404` says "We have no company profile or signals for this domain." ("for this company." when no `domain` was sent), and its `hint` for a domain lookup says we looked up the domain, its known aliases, and its registrable domain. Other workspaces see no change. Credit cost: 2 per returned signal (billed per row, never on zero-result responses).',
	},
	'companies.previewSearch': {
		riskLevel: 'read',
		description:
			'The same search as `POST /v1/companies/search` (same body, same filters, same errors), free of charge. Behind a workspace gate: a workspace that is not in the rollout gets 404. Each company has `record_id` (the domain) and `saved`. A company the workspace saved (unlocked) comes back in full. Any other company keeps only its identity and firmographic summary, and each of its signals only `signal_type`, `signal_subtype`, `signal_name`, `detected_at` and a short `headline`. Unlock a record with `POST /v1/records/unlock`. `view`: `total` (default), `net_new` (not saved by this workspace) or `saved`. `include_total: true` adds `counts` and `total` (the count of the chosen view). A count that does not finish in time is null. Limits: `offset + limit` <= 1,000; a daily number of previews per workspace (429 `preview_rate_limited`); one preview at a time per server (429 `preview_busy`, retry after 2 s). `signals_per_entity` is at most 10. `view` net_new / saved does not work with `content_filters`. Credit cost: 0.',
	},
	'companies.search': {
		riskLevel: 'read',
		description:
			'Discover distinct companies that have one or more signals matching the filter, sorted by most-recent signal. Each result is a single company with its top-N signals attached (`signals_per_entity`, default 25). Use this for ICP / audience-building workflows where you want a list of unique companies rather than a flat list of signals. ### Look up by ticker (staged rollout) Send `ticker` (and an optional `exchange`) to search one company by its stock ticker. It is the same search with `company_domains` set to that company\'s domain. The ticker rules are the ones of `POST /v1/companies/enrich` ("Look up by ticker"). Each company and each signal adds `match_basis: "ticker"` and `company_id`; each company adds `ticker`. A ticker we do not know returns `companies: []` and a `hint`, for 0 credits. Each `company_domains` value sent with `ticker` must be that company, else `400 conflicting_identifiers`. ### Subtype filtering Pass `signal_subtypes` (array, max 25 — OR semantics) to narrow to specific subtypes, e.g. only `hiringSalesRoles` within `hiring-trends`. The list is CROSS-TYPE: it applies across all requested `signal_types`, and SEC filing types share content-tag subtypes — `{"signal_types":["sec-8k","sec-10k"], "signal_subtypes":["aiInvestment"]}` is a first-class pattern. Discover valid values via the per-type `subtypes` array on `GET /v1/signals/types?include_counts=true`. Matching is case-insensitive against the known vocabulary; unknown values fall back to exact match (0 results, never a 400). The singular `signal_subtype` remains supported and is unioned with the array. ### content_filters (social + podcast search) Pass `content_filters` to search *inside* the enriched content of social posts and podcast transcripts (the seven social + two podcast signal types only — see `ContentFilters`). Structured clauses (`tech_mentioned`, `competitors_mentioned`, `pain_points`, `initiatives`) are exact/fast (typically sub-second) and match social types only — `keywords` is the only clause that matches podcast content; broad free-text `keywords` over a wide window is the one thing that can be slow. ### Self-service responses - 408 `query_timeout` (default, always on): a broad content search that runs out of time returns tailored guidance — `message` names the broad term(s) and lists ordered fixes, with `details.suggestions` / `details.broad_terms`. Apply a suggestion and retry; not charged. - 422 `query_too_broad` (OFF by default, behind `SEARCH_REJECT_BROAD_KEYWORD`): when enabled, an obviously-too-broad query is rejected up front with the same guidance body instead of grinding into a 408. - `hint` (on a 200 with 0 results from a `content_filters` search): an optional top-level string explaining the likely cause (e.g. exact-match fields need canonical names like `"Salesforce"`, not `"Sales"`; or widen `detected_after`). - `notice` (on a 200 when an entity filter is applied, or when a subtype filter includes a high-volume signal type): an optional top-level string noting results were limited to a shorter window. It states the window the query used (see the `detected_after` window cap). ### Search without a signal (staged rollout) In a workspace with this feature, leave out `signal_types` to search every company, with or without a signal. Filter with `query` (the company name), `company_domains`, `industries`, `employee_count_min` / `employee_count_max`, `revenue_min` / `revenue_max`, `country`, `hq_state`, `hq_city`, `founded_year_min` / `founded_year_max`, `b2b`, `b2c`, `has_signals`, `signal_types_any` and `signal_subtypes_any` (with `signal_window_days`), and `served_only`. It searches every live company by default (about 80 million). The companies with full data come first, then the companies with a signal; an exact website match always comes first. Each company has the usual fields, `data_level` (`full` or `limited`), an empty `signals` list and a `signal_summary` (signal count, newest signal date, types in the last 30 days). Page with `offset` (up to 10,000 rows) or `cursor` (`next_cursor`, with the same filters). With `include_total`, `total` counts up to 10,000: past that it is a lower bound (`total_is_lower_bound: true`). The fields that filter signal rows (`signal_subtype(s)`, `detected_after` / `detected_before`, `content_filters`, `signal_filters`) need `signal_types`: without it they return a 400. When the company search engine does not answer within 2 seconds, the answer is `503 search_engine_unavailable` (not charged), never an empty list. Without the feature, a body with no `signal_types` returns a 400. ### Companies like these (staged rollout) In a workspace with this feature, send `like`: 1 to 5 companies (websites such as `"stripe.com"`, or the `id` of a company from an earlier answer). The answer lists the companies whose description is closest to them, closest first, with a small lift for a company that has a LinkedIn page and an employee count (so a real company comes before a near-identical description of an unrelated site), and every other filter still applies (signal types and subtypes, the date range, industry, size, revenue, country). For example, "companies like our 3 best customers that just raised money" is `like` plus `signal_types: ["news"]` and `signal_subtypes: ["receives_financing"]`. Without `signal_types` it works like "Search without a signal" (the companies most like these). Each company has `like.score` (0 to 1, how close) and `like.closest` (the seed it is closest to). The seeds are never in the answer. A seed Autobound has no company description for is named in `warnings`; when no seed has one, the answer is 400 `like_seeds_not_found`. Page with `offset`: a `like` search ranks the 1,000 closest companies that match (`offset` + `limit` at most 1,000; no `cursor`). `like` does not combine with `company_domains`, `ticker`, `query`, `signal_filters` or `content_filters` (400). When the company search engine does not answer, the answer is `503 search_engine_unavailable` (not charged), never an empty list. The price is the usual price per company returned; 0 results cost 0. Without the feature, `like` is an unknown field (a warning). Credit cost: 2 per company returned. In a free-search workspace, a company the workspace already unlocked costs 0 (see "Free search and unlock").',
	},
	'contacts.countSearch': {
		riskLevel: 'read',
		description:
			'The count of every filter value for the current contacts search, so a page can show "Engineering (82)" next to each value. Same body as `POST /v1/contacts/search` (with or without `signal_types`), plus `facets`. Paging fields (`limit`, `offset`, `cursor`, `include_total`, `signals_per_entity`, `view`) are accepted and ignored. Behind a workspace switch: a workspace without it gets 404. Each facet counts with every OTHER filter applied, not its own: the count next to a value is what picking that value gives. `total` applies every filter. Every value of a closed list is listed, with 0 when nothing matches (the zeros come last), unless the engine\'s list was cut off; then a value that is not listed is unknown. Signals come from the search engine\'s daily facts, so a signal from today counts tomorrow. The range maps to the closest window of those facts (7, 30, 90 or 365 days; 180 counts 365 for now): `range_days` names it. `exact` is false, with a plain `note`, when the range is not one of those windows, when `detected_before` is in the past, and when the body has `signal_filters` or `content_filters` (counts do not include filters on signal details). Limits: 120 calls a minute per workspace (429 `rate_limited`). The engine has 2.5 seconds. When the total does not finish: 503 `search_engine_unavailable` (show no counts, never 0). When one facet does not finish: 200 without it, named in `missing_facets`. Counts with no filter at all run in the background the first time (503 with `Retry-After: 10`), then stay for some hours. Answers are kept up to 30 minutes. Credit cost: 0.',
	},
	'contacts.enrich': {
		riskLevel: 'read',
		description:
			'Returns signals for a contact identified by `contact_email` or `contact_linkedin_url`. Note: contact-level coverage is currently low across most signal types. Expect empty `contact_signals` for many inputs today. To get company-level signals for the contact\'s employer, call `POST /v1/companies/enrich` with the resolved domain. ### At most 25 reactions a person (opt-in limit) When the reaction limit is on for your workspace, `contact_signals` carries at most the contact\'s 25 newest `linkedin-reactions-contact` signals. Other signal types do not count against the 25. The older reactions are dropped before `limit` is applied, so the free places go to posts and other signals; the 25 kept reactions still take their places by date. A `limit` of 25 or less never changes. The coverage counts still count every signal. The limit is off by default; ask us to turn it on for your workspace. ### Subtype filtering Pass `signal_subtypes` (array, max 25 — OR semantics) to narrow to specific subtypes, e.g. only `jobChange` within `work-milestones`. The list is CROSS-TYPE: it applies across all requested `signal_types`. Discover valid values via the per-type `subtypes` array on `GET /v1/signals/types?include_counts=true`. Matching is case-insensitive against the known vocabulary; unknown values fall back to exact match (0 results, never a 400). The singular `signal_subtype` remains supported and is unioned with the array. Signals excluded by the filter are not returned and not billed (enrichment bills per returned signal). ### Profile-only answers (Atlas-enabled workspaces) For workspaces enabled for Atlas entity data, a contact with no signals still returns `200` when we know the person (by LinkedIn URL, then by email): `contact_signals: []`, `profile_only: true`, the contact profile (current job, work history, education, skills, emails, phones), the employer\'s company profile, `company_intent_topics` (the employer\'s surging buyer-intent topics, score >= 60, top 10, each `topic` the same object as on `POST /v1/buyer-intent/companies`) and `company_signal_activity` (how many other contacts at the employer had a signal in the last 90 days, capped at 1000; `other_contacts_capped: true` when the cap is hit). A profile-only answer costs the workspace\'s `enrich_profile` price (default 1 credit), and `x-credits-action-cost` reports that price. When the contact has signals but the request\'s filters exclude all of them, the answer carries the Atlas contact profile with `contact_signals: []` and `profile_only: true`, for 0 credits. Turn profile-only answers off with `include_profile: false`, or for the whole workspace in the portal (Workspace, API settings tab). A contact with no signals then answers `404 contact_not_found` for 0 credits and does not count toward the hourly profile limit. The `company.domain` is the employer\'s canonical domain (never an alias host). People who opted out are never returned (`404`, the same body as for an unknown person). An opt-out by email or by LinkedIn URL covers every lookup of that person, by either identifier. When an opted-out person has signals, the signals are returned without any Atlas profile fields (no emails, phones or profile). For these workspaces the `404` says "We have no profile or signals for this contact." Profile-only answers are limited per account per hour; over the limit every no-signal contact lookup returns `429` with `error: "profile_lookup_limit"` and `retry_after_s` (the limit is checked before the lookup). The count is kept per API server instance, so the hourly ceiling is approximate. Other workspaces see no change. ### Look up by person_id (Atlas-enabled workspaces, rollout in progress) Send `person_id` (the contact `id` from an earlier answer) alone, instead of `contact_email` / `contact_linkedin_url`. We look up the person and answer as for their LinkedIn URL, at the same price. Person ids can change when we find that two records are the same human. When the id you send was merged into another one, the answer is the live person, and it carries `person_id_changed: {old, new}`: store `new` in place of `old`. It is charged like a normal answer. When the id was retired (it points to no one, and no other record replaced it), the answer is `404 contact_not_found` with `reason: "person_id_retired"`, for 0 credits. An unknown id answers `404` with `reason: "person_id_not_found"`. Workspaces without this feature treat `person_id` as an unknown parameter. Credit cost: 2 per returned signal.',
	},
	'contacts.previewSearch': {
		riskLevel: 'read',
		description:
			'The same search as `POST /v1/contacts/search`, free of charge, with the rules of `POST /v1/companies/search/preview`. `record_id` of a contact is an opaque id (`ct_...`). A contact the workspace did not save keeps its name, title, seniority, department, location and company (`domain`, `name`). Email, LinkedIn URL, phone numbers and the other profile fields come with the unlock. Credit cost: 0.',
	},
	'contacts.search': {
		riskLevel: 'read',
		description:
			'Discover distinct contacts that have one or more signals matching the filter, sorted by most-recent signal. Each result is a single contact with its top-N signals attached. For Atlas-enabled workspaces, people who opted out never carry Atlas profile fields. When the request filters on `seniority`, `department` or `job_title`, their entries are left out of the page (and not billed), so a page can hold fewer than `limit` contacts; `has_more` still tells you whether to fetch the next page. ### At most 25 reactions a person (opt-in limit) When the reaction limit is on for your workspace, each contact carries at most its 25 newest `linkedin-reactions-contact` signals. Other signal types do not count against the 25. The older reactions are dropped before `signals_per_entity` is applied, so the free places go to posts and other signals; the 25 kept reactions still take their places by date. A `signals_per_entity` of 25 or less never changes. `signal_count` still counts every matching signal. The limit is off by default; ask us to turn it on for your workspace. ### Subtype filtering Pass `signal_subtypes` (array, max 25 — OR semantics) to narrow to specific subtypes, e.g. only `jobChange` within `work-milestones`. The list is CROSS-TYPE: it applies across all requested `signal_types`. Discover valid values via the per-type `subtypes` array on `GET /v1/signals/types?include_counts=true`. Matching is case-insensitive against the known vocabulary; unknown values fall back to exact match (0 results, never a 400). The singular `signal_subtype` remains supported and is unioned with the array. ### content_filters (social + podcast search) Pass `content_filters` to search *inside* the enriched content of social posts and podcast transcripts (the seven social + two podcast signal types only — see `ContentFilters`). Structured clauses (`tech_mentioned`, `competitors_mentioned`, `pain_points`, `initiatives`) are exact/fast (typically sub-second) and match social types only — `keywords` is the only clause that matches podcast content; broad free-text `keywords` over a wide window is the one thing that can be slow. ### Self-service responses - 408 `query_timeout` (default, always on): a broad content search that runs out of time returns tailored guidance — `message` names the broad term(s) and lists ordered fixes, with `details.suggestions` / `details.broad_terms`. Apply a suggestion and retry; not charged. - 422 `query_too_broad` (OFF by default, behind `SEARCH_REJECT_BROAD_KEYWORD`): when enabled, an obviously-too-broad query is rejected up front with the same guidance body instead of grinding into a 408. - `hint` (on a 200 with 0 results from a `content_filters` search): an optional top-level string explaining the likely cause (e.g. exact-match fields need canonical names like `"Salesforce"`, not `"Sales"`; or widen `detected_after`). - `notice` (on a 200 when an entity filter is applied, or when a subtype filter includes a high-volume signal type): an optional top-level string noting results were limited to a shorter window. It states the window the query used (see the `detected_after` window cap). ### Search without a signal (staged rollout) In a workspace with this feature, leave out `signal_types` to search people with or without a signal. Filter with `query` (the person\'s name), `job_title`, `seniority`, `department`, the company filters (`company_domains`, `company_ids`, `company_name`, `industries`, `employee_count_min` / `employee_count_max`, `revenue_min` / `revenue_max`, `country` = company HQ country, `hq_state`, `hq_city`), the person\'s location (`contact_country`, `contact_state`, `contact_city`), `has_linkedin`, `has_work_email`, `has_personal_email`, `job_start_after` / `job_start_before`, `has_signals` and `signal_types_any` (with `signal_window_days`). Each contact has the usual fields, `person_id`, `data_level` (`full` or `limited`), an empty `signals` list and a `signal_summary`. `email` is always `null`: get the email with contacts/enrich, or with the email add-on of a free-search unlock. The people with the newest signals come first; with `query`, the best name match. Page with `offset` (up to 10,000 rows) or `cursor`. With `include_total`, `total` counts up to 10,000. `signal_subtype(s)`, `detected_after` / `detected_before`, `content_filters` and `signal_filters` need `signal_types`: without it they return a 400. When the search engine does not answer within 2 seconds, the answer is `503 search_engine_unavailable` (not charged), never an empty list. Without the feature, a body with no `signal_types` returns a 400. Credit cost: 2 per contact returned. In a free-search workspace, a contact the workspace already unlocked costs 0 when it also unlocked the email or Autobound has no email for the contact (see "Free search and unlock").',
	},
	'credits.get': {
		riskLevel: 'read',
		description:
			'Current running credit balance (`{balance, used, granted, since}`) and the per-action cost table for your workspace. `used` is derived as `max(0, granted - balance)`. Without a plan, credits never expire and there is no monthly limit or reset: you top up when the balance runs low. A plan workspace (for example an AppSumo tier) also gets `plan` and `breakdown`. The plan adds `plan.monthly_credits` on `plan.next_refill_at`, each month. Plan credits are spent first and do not roll over. `breakdown` splits `credits.balance` into `plan_credits_left` and `never_expire` (top-ups and credits from before the plan). Credit cost: free.',
	},
	'credits.listCosts': {
		riskLevel: 'read',
		description:
			'The effective per-endpoint credit cost table for your workspace (override-or-default rates). Each row carries the `action`, `cost`, `description`, and `chargeMode`. Export rows additionally carry `base` / `perTopic` when topic-based export pricing is active for your workspace. The answer has `stale_email_rule: true` only when the stale-email rule is on for your workspace; see the schema. Credit cost: free.',
	},
	'emails.verify': {
		riskLevel: 'read',
		description:
			'Checks if one address can receive mail. Returns a `result` (`deliverable`, `undeliverable`, `risky` or `unknown`), a `reason` code, a `confidence` from 0 to 1, and a `risk_level`. Credit cost: 1 credit per verified email. An `unknown` result (the mail server did not answer, or timed out) is free. Errors are free.',
	},
	'emails.verifyMany': {
		riskLevel: 'read',
		description:
			'Verifies 1 to 1,000 addresses in one call. Each entry is an address string or `{email, ip_address}`. Duplicates (case-insensitive) are checked and charged once. The response has one entry in `verifications` for each address that was checked, and one entry in `errors` for each address that could not be checked. Every entry must be a well-formed address. One malformed entry fails the whole batch with `400`, and nothing is checked or charged. If the verification service fails for every batch, the call fails with `502` (or `503`) and nothing is charged. If it fails for only some batches, the call returns `200` and lists those addresses in `errors`. Credit cost: 1 credit per verified email. `unknown` results and `errors` entries are free.',
	},
	'monitoring.add': {
		riskLevel: 'destructive',
		description:
			'Add 1–100 records to your signal monitoring pool. Each record is one entity (company or contact) plus one `signal_type`; a contact monitored across 3 signal types is 3 records. All-or-nothing validation: if any record fails validation, the entire batch is rejected and nothing is added. LinkedIn post monitoring requires a LinkedIn URL: `linkedin-post-company` records must include `company_linkedin_url` (a `company_domain` alone is rejected with `linkedin_post_requires_company_linkedin_url`), and `linkedin-post-contact` records must include `contact_linkedin_url` (a `contact_email` alone is rejected with `linkedin_post_requires_contact_linkedin_url`). Normalization: LinkedIn URLs are canonicalized before dedup — forced to `https`, lowercased, leading `www.`/`m.` and query string/fragment stripped, trailing slashes removed. Scheme-less values that start with `linkedin.com/...` are accepted. Domains are lowercased with scheme, path, and leading `www.` stripped. Every variant of the same entity counts as one record for billing. A `null` or non-object entry in `records` fails validation with the per-record code `invalid_record`. `reddit-company` is discovery-only. Reddit signals come from a weekly scan of business subreddits. Pool entries for `reddit-company` do not add Reddit coverage for an entity. The API still accepts them, but they are free. Each such record carries `warning: "signal_type_not_monitorable"`, and the response lists them in `warnings`. Credit cost: 10 credits per net-new record. Duplicates (already in your pool), `reddit-company` records and validation-rejected records are free. If you can\'t afford the net-new records the whole batch is rejected and you are charged nothing.',
	},
	'requestLogs.list': {
		riskLevel: 'read',
		description:
			'Your API request history for the last 30 days. Use this to debug failed calls, track usage patterns, or audit credit consumption. Logs are retained for 30 days. `since` and `before` are instants. An offset such as `-08:00` is honored. A date-only `before` (`2026-11-01`) includes that whole UTC day. With `status_min` or `status_max`, the search reads the newest 50,000 requests in the window, so `total` counts matches among those. Credit cost: free.',
	},
	'service.getHealth': {
		riskLevel: 'read',
		description:
			'Check the health of the Signal API and its dependencies. The service health route accepts unauthenticated requests.',
	},
	'signals.get': {
		riskLevel: 'read',
		description:
			'Retrieve one signal by its canonical `signal_id`. Signal IDs are returned in enrich and search responses — use this endpoint to re-fetch a specific signal later. Credit cost: free.',
	},
	'signals.getTypeHistory': {
		riskLevel: 'read',
		description:
			'Returns detection-date histograms for a single signal type. Useful for freshness dashboards and "is this type live?" checks. `{type}` accepts any canonical slug or registered alias — e.g. both `sec-8k` (canonical) and `8k` (legacy alias) work. Credit cost: free.',
	},
	'signals.listFieldValues': {
		riskLevel: 'read',
		description:
			'Autocomplete for a `tags` or `enum` field of `GET /v1/signals/fields`: up to 20 known values that start with `q` (first) or contain it, most frequent first. The values come from a fixed list built from recent signals, so a value that is not listed can still match. No `q` = the most frequent values. Other field kinds (number, text, date, boolean) have no value list and return 400. Credit cost: free.',
	},
	'signals.listFields': {
		riskLevel: 'read',
		description:
			"The fields of each signal type that `signal_filters` (on `POST /v1/companies/search` and `POST /v1/contacts/search`) can filter on, the operators of each field kind, and when the field list was built. `filters_enabled` says if `signal_filters` is on for the caller's workspace (it is rolling out by workspace; where it is off, a search with `signal_filters` gets a 400). A field with `subtypes` exists only for those subtypes: a filter on it needs `signal_subtypes` with values from that list only. Credit cost: free.",
	},
	'signals.listTypes': {
		riskLevel: 'read',
		description:
			"Canonical list of signal types served by the API. This endpoint is the single source of truth for what types are accepted by other endpoints' `signal_types` filter parameters. The default response also carries: - a `types` metadata array — per-type `label`, `association` (company/contact), `description`, and `content_filterable` (present and `true` on the social + podcast types that accept the search endpoints' `content_filters` param; any other type returns 400 with it); - a `defaults` object — server-side defaults applied when a filter is omitted (currently `detected_after_days`: searches without a `detected_after` only scan this many trailing days); - a static `subtypes` map — the known signal_subtype vocabulary per type, the valid values for the search and enrich endpoints' `signal_subtypes` filter. No `include_counts` needed for any of the above: it is registry data and costs nothing to serve. With `include_counts=true`, each type object carries the same `subtypes` list inline alongside live row counts. Credit cost: free.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof autoboundEndpointsNested
>;
