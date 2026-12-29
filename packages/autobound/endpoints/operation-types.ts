// Generated from Autobound's OpenAPI spec (https://autobound-api.readme.io/reference,
// fetched 2.26.1); autobound-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type AutoboundJsonValue =
	| null
	| boolean
	| number
	| string
	| AutoboundJsonValue[]
	| { [key: string]: AutoboundJsonValue | undefined };

export const AUTOBOUND_OPERATION_IDS = [
	'account.get',
	'account.getRateLimit',
	'account.getStats',
	'account.listFilters',
	'alerts.create',
	'alerts.delete',
	'alerts.get',
	'alerts.list',
	'alerts.listRuns',
	'alerts.listSignalOptions',
	'alerts.listSignals',
	'alerts.preview',
	'alerts.update',
	'buyerIntent.downloadExport',
	'buyerIntent.exportCompanies',
	'buyerIntent.exportContacts',
	'buyerIntent.getCompanyTimeline',
	'buyerIntent.getExport',
	'buyerIntent.listFilters',
	'buyerIntent.listTopics',
	'buyerIntent.searchCompanies',
	'buyerIntent.searchContacts',
	'companies.countSearch',
	'companies.enrich',
	'companies.previewSearch',
	'companies.search',
	'contacts.countSearch',
	'contacts.enrich',
	'contacts.previewSearch',
	'contacts.search',
	'credits.get',
	'credits.listCosts',
	'emails.verify',
	'emails.verifyMany',
	'monitoring.add',
	'requestLogs.list',
	'service.getHealth',
	'signals.get',
	'signals.getTypeHistory',
	'signals.listFieldValues',
	'signals.listFields',
	'signals.listTypes',
] as const;

export type AutoboundOperationId = (typeof AUTOBOUND_OPERATION_IDS)[number];

/** Where to send. At least one of `email`, `slack`, `hubspot` or `api` must be on. Every alert can also be read with the pull API. Emails and Slack messages can show two links for each company or person: "Find contacts" opens the portal Search page on its People tab for that company. "Draft… */
export type AutoboundAlertChannelsInput = {
	email?: {
		on?: boolean;
		/** Up to 10 addresses. Across all alerts, a workspace can email 25 addresses outside its team (members do not count); a save that adds the 26th is a 400. A workspace gets at most 500 alert emails a day; the rest wait for the next send. */
		to?: Array<string>;
	};
	/** A channel of the workspace's connected Slack app (`connectionId` `slack` and `channelId`; connect Slack on the portal first), or a pasted Slack incoming webhook link (`webhookUrl`). */
	slack?: {
		on?: boolean;
		connectionId?: string | null;
		/** The Slack channel id. */
		channelId?: string | null;
		/** A name to show for the channel. */
		channelLabel?: string | null;
	};
	/** Write the new signals to HubSpot. Connect HubSpot on the portal first. Each send writes one note on each company or person with new signals (up to 25 signals a note). A person's note also shows on their company. Autobound changes only its own `autobound_*` fields and never your fields. */
	hubspot?: {
		on?: boolean;
		/** `hubspot`. Required when `on` is true. */
		connectionId?: string | null;
		/** Also make one task per company (or person), for the record's HubSpot owner, due the next working day at 9:00 in the alert's time zone. */
		task?: boolean;
		/** Create the company or person in HubSpot when no match is found (it searches first and never overwrites). Not set = create for most alerts, and skip for a `hubspot_list` alert. */
		createMissing?: boolean;
	};
	/** Marks the alert for the pull API (`GET /v1/alerts/{id}/signals`). The pull API works for every alert; this setting only shows it on the portal. */
	api?: {
		on?: boolean;
	};
};

/** The search filters. Values come from `GET /v1/filters`. Company filters also apply to the company of a person. `seniority`, `department` and `jobTitle` apply to people only. Each list takes at most 25 values. */
export type AutoboundAlertFiltersInput = {
	industries?: Array<string>;
	employeeMin?: number;
	employeeMax?: number;
	/** A revenue bucket label. */
	revenueMin?: string;
	/** A revenue bucket label. */
	revenueMax?: string;
	/** Head office country, an ISO code or a name. */
	country?: Array<string>;
	seniority?: Array<string>;
	department?: Array<string>;
	/** A word or words in the job title. */
	jobTitle?: string;
	/** Words in posts, videos and podcasts (LinkedIn, X, YouTube, podcasts). Any word matches. At most 10. */
	keywords?: Array<string>;
	/** Filters on the data of each signal, in the same form as the search's `signal_filters`. `GET /v1/signals/fields` lists the fields of each signal type. For example, a conference talk that is a keynote, or a funding round of $50M or more. All filters must match. **Which picks need the field:**… */
	signalFilters?: Array<{
		/** A field key from `GET /v1/signals/fields`. */
		field: string;
		/** One of the field's `operators`. */
		op: 'gte' | 'lte' | 'in' | 'contains' | 'not_contains' | 'eq';
		/** gte / lte: a number or a date (YYYY-MM-DD). eq: true or false. in (1 to 50) and contains / not_contains (1 to 20): a list of words. */
		value: number | string | boolean | Array<string>;
	}>;
};

/** How often the alert sends: `daily`, `weekly`, `every_2_weeks` or `monthly`. At most once a day. `hourly` is refused (400). An alert saved as hourly before reads as daily at its time. */
export type AutoboundAlertScheduleInput = {
	cadence: 'daily' | 'weekly' | 'every_2_weeks' | 'monthly';
	/** Local time of day, 24-hour, in `timeZone`. */
	time?: string;
	/** For `weekly` and `every_2_weeks`. */
	day?:
		| 'monday'
		| 'tuesday'
		| 'wednesday'
		| 'thursday'
		| 'friday'
		| 'saturday'
		| 'sunday';
	/** Required for `monthly`. 1 to 28, or `last` (the last day of each month). */
	dayOfMonth?: number | 'last';
	/** An IANA time zone name. */
	timeZone?: string;
};

/** What to watch. `kind` decides which other fields count. - `domains`: `domains` (1 to 2,000 company domains; `https://`, `www.` and paths are removed), optional `source` and `label`. - `saved_companies`, `saved_contacts`: no other field. The workspace's saved records. Free to send. - `any`,… */
export type AutoboundAlertTargetInput = {
	kind:
		| 'domains'
		| 'saved_companies'
		| 'saved_contacts'
		| 'any'
		| 'any_contacts'
		| 'hubspot_list';
	domains?: Array<string>;
	/** `domains` only: where the list came from. For your own records. */
	source?: 'typed' | 'csv' | 'saved_search';
	/** `domains` and `hubspot_list`: a name for the list. */
	label?: string | null;
	/** `hubspot_list` only: always `hubspot`. */
	connectionId?: string;
	/** `hubspot_list` only: the HubSpot list id. */
	listId?: string;
	/** `hubspot_list` only: what the list holds. */
	objectType?: 'companies' | 'contacts';
};

/** A single `contains` / `not_contains` clause. Within an array the terms are OR'd (a row matches if **any** term hits). `not_contains` is an OR-exclude (a row is dropped if **any** term hits). All matching is case-insensitive. **Limits (both fields):** at most **20 terms** per array, and each term… */
export type AutoboundContentFilterClauseInput = {
	/** Keep rows that match ANY of these terms (OR). Max 20 terms; each term 1–500 chars. */
	contains?: Array<string>;
	/** Drop rows that match ANY of these terms (OR-exclude). Max 20 terms; each term 1–500 chars. */
	not_contains?: Array<string>;
};

/** FISH-892 — search *inside* the enriched content of social and podcast signals. Think of it as: "give me the companies/people posting (or talking) about X, and show me the posts." You get the deduped entity with its matching signals attached. **Only supported for social + podcast signal types** —… */
export type AutoboundContentFiltersInput = {
	/** ILIKE partial match across the post/comment/video text union (post_text, comment_text, video_description, summary, comment_summary); for podcast types, the transcript-derived text (headline, evidence, quotes, talking_points, offer_texts, topics). */
	keywords?: AutoboundContentFilterClauseInput;
	/** Exact (case-insensitive) match on technologies_mentioned[].name. */
	tech_mentioned?: AutoboundContentFilterClauseInput;
	/** Exact (case-insensitive) match on competitors_mentioned[].name. */
	competitors_mentioned?: AutoboundContentFilterClauseInput;
	/** ILIKE partial match on pain_points[].topic. */
	pain_points?: AutoboundContentFilterClauseInput;
	/** ILIKE partial match on initiatives[].topic. */
	initiatives?: AutoboundContentFilterClauseInput;
};

export type AutoboundEmailVerifySingleRequestInput = {
	email: string;
	/** Optional IPv4 or IPv6 address of the person who gave you the email */
	ip_address?: string;
};

/** One monitoring record = one entity + one signal_type. At least one identity field is required, and the identity must match the signal's level (contact-level signals need a contact identity; company-level signals need a company identity). LinkedIn post monitoring additionally requires the… */
export type AutoboundMonitoringRecordInputInput = {
	/** Bare company domain (e.g. `stripe.com`). Lowercased + trimmed; scheme, path, and leading `www.` stripped. */
	company_domain?: string;
	/** Company LinkedIn page URL (https://linkedin.com/company/<slug>). Canonicalized before dedup (https forced, lowercased, `www.`/`m.` + query/fragment stripped). Scheme-less `linkedin.com/...` values are accepted. Sub-paths after the slug (e.g. `/people/`) are rejected. */
	company_linkedin_url?: string;
	/** Contact email. Lowercased + trimmed. */
	contact_email?: string;
	/** Contact LinkedIn profile URL (https://linkedin.com/in/<slug>). Canonicalized before dedup (https forced, lowercased, `www.`/`m.` + query/fragment stripped). Scheme-less `linkedin.com/...` values are accepted. Sub-paths after the slug (e.g. `/recent-activity/`) are rejected. */
	contact_linkedin_url?: string;
	signal_type: AutoboundSignalTypeSlugInput;
};

export type AutoboundSignalFilterInput = {
	/** A field `key` from `GET /v1/signals/fields`, e.g. `amount_normalized` or `technologies_mentioned[].name`. */
	field: string;
	/** By field kind: number and date `gte` / `lte`; enum `in`; tags and text `contains` / `not_contains`; boolean `eq`. */
	op: 'gte' | 'lte' | 'in' | 'contains' | 'not_contains' | 'eq';
	/** number: a number. date: `YYYY-MM-DD`. boolean: `true` / `false`. enum (`in`): an array of 1-50 strings. tags and text: an array of 1-20 strings. Matching is case-insensitive. tags: one element of the list equals one term. text: the text contains one term. `not_contains` also matches signals… */
	value: number | string | boolean | Array<string>;
};

/** Filters on the data of each signal (for example funding amount, job title, technology tags). The fields of each type and their operators: `GET /v1/signals/fields`. A signal matches when it passes ALL filters; an entity is returned when it has at least one matching signal of the requested types… */
export type AutoboundSignalFiltersInput = Array<AutoboundSignalFilterInput>;

/** Canonical signal type slug. Legacy SEC slugs (`10k`, `10q`, `8k`, `6k`, `20f`) and other registered aliases are also accepted and are resolved server-side to the canonical value. */
export type AutoboundSignalTypeSlugInput =
	| 'news'
	| 'hiring-trends'
	| 'hiring-velocity'
	| 'glassdoor-company'
	| 'linkedin-post-company'
	| 'linkedin-post-contact'
	| 'linkedin-comments-contact'
	| 'linkedin-reactions-contact'
	| 'twitter-company-posts'
	| 'twitter-contact-posts'
	| 'github'
	| 'product-reviews'
	| 'seo-traffic'
	| 'youtube-company'
	| 'youtube-contact'
	| 'work-milestones'
	| 'earnings-transcripts'
	| 'sec-10k'
	| 'sec-10q'
	| 'sec-8k'
	| 'sec-6k'
	| 'sec-20f'
	| 'employee-growth'
	| 'patents-company'
	| 'patents-contact'
	| 'reddit-company'
	| 'financials'
	| 'producthunt-launch'
	| 'website-intelligence'
	| 'sec-form-d-funding'
	| 'hackernews'
	| 'federal-contract-award'
	| 'new-business-formation'
	| 'conference-speaker'
	| 'podcast-company'
	| 'podcast-contact'
	| '10k'
	| '10q'
	| '8k'
	| '6k'
	| '20f';

export type AutoboundAccountResponse = {
	/** Your unique account identifier */
	customer_id?: string | null;
	/** Account holder name */
	customer_name?: string | null;
	/** Maximum requests per minute for your account */
	rate_limit?: number | null;
	credits?: AutoboundCreditBalance | null;
	/** Present only when your workspace is on a plan (for example an AppSumo tier). */
	plan?: {
		name?: string | null;
		tier?: number | null;
	} | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundAlert = {
	id?: string | null;
	name?: string | null;
	/** true = sends on its schedule. false = paused. */
	on?: boolean | null;
	target?: AutoboundAlertTarget | null;
	choices?: Array<string> | null;
	filters?: AutoboundAlertFilters | null;
	schedule?: AutoboundAlertSchedule | null;
	channels?: AutoboundAlertChannels | null;
	/** The customer who made the alert (for an API call, the API key's customer). */
	owner_id?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The end of the time window of the last good send. Null before the first send. */
	last_run_at?: string | null;
	next_run_at?: string | null;
	last_run_status?: string | null;
	last_error?: string | null;
	/** Why the system paused the alert. `credits`: the credits ran out. `integration`: Slack or HubSpot refused the send, or is not connected. `quiet`: not used today. Null when the alert is on, or when a person paused it. Resume it with `PATCH` `{"on": true}`. */
	paused_reason?: string | null;
	/** Signals sent in the last 30 days. */
	signals_sent_30d?: number | null;
};

/** Where to send. At least one of `email`, `slack`, `hubspot` or `api` must be on. Every alert can also be read with the pull API. Emails and Slack messages can show two links for each company or person: "Find contacts" opens the portal Search page on its People tab for that company. "Draft… */
export type AutoboundAlertChannels = {
	email?: {
		on?: boolean | null;
		/** Up to 10 addresses. Across all alerts, a workspace can email 25 addresses outside its team (members do not count); a save that adds the 26th is a 400. A workspace gets at most 500 alert emails a day; the rest wait for the next send. */
		to?: Array<string> | null;
	} | null;
	/** A channel of the workspace's connected Slack app (`connectionId` `slack` and `channelId`; connect Slack on the portal first), or a pasted Slack incoming webhook link (`webhookUrl`). */
	slack?: {
		on?: boolean | null;
		connectionId?: string | null;
		/** The Slack channel id. */
		channelId?: string | null;
		/** A name to show for the channel. */
		channelLabel?: string | null;
	} | null;
	/** Write the new signals to HubSpot. Connect HubSpot on the portal first. Each send writes one note on each company or person with new signals (up to 25 signals a note). A person's note also shows on their company. Autobound changes only its own `autobound_*` fields and never your fields. */
	hubspot?: {
		on?: boolean | null;
		/** `hubspot`. Required when `on` is true. */
		connectionId?: string | null;
		/** Also make one task per company (or person), for the record's HubSpot owner, due the next working day at 9:00 in the alert's time zone. */
		task?: boolean | null;
		/** Create the company or person in HubSpot when no match is found (it searches first and never overwrites). Not set = create for most alerts, and skip for a `hubspot_list` alert. */
		createMissing?: boolean | null;
	} | null;
	/** Marks the alert for the pull API (`GET /v1/alerts/{id}/signals`). The pull API works for every alert; this setting only shows it on the portal. */
	api?: {
		on?: boolean | null;
	} | null;
};

/** The search filters. Values come from `GET /v1/filters`. Company filters also apply to the company of a person. `seniority`, `department` and `jobTitle` apply to people only. Each list takes at most 25 values. */
export type AutoboundAlertFilters = {
	industries?: Array<string> | null;
	employeeMin?: number | null;
	employeeMax?: number | null;
	/** A revenue bucket label. */
	revenueMin?: string | null;
	/** A revenue bucket label. */
	revenueMax?: string | null;
	/** Head office country, an ISO code or a name. */
	country?: Array<string> | null;
	seniority?: Array<string> | null;
	department?: Array<string> | null;
	/** A word or words in the job title. */
	jobTitle?: string | null;
	/** Words in posts, videos and podcasts (LinkedIn, X, YouTube, podcasts). Any word matches. At most 10. */
	keywords?: Array<string> | null;
	/** Filters on the data of each signal, in the same form as the search's `signal_filters`. `GET /v1/signals/fields` lists the fields of each signal type. For example, a conference talk that is a keynote, or a funding round of $50M or more. All filters must match. **Which picks need the field:**… */
	signalFilters?: Array<{
		/** A field key from `GET /v1/signals/fields`. */
		field?: string | null;
		/** One of the field's `operators`. */
		op?: string | null;
		/** gte / lte: a number or a date (YYYY-MM-DD). eq: true or false. in (1 to 50) and contains / not_contains (1 to 20): a list of words. */
		value?: (number | string | boolean | Array<string>) | null;
	}> | null;
};

export type AutoboundAlertListResponse = {
	alerts?: Array<AutoboundAlert> | null;
	total?: number | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundAlertOptionsResponse = {
	/** The ready-made signal choices, grouped like the portal. */
	groups?: Array<{
		id?: string | null;
		label?: string | null;
		choices?: Array<{
			/** Use it in `choices`. */
			id?: string | null;
			label?: string | null;
			signal_type?: string | null;
			signal_subtypes?: Array<string> | null;
			entity?: string | null;
		}> | null;
	}> | null;
	library_choice_formats?: Array<string> | null;
	targets?: Array<string> | null;
	cadences?: Array<string> | null;
	filters_from?: string | null;
	signal_types_from?: string | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundAlertResponse = {
	alert?: AutoboundAlert | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** One send of an alert. */
export type AutoboundAlertRun = {
	id?: string | null;
	/** `schedule`: on time. `now`: a person pressed Send now on the portal. `backfill`: a catch-up send of the last days. */
	trigger?: string | null;
	/** `empty`: nothing new, so no message went out. */
	status?: string | null;
	started_at?: string | null;
	finished_at?: string | null;
	/** The start of the time window the send read. */
	window_start?: string | null;
	window_end?: string | null;
	/** New signals found. */
	found?: number | null;
	/** Signals sent. */
	sent?: number | null;
	/** Only when `filters.signalFilters` made the search read fewer days than the send should cover. */
	window_note?: string | null;
	error?: string | null;
	email?: {
		/** `limit`: the workspace reached its 500 alert emails for the day. `outbox`: held, not emailed. */
		status?: string | null;
		to?: Array<string> | null;
		error?: string | null;
	} | null;
	slack?: {
		status?: string | null;
		error?: string | null;
	} | null;
};

export type AutoboundAlertRunsResponse = {
	runs?: Array<AutoboundAlertRun> | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** How often the alert sends: `daily`, `weekly`, `every_2_weeks` or `monthly`. At most once a day. `hourly` is refused (400). An alert saved as hourly before reads as daily at its time. */
export type AutoboundAlertSchedule = {
	cadence?: string | null;
	/** Local time of day, 24-hour, in `timeZone`. */
	time?: string | null;
	/** For `weekly` and `every_2_weeks`. */
	day?: string | null;
	/** Required for `monthly`. 1 to 28, or `last` (the last day of each month). */
	dayOfMonth?: (number | string) | null;
	/** `every_2_weeks` only. The date of one send (YYYY-MM-DD, local). The server sets it; sends fall on it plus 14 days x n. A new `day` or `timeZone` moves it to the next such day. */
	anchor?: string | null;
	/** An IANA time zone name. */
	timeZone?: string | null;
};

/** One signal as the alert sent it. The field names are camelCase. */
export type AutoboundAlertSignal = {
	/** The signal id. `GET /v1/signals/{signal_id}` returns the full signal. */
	id?: string | null;
	/** The signal type, for example `news`. */
	type?: string | null;
	subtype?: string | null;
	/** A plain label of the kind, for example "Raised funding". */
	kind?: string | null;
	headline?: string | null;
	detectedAt?: string | null;
	/** The source page. */
	url?: string | null;
	summary?: string | null;
	/** A few labeled facts from the signal, for example `{"label": "Amount", "value": "$500M"}`. */
	details?: Array<{
		label?: string | null;
		value?: string | null;
	}> | null;
	sourceName?: string | null;
	company?: {
		name?: string | null;
		domain?: string | null;
		website?: string | null;
		industry?: string | null;
		employeesLow?: number | null;
		employeesHigh?: number | null;
		revenue?: string | null;
		hqCity?: string | null;
		hqCountry?: string | null;
		linkedinUrl?: string | null;
	} | null;
	/** Set on people signals. */
	contact?: {
		id?: string | null;
		name?: string | null;
		title?: string | null;
		/** Only for saved records that carry it. */
		email?: string | null;
		linkedinUrl?: string | null;
		seniority?: string | null;
		department?: string | null;
		location?: string | null;
	} | null;
	/** How the email and Slack message show the signal (a short label, a headline, facts and links). */
	card?: {
		kicker?: string | null;
		headline?: string | null;
		body?: string | null;
		facts?: Array<{
			label?: string | null;
			value?: string | null;
		}> | null;
		primaryLink?: {
			label?: string | null;
			url?: string | null;
		} | null;
		date?: string | null;
	} | null;
};

export type AutoboundAlertSignalsResponse = {
	signals?: Array<AutoboundAlertSignal> | null;
	/** Pass it as `after` on the next call. Null when no send has signals yet. */
	cursor?: string | null;
	/** true = more sends are waiting. Call again with the new `cursor`. */
	has_more?: boolean | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** What to watch. `kind` decides which other fields count. - `domains`: `domains` (1 to 2,000 company domains; `https://`, `www.` and paths are removed), optional `source` and `label`. - `saved_companies`, `saved_contacts`: no other field. The workspace's saved records. Free to send. - `any`,… */
export type AutoboundAlertTarget = {
	kind?: string | null;
	domains?: Array<string> | null;
	/** `domains` only: where the list came from. For your own records. */
	source?: string | null;
	/** `domains` and `hubspot_list`: a name for the list. */
	label?: string | null;
	/** `hubspot_list` only: always `hubspot`. */
	connectionId?: string | null;
	/** `hubspot_list` only: the HubSpot list id. */
	listId?: string | null;
	/** `hubspot_list` only: what the list holds. */
	objectType?: string | null;
};

export type AutoboundAlertTestResponse = {
	/** Signals the alert would have found in the last 7 days. Estimated for the whole target: one page is read and scaled by the count of every match (or by the list size past 100 companies). `note` says when it is an estimate or a floor. Null when the preview search did not answer. */
	signals_last_7_days?: number | null;
	/** Companies or people with at least one of those signals, estimated the same way. */
	entities?: number | null;
	/** Rows the paid search would bill for those 7 days, estimated the same way. Each paid call bills every company or person it returns (2 credits each), and an alert with a whole signal type and a narrowed kind makes one call for each, so a company found by both calls counts twice. Each send stops at… */
	paid_rows_last_7_days?: number | null;
	/** Up to 5 of the signals found. */
	sample?: Array<{
		type?: string | null;
		subtype?: string | null;
		headline?: string | null;
		detected_at?: string | null;
		/** The company or person. */
		name?: string | null;
		domain?: string | null;
	}> | null;
	/** Says when the numbers are estimates, a lowest value, or not available. */
	note?: string | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundBuyerIntentCompaniesResponse = {
	companies?: Array<AutoboundCompanyIntentResult> | null;
	/** Number of companies returned in this page */
	count?: number | null;
	page_size?: number | null;
	/** Pass as `cursor` to fetch the next page. Null when no more results. */
	next_cursor?: string | null;
	query_time_ms?: number | null;
	/** Present only when the request's `composite_min` is below the serving floor (50, the lowest score stored): the minimum composite score actually served. Results are effectively filtered at `>= effective_floor`, not at the requested `composite_min`. */
	effective_floor?: number | null;
	/** Present alongside `effective_floor`: human-readable explanation that the weekly snapshot is pre-filtered at load time, that sub-floor intent may still exist, and that `/v1/buyer-intent/contacts` supports lower-threshold contact-level checks. Also present alongside `partial`: the page is partial;… */
	notice?: string | null;
	/** Present only when we read part of the request another way, for example `limit` as `page_size`. See "Common input variations". */
	warnings?: Array<string> | null;
	/** Present (true) only when a search with a company filter reached its time limit before it checked every company on the topics. The page holds the companies found so far (it can hold fewer than `page_size`, or none). Pass `next_cursor` to continue where it stopped. */
	partial?: boolean | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundBuyerIntentContactsResponse = {
	contacts?: Array<{
		topic_id?: string | null;
		/** Human-readable topic metadata for `topic_id` (name, category, subcategory, is_product), from the intent topic catalog. Omitted only in the rare case the catalog has no name for the id. Same object as on company intent rows. */
		topic?: AutoboundTopicMeta | null;
		/** Aggregate observation count for this contact×topic within the `since` window. Higher = stronger intent. Calculated as the SUM of all co-op publisher page observations for this contact on the given topic. Example: if a contact was observed 8 times on May 5 and 2 times on May 6, their intent_score… */
		intent_score?: number | null;
		contact?: {
			up_id?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			email?: string | null;
			email_validation_status?: string | null;
			job_title?: string | null;
			linkedin_url?: string | null;
			mobile_phone?: string | null;
			direct_number?: string | null;
			personal_email?: string | null;
			linkedin_headline?: string | null;
			/** Parsed JSON array of skills, or raw string */
			skills?: string | Array<AutoboundJsonValue> | null;
			interests?: string | null;
			/** Parsed JSON array of education entries, or raw string */
			education?: string | Array<AutoboundJsonValue> | null;
			job_start_date?: string | null;
			country?: string | null;
			/** Whether this contact has opted out of communications */
			opted_out?: boolean | null;
		} | null;
		company?: {
			name?: string | null;
			domain?: string | null;
			linkedin_url?: string | null;
			description?: string | null;
			country?: string | null;
			industry?: string | null;
			revenue?: string | null;
			employee_count?: string | null;
		} | null;
		filters?: {
			seniority?: string | null;
			department?: string | null;
		} | null;
	}> | null;
	/** Number of contacts returned in this page */
	count?: number | null;
	page_size?: number | null;
	/** Pass as `cursor` to fetch the next page. Null when no more results. */
	next_cursor?: string | null;
	/** Server-side query time in milliseconds */
	query_time_ms?: number | null;
	/** Present only when the request's `since` was older than 30 days: the date actually used (30 days back). Results cover `signal_date >= effective_since`. */
	effective_since?: string | null;
	/** Present only alongside `effective_since`: one sentence that says the requested `since` was older than the 30-day maximum, so the results cover only the last 30 days. */
	notice?: string | null;
	/** Present only when we read part of the request another way, for example `limit` as `page_size`. See "Common input variations". */
	warnings?: Array<string> | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundBuyerIntentFiltersResponse = {
	seniority?: Array<string> | null;
	department?: Array<string> | null;
	revenue_buckets?: Array<string> | null;
	size_buckets?: Array<string> | null;
	/** ISO 3166-1 alpha-2 country codes available for filtering */
	country?: Array<string> | null;
	/** Industry picklist labels (case-insensitive substring match on the singular `industry` param). Empty until the vocabulary has loaded. See `GET /v1/filters` for the canonical cross-endpoint picklists. */
	industries?: Array<string> | null;
	/** When the industries vocabulary was last refreshed (null if never loaded) */
	vocab_refreshed_at?: string | null;
	/** Intent topic categories with subcategories and topic counts */
	categories?: Array<{
		name?: string | null;
		topic_count?: number | null;
		sub_categories?: Array<{
			name?: string | null;
			topic_count?: number | null;
		}> | null;
	}> | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundBuyerIntentTopic = {
	/** Unique topic identifier */
	topic_id?: string | null;
	category?: string | null;
	subcategory?: string | null;
	/** Human-readable topic name */
	topic?: string | null;
	description?: string | null;
	/** Whether this topic represents a specific product (true) or a general concept (false) */
	is_product?: boolean | null;
};

export type AutoboundBuyerIntentTopicsResponse = {
	topics?: Array<AutoboundBuyerIntentTopic> | null;
	/** Total matching topics (before pagination) */
	total?: number | null;
	page?: number | null;
	page_size?: number | null;
	total_pages?: number | null;
	/** Present only when we read part of the request another way, for example `limit` as `page_size`. See "Common input variations". */
	warnings?: Array<string> | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundCompaniesSearchResponse = {
	companies?: Array<{
		/** Company identifier for filtering contact searches. */
		id?: string | null;
		domain?: string | null;
		name?: string | null;
		linkedin_url?: string | null;
		/** 2.8.0: the company fields, given once per result (its signals omit `company`). */
		industries?: Array<string> | null;
		employee_count_low?: number | null;
		employee_count_high?: number | null;
		/** Revenue bucket. Present only when the company has a firmographics row. */
		revenue?: string | null;
		description?: string | null;
		/** Total signals for this company matching the filter. */
		signal_count?: number | null;
		most_recent_signal_at?: string | null;
		/** The company's top signals. Each one omits `company` when it is this company (2.8.0); a signal about another company keeps its own. */
		signals?: Array<AutoboundSignalResult> | null;
		/** Only on a search without signal_types. `full` = a company with firmographics (industry, size, LinkedIn for most). `limited` = a company we know by name and website, often with little else (no industry, size or revenue). */
		data_level?: string | null;
		/** Only on a search without signal_types. The company's signal facts from the search engine (refreshed daily). `signals` is then empty: get the signals with `POST /v1/companies/enrich`. */
		signal_summary?: {
			has_signals?: boolean | null;
			/** All signals we hold for the company. */
			signal_count?: number | null;
			newest_signal_at?: string | null;
			/** The signal types detected in the last 30 days. */
			types_30d?: Array<string> | null;
		} | null;
		/** Only on a search with `like` (staged rollout). Why the company is on the list. */
		like?: {
			/** How alike its description is to the `like` companies, from 0 (unrelated) to 1 (the same). */
			score?: number | null;
			/** The `like` company it is closest to (its website, or its id when it has no website). */
			closest?: string | null;
		} | null;
	}> | null;
	offset?: number | null;
	limit?: number | null;
	/** `true` when more records exist. Always `true` on an answer cut by your credit balance. */
	has_more?: boolean | null;
	/** Only on an answer cut by your credit balance (see `clamped`). The `offset` to send for the next page: this page's `offset` plus the records returned. Use it, not `offset + limit`, or the cut records are skipped. Absent on a page read with `cursor`. */
	next_offset?: number | null;
	clamped?: AutoboundOverdraftClampNote | null;
	/** Only on a search without signal_types. Send it as `cursor` for the next page, with the same filters; null on the last page. On an answer cut by your credit balance it starts right after the last record returned. */
	next_cursor?: string | null;
	/** Only on a search without signal_types, with `include_total: true`. The count stops at 10,000: `true` = there are at least `total.value` matches (`total.relation` is `gte`). */
	total_is_lower_bound?: boolean | null;
	/** Only on a search without signal_types. The answer came from the company search engine. */
	source?: string | null;
	total?: AutoboundSearchTotal | null;
	/** Only for a workspace in the free-search rollout. Returned records the workspace already holds fully (unlocked, with the email add-on or no email); they cost 0. */
	already_saved?: number | null;
	/** Only for a workspace in the free-search rollout. The credits this search charged (= x-credits-charged). */
	credits_charged?: number | null;
	/** Optional. Present only on a **0-result** `content_filters` search. Explains the likely reason no entities matched so a legitimate empty result doesn't read as a broken integration — typically that the exact-match fields `tech_mentioned` / `competitors_mentioned` require the canonical entity name… */
	hint?: string | null;
	/** Optional. Present when the search did not run in the search engine (see `detected_after`) and an **entity filter** (`industries`, `employee_count_min` / `_max`, `revenue_min` / `_max`, `country`, `seniority`, `department`, or `job_title`) was applied — or when a `signal_subtype(s)` filter was… */
	notice?: string | null;
	range?: AutoboundSearchRange | null;
	meta?: AutoboundEmptyResultMeta | null;
	/** Optional, additive. Present when the request carried something worth flagging without failing it — an unknown parameter, or a `signal_subtypes` value that is not found in the published subtype vocabulary AND matched no signal on the returned page (the filter still applies as an exact match; list… */
	warnings?: Array<string> | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundCompanyEnrichResponse = {
	/** The company. `null` on a look up by account: there is no parent company, so each signal keeps its own `company`. */
	company?:
		| (AutoboundCompanyInfo & {
				/** Present only on a limited profile (workspaces with company search without signals): a company that `POST /v1/companies/search` shows with `data_level: limited`, but that has no full company data. It has `name`, `domain`, `id`, and sometimes `linkedin_url` and the HQ city, state or country. No… */
				data_level?: string | null;
		  })
		| null;
	/** Look up by account only: the account that the request named, in its normal form. Absent on a company lookup. */
	account?: AutoboundSourceAccount | null;
	/** Look up by account only. What the account key is: the lowercase Twitter handle, the YouTube channel ID or the Glassdoor employer ID. Absent on a company lookup. */
	match_basis?: string | null;
	company_id?: string | null;
	ticker?:
		| string
		| {
				symbol?: string | null;
				exchange?: string | null;
				status?: string | null;
				alias_of?: string | null;
				acquired_by?: string | null;
		  }
		| null;
	profile_only?: boolean | null;
	/** Each signal omits `company` when it is the top-level `company` (2.8.0); a signal about another company keeps its own. On a look up by account, each signal keeps its own `company` (`null` when the signal has no company) and has `source_account`. */
	signals?: Array<AutoboundSignalResult> | null;
	/** Look up by account only, when `signals` is empty. `hint` says whether the account has no stored signals or the filters excluded all of them. */
	meta?: {
		hint?: string | null;
	} | null;
	/** Count of signals per type (in this response) */
	signal_summary?: Record<string, number> | null;
	coverage?: AutoboundEnrichCoverage | null;
	/** Optional, additive. Present when the request carried something worth flagging without failing it — an unknown parameter, or a `signal_subtypes` value that is not found in the published subtype vocabulary (the filter still applies as an exact match; list valid values via `GET… */
	warnings?: Array<string> | null;
	clamped?: AutoboundOverdraftClampNote | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** Company information. `industries`, `employee_count_low`, and `employee_count_high` are optional and frequently absent — the product does not currently populate firmographics for most companies. Prefer `domain` as the stable identifier. Note: `linkedin_url` may be returned as a relative path… */
export type AutoboundCompanyInfo = {
	name?: string | null;
	domain?: string | null;
	linkedin_url?: string | null;
	industries?: Array<string> | null;
	employee_count_low?: number | null;
	employee_count_high?: number | null;
	/** Short company description. Frequently `null` — the product does not populate a description for most companies. */
	description?: string | null;
};

/** A single company-intent row (a company surging on one topic). */
export type AutoboundCompanyIntentResult = {
	topic_id?: string | null;
	/** Expanded topic metadata for `topic_id` (name/category/subcategory/is_product), or null if the id is unknown. */
	topic?: AutoboundTopicMeta | null;
	/** Composite intent score for this company×topic */
	intent_score?: number | null;
	stage_label?: string | null;
	/** The snapshot week this score is from */
	signal_week?: string | null;
	company?: {
		domain?: string | null;
		name?: string | null;
		industry?: string | null;
		revenue?: string | null;
		/** Employee-count bucket, stored verbatim (not an integer). */
		employee_count?: string | null;
		linkedin_url?: string | null;
	} | null;
};

export type AutoboundCompanyIntentTimelineResponse = {
	company?: {
		domain?: string | null;
		name?: string | null;
		industry?: string | null;
		revenue?: string | null;
		/** Employee-count bucket, stored verbatim (not an integer). */
		employee_count?: string | null;
		linkedin_url?: string | null;
	} | null;
	timeline?: Array<{
		topic_id?: string | null;
		/** Expanded topic metadata for `topic_id` (name/category/subcategory/is_product), or null if the id is unknown. */
		topic?: AutoboundTopicMeta | null;
		composite_score?: number | null;
		stage_label?: string | null;
		signal_week?: string | null;
	}> | null;
	/** Number of timeline entries */
	count?: number | null;
	/** Credits this call costs (rows x your rate). */
	credits_charged?: number | null;
	/** `true` when more rows matched than this call returned (the `limit`, the 1,000-row cap, or a cut by your credit balance). */
	truncated?: boolean | null;
	clamped?: AutoboundOverdraftClampNote | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundContactEnrichResponse = {
	contact?: AutoboundContactInfo | null;
	company?: AutoboundCompanyInfo | null;
	/** Each signal omits `contact` when it is the top-level `contact` and `company` when it is the top-level `company` (2.8.0). A signal about another company (for example the previous employer on a job change) keeps its `company`. */
	contact_signals?: Array<AutoboundSignalResult> | null;
	signal_summary?: Record<string, number> | null;
	total?: number | null;
	coverage?: AutoboundEnrichCoverage | null;
	/** Profile-only answers only (Atlas-enabled workspaces). The employer's surging buyer-intent topics in the current weekly snapshot: composite_score >= 60, top 10 by score. Empty when none. `topic` is the same topic object `POST /v1/buyer-intent/companies` returns (`id`, `name`, `category`,… */
	company_intent_topics?: Array<{
		topic_id?: string | null;
		/** Expanded topic metadata for `topic_id` (name/category/subcategory/is_product), or null if the id is unknown. Same object as on `POST /v1/buyer-intent/companies`. */
		topic?: AutoboundTopicMeta | null;
		/** 0-100; 60+ = surging */
		composite_score?: number | null;
		stage_label?: string | null;
		signal_week?: string | null;
	}> | null;
	/** Profile-only answers only. How many other contacts at the employer had at least one signal in the last 90 days, capped at 1000 (1000 means 1000 or more). Cached up to 1 hour (`as_of`). */
	company_signal_activity?: {
		other_contacts_with_signals_90d?: number | null;
		/** Present (true) only when the count hit the 1000 cap: the real number is 1000 or more. Absent otherwise. */
		other_contacts_capped?: boolean | null;
		as_of?: string | null;
	} | null;
	/** Present (true) only on a profile-only answer: no signals, the contact and company profiles from Atlas. Billed at the workspace's `enrich_profile` price (default 1 credit) when the contact has no signals; 0 credits when signals exist but the request's filters excluded all of them. */
	profile_only?: boolean | null;
	/** Present only with `profile_only`. Which Atlas store answered. */
	profile_source?: string | null;
	/** Present only when the request sent a `person_id` that was merged into another person id (SIG-242). The answer is the live person. Store `new` in place of `old`. */
	person_id_changed?: {
		/** The person_id you sent. */
		old?: string | null;
		/** The person id the person has now (also contact.id). */
		new?: string | null;
	} | null;
	/** Optional, additive. Present when the request carried something worth flagging without failing it — an unknown parameter, or a `signal_subtypes` value that is not found in the published subtype vocabulary (the filter still applies as an exact match; list valid values via `GET… */
	warnings?: Array<string> | null;
	clamped?: AutoboundOverdraftClampNote | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** Contact information. Canonical fields (SA-1189): `first_name`, `last_name`, `full_name`, `email`, `job_title`, `linkedin_url`, `city`, `state`, `country`. `name` and `title` are deprecated back-compat aliases, always populated when the canonical field is present. */
export type AutoboundContactInfo = {
	first_name?: string | null;
	last_name?: string | null;
	full_name?: string | null;
	email?: string | null;
	job_title?: string | null;
	linkedin_url?: string | null;
	city?: string | null;
	state?: string | null;
	country?: string | null;
	/** Deprecated (SA-1189): use `full_name`. */
	name?: string | null;
	/** Deprecated (SA-1189): use `job_title`. */
	title?: string | null;
	linkedin_activity?: AutoboundLinkedInActivity | null;
};

export type AutoboundContactsSearchResponse = {
	contacts?: Array<{
		email?: string | null;
		linkedin_url?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		full_name?: string | null;
		job_title?: string | null;
		/** Deprecated (SA-1189): use `full_name`. */
		name?: string | null;
		/** Deprecated (SA-1189): use `job_title`. */
		title?: string | null;
		/** 2.8.0: the contact location, given once per result (its signals omit `contact`). */
		city?: string | null;
		state?: string | null;
		country?: string | null;
		company?: {
			domain?: string | null;
			name?: string | null;
		} | null;
		signal_count?: number | null;
		most_recent_signal_at?: string | null;
		/** The contact's top signals. Each one omits `contact` when it is this contact (2.8.0). `company` stays on each signal. */
		signals?: Array<AutoboundSignalResult> | null;
		linkedin_activity?: AutoboundLinkedInActivity | null;
	}> | null;
	offset?: number | null;
	limit?: number | null;
	/** `true` when more records exist. Always `true` on an answer cut by your credit balance. */
	has_more?: boolean | null;
	/** Only on an answer cut by your credit balance (see `clamped`). The `offset` to send for the next page: this page's `offset` plus the records returned. Use it, not `offset + limit`, or the cut records are skipped. Absent on a page read with `cursor`. */
	next_offset?: number | null;
	clamped?: AutoboundOverdraftClampNote | null;
	total?: AutoboundSearchTotal | null;
	/** Only for a workspace in the free-search rollout. Returned records the workspace already holds fully (unlocked, with the email add-on or no email); they cost 0. */
	already_saved?: number | null;
	/** Only for a workspace in the free-search rollout. The credits this search charged (= x-credits-charged). */
	credits_charged?: number | null;
	/** Optional. Present only on a **0-result** `content_filters` search. Explains the likely reason no entities matched so a legitimate empty result doesn't read as a broken integration — typically that the exact-match fields `tech_mentioned` / `competitors_mentioned` require the canonical entity name… */
	hint?: string | null;
	/** Optional. Present when the search did not run in the search engine (see `detected_after`) and an **entity filter** (`industries`, `employee_count_min` / `_max`, `revenue_min` / `_max`, `country`, `seniority`, `department`, or `job_title`) was applied — or when a `signal_subtype(s)` filter was… */
	notice?: string | null;
	range?: AutoboundSearchRange | null;
	meta?: AutoboundEmptyResultMeta | null;
	/** Optional, additive. Present when the request carried something worth flagging without failing it — an unknown parameter, or a `signal_subtypes` value that is not found in the published subtype vocabulary AND matched no signal on the returned page (the filter still applies as an exact match; list… */
	warnings?: Array<string> | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
	next_cursor?: string | null;
};

/** Running credit balance. The shape has no `monthly_limit` and no `period_reset` field. A plan workspace gets its monthly plan credits in this same balance; see `plan` and `breakdown` on `GET /v1/credits`. `used` is derived as `max(0, granted - balance)`. For env-var exempt keys, `exempt` is… */
export type AutoboundCreditBalance = {
	/** Credits remaining right now (running balance) */
	balance?: number | null;
	/** Lifetime credits consumed (derived as `max(0, granted - balance)`) */
	used?: number | null;
	/** Total credits ever granted (initial grant + top-ups) */
	granted?: number | null;
	/** ISO-8601 timestamp the running balance started */
	since?: string | null;
	/** Present and `true` only for exempt keys; when set, the numeric/date fields are null */
	exempt?: boolean | null;
};

/** One row of the public per-endpoint credit cost table. */
export type AutoboundCreditCostRow = {
	/** Endpoint action identifier */
	action?: string | null;
	/** Credits per unit. For `per_result` this is per result record; for `fixed` it is a flat per-request charge; for `per_topic` (export under topic-based pricing) it is the per-topic rate. */
	cost?: number | null;
	description?: string | null;
	/** 'per_result' = charged per result record returned (a company/contact for search, a signal for enrich, a contact for buyer-intent); 'fixed' = flat charge per request; 'per_topic' = export charged at base + perTopic × distinct topics */
	chargeMode?: string | null;
	/** Per-call credit minimum, present only when the credit floor is enabled */
	floor?: number | null;
	/** Flat base charge, present only on `buyer-intent/export` under topic-based pricing */
	base?: number | null;
	/** Per-distinct-topic rate, present only on `buyer-intent/export` under topic-based pricing */
	perTopic?: number | null;
};

/** Standalone effective per-endpoint cost table (`GET /v1/credits/costs`). */
export type AutoboundCreditCostsResponse = {
	/** Per-action credit costs (effective rates for your workspace) */
	costs?: Array<AutoboundCreditCostRow> | null;
	/** Present, and always `true`, only when your workspace has free search and the stale-email rule is on. The rule: when you pay to add an email to a record, and the person has left the company of that email, the email add-on answers `no_data` instead of an old address. Absent in every other case. */
	stale_email_rule?: boolean | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundCreditsResponse = {
	credits?: AutoboundCreditBalance | null;
	/** Per-action credit costs (effective rates for your workspace) */
	cost_table?: Array<AutoboundCreditCostRow> | null;
	/** Present only when your workspace is on a plan (for example an AppSumo tier). The plan grants `monthly_credits` each period and sets one requests-per-minute limit for the whole workspace. All keys in the workspace share it, unless support set a limit on a single key. */
	plan?: {
		name?: string | null;
		tier?: number | null;
		/** Credits the plan grants each period */
		monthly_credits?: number | null;
		/** Requests per minute for the whole workspace */
		rate_limit?: number | null;
		/** When the next plan credits are granted */
		next_refill_at?: string | null;
	} | null;
	/** Present only with `plan`. Splits `credits.balance` into plan credits (spent first) and credits that never expire (for example top-ups). */
	breakdown?: {
		plan_credits_left?: number | null;
		never_expire?: number | null;
	} | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundEmailVerifyBulkResponse = {
	verifications?: Array<AutoboundEmailVerifyResult> | null;
	/** `total` = verifications + errors */
	summary?: {
		total?: number | null;
		deliverable?: number | null;
		undeliverable?: number | null;
		risky?: number | null;
		unknown?: number | null;
	} | null;
	/** Addresses that could not be checked (free) */
	errors?: Array<{
		email?: string | null;
		error?: string | null;
	}> | null;
	validated_at?: string | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundEmailVerifyResult = {
	email?: string | null;
	/** `risky` = catch-all domain, spam trap, abuse, or do-not-mail address */
	result?: string | null;
	confidence?: number | null;
	/** Reason code, for example `accepted_email`, `mailbox_not_found`, `domain_not_found`, `invalid_format`, `possible_typo`, `catch_all`, `role_account`, `disposable_email`, `spam_trap`, `greylisted`, `connection_timeout`, `unable_to_verify`. */
	reason?: string | null;
	risk_level?: string | null;
	details?: {
		is_free_provider?: boolean | null;
		is_disposable?: boolean | null;
		is_role_account?: boolean | null;
		is_catch_all?: boolean | null;
		has_mx_record?: boolean | null;
		/** Mail provider, or `unknown` */
		email_provider?: string | null;
		domain_age_days?: number | null;
		/** A likely correct address when the input looks like a typo */
		suggested_correction?: string | null;
	} | null;
	validated_at?: string | null;
};

export type AutoboundEmailVerifySingleResponse = {
	result?: AutoboundEmailVerifyResult | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** Present only on a **0-result** search. Explains which filters were applied and how to broaden them. */
export type AutoboundEmptyResultMeta = {
	filters_applied?: Record<string, AutoboundJsonValue> | null;
	suggestion?: string | null;
	/** Optional, additive (FISH-1653). Newest `detected_at` (ISO 8601) per requested signal type; `null` when the type has no data. Present only when the search window starts AFTER the newest data for at least one requested type (the explicit `detected_after`, or the default search floor). Absent when… */
	data_freshness?: Record<string, string | null> | null;
	/** Optional, additive (FISH-1653). Present together with `data_freshness`. One sentence per stale type. */
	freshness_suggestion?: string | null;
};

/** Coverage envelope showing how many signals exist before and after filters, which types are available, and the date range of data. */
export type AutoboundEnrichCoverage = {
	/** Total signals for the entity before any signal_types / signal_subtypes / detected_after filters */
	total_before_filters?: number | null;
	/** Signals remaining after applying requested filters */
	total_after_filters?: number | null;
	/** Signal types with at least one row for this entity */
	signal_types_available?: Array<string> | null;
	/** Look up by account only: stored signals of the account per type, before any filter. A look up by account returns only `total_before_filters` and `by_type`. */
	by_type?: Record<string, number> | null;
	date_range?: {
		earliest?: string | null;
		latest?: string | null;
	} | null;
};

/** Status of a bulk export job. The fields present depend on `status`: `processing` returns the minimal envelope; `ready` adds the download URL and result metadata; `failed` adds the error and any refund. */
export type AutoboundExportStatusResponse = {
	export_id?: string | null;
	status?: string | null;
	created_at?: string | null;
	/** When the download URL / file expires (~24h, present when `ready`) */
	expires_at?: string | null;
	/** Result file format (present when `ready`) */
	format?: string | null;
	/** Size of the result file in bytes (present when `ready`) */
	file_size_bytes?: number | null;
	/** Row count for a contact export (present when `ready`) */
	total_contacts?: number | null;
	/** Row count for a company export (present when `ready`) */
	total_companies?: number | null;
	/** Distinct topic count queried (present when `ready`) */
	topics_queried?: number | null;
	/** The effective `since` window used (contact exports, present when `ready`) */
	since?: string | null;
	/** The export's submit-time charge (body field, present when `ready` / `failed`). On `ready` the `x-credits-charged` header carries the same amount. On `failed` the header is 0 (the net charge after the refund), and the body carries both figures: this field and `credits_refunded`. */
	credits_charged?: number | null;
	/** Credits refunded on failure/timeout (null unless refunded; topic-based pricing only). When it equals `credits_charged`, the job's net charge is 0, as the `x-credits-charged: 0` header on the failed poll says. */
	credits_refunded?: number | null;
	/** Generic failure message (present when `failed`) */
	error?: string | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** Returned on accepting a bulk export job (HTTP 202). */
export type AutoboundExportSubmitResponse = {
	/** Optional, additive (SIG-660). Notes about the request, for example "We read 'industries' as 'industry'." See "Common input variations". */
	warnings?: Array<string> | null;
	/** Job ID. Poll `GET /v1/buyer-intent/exports/{exportId}`. Contact exports are `exp_`-prefixed; company exports are `cexp_`-prefixed. */
	export_id?: string | null;
	status?: string | null;
	/** Credits charged at submit (0 for exempt keys) */
	credits_charged?: number | null;
	/** Distinct topic count used to compute the charge */
	topics?: number | null;
	/** Per-topic rate applied */
	credits_per_topic?: number | null;
	/** Flat base charge (present only under topic-based export pricing) */
	base?: number | null;
	created_at?: string | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** One closed-list filter — values, match semantics, endpoints */
export type AutoboundFilterPicklist = {
	/** Accepted picklist values. Omitted while the vocabulary is still loading (see `note`); an empty array means the vocabulary has not been populated yet (the endpoint never 5xxs for a cold cache). */
	values?: Array<string> | null;
	/** How request values resolve against the picklist */
	match?: string | null;
	/** Endpoints that accept this filter */
	applies_to?: Array<string> | null;
	/** Request parameter names (range-style filters only) */
	params?: Array<string> | null;
	/** Whether `values` is an ordered bucket list (smallest first) */
	ordered?: boolean | null;
	/** Human-readable usage guidance */
	note?: string | null;
};

export type AutoboundFiltersResponse = {
	filters?: {
		industries?: AutoboundFilterPicklist | null;
		seniority?: AutoboundFilterPicklist | null;
		department?: AutoboundFilterPicklist | null;
		country?: AutoboundFilterPicklist | null;
		search_country?: AutoboundFilterPicklist | null;
		/** SIG-263: present only where the ticker lookup is on. `params` is ["ticker", "exchange"]; `exchanges` lists the accepted `exchange` values (exchange codes and MICs). */
		ticker?: {
			exchanges?: Array<string> | null;
			/** The pick list, one entry per listing (`value` is the `exchange` to send). */
			exchange_options?: Array<{
				value?: string | null;
				label?: string | null;
				suffix?: string | null;
				mic?: string | null;
			}> | null;
			match?: string | null;
			params?: Array<string> | null;
			applies_to?: Array<string> | null;
			note?: string | null;
		} | null;
		employee_count?: AutoboundFilterPicklist | null;
		revenue_buckets?: AutoboundFilterPicklist | null;
		size_buckets?: AutoboundFilterPicklist | null;
		company_size_buckets?: AutoboundFilterPicklist | null;
		/** Open catalog — discover per-type subtype vocabularies via its dedicated endpoint */
		signal_subtypes?: {
			see?: string | null;
		} | null;
		/** Open catalog — discover intent topics via its dedicated endpoint */
		topic_ids?: {
			see?: string | null;
		} | null;
	} | null;
	/** When the industries vocabulary was last refreshed (null if never loaded) */
	vocab_refreshed_at?: string | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** Whether the person's LinkedIn activity (posts, comments, reactions) is public, and the date we last checked. Free: it costs no credits. On `POST /v1/contacts/enrich` (the `contact` object) and on each person of `POST /v1/contacts/search`, for enabled workspaces only. It can be absent when the… */
export type AutoboundLinkedInActivity = {
	/** `public`: we can read the person's activity. `hidden`: the activity is hidden or the profile is private. A hidden read at most 30 days after a public read is treated as a failed read and stays `public`. `not_checked`: we have not checked this person yet (or the person has no LinkedIn URL). */
	status?: string | null;
	/** The date we last checked. `null` when `status` is `not_checked`. */
	checked_at?: string | null;
};

export type AutoboundLogsResponse = {
	logs?: Array<AutoboundRequestLogEntry> | null;
	total?: number | null;
	limit?: number | null;
	offset?: number | null;
	has_more?: boolean | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundMonitoringAddResponse = {
	/** Net-new records inserted. Each is charged 10 credits, except discovery-only (`reddit-company`) records, which are free. */
	accepted?: number | null;
	/** Records already in your pool (free). */
	duplicates?: number | null;
	total_records?: number | null;
	/** 10 × the accepted records that are not discovery-only (`reddit-company`). */
	credits_charged?: number | null;
	records?: Array<{
		/** Position of this record in the request array. */
		index?: number | null;
		status?: string | null;
		/** Pool entry UUID (present only for `accepted`). */
		id?: string | null;
		/** Present only on discovery-only (`reddit-company`) records. The record is stored free, but it does not add Reddit coverage. */
		warning?: string | null;
	}> | null;
	/** Present only when the batch has discovery-only (`reddit-company`) records. */
	warnings?: Array<{
		code?: string | null;
		indexes?: Array<number> | null;
		message?: string | null;
	}> | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** Present only when your credit balance could not pay for the whole answer, so it was cut. The header `x-credits-clamped: true` is set too, and `warnings` says the same in words. You are charged only for the records returned. Example: 50 records on the page, the balance pays for 25: `kept` 25,… */
export type AutoboundOverdraftClampNote = {
	reason?: string | null;
	/** Records returned (and charged). */
	kept?: number | null;
	/** Records this page had before the cut. */
	original?: number | null;
	/** Search pages read with `offset` only. Same as the top-level `next_offset`. */
	next_offset?: number | null;
	/** Billing page with the Starter pack selected. */
	buy_url?: string | null;
};

export type AutoboundPreviewCounts = {
	total?: AutoboundSearchTotal | null;
	net_new?: AutoboundSearchTotal | null;
	saved?: AutoboundSearchTotal | null;
};

/** `companies` (company preview) or `contacts` (contact preview). Each entity has `record_id` and `saved`. A saved entity has every field of the classic search entity. Any other entity has only: company = domain, name, linkedin_url, industries, employee_count_low, employee_count_high, revenue,… */
export type AutoboundPreviewSearchResponse = {
	companies?: Array<{
		record_id?: string | null;
		saved?: boolean | null;
		unlocked_addons?: Array<string> | null;
		available?: AutoboundRecordAvailability | null;
	}> | null;
	contacts?: Array<{
		record_id?: string | null;
		saved?: boolean | null;
		unlocked_addons?: Array<string> | null;
		available?: AutoboundRecordAvailability | null;
	}> | null;
	offset?: number | null;
	limit?: number | null;
	has_more?: boolean | null;
	view?: string | null;
	total?: AutoboundSearchTotal | null;
	counts?: AutoboundPreviewCounts | null;
	notice?: string | null;
	hint?: string | null;
	warnings?: Array<AutoboundJsonValue> | null;
	meta?: Record<string, AutoboundJsonValue> | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
	next_cursor?: string | null;
};

export type AutoboundRateLimitUsageResponse = {
	/** Maximum requests per window for your account */
	limit?: number | null;
	/** Requests counted in the current window. Can be above `limit` when requests were refused with 429. */
	used?: number | null;
	/** `max(0, limit - used)` */
	remaining?: number | null;
	window_seconds?: number | null;
	/** When the count starts again from 0 */
	resets_at?: string | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** What an unlock would give, as booleans and a count. Never a value. */
export type AutoboundRecordAvailability = {
	email?: boolean | null;
	/** Always false today (no phone data). */
	phone?: boolean | null;
	linkedin?: boolean | null;
	/** Preview rows only. */
	signals?: number | null;
};

export type AutoboundRequestLogEntry = {
	type?: string | null;
	method?: string | null;
	/** Full request path without the query string (e.g. /v1/buyer-intent/contacts). Rows logged before 2026-10-30 can hold the path relative to the endpoint group (e.g. /contacts). */
	path?: string | null;
	status?: number | null;
	latency_ms?: number | null;
	timestamp?: string | null;
	/** Credits this request cost. null on rows logged before this field was returned. */
	credit_charged?: number | null;
};

export type AutoboundSearchCountsResponse = {
	/** The count with every filter applied. */
	total?: {
		value?: number | null;
		relation?: string | null;
	} | null;
	/** The window of the signal facts the counts use (7, 30, 90 or 365). */
	range_days?: number | null;
	/** False when the counts could not match the range or a filter exactly (see `note`). */
	exact?: boolean | null;
	/** Why the counts are not exact, in plain words. Null when exact. */
	note?: string | null;
	/** One list per asked facet: `{value, count}`, the most first. Values use the vocabulary of GET /v1/filters. `signal_subtypes` values are `type:subtype`. `employee_count` values are the company_size_buckets labels, with `min` and `max` (null = open). Values with 0 come last: every value of a closed… */
	facets?: Record<
		string,
		Array<{
			value?: string | null;
			count?: number | null;
			min?: number | null;
			max?: number | null;
		}>
	> | null;
	/** Facets whose count ran out of time (not in `facets`; show no number, never 0). A complete count runs in the background: retry in a few seconds. */
	missing_facets?: Array<string> | null;
	source?: string | null;
	warnings?: Array<string> | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** Behind a workspace switch. The dates the search actually read. A person or company filter, a kind filter on a busy signal type and signal_filters cut the range for speed; each cut counts back from the newest delivery of the asked signal types, so the newest delivery stays inside. `notice` keeps… */
export type AutoboundSearchRange = {
	from?: string | null;
	/** The end of the range (detected_before, at most now). */
	to?: string | null;
	days?: number | null;
	/** True when a speed limit shortened the asked range. */
	cut?: boolean | null;
	/** The binding cut. entity_filter = a person or company filter; subtype_filter = a kind filter on a busy signal type; signal_filters = filters on signal details; past_end = a range that ends in the past with no start; mv_window = a search with no person, company or kind filter reads only the last… */
	reason?: string | null;
};

/** Present only when the request sent `include_total: true` and the feature is on for the workspace. The number of matching companies (or contacts) for the same filters and window as the page. `relation: "gte"` means at least `value`: the count stopped at its cap (10,000), so show "10,000+"; or,… */
export type AutoboundSearchTotal = {
	value?: number | null;
	relation?: string | null;
} | null;

export type AutoboundSignalField = {
	/** The path inside the signal `data` (`a`, `a.b`, or `a[].b` for each object of the array `a`). */
	key?: string | null;
	label?: string | null;
	kind?: string | null;
	operators?: Array<string> | null;
	unit?: string | null;
	/** enum - every known value; tags - the 50 most frequent values (more via `GET /v1/signals/fields/values`). */
	values?: Array<string> | null;
	/** Share of recent signals of the type (or of its `subtypes`) that have the field. */
	fill?: number | null;
	/** The field exists only for these subtypes. */
	subtypes?: Array<string> | null;
};

export type AutoboundSignalFieldsResponse = {
	/** Signal type -> its filterable fields. A type that is not listed has none. */
	fields?: Record<string, Array<AutoboundSignalField>> | null;
	/** Field kind -> its operators. */
	operators?: Record<string, Array<string>> | null;
	/** When the field profile (fill and values) was built. */
	generated_at?: string | null;
	/** True when `signal_filters` is on for the caller's workspace. */
	filters_enabled?: boolean | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** A single signal record */
export type AutoboundSignalResult = {
	/** Unique signal identifier */
	signal_id?: string | null;
	signal_type?: AutoboundSignalTypeSlug | null;
	/** Signal subtype for more specific categorization */
	signal_subtype?: string | null;
	/** Human-readable signal title. Frequently empty for many signal types — consumers rendering UI should fall back to `signal_subtype` or `data.summary` when this field is blank. */
	signal_name?: string | null;
	/** When the signal was detected (ISO-8601) */
	detected_at?: string | null;
	/** Whether this signal is associated with a company or contact */
	association?: string | null;
	/** The company the signal is about. **Absent inside an entity response when it is the parent company (2.8.0):** the top-level `company` of `POST /v1/companies/enrich` and `POST /v1/contacts/enrich`, or the result itself on `POST /v1/companies/search`. Present on `GET /v1/signals/{signal_id}` and… */
	company?: AutoboundCompanyInfo | null;
	/** Contact info (null for company-level signals). Canonical fields (SA-1189) sit alongside the legacy `name`/`title` aliases — see the shared ContactInfo schema. **Absent inside an entity response when it is the parent contact (2.8.0):** the top-level `contact` of `POST /v1/contacts/enrich`, or the… */
	contact?: {
		first_name?: string | null;
		last_name?: string | null;
		full_name?: string | null;
		email?: string | null;
		job_title?: string | null;
		linkedin_url?: string | null;
		city?: string | null;
		state?: string | null;
		country?: string | null;
		/** Deprecated (SA-1189): use `full_name`. */
		name?: string | null;
		/** Deprecated (SA-1189): use `job_title`. */
		title?: string | null;
	} | null;
	/** Signal-specific payload (shape varies by signal_type) */
	data?: Record<string, AutoboundJsonValue> | null;
	/** Internal beta, not generally available. `"live"` marks a LinkedIn post that `POST /v1/companies/enrich` or `POST /v1/contacts/enrich` read live for this request and did not store (its `signal_id` starts with `live-li-` and `GET /v1/signals/{signal_id}` answers 404). Enriched fields such as… */
	source?: string | null;
	/** Only on a look up by account (`POST /v1/companies/enrich` with `twitter_url`, `twitter_handle`, `youtube_url`, `glassdoor_url` or `glassdoor_id`): the account that the signal came from. `url` is the URL stored on the signal when it has one. Absent on every other answer. */
	source_account?: AutoboundSourceAccount | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** Canonical signal type slug. Legacy SEC slugs (`10k`, `10q`, `8k`, `6k`, `20f`) and other registered aliases are also accepted and are resolved server-side to the canonical value. */
export type AutoboundSignalTypeSlug = string;

export type AutoboundSignalTypesWithCountsResponse = {
	signal_types?: Array<{
		type?: AutoboundSignalTypeSlug | null;
		association?: string | null;
		description?: string | null;
		count?: number | null;
		/** Newest signal of this type when freshness is requested. */
		newest_detected_at?: string | null;
		/** How often this signal type's data is refreshed */
		refresh_cadence?: string | null;
		/** Nominal refresh period in hours */
		refresh_hours?: number | null;
		/** The known `signal_subtype` vocabulary for this type — the valid values for the search and enrich endpoints' `signal_subtypes` filter. Absent when no vocabulary is known yet for the type. Discovery only: the filter accepts any string (unknown values simply match 0 signals). SEC filing types share… */
		subtypes?: Array<string> | null;
	}> | null;
	total_signals?: number | null;
	counted_at?: string | null;
};

/** A Twitter, YouTube or Glassdoor account (look up by account). */
export type AutoboundSourceAccount = {
	platform?: string | null;
	/** The account key: the lowercase Twitter handle, the YouTube channel ID (`UC...`, case kept) or the Glassdoor employer ID. */
	account_id?: string | null;
	/** The profile URL. For Glassdoor it is the URL stored on a signal, or `null` when no signal has one. */
	url?: string | null;
	/** Top-level `account` only, when `youtube_url` was a YouTube handle: the handle that was sent, lowercase with `@`. `account_id` is the channel ID it resolved to. Absent otherwise. */
	handle?: string | null;
};

export type AutoboundStatsResponse = {
	total_signals?: number | null;
	total_types?: number | null;
	signal_types?: Array<{
		type?: AutoboundSignalTypeSlug | null;
		count?: number | null;
	}> | null;
	last_detected_at?: string | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

/** Expanded topic metadata, resolved from the b2b taxonomy by `topic_id`. `null` only when the id is not in the taxonomy. Use this instead of the bare `topic_id` for display. (The same object is returned by company search, company export, the company timeline, contact search and contact export.) */
export type AutoboundTopicMeta = {
	id?: string | null;
	name?: string | null;
	category?: string | null;
	subcategory?: string | null;
	/** Whether this topic represents a specific product/vendor. */
	is_product?: boolean | null;
} | null;

export type AutoboundTypeHistoryResponse = {
	type?: AutoboundSignalTypeSlug | null;
	interval?: string | null;
	history?: Array<{
		period?: string | null;
		count?: number | null;
	}> | null;
	total?: number | null;
	/** Trace ID and credits from the response headers when present. */
	responseHeaders?: {
		requestId?: string | null;
		creditsRemaining?: number | null;
		creditsActionCost?: number | null;
		creditsCharged?: number | null;
	} | null;
};

export type AutoboundOperationInputs = {
	'account.get': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'account.getRateLimit': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'account.getStats': {
		/** Count only signals detected on or after this date (ISO 8601, such as `2026-10-01`). */
		since?: string;
		/** Count only company signal types (`company`) or only contact signal types (`contact`). Leave it out to count both. */
		association?: 'company' | 'contact';
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'account.listFilters': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'alerts.create': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		name: string;
		/** true = the alert sends on its schedule. false = paused. */
		on?: boolean;
		target: AutoboundAlertTargetInput;
		/** Ids from `GET /v1/alerts/signal-options`, or `type:<signal_type>` / `sub:<signal_type>:<subtype>`. Empty = every signal. At most 25 subtypes for companies and 25 for people. People signals need people to watch, and company signals need companies (400 if not). */
		choices?: Array<string>;
		filters?: AutoboundAlertFiltersInput;
		schedule: AutoboundAlertScheduleInput;
		channels: AutoboundAlertChannelsInput;
	};
	'alerts.delete': {
		/** The alert id, from `POST /v1/alerts` or `GET /v1/alerts`. */
		id: string;
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'alerts.get': {
		/** The alert id, from `POST /v1/alerts` or `GET /v1/alerts`. */
		id: string;
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'alerts.list': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'alerts.listRuns': {
		/** The alert id, from `POST /v1/alerts` or `GET /v1/alerts`. */
		id: string;
		/** The most sends to return. */
		limit?: number;
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'alerts.listSignalOptions': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'alerts.listSignals': {
		/** The alert id, from `POST /v1/alerts` or `GET /v1/alerts`. */
		id: string;
		/** The `cursor` of the last call (the start time of a send, ISO 8601). Leave it out for the last 50 sends. */
		after?: string;
		/** The most signals to return. Whole sends only. */
		limit?: number;
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'alerts.preview': {
		/** The alert id, from `POST /v1/alerts` or `GET /v1/alerts`. */
		id: string;
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'alerts.update': {
		/** The alert id, from `POST /v1/alerts` or `GET /v1/alerts`. */
		id: string;
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		name?: string;
		/** false = pause. true = resume (also clears `paused_reason`). */
		on?: boolean;
		target?: AutoboundAlertTargetInput;
		choices?: Array<string>;
		filters?: AutoboundAlertFiltersInput;
		schedule?: Partial<AutoboundAlertScheduleInput>;
		channels?: AutoboundAlertChannelsInput;
	};
	'buyerIntent.downloadExport': {
		/** Export job ID. Contact exports match `^exp_[a-f0-9]{12}$`; company exports match `^cexp_[a-f0-9]{12}$`. */
		exportId: string;
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'buyerIntent.exportCompanies': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		/** Topic IDs to export (1-1000). Duplicates are de-duplicated before charging and querying. */
		topic_ids: Array<string>;
		/** Minimum composite intent score (`>=`). Default 75. 50 is the company's normal level; 60 and up means more than usual. **Serving floor:** scores down to 50 are stored, with or without company filters. Values below the floor are accepted but cannot surface lower-scoring companies. */
		composite_min?: number;
		industry?: string;
		company_revenue_min?: string;
		company_size_min?: string;
		/** Exact revenue buckets. Returns companies at companies in any of these buckets, such as `["10 Million to 25 Million", "25 Million to 50 Million"]`. Use `/v1/buyer-intent/filters` (`revenue_buckets`) for valid values. Ignored when `company_revenue_min` is also sent. */
		company_revenue?: Array<string>;
		/** Exact employee-count buckets. Returns companies at companies in any of these buckets. Use `/v1/buyer-intent/filters` (`size_buckets`) for valid values. Ignored when `company_size_min` is also sent. */
		company_size?: Array<string>;
		company_domain?: string;
		has_linkedin?: boolean;
		/** Filter by the company's **HQ country**. Send ISO-2 codes (`["US", "DE"]`); ISO-3 codes and country names (`"Germany"`) are accepted and normalized. An unknown value is a 400 with suggestions. Companies with no known HQ country are left out of a filtered result. `company_country` is an alias:… */
		country?: Array<string>;
		/** Filter by the company's HQ country. Alias for `country` (same filter). When both are sent, their values are unioned. */
		company_country?: Array<string>;
		limit?: number;
	};
	'buyerIntent.exportContacts': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		/** Topic IDs to export (1-1000). Duplicates are de-duplicated before charging and querying. */
		topic_ids: Array<string>;
		/** Lower bound on `signal_date` (`YYYY-MM-DD`). Defaults to 14 days ago when omitted. May not be more than 30 days in the past. */
		since?: string;
		/** Filter by seniority level */
		seniority?: Array<'Staff' | 'Manager' | 'Director' | 'Vp' | 'Cxo'>;
		/** Filter by department */
		department?: Array<
			| 'Administrative'
			| 'Community And Social Services'
			| 'Education'
			| 'Engineering'
			| 'Executive'
			| 'Finance'
			| 'Government'
			| 'Health Services'
			| 'Human Resources'
			| 'Information Technology'
			| 'Legal'
			| 'Marketing'
			| 'Media And Communications'
			| 'Military And Protective Services'
			| 'Operations'
			| 'Product Management'
			| 'Real Estate'
			| 'Sales'
		>;
		/** Substring match on job title (case-insensitive) */
		job_title?: string;
		/** Substring match on industry (case-insensitive) */
		industry?: string;
		/** Minimum revenue bucket. Use `/v1/buyer-intent/filters` for valid values. */
		company_revenue_min?: string;
		/** Minimum employee-count bucket. Use `/v1/buyer-intent/filters` for valid values. */
		company_size_min?: string;
		/** Exact revenue buckets. Returns contacts at companies in any of these buckets, such as `["10 Million to 25 Million", "25 Million to 50 Million"]`. Use `/v1/buyer-intent/filters` (`revenue_buckets`) for valid values. Ignored when `company_revenue_min` is also sent. */
		company_revenue?: Array<string>;
		/** Exact employee-count buckets. Returns contacts at companies in any of these buckets. Use `/v1/buyer-intent/filters` (`size_buckets`) for valid values. Ignored when `company_size_min` is also sent. */
		company_size?: Array<string>;
		/** Filter by company HQ country (the country of the contact's company) */
		country?: Array<string>;
		/** Filter to one company. Same matching as `company_domain` on `POST /v1/buyer-intent/contacts`: registrable domain; case, scheme, `www.`, path, port and subdomains are ignored; hosting-platform hosts match only that host. */
		company_domain?: string;
		/** Only export contacts with a business email */
		has_email?: boolean;
		/** Only export contacts with a LinkedIn URL */
		has_linkedin?: boolean;
		/** Only export contacts with a mobile phone number */
		has_mobile?: boolean;
		/** Only export contacts with a validated email address */
		email_validated?: boolean;
		/** Maximum rows to export */
		limit?: number;
	};
	'buyerIntent.getCompanyTimeline': {
		/** Company domain (bare domain, max 253 chars, no whitespace). */
		domain: string;
		/** Max rows to return, highest score first. */
		limit?: number;
		/** Only these topic IDs; comma-separated or repeated, at most 1,000. */
		topic_ids?: Array<string>;
		/** Minimum composite score, `>=` filter. Default 75. Scores down to 50 are returned. */
		composite_min?: number;
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'buyerIntent.getExport': {
		/** Export job ID. Contact exports match `^exp_[a-f0-9]{12}$`; company exports match `^cexp_[a-f0-9]{12}$`. */
		exportId: string;
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'buyerIntent.listFilters': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'buyerIntent.listTopics': {
		/** Fuzzy search string matched against topic name, description, category, and subcategory. */
		q?: string;
		/** Filter by exact category (case-insensitive). */
		category?: string;
		/** Filter by exact subcategory (case-insensitive). */
		sub_category?: string;
		/** Filter to product topics (true) or non-product topics (false). */
		is_product?: 'true' | 'false';
		/** Page number (1-indexed). */
		page?: number;
		/** Results per page. */
		page_size?: number;
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'buyerIntent.searchCompanies': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		/** Topic IDs to find surging companies for (1-10) */
		topic_ids: Array<string>;
		/** Minimum composite intent score (`>=`). Default 75. 50 is the company's normal level; 60 and up means more than usual. **Serving floor:** scores down to 50 are stored, with or without company filters. Values below the floor are accepted but cannot surface lower-scoring companies; the response… */
		composite_min?: number;
		/** Substring match on industry (case-insensitive) */
		industry?: string;
		/** Minimum revenue bucket. Use `/v1/buyer-intent/filters` for valid values. */
		company_revenue_min?: string;
		/** Minimum employee-count bucket. Use `/v1/buyer-intent/filters` for valid values. */
		company_size_min?: string;
		/** Exact revenue buckets. Returns companies at companies in any of these buckets, such as `["10 Million to 25 Million", "25 Million to 50 Million"]`. Use `/v1/buyer-intent/filters` (`revenue_buckets`) for valid values. Ignored when `company_revenue_min` is also sent. */
		company_revenue?: Array<string>;
		/** Exact employee-count buckets. Returns companies at companies in any of these buckets. Use `/v1/buyer-intent/filters` (`size_buckets`) for valid values. Ignored when `company_size_min` is also sent. */
		company_size?: Array<string>;
		/** Filter to a specific company domain */
		company_domain?: string;
		/** Only return companies with a LinkedIn URL */
		has_linkedin?: boolean;
		/** Filter by the company's **HQ country**. Send ISO-2 codes (`["US", "DE"]`); ISO-3 codes and country names (`"Germany"`) are accepted and normalized. An unknown value is a 400 with suggestions. Companies with no known HQ country are left out of a filtered result. `company_country` is an alias:… */
		country?: Array<string>;
		/** Filter by the company's HQ country. Alias for `country` (same filter). When both are sent, their values are unioned. */
		company_country?: Array<string>;
		page_size?: number;
		/** Cursor from a previous response's `next_cursor` for keyset pagination */
		cursor?: string;
		limit?: number;
	};
	'buyerIntent.searchContacts': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		/** Topic IDs to find contacts for (1-10) */
		topic_ids: Array<string>;
		/** Lower bound on `signal_date` (`YYYY-MM-DD`). Defaults to the most recent 14 days when omitted. A `since` older than 30 days is clamped to 30 days; the response then includes `effective_since` and `notice`. */
		since?: string;
		/** Filter by seniority level */
		seniority?: Array<'Staff' | 'Manager' | 'Director' | 'Vp' | 'Cxo'>;
		/** Filter by department */
		department?: Array<
			| 'Administrative'
			| 'Community And Social Services'
			| 'Education'
			| 'Engineering'
			| 'Executive'
			| 'Finance'
			| 'Government'
			| 'Health Services'
			| 'Human Resources'
			| 'Information Technology'
			| 'Legal'
			| 'Marketing'
			| 'Media And Communications'
			| 'Military And Protective Services'
			| 'Operations'
			| 'Product Management'
			| 'Real Estate'
			| 'Sales'
		>;
		/** Substring match on job title (case-insensitive) */
		job_title?: string;
		/** Substring match on industry (case-insensitive) */
		industry?: string;
		/** Minimum revenue bucket. Returns contacts at companies in this bucket or higher. Use `/v1/buyer-intent/filters` for valid values. */
		company_revenue_min?: string;
		/** Minimum employee-count bucket. Returns contacts at companies in this bucket or higher. Use `/v1/buyer-intent/filters` for valid values. */
		company_size_min?: string;
		/** Exact revenue buckets. Returns contacts at companies in any of these buckets, such as `["10 Million to 25 Million", "25 Million to 50 Million"]`. Use `/v1/buyer-intent/filters` (`revenue_buckets`) for valid values. Ignored when `company_revenue_min` is also sent. */
		company_revenue?: Array<string>;
		/** Exact employee-count buckets. Returns contacts at companies in any of these buckets. Use `/v1/buyer-intent/filters` (`size_buckets`) for valid values. Ignored when `company_size_min` is also sent. */
		company_size?: Array<string>;
		/** Filter by **company** country (matches the contact's company location, not a contact-level country). Legacy spelling — `company_country` is the explicit alias for the same filter. When both are supplied, their values are unioned. */
		country?: Array<string>;
		/** Filter by company country. Explicit alias for `country` (same predicate). When both are supplied, their values are unioned. */
		company_country?: Array<string>;
		/** Filter to one company. Matched on the registrable domain: case, scheme, a leading `www.`, path, port and subdomains are ignored (`https://www.Acme.com/about` and `jobs.acme.com` both match `acme.com`). Hosting-platform hosts (for example `acme.myshopify.com`, `x.github.io`) match only that host. */
		company_domain?: string;
		/** Only return contacts with a business email */
		has_email?: boolean;
		/** Only return contacts with a LinkedIn URL */
		has_linkedin?: boolean;
		/** Only return contacts with a mobile phone number */
		has_mobile?: boolean;
		/** Only return contacts with a validated email address */
		email_validated?: boolean;
		/** Results per page. `limit` is also read as `page_size`, with a note in `warnings`. Both with different values is a 400. */
		page_size?: number;
		/** Cursor from a previous response's `next_cursor` for keyset pagination */
		cursor?: string;
		limit?: number;
	};
	'companies.countSearch': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		/** Same as on `POST /v1/companies/search`. */
		query?: string;
		/** Same as on `POST /v1/companies/search`. */
		company_domains?: Array<string>;
		/** Same as on `POST /v1/companies/search`. */
		company_domain?: string;
		/** Same as on `POST /v1/companies/search`. */
		industries?: Array<string>;
		/** Same as on `POST /v1/companies/search`. */
		employee_count_min?: number;
		/** Same as on `POST /v1/companies/search`. */
		employee_count_max?: number;
		/** Same as on `POST /v1/companies/search`. */
		revenue_min?: string;
		/** Same as on `POST /v1/companies/search`. */
		revenue_max?: string;
		/** Same as on `POST /v1/companies/search`. */
		country?: Array<string>;
		/** Same as on `POST /v1/companies/search`. */
		company_country?: Array<string>;
		/** Same as on `POST /v1/companies/search`. */
		hq_state?: Array<string>;
		/** Same as on `POST /v1/companies/search`. */
		hq_city?: Array<string>;
		/** Same as on `POST /v1/companies/search`. */
		founded_year_min?: number;
		/** Same as on `POST /v1/companies/search`. */
		founded_year_max?: number;
		/** Same as on `POST /v1/companies/search`. */
		b2b?: boolean;
		/** Same as on `POST /v1/companies/search`. */
		b2c?: boolean;
		/** Same as on `POST /v1/companies/search`. */
		has_signals?: boolean;
		/** Same as on `POST /v1/companies/search`. */
		served_only?: boolean;
		/** Signal types (optional). Counts only entities with one of them in the range. */
		signal_types?: Array<string>;
		/** One signal subtype (joined with `signal_subtypes`). */
		signal_subtype?: string;
		/** Signal subtypes, across all `signal_types` (as the search). */
		signal_subtypes?: Array<string>;
		/** Start of the range. Default: the search's default range. */
		detected_after?: string;
		/** End of the range. The counts always count back from today: a past value sets `exact` false. */
		detected_before?: string;
		/** Accepted and not counted (`exact` false). */
		signal_filters?: AutoboundJsonValue;
		/** Accepted and not counted (`exact` false). */
		content_filters?: AutoboundJsonValue;
		/** Optional. Groups of signals (for example the page's Popular signals: "New CEO" = sec-8k and sec-10q with the kind ceoChange). The `signal_groups` facet gives one exact count per group, in this order, 0 when nothing matches: every other filter applies, the request's own signal_types /… */
		signal_groups?: Array<{
			id: string;
			signal_types?: Array<string>;
			signal_subtypes?: Array<string>;
		}>;
		/** Optional. The employee_count facet counts these ranges instead of the company_size_buckets (for example the page's size buttons 11-50 and 10001+). Values are "min-max" or "min+" (max null = no top). Same overlap rule as the employee_count filter. */
		employee_ranges?: Array<{
			min: number;
			max?: number | null;
		}>;
		/** The facets to count. Default: all for the entity. Companies: signal_types, signal_subtypes, signal_groups (only with the signal_groups field), industries, employee_count, revenue, country. Contacts add contact_country, seniority, department. */
		facets?: Array<string>;
		/** As on the search with no signal_types; joined with `signal_types`. */
		signal_types_any?: Array<string>;
		/** As on the search with no signal_types; joined with `signal_subtypes`. */
		signal_subtypes_any?: Array<string>;
		/** As on the search with no signal_types (7, 30, 90 or 365). Used when `detected_after` is not set. */
		signal_window_days?: number;
		limit?: number;
		offset?: number;
		cursor?: string;
		include_total?: boolean;
		signals_per_entity?: number;
		view?: string;
	};
	'companies.enrich': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		/** Company domain (e.g. "stripe.com") */
		domain?: string;
		/** Company name */
		company_name?: string;
		/** Company LinkedIn URL */
		linkedin_url?: string;
		/** Look up by stock ticker (staged rollout). A bare ticker is the US listing (`AAPL`, `BRK-B`); a foreign listing has its exchange suffix (`T.TO`, `SAP.DE`, `7203.T`). Takes precedence over the other company keys. `match_basis` is `ticker`. */
		ticker?: string;
		/** Optional, with `ticker`: an exchange code or MIC (`NYSE`, `XNYS`, `TSX`, `XTSE`, `XETRA`, ...) that stands for the ticker's suffix. Unknown values return `400 unknown_exchange` with the accepted list. */
		exchange?: string;
		/** Look up by account: a Twitter / X profile or post URL (`https://x.com/<handle>` or `https://twitter.com/<handle>`). Finds `twitter-company-posts` signals. `match_basis` is `twitter_handle`. */
		twitter_url?: string;
		/** Look up by account: a Twitter / X handle, with or without `@` (not case-sensitive). Finds `twitter-company-posts` signals. `match_basis` is `twitter_handle`. */
		twitter_handle?: string;
		/** Look up by account: a YouTube channel URL (`https://www.youtube.com/channel/UC<22 characters>`), the bare `UC...` channel ID (case-sensitive), or a handle (`https://www.youtube.com/@<handle>` or `@<handle>`, looked up on YouTube at request time; being turned on workspace by workspace). `/c/` and… */
		youtube_url?: string;
		/** Look up by account: a Glassdoor URL that has the employer ID as `EI_IE<id>` (for example the Overview page). Finds `glassdoor-company` signals. `match_basis` is `glassdoor_id`. */
		glassdoor_url?: string;
		/** Look up by account: the numeric Glassdoor employer ID, as a number or a string of digits. Finds `glassdoor-company` signals. `match_basis` is `glassdoor_id`. */
		glassdoor_id?: number | string;
		/** Filter by signal types */
		signal_types?: Array<AutoboundSignalTypeSlugInput>;
		/** Filter by a single signal subtype. Prefer `signal_subtypes` (array); when both are sent they are unioned (the singular value acts as one more array member). */
		signal_subtype?: string;
		/** Filter by signal subtypes — OR within the array (a signal matching ANY value passes). CROSS-TYPE: the list applies across ALL requested signal_types; SEC filing types share content-tag subtypes, so e.g. {"signal_types":["sec-8k","sec-10k"],"signal_subtypes":["aiInvestment"]} is a first-class… */
		signal_subtypes?: Array<string>;
		/** Only return signals detected on or after this date */
		detected_after?: string;
		limit?: number;
		/** What to return when we know the company but have no signals for it. `true`: the company profile with `signals: []` and `profile_only: true`, for 1 credit. `false`: `404 company_not_found`, for 0 credits. Leave it out to use your workspace setting. */
		include_profile?: boolean;
	};
	'companies.previewSearch': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		/** Required, except in a workspace with "Search without a signal" (staged rollout): there you can leave it out (or send `[]`) to search every company, with or without a signal. */
		signal_types?: Array<AutoboundSignalTypeSlugInput>;
		/** Filter by a single signal subtype. Prefer `signal_subtypes` (array); when both are sent they are unioned (the singular value acts as one more array member). */
		signal_subtype?: string;
		/** Filter by signal subtypes — OR within the array (a signal matching ANY value passes). CROSS-TYPE: the list applies across ALL requested signal_types; SEC filing types share content-tag subtypes, so e.g. {"signal_types":["sec-8k","sec-10k"],"signal_subtypes":["aiInvestment"]} is a first-class… */
		signal_subtypes?: Array<string>;
		/** ISO-8601 lower bound. Defaults to 50 days ago when omitted, so monthly-cadence signal types always have their latest batch in the default window (bounds the GROUP BY scan; pass an older value to query further back). NOTE: a search with an entity filter (industries, employee_count_min/max,… */
		detected_after?: string;
		detected_before?: string;
		limit?: number;
		offset?: number;
		/** How many of each company's most-recent signals to attach. */
		signals_per_entity?: number;
		/** Look up by stock ticker (staged rollout). A bare ticker is the US listing (`AAPL`, `BRK-B`); a foreign listing has its exchange suffix (`T.TO`, `SAP.DE`, `7203.T`). Search then filters to that company's domain (takes precedence over `company_domains`). `match_basis` is `ticker`. */
		ticker?: string;
		/** Optional, with `ticker`: an exchange code or MIC (`NYSE`, `XNYS`, `TSX`, `XTSE`, `XETRA`, ...) that stands for the ticker's suffix. Unknown values return `400 unknown_exchange` with the accepted list. */
		exchange?: string;
		/** Filter to signals about these company domains (e.g., ["snowflake.com"]). Rolling out by workspace: where it is on, a blank value (`""`, spaces, `"https://"`) returns a 400 `invalid_filter_value` that names the value (0 credits), and `company_domain` is added to this list. Where it is not on yet,… */
		company_domains?: Array<string>;
		/** Singular alias for company_domains. */
		company_domain?: string;
		/** Filter by company industry. */
		industries?: Array<string>;
		/** Minimum company employee count. */
		employee_count_min?: number;
		/** Maximum company employee count. Must be >= 1 — omit it for no upper bound (0 is rejected with a 400; it can never match). */
		employee_count_max?: number;
		/** Minimum annual-revenue bucket, inclusive (enrichment-backed). One of "Under 1 Million", "1 Million to 5 Million", "5 Million to 10 Million", "10 Million to 25 Million", "25 Million to 50 Million", "50 Million to 100 Million", "100 Million to 250 Million", "250 Million to 500 Million", "500… */
		revenue_min?: string;
		/** Maximum annual-revenue bucket, inclusive. Same bucket labels as revenue_min. */
		revenue_max?: string;
		/** Company HQ country (the response's `hq_country`). ISO-2 or ISO-3 codes (plus XK / XKX, e.g. "DE" or "DEU") or names, case-insensitive. Companies with no known HQ country never match (~72% of search companies have one). Unknown value: 400, 0 credits (did-you-mean for a misspelled name; a 2-letter… */
		country?: Array<string>;
		/** Alias for `country` (company HQ country). Both are unioned. */
		company_country?: Array<string>;
		content_filters?: AutoboundContentFiltersInput;
		/** true adds `counts` (total, net_new, saved) and `total` (the count of the chosen view). */
		include_total?: boolean;
		signal_filters?: AutoboundSignalFiltersInput;
		/** No signal_types only. Free text on the company name: every word must match, and the last word matches as a prefix ("acm" finds Acme). An exact website (`acme.com`) matches too. Results are then ranked by match quality. */
		query?: string;
		/** No signal_types only. Company HQ state or region, the exact value as returned in `hq_state` (e.g. "Texas"). */
		hq_state?: Array<string>;
		/** No signal_types only. Company HQ city, the exact value as returned in `hq_city` (e.g. "Austin"). */
		hq_city?: Array<string>;
		/** No signal_types only. Founded in this year or later. */
		founded_year_min?: number;
		/** No signal_types only. Founded in this year or earlier. */
		founded_year_max?: number;
		/** No signal_types only. `true` = only companies that sell to businesses; `false` = only companies that do not. */
		b2b?: boolean;
		/** No signal_types only. `true` = only companies that sell to consumers; `false` = only companies that do not. */
		b2c?: boolean;
		/** No signal_types only. `true` = only companies with at least one signal; `false` = only companies with none. */
		has_signals?: boolean;
		/** No signal_types only. Companies with a signal of ANY of these types in the last `signal_window_days`. The answer still lists companies, not signals (`signals` is empty). Unknown type: 400. */
		signal_types_any?: Array<AutoboundSignalTypeSlugInput>;
		/** No signal_types only. Companies with a signal of ANY of these subtypes (from any type) in the last `signal_window_days`. Exact values from `GET /v1/signals/types?include_counts=true`. */
		signal_subtypes_any?: Array<string>;
		/** No signal_types only. The window of `signal_types_any` and `signal_subtypes_any`, in days, by detection date. */
		signal_window_days?: 7 | 30 | 90 | 365;
		/** No signal_types only. `false` (default) = every live company (about 80 million), the companies with full data first. `true` = only the companies with full data (`data_level: full`, about 17 million). A filter on industry, employee count or revenue already leaves out most limited companies,… */
		served_only?: boolean;
		/** No signal_types only. The `next_cursor` of the previous page, unchanged, to read the next page. Use it to read deeper than 10,000 rows; do not send it with `offset`. */
		cursor?: string;
		/** Staged rollout ("Companies like these"). 1 to 5 companies: a website (`"stripe.com"`) or the `id` of a company from an earlier answer. The answer lists the companies whose description is closest to them, closest first (a small lift for a company with a LinkedIn page and an employee count), with… */
		like?: Array<string>;
		/** total = every match; net_new = not saved by this workspace; saved = saved by this workspace. */
		view?: 'total' | 'net_new' | 'saved';
	};
	'companies.search': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		/** Required, except in a workspace with "Search without a signal" (staged rollout): there you can leave it out (or send `[]`) to search every company, with or without a signal. */
		signal_types?: Array<AutoboundSignalTypeSlugInput>;
		/** Filter by a single signal subtype. Prefer `signal_subtypes` (array); when both are sent they are unioned (the singular value acts as one more array member). */
		signal_subtype?: string;
		/** Filter by signal subtypes — OR within the array (a signal matching ANY value passes). CROSS-TYPE: the list applies across ALL requested signal_types; SEC filing types share content-tag subtypes, so e.g. {"signal_types":["sec-8k","sec-10k"],"signal_subtypes":["aiInvestment"]} is a first-class… */
		signal_subtypes?: Array<string>;
		/** ISO-8601 lower bound. Defaults to 50 days ago when omitted, so monthly-cadence signal types always have their latest batch in the default window (bounds the GROUP BY scan; pass an older value to query further back). NOTE: a search with an entity filter (industries, employee_count_min/max,… */
		detected_after?: string;
		detected_before?: string;
		limit?: number;
		offset?: number;
		/** How many of each company's most-recent signals to attach. */
		signals_per_entity?: number;
		/** Look up by stock ticker (staged rollout). A bare ticker is the US listing (`AAPL`, `BRK-B`); a foreign listing has its exchange suffix (`T.TO`, `SAP.DE`, `7203.T`). Search then filters to that company's domain (takes precedence over `company_domains`). `match_basis` is `ticker`. */
		ticker?: string;
		/** Optional, with `ticker`: an exchange code or MIC (`NYSE`, `XNYS`, `TSX`, `XTSE`, `XETRA`, ...) that stands for the ticker's suffix. Unknown values return `400 unknown_exchange` with the accepted list. */
		exchange?: string;
		/** Filter to signals about these company domains (e.g., ["snowflake.com"]). Rolling out by workspace: where it is on, a blank value (`""`, spaces, `"https://"`) returns a 400 `invalid_filter_value` that names the value (0 credits), and `company_domain` is added to this list. Where it is not on yet,… */
		company_domains?: Array<string>;
		/** Singular alias for company_domains. */
		company_domain?: string;
		/** Filter by company industry. */
		industries?: Array<string>;
		/** Minimum company employee count. */
		employee_count_min?: number;
		/** Maximum company employee count. Must be >= 1 — omit it for no upper bound (0 is rejected with a 400; it can never match). */
		employee_count_max?: number;
		/** Minimum annual-revenue bucket, inclusive (enrichment-backed). One of "Under 1 Million", "1 Million to 5 Million", "5 Million to 10 Million", "10 Million to 25 Million", "25 Million to 50 Million", "50 Million to 100 Million", "100 Million to 250 Million", "250 Million to 500 Million", "500… */
		revenue_min?: string;
		/** Maximum annual-revenue bucket, inclusive. Same bucket labels as revenue_min. */
		revenue_max?: string;
		/** Company HQ country (the response's `hq_country`). ISO-2 or ISO-3 codes (plus XK / XKX, e.g. "DE" or "DEU") or names, case-insensitive. Companies with no known HQ country never match (~72% of search companies have one). Unknown value: 400, 0 credits (did-you-mean for a misspelled name; a 2-letter… */
		country?: Array<string>;
		/** Alias for `country` (company HQ country). Both are unioned. */
		company_country?: Array<string>;
		content_filters?: AutoboundContentFiltersInput;
		/** Set `true` to also get `total`, the number of matching entities (free: 0 credits, the charge stays per entity returned). Rolling out by workspace: where it is not on yet, the key is accepted and ignored (no `total` in the response). */
		include_total?: boolean;
		signal_filters?: AutoboundSignalFiltersInput;
		/** No signal_types only. Free text on the company name: every word must match, and the last word matches as a prefix ("acm" finds Acme). An exact website (`acme.com`) matches too. Results are then ranked by match quality. */
		query?: string;
		/** No signal_types only. Company HQ state or region, the exact value as returned in `hq_state` (e.g. "Texas"). */
		hq_state?: Array<string>;
		/** No signal_types only. Company HQ city, the exact value as returned in `hq_city` (e.g. "Austin"). */
		hq_city?: Array<string>;
		/** No signal_types only. Founded in this year or later. */
		founded_year_min?: number;
		/** No signal_types only. Founded in this year or earlier. */
		founded_year_max?: number;
		/** No signal_types only. `true` = only companies that sell to businesses; `false` = only companies that do not. */
		b2b?: boolean;
		/** No signal_types only. `true` = only companies that sell to consumers; `false` = only companies that do not. */
		b2c?: boolean;
		/** No signal_types only. `true` = only companies with at least one signal; `false` = only companies with none. */
		has_signals?: boolean;
		/** No signal_types only. Companies with a signal of ANY of these types in the last `signal_window_days`. The answer still lists companies, not signals (`signals` is empty). Unknown type: 400. */
		signal_types_any?: Array<AutoboundSignalTypeSlugInput>;
		/** No signal_types only. Companies with a signal of ANY of these subtypes (from any type) in the last `signal_window_days`. Exact values from `GET /v1/signals/types?include_counts=true`. */
		signal_subtypes_any?: Array<string>;
		/** No signal_types only. The window of `signal_types_any` and `signal_subtypes_any`, in days, by detection date. */
		signal_window_days?: 7 | 30 | 90 | 365;
		/** No signal_types only. `false` (default) = every live company (about 80 million), the companies with full data first. `true` = only the companies with full data (`data_level: full`, about 17 million). A filter on industry, employee count or revenue already leaves out most limited companies,… */
		served_only?: boolean;
		/** No signal_types only. The `next_cursor` of the previous page, unchanged, to read the next page. Use it to read deeper than 10,000 rows; do not send it with `offset`. */
		cursor?: string;
		/** Staged rollout ("Companies like these"). 1 to 5 companies: a website (`"stripe.com"`) or the `id` of a company from an earlier answer. The answer lists the companies whose description is closest to them, closest first (a small lift for a company with a LinkedIn page and an employee count), with… */
		like?: Array<string>;
	};
	'contacts.countSearch': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		/** Same as on `POST /v1/contacts/search`. */
		query?: string;
		/** Same as on `POST /v1/contacts/search`. */
		job_title?: string;
		/** Same as on `POST /v1/contacts/search`. */
		seniority?: Array<string>;
		/** Same as on `POST /v1/contacts/search`. */
		department?: Array<string>;
		/** Same as on `POST /v1/contacts/search`. */
		company_domains?: Array<string>;
		/** Same as on `POST /v1/contacts/search`. */
		company_domain?: string;
		/** Same as on `POST /v1/contacts/search`. */
		company_ids?: Array<string>;
		/** Same as on `POST /v1/contacts/search`. */
		company_name?: string;
		/** Same as on `POST /v1/contacts/search`. */
		industries?: Array<string>;
		/** Same as on `POST /v1/contacts/search`. */
		employee_count_min?: number;
		/** Same as on `POST /v1/contacts/search`. */
		employee_count_max?: number;
		/** Same as on `POST /v1/contacts/search`. */
		revenue_min?: string;
		/** Same as on `POST /v1/contacts/search`. */
		revenue_max?: string;
		/** Same as on `POST /v1/contacts/search`. */
		country?: Array<string>;
		/** Same as on `POST /v1/contacts/search`. */
		company_country?: Array<string>;
		/** Same as on `POST /v1/contacts/search`. */
		hq_state?: Array<string>;
		/** Same as on `POST /v1/contacts/search`. */
		hq_city?: Array<string>;
		/** Same as on `POST /v1/contacts/search`. */
		contact_country?: Array<string>;
		/** Same as on `POST /v1/contacts/search`. */
		contact_state?: Array<string>;
		/** Same as on `POST /v1/contacts/search`. */
		contact_city?: Array<string>;
		/** Same as on `POST /v1/contacts/search`. */
		has_linkedin?: boolean;
		/** Same as on `POST /v1/contacts/search`. */
		has_work_email?: boolean;
		/** Same as on `POST /v1/contacts/search`. */
		has_personal_email?: boolean;
		/** Same as on `POST /v1/contacts/search`. */
		job_start_after?: string;
		/** Same as on `POST /v1/contacts/search`. */
		job_start_before?: string;
		/** Same as on `POST /v1/contacts/search`. */
		has_signals?: boolean;
		/** Signal types (optional). Counts only entities with one of them in the range. */
		signal_types?: Array<string>;
		/** One signal subtype (joined with `signal_subtypes`). */
		signal_subtype?: string;
		/** Signal subtypes, across all `signal_types` (as the search). */
		signal_subtypes?: Array<string>;
		/** Start of the range. Default: the search's default range. */
		detected_after?: string;
		/** End of the range. The counts always count back from today: a past value sets `exact` false. */
		detected_before?: string;
		/** Accepted and not counted (`exact` false). */
		signal_filters?: AutoboundJsonValue;
		/** Accepted and not counted (`exact` false). */
		content_filters?: AutoboundJsonValue;
		/** Optional. Groups of signals (for example the page's Popular signals: "New CEO" = sec-8k and sec-10q with the kind ceoChange). The `signal_groups` facet gives one exact count per group, in this order, 0 when nothing matches: every other filter applies, the request's own signal_types /… */
		signal_groups?: Array<{
			id: string;
			signal_types?: Array<string>;
			signal_subtypes?: Array<string>;
		}>;
		/** Optional. The employee_count facet counts these ranges instead of the company_size_buckets (for example the page's size buttons 11-50 and 10001+). Values are "min-max" or "min+" (max null = no top). Same overlap rule as the employee_count filter. */
		employee_ranges?: Array<{
			min: number;
			max?: number | null;
		}>;
		/** The facets to count. Default: all for the entity. Companies: signal_types, signal_subtypes, signal_groups (only with the signal_groups field), industries, employee_count, revenue, country. Contacts add contact_country, seniority, department. */
		facets?: Array<string>;
		/** As on the search with no signal_types; joined with `signal_types`. */
		signal_types_any?: Array<string>;
		/** As on the search with no signal_types (7, 30, 90 or 365). Used when `detected_after` is not set. */
		signal_window_days?: number;
		limit?: number;
		offset?: number;
		cursor?: string;
		include_total?: boolean;
		signals_per_entity?: number;
		view?: string;
	};
	'contacts.enrich': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		/** Contact email address */
		contact_email?: string;
		/** Contact LinkedIn URL */
		contact_linkedin_url?: string;
		signal_types?: Array<AutoboundSignalTypeSlugInput>;
		/** Filter by a single signal subtype. Prefer `signal_subtypes` (array); when both are sent they are unioned (the singular value acts as one more array member). */
		signal_subtype?: string;
		/** Filter by signal subtypes — OR within the array (a signal matching ANY value passes). CROSS-TYPE: the list applies across ALL requested signal_types; SEC filing types share content-tag subtypes, so e.g. {"signal_types":["sec-8k","sec-10k"],"signal_subtypes":["aiInvestment"]} is a first-class… */
		signal_subtypes?: Array<string>;
		detected_after?: string;
		limit?: number;
		/** What to return when we know the person but have no signals for them. `true`: the contact profile with `signals: []` and `profile_only: true`, for 1 credit. `false`: `404 contact_not_found`, for 0 credits. Leave it out to use your workspace setting. */
		include_profile?: boolean;
		/** Atlas-enabled workspaces, rollout in progress (SIG-242). The contact `id` from an earlier answer. Send it alone, without `contact_email` or `contact_linkedin_url`. A merged id answers with the live person and `person_id_changed`; a retired id answers `404` with `reason: "person_id_retired"` for… */
		person_id?: string;
	};
	'contacts.previewSearch': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		signal_types?: Array<AutoboundSignalTypeSlugInput>;
		/** Filter by a single signal subtype. Prefer `signal_subtypes` (array); when both are sent they are unioned (the singular value acts as one more array member). */
		signal_subtype?: string;
		/** Filter by signal subtypes — OR within the array (a signal matching ANY value passes). CROSS-TYPE: the list applies across ALL requested signal_types; SEC filing types share content-tag subtypes, so e.g. {"signal_types":["sec-8k","sec-10k"],"signal_subtypes":["aiInvestment"]} is a first-class… */
		signal_subtypes?: Array<string>;
		/** ISO-8601 lower bound. Defaults to 50 days ago when omitted, so monthly-cadence signal types always have their latest batch in the default window (bounds the GROUP BY scan; pass an older value to query further back). NOTE: a search with an entity filter (industries, employee_count_min/max,… */
		detected_after?: string;
		detected_before?: string;
		limit?: number;
		offset?: number;
		signals_per_entity?: number;
		/** Filter to signals about these company domains. Rolling out by workspace: where it is on, a blank value (`""`, spaces, `"https://"`) returns a 400 `invalid_filter_value` that names the value (0 credits), and `company_domain` is added to this list. Where it is not on yet, a list of only blank… */
		company_domains?: Array<string>;
		/** Singular alias for company_domains. */
		company_domain?: string;
		/** Filter by company industry. */
		industries?: Array<string>;
		/** Minimum company employee count. */
		employee_count_min?: number;
		/** Maximum company employee count. Must be >= 1 — omit it for no upper bound (0 is rejected with a 400; it can never match). */
		employee_count_max?: number;
		/** Minimum annual-revenue bucket, inclusive (enrichment-backed). One of "Under 1 Million", "1 Million to 5 Million", "5 Million to 10 Million", "10 Million to 25 Million", "25 Million to 50 Million", "50 Million to 100 Million", "100 Million to 250 Million", "250 Million to 500 Million", "500… */
		revenue_min?: string;
		/** Maximum annual-revenue bucket, inclusive. Same bucket labels as revenue_min. */
		revenue_max?: string;
		/** Company HQ country (the response's `hq_country`). ISO-2 or ISO-3 codes (plus XK / XKX, e.g. "DE" or "DEU") or names, case-insensitive. Companies with no known HQ country never match (~72% of search companies have one). Unknown value: 400, 0 credits (did-you-mean for a misspelled name; a 2-letter… */
		country?: Array<string>;
		/** Alias for `country` (company HQ country). Both are unioned. */
		company_country?: Array<string>;
		/** Filter by contact seniority. Canonical values (case-insensitive): "Staff", "Manager", "Director", "Vp", "Cxo". For accounts with enrichment-backed matching enabled, this filter resolves against the contact enrichment record (strict match), and unrecognized values return HTTP 400 with the list of… */
		seniority?: Array<string>;
		/** Filter by contact department. Canonical values (case-insensitive): "Administrative", "Community And Social Services", "Education", "Engineering", "Executive", "Finance", "Government", "Health Services", "Human Resources", "Information Technology", "Legal", "Marketing", "Media And… */
		department?: Array<string>;
		/** Filter by job title keyword (partial match). */
		job_title?: string;
		content_filters?: AutoboundContentFiltersInput;
		/** true adds `counts` (total, net_new, saved) and `total` (the count of the chosen view). */
		include_total?: boolean;
		signal_filters?: AutoboundSignalFiltersInput;
		/** No signal_types only. The person's name. Every word must match; the last word matches as a prefix ("jane do" finds Jane Doe). Ranked by match. */
		query?: string;
		/** No signal_types only. Atlas company ids (`id` of a company search result) of the current employer. */
		company_ids?: Array<string>;
		/** No signal_types only. Every word must be in the current employer's name. */
		company_name?: string;
		/** No signal_types only. The current employer's HQ state, exact value. Matches at most 10,000 companies (the ones with the newest signals); a warning says when there are more. */
		hq_state?: Array<string>;
		/** No signal_types only. The current employer's HQ city, exact value. The same 10,000-company limit as `hq_state`. */
		hq_city?: Array<string>;
		/** No signal_types only. The person's own country (ISO-2, ISO-3 or name). `country` stays the company HQ country. */
		contact_country?: Array<string>;
		/** No signal_types only. The person's state, exact value as returned in `state`. */
		contact_state?: Array<string>;
		/** No signal_types only. The person's city, exact value as returned in `city`. */
		contact_city?: Array<string>;
		/** No signal_types only. `true` = only people with a LinkedIn page; `false` = only people without one. */
		has_linkedin?: boolean;
		/** No signal_types only. `true` = only people we hold a work email for. Search never returns the address. */
		has_work_email?: boolean;
		/** No signal_types only. `true` = only people we hold a personal email for. Search never returns the address. */
		has_personal_email?: boolean;
		/** No signal_types only. The current job started on or after this date (YYYY-MM-DD). */
		job_start_after?: string;
		/** No signal_types only. The current job started on or before this date (YYYY-MM-DD). */
		job_start_before?: string;
		/** No signal_types only. `true` = only people with at least one signal; `false` = only people with none. */
		has_signals?: boolean;
		/** No signal_types only. People with a signal of ANY of these contact types in the last `signal_window_days`. Unknown type: 400. */
		signal_types_any?: Array<AutoboundSignalTypeSlugInput>;
		/** No signal_types only. The window of `signal_types_any`, in days. */
		signal_window_days?: 7 | 30 | 90 | 365;
		/** No signal_types only. The `next_cursor` of the previous page, unchanged. Use it to read deeper than 10,000 rows; do not send it with `offset`. */
		cursor?: string;
		/** total = every match; net_new = not saved by this workspace; saved = saved by this workspace. */
		view?: 'total' | 'net_new' | 'saved';
	};
	'contacts.search': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		signal_types?: Array<AutoboundSignalTypeSlugInput>;
		/** Filter by a single signal subtype. Prefer `signal_subtypes` (array); when both are sent they are unioned (the singular value acts as one more array member). */
		signal_subtype?: string;
		/** Filter by signal subtypes — OR within the array (a signal matching ANY value passes). CROSS-TYPE: the list applies across ALL requested signal_types; SEC filing types share content-tag subtypes, so e.g. {"signal_types":["sec-8k","sec-10k"],"signal_subtypes":["aiInvestment"]} is a first-class… */
		signal_subtypes?: Array<string>;
		/** ISO-8601 lower bound. Defaults to 50 days ago when omitted, so monthly-cadence signal types always have their latest batch in the default window (bounds the GROUP BY scan; pass an older value to query further back). NOTE: a search with an entity filter (industries, employee_count_min/max,… */
		detected_after?: string;
		detected_before?: string;
		limit?: number;
		offset?: number;
		signals_per_entity?: number;
		/** Filter to signals about these company domains. Rolling out by workspace: where it is on, a blank value (`""`, spaces, `"https://"`) returns a 400 `invalid_filter_value` that names the value (0 credits), and `company_domain` is added to this list. Where it is not on yet, a list of only blank… */
		company_domains?: Array<string>;
		/** Singular alias for company_domains. */
		company_domain?: string;
		/** Filter by company industry. */
		industries?: Array<string>;
		/** Minimum company employee count. */
		employee_count_min?: number;
		/** Maximum company employee count. Must be >= 1 — omit it for no upper bound (0 is rejected with a 400; it can never match). */
		employee_count_max?: number;
		/** Minimum annual-revenue bucket, inclusive (enrichment-backed). One of "Under 1 Million", "1 Million to 5 Million", "5 Million to 10 Million", "10 Million to 25 Million", "25 Million to 50 Million", "50 Million to 100 Million", "100 Million to 250 Million", "250 Million to 500 Million", "500… */
		revenue_min?: string;
		/** Maximum annual-revenue bucket, inclusive. Same bucket labels as revenue_min. */
		revenue_max?: string;
		/** Company HQ country (the response's `hq_country`). ISO-2 or ISO-3 codes (plus XK / XKX, e.g. "DE" or "DEU") or names, case-insensitive. Companies with no known HQ country never match (~72% of search companies have one). Unknown value: 400, 0 credits (did-you-mean for a misspelled name; a 2-letter… */
		country?: Array<string>;
		/** Alias for `country` (company HQ country). Both are unioned. */
		company_country?: Array<string>;
		/** Filter by contact seniority. Canonical values (case-insensitive): "Staff", "Manager", "Director", "Vp", "Cxo". For accounts with enrichment-backed matching enabled, this filter resolves against the contact enrichment record (strict match), and unrecognized values return HTTP 400 with the list of… */
		seniority?: Array<string>;
		/** Filter by contact department. Canonical values (case-insensitive): "Administrative", "Community And Social Services", "Education", "Engineering", "Executive", "Finance", "Government", "Health Services", "Human Resources", "Information Technology", "Legal", "Marketing", "Media And… */
		department?: Array<string>;
		/** Filter by job title keyword (partial match). */
		job_title?: string;
		content_filters?: AutoboundContentFiltersInput;
		/** Set `true` to also get `total`, the number of matching entities (free: 0 credits, the charge stays per entity returned). Rolling out by workspace: where it is not on yet, the key is accepted and ignored (no `total` in the response). */
		include_total?: boolean;
		signal_filters?: AutoboundSignalFiltersInput;
		/** No signal_types only. The person's name. Every word must match; the last word matches as a prefix ("jane do" finds Jane Doe). Ranked by match. */
		query?: string;
		/** No signal_types only. Atlas company ids (`id` of a company search result) of the current employer. */
		company_ids?: Array<string>;
		/** No signal_types only. Every word must be in the current employer's name. */
		company_name?: string;
		/** No signal_types only. The current employer's HQ state, exact value. Matches at most 10,000 companies (the ones with the newest signals); a warning says when there are more. */
		hq_state?: Array<string>;
		/** No signal_types only. The current employer's HQ city, exact value. The same 10,000-company limit as `hq_state`. */
		hq_city?: Array<string>;
		/** No signal_types only. The person's own country (ISO-2, ISO-3 or name). `country` stays the company HQ country. */
		contact_country?: Array<string>;
		/** No signal_types only. The person's state, exact value as returned in `state`. */
		contact_state?: Array<string>;
		/** No signal_types only. The person's city, exact value as returned in `city`. */
		contact_city?: Array<string>;
		/** No signal_types only. `true` = only people with a LinkedIn page; `false` = only people without one. */
		has_linkedin?: boolean;
		/** No signal_types only. `true` = only people we hold a work email for. Search never returns the address. */
		has_work_email?: boolean;
		/** No signal_types only. `true` = only people we hold a personal email for. Search never returns the address. */
		has_personal_email?: boolean;
		/** No signal_types only. The current job started on or after this date (YYYY-MM-DD). */
		job_start_after?: string;
		/** No signal_types only. The current job started on or before this date (YYYY-MM-DD). */
		job_start_before?: string;
		/** No signal_types only. `true` = only people with at least one signal; `false` = only people with none. */
		has_signals?: boolean;
		/** No signal_types only. People with a signal of ANY of these contact types in the last `signal_window_days`. Unknown type: 400. */
		signal_types_any?: Array<AutoboundSignalTypeSlugInput>;
		/** No signal_types only. The window of `signal_types_any`, in days. */
		signal_window_days?: 7 | 30 | 90 | 365;
		/** No signal_types only. The `next_cursor` of the previous page, unchanged. Use it to read deeper than 10,000 rows; do not send it with `offset`. */
		cursor?: string;
	};
	'credits.get': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'credits.listCosts': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'emails.verify': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		email: string;
		/** Optional IPv4 or IPv6 address of the person who gave you the email */
		ip_address?: string;
	};
	'emails.verifyMany': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		emails: Array<string | AutoboundEmailVerifySingleRequestInput>;
	};
	'monitoring.add': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
		records: Array<AutoboundMonitoringRecordInputInput>;
	};
	'requestLogs.list': {
		type?: 'request' | 'all';
		path?: string;
		method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
		status_min?: number;
		status_max?: number;
		/** ISO-8601 lower bound on timestamp. Defaults to 30 days ago when omitted (matches the requestLog TTL retention window). Pass an older value to query further back. */
		since?: string;
		before?: string;
		limit?: number;
		offset?: number;
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'service.getHealth': Record<string, never>;
	'signals.get': {
		signal_id: string;
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'signals.getTypeHistory': {
		type: AutoboundSignalTypeSlugInput;
		months?: number;
		interval?: 'monthly' | 'weekly';
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'signals.listFieldValues': {
		signal_type: AutoboundSignalTypeSlugInput;
		/** A field `key` of the type (from `GET /v1/signals/fields`). */
		field: string;
		/** The text typed so far (case-insensitive). */
		q?: string;
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'signals.listFields': {
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
	'signals.listTypes': {
		/** When `true`, returns per-type row counts and association metadata alongside the type list. */
		include_counts?: 'true' | 'false' | '1' | '0';
		/** When `true`, every type entry (in `types`, and in `signal_types` when `include_counts` is also set) carries `newest_detected_at`: the ISO-8601 timestamp of the newest signal of that type, or `null` when none exist. One indexed query; answers "how fresh is each type" in a single call. The… */
		include_freshness?: 'true' | 'false' | '1' | '0';
		/** Filter returned types by association (`company` or `contact`). */
		association?: 'company' | 'contact';
		/** ISO-8601 date; when counts are requested, only count rows on or after this date. */
		since?: string;
		/** Optional trace ID returned in the response X-Request-ID header. */
		requestId?: string;
	};
};

type AutoboundResponseBodies = {
	'account.get': AutoboundAccountResponse;
	'account.getRateLimit': AutoboundRateLimitUsageResponse;
	'account.getStats': AutoboundStatsResponse;
	'account.listFilters': AutoboundFiltersResponse;
	'alerts.create': AutoboundAlertResponse;
	'alerts.delete': {
		ok?: boolean | null;
		/** The id of the deleted alert. */
		id?: string | null;
		/** Trace ID and credits from the response headers when present. */
		responseHeaders?: {
			requestId?: string | null;
			creditsRemaining?: number | null;
			creditsActionCost?: number | null;
			creditsCharged?: number | null;
		} | null;
	};
	'alerts.get': AutoboundAlertResponse;
	'alerts.list': AutoboundAlertListResponse;
	'alerts.listRuns': AutoboundAlertRunsResponse;
	'alerts.listSignalOptions': AutoboundAlertOptionsResponse;
	'alerts.listSignals': AutoboundAlertSignalsResponse;
	'alerts.preview': AutoboundAlertTestResponse;
	'alerts.update': AutoboundAlertResponse;
	'buyerIntent.downloadExport': FileOutput;
	'buyerIntent.exportCompanies': AutoboundExportSubmitResponse;
	'buyerIntent.exportContacts': AutoboundExportSubmitResponse;
	'buyerIntent.getCompanyTimeline': AutoboundCompanyIntentTimelineResponse;
	'buyerIntent.getExport': AutoboundExportStatusResponse;
	'buyerIntent.listFilters': AutoboundBuyerIntentFiltersResponse;
	'buyerIntent.listTopics': AutoboundBuyerIntentTopicsResponse;
	'buyerIntent.searchCompanies': AutoboundBuyerIntentCompaniesResponse;
	'buyerIntent.searchContacts': AutoboundBuyerIntentContactsResponse;
	'companies.countSearch': AutoboundSearchCountsResponse;
	'companies.enrich': AutoboundCompanyEnrichResponse;
	'companies.previewSearch': AutoboundPreviewSearchResponse;
	'companies.search': AutoboundCompaniesSearchResponse;
	'contacts.countSearch': AutoboundSearchCountsResponse;
	'contacts.enrich': AutoboundContactEnrichResponse;
	'contacts.previewSearch': AutoboundPreviewSearchResponse;
	'contacts.search': AutoboundContactsSearchResponse;
	'credits.get': AutoboundCreditsResponse;
	'credits.listCosts': AutoboundCreditCostsResponse;
	'emails.verify': AutoboundEmailVerifySingleResponse;
	'emails.verifyMany': AutoboundEmailVerifyBulkResponse;
	'monitoring.add': AutoboundMonitoringAddResponse;
	'requestLogs.list': AutoboundLogsResponse;
	'service.getHealth': {
		status?: string | null;
		/** Current server time */
		timestamp?: string | null;
		/** API version (semver) */
		version?: string | null;
		/** Health status of dependent services */
		services?: Record<string, string> | null;
		/** Server uptime in seconds */
		uptime?: number | null;
		/** Cloud Run revision that served the request ("unknown" outside Cloud Run) */
		revision?: string | null;
		/** Git commit of the running build ("unknown" when the deploy does not set it) */
		commit?: string | null;
		/** Trace ID and credits from the response headers when present. */
		responseHeaders?: {
			requestId?: string | null;
			creditsRemaining?: number | null;
			creditsActionCost?: number | null;
			creditsCharged?: number | null;
		} | null;
	};
	'signals.get': AutoboundSignalResult;
	'signals.getTypeHistory': AutoboundTypeHistoryResponse;
	'signals.listFieldValues': {
		signal_type?: string | null;
		field?: string | null;
		q?: string | null;
		values?: Array<string> | null;
		/** Trace ID and credits from the response headers when present. */
		responseHeaders?: {
			requestId?: string | null;
			creditsRemaining?: number | null;
			creditsActionCost?: number | null;
			creditsCharged?: number | null;
		} | null;
	};
	'signals.listFields': AutoboundSignalFieldsResponse;
	'signals.listTypes':
		| {
				signal_types?: Array<AutoboundSignalTypeSlug> | null;
				/** Per-type metadata: authoritative display label, association, description, and (on the social + podcast types only) `content_filterable: true` marking support for the search endpoints' `content_filters` param. */
				types?: Array<{
					type?: AutoboundSignalTypeSlug | null;
					label?: string | null;
					association?: string | null;
					description?: string | null;
					/** Present (true) only on social + podcast types. */
					content_filterable?: boolean | null;
					/** Only with `include_freshness=true`: timestamp of the newest signal of this type, or null. */
					newest_detected_at?: string | null;
				}> | null;
				/** Only with `include_freshness=true`; when the freshness lookup ran. */
				freshness_as_of?: string | null;
				/** Server-side defaults applied when a filter is omitted. */
				defaults?: {
					/** Trailing window (days) the search endpoints scan when `detected_after` is omitted. */
					detected_after_days?: number | null;
				} | null;
				/** Static signal_subtype vocabulary keyed by signal type. Only types with a known vocabulary appear; SEC filing types share content-tag subtypes. Values are valid inputs for the search and enrich endpoints' `signal_subtypes`. */
				subtypes?: Record<string, Array<string>> | null;
		  }
		| AutoboundSignalTypesWithCountsResponse;
};

/** An accepted write whose response is empty or differs from the documented body. */
export type AutoboundWriteAcknowledgement = {
	ok: true;
	status: number;
	response?: unknown;
};

type AutoboundWriteId =
	| 'alerts.create'
	| 'alerts.update'
	| 'alerts.delete'
	| 'buyerIntent.exportCompanies'
	| 'buyerIntent.exportContacts'
	| 'monitoring.add';

export type AutoboundOperationOutputs = {
	[Id in keyof AutoboundResponseBodies]: Id extends AutoboundWriteId
		? AutoboundResponseBodies[Id] | AutoboundWriteAcknowledgement
		: AutoboundResponseBodies[Id];
};
