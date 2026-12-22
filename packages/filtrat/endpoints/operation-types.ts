// Generated from Filtrat's OpenAPI spec (https://api.filtrat.io/openapi.json,
// fetched 2026-12-12); filtrat-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type FiltratJsonValue =
	| null
	| boolean
	| number
	| string
	| FiltratJsonValue[]
	| { [key: string]: FiltratJsonValue | undefined };

export const FILTRAT_OPERATION_IDS = [
	'activityWatchers.cancel',
	'activityWatchers.create',
	'activityWatchers.delete',
	'activityWatchers.list',
	'activityWatchers.listPosts',
	'activityWatchers.pause',
	'activityWatchers.refresh',
	'activityWatchers.resume',
	'aiSettings.deleteConfig',
	'aiSettings.getConfig',
	'aiSettings.getStatus',
	'aiSettings.getUsage',
	'aiSettings.listProviders',
	'apiKeys.delete',
	'apiKeys.list',
	'billing.getStatus',
	'billing.listLedger',
	'captureJobs.cancel',
	'captureJobs.create',
	'captureJobs.get',
	'captureJobs.list',
	'captureJobs.pause',
	'captureJobs.resume',
	'captureJobs.retry',
	'companies.findProfile',
	'companies.resolve',
	'companyLists.addCompanies',
	'companyLists.companyLookupEstimate',
	'companyLists.create',
	'companyLists.delete',
	'companyLists.deleteCompanies',
	'companyLists.enrich',
	'companyLists.findDecisionMakers',
	'companyLists.get',
	'companyLists.list',
	'companyLists.listCompanies',
	'companyLists.saveDmLeads',
	'companyLists.startEnrich',
	'companyLists.update',
	'credits.getBalance',
	'credits.getRateCard',
	'customColumns.create',
	'customColumns.delete',
	'customColumns.get',
	'customColumns.list',
	'customColumns.replace',
	'domains.exportCsv',
	'domains.inspect',
	'domains.inspectBatch',
	'domains.listHistory',
	'domains.lookup',
	'emails.find',
	'emails.findByProfile',
	'emails.verify',
	'enrichmentJobs.cancel',
	'enrichmentJobs.create',
	'enrichmentJobs.estimate',
	'enrichmentJobs.get',
	'eventWatchers.cancel',
	'eventWatchers.create',
	'eventWatchers.delete',
	'eventWatchers.list',
	'eventWatchers.pause',
	'eventWatchers.refresh',
	'eventWatchers.resume',
	'exclusions.check',
	'exclusions.delete',
	'exclusions.list',
	'exclusions.listEntries',
	'exclusions.update',
	'exclusions.upload',
	'finderJobs.delete',
	'finderJobs.exportCsv',
	'finderJobs.get',
	'finderJobs.list',
	'finderJobs.listRows',
	'finderJobs.previewRefind',
	'finderJobs.reFind',
	'finderJobs.resume',
	'finderJobs.retryRow',
	'finderJobs.startFromFile',
	'finderJobs.startFromList',
	'finderJobs.stop',
	'groupWatchers.cancel',
	'groupWatchers.create',
	'groupWatchers.delete',
	'groupWatchers.list',
	'groupWatchers.listPosts',
	'groupWatchers.pause',
	'groupWatchers.refresh',
	'groupWatchers.resume',
	'icps.cancelScoreJobs',
	'icps.clearScores',
	'icps.create',
	'icps.delete',
	'icps.estimateScore',
	'icps.getTest',
	'icps.list',
	'icps.listAll',
	'icps.listScoreJobs',
	'icps.replace',
	'icps.resumeScoreJobs',
	'icps.score',
	'icps.scoreRow',
	'icps.test',
	'leadImports.cancel',
	'leadImports.estimateFile',
	'leadImports.getProgress',
	'leadImports.pause',
	'leadImports.previewFile',
	'leadImports.resume',
	'leadImports.startFromFile',
	'leadImports.startFromRows',
	'leadLists.addLeads',
	'leadLists.create',
	'leadLists.delete',
	'leadLists.deleteLeads',
	'leadLists.exportCsv',
	'leadLists.findEmails',
	'leadLists.get',
	'leadLists.getFindEmails',
	'leadLists.list',
	'leadLists.listLeads',
	'leadLists.update',
	'leads.listAlsoIn',
	'leads.update',
	'linkedin.getCompany',
	'linkedin.getProfile',
	'linkedin.getUsage',
	'linkedin.listAccounts',
	'linkedin.listEventAttendees',
	'linkedin.listPostEngagers',
	'linkedinSearch.companies',
	'linkedinSearch.events',
	'linkedinSearch.groups',
	'linkedinSearch.jobs',
	'linkedinSearch.listFilterValues',
	'linkedinSearch.people',
	'linkedinSearch.posts',
	'monitors.captureAuthors',
	'monitors.captureCompanies',
	'monitors.create',
	'monitors.createKeyword',
	'monitors.createMany',
	'monitors.delete',
	'monitors.get',
	'monitors.list',
	'monitors.listPosts',
	'monitors.refresh',
	'monitors.update',
	'personas.list',
	'postWatchers.cancel',
	'postWatchers.create',
	'postWatchers.delete',
	'postWatchers.list',
	'postWatchers.pause',
	'postWatchers.refresh',
	'postWatchers.resume',
	'profileJobs.changeStatus',
	'profileJobs.exportCsv',
	'profileJobs.get',
	'profileJobs.list',
	'profileJobs.listRows',
	'profileJobs.preview',
	'profileJobs.saveToList',
	'profileJobs.startFromFile',
	'profileJobs.startFromList',
	'profiles.findByEmail',
	'signalTopics.create',
	'signalTopics.delete',
	'signalTopics.list',
	'signalTopics.update',
	'usage.listHistory',
	'verificationJobs.delete',
	'verificationJobs.exportCsv',
	'verificationJobs.get',
	'verificationJobs.list',
	'verificationJobs.listRows',
	'verificationJobs.previewReverification',
	'verificationJobs.reVerify',
	'verificationJobs.resolveCatchalls',
	'verificationJobs.resumeResolve',
	'verificationJobs.startFromFile',
	'verificationJobs.startFromList',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.listDeliveries',
	'webhooks.resendDelivery',
	'webhooks.test',
	'webhooks.update',
	'workspaces.archive',
	'workspaces.create',
	'workspaces.getSpend',
	'workspaces.list',
	'workspaces.move',
	'workspaces.restore',
	'workspaces.scopeLinkedinAccounts',
	'workspaces.update',
] as const;

export type FiltratOperationId = (typeof FILTRAT_OPERATION_IDS)[number];

export type FiltratBulkFinderContactItemInput = {
	/** Full name (auto-parsed). Use instead of first_name/last_name. */
	full_name?: string | null;
	/** The person's first name. Pass it with `last_name`, or use `full_name` instead. */
	first_name?: string | null;
	/** The person's last name. Pass it with `first_name`, or use `full_name` instead. */
	last_name?: string | null;
	/** Company domain or URL (required unless linkedin_url is provided) */
	domain?: string | null;
	/** Optional company name — improves found rate by 10-15% when domain has no mail server */
	company_name?: string | null;
	/** Optional company HQ country — improves domain resolution accuracy */
	company_country?: string | null;
	/** LinkedIn profile URL — when domain search fails, falls back to LinkedIn enrichment pipeline */
	linkedin_url?: string | null;
};

export type FiltratCompanyInputInput = {
	/** The company's name. */
	company_name?: string;
	/** The company's LinkedIn page URL, when you have it. */
	company_url?: string;
};

export type FiltratCompanyItemInputInput = {
	/** LinkedIn's id for the company (`company_id` from `POST /linkedin/search/companies`) or its LinkedIn company URL. Companies already in the list, or without one, are skipped. */
	company_id: string;
	/** Company name. */
	name: string;
	/** The company's LinkedIn page URL. */
	profile_url?: string;
	/** Short description. */
	summary?: string;
	/** Industry. */
	industry?: string;
	/** Headquarters location. */
	location?: string;
	/** Employee range, e.g. `51-200`. */
	headcount?: string;
	/** Logo URL. */
	logo_url?: string;
	/** Website domain, e.g. `acme.com`. Leave it out to fill it later with `POST /company-lists/{list_id}/enrich`. */
	domain?: string | null;
	/** LinkedIn followers. */
	followers_count?: number | null;
	/** Website URL. */
	website?: string;
	/** Year founded. */
	founded?: string;
	/** Specialties. */
	specialties?: string;
	/** Full description. */
	description?: string;
};

export type FiltratCriterionInInput = {
	/** The criterion in a few words, such as `B2B SaaS companies` or `Based in Germany`. */
	label: string;
	/** `fit` (default: a sign of a good prospect) or `disqualify` (rules a prospect out). */
	kind?: string;
	/** `company` (default) or `person`: what the criterion is checked on. */
	subject?: string;
	/** `true` for a requirement (a prospect without it is not a fit), `false` for a bonus. */
	important?: boolean;
	/** Alternatives where one is enough share a group name, such as `Role`; null for none. */
	group?: string | null;
	/** `true` for a group member that counts only as a partial match. */
	weak?: boolean;
};

/** Keyword post monitors: also save who comments on / likes the posts that took off, to the monitor's list (capture_list_id). One read per post, 24 hours after it was found; charged per profile within monthly_cap. Signals only / ICP matches only follow capture_authors_from and capture_icp_authors_only. */
export type FiltratEngagerCaptureInput = {
	/** Save the people who comment. */
	commenters?: boolean;
	/** Save the people who like (react). */
	likers?: boolean;
	/** A post qualifies with this many likes or more (or `min_comments`). Defaults to 20. */
	min_likes?: number;
	/** A post qualifies with this many comments or more (or `min_likes`). Defaults to 5. */
	min_comments?: number;
	/** Most people saved from one post, commenters first (newest first), then likers. 1 to 1,000; defaults to 200. */
	per_post?: number;
	/** Most credits a calendar month on these people (10 credits per profile found, free again within 30 days); at the cap they stop until next month. Defaults to 2,000. */
	monthly_cap?: number;
};

export type FiltratEnrichmentColumnInput = {
	/** Column to fill: a built-in column key, or `custom:<id>` for one of your AI columns (`GET /custom-columns`). */
	key: string;
	/** `company` (answered once per company) or `lead` (per person; lead lists only). */
	target: 'lead' | 'company';
};

export type FiltratFindEmailsRequestInput = {
	/** Only these leads (default: every lead without an email). */
	lead_ids?: Array<string> | null;
	/** Resolve catch-all domains (+5 credits per email it finds). */
	resolve_catchall?: boolean;
};

export type FiltratHeadcountRangeInput = {
	/** Fewest employees. */
	min: number;
	/** Most employees. */
	max: number;
};

export type FiltratIncludeExcludeInput = {
	/** Values to match (any of them). */
	include?: Array<string>;
	/** Values to leave out. */
	exclude?: Array<string>;
};

export type FiltratJobFiltersInput = {
	/** LinkedIn location ID to search in (see `GET /linkedin/search/parameters`). */
	region?: string | null;
	/** Display name of `region`, kept for your reference. */
	region_name?: string | null;
	/** LinkedIn company IDs whose jobs to include. */
	company?: Array<string> | null;
	/** Display names of `company`, in the same order, kept for your reference. */
	company_names?: Array<string> | null;
	/** Only jobs posted in the last this many days. Defaults to 7. */
	date_posted?: number | null;
	/** `date` (newest first, the default) or `relevance`. */
	sort_by?: string | null;
	/** Work types: `on_site`, `remote`, `hybrid`. */
	presence?: Array<string> | null;
	/** Job types: `full_time`, `part_time`, `contract`, `temporary`, `volunteer`, `internship`, `other`. */
	job_type?: Array<string> | null;
	/** Seniority levels: `intern`, `entry`, `associate`, `mid_senior`, `director`, `executive`. */
	seniority?: Array<string> | null;
	/** LinkedIn industry IDs (see `GET /linkedin/search/parameters`). */
	industry?: Array<string> | null;
	/** Only jobs with LinkedIn Easy Apply. */
	easy_apply?: boolean | null;
};

export type FiltratOptionsInput = {
	/** Check the emails given with the people; a verified one is kept, an invalid one is found again */
	verify_emails?: boolean;
	/** Find a work email for everyone still without one */
	find_emails?: boolean;
	/** Resolve catch-all addresses (checked and found) */
	resolve_catchall?: boolean;
};

export type FiltratPersonInInput = {
	/** The person's LinkedIn profile URL (linkedin.com/in/…) */
	linkedin_url: string;
	/** An email you have for them: checked, kept if valid, found again if not */
	email?: string | null;
	/** The person's first name, if you have it; otherwise it's taken from their profile. */
	first_name?: string | null;
	/** The person's last name, if you have it; otherwise it's taken from their profile. */
	last_name?: string | null;
	/** Your own columns, kept with the lead and exported back */
	fields?: Record<string, string> | null;
};

/** A keyword post monitor's filters, applied like the post search's. */
export type FiltratPostFiltersInput = {
	/** Posts with these words aren't searched for: each keyword is searched as `keyword NOT word NOT "two words"`. Up to 20. */
	exclude_words?: Array<string>;
	/** Keep only posts whose author's headline names one of these titles (whole words, any case; CEO also matches Chief Executive Officer, Founder matches Co-founder, VP matches Vice President). Company pages have no title and are left out. Up to 20. */
	author_include?: Array<string>;
	/** Leave out posts whose author's headline names one of these titles. Up to 20. */
	author_exclude?: Array<string>;
	/** Leave out posts by company pages (only people's posts). Default false. */
	exclude_companies?: boolean;
	/** Only posts with at least this many likes (or the comments below); 0: any. Checked again as posts grow. */
	min_likes?: number;
	/** Only posts with at least this many comments (or the likes above); 0: any. */
	min_comments?: number;
};

export type FiltratResumeWatcherRequestInput = {
	/** New monthly credit cap, for example to continue a watcher paused at its cap. Null keeps the current one. */
	monthly_credit_cap?: number | null;
};

export type FiltratSaveDMLeadItemInput = {
	/** First name. */
	first_name?: string;
	/** Last name. */
	last_name?: string;
	/** Job title. */
	title?: string;
	/** Company name. */
	company?: string;
	/** LinkedIn's id for the company. */
	company_id?: string;
	/** Company website domain, e.g. `acme.com`. */
	company_domain?: string;
	/** Where the person is based. */
	location?: string;
	/** Sales Navigator profile URL. */
	profile_url?: string;
	/** Profile photo URL. */
	profile_picture_url?: string;
	/** Public LinkedIn profile URL. */
	linkedin_url?: string;
};

export type FiltratSnLeadInputInput = {
	/** The person's first name. Pass it with `last_name`, or use `name` instead. */
	first_name?: string;
	/** The person's last name. Pass it with `first_name`, or use `name` instead. */
	last_name?: string;
	/** The person's full name, split into first and last name when those are empty. A lead with no name at all is skipped. */
	name?: string | null;
	/** The person's job title. */
	title?: string;
	/** The person's current company name. */
	company?: string;
	/** The company's LinkedIn or Sales Navigator page URL. */
	company_url?: string;
	/** The company's email domain (e.g. `acme.com`); when empty, we look it up from the company name and website. */
	company_domain?: string;
	/** The company's website URL. */
	company_website?: string;
	/** The company's size, e.g. `51-200`. */
	company_employee_count_range?: string;
	/** Where the company is headquartered. */
	company_headquarters?: string;
	/** The company's industry. */
	company_industry?: string;
	/** The person's LinkedIn profile URL. Used to spot duplicates. */
	linkedin_url?: string;
	/** The person's Sales Navigator profile URL. */
	sales_nav_url?: string;
	/** Where the person is based. */
	location?: string;
	/** URL of the person's profile photo. */
	avatar_url?: string;
	/** The person's LinkedIn headline. */
	headline?: string;
	/** Whether the person started their current role recently. */
	recently_hired?: boolean;
	/** How many connections the person shares with you. */
	shared_connections_count?: number;
	/** Whether the person has an Open Profile (can be messaged without connecting); null when unknown. */
	is_open_profile?: boolean | null;
	/** Connection degree from you: `1st`, `2nd` or `3rd+`; null when unknown. */
	network_distance?: string | null;
	/** Whether the person has LinkedIn Premium; null when unknown. */
	is_premium?: boolean | null;
	/** The person's LinkedIn follower count; null when unknown. */
	follower_count?: number | null;
	/** The person's LinkedIn connection count; null when unknown. */
	connections_count?: number | null;
	/** The person's positions, newest first, each with `company`, `company_url`, `title`, `location`, `description`, `start`, `end` and `is_current`. */
	work_experience?: Array<Record<string, FiltratJsonValue>> | null;
	/** Where the lead came from, a short label of your choice (default `sales_navigator`). */
	source?: string;
};

export type FiltratActivityWatcherItemPublic = {
	/** Activity watcher ID. */
	id?: string | null;
	/** Lead list post authors are added to. Null when `capture_leads` is off. */
	list_id?: string | null;
	/** Name of the lead list. Empty when there is none. */
	list_name?: string | null;
	/** The LinkedIn profile being watched. */
	profile_url?: string | null;
	/** The person's name. */
	profile_name?: string | null;
	/** Whether the authors of posts the person engages with are added to `list_id`. */
	capture_leads?: boolean | null;
	/** Whether posts the person comments on are followed. */
	track_comments?: boolean | null;
	/** Whether posts the person reacts to are followed. */
	track_reactions?: boolean | null;
	/** Your name for this watcher. Empty when you didn't set one. */
	label?: string | null;
	/** `active`, `paused`, `cancelled` or `expired`. */
	status?: string | null;
	/** Authors this watcher has added to the list. */
	total_appended?: number | null;
	/** Running count of authors found through the person's comments, summed over checks. */
	comments_found?: number | null;
	/** Running count of authors found through the person's reactions, summed over checks. */
	reactions_found?: number | null;
	/** Whether work emails are found for the authors added. */
	find_emails?: boolean | null;
	/** Hours between automatic checks. Null means the default schedule (frequent at first, then daily). */
	interval_hours?: number | null;
	/** When the watcher last checked, ISO 8601 UTC. Null until the first check. */
	last_polled_at?: string | null;
	/** When the watcher stops, 90 days after it was created, ISO 8601 UTC. Its status then becomes `expired`. */
	expires_at?: string | null;
	/** When the watcher was created, ISO 8601 UTC. */
	created_at?: string | null;
	/** Workspace (client) it belongs to; null: the account's default workspace. Shown in the All clients view (`workspace=all`). */
	workspace_id?: string | null;
};

export type FiltratActivityWatcherListResponsePublic = {
	/** Your activity watchers, newest first. */
	watchers?: Array<FiltratActivityWatcherItemPublic> | null;
	/** Number of watchers returned. */
	total?: number | null;
};

export type FiltratActivityWatcherPostItemPublic = {
	/** Activity item ID. */
	id?: string | null;
	/** Activity watcher that found it. */
	watcher_id?: string | null;
	/** LinkedIn's ID for the post. */
	activity_urn?: string | null;
	/** How the person engaged: `comments` or `reactions`. */
	engagement_type?: string | null;
	/** The person's comment on the post. Empty for reactions. */
	comment_text?: string | null;
	/** LinkedIn's line above the post, like "Jane Doe commented on this". */
	header_text?: string | null;
	/** The post's text. */
	post_text?: string | null;
	/** Link to the post on LinkedIn. */
	post_url?: string | null;
	/** Name of the post's author. */
	author_name?: string | null;
	/** The author's LinkedIn headline. */
	author_headline?: string | null;
	/** The author's LinkedIn profile. Empty when unknown. */
	author_url?: string | null;
	/** Reactions on the post when found. */
	reaction_count?: number | null;
	/** Comments on the post when found. */
	comment_count?: number | null;
	/** When the watcher found it, ISO 8601 UTC. */
	detected_at?: string | null;
};

export type FiltratActivityWatcherPostsResponsePublic = {
	/** Posts the person engaged with, newest first. */
	posts?: Array<FiltratActivityWatcherPostItemPublic> | null;
	/** Items this watcher has found, across all pages. */
	total?: number | null;
};

export type FiltratAiConfigResponsePublic = {
	/** 'byok' or 'managed' */
	mode?: string | null;
	/** AI provider of your own key, one of the `id`s from `GET /settings/ai/providers`; null in `managed` mode. */
	provider?: string | null;
	/** Model used with your key; null if none was chosen (the provider's `default_model` is used). */
	model?: string | null;
	/** Your saved key with most characters hidden; null if no key is saved. */
	masked_key?: string | null;
	/** `false` once the provider has rejected your saved key; save a working key to fix it. */
	key_valid?: boolean | null;
	/** When your key last passed a check (ISO 8601, UTC); null if never. */
	key_validated_at?: string | null;
	/** `true` when your key is a Google Gemini free-tier key. */
	is_gemini_free_tier?: boolean | null;
	/** `true` when your account has been set to use filtrat's AI instead of your own key. */
	force_managed?: boolean | null;
};

export type FiltratAiStatusResponsePublic = {
	/** Whether AI features can run right now. */
	ready?: boolean | null;
	/** `byok` (your own key) or `managed` (filtrat's AI) when ready; null otherwise. */
	mode?: string | null;
	/** What to fix when not ready, or a notice when your key failed and filtrat's AI is used instead. */
	message?: string | null;
};

export type FiltratApiKeyItemPublic = {
	/** Unique key ID */
	id?: string | null;
	/** Key name */
	name?: string | null;
	/** Key prefix for identification (e.g., `ak_abc12`) */
	prefix?: string | null;
	/** Permission scopes */
	scopes?: string | null;
	/** ISO 8601 timestamp of last API request with this key */
	last_used_at?: string | null;
	/** Expiration date, or null if the key never expires */
	expires_at?: string | null;
	/** ISO 8601 timestamp */
	created_at?: string | null;
};

export type FiltratApiKeyListResponsePublic = {
	/** All active API keys for your account */
	items?: Array<FiltratApiKeyItemPublic> | null;
};

export type FiltratAppendLeadsResponsePublic = {
	/** Leads added to the list. */
	appended?: number | null;
	/** Leads skipped because they're already in the list or repeated in the request. */
	skipped_dupes?: number | null;
	/** Leads skipped because they had no name. */
	skipped_no_name?: number | null;
	/** Of the leads added, those with no company domain found (their email can't be searched for). */
	no_domain?: number | null;
	/** Leads in the list after adding. */
	total_leads?: number | null;
	/** IDs of the leads added. */
	appended_ids?: Array<string> | null;
};

/** The post author's fit for the monitor's ICP (once their list is scored). */
export type FiltratAuthorFitPublic = {
	/** Fit verdict: `Strong fit`, `Partial`, `Low fit`, `Needs data` or `Disqualified`. */
	label?: string | null;
	/** Fit score, 0 to 100. Null when there's no score. */
	pct?: number | null;
	/** Another way the author's company could buy from you, when the ICP turned it down. Null otherwise. */
	other_angle?: string | null;
};

export type FiltratBatchInspectResponsePublic = {
	/** Number of domains successfully inspected */
	inspected?: number | null;
	/** Inspection results for each domain */
	results?: Array<FiltratDomainInspectResponsePublic> | null;
};

export type FiltratBillingStatusResponsePublic = {
	/** Pay-as-you-go credit balance (purchased packs, never expire) */
	payg_credits_balance?: number | null;
	/** Plan credit balance (monthly allocation, resets each billing cycle) */
	subscription_credits_balance?: number | null;
	/** Combined PAYG + subscription balance */
	total_balance?: number | null;
	/** Current plan ID: `free`, `starter` (Starter), `growth` (Growth), `business` (Pro), `scale` (Business), `pro` (Enterprise), or null if no plan */
	plan?: string | null;
	/** Billing interval: `monthly` or `annual` */
	billing_interval?: string | null;
	/** Stripe subscription status: `active`, `past_due`, `canceled`, `trialing`, etc. */
	subscription_status?: string | null;
	/** ISO 8601 timestamp when the current billing period ends */
	current_period_end?: string | null;
	/** User's preferred currency: `usd` or `eur` */
	preferred_currency?: string | null;
	/** LinkedIn feature access status */
	linkedin_access?: FiltratLinkedinAccessStatusPublic | null;
	/** A credit pack set for your account only: `name`, `credits`, `amount` (cents) and `currency`. Buy it with `POST /billing/checkout` (`kind: payg`, `pack: custom`). Null when you have none */
	custom_pack?: Record<string, FiltratJsonValue> | null;
	/** Partner accounts only: when true, finder and verify credits are kept in separate pools (below), each with its own pack */
	separate_pools?: boolean | null;
	/** Finder pool balance (separate-pool partners only; 0 otherwise) */
	finder_credits_balance?: number | null;
	/** Verify pool balance (separate-pool partners only; 0 otherwise) */
	verify_credits_balance?: number | null;
	/** The finder-pool custom pack (separate-pool partners only) */
	custom_pack_finder?: Record<string, FiltratJsonValue> | null;
	/** The verify-pool custom pack (separate-pool partners only) */
	custom_pack_verify?: Record<string, FiltratJsonValue> | null;
};

export type FiltratBulkCreateResponsePublic = {
	/** Unique job identifier (UUID) */
	job_id?: string | null;
	/** Original uploaded file name */
	file_name?: string | null;
	/** Total unique email addresses extracted from the file */
	total?: number | null;
	/** Number of emails queued for verification */
	queued?: number | null;
	/** Job status: `pending` (starts now), or `queued` (starts when the account's running verification job ends) */
	status?: string | null;
	/** Estimated credit cost assuming all results are billable (verified/invalid) */
	credits_estimated?: number | null;
	/** Your total credit balance after job creation */
	credits_remaining?: number | null;
};

export type FiltratBulkFinderCreateResponsePublic = {
	/** The job's ID; poll `GET /bulk-finder/jobs/{job_id}` for progress. */
	job_id?: string | null;
	/** The job's name: the uploaded file's name, or `file_name` for a JSON list. */
	file_name?: string | null;
	/** Rows in the job, after duplicates, invalid rows and excluded rows were left out. */
	total?: number | null;
	/** `pending` when the job is created. */
	status?: string | null;
	/** Rows left out because their company or LinkedIn profile is on one of your exclusion lists. */
	excluded?: number | null;
};

export type FiltratBulkFinderHistoryItemPublic = {
	/** The job's ID. */
	job_id?: string | null;
	/** The job's name: the uploaded file's name, or `file_name` for a JSON list. */
	file_name?: string | null;
	/** Rows in the job, after duplicates, invalid rows and excluded rows were left out. */
	total?: number | null;
	/** Rows done so far, skipped rows included. */
	processed?: number | null;
	/** Rows where an email was found. */
	found?: number | null;
	/** Rows where no email was found. */
	not_found?: number | null;
	/** Rows that ended in an error. */
	error_count?: number | null;
	/** Rows skipped because you ran out of credits or the job was stopped before reaching them. */
	skipped?: number | null;
	/** Credits charged for emails found, retried rows included (LinkedIn lookups are in `lookup_credits`). */
	credits_charged?: number | null;
	/** `pending`, `running`, `completed`, `stopped` or `failed`. */
	status?: string | null;
	/** When the job was created, ISO 8601 timestamp (UTC). */
	created_at?: string | null;
};

export type FiltratBulkFinderHistoryResponsePublic = {
	/** Your finder jobs on this page, newest first. */
	items?: Array<FiltratBulkFinderHistoryItemPublic> | null;
	/** How many finder jobs you have. */
	total?: number | null;
	/** The page returned, from 1. */
	page?: number | null;
	/** Jobs per page (the `limit`). */
	per_page?: number | null;
	/** How many pages there are. */
	total_pages?: number | null;
};

export type FiltratBulkFinderJobResponsePublic = {
	/** The job's ID. */
	job_id?: string | null;
	/** The job's name: the uploaded file's name, or `file_name` for a JSON list. */
	file_name?: string | null;
	/** Rows in the job, after duplicates, invalid rows and excluded rows were left out. */
	total?: number | null;
	/** Rows done so far, skipped rows included. */
	processed?: number | null;
	/** Rows where an email was found. */
	found?: number | null;
	/** Rows where no email was found. */
	not_found?: number | null;
	/** Rows that ended in an error. */
	error_count?: number | null;
	/** Rows skipped because you ran out of credits or the job was stopped before reaching them. */
	skipped?: number | null;
	/** Credits charged for emails found, retried rows included (LinkedIn lookups are in `lookup_credits`). */
	credits_charged?: number | null;
	/** `pending`, `running`, `completed`, `stopped` or `failed`. */
	status?: string | null;
	/** Why the job stopped or failed, when known; null otherwise. */
	error?: string | null;
	/** running while LinkedIn lookups are in progress, then done */
	linkedin_phase?: string | null;
	/** Who is looked up on LinkedIn: missing (people not found on the file's domain), all, or off */
	linkedin_mode?: string | null;
	/** LinkedIn profiles returned by the LinkedIn lookup. */
	linkedin_lookups?: number | null;
	/** Credits charged for LinkedIn lookups (10 per profile returned). */
	lookup_credits?: number | null;
	/** Rows skipped for lack of credits or by Stop, which Resume runs */
	resumable?: number | null;
	/** Catch-all domains are resolved: a found email costs 25 credits instead of 20 */
	resolve_catchall?: boolean | null;
	/** Rows with a LinkedIn URL (who the LinkedIn lookup can look up) */
	with_linkedin?: number | null;
	/** The whole job in one word: `queued` | `pending` | `running` | `done` | `failed` | `stopped`. Poll until `done` */
	state?: string | null;
	/** With `include=rows` once `state` is `done`: every row, as `GET /jobs/{job_id}/rows` returns them (jobs up to 10,000 rows) */
	rows?: Array<FiltratBulkFinderRowItemPublic> | null;
	/** Why `rows` isn't included although asked for (a job over 10,000 rows: page through `GET /jobs/{job_id}/rows`) */
	rows_omitted?: string | null;
};

export type FiltratBulkFinderRowItemPublic = {
	/** The row's ID, used by `POST /bulk-finder/jobs/{job_id}/rows/{row_id}/retry`. */
	id?: string | null;
	/** The row's position in the job, from 0. */
	index?: number | null;
	/** First name searched. Empty for a row with only a LinkedIn URL until its profile is read. */
	first_name?: string | null;
	/** Last name searched. Empty for a row with only a LinkedIn URL until its profile is read. */
	last_name?: string | null;
	/** Company domain searched; empty for a row with only a LinkedIn URL. */
	domain?: string | null;
	/** The email found; null when none was found. */
	found_email?: string | null;
	/** `queued` (not searched yet), `found`, `not_found` or `skipped` (see `error_message`). */
	status?: string | null;
	/** The naming pattern of the found address (e.g. `first.last`); null when nothing was found or the pattern isn't known. */
	pattern_used?: string | null;
	/** 0 to 100, 0 when nothing was found. Highest when the mail server confirmed the address, lower for a catch-all address that couldn't be confirmed or when only part of the name was given. */
	confidence?: number | null;
	/** The domain's mail provider (e.g. `Google Workspace`, `Microsoft 365`); empty when unknown. */
	mx_provider?: string | null;
	/** `true` when the domain accepts mail for any address (catch-all). */
	is_catchall?: boolean | null;
	/** `true` when `found_email` is the most likely address on a catch-all domain, not confirmed. */
	catchall_unverified?: boolean | null;
	/** Receiver-side deliverability assessment. Possible values: `high` (emails land normally), `moderate` (some filtering in place), `low` (strict filtering active), `very_low` (enterprise-grade filtering, cold outreach likely blocked) */
	deliverability_index?: string | null;
	/** Company name from the uploaded file */
	company_name?: string | null;
	/** Company country from the uploaded file */
	company_country?: string | null;
	/** The person's LinkedIn profile URL, from your file or found for them; null when unknown. */
	linkedin_url?: string | null;
	/** The person's LinkedIn headline, when their profile was read. */
	headline?: string | null;
	/** The person's current job title from LinkedIn, when their profile was read. */
	current_title?: string | null;
	/** The person's current company from LinkedIn, when their profile was read. */
	current_company?: string | null;
	/** The LinkedIn page of the person's current company, when known. */
	company_linkedin_url?: string | null;
	/** An uploaded file's row whose LinkedIn profile hasn't been looked up yet (retrying it does) */
	linkedin_lookup_pending?: boolean | null;
	/** Its LinkedIn profile was looked up (work_history is empty when nothing came back) */
	linkedin_looked_up?: boolean | null;
	/** Jobs from the LinkedIn profile: title, company, domain, company_url, start, end, current */
	work_history?: Array<Record<string, FiltratJsonValue>> | null;
	/** A note on the row: why it was skipped (`Insufficient credits`, `Stopped`), a temporary problem worth retrying, or a caveat about the found address. Null when there is none. */
	error_message?: string | null;
};

export type FiltratBulkFinderRowsResponsePublic = {
	/** The rows on this page, in file order. */
	items?: Array<FiltratBulkFinderRowItemPublic> | null;
	/** Rows in the job. */
	total?: number | null;
	/** Rows matching `status` and `q`. */
	filtered_total?: number | null;
	/** The `offset` for the next page. */
	next_offset?: number | null;
	/** The page returned, from 1. */
	page?: number | null;
	/** Rows per page (the `limit`). */
	per_page?: number | null;
	/** How many pages of matching rows there are. */
	total_pages?: number | null;
};

export type FiltratBulkHistoryItemPublic = {
	/** Unique job identifier */
	job_id?: string | null;
	/** Original uploaded file name */
	file_name?: string | null;
	/** Total emails in the job */
	total?: number | null;
	/** Emails verified so far */
	processed?: number | null;
	/** Deliverable count */
	verified?: number | null;
	/** Catch-all count */
	catchall?: number | null;
	/** Invalid count */
	invalid?: number | null;
	/** Unknown count */
	unknown?: number | null;
	/** Job status: `queued` (waits for the account's running job) | `pending` | `running` | `completed` | `failed` | `stopped` */
	status?: string | null;
	/** ISO 8601 timestamp when the job was created */
	created_at?: string | null;
};

export type FiltratBulkHistoryResponsePublic = {
	/** List of bulk verification jobs */
	items?: Array<FiltratBulkHistoryItemPublic> | null;
	/** Total number of jobs matching the query */
	total?: number | null;
	/** Current page number (1-based) */
	page?: number | null;
	/** Items per page */
	per_page?: number | null;
	/** Total number of pages */
	total_pages?: number | null;
};

export type FiltratBulkJobResponsePublic = {
	/** Unique job identifier */
	job_id?: string | null;
	/** Original uploaded file name */
	file_name?: string | null;
	/** Total emails in the job */
	total?: number | null;
	/** Emails verified so far */
	processed?: number | null;
	/** Count of emails with deliverable mailbox */
	verified?: number | null;
	/** Count of emails on catch-all domains (domain accepts any address) */
	catchall?: number | null;
	/** Count of emails with non-existent mailbox */
	invalid?: number | null;
	/** Count of emails that could not be conclusively verified */
	unknown?: number | null;
	/** Count of emails skipped (syntax error, duplicate, etc.) */
	skipped?: number | null;
	/** Job status: `queued` (waits for the account's running job) | `pending` | `running` | `completed` | `failed` | `stopped` */
	status?: string | null;
	/** Error message if the job failed */
	error?: string | null;
	/** Whether catch-all emails are automatically resolved as they are found */
	auto_resolve_catchall?: boolean | null;
	/** ISO 8601 timestamp when the job was created (the file uploaded) */
	created_at?: string | null;
	/** The whole job in one word, catch-all resolution included: `queued` | `pending` | `running` | `resolving` (catch-alls being resolved after the verification) | `done` | `failed` | `stopped`. Poll until `done` */
	state?: string | null;
	/** With `include=rows` once `state` is `done`: every row, as `GET /jobs/{job_id}/rows` returns them (jobs up to 10,000 rows) */
	rows?: Array<FiltratBulkRowItemPublic> | null;
	/** Why `rows` isn't included although asked for (a job over 10,000 rows: page through `GET /jobs/{job_id}/rows`) */
	rows_omitted?: string | null;
};

export type FiltratBulkMonitorsResponsePublic = {
	/** The monitors created (empty with `dry_run`). */
	created?: Array<FiltratMonitorItemPublic> | null;
	/** The profiles watched, or that would be with `dry_run`. */
	fits?: Array<string> | null;
	/** New profiles past your plan's monitor limit: not watched. */
	over_limit?: Array<string> | null;
	/** Profiles you already watch in this workspace: skipped. */
	already_watched?: Array<string> | null;
	/** Entries that aren't LinkedIn profile links: skipped. */
	invalid?: Array<string> | null;
	/** Entries that repeat a profile earlier in `urls`. */
	repeated?: number | null;
	/** Monitors your plan has room for before these. Null when unlimited. */
	slots_left?: number | null;
	/** Signal monitors your plan allows. Null when unlimited. */
	monitor_cap?: number | null;
	/** Signal monitors you have now, every kind counted. */
	monitors_used?: number | null;
	/** Whether the limit is the free LinkedIn trial's. */
	trial?: boolean | null;
};

export type FiltratBulkRowItemPublic = {
	/** Unique row identifier */
	id?: string | null;
	/** Original row position in the uploaded file (0-based) */
	index?: number | null;
	/** The email address being verified */
	email?: string | null;
	/** Domain part of the email address */
	domain?: string | null;
	/** Verification result: `queued` | `verified` | `catchall` | `invalid` | `unknown` | `skipped` */
	status?: string | null;
	/** Human-readable explanation of the status */
	reason?: string | null;
	/** Mail exchange provider for this domain (e.g., Google Workspace, Microsoft 365) */
	mx_provider?: string | null;
	/** Receiver-side deliverability assessment. Possible values: `high` (emails land normally), `moderate` (some filtering in place), `low` (strict filtering active), `very_low` (enterprise-grade filtering, cold outreach likely blocked) */
	deliverability_index?: string | null;
	/** True if the address is a role/functional alias (info@, admin@, support@) */
	role?: boolean | null;
	/** True if the domain is a known disposable/temporary email provider */
	disposable?: boolean | null;
	/** AI-suggested correction when the original email appears malformed */
	suggested_email?: string | null;
	/** ISO 8601 timestamp of when you last verified this email (from your verification history) */
	last_checked_at?: string | null;
};

export type FiltratBulkRowsResponsePublic = {
	/** Verification result rows for the requested page */
	items?: Array<FiltratBulkRowItemPublic> | null;
	/** Total rows in the job */
	total?: number | null;
	/** Total rows matching the current filter/search */
	filtered_total?: number | null;
	/** Offset value to pass for the next page */
	next_offset?: number | null;
	/** Current page number (1-based) */
	page?: number | null;
	/** Rows per page */
	per_page?: number | null;
	/** Total number of pages */
	total_pages?: number | null;
};

export type FiltratCaptureAuthorsResponsePublic = {
	/** Lead list the authors were saved to. */
	list_id?: string | null;
	/** Name of the lead list. */
	list_name?: string | null;
	/** Authors added to the list. */
	appended?: number | null;
	/** Authors skipped because they were already in the list. */
	skipped_dupes?: number | null;
	/** Leads in the list now. */
	total_leads?: number | null;
};

export type FiltratCaptureCompaniesResponsePublic = {
	/** Company list the companies were saved to. */
	list_id?: string | null;
	/** Name of the company list. */
	list_name?: string | null;
	/** Companies added to the list. */
	saved?: number | null;
	/** Companies skipped because they were already in the list. */
	skipped_dupes?: number | null;
	/** Companies in the list now. */
	total_companies?: number | null;
};

export type FiltratCaptureJobListResponsePublic = {
	/** This page of captures, newest first. */
	jobs?: Array<FiltratCaptureJobResponsePublic> | null;
	/** Captures matching `status`, across all pages. */
	total?: number | null;
};

export type FiltratCaptureJobResponsePublic = {
	/** The capture's ID. */
	id?: string | null;
	/** The lead list people are saved into. */
	list_id?: string | null;
	/** The name of that list. */
	list_name?: string | null;
	/** The company list the people's companies are also saved to; null when none. */
	company_list_id?: string | null;
	/** `search` (a people search), `post` (its engagers) or `event` (its attendees). */
	source_type?: string | null;
	/** `pending`, `running`, `paused`, `completed`, `completed_with_issues` (some people couldn't be saved or email finding failed), `failed` or `cancelled`. */
	status?: string | null;
	/** Why the capture is paused: `daily_cap` (the account's daily LinkedIn limit), `rate_limit` (LinkedIn asked us to slow down), `account_stopped` (the account is resting after repeated limits), `account_disconnected`, `sales_nav_unavailable` (LinkedIn refuses the account's Sales Navigator searches;… */
	pause_reason?: string | null;
	/** The search, post or event URL the capture runs on; null for a capture from `search_filters`. */
	search_url?: string | null;
	/** The connected LinkedIn account the capture runs on. */
	linkedin_account_id?: string | null;
	/** How many new people were asked for. */
	requested_count?: number | null;
	/** Whether each person's work email is found as they are saved. */
	find_emails?: boolean | null;
	/** People saved to the list so far. */
	leads_saved?: number | null;
	/** People not saved: already in the list (or in your lists with `skip_existing`), without a name, or on one of your exclusion lists. */
	leads_skipped?: number | null;
	/** Of `leads_skipped`, those on one of your exclusion lists. */
	leads_skipped_excluded?: number | null;
	/** People who couldn't be saved because of an error. */
	leads_failed?: number | null;
	/** When a paused capture continues on its own (ISO 8601, UTC); null when it won't resume by itself or isn't paused. */
	resume_at?: string | null;
	/** What went wrong, for a failed capture, or why it stopped (e.g. `Stopped by you`); null otherwise. */
	error?: string | null;
	/** A note about the results, e.g. company details that couldn't all be filled today; null when none. */
	notice?: string | null;
	/** How many days the capture is expected to take, for a capture large enough to run past the accounts' daily limits; null otherwise. */
	estimated_days?: number | null;
	/** Workspace (client) it belongs to; null: the account's default workspace. Shown in the All clients view (`workspace=all`). */
	workspace_id?: string | null;
	/** When the capture was started (ISO 8601, UTC). */
	created_at?: string | null;
	/** When the capture last changed (ISO 8601, UTC). */
	updated_at?: string | null;
};

export type FiltratCompanyListItemOutPublic = {
	/** The company's id in this list (use it as `item_id` and in `item_ids` / `company_item_ids`). */
	id?: string | null;
	/** LinkedIn's id for the company; null for a company imported from a file and not matched yet. */
	company_id?: string | null;
	/** Company name. */
	name?: string | null;
	/** Website domain; null when not known yet. */
	domain?: string | null;
	/** Employee range, e.g. `51-200`. */
	headcount?: string | null;
	/** Industry. */
	industry?: string | null;
	/** Headquarters location. */
	location?: string | null;
	/** Short description. */
	summary?: string | null;
	/** Logo URL. */
	logo_url?: string | null;
	/** The company's LinkedIn page. */
	linkedin_url?: string | null;
	/** LinkedIn followers. */
	followers_count?: number | null;
	/** Website URL. */
	website?: string | null;
	/** Year founded. */
	founded?: string | null;
	/** Specialties. */
	specialties?: string | null;
	/** Full description. */
	description?: string | null;
	/** True when the company has company data filled in (website, founding year, specialties or description). */
	enriched?: boolean | null;
	/** ICP scores by ICP id; each has `verdict` (`fit`, `partial`, `no_fit` or `disqualified`), `score` (0 to 100), `reason` and per-criterion details. Empty when not scored. */
	icp_scores?: Record<string, FiltratJsonValue> | null;
	/** Set when the company is on one of your exclusion lists: it stays in the list, but no people are searched there. */
	excluded_list_id?: string | null;
	/** For a company imported from a file: `pending`, `skipped`, `duplicate`, `verified`, `likely`, `possible`, `not_found`, `accepted` or `rejected`. Null for companies saved from a search. */
	match_status?: string | null;
	/** For an imported company: how it was matched, `url` (the file's LinkedIn link), `domain` or `name`. */
	match_tier?: string | null;
	/** For an imported company: why it was matched, or not. */
	match_reason?: string | null;
	/** For an imported company: where the match came from, e.g. `LinkedIn company search`. */
	match_found_via?: string | null;
	/** When `match_status` is `duplicate`: the earlier row with the same company. */
	duplicate_of_name?: string | null;
	/** When `match_status` is `duplicate`: that earlier row's `match_status`. */
	duplicate_of_status?: string | null;
	/** When `match_status` is `skipped`: why, `sole_trader`, `too_generic`, `not_a_company`, `duplicate` or `out_of_scope`. */
	match_skip?: string | null;
	/** The website the company page lists, when it looks like another company's; null otherwise. */
	website_warning?: string | null;
	/** True when the company was matched to its group's LinkedIn page. */
	group_page?: boolean | null;
	/** For an imported company, the file's domain against the match: `confirmed`, `corrected`, `other_company` (it belongs to another company), `dead` (the domain doesn't exist or its site is gone; the company was searched by name) or `none` (the file gave no domain, or it led to no company page). */
	domain_check?: string | null;
	/** For an imported company: the domain the file gave. */
	original_domain?: string | null;
	/** For an imported company: the name the file gave. */
	input_name?: string | null;
	/** For an imported company: the city the file gave. */
	input_city?: string | null;
	/** For an imported company: the country the file gave (two-letter code). */
	input_country?: string | null;
	/** True when the company was matched while your balance was empty: its details stay hidden until it's paid for. */
	awaiting_credits?: boolean | null;
	/** The company's status, the same for every source (the app's Status column): `enriched` (saved from a search or a LinkedIn company page, or imported and matched: `match_status` `verified`, `likely` or `accepted`), `waiting` (imported, not matched yet), `possible`, `not_found`, `skipped`,… */
	status?: string | null;
	/** When the company was added (UTC). */
	created_at?: string | null;
};

export type FiltratCompanyListItemsResponsePublic = {
	/** This page of companies. */
	items?: Array<FiltratCompanyListItemOutPublic> | null;
	/** Companies in the list. */
	total?: number | null;
	/** Companies skipped before this page. */
	offset?: number | null;
	/** Page size. */
	limit?: number | null;
};

export type FiltratCompanyListSummaryPublic = {
	/** Company list id. */
	id?: string | null;
	/** List name. */
	name?: string | null;
	/** Companies in the list. */
	total_companies?: number | null;
	/** Companies with a website domain. */
	companies_with_domain?: number | null;
	/** Companies without a website domain yet. */
	companies_without_domain?: number | null;
	/** When the list was created (UTC). */
	created_at?: string | null;
	/** When the list last changed (UTC). */
	updated_at?: string | null;
	/** Workspace (client) it belongs to; null: the account's default workspace. Shown in the All clients view (`workspace=all`). */
	workspace_id?: string | null;
};

export type FiltratCompanyListsResponsePublic = {
	/** Your company lists. */
	lists?: Array<FiltratCompanyListSummaryPublic> | null;
	/** How many company lists you have. */
	total?: number | null;
};

export type FiltratCompanyLookupEstimatePublic = {
	/** Companies considered. */
	companies?: number | null;
	/** Companies with their LinkedIn id: searched free, never looked up. */
	with_linkedin_id?: number | null;
	/** Companies given only by their LinkedIn page URL that you would be charged for if found. */
	need_lookup?: number | null;
	/** Companies given by their page URL that are free: looked up for you within 30 days, or a page known not to exist. */
	free_lookups?: number | null;
	/** At most this many credits for the lookups (`need_lookup` × the price; pages not found are free). */
	lookup_credits_up_to?: number | null;
	/** Credits per company found (20). */
	price_per_lookup?: number | null;
	/** Companies with no LinkedIn page yet: not searched until they are matched. */
	no_linkedin?: number | null;
	/** Of those, with a website or domain (matching: up to 50 credits each). */
	no_linkedin_website?: number | null;
	/** Of those, with only a name (matching: up to 150 credits each). */
	no_linkedin_name?: number | null;
	/** The no-LinkedIn-page note, in words (null when there are none). */
	message?: string | null;
};

export type FiltratCompanyLookupItemPublic = {
	/** The value you gave. */
	value?: string | null;
	/** The company's LinkedIn id. */
	id?: string | null;
	/** The company's name on LinkedIn. */
	name?: string | null;
	/** Whether it was charged now (false: looked up for you within 30 days). */
	charged?: boolean | null;
};

/** LinkedIn company page URLs in the company filter, looked up to their numeric id. */
export type FiltratCompanyLookupsPublic = {
	/** Companies charged (20 credits each). */
	charged?: number | null;
	/** Credits charged. */
	credits?: number | null;
	/** Each page looked up. */
	companies?: Array<FiltratCompanyLookupItemPublic> | null;
	/** Pages that don't exist (not charged). */
	not_found?: Array<string> | null;
	/** Pages not looked up: not enough credits. */
	not_looked_up_no_credits?: Array<string> | null;
	/** The same, in words. */
	note?: string | null;
};

export type FiltratCompanySearchItemPublic = {
	/** LinkedIn's id for the company. Save it with `POST /company-lists/{list_id}/companies`. */
	company_id?: string | null;
	/** Company name. */
	name?: string | null;
	/** The company's LinkedIn or Sales Navigator page. */
	profile_url?: string | null;
	/** Short description from LinkedIn. */
	summary?: string | null;
	/** Industry. */
	industry?: string | null;
	/** Headquarters location. */
	location?: string | null;
	/** Employee range, e.g. `51-200`. */
	headcount?: string | null;
	/** Logo URL. */
	logo_url?: string | null;
	/** Website domain, e.g. `acme.com`; null when not found or `resolve_domains` is `false`. */
	domain?: string | null;
	/** LinkedIn followers. */
	followers_count?: number | null;
	/** Website URL; null when not found or `resolve_domains` is `false`. */
	website?: string | null;
	/** Year founded. Null in search results. */
	founded?: string | null;
	/** Specialties listed on the company page. Null in search results. */
	specialties?: string | null;
	/** Full description from the company page. Null in search results. */
	description?: string | null;
};

export type FiltratCompanySearchResponsePublic = {
	/** The companies found. */
	items?: Array<FiltratCompanySearchItemPublic> | null;
	/** Total results LinkedIn reports for the search. */
	total_count?: number | null;
	/** Result pages (25 companies each) read in this call. */
	pages_fetched?: number | null;
	/** Pass as `cursor` to get the next page; null when there are no more results. */
	next_cursor?: string | null;
	/** Which search ran: `sales_navigator`, or `classic` for an account without Sales Navigator (keywords only). */
	api?: string | null;
	/** The connected account the search ran on. */
	linkedin_account_id?: string | null;
};

export type FiltratContentSearchItemPublic = {
	/** People and company pages the post mentions, as they read in the text. */
	mentions?: Array<FiltratPostMentionPublic> | null;
	/** The post's hashtags, without `#`. */
	hashtags?: Array<string> | null;
	/** The article the post shares. Null when none. */
	article?: FiltratPostArticlePublic | null;
	/** What is attached to the post: images, videos, documents, a shared post, a link or a poll. */
	attachments?: Array<FiltratPostAttachmentPublic> | null;
	/** The post's poll. Null when none. */
	poll?: FiltratPostPollPublic | null;
	/** The job the post advertises. Null when none. */
	job_posting?: FiltratPostJobPublic | null;
	/** The LinkedIn group the post was shared in. Null when none. */
	group?: FiltratPostGroupPublic | null;
	/** When the post was created, when that differs from `posted_at` (a post scheduled ahead is created before it is published). Null otherwise. */
	created_at?: string | null;
	/** LinkedIn's id for the post, e.g. `urn:li:activity:7123456789012345678`. */
	post_urn?: string | null;
	/** Link to the post. */
	post_url?: string | null;
	/** The post's full text. For a repost, what the reposter wrote (empty when they added nothing); the reposted post is in `original`. */
	text?: string | null;
	/** Author's name (a person or a company). */
	author_name?: string | null;
	/** Author's LinkedIn headline. */
	author_headline?: string | null;
	/** Author's LinkedIn profile or company page; empty when LinkedIn names no author (e.g. some group posts). */
	author_url?: string | null;
	/** Author's photo or logo URL. */
	author_avatar?: string | null;
	/** LinkedIn's member or company ID for the author. Empty when unknown. */
	author_id?: string | null;
	/** The author's public LinkedIn handle (the part after `/in/` or `/company/`). Empty when unknown. */
	author_public_id?: string | null;
	/** Whether the author is a company page. */
	author_is_company?: boolean | null;
	/** Reactions on the post. */
	reaction_count?: number | null;
	/** Comments on the post. */
	comment_count?: number | null;
	/** Reposts of the post. */
	repost_count?: number | null;
	/** When the post was published (ISO 8601); null when unknown. */
	posted_at?: string | null;
	/** How long ago it was posted, as LinkedIn shows it (e.g. `3h`, `2d`, `1mo`). */
	posted_at_raw?: string | null;
	/** Whether the post reshares another post. */
	is_repost?: boolean | null;
	/** For a repost, the post it shares. Null otherwise. */
	original?: FiltratOriginalPostPublic | null;
	/** Images, videos, documents, an article or a job attached to the post (see also `attachments`). */
	links?: Array<FiltratPostLinkPublic> | null;
};

export type FiltratContentSearchResponsePublic = {
	/** The posts found. */
	items?: Array<FiltratContentSearchItemPublic> | null;
	/** Posts returned in this response. */
	total_count?: number | null;
	/** How many keywords were searched. */
	keywords_searched?: number | null;
	/** Requests made to LinkedIn (up to 50 posts each), across all keywords. */
	pages_fetched?: number | null;
	/** True when at least one keyword has more posts than were read. */
	has_more?: boolean | null;
	/** Pass as `cursor` (with the same keywords) for the next posts; null when there are no more. */
	next_cursor?: string | null;
	/** Posts read but left out by `author_titles` / `exclude_author_titles`. */
	filtered_out?: number | null;
};

export type FiltratCustomColumnResponsePublic = {
	/** AI column ID. Use `custom:<id>` as the column `key` to fill it in an enrichment run. */
	id?: string | null;
	/** The column's name. */
	name?: string | null;
	/** Short name made from the column's name when it was created; unique among your AI columns. */
	key?: string | null;
	/** The question answered for each row. */
	question?: string | null;
	/** `boolean`, `integer`, `text` or `enum`. */
	answer_type?: string | null;
	/** The answers to choose from when `answer_type` is `enum`; null otherwise. */
	allowed_values?: Array<string> | null;
	/** `company` (the question is about the company) or `lead` (about the person). */
	scope?: string | null;
	/** Goes up by one each time `question`, `answer_type` or `allowed_values` changes; answers found for an older version are not reused. */
	prompt_version?: number | null;
	/** When the column was created (ISO 8601, UTC). */
	created_at?: string | null;
	/** When the column last changed (ISO 8601, UTC). */
	updated_at?: string | null;
};

export type FiltratDeleteCompaniesResponsePublic = {
	/** Companies removed. */
	removed?: number | null;
	/** Companies left in the list. */
	remaining?: number | null;
};

export type FiltratDeleteLeadsResponsePublic = {
	/** Leads removed. */
	removed?: number | null;
	/** Leads left in the list. */
	remaining?: number | null;
};

export type FiltratDeliveriesOutPublic = {
	/** Deliveries, newest first. */
	deliveries?: Array<FiltratDeliveryOutPublic> | null;
	/** How many match. */
	total?: number | null;
};

export type FiltratDeliveryOutPublic = {
	/** Delivery ID. */
	id?: string | null;
	/** The event's ID, also sent as `Filtrat-Event-Id` and `id` in the body: the same on every retry. */
	event_id?: string | null;
	/** The event, e.g. `signal.created` or `webhook.test`. */
	event_type?: string | null;
	/** `pending` (waiting for a retry), `delivered`, `failed` (retries used up) or `cancelled` (the webhook was turned off). */
	status?: string | null;
	/** How many times it was sent. */
	attempts?: number | null;
	/** When it's retried next, ISO 8601 UTC. Null unless pending. */
	next_attempt_at?: string | null;
	/** Your endpoint's last HTTP status. Null when it couldn't be reached. */
	last_status_code?: number | null;
	/** What went wrong on the last attempt (a status, a timeout, a connection error). Null when delivered. */
	last_error?: string | null;
	/** The start of your endpoint's last answer (500 characters). */
	last_response?: string | null;
	/** When the event happened, ISO 8601 UTC. */
	created_at?: string | null;
	/** When it got a 2xx answer. Null otherwise. */
	delivered_at?: string | null;
	/** The JSON body as sent. */
	payload?: string | null;
};

export type FiltratDomainHistoryItemPublic = {
	/** Inspection record ID */
	id?: string | null;
	/** Inspected domain */
	domain?: string | null;
	/** Mail provider */
	mx_provider?: string | null;
	/** Security gateway, if detected */
	gateway?: string | null;
	/** Real mail platform behind gateway */
	real_provider?: string | null;
	/** Whether the domain is catch-all */
	catch_all?: boolean | null;
	/** SPF record */
	spf?: string | null;
	/** DMARC record */
	dmarc?: string | null;
	/** Pattern data source */
	email_patterns_source?: string | null;
	/** Number of email patterns found */
	pattern_count?: number | null;
	/** ISO 8601 timestamp of the inspection */
	inspected_at?: string | null;
};

export type FiltratDomainHistoryResponsePublic = {
	/** Inspection history entries (most recent first, deduplicated by domain) */
	items?: Array<FiltratDomainHistoryItemPublic> | null;
	/** Total unique domains inspected */
	total?: number | null;
	/** Current page (1-based) */
	page?: number | null;
	/** Items per page */
	per_page?: number | null;
	/** Total pages */
	total_pages?: number | null;
};

export type FiltratDomainInspectResponsePublic = {
	/** Normalized domain */
	domain?: string | null;
	/** Mail provider inferred from MX records (e.g., `Google Workspace`, `Microsoft 365`) */
	mx_provider?: string | null;
	/** Raw MX records for the domain */
	mx_records?: Array<FiltratMxRecordPublic> | null;
	/** Email security gateway detected (e.g., `Mimecast`, `Proofpoint`, `Barracuda`) */
	gateway?: string | null;
	/** Actual mail platform behind the gateway, detected via SPF/DKIM analysis */
	real_provider?: string | null;
	/** True if the domain accepts all recipient addresses */
	catch_all?: boolean | null;
	/** Raw SPF TXT record */
	spf?: string | null;
	/** Raw DMARC TXT record */
	dmarc?: string | null;
	/** Known email naming patterns for this domain (null if not yet looked up) */
	email_patterns?: Array<FiltratEmailPatternPublic> | null;
	/** Example email addresses from prior verifications (null if none observed) */
	example_emails?: Array<string> | null;
	/** Pattern data source: `external` (market data), `internal` (our verification history), or `not_found` */
	email_patterns_source?: string | null;
};

export type FiltratDomainIntelligencePublic = {
	/** Mail exchange provider inferred from MX records (e.g., `Google Workspace`, `Microsoft 365`, `Zoho Mail`) */
	mx_provider?: string | null;
	/** Email security gateway in front of the mail server (e.g., `Mimecast`, `Proofpoint`, `Barracuda`). Null when no gateway detected. */
	gateway?: string | null;
	/** Underlying mail platform detected via SPF/DKIM analysis. Especially useful when a gateway masks the real provider. */
	real_provider?: string | null;
	/** True if the domain accepts all recipient addresses (any email to this domain is accepted) */
	catch_all?: boolean | null;
	/** Receiver-side infrastructure strictness: `high` (emails land normally), `moderate` (some filtering), `low` (strict filtering), `very_low` (enterprise gateway, unauthenticated mail rejected) */
	deliverability_index?: string | null;
	/** Raw SPF TXT record */
	spf?: string | null;
	/** Raw DMARC TXT record */
	dmarc?: string | null;
	/** Known email naming patterns for this domain (null if not yet looked up) */
	email_patterns?: Array<FiltratEmailPatternPublic> | null;
	/** Example email addresses observed from prior verifications */
	example_emails?: Array<string> | null;
	/** Pattern data source: `external` (market data), `internal` (verification history), or `not_found` */
	email_patterns_source?: string | null;
};

export type FiltratEmailPatternPublic = {
	/** Pattern name, e.g., `first.last`, `first_initial.last`, `first` */
	pattern?: string | null;
	/** Example email matching this pattern, e.g., `j.doe@company.com` */
	example?: string | null;
	/** Usage percentage among known addresses for this domain (0–100) */
	percentage?: number | null;
};

/** Keyword post monitors: also save who comments on / likes the posts that took off, to the monitor's list (capture_list_id). One read per post, 24 hours after it was found; charged per profile within monthly_cap. Signals only / ICP matches only follow capture_authors_from and capture_icp_authors_only. */
export type FiltratEngagerCapturePublic = {
	/** Save the people who comment. */
	commenters?: boolean | null;
	/** Save the people who like (react). */
	likers?: boolean | null;
	/** A post qualifies with this many likes or more (or `min_comments`). Defaults to 20. */
	min_likes?: number | null;
	/** A post qualifies with this many comments or more (or `min_likes`). Defaults to 5. */
	min_comments?: number | null;
	/** Most people saved from one post, commenters first (newest first), then likers. 1 to 1,000; defaults to 200. */
	per_post?: number | null;
	/** Most credits a calendar month on these people (10 credits per profile found, free again within 30 days); at the cap they stop until next month. Defaults to 2,000. */
	monthly_cap?: number | null;
};

export type FiltratEnrichCompaniesSummaryPublic = {
	/** Companies filled in this run. */
	enriched?: number | null;
	/** Companies skipped because they already have a domain and a description. */
	already_enriched?: number | null;
	/** Companies we couldn't fill, including any left out for lack of credits. */
	failed?: number | null;
	/** Companies in the list. */
	total?: number | null;
	/** Credits spent (5 per company filled). */
	credits_used?: number | null;
	/** Companies left out because your balance ran out. */
	not_enough_credits?: number | null;
};

export type FiltratEnrichItemResponsePublic = {
	/** The company after enrichment. */
	item?: FiltratCompanyListItemOutPublic | null;
};

export type FiltratEnrichmentJobResponsePublic = {
	/** Run ID. */
	id?: string | null;
	/** The list being enriched. */
	list_id?: string | null;
	/** `lead` or `company`. */
	list_type?: string | null;
	/** `pending`, `running`, `completed`, `completed_with_issues` (some cells failed or credits ran out), `failed` or `cancelled`. */
	status?: string | null;
	/** The columns being filled, each with its `key` and `target`. */
	columns?: Array<Record<string, FiltratJsonValue>> | null;
	/** Cells the run will process. */
	total_cells?: number | null;
	/** Cells processed so far, including those where no answer was found. */
	done_cells?: number | null;
	/** Cells that couldn't be processed. */
	failed_cells?: number | null;
	/** Company cells skipped because the row has no company website. */
	skipped_cells?: number | null;
	/** Credits charged so far. Use the estimate operation for the expected charge in your workspace. */
	credits_charged?: number | null;
	/** Why the run stopped early; null otherwise. */
	error?: string | null;
	/** When the run was started (ISO 8601, UTC). */
	created_at?: string | null;
	/** When the run ended (ISO 8601, UTC); null while it runs. */
	finished_at?: string | null;
};

/** A person associated with the event — attendee, reactor, or commenter. */
export type FiltratEventEngagementPersonPublic = {
	/** First name. */
	first_name?: string | null;
	/** Last name. */
	last_name?: string | null;
	/** Full display name */
	name?: string | null;
	/** LinkedIn headline */
	headline?: string | null;
	/** Current job title parsed from headline */
	title?: string | null;
	/** Current company name parsed from headline */
	company_name?: string | null;
	/** A website domain named in their headline or company name; empty when none. */
	company_website?: string | null;
	/** Where the person is based; empty when unknown. */
	location?: string | null;
	/** Public LinkedIn profile URL */
	linkedin_url?: string | null;
	/** Profile photo URL; empty when unknown. */
	avatar_url?: string | null;
	/** How this person was found: 'attendee', 'reactor', 'commenter', or 'reposter' */
	source?: string | null;
	/** Comment body when source is 'commenter' */
	comment_text?: string | null;
};

/** People engaged with a LinkedIn event along with event metadata and pagination state. */
export type FiltratEventEngagementResponsePublic = {
	/** Event title */
	event_name?: string | null;
	/** LinkedIn event identifier */
	event_id?: string | null;
	/** Name of the event organizer */
	organizer_name?: string | null;
	/** LinkedIn URL of the event organizer */
	organizer_url?: string | null;
	/** Total number of attendees reported by LinkedIn */
	attendee_count?: number | null;
	/** Event lifecycle state, e.g. 'CREATED' */
	lifecycle_state?: string | null;
	/** List of people associated with the event in this page */
	people?: Array<FiltratEventEngagementPersonPublic> | null;
	/** Number of attendees fetched in this response */
	total_attendees_fetched?: number | null;
	/** Number of commenters found on the event post */
	total_commenters?: number | null;
	/** Number of reactors found on the event post */
	total_reactors?: number | null;
	/** Connected account used for this fetch (needed to start a capture job) */
	linkedin_account_id?: string | null;
	/** Opaque pagination cursor. Pass this value as 'cursor' in the next request to fetch more attendees. Null when all attendees have been fetched. */
	cursor?: string | null;
	/** True when more attendees are available beyond this page */
	has_more?: boolean | null;
};

export type FiltratEventSearchItemPublic = {
	/** LinkedIn's id for the event. */
	event_id?: string | null;
	/** Event title. */
	title?: string | null;
	/** Event date and time as LinkedIn shows it; empty when not shown. */
	date?: string | null;
	/** Where the event takes place (or that it's online); empty when not shown. */
	venue?: string | null;
	/** Event description; empty in search results. */
	description?: string | null;
	/** Link to the event. Pass it to `POST /linkedin/event-engagement` for its attendees. */
	url?: string | null;
	/** Attendees LinkedIn shows; 0 when not shown. */
	attendee_count?: number | null;
};

export type FiltratEventSearchResponsePublic = {
	/** The events found. */
	items?: Array<FiltratEventSearchItemPublic> | null;
	/** Events returned in this response. */
	total_count?: number | null;
	/** How many keywords were searched. */
	keywords_searched?: number | null;
	/** Result pages read, across all keywords. */
	pages_fetched?: number | null;
	/** True when at least one keyword has more events than were read. */
	has_more?: boolean | null;
};

export type FiltratEventWatcherItemPublic = {
	/** Event watcher ID. */
	id?: string | null;
	/** Lead list new attendees are added to. */
	list_id?: string | null;
	/** Name of the lead list. */
	list_name?: string | null;
	/** Capture job collecting the people already attending or engaging (`GET /capture-jobs/{job_id}`). Only in the create response, with `include_existing`. */
	capture_job_id?: string | null;
	/** The LinkedIn event being watched. */
	event_url?: string | null;
	/** LinkedIn's ID for the event. */
	event_id?: string | null;
	/** The event's name. */
	event_name?: string | null;
	/** Attendees at the last check. */
	attendee_count?: number | null;
	/** Reactions on the event's post at the last check. */
	reaction_count?: number | null;
	/** Comments on the event's post at the last check. */
	comment_count?: number | null;
	/** Reposts of the event's post at the last check. */
	repost_count?: number | null;
	/** Your name for this watcher. Empty when you didn't set one. */
	label?: string | null;
	/** `active`, `paused` or `cancelled`. */
	status?: string | null;
	/** People this watcher has added to the list. */
	total_appended?: number | null;
	/** Hours between automatic checks. Null means the default schedule (frequent at first, then daily). */
	interval_hours?: number | null;
	/** When the watcher last checked, ISO 8601 UTC. Null until the first check. */
	last_polled_at?: string | null;
	/** When the watcher was created, ISO 8601 UTC. */
	created_at?: string | null;
	/** Most credits the watcher may spend in a calendar month. It pauses when it gets there. */
	monthly_credit_cap?: number | null;
	/** Credits this watcher has spent in the current calendar month (UTC). */
	credits_this_month?: number | null;
	/** Why the watcher paused itself: `insufficient_credits` (continues once you add credits), `monthly_cap` (continues next month, or when you raise `monthly_credit_cap`), or `pricing_change` (paused when per-person pricing started; resume it to continue). Null otherwise. */
	pause_reason?: string | null;
	/** Workspace (client) it belongs to; null: the account's default workspace. Shown in the All clients view (`workspace=all`). */
	workspace_id?: string | null;
};

export type FiltratEventWatcherListResponsePublic = {
	/** Your event watchers, newest first. */
	watchers?: Array<FiltratEventWatcherItemPublic> | null;
	/** Number of watchers returned. */
	total?: number | null;
};

export type FiltratExclusionListOutPublic = {
	/** Exclusion list ID. */
	id?: string | null;
	/** The list's name. */
	name?: string | null;
	/** Name of the uploaded file. */
	file_name?: string | null;
	/** Whether the list applies: matching leads and companies are skipped by captures, email finding, scoring and exports while it is on. */
	active?: boolean | null;
	/** `importing` while the file is read, `ready` when done, or `failed` (see `error`). */
	status?: string | null;
	/** Why the import failed; null otherwise. */
	error?: string | null;
	/** How many company domains the list holds. */
	domains?: number | null;
	/** How many email addresses the list holds. */
	emails?: number | null;
	/** How many company names the list holds. */
	names?: number | null;
	/** How many LinkedIn profile and company page URLs the list holds. */
	linkedin?: number | null;
	/** Rows read from the file so far. */
	rows_read?: number | null;
	/** Rows with no domain, email, company name or LinkedIn URL to use. */
	rows_skipped?: number | null;
	/** Workspace (client) it belongs to; null: the account's default workspace. Shown in the All clients view (`workspace=all`). */
	workspace_id?: string | null;
	/** When the list was uploaded (ISO 8601, UTC). */
	created_at?: string | null;
	/** When the list last changed (ISO 8601, UTC). */
	updated_at?: string | null;
};

export type FiltratFeatureUsagePublic = {
	/** Feature that made the requests, such as `company_column`, `lead_column` or `icp_scoring`. */
	feature?: string | null;
	/** AI requests made by this feature. */
	calls?: number | null;
	/** Tokens those requests used. */
	tokens?: number | null;
	/** Estimated AI provider cost of those requests, in US dollars. */
	estimated_cost_usd?: number | null;
};

export type FiltratFindDecisionMakersResponsePublic = {
	/** The lead list the people were saved into. */
	lead_list_id?: string | null;
	/** That lead list's name. */
	lead_list_name?: string | null;
	/** Leads in that lead list now. */
	total_leads?: number | null;
	/** Total results LinkedIn reports for the search. */
	total_search_results?: number | null;
	/** Result pages (25 people each) read, at most 3. */
	pages_fetched?: number | null;
	/** People found whose current company isn't in the list; not saved. */
	skipped_unmatched_company?: number | null;
	/** New leads queued for email finding (0 unless `find_emails` is set). */
	email_finding_queued?: number | null;
	/** Companies searched, by their LinkedIn company id. */
	companies_searched?: number | null;
	/** Companies given only by their LinkedIn page URL or vanity name, looked up to their LinkedIn id (their id and company data are saved on the row). */
	companies_looked_up?: number | null;
	/** Of those, companies charged (20 credits per company found). */
	lookup_charged?: number | null;
	/** Of those, companies found free (already looked up for you within 30 days). */
	lookup_free?: number | null;
	/** Credits charged for the lookups. */
	lookup_credits?: number | null;
	/** Companies not searched: no LinkedIn page yet, a page that doesn't exist, or not enough credits to look it up. */
	companies_unresolved?: number | null;
	/** Names of those companies (up to 25). */
	unresolved_companies?: Array<string> | null;
	/** Companies with no LinkedIn page yet (only a website or a name): not searched; match them first. */
	companies_no_linkedin?: number | null;
	/** Of those, companies with a website or domain (matching: up to 50 credits each). */
	no_linkedin_website?: number | null;
	/** Of those, companies with only a name (matching: up to 150 credits each). */
	no_linkedin_name?: number | null;
	/** Companies whose LinkedIn page doesn't exist (not charged). */
	companies_not_found?: number | null;
	/** Why some companies weren't searched, in words (null when all were). */
	message?: string | null;
};

export type FiltratFindEmailsResponsePublic = {
	/** Leads queued for an email search. */
	queued?: number | null;
	/** Leads left out because they have no company domain. */
	skipped_no_domain?: number | null;
	/** The email finding job (`GET /bulk-finder/jobs/{job_id}`); empty while the job is still being set up. */
	bulk_finder_job_id?: string | null;
};

export type FiltratFindEmailsStatusResponsePublic = {
	/** `idle` (never run), `running` or `completed`. */
	email_find_status?: string | null;
	/** Leads with an email found. */
	emails_found?: number | null;
	/** Leads searched with no email found. */
	emails_not_found?: number | null;
	/** Leads searched so far: `emails_found` plus `emails_not_found`. */
	emails_processed?: number | null;
	/** Leads with a company domain, whose email can be searched for. */
	total_eligible?: number | null;
	/** The list's latest email finding job (`GET /bulk-finder/jobs/{job_id}`); null when emails were never searched for. */
	bulk_finder_job_id?: string | null;
	/** Whether email finding is still running. */
	running?: boolean | null;
	/** Credits charged for email finding on this list, all runs included. */
	credits_charged?: number | null;
};

export type FiltratFinderDomainIntelPublic = {
	/** Mail exchange provider for this domain (e.g., Google Workspace, Microsoft 365) */
	mx_provider?: string | null;
	/** True if the domain accepts all recipient addresses */
	catch_all?: boolean | null;
	/** Receiver-side deliverability assessment. Possible values: `high` (emails land normally), `moderate` (some filtering in place), `low` (strict filtering active), `very_low` (enterprise-grade filtering, cold outreach likely blocked) */
	deliverability_index?: string | null;
	/** Known email naming patterns for this domain */
	patterns?: Array<FiltratEmailPatternPublic> | null;
};

/** Schema used only for OpenAPI docs — omits admin-only fields. */
export type FiltratFinderSearchResponseDocPublic = {
	/** The email found; null when `status` is `not_found`. */
	found_email?: string | null;
	/** `found` or `not_found`. */
	status?: string | null;
	/** 0 to 100, 0 when nothing was found. Highest when the mail server confirmed the address, lower for a catch-all address that couldn't be confirmed or when only part of the name was given. */
	confidence?: number | null;
	/** The naming pattern of the found address (e.g. `first.last`); null when nothing was found or the pattern isn't known. */
	pattern_used?: string | null;
	/** The domain searched. It can differ from the one you sent when that domain doesn't receive mail and a better one was found (for example from `company_name`). */
	domain?: string | null;
	/** The domain's mail setup: mail provider, catch-all, deliverability index and known email patterns. */
	domain_intelligence?: FiltratFinderDomainIntelPublic | null;
	/** A short note on the result, e.g. `Email address verified`, why nothing was found, or a caveat about the address. */
	diagnosis?: string | null;
	/** Credits charged for this search; 0 when nothing was found. */
	credits_used?: number | null;
	/** What this answer costs when it isn't a free re-check: equal to `credits_used` on a new search; on a re-check (`is_cached` true, `credits_used` 0), the price the same answer has as a new search. */
	credits_list?: number | null;
	/** Your credit balance after this search. */
	credits_remaining?: number | null;
	/** `true` when the domain is catch-all and `found_email` is the most likely address, not confirmed (catch-all resolution was off or couldn't confirm it); null otherwise. */
	catchall_unverified?: boolean | null;
};

export type FiltratGroupSearchItemPublic = {
	/** LinkedIn's id for the group. */
	group_id?: string | null;
	/** Group name. */
	name?: string | null;
	/** `public` or `private`; empty when not shown. */
	group_type?: string | null;
	/** Members; 0 when not shown. */
	member_count?: number | null;
	/** Short description of the group; empty when not shown. */
	description?: string | null;
	/** Link to the group. */
	url?: string | null;
	/** Your account's membership: `Joined`, `Join` (not a member), `Request to join` (not a member of a private group) or `unknown`. */
	membership_status?: string | null;
};

export type FiltratGroupSearchResponsePublic = {
	/** The groups found. */
	items?: Array<FiltratGroupSearchItemPublic> | null;
	/** Groups returned in this response. */
	total_count?: number | null;
	/** How many keywords were searched. */
	keywords_searched?: number | null;
	/** Result pages read, across all keywords. */
	pages_fetched?: number | null;
	/** True when at least one keyword has more groups than were read. */
	has_more?: boolean | null;
};

export type FiltratGroupWatcherItemPublic = {
	/** Group watcher ID. */
	id?: string | null;
	/** Lead list members are added to. */
	list_id?: string | null;
	/** Name of the lead list. */
	list_name?: string | null;
	/** Capture job collecting the existing members (`GET /capture-jobs/{job_id}`). Only in the create response, with `include_existing`. */
	capture_job_id?: string | null;
	/** The LinkedIn group being watched. */
	group_url?: string | null;
	/** LinkedIn's ID for the group. */
	group_id?: string | null;
	/** The group's name. */
	group_name?: string | null;
	/** Members in the group. */
	member_count?: number | null;
	/** `public` or `private`. */
	group_type?: string | null;
	/** `members` (adds members to the list) or `posts` (collects the group's posts). */
	watch_type?: string | null;
	/** Your name for this watcher. Empty when you didn't set one. */
	label?: string | null;
	/** `pending_join` (waiting for your join request to be approved), `active`, `paused` or `cancelled`. */
	status?: string | null;
	/** Members this watcher has added to the list. */
	total_appended?: number | null;
	/** Posts found since they were last marked as seen in the app. `posts` watchers only. */
	new_post_count?: number | null;
	/** Posts collected so far. `posts` watchers only. */
	total_post_count?: number | null;
	/** Whether work emails are found for the members added. */
	find_emails?: boolean | null;
	/** Whether existing members (or posts) are collected, not only new ones. */
	include_existing?: boolean | null;
	/** Whether all existing members (or posts) have been read. */
	fetch_complete?: boolean | null;
	/** Your LinkedIn account's membership: `Joined`, `pending` or `unknown`. */
	membership_status?: string | null;
	/** Hours between automatic checks. Null means the default schedule (frequent at first, then daily). */
	interval_hours?: number | null;
	/** When the watcher last checked, ISO 8601 UTC. Null until the first check. */
	last_polled_at?: string | null;
	/** When the watcher was created, ISO 8601 UTC. */
	created_at?: string | null;
	/** Workspace (client) it belongs to; null: the account's default workspace. Shown in the All clients view (`workspace=all`). */
	workspace_id?: string | null;
};

export type FiltratGroupWatcherListResponsePublic = {
	/** Your group watchers, newest first. */
	watchers?: Array<FiltratGroupWatcherItemPublic> | null;
	/** Number of watchers returned. */
	total?: number | null;
};

export type FiltratGroupWatcherPostItemPublic = {
	/** Post ID. */
	id?: string | null;
	/** Group watcher that found the post. */
	watcher_id?: string | null;
	/** LinkedIn's ID for the post. */
	post_urn?: string | null;
	/** The post's text. */
	text_preview?: string | null;
	/** Reactions on the post when found. */
	reaction_count?: number | null;
	/** Comments on the post when found. */
	comment_count?: number | null;
	/** Link to the post on LinkedIn. */
	post_url?: string | null;
	/** Name of the author. */
	author_name?: string | null;
	/** The author's LinkedIn headline. */
	author_headline?: string | null;
	/** The author's LinkedIn profile. Empty when unknown. */
	author_url?: string | null;
	/** Whether this post's engagers have already been collected. */
	captured?: boolean | null;
	/** When it was published on LinkedIn, ISO 8601 UTC. Null when unknown. */
	posted_at?: string | null;
	/** When the watcher found the post, ISO 8601 UTC. */
	detected_at?: string | null;
};

export type FiltratGroupWatcherPostsResponsePublic = {
	/** The group's posts, newest first. */
	posts?: Array<FiltratGroupWatcherPostItemPublic> | null;
	/** Posts this watcher has collected, across all pages. */
	total?: number | null;
};

export type FiltratIcpDefinitionResponsePublic = {
	/** ICP ID. */
	id?: string | null;
	/** The ICP's name. */
	name?: string | null;
	/** The ICP's company fit, person fit and not-a-fit texts, joined. */
	description_text?: string | null;
	/** When the ICP was created (ISO 8601, UTC). */
	created_at?: string | null;
	/** When the ICP last changed (ISO 8601, UTC). */
	updated_at?: string | null;
	/** Company profile the ICP belongs to (`GET /persona`). */
	persona_id?: string | null;
};

export type FiltratJobFiltersPublic = {
	/** LinkedIn location ID to search in (see `GET /linkedin/search/parameters`). */
	region?: string | null;
	/** Display name of `region`, kept for your reference. */
	region_name?: string | null;
	/** LinkedIn company IDs whose jobs to include. */
	company?: Array<string> | null;
	/** Display names of `company`, in the same order, kept for your reference. */
	company_names?: Array<string> | null;
	/** Only jobs posted in the last this many days. Defaults to 7. */
	date_posted?: number | null;
	/** `date` (newest first, the default) or `relevance`. */
	sort_by?: string | null;
	/** Work types: `on_site`, `remote`, `hybrid`. */
	presence?: Array<string> | null;
	/** Job types: `full_time`, `part_time`, `contract`, `temporary`, `volunteer`, `internship`, `other`. */
	job_type?: Array<string> | null;
	/** Seniority levels: `intern`, `entry`, `associate`, `mid_senior`, `director`, `executive`. */
	seniority?: Array<string> | null;
	/** LinkedIn industry IDs (see `GET /linkedin/search/parameters`). */
	industry?: Array<string> | null;
	/** Only jobs with LinkedIn Easy Apply. */
	easy_apply?: boolean | null;
};

export type FiltratJobSearchCompanyPublic = {
	/** LinkedIn's id for the company. */
	id?: string | null;
	/** Company name. */
	name?: string | null;
	/** Logo URL. */
	logo_url?: string | null;
	/** The company's LinkedIn page. */
	url?: string | null;
};

export type FiltratJobSearchItemPublic = {
	/** LinkedIn's id for the job post. */
	job_id?: string | null;
	/** Job title. */
	title?: string | null;
	/** The hiring company. */
	company?: FiltratJobSearchCompanyPublic | null;
	/** Job location. */
	location?: string | null;
	/** When the job was posted; null when unknown. */
	posted_at?: string | null;
	/** Link to the job post. */
	url?: string | null;
	/** True when the job takes LinkedIn Easy Apply. */
	easy_apply?: boolean | null;
	/** True for a promoted (paid) job post. */
	promoted?: boolean | null;
	/** True when the job was reposted. */
	reposted?: boolean | null;
};

export type FiltratJobSearchResponsePublic = {
	/** The job posts found. */
	items?: Array<FiltratJobSearchItemPublic> | null;
	/** Job posts returned in this response. */
	total_count?: number | null;
	/** Result pages read. */
	pages_fetched?: number | null;
	/** True when there are more job posts than were read. */
	has_more?: boolean | null;
};

/** A monitor's latest check: running (status `checking`) or finished. */
export type FiltratLastCheckPublic = {
	/** `checking` (running now), `done`, `partial` (some keywords wait for the next check, e.g. at the account's daily LinkedIn allowance) or `failed`. */
	status?: string | null;
	/** When the check started, ISO 8601 UTC. */
	started_at?: string | null;
	/** When it finished, ISO 8601 UTC. Null while running. */
	finished_at?: string | null;
	/** Keywords searched so far. Keyword post monitors only. */
	keywords_done?: number | null;
	/** Keywords to search. 0 for other monitors. */
	keywords_total?: number | null;
	/** LinkedIn searches made (up to 50 posts each). */
	pages?: number | null;
	/** New posts found so far. */
	new_posts?: number | null;
	/** New posts flagged as signals. Null while running or when posts aren't judged. */
	signals?: number | null;
	/** Why some keywords wait for the next check: `budget` (daily allowance) or `linkedin`. Null otherwise. */
	stopped_early?: string | null;
};

export type FiltratLedgerItemPublic = {
	/** Unique ledger entry ID */
	id?: string | null;
	/** Transaction type: `payg_purchase`, `subscription_grant`, `subscription_reset`, `manual_adjustment` */
	event_type?: string | null;
	/** Which balance was affected: `payg` or `subscription` */
	balance_kind?: string | null;
	/** Credit amount (positive = added, negative = deducted) */
	amount?: number | null;
	/** Balance in the affected pool after this transaction */
	balance_after?: number | null;
	/** Human-readable description of the transaction */
	description?: string | null;
	/** External reference (e.g., Stripe payment intent ID) */
	reference_id?: string | null;
	/** ISO 8601 timestamp */
	created_at?: string | null;
};

export type FiltratLedgerResponsePublic = {
	/** Credit transaction entries (most recent first) */
	items?: Array<FiltratLedgerItemPublic> | null;
	/** Total ledger entries */
	total?: number | null;
	/** Current page number (1-based) */
	page?: number | null;
	/** Items per page */
	per_page?: number | null;
	/** Total number of pages */
	total_pages?: number | null;
};

export type FiltratLinkedinAccessStatusPublic = {
	/** Whether the user currently has LinkedIn access */
	allowed?: boolean | null;
	/** Access state: `override`, `subscribed`, `trial`, `expired`, `none` */
	state?: string | null;
	/** LinkedIn plan: `starter`, `growth`, `scale` */
	plan?: string | null;
	/** Days until access expires (trial or canceled sub) */
	days_remaining?: number | null;
	/** When the free LinkedIn trial ends (2 days from the first connected account), ISO 8601 UTC; once it has started */
	trial_ends_at?: string | null;
	/** Max LinkedIn accounts allowed */
	account_limit?: number | null;
	/** ISO 8601 when current period/override ends */
	period_end?: string | null;
	/** Number of monitors and watchers paused by filtrat when the trial or plan ended (they resume on Pro and up) */
	paused_monitors?: number | null;
};

export type FiltratMonitorItemPublic = {
	/** Monitor ID. */
	id?: string | null;
	/** The LinkedIn URL being monitored. For keyword monitors, the keywords (and job filters) as a JSON string; use `keywords` and `job_filters` instead. */
	url?: string | null;
	/** The profile or company page's LinkedIn handle, or the first keyword for keyword monitors. */
	identifier?: string | null;
	/** The monitor's name. */
	name?: string | null;
	/** `profile`, `company`, `keyword_posts`, `keyword_events` or `keyword_jobs`. */
	monitor_type?: string | null;
	/** Hours between automatic checks. */
	interval_hours?: number | null;
	/** `active` or `paused`. */
	status?: string | null;
	/** Picture of the profile or company page. Empty when there is none. */
	avatar_url?: string | null;
	/** Posts found since they were last marked as seen in the app. */
	new_post_count?: number | null;
	/** Your description of what makes a post a signal for you. Null when not set. */
	signal_prompt?: string | null;
	/** Company profile (`GET /persona`) used to judge signals when there's no `signal_prompt` or ICP. Null uses your default profile. */
	signal_persona_id?: string | null;
	/** ICP (`GET /icp`) that posts are judged against for signals. Null when not set. */
	signal_icp_id?: string | null;
	/** Posts on this monitor flagged as signals. */
	signal_count?: number | null;
	/** Signals you haven't acted on yet (no comment posted, not dismissed). */
	signal_new_count?: number | null;
	/** Whether hiring posts can count as signals. `keyword_jobs` monitors always allow them. */
	signal_job_posts?: boolean | null;
	/** How posts are judged: `buying` (signals for what you sell, from the ICP or company profile) or `topics` (posts and comments matching `signal_prompt`, such as a subject you follow). */
	signal_mode?: string | null;
	/** The topic alert it judges against. Null when it judges buying signals. */
	signal_topic_id?: string | null;
	/** Whether a check that finds new signals sends an email. */
	email_alerts?: boolean | null;
	/** Whether the authors of new posts are added to `capture_list_id` on every check (see `capture_authors_from`). */
	capture_authors?: boolean | null;
	/** Lead list that `capture_authors` saves into. Null when not set. */
	capture_list_id?: string | null;
	/** Whose authors `capture_authors` saves: `all` (every new post) or `signals` (only posts flagged as signals). Monitors that never set it save signal authors when they have an ICP, else all. */
	capture_authors_from?: string | null;
	/** With an ICP: only authors whose headline matches it (`author_icp` `match`). Their full ICP score comes when you score the list. */
	capture_icp_authors_only?: boolean | null;
	/** `keyword_posts` only: who comments on / likes the monitor's posts that took off is saved to `capture_list_id` too (see `EngagerCapture`). Null when off. */
	capture_engagers?: FiltratEngagerCapturePublic | null;
	/** Credits spent this calendar month (UTC) on the commenters and likers `capture_engagers` saved. */
	engager_credits_this_month?: number | null;
	/** This month's `capture_engagers.monthly_cap` is used up: no more commenters or likers until next month, or a higher cap. */
	engager_limit_reached?: boolean | null;
	/** `keyword_posts` only: `exclude_words` (searched as NOT terms), `author_include` and `author_exclude` (author titles matched on the headline). Posts whose author doesn't pass are kept hidden (`filtered_out`) and never judged as signals. Null for other monitors. */
	post_filters?: FiltratPostFiltersPublic | null;
	/** Whether new posts are collected. Profile and company monitors only. */
	watch_posts?: boolean | null;
	/** Whether the person's job changes are tracked. Profile monitors only. */
	watch_job_change?: boolean | null;
	/** Whether the person's comments on other people's posts are judged too. Profile monitors only. */
	watch_comments?: boolean | null;
	/** The keywords searched. Null for profile and company monitors. */
	keywords?: Array<string> | null;
	/** Job search filters of a `keyword_jobs` monitor. Null otherwise. */
	job_filters?: FiltratJobFiltersPublic | null;
	/** How far back each check of a `keyword_posts` monitor searches: `past-24h`, `past-week`, `past-month` or `any` (no date filter). Null for other monitors. */
	date_range?: string | null;
	/** LinkedIn account used for this monitor's comments and author lookups. Null uses your default account. */
	linkedin_account_id?: string | null;
	/** When the monitor last checked, ISO 8601 UTC. Null until the first check. */
	last_checked_at?: string | null;
	/** When the monitor was created, ISO 8601 UTC. */
	created_at?: string | null;
	/** Whether a check is running now (see `last_check` for its progress). */
	checking?: boolean | null;
	/** The latest check: its progress while running, then what it found. Null before the first. */
	last_check?: FiltratLastCheckPublic | null;
	/** Workspace (client) it belongs to; null: the account's default workspace. Shown in the All clients view (`workspace=all`). */
	workspace_id?: string | null;
};

export type FiltratMonitorListResponsePublic = {
	/** Your monitors, newest first. */
	monitors?: Array<FiltratMonitorItemPublic> | null;
	/** Number of monitors returned. */
	total?: number | null;
	/** How many monitors your account can have. */
	max_monitors?: number | null;
	/** Signal monitors you have across every kind, paused ones included */
	monitors_used?: number | null;
	/** Your plan tier: -1 free, 0 Starter, 1 Growth, 2 Pro, 3 Business, 4 Enterprise */
	plan_tier?: number | null;
	/** Below Pro, signals come with the free LinkedIn trial: max_monitors is the trial's cap until trial_ends_at */
	signals_trial?: boolean | null;
	/** When the free LinkedIn trial ends, ISO 8601 UTC (only with signals_trial) */
	trial_ends_at?: string | null;
	/** Fewest LinkedIn searches a day your active monitors make, from their `interval_hours` and keywords (one search per keyword per check). */
	polling_requests_per_day?: number | null;
	/** Most LinkedIn searches a day they can make: a keyword post monitor reads deeper (up to 200 posts per keyword) while most of what it finds is new. */
	polling_requests_per_day_max?: number | null;
};

export type FiltratMonitorPostItemPublic = {
	/** People and company pages the post mentions, as they read in the text. */
	mentions?: Array<FiltratPostMentionPublic> | null;
	/** The post's hashtags, without `#`. */
	hashtags?: Array<string> | null;
	/** The article the post shares. Null when none. */
	article?: FiltratPostArticlePublic | null;
	/** What is attached to the post: images, videos, documents, a shared post, a link or a poll. */
	attachments?: Array<FiltratPostAttachmentPublic> | null;
	/** The post's poll. Null when none. */
	poll?: FiltratPostPollPublic | null;
	/** The job the post advertises. Null when none. */
	job_posting?: FiltratPostJobPublic | null;
	/** The LinkedIn group the post was shared in. Null when none. */
	group?: FiltratPostGroupPublic | null;
	/** When the post was created, when that differs from `posted_at` (a post scheduled ahead is created before it is published). Null otherwise. */
	created_at?: string | null;
	/** Post ID, as used by `post_ids` in `capture-authors` and `capture-companies`. */
	id?: string | null;
	/** Monitor that found the post. */
	monitor_id?: string | null;
	/** LinkedIn's ID for the post. Jobs, events and job changes use `job:`, `event:` and `job_change:` IDs. */
	post_urn?: string | null;
	/** The post's full text. For a repost, the reposter's words, or the reposted post's text when they added none (see `original`). For a job, its title; for an event, its title, date, venue and description; for a job change, a JSON object with the `old` and `new` position. */
	text_preview?: string | null;
	/** Reactions on the post when last seen. For events, the attendee count. */
	reaction_count?: number | null;
	/** Comments on the post when last seen. */
	comment_count?: number | null;
	/** Link to the post, job, event or profile on LinkedIn. */
	post_url?: string | null;
	/** Whether the post is a repost (for jobs, a reposted job). */
	is_repost?: boolean | null;
	/** When it was published on LinkedIn, ISO 8601 UTC. Null when unknown. */
	posted_at?: string | null;
	/** Whether this post's engagers have already been collected. */
	captured?: boolean | null;
	/** When the monitor found the post, ISO 8601 UTC. */
	detected_at?: string | null;
	/** Name of the author. For jobs, the hiring company. */
	author_name?: string | null;
	/** The author's LinkedIn headline. For jobs, the job's location. */
	author_headline?: string | null;
	/** The author's picture. Null when there is none. */
	author_avatar?: string | null;
	/** The author's LinkedIn profile or company page. Empty when unknown. */
	author_url?: string | null;
	/** Whether the post was flagged as a signal. Null when it hasn't been judged (events are never judged). */
	signal_relevant?: boolean | null;
	/** Why the post is a signal, in one sentence. Null when it isn't one. */
	signal_reason?: string | null;
	/** Why the post isn't a signal, in a few words. Null for signals and posts not judged yet. */
	signal_skip_reason?: string | null;
	/** The ICP trigger, pain or intent the signal matches. Only when the monitor has an ICP. */
	signal_match?: FiltratSignalMatchPublic | null;
	/** Whether the author fits the monitor's ICP, judged from their headline with the post: `match`, `no_match` or `unclear`. Null without an ICP or before the post is judged. Doesn't decide whether the post is a signal. */
	author_icp?: string | null;
	/** A suggested comment and follow-up message for this signal. Null until one is drafted. */
	signal_reply?: FiltratPostReplyPublic | null;
	/** The author's fit for the monitor's ICP, once they're scored in `capture_list_id`. Null otherwise. */
	author_fit?: FiltratAuthorFitPublic | null;
	/** The keyword that found this post. Empty for profile and company monitors. */
	matched_keyword?: string | null;
	/** Hidden by the monitor's author filter (returned only with `include_filtered`). */
	filtered_out?: boolean | null;
	/** LinkedIn's member or company ID for the author. Empty when unknown. */
	author_id?: string | null;
	/** The author's public LinkedIn handle (the part after `/in/` or `/company/`). Empty when unknown. */
	author_public_id?: string | null;
	/** Whether the author is a company page. */
	author_is_company?: boolean | null;
	/** How long ago it was posted, as LinkedIn showed it when found (e.g. `3h`, `2d`). Empty when unknown. */
	posted_at_raw?: string | null;
	/** For a repost, the post it shares. Null otherwise, and for posts found before this was kept. */
	original?: FiltratOriginalPostPublic | null;
	/** Images, videos, documents, an article or a job attached to the post. */
	links?: Array<FiltratPostLinkPublic> | null;
	/** `post`, or `comment`: a comment the monitored person wrote under someone else's post. For a comment, `text_preview` is the comment, `author_*` is the person and `parent_post` the post it was under. */
	kind?: string | null;
	/** For a `comment`, the post it was written under. Null for posts. */
	parent_post?: FiltratParentPostPublic | null;
};

export type FiltratMonitorPostsResponsePublic = {
	/** The posts, newest first. */
	posts?: Array<FiltratMonitorPostItemPublic> | null;
	/** Posts matching the request, across all pages. */
	total?: number | null;
	/** Posts on this monitor flagged as signals. */
	signal_count?: number | null;
	/** Posts the monitor's author filter hides (see `include_filtered`). */
	filtered_count?: number | null;
};

export type FiltratMxRecordPublic = {
	/** MX record priority (lower = higher priority) */
	priority?: number | null;
	/** MX record hostname */
	host?: string | null;
};

/** The post a repost shares. */
export type FiltratOriginalPostPublic = {
	/** LinkedIn's ID for the reposted post. */
	post_urn?: string | null;
	/** Link to the reposted post. */
	post_url?: string | null;
	/** The reposted post's text. */
	text?: string | null;
	/** Who wrote the reposted post (a person or a company). */
	author_name?: string | null;
	/** Their LinkedIn profile or company page; empty when unknown. */
	author_url?: string | null;
	/** Whether they are a company page. */
	author_is_company?: boolean | null;
	/** When the reposted post was published (ISO 8601); null when unknown. */
	posted_at?: string | null;
};

export type FiltratPainPointPublic = {
	/** A problem your customers have. */
	pain?: string | null;
	/** How you solve it. */
	angle?: string | null;
	/** Who at the customer feels this problem. */
	role_match?: string | null;
};

/** The post a monitored person commented on (kind "comment"). */
export type FiltratParentPostPublic = {
	/** The post's text. */
	text?: string | null;
	/** Link to the post on LinkedIn. */
	url?: string | null;
	/** Who wrote the post. */
	author_name?: string | null;
	/** Their LinkedIn headline. */
	author_headline?: string | null;
	/** Their LinkedIn profile or company page. Empty when unknown. */
	author_url?: string | null;
};

export type FiltratPatternLookupResponsePublic = {
	/** Normalized domain */
	domain?: string | null;
	/** Email naming patterns found for this domain, ordered by usage percentage */
	patterns?: Array<FiltratEmailPatternPublic> | null;
	/** Example email addresses observed for this domain from prior verifications */
	example_emails?: Array<string> | null;
	/** How patterns were obtained: `external` (market data), `sync` (admin-uploaded data), or `not_found` (no data available) */
	source?: string | null;
};

export type FiltratPersonaResponsePublic = {
	/** Company profile ID. */
	id?: string | null;
	/** The company's name. */
	name?: string | null;
	/** What the company sells. */
	what_you_sell?: string | null;
	/** Who the company sells to. */
	who_you_sell_to?: string | null;
	/** Why customers choose the company. */
	how_you_win?: string | null;
	/** Example outreach messages. */
	example_lines?: Array<string> | null;
	/** Who is not a fit. */
	not_a_fit?: string | null;
	/** Events that make prospects buy now. */
	buying_triggers?: string | null;
	/** Problems customers have that the company solves. */
	customer_pains?: string | null;
	/** Words and claims AI-written messages must avoid. */
	never_say?: string | null;
	/** How AI-written messages should sound. */
	tone_of_voice?: string | null;
	/** How the company compares with the alternatives. */
	competitive_positioning?: string | null;
	/** Plans and prices, as the company states them. */
	pricing?: string | null;
	/** Messages that worked well, used as examples. */
	winning_copies?: Array<string> | null;
	/** Facts about your own work that suggested post comments may use, one per line. */
	comment_facts?: string | null;
	/** What outreach offers first, such as a free trial or sample. */
	first_offer?: string | null;
	/** Post comments that worked well, used as examples. */
	winning_comments?: Array<string> | null;
	/** Named clients and the results you got for them. */
	proof_anchors?: Array<FiltratProofAnchorPublic> | null;
	/** Customer problems, how you solve each, and who feels it. */
	pain_points?: Array<FiltratPainPointPublic> | null;
	/** The company's website. */
	website_url?: string | null;
	/** Free text about the company that the profile was drafted from. */
	raw_text?: string | null;
	/** Company data looked up from the website or LinkedIn page (industry, size, headquarters and more); null until looked up. */
	company_profile?: Record<string, FiltratJsonValue> | null;
	/** Whether this is your default company profile. */
	is_default?: boolean | null;
	/** Whether the company's website has been read. */
	website_crawled?: boolean | null;
	/** When the profile was created (ISO 8601, UTC). */
	created_at?: string | null;
	/** When the profile last changed (ISO 8601, UTC). */
	updated_at?: string | null;
	/** Workspace (client) it belongs to; null: the account's default workspace. Shown in the All clients view (`workspace=all`). */
	workspace_id?: string | null;
};

export type FiltratPollOptionPublic = {
	/** The answer. */
	text?: string | null;
	/** Votes for it so far. Null when unknown. */
	votes?: number | null;
};

/** An article the post shares. */
export type FiltratPostArticlePublic = {
	/** The article's title. */
	title?: string | null;
	/** Link to the article. */
	url?: string | null;
	/** The start of the article, when LinkedIn shows one. */
	excerpt?: string | null;
	/** Who wrote it, when known. */
	author?: string | null;
};

/** Something attached to the post. */
export type FiltratPostAttachmentPublic = {
	/** `image`, `video`, `document`, `post` (a shared post), `link` or `poll`. */
	type?: string | null;
	/** Where it is. Image and video links expire after a few weeks. */
	url?: string | null;
	/** Its title or file name, when it has one. */
	title?: string | null;
};

export type FiltratPostEngagementPersonPublic = {
	/** First name. */
	first_name?: string | null;
	/** Last name. */
	last_name?: string | null;
	/** Full display name. */
	name?: string | null;
	/** LinkedIn headline. */
	headline?: string | null;
	/** Job title parsed from the headline; empty when it can't be told. */
	title?: string | null;
	/** Company name parsed from the headline; empty when it can't be told. */
	company_name?: string | null;
	/** LinkedIn's id for the person. Works as `identifier` in `POST /linkedin/profile`. */
	provider_id?: string | null;
	/** Profile photo URL. */
	avatar_url?: string | null;
	/** LinkedIn profile URL (for some people who only reacted, a link by LinkedIn id rather than name). */
	linkedin_url?: string | null;
	/** How the person engaged: `reaction`, `comment` or `reply`, or a combination such as `reaction+comment`. */
	source?: string | null;
	/** Their reaction, e.g. `LIKE`, `PRAISE`, `EMPATHY`; null when they only commented. */
	reaction_type?: string | null;
	/** Their comments on the post, each with `text` and `is_reply`; empty when they only reacted. */
	comments?: Array<Record<string, FiltratJsonValue>> | null;
};

export type FiltratPostEngagementResponsePublic = {
	/** The people who reacted to or commented on the post (companies left out), each listed once. */
	people?: Array<FiltratPostEngagementPersonPublic> | null;
	/** Reactions read on the post. */
	total_reactions?: number | null;
	/** Comments and replies read on the post. */
	total_comments?: number | null;
	/** LinkedIn's id for the post. */
	post_id?: string | null;
	/** The connected account used. */
	linkedin_account_id?: string | null;
};

/** A keyword post monitor's filters, applied like the post search's. */
export type FiltratPostFiltersPublic = {
	/** Posts with these words aren't searched for: each keyword is searched as `keyword NOT word NOT "two words"`. Up to 20. */
	exclude_words?: Array<string> | null;
	/** Keep only posts whose author's headline names one of these titles (whole words, any case; CEO also matches Chief Executive Officer, Founder matches Co-founder, VP matches Vice President). Company pages have no title and are left out. Up to 20. */
	author_include?: Array<string> | null;
	/** Leave out posts whose author's headline names one of these titles. Up to 20. */
	author_exclude?: Array<string> | null;
	/** Leave out posts by company pages (only people's posts). Default false. */
	exclude_companies?: boolean | null;
	/** Only posts with at least this many likes (or the comments below); 0: any. Checked again as posts grow. */
	min_likes?: number | null;
	/** Only posts with at least this many comments (or the likes above); 0: any. */
	min_comments?: number | null;
};

/** The LinkedIn group the post was shared in. */
export type FiltratPostGroupPublic = {
	/** The group's name. */
	name?: string | null;
	/** LinkedIn's ID for the group. */
	id?: string | null;
};

/** A job the post advertises. */
export type FiltratPostJobPublic = {
	/** The job's title. */
	title?: string | null;
	/** Where the job is. */
	location?: string | null;
	/** The hiring company. */
	company?: string | null;
};

/** Something attached to a post: an image, video, document, article or job. */
export type FiltratPostLinkPublic = {
	/** `img`, `video`, `file` (a document), `article` or `job`. */
	type?: string | null;
	/** Where it is. Image and video links expire after a few weeks. */
	url?: string | null;
	/** Its title or file name, when it has one. */
	title?: string | null;
	/** For a job, the hiring company. */
	company?: string | null;
	/** For a job, where it is. */
	location?: string | null;
};

/** A person or company page mentioned in the post. */
export type FiltratPostMentionPublic = {
	/** The name as it reads in the post. */
	name?: string | null;
	/** Their LinkedIn profile or company page. */
	url?: string | null;
};

export type FiltratPostPollPublic = {
	/** The poll's question. */
	question?: string | null;
	/** The answers to choose from. */
	options?: Array<FiltratPollOptionPublic> | null;
};

/** A comment to leave under the post, and the DM to send once the author reacts. */
export type FiltratPostReplyPublic = {
	/** Suggested comment to leave under the post. */
	comment?: string | null;
	/** Suggested direct message to send once the author responds. Empty when there is none. */
	dm?: string | null;
};

export type FiltratProofAnchorPublic = {
	/** A named client. */
	client?: string | null;
	/** The result you got for them. */
	outcome?: string | null;
	/** The client's industry. */
	industry?: string | null;
};

export type FiltratProviderInfoPublic = {
	/** Provider ID to send as `provider`. */
	id?: string | null;
	/** Provider name for display. */
	label?: string | null;
	/** Models you can choose for this provider. */
	models?: Array<string> | null;
	/** Model used when you don't choose one. */
	default_model?: string | null;
};

export type FiltratProvidersResponsePublic = {
	/** The AI providers you can connect your own key for. */
	providers?: Array<FiltratProviderInfoPublic> | null;
};

export type FiltratReFindPreviewResponsePublic = {
	/** The job the rows come from. */
	source_job_id?: string | null;
	/** That job's name. */
	source_file_name?: string | null;
	/** Rows in that job. */
	total_in_job?: number | null;
	/** Rows a re-find would search again. */
	contacts_to_refind?: number | null;
	/** Those rows counted by their current status, e.g. `{"not_found": 120, "skipped": 4}`. */
	breakdown?: Record<string, number> | null;
	/** The most the re-find can cost: 20 credits per row if every email were found. Not-found rows are free. */
	credit_cost?: number | null;
	/** Your current credit balance. */
	user_balance?: number | null;
	/** `true` when your balance covers `credit_cost`. */
	can_afford?: boolean | null;
};

export type FiltratReFindResponsePublic = {
	/** The new job's ID; poll `GET /bulk-finder/jobs/{job_id}` for progress. */
	job_id?: string | null;
	/** The new job's name: `Re-find:` and the earlier job's name, with the statuses chosen. */
	file_name?: string | null;
	/** Rows in the new job. */
	total?: number | null;
	/** `pending` when the job is created. */
	status?: string | null;
};

export type FiltratReVerifyPreviewResponsePublic = {
	/** Job ID being re-verified */
	source_job_id?: string | null;
	/** Original file name */
	source_file_name?: string | null;
	/** Total rows in the source job */
	total_in_job?: number | null;
	/** Number of emails that will be re-verified */
	emails_to_reverify?: number | null;
	/** Count by current status of emails to be re-verified */
	breakdown?: Record<string, number> | null;
	/** Estimated credit cost for re-verification */
	credit_cost?: number | null;
	/** Your current credit balance */
	user_balance?: number | null;
	/** True if your balance covers the estimated cost */
	can_afford?: boolean | null;
};

export type FiltratReVerifyResponsePublic = {
	/** New job ID for the re-verification run */
	job_id?: string | null;
	/** File name (inherited from the source job) */
	file_name?: string | null;
	/** Total emails queued for re-verification */
	total?: number | null;
	/** Job status: `pending` */
	status?: string | null;
};

export type FiltratResolveCatchallsResponsePublic = {
	/** Number of catch-all emails queued for resolution */
	queued?: number | null;
	/** Number of emails skipped (not catch-all status) */
	skipped?: number | null;
	/** Human-readable summary */
	message?: string | null;
	/** Estimated credit cost for this resolution batch (5 credits per email) */
	credits_estimated?: number | null;
	/** Your total credit balance */
	credits_remaining?: number | null;
};

export type FiltratResumeCatchallsResponsePublic = {
	/** Number of previously-skipped emails queued for processing */
	queued?: number | null;
	/** Human-readable summary */
	message?: string | null;
	/** Estimated total credit cost */
	credits_estimated?: number | null;
	/** Your total credit balance */
	credits_remaining?: number | null;
	/** Emails resuming verification (1 credit each) */
	verify_count?: number | null;
	/** Emails resuming catch-all resolution (5 credits each) */
	resolve_count?: number | null;
	/** Emails served from cache (free) */
	cached_count?: number | null;
};

export type FiltratSaveCompaniesResponsePublic = {
	/** Companies added. */
	saved?: number | null;
	/** Companies skipped: already in the list, repeated in the request, or without `company_id`. */
	skipped_dupes?: number | null;
	/** Companies in the list now. */
	total_companies?: number | null;
	/** The new companies' ids in the list (`id` in `GET /company-lists/{list_id}/companies`). */
	saved_item_ids?: Array<string> | null;
	/** Companies saved without the domain their search found, because your balance didn't cover it (5 credits per company); enrich them later. */
	saved_without_data?: number | null;
};

export type FiltratSaveDMLeadsResponsePublic = {
	/** The lead list the people were saved into. */
	lead_list_id?: string | null;
	/** That lead list's name. */
	lead_list_name?: string | null;
	/** Leads in that lead list now. */
	total_leads?: number | null;
	/** New leads queued for email finding (0 unless `find_emails` is set). */
	email_finding_queued?: number | null;
};

export type FiltratSearchItemPublic = {
	/** First name. */
	first_name?: string | null;
	/** Last name. */
	last_name?: string | null;
	/** Full name. */
	name?: string | null;
	/** LinkedIn headline. */
	headline?: string | null;
	/** Current company name (from the headline when the profile lists no current position). */
	company_name?: string | null;
	/** Current job title (from the headline when the profile lists no current position). */
	title?: string | null;
	/** Where the person is based. */
	location?: string | null;
	/** Public LinkedIn profile URL. */
	linkedin_url?: string | null;
	/** Sales Navigator profile URL (the LinkedIn profile URL for searches without Sales Navigator). */
	sales_nav_url?: string | null;
	/** LinkedIn's id for the person. Works as `identifier` in `POST /linkedin/profile`. */
	provider_id?: string | null;
	/** Profile photo URL. */
	avatar_url?: string | null;
	/** LinkedIn page of the current company; null when LinkedIn doesn't link one. */
	company_url?: string | null;
	/** Industry of the current company. */
	company_industry?: string | null;
	/** Location of the current position. */
	company_location?: string | null;
	/** True when the person started their current job recently. */
	recently_hired?: boolean | null;
	/** Connections you share with the person. */
	shared_connections_count?: number | null;
	/** Connection degree from your account: `1st`, `2nd`, `3rd+` or `Out` (outside your network). */
	network_distance?: string | null;
	/** True for a LinkedIn Premium member. */
	premium?: boolean | null;
	/** Time at the current company, e.g. `2y 3m`. */
	tenure_at_company?: string | null;
	/** Time in the current role, e.g. `1y 6m`. */
	tenure_at_role?: string | null;
	/** When the current position started, e.g. `Mar 2021`. */
	start_date?: string | null;
	/** The profile's About text; null when empty. */
	summary?: string | null;
	/** True when anyone can message the person for free. Filled by `POST /linkedin/profile`, null in search results. */
	is_open_profile?: boolean | null;
	/** True when creator mode is on. Filled by `POST /linkedin/profile`, null in search results. */
	is_creator?: boolean | null;
	/** LinkedIn followers. Filled by `POST /linkedin/profile`, null in search results. */
	follower_count?: number | null;
	/** LinkedIn connections. Filled by `POST /linkedin/profile`, null in search results. */
	connections_count?: number | null;
	/** Websites listed on the profile. Filled by `POST /linkedin/profile`, null in search results. */
	websites?: Array<string> | null;
	/** Positions, newest first, each with `company`, `company_url`, `title`, `location`, `start`, `end` and `is_current`. Search results carry the current position only. */
	work_experience?: Array<Record<string, FiltratJsonValue>> | null;
};

export type FiltratSearchResponsePublic = {
	/** The people found. */
	items?: Array<FiltratSearchItemPublic> | null;
	/** Total results LinkedIn reports for the search. */
	total_count?: number | null;
	/** Result pages (25 people each) read in this call. */
	pages_fetched?: number | null;
	/** Pass as `cursor` to get the next page; null when there are no more results. */
	next_cursor?: string | null;
	/** Which search ran: `sales_navigator`, or `classic` for an account without Sales Navigator. */
	api?: string | null;
	/** The connected account the search ran on. */
	linkedin_account_id?: string | null;
	/** Company page URLs in the `company` filter looked up to their LinkedIn id, and what that cost (null when there were none). */
	company_lookups?: FiltratCompanyLookupsPublic | null;
};

export type FiltratSignalMatchPublic = {
	/** `trigger` (a buying trigger in the ICP), `pain` (a pain in the ICP) or `intent` (other buying intent). */
	kind?: string | null;
	/** Short name of the match, in the ICP's own words, like "Hiring SDRs". */
	label?: string | null;
};

export type FiltratSnLeadItemPublic = {
	/** The lead's ID. */
	id?: string | null;
	/** The person's first name. */
	first_name?: string | null;
	/** The person's last name. */
	last_name?: string | null;
	/** The person's job title. */
	title?: string | null;
	/** The person's current company name. */
	company?: string | null;
	/** The company's email domain (e.g. `acme.com`); null when none was found. */
	company_domain?: string | null;
	/** The company's LinkedIn or Sales Navigator page URL; empty when unknown. */
	company_url?: string | null;
	/** The company's website URL; empty when unknown. */
	company_website?: string | null;
	/** The company's size, e.g. `51-200`; empty when unknown. */
	company_employee_count_range?: string | null;
	/** Where the company is headquartered; empty when unknown. */
	company_headquarters?: string | null;
	/** The company's industry; empty when unknown. */
	company_industry?: string | null;
	/** The person's LinkedIn profile URL; empty when unknown. */
	linkedin_url?: string | null;
	/** The person's Sales Navigator profile URL; empty when unknown. */
	sales_nav_url?: string | null;
	/** Where the person is based; empty when unknown. */
	location?: string | null;
	/** URL of the person's profile photo; empty when there is none. */
	avatar_url?: string | null;
	/** The person's work email; null when none was found yet. */
	found_email?: string | null;
	/** The lead's email status: `pending` (not searched yet), `queued` / `processing` (being searched), `found`, `not_found`, `skipped_no_domain` (no company domain to search), or `skipped` / `skipped_credit` (not searched, e.g. out of credits). */
	email_status?: string | null;
	/** Confidence in `found_email`, 0 to 100; 0 when no email was found. */
	email_confidence?: number | null;
	/** The naming pattern of the found address (e.g. `first.last`); null when nothing was found or the pattern isn't known. */
	email_pattern_used?: string | null;
	/** The company domain's mail provider (e.g. `Google Workspace`, `Microsoft 365`); empty when unknown. */
	mx_provider?: string | null;
	/** Whether the email's domain is catch-all (accepts mail for any address). */
	is_catchall?: boolean | null;
	/** True when the email was found on a catch-all domain without resolving it: the most likely address, not verified. */
	catchall_unverified?: boolean | null;
	/** How likely mail to the address is delivered: `high`, `moderate`, `low` or `very_low`; empty when not checked. */
	deliverability_index?: string | null;
	/** Why the found email may bounce, e.g. an address at a former employer; null when no risk was seen. */
	email_risk?: string | null;
	/** The email an imported file or API call gave for this person (kept even when it was replaced). */
	given_email?: string | null;
	/** What checking `given_email` said: `pending`, `verified`, `catchall`, `unknown`, `risky` (all kept), `invalid` or `changed_jobs` (a new email was found), `personal` (a work email was found). */
	given_email_status?: string | null;
	/** The exclusion list this lead's company or email is on; such leads are kept but skipped by email finding, scoring and exports. Null when not excluded. */
	excluded_list_id?: string | null;
	/** The person's latest post flagged by one of your monitors (`monitor_name`, `post_url`, `text`, `reason`, `detected_at`); null when none. */
	signal?: Record<string, FiltratJsonValue> | null;
	/** Every way the lead reached this list, newest first (see the endpoint description). */
	origins?: Array<Record<string, FiltratJsonValue>> | null;
	/** Whether the person started their current role recently. */
	recently_hired?: boolean | null;
	/** How many connections the person shares with you. */
	shared_connections_count?: number | null;
	/** The year the company was founded; empty when unknown. */
	company_founded?: string | null;
	/** The company's specialties as listed on LinkedIn; empty when unknown. */
	company_specialties?: string | null;
	/** A short description of the company; empty when unknown. */
	company_description?: string | null;
	/** Where the lead came from, e.g. `sales_navigator` (a search), `post_engagement`, `event_engagement`, `post_watcher`, `event_watcher` or `monitor_capture`, or the label set when it was added. */
	source?: string | null;
	/** Whether the person has an Open Profile (can be messaged without connecting); null when unknown. */
	is_open_profile?: boolean | null;
	/** Connection degree from the account that found them, e.g. `1st`, `2nd` or `3rd+`; null when unknown. */
	network_distance?: string | null;
	/** The person's LinkedIn headline; empty when unknown. */
	headline?: string | null;
	/** Whether the person has LinkedIn Premium; null when unknown. */
	is_premium?: boolean | null;
	/** The person's LinkedIn follower count; null when unknown. */
	follower_count?: number | null;
	/** The person's LinkedIn connection count; null when unknown. */
	connections_count?: number | null;
	/** The person's positions, newest first, each with `company`, `company_url`, `title`, `location`, `description`, `start`, `end` and `is_current`; null when unknown. */
	work_experience?: Array<Record<string, FiltratJsonValue>> | null;
	/** ICP scores by ICP ID. Each has `verdict` (`fit`, `partial`, `no_fit` or `disqualified`), `score` (0 to 100), `reason` and the criteria met or failed. Empty when not scored. */
	icp_scores?: Record<string, FiltratJsonValue> | null;
	/** The AI-written opener (the first of `outreach_options`); null when none was written. */
	outreach_first_line?: string | null;
	/** The insight the first opener is built on; null when none was written. */
	outreach_angle?: string | null;
	/** How the first opener connects to the person's likely pain; null when none was written. */
	outreach_pain_signal?: string | null;
	/** How the person was read when the opener was written: `buyer`, `partner`, `influencer` or `skip`; null when none was written. */
	outreach_classification?: string | null;
	/** Why the person got that `outreach_classification`; null when none was written. */
	outreach_classification_reason?: string | null;
	/** The AI-written openers (up to 3), each with `full_message`, `first_line`, `pitch`, `cta`, `insight` and the reasoning behind it; null when none were written. */
	outreach_options?: Array<Record<string, FiltratJsonValue>> | null;
	/** When the openers were written (ISO 8601, UTC); null when none were. */
	outreach_generated_at?: string | null;
	/** The persona the openers were written for; null when none were written. */
	outreach_persona_id?: string | null;
	/** The name of that persona; null when none were written. */
	outreach_persona_name?: string | null;
	/** `generating` while openers are being written; null otherwise. */
	outreach_status?: string | null;
	/** When the lead was added to the list (ISO 8601, UTC). */
	created_at?: string | null;
};

export type FiltratSnLeadsResponsePublic = {
	/** This page of leads. */
	leads?: Array<FiltratSnLeadItemPublic> | null;
	/** Leads matching the filter, across all pages. */
	total?: number | null;
	/** The `offset` used. */
	offset?: number | null;
	/** The `limit` used. */
	limit?: number | null;
};

export type FiltratSnListSummaryPublic = {
	/** The lead list's ID. */
	id?: string | null;
	/** The list's name. */
	name?: string | null;
	/** Leads in the list. */
	total_leads?: number | null;
	/** Leads with a company domain, so their email can be searched for. */
	leads_with_domain?: number | null;
	/** Leads without a company domain. */
	leads_without_domain?: number | null;
	/** Email finding for the list: `idle` (never run), `running` or `completed`. */
	email_find_status?: string | null;
	/** Leads with an email found. */
	emails_found?: number | null;
	/** Leads searched with no email found. */
	emails_not_found?: number | null;
	/** Leads searched so far: `emails_found` plus `emails_not_found`. */
	emails_processed?: number | null;
	/** The list's latest email finding job (`GET /bulk-finder/jobs/{job_id}`); null when emails were never searched for. */
	bulk_finder_job_id?: string | null;
	/** Credits charged for email finding on this list, all runs included. */
	credits_charged?: number | null;
	/** The company list the leads were found at, for a list created from `Find decision-makers`; null otherwise. */
	source_company_list_id?: string | null;
	/** When the list was created (ISO 8601, UTC). */
	created_at?: string | null;
	/** When the list last changed (ISO 8601, UTC). */
	updated_at?: string | null;
	/** Leads per email status; only on `GET /leads/lists/{list_id}`, null in the list of lists. */
	status_counts?: FiltratStatusCountsPublic | null;
	/** The connected LinkedIn account of the capture that created the list; null for lists created otherwise. */
	linkedin_account_id?: string | null;
	/** The latest capture that saved into this list (`GET /capture-jobs/{job_id}`); null when none. */
	capture_job_id?: string | null;
	/** Workspace (client) it belongs to; null: the account's default workspace. Shown in the All clients view (`workspace=all`). */
	workspace_id?: string | null;
	/** ICPs every new lead on the list is scored with automatically ([{icp_id, scope}]); null when off. Set with PUT /lists/{list_id}/auto-score. */
	auto_score?: Array<FiltratJsonValue> | null;
};

export type FiltratSnListsResponsePublic = {
	/** Your lead lists, most recently updated first. */
	lists?: Array<FiltratSnListSummaryPublic> | null;
	/** How many lead lists you have. */
	total?: number | null;
};

export type FiltratStatusCountsPublic = {
	/** Leads with an email found. */
	found?: number | null;
	/** Leads searched with no email found. */
	not_found?: number | null;
	/** Leads not searched (e.g. out of credits); `Find emails` picks them up again. */
	skipped?: number | null;
	/** Leads with no company domain, so no email can be searched for. */
	skipped_no_domain?: number | null;
	/** Leads whose email was found on a catch-all domain. */
	catchall?: number | null;
	/** Leads not searched yet or being searched now. */
	pending?: number | null;
	/** Leads that `POST /leads/lists/{list_id}/find-emails` would search: not searched yet and with a company domain. */
	find_eligible?: number | null;
	/** Leads whose email was found on a catch-all domain without resolving it: the most likely address, not verified. */
	catchall_unverified?: number | null;
};

export type FiltratUsageByTypePublic = {
	/** Search requests (people, companies, posts, jobs, events, groups). */
	search?: number | null;
	/** Profile and company page reads. */
	profile?: number | null;
	/** Post reads. */
	post?: number | null;
	/** Reaction list reads. */
	reaction?: number | null;
	/** Comment list reads. */
	comment?: number | null;
	/** Requests made by your event watchers. */
	event_watcher?: number | null;
	/** Requests made by your post watchers. */
	post_watcher?: number | null;
	/** Requests made by your group watchers. */
	group_watcher?: number | null;
};

export type FiltratUsageHistoryResponsePublic = {
	/** Usage events for the current billing month (most recent first) */
	items?: Array<FiltratUsageItemPublic> | null;
	/** Total usage events this month */
	total?: number | null;
	/** Sum of credits consumed this month */
	total_credits?: number | null;
	/** Human-readable month label, e.g., `June 2026` */
	month_label?: string | null;
	/** Current page (1-based) */
	page?: number | null;
	/** Items per page */
	per_page?: number | null;
	/** Total pages */
	total_pages?: number | null;
};

export type FiltratUsageItemPublic = {
	/** Unique usage event ID */
	id?: string | null;
	/** Operation type: `single_verify`, `single_catchall`, `bulk_verify`, `bulk_catchall`, `pattern_lookup`, `finder_search`, `bulk_finder`, `bulk_finder_resume`, `linkedin_lookup`, `ai_enrichment`, `profile_resolution` (post engagers' profiles), `company_enrichment`, `company_match`, `icp_score`,… */
	event_type?: string | null;
	/** What the line is, in words (e.g. `ICP scoring`, `Profile lookups`) */
	label?: string | null;
	/** Email address (single operations) or file name (bulk operations) */
	description?: string | null;
	/** Verification result for single operations: `verified`, `catchall`, `invalid`, `unknown` */
	status?: string | null;
	/** Total emails in the job (bulk_verify only) */
	total?: number | null;
	/** Deliverable count (bulk operations only) */
	verified?: number | null;
	/** Catch-all count (bulk operations only) */
	catchall?: number | null;
	/** Invalid count (bulk operations only) */
	invalid?: number | null;
	/** Unknown count (bulk operations only) */
	unknown?: number | null;
	/** Number of emails processed (bulk_catchall only) */
	email_count?: number | null;
	/** Associated bulk job ID (for linking to job results) */
	job_id?: string | null;
	/** Associated leads list ID (for bulk finder from prospecting) */
	sn_list_id?: string | null;
	/** Credits consumed by this operation */
	credits?: number | null;
	/** ISO 8601 timestamp */
	created_at?: string | null;
	/** Email finder: the run only resolved catch-alls found earlier (catchall = confirmed, unknown = still unverified) */
	catchall_only?: boolean | null;
	/** The reference the call was made with (`X-Client-Reference` header), e.g. a partner's team id */
	client_reference?: string | null;
};

export type FiltratUsagePeriodPublic = {
	/** Requests to LinkedIn the account made in the period. */
	count?: number | null;
	/** Recommended most requests for the period. */
	limit?: number | null;
};

export type FiltratUsageResponsePublic = {
	/** The connected account reported (`GET /linkedin/accounts`). */
	account_id?: string | null;
	/** The account's LinkedIn name. */
	account_name?: string | null;
	/** Requests since midnight (UTC). */
	today?: FiltratUsagePeriodPublic | null;
	/** Requests since Monday (UTC). */
	this_week?: FiltratUsagePeriodPublic | null;
	/** Requests since the 1st of the month (UTC). */
	this_month?: FiltratUsagePeriodPublic | null;
	/** Today's requests by kind. */
	by_type_today?: FiltratUsageByTypePublic | null;
};

export type FiltratUsageSummaryResponsePublic = {
	/** AI requests made for you in the period. */
	total_calls?: number | null;
	/** Tokens those requests used. */
	total_tokens?: number | null;
	/** Estimated AI provider cost of those requests, in US dollars. */
	total_estimated_cost_usd?: number | null;
	/** The same totals per feature. */
	by_feature?: Array<FiltratFeatureUsagePublic> | null;
	/** Days the summary covers, counting back from now. */
	period_days?: number | null;
};

export type FiltratVerifyEmailResponsePublic = {
	/** Normalized email address (lowercased, trimmed) */
	email?: string | null;
	/** Verification result: `verified` (deliverable), `invalid` (mailbox not found), `catchall` (domain accepts all), `risky` (inconclusive), `unknown` (could not verify) */
	status?: string | null;
	/** A fixed score for each `status` (`verified` 98, `catchall` 62, `risky` and `unknown` 25, `invalid` 0), kept for compatibility. Decide on `status`: this adds nothing to it. */
	confidence?: number | null;
	/** True if the email address has valid syntax (RFC 5321) */
	syntax_valid?: boolean | null;
	/** True if the domain is a known disposable/temporary email provider */
	disposable?: boolean | null;
	/** True if the address is a role/functional alias (info@, admin@, support@, etc.) */
	role_account?: boolean | null;
	/** Full domain intelligence report */
	domain_intelligence?: FiltratDomainIntelligencePublic | null;
	/** Human-readable explanation when deliverability is impaired (e.g., mail server unreachable, timeout) */
	diagnosis?: string | null;
	/** True when a catch-all result was resolved to verified/invalid via advanced resolution. Null when not applicable. */
	catchall_resolved?: boolean | null;
	/** ISO 8601 timestamp of your last verification of this email (null on first check) */
	last_checked_at?: string | null;
	/** True when the result was served from cache. Cached results are free. */
	is_cached?: boolean | null;
	/** ISO 8601 timestamp of when the cached result was originally verified */
	cached_checked_at?: string | null;
	/** Credits consumed by this operation (0 for cached/free results) */
	credits_used?: number | null;
	/** What this answer costs when it isn't a free re-check: equal to `credits_used` on a new check; on a free re-check (`is_cached` true, `credits_used` 0) the price the same answer has when checked anew. A platform reselling our answers can charge its users this. */
	credits_list?: number | null;
	/** Your total credit balance after this operation */
	credits_remaining?: number | null;
};

export type FiltratWatcherItemPublic = {
	/** Post watcher ID. */
	id?: string | null;
	/** Lead list new engagers are added to. */
	list_id?: string | null;
	/** Name of the lead list. */
	list_name?: string | null;
	/** Capture job collecting the people who already engaged (`GET /capture-jobs/{job_id}`). Only in the create response, with `include_existing`. */
	capture_job_id?: string | null;
	/** The LinkedIn post being watched. */
	post_url?: string | null;
	/** Your name for this watcher. Empty when you didn't set one. */
	label?: string | null;
	/** `active`, `paused`, `cancelled` or `expired`. */
	status?: string | null;
	/** People this watcher has added to the list. */
	total_appended?: number | null;
	/** Hours between automatic checks. Null means the default schedule (frequent at first, then daily). */
	interval_hours?: number | null;
	/** When the watcher last checked, ISO 8601 UTC. Null until the first check. */
	last_polled_at?: string | null;
	/** When the watcher stops, 7 days after it was created, ISO 8601 UTC. Its status then becomes `expired`. */
	expires_at?: string | null;
	/** When the watcher was created, ISO 8601 UTC. */
	created_at?: string | null;
	/** Most credits the watcher may spend in a calendar month. It pauses when it gets there. */
	monthly_credit_cap?: number | null;
	/** Credits this watcher has spent in the current calendar month (UTC). */
	credits_this_month?: number | null;
	/** Why the watcher paused itself: `insufficient_credits` (continues once you add credits), `monthly_cap` (continues next month, or when you raise `monthly_credit_cap`), or `pricing_change` (paused when per-person pricing started; resume it to continue). Null otherwise. */
	pause_reason?: string | null;
	/** Whether people who comment are added. */
	capture_commenters?: boolean | null;
	/** Whether people who like (react) are added. */
	capture_likers?: boolean | null;
	/** Only people whose headline matches the ICP `icp_id` are added. */
	icp_only?: boolean | null;
	/** ICP (`GET /icp`) that `icp_only` judges headlines against. Null when not set. */
	icp_id?: string | null;
	/** The monitor post (`GET /monitors/{monitor_id}/posts`) the watcher was started from. Null otherwise. */
	monitor_post_id?: string | null;
	/** Workspace (client) it belongs to; null: the account's default workspace. Shown in the All clients view (`workspace=all`). */
	workspace_id?: string | null;
};

export type FiltratWatcherListResponsePublic = {
	/** Your post watchers, newest first. */
	watchers?: Array<FiltratWatcherItemPublic> | null;
	/** Number of watchers returned. */
	total?: number | null;
};

export type FiltratWebhookOutPublic = {
	/** Webhook ID. */
	id?: string | null;
	/** The `https://` URL events are posted to. */
	url?: string | null;
	/** Your note about what it's for. */
	description?: string | null;
	/** The events it subscribed to, e.g. `signal.created`. */
	events?: Array<string> | null;
	/** `active`, or `disabled`: turned off by you or after failing for 3 days (`disabled_reason`). */
	status?: string | null;
	/** Why it's turned off. Null while active. */
	disabled_reason?: string | null;
	/** The last 4 characters of the signing secret, to tell secrets apart. */
	secret_hint?: string | null;
	/** After a rotation: until when the old secret also signs, ISO 8601 UTC. Null otherwise. */
	previous_secret_expires_at?: string | null;
	/** When an event last got a 2xx answer, ISO 8601 UTC. */
	last_success_at?: string | null;
	/** When a delivery last failed, ISO 8601 UTC. */
	last_failure_at?: string | null;
	/** The first failure since the last success, ISO 8601 UTC. Null while it works. */
	failing_since?: string | null;
	/** When it was added, ISO 8601 UTC. */
	created_at?: string | null;
	/** The workspace (client) whose events it gets; null: the account's default workspace. */
	workspace_id?: string | null;
};

export type FiltratWebhooksOutPublic = {
	/** The workspace's webhooks. */
	webhooks?: Array<FiltratWebhookOutPublic> | null;
	/** Events you can subscribe to, with what each means. */
	events?: Record<string, string> | null;
};

export type FiltratWorkspaceOutPublic = {
	/** Workspace ID: pass it as the `X-Workspace-Id` header or `workspace` parameter. */
	id?: string | null;
	/** The client's name. Also accepted as the `workspace` parameter (any letter case). */
	name?: string | null;
	/** The client's website, e.g. `acme.com`. Empty when created without one. */
	site?: string | null;
	/** The workspace's color in the app, a hex code. */
	color?: string | null;
	/** The default workspace: the one requests without a workspace work in. */
	is_default?: boolean | null;
	/** Archived: its monitors and watchers are paused; its lists and signals are kept. */
	archived?: boolean | null;
	/** The workspace's company profile (`GET /persona`), which its ICPs belong to. */
	persona_id?: string | null;
	/** Lead and company lists in the workspace. */
	lists?: number | null;
	/** Monitors and watchers in the workspace. */
	monitors?: number | null;
	/** Credits spent in the workspace this calendar month (UTC). */
	credits_month?: number | null;
};

export type FiltratWorkspacesOutPublic = {
	/** ID of the workspace this request works in. Null with `workspace=all`. */
	current?: string | null;
	/** True when the request reads across every workspace (`workspace=all`). */
	all_clients?: boolean | null;
	/** Your active workspaces, the default first, then by name. */
	workspaces?: Array<FiltratWorkspaceOutPublic> | null;
	/** Your archived workspaces. */
	archived?: Array<FiltratWorkspaceOutPublic> | null;
	/** How many active workspaces your plan includes. Null: unlimited. */
	limit?: number | null;
	/** How many active workspaces you have. */
	used?: number | null;
};

export type FiltratOperationInputs = {
	'activityWatchers.cancel': {
		/** Activity watcher ID, from `GET /monitors/activity-watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'activityWatchers.create': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** LinkedIn profile URL of the person to follow. Sales Navigator lead URLs work too. */
		profile_url: string;
		/** Lead list to add post authors to. Required when `capture_leads` is on. */
		list_id?: string | null;
		/** A name for the watcher. */
		label?: string;
		/** Add the authors of the posts the person engages with to `list_id`. Off only records the posts. */
		capture_leads?: boolean;
		/** Follow posts the person comments on. */
		track_comments?: boolean;
		/** Follow posts the person reacts to. At least one of `track_comments` and `track_reactions` must be on. */
		track_reactions?: boolean;
		/** Run the first check right away when the watcher is created. */
		include_existing?: boolean;
		/** Find work emails for the authors added (20 credits per email found). */
		find_emails?: boolean;
		/** Hours between automatic checks, 0.5 to 100. Null uses the default schedule: frequent checks in the first days, then daily. */
		interval_hours?: number | null;
	};
	'activityWatchers.delete': {
		/** Activity watcher ID, from `GET /monitors/activity-watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'activityWatchers.list': {
		/** Only watchers that add to this lead list. */
		list_id?: string | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'activityWatchers.listPosts': {
		/** Activity watcher ID, from `GET /monitors/activity-watchers`. */
		watcher_id: string;
		/** How many posts to skip. */
		offset?: number;
		/** How many posts to return, 1 to 100. */
		limit?: number;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'activityWatchers.pause': {
		/** Activity watcher ID, from `GET /monitors/activity-watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'activityWatchers.refresh': {
		/** Activity watcher ID, from `GET /monitors/activity-watchers`. Must be `active`; checks are at least 10 minutes apart. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'activityWatchers.resume': {
		/** Activity watcher ID, from `GET /monitors/activity-watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'aiSettings.deleteConfig': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'aiSettings.getConfig': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'aiSettings.getStatus': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'aiSettings.getUsage': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'aiSettings.listProviders': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'apiKeys.delete': {
		/** ID of the API key to revoke. */
		key_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'apiKeys.list': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'billing.getStatus': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'billing.listLedger': {
		/** Entries to skip. */
		offset?: number;
		/** Entries per page, 1 to 200 (default 50). */
		limit?: number;
		/** Page number, starting at 1; overrides `offset`. */
		page?: number | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'captureJobs.cancel': {
		/** The capture's ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'captureJobs.create': {
		/** A unique string per capture, instead of `idempotency_key` in the body: repeating a request with the same key returns the existing capture. */
		idempotencyKey?: string | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Sales Navigator people search URL; for `post` / `event`, the post or event URL. */
		search_url?: string | null;
		/** Structured search filters, instead of `search_url`. */
		search_filters?: Record<string, FiltratJsonValue> | null;
		/** Run the search at this company list's companies. */
		at_company_list_id?: string | null;
		/** At most this many people per company. */
		per_company_max?: number | null;
		/** How many new people to save. */
		requested_count: number;
		/** Lead list to save into. */
		list_id?: string | null;
		/** Name of a new lead list to create, instead of `list_id`. */
		list_name?: string | null;
		/** Find each person's work email as they are saved (20 credits per email found). */
		find_emails?: boolean;
		/** On catch-all domains, resolve the address (+5 credits per email it finds) instead of returning the most likely address unverified. */
		resolve_catchall?: boolean;
		/** Connected account to search with (`GET /linkedin/accounts`). */
		linkedin_account_id?: string | null;
		/** A unique string per capture: repeating a request with the same key returns the existing capture instead of starting another. */
		idempotency_key?: string | null;
		/** Also save the people's companies to this company list. */
		company_list_id?: string | null;
		/** `search` (default), `post` (its engagers) or `event` (its attendees). */
		source_type?: 'search' | 'post' | 'event' | null;
		/** `post` only: whose people to capture, `commenters` and/or `likers`. Defaults to both. */
		engagers?: Array<'commenters' | 'likers'> | null;
		/** Skip people already in your lists. */
		skip_existing?: boolean;
	};
	'captureJobs.get': {
		/** The capture's ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'captureJobs.list': {
		/** `active` (pending, running or paused), `finished`, or one status such as `completed`; empty for all. */
		status?: string | null;
		/** How many captures to return, 1 to 100 (default 20). */
		limit?: number;
		/** How many captures to skip (default 0). */
		offset?: number;
		/** Only lead or only company captures */
		entity_type?: string | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'captureJobs.pause': {
		/** The capture's ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'captureJobs.resume': {
		/** The capture's ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'captureJobs.retry': {
		/** The ID of the failed, cancelled or `completed_with_issues` capture to run again. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'companies.findProfile': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** The company's name, e.g. Acme Robotics */
		name?: string | null;
		/** Its website or domain, e.g. acmerobotics.com: the strongest evidence */
		domain?: string | null;
		/** Its country, as an ISO code (DE) or a name: rules out namesakes elsewhere */
		country?: string | null;
		/** Its town or city */
		city?: string | null;
		/** A LinkedIn company page you already have, to look up and check */
		linkedin_url?: string | null;
		/** Search again instead of using the answer kept from the same request in the last 30 days (a company charged then still isn't charged twice) */
		fresh?: boolean;
	};
	'companies.resolve': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** The companies to look up (1 to 100). */
		companies: Array<FiltratCompanyInputInput>;
	};
	'companyLists.addCompanies': {
		/** Company list id (`id` from `GET /company-lists`). */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** The companies to add, 1 to 2,500. */
		companies: Array<FiltratCompanyItemInputInput>;
	};
	'companyLists.companyLookupEstimate': {
		/** Company list id (`id` from `GET /company-lists`). */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Only these companies of the list. Default: every company not on an exclusion list. */
		company_item_ids?: Array<string> | null;
	};
	'companyLists.create': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** List name, 1 to 500 characters. */
		name: string;
	};
	'companyLists.delete': {
		/** Company list id (`id` from `GET /company-lists`). */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'companyLists.deleteCompanies': {
		/** Company list id (`id` from `GET /company-lists`). */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Companies to remove (`id` in `GET /company-lists/{list_id}/companies`), 1 to 500. */
		item_ids: Array<string>;
	};
	'companyLists.enrich': {
		/** Company list id (`id` from `GET /company-lists`). */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'companyLists.findDecisionMakers': {
		/** Company list id (`id` from `GET /company-lists`). */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Job titles, comma-separated, e.g. `CEO, Head of Sales`; prefix a title with `-` to exclude it. */
		title?: string | null;
		/** Seniority levels: `owner`, `cxo`, `vp`, `director`, `manager`, `entry_level_manager`, `strategic`, `senior`, `entry`, `training`. Unknown values are ignored. */
		seniority?: Array<string> | null;
		/** Job functions: ids (from `GET /linkedin/search/parameters`, `type` `DEPARTMENT`). */
		function?: Array<string> | null;
		/** Where the people are based: location ids (from `GET /linkedin/search/parameters`, `type` `REGION`). */
		location?: Array<string> | null;
		/** Connected LinkedIn account with Sales Navigator to search with (`GET /linkedin/accounts`). Default: the connected account with the most of today's allowance left. */
		account_id?: string | null;
		/** Only these companies of the list (`id` in `GET /company-lists/{list_id}/companies`). Default: every company with a LinkedIn id that isn't on an exclusion list. */
		company_item_ids?: Array<string> | null;
		/** Lead list to save the people into. Default: a new list named `DM: <company list name>`. */
		lead_list_id?: string | null;
		/** Find each new person's work email as they are saved (20 credits per email found). */
		find_emails?: boolean;
	};
	'companyLists.get': {
		/** Company list id (`id` from `GET /company-lists`). */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'companyLists.list': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'companyLists.listCompanies': {
		/** Company list id (`id` from `GET /company-lists`). */
		list_id: string;
		/** Companies to skip, for paging. Default 0. */
		offset?: number;
		/** Companies per page, 1 to 500. Default 100. */
		limit?: number;
		/** Sort by `_company` (name), `domain`, `linkedin`, `industry`, `location`, `website`, `headcount`, `founded` or `followers`. Default: newest first. */
		sort_by?: string | null;
		/** `asc` or `desc` (default) for `sort_by`. */
		sort_dir?: string | null;
		/** JSON filter state (list_filters.CompanyFiltersIn) */
		filters?: string | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'companyLists.saveDmLeads': {
		/** Company list id (`id` from `GET /company-lists`). */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** The people to save. */
		leads: Array<FiltratSaveDMLeadItemInput>;
		/** Lead list to save into. Default: a new list named `DM: <company list name>`. */
		lead_list_id?: string | null;
		/** Find each new person's work email as they are saved (20 credits per email found). */
		find_emails?: boolean;
	};
	'companyLists.startEnrich': {
		/** Company list id (`id` from `GET /company-lists`). */
		list_id: string;
		/** The company's id in the list (`id` from `GET /company-lists/{list_id}/companies`). */
		item_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'companyLists.update': {
		/** Company list id (`id` from `GET /company-lists`). */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** New list name, 1 to 500 characters. */
		name: string;
	};
	'credits.getBalance': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'credits.getRateCard': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'customColumns.create': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Column name, up to 100 characters. */
		name: string;
		/** The question to answer for each row, 5 to 2,000 characters. */
		question: string;
		/** `boolean`, `integer`, `text` or `enum`. */
		answer_type: 'boolean' | 'integer' | 'text' | 'enum';
		/** The answers to choose from; required when `answer_type` is `enum`. */
		allowed_values?: Array<string> | null;
		/** `company` (default: the question is about the company) or `lead` (about the person). */
		scope?: 'company' | 'lead';
	};
	'customColumns.delete': {
		/** AI column ID. */
		column_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'customColumns.get': {
		/** AI column ID. */
		column_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'customColumns.list': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'customColumns.replace': {
		/** AI column ID. */
		column_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** New column name. */
		name?: string | null;
		/** New question, 5 to 2,000 characters. */
		question?: string | null;
		/** `boolean`, `integer`, `text` or `enum`. */
		answer_type?: 'boolean' | 'integer' | 'text' | 'enum' | null;
		/** New answers to choose from, for `enum` columns. */
		allowed_values?: Array<string> | null;
	};
	'domains.exportCsv': {
		/** Filter domains by substring match (e.g., `stripe` matches `stripe.com`) */
		q?: string;
		/** Filter by catch-all status: `yes`, `no`, or empty for all */
		catch_all?: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'domains.inspect': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Domain to inspect (e.g., `hubspot.com`). URLs and `www.` prefixes are auto-stripped. */
		domain: string;
	};
	'domains.inspectBatch': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** List of domains to inspect (1–500). Duplicates are deduplicated automatically. */
		domains: Array<string>;
	};
	'domains.listHistory': {
		/** Domains to skip before the first one returned. */
		offset?: number;
		/** Domains per page (1 to 200, default 50). */
		limit?: number;
		/** Page number, from 1. When set, it replaces `offset`. */
		page?: number | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'domains.lookup': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Domain to look up patterns for (e.g., `stripe.com`). URLs and `www.` prefixes are auto-stripped. */
		domain: string;
	};
	'emails.find': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** A caller-provided key unique to the action. Reuse it to retry the same request. */
		idempotencyKey?: string;
		/** Full name (auto-parsed into first/last). Use instead of — or alongside — first_name/last_name. */
		full_name?: string | null;
		/** The person's first name. Pass it with `last_name`, or use `full_name` instead. */
		first_name?: string | null;
		/** The person's last name. Pass it with `first_name`, or use `full_name` instead. */
		last_name?: string | null;
		/** The company's domain or website URL (e.g. `stripe.com` or `https://stripe.com/about`). */
		domain: string;
		/** Company name for domain correction fallback */
		company_name?: string | null;
		/** Company HQ country for disambiguation (e.g. 'united states') */
		company_country?: string | null;
		/** LinkedIn profile URL — enables enrichment fallback when primary search fails */
		linkedin_url?: string | null;
		/** Force fresh search, bypassing cached results */
		skip_cache?: boolean;
		/** On a catch-all domain, resolve the address to a confirmed one (+5 credits when used, 25 in all). Off: the most likely address is returned unverified (20 credits). */
		resolve_catchall?: boolean;
	};
	'emails.findByProfile': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** LinkedIn profile URL */
		linkedin_url: string;
		/** Force fresh search, bypassing cached results */
		skip_cache?: boolean;
		/** On a catch-all domain, resolve the address to a confirmed one (+5 credits when used, 25 in all). Off: the most likely address is returned unverified (20 credits). */
		resolve_catchall?: boolean;
	};
	'emails.verify': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** A caller-provided key unique to the action. Reuse it to retry the same request. */
		idempotencyKey?: string;
		/** Email address to verify */
		email: string;
		/** When true and the result is catch-all, resolve it to a definite verified or invalid status (+5 credits, only when it gets a clear answer). Re-checking an address you checked in the last 180 days is free with it too; only a catch-all never resolved before is charged. */
		resolve_catchall?: boolean;
		/** When true, bypass the result cache and perform a fresh SMTP probe. The result is billable even if the email was previously cached (no free re-check). */
		skip_cache?: boolean;
	};
	'enrichmentJobs.cancel': {
		/** Enrichment run ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'enrichmentJobs.create': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Lead list or company list to enrich. */
		list_id: string;
		/** `lead` (default) or `company`. */
		list_type?: 'lead' | 'company';
		/** The columns to fill (1 to 50). Cells that already have a value are skipped. */
		columns: Array<FiltratEnrichmentColumnInput>;
		/** Only these rows (leads or companies) of the list (default: every row). */
		lead_ids?: Array<string> | null;
	};
	'enrichmentJobs.estimate': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Lead list or company list to enrich. */
		list_id: string;
		/** `lead` (default) or `company`. */
		list_type?: 'lead' | 'company';
		/** The columns to fill (1 to 50). Cells that already have a value are skipped. */
		columns: Array<FiltratEnrichmentColumnInput>;
		/** Only these rows (leads or companies) of the list (default: every row). */
		lead_ids?: Array<string> | null;
	};
	'enrichmentJobs.get': {
		/** Enrichment run ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'eventWatchers.cancel': {
		/** Event watcher ID, from `GET /monitors/event-watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'eventWatchers.create': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** LinkedIn event URL (`linkedin.com/events/<id>`). Short links work too. */
		event_url: string;
		/** Lead list to add the event's attendees and engagers to. */
		list_id: string;
		/** A name for the watcher. */
		label?: string;
		/** Collect the people already attending or engaging right away, as a capture job (`capture_job_id`). */
		include_existing?: boolean;
		/** Find work emails for the people added (20 credits per email found). */
		find_emails?: boolean;
		/** Hours between automatic checks, 0.5 to 100. Null uses the default schedule: frequent checks in the first days, then daily. */
		interval_hours?: number | null;
		/** Most credits the watcher may spend in a calendar month. Attendees are free; people who like, comment on or repost the event's post cost 10 credits each. Defaults to 4000. */
		monthly_credit_cap?: number;
	};
	'eventWatchers.delete': {
		/** Event watcher ID, from `GET /monitors/event-watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'eventWatchers.list': {
		/** Only watchers that add to this lead list. */
		list_id?: string | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'eventWatchers.pause': {
		/** Event watcher ID, from `GET /monitors/event-watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'eventWatchers.refresh': {
		/** Event watcher ID, from `GET /monitors/event-watchers`. Must be `active`; checks are at least 10 minutes apart. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'eventWatchers.resume': {
		/** Event watcher ID, from `GET /monitors/event-watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		data?: FiltratResumeWatcherRequestInput | null;
	};
	'exclusions.check': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** A domain, email, company name or LinkedIn URL to look up in your active lists. */
		value: string;
	};
	'exclusions.delete': {
		/** Exclusion list ID. */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'exclusions.list': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'exclusions.listEntries': {
		/** Exclusion list ID. */
		list_id: string;
		/** `domain` (default), `email`, `name` (company names) or `linkedin`. */
		kind?: string;
		/** Find this exact value instead of listing all. */
		q?: string;
		/** Values to skip (pages are 100 values). */
		offset?: number;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'exclusions.update': {
		/** Exclusion list ID. */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** New name for the list. */
		name?: string | null;
		/** `true` to apply the list, `false` to switch it off without deleting it. */
		active?: boolean | null;
	};
	'exclusions.upload': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** CSV, TXT or XLSX file (up to 200 MB) of domains, emails, company names or LinkedIn URLs. */
		file: FileInput;
		/** Name for the list (default: the file name). */
		name?: string;
		/** The workspace (client) it applies to; empty: every workspace */
		workspace_id?: string | null;
	};
	'finderJobs.delete': {
		/** The finder job's ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'finderJobs.exportCsv': {
		/** The finder job's ID. */
		job_id: string;
		/** Only rows with this status (`found`, `not_found` or `skipped`); every row when omitted. */
		status?: string | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'finderJobs.get': {
		/** The finder job's ID. */
		job_id: string;
		/** `rows`: once `state` is `done`, the response also has every row (jobs up to 10,000 rows) */
		include?: string | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'finderJobs.list': {
		/** Jobs per page (1 to 100, default 20). */
		limit?: number;
		/** Jobs to skip before the first one returned. */
		offset?: number;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'finderJobs.listRows': {
		/** The finder job's ID. */
		job_id: string;
		/** Rows to skip before the first one returned. */
		offset?: number;
		/** Rows per page (1 to 500, default 200). */
		limit?: number;
		/** Page number, from 1. When set, it replaces `offset`. */
		page?: number | null;
		/** Only rows with this status: `found`, `not_found`, `skipped` or `queued`. */
		status?: string | null;
		/** Only rows whose first name, last name, domain or found email contains this text (case-insensitive). */
		q?: string | null;
		/** JSON filter state (FinderFiltersIn) */
		filters?: string | null;
		/** index (default), first_name, last_name, domain, found_email, status, current_title, current_company, deliverability_index, mx_provider, updated_at */
		sort_by?: string | null;
		/** asc (default) or desc */
		sort_dir?: string | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'finderJobs.previewRefind': {
		/** The earlier finder job to search again. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Re-find rows with these statuses: found, not_found, skipped. Omit to re-find all. */
		status_filter?: Array<string> | null;
		/** Specific row IDs to re-find. Takes priority over status_filter. */
		row_ids?: Array<string> | null;
	};
	'finderJobs.reFind': {
		/** The earlier finder job to search again. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Re-find rows with these statuses: found, not_found, skipped. */
		status_filter?: Array<string> | null;
		/** Specific row IDs to re-find. Takes priority over status_filter. */
		row_ids?: Array<string> | null;
	};
	'finderJobs.resume': {
		/** The finder job's ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'finderJobs.retryRow': {
		/** The finder job's ID. */
		job_id: string;
		/** The row's `id`, from `GET /bulk-finder/jobs/{job_id}/rows`. */
		row_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'finderJobs.startFromFile': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** The CSV or XLSX file, with a header row. */
		file: FileInput;
		/** Header of the first-name column. Detected from the headers when omitted; not needed with `full_name_column`. */
		first_name_column?: string | null;
		/** Header of the last-name column. Detected from the headers when omitted; not needed with `full_name_column`. */
		last_name_column?: string | null;
		/** Header of a full-name column, split into first and last name. Use instead of `first_name_column` and `last_name_column`. */
		full_name_column?: string | null;
		/** Header of the company domain or website column. Detected from the headers when omitted. Each row needs a domain or a LinkedIn URL. */
		domain_column?: string | null;
		/** Header of the company name column (optional). It helps correct a domain that doesn't receive mail. */
		company_name_column?: string | null;
		/** Header of the company country column (optional), e.g. `united states`. It helps pick the right company domain. */
		country_column?: string | null;
		/** Header of the LinkedIn profile URL column (optional). Rows with a URL can be looked up on LinkedIn (see `linkedin_lookup`); invalid URLs are ignored. */
		linkedin_url_column?: string | null;
		/** Who is looked up on LinkedIn, among rows with a LinkedIn URL: `missing` (default: people not found on the file's domain), `all`, or `off`. 10 credits per profile returned; the person's current jobs are then searched for an email. */
		linkedin_lookup?: string;
		/** On catch-all domains, resolve the address to a confirmed one (25 credits per email found instead of 20). Off: the most likely address is returned unverified. Default `true`. */
		resolve_catchall?: boolean;
	};
	'finderJobs.startFromList': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Array of contacts to find emails for (1–100,000). Duplicates are deduplicated automatically. */
		contacts: Array<FiltratBulkFinderContactItemInput>;
		/** Optional label for this job (shown in the dashboard and history). Defaults to `Find: N people · 17 Oct` (the count and the date). */
		file_name?: string | null;
		/** On catch-all domains, resolve the address to a confirmed one (+5 credits per email it finds, 25 in all). Off: the most likely address is returned unverified (20 credits). */
		resolve_catchall?: boolean;
		/** Who is looked up on LinkedIn, among contacts with a `linkedin_url`: `missing` (default, as for a file upload: people not found on their domain), `all`, or `off` (no lookup, no lookup credits). 10 credits per profile returned; the person's current jobs are then searched for an email. */
		linkedin_lookup?: 'missing' | 'all' | 'off';
	};
	'finderJobs.stop': {
		/** The finder job's ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'groupWatchers.cancel': {
		/** Group watcher ID, from `GET /monitors/group-watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'groupWatchers.create': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** LinkedIn group URL (`linkedin.com/groups/<id>`). We ask to join the group if you aren't a member; a private group's watcher starts once you're approved. */
		group_url: string;
		/** `members` (add new members to the list, the default) or `posts` (collect new posts, read with `GET /monitors/group-watchers/{watcher_id}/posts`). */
		watch_type?: string;
		/** Lead list to add members to. */
		list_id: string;
		/** A name for the watcher. */
		label?: string;
		/** Find work emails for the members added (20 credits per email found). */
		find_emails?: boolean;
		/** Also collect existing members (newest first) or the group's existing posts, not only new ones. Defaults to true. */
		include_existing?: boolean;
		/** Hours between automatic checks, 0.5 to 100. Null uses the default schedule: frequent checks in the first days, then daily. */
		interval_hours?: number | null;
	};
	'groupWatchers.delete': {
		/** Group watcher ID, from `GET /monitors/group-watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'groupWatchers.list': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'groupWatchers.listPosts': {
		/** Group watcher ID, from `GET /monitors/group-watchers`. */
		watcher_id: string;
		/** How many posts to skip. */
		offset?: number;
		/** How many posts to return, 1 to 100. */
		limit?: number;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'groupWatchers.pause': {
		/** Group watcher ID, from `GET /monitors/group-watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'groupWatchers.refresh': {
		/** Group watcher ID, from `GET /monitors/group-watchers`. For a `pending_join` watcher, checks whether your join request was approved. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'groupWatchers.resume': {
		/** Group watcher ID, from `GET /monitors/group-watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'icps.cancelScoreJobs': {
		/** Company profile ID. */
		persona_id: string;
		/** ICP ID. */
		icp_id: string;
		/** Scoring run ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'icps.clearScores': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** ICP whose scores to remove. */
		icp_id: string;
		/** Lead list or company list to remove them from. */
		list_id: string;
	};
	'icps.create': {
		/** Company profile ID (`GET /persona`). */
		persona_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** The ICP's name (default `New ICP`). */
		name?: string | null;
		/** Where the ICP comes from, shown with it (default `Created by you`). */
		source?: string | null;
		/** What a good-fit company looks like, in your words. When `criteria` is left out, criteria are drafted from the fit texts. */
		company_fit_text?: string | null;
		/** Who you want to reach at those companies (roles, seniority, location). */
		person_fit_text?: string | null;
		/** What rules a prospect out. */
		disqualify_text?: string | null;
		/** Events that make this audience buy now; used to spot buying signals in posts. */
		triggers?: string | null;
		/** Problems this audience has that you solve; used to spot buying signals in posts. */
		pains?: string | null;
		/** Why this audience buys from you. */
		value_prop?: string | null;
		/** The criteria prospects are scored on (up to 40). Replaces the current criteria; leave it out to keep them, or to draft them from the fit texts. */
		criteria?: Array<FiltratCriterionInInput> | null;
	};
	'icps.delete': {
		/** Company profile ID. */
		persona_id: string;
		/** ICP ID. */
		icp_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'icps.estimateScore': {
		/** Company profile ID. */
		persona_id: string;
		/** ICP ID. */
		icp_id: string;
		/** Lead list or company list to score. */
		list_id: string;
		/** `lead` or `company` (default: read from `list_id`). */
		list_type?: string | null;
		/** `both` (company and person fit, default), `company` or `person`. Company lists are always scored on `company`. */
		scope?: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'icps.getTest': {
		/** Company profile ID. */
		persona_id: string;
		/** ICP ID. */
		icp_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'icps.list': {
		/** Company profile ID (`GET /persona`). */
		persona_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'icps.listAll': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'icps.listScoreJobs': {
		/** Company profile ID. */
		persona_id: string;
		/** ICP ID. */
		icp_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'icps.replace': {
		/** Company profile ID. */
		persona_id: string;
		/** ICP ID. */
		icp_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** The ICP's name (default `New ICP`). */
		name?: string | null;
		/** Where the ICP comes from, shown with it (default `Created by you`). */
		source?: string | null;
		/** What a good-fit company looks like, in your words. When `criteria` is left out, criteria are drafted from the fit texts. */
		company_fit_text?: string | null;
		/** Who you want to reach at those companies (roles, seniority, location). */
		person_fit_text?: string | null;
		/** What rules a prospect out. */
		disqualify_text?: string | null;
		/** Events that make this audience buy now; used to spot buying signals in posts. */
		triggers?: string | null;
		/** Problems this audience has that you solve; used to spot buying signals in posts. */
		pains?: string | null;
		/** Why this audience buys from you. */
		value_prop?: string | null;
		/** The criteria prospects are scored on (up to 40). Replaces the current criteria; leave it out to keep them, or to draft them from the fit texts. */
		criteria?: Array<FiltratCriterionInInput> | null;
	};
	'icps.resumeScoreJobs': {
		/** Company profile ID. */
		persona_id: string;
		/** ICP ID. */
		icp_id: string;
		/** ID of a scoring run paused for lack of credits. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'icps.score': {
		/** Company profile ID. */
		persona_id: string;
		/** ICP ID. */
		icp_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** `lead` or `company`. */
		list_type?: string | null;
		/** The list to score. */
		list_id: string;
		/** `both` (company and person fit, default for lead lists) or `company`. */
		scope?: string;
	};
	'icps.scoreRow': {
		/** Company profile ID. */
		persona_id: string;
		/** ICP ID. */
		icp_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** `lead` or `company`. */
		list_type: string;
		/** ID of the lead or company row to score. */
		row_id: string;
	};
	'icps.test': {
		/** Company profile ID. */
		persona_id: string;
		/** ICP ID. */
		icp_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Test on a few people from this lead list. */
		list_id?: string | null;
		/** Test on these LinkedIn profiles (up to 20 URLs; the first 6 are used). */
		profile_urls?: Array<string> | null;
		/** Test on a few companies from this company list. */
		company_list_id?: string | null;
		/** Test on these company websites or LinkedIn company pages (up to 20; the first 6 are used). */
		company_urls?: Array<string> | null;
	};
	'leadImports.cancel': {
		/** The lead list's ID. */
		list_id: string;
		/** The import's ID (from `GET /leads/lists/{list_id}/import`). */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'leadImports.estimateFile': {
		/** The lead list's ID. */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** A CSV or XLSX file with a header row, up to 50,000 rows. */
		file: FileInput;
		/** JSON naming the file's columns: `linkedin_url` (required: the people's LinkedIn profile URLs), and optionally `email`, `name`, `first_name`, `last_name`. */
		mapping: string;
	};
	'leadImports.getProgress': {
		/** The lead list's ID. */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'leadImports.pause': {
		/** The lead list's ID. */
		list_id: string;
		/** The import's ID (from `GET /leads/lists/{list_id}/import`). */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'leadImports.previewFile': {
		/** The lead list's ID. */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** A CSV or XLSX file with a header row, up to 50,000 rows. */
		file: FileInput;
	};
	'leadImports.resume': {
		/** The lead list's ID. */
		list_id: string;
		/** The import's ID (from `GET /leads/lists/{list_id}/import`). */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'leadImports.startFromFile': {
		/** The lead list's ID. */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** A CSV or XLSX file with a header row, up to 50,000 rows. */
		file: FileInput;
		/** JSON naming the file's columns: `linkedin_url` (required: the people's LinkedIn profile URLs), and optionally `email`, `name`, `first_name`, `last_name`. */
		mapping: string;
		/** JSON with `verify_emails` (check the emails given: valid ones kept, the rest found again), `find_emails` (find work emails for everyone still without one) and `resolve_catchall`; all true by default. */
		options?: string | null;
	};
	'leadImports.startFromRows': {
		/** The lead list's ID. */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** The people to add (1 to 50,000), each with a `linkedin_url`. */
		people: Array<FiltratPersonInInput>;
		/** What to do with the emails: `verify_emails`, `find_emails`, `resolve_catchall` (all true by default). */
		options?: FiltratOptionsInput;
	};
	'leadLists.addLeads': {
		/** The lead list's ID. */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** The leads to add (1 to 5,000). Each needs a name; leads already in the list are skipped. */
		leads: Array<FiltratSnLeadInputInput>;
	};
	'leadLists.create': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** The list's name (1 to 500 characters). */
		name: string;
	};
	'leadLists.delete': {
		/** The lead list's ID. */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'leadLists.deleteLeads': {
		/** The lead list's ID. */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** IDs of the leads to remove (1 to 500). IDs not in the list are ignored. */
		lead_ids: Array<string>;
	};
	'leadLists.exportCsv': {
		/** The lead list's ID. */
		list_id: string;
		/** Only leads with this `email_status`, e.g. `found`; empty for every lead. */
		status?: string | null;
		/** Only these leads: comma-separated lead IDs. */
		lead_ids?: string | null;
		/** JSON filter state, same as the leads endpoint */
		filters?: string | null;
		/** `standard` (default): readable column names and values, as the app exports them ("First Name", "Email Status": Found / Not found, "Catch-All": Yes). `legacy`: the earlier columns with stored values, for integrations built on them: `first_name`, `last_name`, `title`, `company`, `company_domain`,… */
		format?: 'standard' | 'legacy';
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'leadLists.findEmails': {
		/** The lead list's ID. */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		data?: FiltratFindEmailsRequestInput | null;
	};
	'leadLists.get': {
		/** The lead list's ID. */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'leadLists.getFindEmails': {
		/** The lead list's ID. */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'leadLists.list': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'leadLists.listLeads': {
		/** The lead list's ID. */
		list_id: string;
		/** How many leads to skip (default 0). */
		offset?: number;
		/** How many leads to return, 1 to 500 (default 100). */
		limit?: number;
		/** Only leads with this `email_status`, e.g. `found` or `not_found`; `all` or empty for every lead. */
		filter_status?: string | null;
		/** Sort by: `_name`, `_email`, `title`, `headline`, `location`, `company`, `domain`, `industry`, `headquarters`, `employees`, `sharedConnections`, `followers`, `connections`, `openProfile`, `premium`, `recentlyHired`, `networkDistance`, `status`, `mx`, `deliverability`, `catchall`, `source` or… */
		sort_by?: string | null;
		/** `asc` or `desc` (default `desc`). */
		sort_dir?: string | null;
		/** JSON filter state (list_filters.LeadFiltersIn) */
		filters?: string | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'leadLists.update': {
		/** The lead list's ID. */
		list_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** The list's new name (1 to 500 characters). */
		name: string;
	};
	'leads.listAlsoIn': {
		/** The lead's ID. */
		lead_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'leads.update': {
		/** The lead's ID. */
		lead_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** The lead's email address. It's saved with status `found` and no verification claims; to check it, use `POST /verify/email`. */
		found_email?: string | null;
	};
	'linkedin.getCompany': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Connected LinkedIn account to use (`GET /linkedin/accounts`). Default: the connected account with the most of today's allowance left (your default account on a tie). */
		account_id?: string | null;
		/** The company: a LinkedIn or Sales Navigator company URL, its page slug (e.g. `acme`) or its numeric LinkedIn id. */
		identifier: string;
	};
	'linkedin.getProfile': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Connected LinkedIn account to use (`GET /linkedin/accounts`). Default: the connected account with the most of today's allowance left (your default account on a tie). */
		account_id?: string | null;
		/** The person: a LinkedIn profile URL, a Sales Navigator lead URL, the profile's public id (e.g. `jane-doe`) or LinkedIn's id for them (`provider_id`). */
		identifier: string;
	};
	'linkedin.getUsage': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'linkedin.listAccounts': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'linkedin.listEventAttendees': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Connected LinkedIn account ID. Uses the default account when omitted. */
		account_id?: string | null;
		/** Full LinkedIn event URL, e.g. https://www.linkedin.com/events/1234567890/ */
		event_url: string;
		/** Opaque pagination cursor returned in the previous response. Pass it to fetch the next page of attendees. Omit on the first request. */
		cursor?: string | null;
	};
	'linkedin.listPostEngagers': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Connected LinkedIn account to use (`GET /linkedin/accounts`). Default: the connected account with the most of today's allowance left (your default account on a tie). */
		account_id?: string | null;
		/** Link to the LinkedIn post (short `lnkd.in` links work too). */
		post_url: string;
	};
	'linkedinSearch.companies': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Connected LinkedIn account to use (`GET /linkedin/accounts`). Default: the connected account with the most of today's allowance left (your default account on a tie). */
		account_id?: string | null;
		/** A Sales Navigator or LinkedIn company search URL. When set, the filters below are ignored. */
		url?: string | null;
		/** Free text matched against companies. */
		keywords?: string | null;
		/** Company size ranges, e.g. `[{"min": 11, "max": 50}]`. Filters other than `keywords` need an account with Sales Navigator. */
		headcount?: Array<FiltratHeadcountRangeInput> | null;
		/** Industry: ids (from `GET /linkedin/search/parameters`, `type` `SALES_INDUSTRY`) to include or exclude. */
		industry?: FiltratIncludeExcludeInput | null;
		/** Headquarters location: ids (from `GET /linkedin/search/parameters`, `type` `REGION`) to include or exclude. */
		location?: FiltratIncludeExcludeInput | null;
		/** Only companies with open jobs on LinkedIn. `false` or null: no filter. */
		has_job_offers?: boolean | null;
		/** Headcount growth: `negative`, `0-3`, `3-10`, `10-20` or `20+` (percent). */
		headcount_growth?: string | null;
		/** Annual revenue in USD: `0-1M`, `1M-10M`, `10M-50M`, `50M-100M`, `100M-500M`, `500M-1B`, `1B-10B` or `10B+`. Only the first value is used. */
		annual_revenue?: Array<string> | null;
		/** Fortune ranking: `Fortune50`, `Fortune51-100`, `Fortune101-250` or `Fortune251-500`. */
		fortune?: string | null;
		/** Technologies the company uses, to include or exclude. */
		technologies?: FiltratIncludeExcludeInput | null;
		/** LinkedIn followers, one of `1-50`, `51-100`, `101-500`, `501-1000`, `1001-5000`, `5001-10000`, `10001+`. LinkedIn filters by coarser bands, so `101-500` and `501-1000` both match 101–1,000 followers, and `5001-10000` and `10001+` both match over 5,000. */
		followers_count?: string | null;
		/** Headcount of a department: an object from a department (e.g. `engineering`, `sales`) to a list of `{min, max}` ranges. Only the first department and range are used. */
		department_headcount?: Record<string, FiltratJsonValue> | null;
		/** Only companies with recent senior leadership changes or funding events. `false` or null: no filter. */
		recent_activities?: boolean | null;
		/** How many result pages (25 companies each) to read in one call, 1 to 25. Default 1. */
		pages?: number;
		/** `next_cursor` from the previous response, to get the next page. Omit for the first page. */
		cursor?: string | null;
		/** Find each company's website domain and fill `domain` and `website` (default `true`). Set `false` for faster results. */
		resolve_domains?: boolean;
	};
	'linkedinSearch.events': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Connected LinkedIn account to use (`GET /linkedin/accounts`). Default: the connected account with the most of today's allowance left (your default account on a tie). */
		account_id?: string | null;
		/** Keywords to search; each is searched on its own and the results are merged without duplicates. */
		keywords: Array<string>;
		/** How many result pages (up to about 50 events each) to read per keyword, 1 to 10. Default 1. */
		pages?: number;
	};
	'linkedinSearch.groups': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Connected LinkedIn account to use (`GET /linkedin/accounts`). Default: the connected account with the most of today's allowance left (your default account on a tie). */
		account_id?: string | null;
		/** Keywords to search; each is searched on its own and the results are merged without duplicates. */
		keywords: Array<string>;
		/** How many result pages (about 10 groups each) to read per keyword, 1 to 5. Default 1. */
		pages?: number;
	};
	'linkedinSearch.jobs': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Connected LinkedIn account to use (`GET /linkedin/accounts`). Default: the connected account with the most of today's allowance left (your default account on a tie). */
		account_id?: string | null;
		/** Free text matched against job posts. Give `keywords`, `company` or `region`. */
		keywords?: string | null;
		/** Job location: one location id (from `GET /linkedin/search/parameters`, `type` `LOCATION`). */
		region?: string | null;
		/** Hiring companies: LinkedIn company ids (from `GET /linkedin/search/parameters`, `type` `COMPANY`). */
		company?: Array<string> | null;
		/** Only jobs posted in the last this many days, e.g. `1`, `7` or `30`. Null: any time. */
		date_posted?: number | null;
		/** `date` (newest first) or `relevance`. */
		sort_by?: string | null;
		/** Workplace: `on_site`, `remote`, `hybrid`. */
		presence?: Array<string> | null;
		/** Job types: `full_time`, `part_time`, `contract`, `temporary`, `internship`. */
		job_type?: Array<string> | null;
		/** Experience levels: `intern`, `entry`, `associate`, `mid_senior`, `director`, `executive`. */
		seniority?: Array<string> | null;
		/** Industries: ids (from `GET /linkedin/search/parameters`, `type` `INDUSTRY`). */
		industry?: Array<string> | null;
		/** Only jobs with LinkedIn Easy Apply. Null: no filter. */
		easy_apply?: boolean | null;
		/** How many result pages (10 jobs each) to read, 1 to 10. Default 1. */
		pages?: number;
	};
	'linkedinSearch.listFilterValues': {
		/** What to look up: `REGION` or `LOCATION` (places), `SALES_INDUSTRY` or `INDUSTRY`, `DEPARTMENT` (job functions), `SCHOOL`, `COMPANY`, `JOB_TITLE` or `JOB_FUNCTION`. */
		type: string;
		/** Text to match, e.g. `Germany` or `Software`. Returns up to 10 matches, each with `id` and `name`. */
		query: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'linkedinSearch.people': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Connected LinkedIn account to use (`GET /linkedin/accounts`). Default: the connected account with the most of today's allowance left (your default account on a tie); filters and Sales Navigator URLs need an account with Sales Navigator. */
		account_id?: string | null;
		/** A Sales Navigator or LinkedIn people search URL. When set, the filters below are ignored. */
		url?: string | null;
		/** Free text matched across profiles. */
		keywords?: string | null;
		/** Current company: LinkedIn company ids (from `GET /linkedin/search/parameters`, `type` `COMPANY`), company page URLs or names to include or exclude. A page URL without the numeric id is looked up (20 credits per company found, free again for 30 days; see `company_lookups`). */
		company?: FiltratIncludeExcludeInput | null;
		/** Company size ranges: `Self-employed`, `1-10`, `11-50`, `51-200`, `201-500`, `501-1000`, `1001-5000`, `5001-10000`, `10001+`. Other ranges are widened to these. */
		company_headcount?: Array<string> | null;
		/** Past company names, comma-separated; prefix a name with `-` to exclude it. */
		past_company?: string | null;
		/** Company types: `public`, `private`, `non_profit`, `educational`, `government`, `partnership`, `self_employed`, `self_owned`. Unknown values are ignored. */
		company_type?: Array<string> | null;
		/** Location of the current company's headquarters: location ids (from `GET /linkedin/search/parameters`, `type` `REGION`) to include or exclude. */
		company_headquarters?: FiltratIncludeExcludeInput | null;
		/** Job function: ids (from `GET /linkedin/search/parameters`, `type` `DEPARTMENT`) to include or exclude. */
		function?: FiltratIncludeExcludeInput | null;
		/** Current job titles, comma-separated, e.g. `CTO, VP Engineering`; prefix a title with `-` to exclude it. */
		title?: string | null;
		/** Seniority levels to include or exclude: `owner`, `cxo`, `vp`, `director`, `manager`, `entry_level_manager`, `strategic`, `senior`, `entry`, `training`. Unknown values are ignored. */
		seniority?: FiltratIncludeExcludeInput | null;
		/** Past job titles, comma-separated; prefix a title with `-` to exclude it. */
		past_title?: string | null;
		/** Years at the current company, as ranges like `1-2`, `3-5`, `6-10`, `10+` (comma-separated for several). */
		years_in_current_company?: string | null;
		/** Years in the current role, as ranges like `1-2`, `3-5`, `6-10`, `10+` (comma-separated for several). */
		years_in_current_position?: string | null;
		/** Where the person is based: location ids (from `GET /linkedin/search/parameters`, `type` `REGION`) to include or exclude. */
		location?: FiltratIncludeExcludeInput | null;
		/** Industry: ids (from `GET /linkedin/search/parameters`, `type` `SALES_INDUSTRY`) to include or exclude. */
		industry?: FiltratIncludeExcludeInput | null;
		/** First name. */
		first_name?: string | null;
		/** Last name. */
		last_name?: string | null;
		/** Profile languages, by name or two-letter code, e.g. `english`, `de`. */
		profile_language?: Array<string> | null;
		/** Total years of experience, as ranges like `1-2`, `3-5`, `6-10`, `10+` (comma-separated for several). */
		years_of_experience?: string | null;
		/** Schools attended: ids (from `GET /linkedin/search/parameters`, `type` `SCHOOL`) to include or exclude. */
		school?: FiltratIncludeExcludeInput | null;
		/** Only people who changed jobs recently. `false` or null: no filter. */
		changed_jobs?: boolean | null;
		/** Only people who posted on LinkedIn recently. `false` or null: no filter. */
		posted_on_linkedin?: boolean | null;
		/** Only people who follow your company on LinkedIn. `false` or null: no filter. */
		following_your_company?: boolean | null;
		/** Only people who viewed your profile recently. `false` or null: no filter. */
		viewed_your_profile?: boolean | null;
		/** Only your past colleagues. `false` or null: no filter. */
		past_colleague?: boolean | null;
		/** Only people you share experiences with (groups, schools, companies). `false` or null: no filter. */
		shared_experiences?: boolean | null;
		/** Connection degree from the searching account: `1st`, `2nd` and/or `3rd+` (e.g. `["1st", "2nd"]`). With `keywords` alone it works without Sales Navigator; with other filters it needs a Sales Navigator account. */
		network_distance?: Array<string> | null;
		/** How many result pages (25 people each) to read in one call, 1 to 25. Default 1. */
		pages?: number;
		/** `next_cursor` from the previous response, to get the next page. Omit for the first page. */
		cursor?: string | null;
	};
	'linkedinSearch.posts': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Connected LinkedIn account to use (`GET /linkedin/accounts`). Default: the connected account with the most of today's allowance left (your default account on a tie). */
		account_id?: string | null;
		/** Keywords to search; each is searched on its own and the results are merged without duplicates. With `cursor`, the same keywords as the search that returned it (or none). */
		keywords?: Array<string>;
		/** How many posts to return, 1 to 200. Default 50. With several keywords they share it. A call takes up to about 45 seconds; when it runs out of time it returns what it found, with `next_cursor`. */
		limit?: number | null;
		/** Only posts from the last `past-24h`, `past-week` or `past-month` (the default), or `any`: no date filter, older posts too. Leave it out (or `any`) when giving a period. */
		date_posted?: string | null;
		/** Start of a period, `YYYY-MM-DD`: only posts published on or after it are returned (with `date_to`, or alone). LinkedIn's own date filter goes only to a month, so a period is kept on our side; posts outside it count in `filtered_out`. */
		date_from?: string | null;
		/** End of a period, `YYYY-MM-DD`: only posts published on or before it are returned. */
		date_to?: string | null;
		/** `date_posted` (newest first, the default) or `relevance`. */
		sort_by?: string | null;
		/** Skip this many results of each keyword first, e.g. 100 to start at the third block of 50. */
		start?: number | null;
		/** `next_cursor` from a previous response, for the posts after those. Works on any of your connected accounts. Keeps the filters below: pass the same ones or none. */
		cursor?: string | null;
		/** Posts with these words aren't searched for: each keyword is searched as `keyword NOT word NOT "two words"`. Up to 20. Free: it narrows the search itself. */
		exclude_words?: Array<string> | null;
		/** Keep only posts whose author's headline names one of these titles (whole words, any case; CEO also matches Chief Executive Officer, Founder matches Co-founder, VP matches Vice President). Company pages are left out. Posts read but left out count in `filtered_out`; `limit` counts the posts kept. */
		author_titles?: Array<string> | null;
		/** Leave out posts whose author's headline names one of these titles. */
		exclude_author_titles?: Array<string> | null;
		/** Leave out posts by company pages (only people's posts). */
		exclude_companies?: boolean | null;
	};
	'monitors.captureAuthors': {
		/** Monitor ID, from `GET /monitors`. */
		monitor_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Posts whose authors to save (`id` from `GET /monitors/{monitor_id}/posts`). Empty saves the authors of all the monitor's posts. */
		post_ids?: Array<string>;
		/** Lead list to save into. Required unless you give `new_list_name`. */
		list_id?: string | null;
		/** Create a lead list with this name and save into it. Used instead of `list_id` when given. */
		new_list_name?: string | null;
	};
	'monitors.captureCompanies': {
		/** Monitor ID, from `GET /monitors`. */
		monitor_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Posts whose companies to save (`id` from `GET /monitors/{monitor_id}/posts`). Empty uses all the monitor's posts. Only posts by a company page (or job posts) have a company. */
		post_ids?: Array<string>;
		/** Company list to save into. Required unless you give `new_list_name`. */
		list_id?: string | null;
		/** Create a company list with this name and save into it. Used instead of `list_id` when given. */
		new_list_name?: string | null;
	};
	'monitors.create': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** LinkedIn profile or company page URL. Sales Navigator and short links work too. */
		url: string;
		/** A name for the monitor. */
		name: string;
		/** Hours between automatic checks, 0.5 to 100. Defaults to 6. */
		interval_hours?: number;
		/** Collect the profile's or page's new posts. */
		watch_posts?: boolean;
		/** Also track the person's job changes (profiles only). A change shows up as a post. */
		watch_job_change?: boolean;
		/** Profiles only: also read the comments the person writes under other people's posts and judge them as signals, like their posts. Short reactions (congratulations, thanks) are never signals. */
		watch_comments?: boolean;
		/** A topic alert (`GET /signal-topics`) to judge posts and comments against instead of an ICP: they're flagged when they're about its topic. Setting it clears `signal_icp_id` and `signal_prompt`. */
		signal_topic_id?: string | null;
		/** Email me after a check that found new signals: one email per check, with the first few and a link to review them. Nothing when a check finds none. Defaults to true. */
		email_alerts?: boolean;
		/** LinkedIn account for this monitor's comments and author lookups (`GET /linkedin/accounts`). Null uses your default account. */
		linkedin_account_id?: string | null;
		/** Lead list to save the authors of new posts to on every check; setting it turns author capture on. */
		capture_list_id?: string | null;
		/** `all` (every new post, the default) or `signals` (only posts flagged as signals). Needs `capture_list_id`. */
		capture_authors_from?: string | null;
		/** Only authors whose headline matches the monitor's ICP (`signal_icp_id`). Needs `capture_list_id` and an ICP on the monitor. */
		capture_icp_authors_only?: boolean | null;
		/** ICP (`GET /icp`) to judge posts against from the first check on; signals then name the trigger or pain they match. */
		signal_icp_id?: string | null;
		/** Company profile (`GET /persona`) to judge signals by when there's no ICP. Null uses your default profile. */
		signal_persona_id?: string | null;
	};
	'monitors.createKeyword': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Keywords to search for, each on its own. Required for `keyword_posts` and `keyword_events`; `keyword_jobs` searches the first keyword and needs keywords or `job_filters`. */
		keywords?: Array<string>;
		/** What to look for: `keyword_posts`, `keyword_events` or `keyword_jobs`. */
		search_type: string;
		/** A name for the monitor. */
		name: string;
		/** Hours between automatic checks, 0.5 to 100. Defaults to 6. */
		interval_hours?: number;
		/** Filters for a `keyword_jobs` monitor. Ignored otherwise. */
		job_filters?: FiltratJobFiltersInput | null;
		/** LinkedIn account for this monitor's comments and author lookups (`GET /linkedin/accounts`). Null uses your default account. */
		linkedin_account_id?: string | null;
		/** `keyword_posts` only: how far back each check searches, `past-24h`, `past-week`, `past-month` or `any` (no date filter). Defaults to `past-week`. */
		date_range?: string | null;
		/** `keyword_posts` only: exclude words and author titles, applied on every check as the post search applies them (`POST /linkedin/search/content`). */
		post_filters?: FiltratPostFiltersInput | null;
		/** Lead list to save the authors of new posts to on every check; setting it turns author capture on. */
		capture_list_id?: string | null;
		/** Save the authors of new posts to `capture_list_id`. Defaults to on when `capture_list_id` is given; `false` with `capture_engagers` saves only commenters and likers. */
		capture_authors?: boolean | null;
		/** `all` (every new post, the default) or `signals` (only posts flagged as signals). Needs `capture_list_id`. Applies to `capture_engagers` too. */
		capture_authors_from?: string | null;
		/** Only authors whose headline matches the monitor's ICP (`signal_icp_id`). Needs `capture_list_id` and an ICP on the monitor. Applies to `capture_engagers` too. */
		capture_icp_authors_only?: boolean | null;
		/** `keyword_posts` only: also save who comments on / likes the posts that took off to `capture_list_id` (see `EngagerCapture`). */
		capture_engagers?: FiltratEngagerCaptureInput | null;
		/** ICP (`GET /icp`) to judge posts against from the first check on; signals then name the trigger or pain they match. */
		signal_icp_id?: string | null;
		/** Company profile (`GET /persona`) to judge signals by when there's no ICP. Null uses your default profile. */
		signal_persona_id?: string | null;
		/** A topic alert (`GET /signal-topics`) to judge posts and comments against instead of an ICP: they're flagged when they're about its topic. Setting it clears `signal_icp_id` and `signal_prompt`. */
		signal_topic_id?: string | null;
		/** Email me after a check that found new signals: one email per check, with the first few and a link to review them. Nothing when a check finds none. Defaults to true. */
		email_alerts?: boolean;
	};
	'monitors.createMany': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** LinkedIn profile URLs (`/in/` or Sales Navigator lead links), up to 1,000. */
		urls: Array<string>;
		/** Only count what would happen; nothing is created. */
		dry_run?: boolean;
		/** Hours between automatic checks, 0.5 to 100. Defaults to 6. */
		interval_hours?: number;
		/** Collect each person's new posts. Defaults to true. */
		watch_posts?: boolean;
		/** Also track each person's job changes. */
		watch_job_change?: boolean;
		/** Profiles only: also read the comments the person writes under other people's posts and judge them as signals, like their posts. Short reactions (congratulations, thanks) are never signals. */
		watch_comments?: boolean;
		/** LinkedIn account for these monitors (`GET /linkedin/accounts`). Null uses your default account. */
		linkedin_account_id?: string | null;
		/** ICP (`GET /icp`) to judge their posts against. */
		signal_icp_id?: string | null;
		/** Company profile (`GET /persona`) to judge their posts against when there's no ICP. */
		signal_persona_id?: string | null;
		/** A topic alert (`GET /signal-topics`) to judge posts and comments against instead of an ICP: they're flagged when they're about its topic. Setting it clears `signal_icp_id` and `signal_prompt`. */
		signal_topic_id?: string | null;
		/** Email me after a check that found new signals: one email per check, with the first few and a link to review them. Nothing when a check finds none. Defaults to true. */
		email_alerts?: boolean;
		/** Lead list to save the authors of new posts to. */
		capture_list_id?: string | null;
		/** `all` (every new post, the default) or `signals` (only posts flagged as signals). Needs `capture_list_id`. */
		capture_authors_from?: string | null;
		/** With an ICP: only authors whose headline matches it. */
		capture_icp_authors_only?: boolean | null;
	};
	'monitors.delete': {
		/** Monitor ID, from `GET /monitors`. */
		monitor_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'monitors.get': {
		/** Monitor ID, from `GET /monitors`. */
		monitor_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'monitors.list': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'monitors.listPosts': {
		/** Monitor ID, from `GET /monitors`. */
		monitor_id: string;
		/** How many posts to skip. */
		offset?: number;
		/** How many posts to return, 1 to 100. */
		limit?: number;
		/** Only return posts flagged as signals. */
		signals_only?: boolean;
		/** Also the posts the monitor's author filter hides (`filtered_out` true). */
		include_filtered?: boolean;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'monitors.refresh': {
		/** Monitor ID, from `GET /monitors`. Must be `active`; checks are at least 10 minutes apart. */
		monitor_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'monitors.update': {
		/** Monitor ID, from `GET /monitors`. */
		monitor_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** New name for the monitor. */
		name?: string | null;
		/** `active` or `paused`. */
		status?: string | null;
		/** Hours between automatic checks, 0.5 to 100. */
		interval_hours?: number | null;
		/** Describe what makes a post a signal for you (what you sell, who you sell to). Takes priority over the ICP and company profile. `""` clears it. */
		signal_prompt?: string | null;
		/** Company profile (`GET /persona`) to judge signals by when there's no prompt or ICP. `""` goes back to your default profile. */
		signal_persona_id?: string | null;
		/** ICP (`GET /icp`) to judge posts against; signals then name the trigger or pain they match. `""` clears it. */
		signal_icp_id?: string | null;
		/** Let hiring posts count as signals. */
		signal_job_posts?: boolean | null;
		/** How posts are judged: `buying` (signals for what you sell, from the ICP or company profile) or `topics` (posts and comments matching `signal_prompt`, such as a subject you follow). `topics` needs `signal_prompt`. */
		signal_mode?: string | null;
		/** Profiles only: also read the comments the person writes under other people's posts and judge them as signals, like their posts. Short reactions (congratulations, thanks) are never signals. */
		watch_comments?: boolean | null;
		/** A topic alert (`GET /signal-topics`) to judge posts and comments against instead of an ICP: they're flagged when they're about its topic. Setting it clears `signal_icp_id` and `signal_prompt`. `""` clears it. */
		signal_topic_id?: string | null;
		/** Email me after a check that found new signals: one email per check, with the first few and a link to review them. Nothing when a check finds none. Defaults to true. */
		email_alerts?: boolean | null;
		/** Add the authors of new posts to `capture_list_id` on every check (whose: `capture_authors_from`). */
		capture_authors?: boolean | null;
		/** Lead list that `capture_authors` saves into. */
		capture_list_id?: string | null;
		/** `all` (every new post) or `signals` (only posts flagged as signals). */
		capture_authors_from?: string | null;
		/** With an ICP on the monitor: only authors whose headline matches it (`author_icp` `match`). */
		capture_icp_authors_only?: boolean | null;
		/** LinkedIn account for this monitor's comments and author lookups (`GET /linkedin/accounts`). */
		linkedin_account_id?: string | null;
		/** Keyword monitors: new keywords, replacing the current ones (up to 50). Put a keyword in double quotes to match it as an exact phrase; a quote left open is closed for you. Posts already found stay, and the next check runs soon with the new keywords. */
		keywords?: Array<string> | null;
		/** `keyword_posts` only: how far back each check searches, `past-24h`, `past-week`, `past-month` or `any`. */
		date_range?: string | null;
		/** `keyword_posts` only: new exclude words and author titles, replacing the current ones (empty lists clear them). Posts already found are hidden or shown again by the new author titles; a post shown again that was never judged is judged on the next check. */
		post_filters?: FiltratPostFiltersInput | null;
		/** `keyword_posts` only: also save who comments on / likes the posts that took off to `capture_list_id`, each post read once 24 hours after it was found (see `EngagerCapture`). `commenters` and `likers` both false turns it off. */
		capture_engagers?: FiltratEngagerCaptureInput | null;
	};
	'personas.list': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'postWatchers.cancel': {
		/** Post watcher ID, from `GET /monitors/watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'postWatchers.create': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** LinkedIn post URL. Short links work too. */
		post_url: string;
		/** Lead list to add the post's likers and commenters to. */
		list_id: string;
		/** A name for the watcher. */
		label?: string;
		/** Collect the people who already engaged right away, as a capture job (`capture_job_id`). */
		include_existing?: boolean;
		/** Find work emails for the people added (20 credits per email found). */
		find_emails?: boolean;
		/** Hours between automatic checks, 0.5 to 100. Null uses the default schedule: frequent checks in the first days, then daily. */
		interval_hours?: number | null;
		/** Most credits the watcher may spend in a calendar month on profiles (10 credits each). It pauses at the cap. Defaults to 4000. */
		monthly_credit_cap?: number;
		/** Add the people who comment. Defaults to true. */
		capture_commenters?: boolean;
		/** Add the people who like (react). Defaults to true. At least one of the two. */
		capture_likers?: boolean;
		/** Only people whose headline matches an ICP (`icp_id`, else the ICP of `monitor_post_id`'s monitor), judged before anyone is charged. */
		icp_only?: boolean;
		/** ICP (`GET /icp`) for `icp_only`. */
		icp_id?: string | null;
		/** A monitor post (`id` from `GET /monitors/{monitor_id}/posts`) the watcher is started from: when it is a signal, the people added carry it. */
		monitor_post_id?: string | null;
	};
	'postWatchers.delete': {
		/** Post watcher ID, from `GET /monitors/watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'postWatchers.list': {
		/** Only watchers that add to this lead list. */
		list_id?: string | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'postWatchers.pause': {
		/** Post watcher ID, from `GET /monitors/watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'postWatchers.refresh': {
		/** Post watcher ID, from `GET /monitors/watchers`. Must be `active`; checks are at least 10 minutes apart. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'postWatchers.resume': {
		/** Post watcher ID, from `GET /monitors/watchers`. */
		watcher_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		data?: FiltratResumeWatcherRequestInput | null;
	};
	'profileJobs.changeStatus': {
		/** The Email to LinkedIn job's ID. */
		job_id: string;
		/** `pause`, `resume` or `cancel`. */
		action: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'profileJobs.exportCsv': {
		/** The Email to LinkedIn job's ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'profileJobs.get': {
		/** The Email to LinkedIn job's ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'profileJobs.list': {
		/** How many jobs to return, newest first (1 to 100). */
		limit?: number;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'profileJobs.listRows': {
		/** The Email to LinkedIn job's ID. */
		job_id: string;
		/** How many rows to skip. */
		offset?: number;
		/** How many rows to return (1 to 500). */
		limit?: number;
		/** Only rows with this status: `found` (verified), `unverified`, `not_found`, `invalid` or `queued`. */
		status?: string | null;
		/** Add each person's `work_history` and their `company` (domain, website, size, headquarters, founded, description). */
		details?: boolean;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'profileJobs.preview': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** A CSV or XLSX file with a header row, up to 50,000 rows. */
		file: FileInput;
	};
	'profileJobs.saveToList': {
		/** The Email to LinkedIn job's ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** An existing lead list's ID */
		list_id?: string | null;
		/** Or a name: a new lead list is created */
		list_name?: string | null;
		/** Only verified profiles (false: unverified ones too) */
		only_verified?: boolean;
		/** Check the emails too (1 credit each); a new one is found where it's invalid */
		verify_emails?: boolean;
	};
	'profileJobs.startFromFile': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** A CSV or XLSX file with a header row, up to 50,000 rows. */
		file: FileInput;
		/** The column with the emails; found automatically when left out. */
		email_column?: string | null;
		/** Deep lookup for the emails the usual lookup can't verify (2500 credits per person it finds and verifies). */
		deep?: boolean;
	};
	'profileJobs.startFromList': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** The work emails to look up (1 to 50,000). */
		emails: Array<string>;
		/** A name for the job, shown in the app. */
		name?: string | null;
		/** Deep lookup for the emails the usual lookup can't verify */
		deep?: boolean;
	};
	'profiles.findByEmail': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** A work email, e.g. anna.lee@acme.com */
		email: string;
		/** Deep lookup: when the usual lookup can't verify the person, search a larger database too (a different price, only when it finds them) */
		deep?: boolean;
		/** Also return `work_history` and `company` (domain, website, size, headquarters, founded, description); no extra charge */
		details?: boolean;
		/** Search again instead of using the answer kept from an earlier lookup (the same email within 30 days still isn't charged twice) */
		fresh?: boolean;
	};
	'signalTopics.create': {
		/** Company profile ID (`GET /persona`). */
		persona_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** A name for the topic alert. */
		name?: string | null;
		/** What to be alerted about, in plain words: topics, kinds of posts, opinions. */
		about?: string | null;
		/** What never to alert on. Routine social posts (congratulations, birthdays, weddings) are never alerts. */
		ignore?: string | null;
	};
	'signalTopics.delete': {
		/** Company profile ID (`GET /persona`). */
		persona_id: string;
		/** Topic alert ID (`GET /signal-topics`). */
		topic_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'signalTopics.list': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'signalTopics.update': {
		/** Company profile ID (`GET /persona`). */
		persona_id: string;
		/** Topic alert ID (`GET /signal-topics`). */
		topic_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** A name for the topic alert. */
		name?: string | null;
		/** What to be alerted about, in plain words: topics, kinds of posts, opinions. */
		about?: string | null;
		/** What never to alert on. Routine social posts (congratulations, birthdays, weddings) are never alerts. */
		ignore?: string | null;
	};
	'usage.listHistory': {
		/** Entries to skip. */
		offset?: number;
		/** Entries per page, 1 to 200 (default 50). */
		limit?: number;
		/** Page number, starting at 1; overrides `offset`. */
		page?: number | null;
		/** Comma-separated event types to filter */
		event_type?: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'verificationJobs.delete': {
		/** The verification job's ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'verificationJobs.exportCsv': {
		/** The verification job's ID. */
		job_id: string;
		/** Filter by status (e.g. 'verified') */
		status?: string | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'verificationJobs.get': {
		/** The verification job's ID. */
		job_id: string;
		/** `rows`: once `state` is `done`, the response also has every row (jobs up to 10,000 rows) */
		include?: string | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'verificationJobs.list': {
		/** Jobs per page (1 to 100, default 20). */
		limit?: number;
		/** Jobs to skip before the first one returned. */
		offset?: number;
		/** Page number, from 1. When set, it replaces `offset`. */
		page?: number | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'verificationJobs.listRows': {
		/** The verification job's ID. */
		job_id: string;
		/** Rows to skip before the first one returned. */
		offset?: number;
		/** Rows per page (1 to 500, default 200). */
		limit?: number;
		/** Page number, from 1. When set, it replaces `offset`. */
		page?: number | null;
		/** Filter rows by verification status: `verified`, `catchall`, `invalid`, `unknown`, `skipped`, `queued` */
		status?: string | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'verificationJobs.previewReverification': {
		/** The earlier verification job to re-verify. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Re-verify rows with these statuses. Accepted values: `verified`, `catchall`, `invalid`, `unknown`, `skipped`. Omit to re-verify all rows. */
		status_filter?: Array<string> | null;
		/** Specific row IDs to re-verify. Takes priority over `status_filter` when both are provided. */
		row_ids?: Array<string> | null;
	};
	'verificationJobs.reVerify': {
		/** The earlier verification job to re-verify. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Re-verify rows with these statuses. Accepted values: `verified`, `catchall`, `invalid`, `unknown`, `skipped`. */
		status_filter?: Array<string> | null;
		/** Specific row IDs to re-verify. Takes priority over `status_filter`. */
		row_ids?: Array<string> | null;
	};
	'verificationJobs.resolveCatchalls': {
		/** The verification job's ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Specific row IDs to resolve. Use `row_ids` or `emails`, not both. Omit both to resolve all catch-all rows in the job. */
		row_ids?: Array<string> | null;
		/** Email addresses to resolve. Only emails with catch-all status are queued — others are skipped. Use `emails` or `row_ids`, not both. */
		emails?: Array<string> | null;
	};
	'verificationJobs.resumeResolve': {
		/** The verification job's ID. */
		job_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'verificationJobs.startFromFile': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** CSV or XLSX file with email addresses. Must include a header row. */
		file: FileInput;
		/** Name of the column containing email addresses. Required when auto-detection finds zero or multiple candidates. Must match a column header exactly (case-sensitive). */
		email_column?: string | null;
		/** Resolve catch-all addresses to deliverable or bounce as they are found. Accepted values: `true`, `1`, `yes`. +5 credits per address resolved. */
		auto_resolve_catchall?: string | null;
	};
	'verificationJobs.startFromList': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Array of email addresses to verify (1–100,000). Duplicates are deduplicated automatically. */
		emails: Array<string>;
		/** Resolve catch-all addresses to deliverable or bounce during verification (+5 credits per address resolved). */
		auto_resolve_catchall?: boolean;
		/** Optional label for this job (shown in the dashboard and history). Defaults to `Verify: N emails · 17 Oct` (the count and the date). */
		file_name?: string | null;
	};
	'webhooks.delete': {
		/** Webhook ID (from `GET /webhooks`). */
		webhook_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'webhooks.get': {
		/** Webhook ID (from `GET /webhooks`). */
		webhook_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'webhooks.list': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'webhooks.listDeliveries': {
		/** Webhook ID (from `GET /webhooks`). */
		webhook_id: string;
		/** Only deliveries with this status: `pending`, `delivered`, `failed` or `cancelled`. */
		status?: string | null;
		/** How many to return (1 to 100, default 50). */
		limit?: number;
		/** How many to skip, for paging. */
		offset?: number;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'webhooks.resendDelivery': {
		/** Webhook ID (from `GET /webhooks`). */
		webhook_id: string;
		/** Delivery ID (from the delivery log). */
		delivery_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'webhooks.test': {
		/** Webhook ID (from `GET /webhooks`). */
		webhook_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'webhooks.update': {
		/** Webhook ID (from `GET /webhooks`). */
		webhook_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Your endpoint: a public `https://` URL, port 443 or 1024 and up, without a username or password. */
		url?: string | null;
		/** Events to send, replacing the current ones. */
		events?: Array<string> | null;
		/** A note about what it's for. */
		description?: string | null;
		/** `false` turns it off (deliveries waiting for a retry are cancelled); `true` turns it back on. */
		enabled?: boolean | null;
	};
	'workspaces.archive': {
		/** Workspace ID (from `GET /workspaces`). */
		workspace_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'workspaces.create': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** The client's website, e.g. `acme.com`: its company profile is read from it in the background. Empty for an empty profile to fill in yourself. */
		website?: string;
		/** The client's name. Defaults to one taken from the website. */
		name?: string;
		/** A hex color for the app, e.g. `#0e7490`. Defaults to the next unused one. */
		color?: string | null;
	};
	'workspaces.getSpend': {
		/** The month as `YYYY-MM`. Defaults to this month (UTC). */
		month?: string | null;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'workspaces.list': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'workspaces.move': {
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** What to move: `lead_list`, `company_list`, `monitor`, `post_watcher`, `event_watcher`, `group_watcher`, `activity_watcher` or `exclusion_list`. */
		kind: string;
		/** ID of the list, monitor or watcher. */
		id: string;
		/** Workspace to move it to. Null only for an exclusion list: it then applies in every workspace. */
		to?: string | null;
	};
	'workspaces.restore': {
		/** Workspace ID (from `GET /workspaces`). */
		workspace_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
	};
	'workspaces.scopeLinkedinAccounts': {
		/** Connected LinkedIn account ID (`GET /linkedin/accounts`). */
		account_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** Workspaces that may use the LinkedIn account. Null: every workspace. */
		workspace_ids?: Array<string> | null;
	};
	'workspaces.update': {
		/** Workspace ID (from `GET /workspaces`). */
		workspace_id: string;
		/** Choose a Filtrat workspace by ID or name. The account default is used when omitted. */
		workspaceId?: string;
		/** New name. */
		name?: string | null;
		/** New hex color. */
		color?: string | null;
		/** `true` makes this the default workspace (not an archived one). */
		is_default?: boolean | null;
	};
};

export type FiltratOperationOutputs = {
	'activityWatchers.cancel': FiltratJsonValue;
	'activityWatchers.create': FiltratActivityWatcherItemPublic;
	'activityWatchers.delete': {
		/** Filtrat accepted the call; it answered with no body. */
		success: true;
	};
	'activityWatchers.list': FiltratActivityWatcherListResponsePublic;
	'activityWatchers.listPosts': FiltratActivityWatcherPostsResponsePublic;
	'activityWatchers.pause': FiltratJsonValue;
	'activityWatchers.refresh': FiltratJsonValue;
	'activityWatchers.resume': FiltratJsonValue;
	'aiSettings.deleteConfig': FiltratJsonValue;
	'aiSettings.getConfig': FiltratAiConfigResponsePublic;
	'aiSettings.getStatus': FiltratAiStatusResponsePublic;
	'aiSettings.getUsage': FiltratUsageSummaryResponsePublic;
	'aiSettings.listProviders': FiltratProvidersResponsePublic;
	'apiKeys.delete': {
		/** Filtrat accepted the call; it answered with no body. */
		success: true;
	};
	'apiKeys.list': FiltratApiKeyListResponsePublic;
	'billing.getStatus': FiltratBillingStatusResponsePublic;
	'billing.listLedger': FiltratLedgerResponsePublic;
	'captureJobs.cancel': FiltratCaptureJobResponsePublic;
	'captureJobs.create': FiltratCaptureJobResponsePublic;
	'captureJobs.get': FiltratCaptureJobResponsePublic;
	'captureJobs.list': FiltratCaptureJobListResponsePublic;
	'captureJobs.pause': FiltratCaptureJobResponsePublic;
	'captureJobs.resume': FiltratCaptureJobResponsePublic;
	'captureJobs.retry': FiltratCaptureJobResponsePublic;
	'companies.findProfile': Record<string, FiltratJsonValue>;
	'companies.resolve': FiltratJsonValue;
	'companyLists.addCompanies': FiltratSaveCompaniesResponsePublic;
	'companyLists.companyLookupEstimate': FiltratCompanyLookupEstimatePublic;
	'companyLists.create': FiltratCompanyListSummaryPublic;
	'companyLists.delete': {
		/** Filtrat accepted the call; it answered with no body. */
		success: true;
	};
	'companyLists.deleteCompanies': FiltratDeleteCompaniesResponsePublic;
	'companyLists.enrich': FiltratEnrichCompaniesSummaryPublic;
	'companyLists.findDecisionMakers': FiltratFindDecisionMakersResponsePublic;
	'companyLists.get': FiltratCompanyListSummaryPublic;
	'companyLists.list': FiltratCompanyListsResponsePublic;
	'companyLists.listCompanies': FiltratCompanyListItemsResponsePublic;
	'companyLists.saveDmLeads': FiltratSaveDMLeadsResponsePublic;
	'companyLists.startEnrich': FiltratEnrichItemResponsePublic;
	'companyLists.update': FiltratCompanyListSummaryPublic;
	'credits.getBalance': Record<string, FiltratJsonValue>;
	'credits.getRateCard': Record<string, FiltratJsonValue>;
	'customColumns.create': FiltratCustomColumnResponsePublic;
	'customColumns.delete': FiltratJsonValue;
	'customColumns.get': FiltratCustomColumnResponsePublic;
	'customColumns.list': Array<FiltratCustomColumnResponsePublic>;
	'customColumns.replace': FiltratCustomColumnResponsePublic;
	'domains.exportCsv': FileOutput;
	'domains.inspect': FiltratDomainInspectResponsePublic;
	'domains.inspectBatch': FiltratBatchInspectResponsePublic;
	'domains.listHistory': FiltratDomainHistoryResponsePublic;
	'domains.lookup': FiltratPatternLookupResponsePublic;
	'emails.find': FiltratFinderSearchResponseDocPublic;
	'emails.findByProfile': FiltratFinderSearchResponseDocPublic;
	'emails.verify': FiltratVerifyEmailResponsePublic;
	'enrichmentJobs.cancel': FiltratEnrichmentJobResponsePublic;
	'enrichmentJobs.create': FiltratEnrichmentJobResponsePublic;
	'enrichmentJobs.estimate': Record<string, FiltratJsonValue>;
	'enrichmentJobs.get': FiltratEnrichmentJobResponsePublic;
	'eventWatchers.cancel': FiltratJsonValue;
	'eventWatchers.create': FiltratEventWatcherItemPublic;
	'eventWatchers.delete': {
		/** Filtrat accepted the call; it answered with no body. */
		success: true;
	};
	'eventWatchers.list': FiltratEventWatcherListResponsePublic;
	'eventWatchers.pause': FiltratJsonValue;
	'eventWatchers.refresh': FiltratJsonValue;
	'eventWatchers.resume': FiltratJsonValue;
	'exclusions.check': Record<string, FiltratJsonValue>;
	'exclusions.delete': {
		/** Filtrat accepted the call; it answered with no body. */
		success: true;
	};
	'exclusions.list': Array<FiltratExclusionListOutPublic>;
	'exclusions.listEntries': Record<string, FiltratJsonValue>;
	'exclusions.update': FiltratExclusionListOutPublic;
	'exclusions.upload': FiltratExclusionListOutPublic;
	'finderJobs.delete': {
		/** Filtrat accepted the call; it answered with no body. */
		success: true;
	};
	'finderJobs.exportCsv': FileOutput;
	'finderJobs.get': FiltratBulkFinderJobResponsePublic;
	'finderJobs.list': FiltratBulkFinderHistoryResponsePublic;
	'finderJobs.listRows': FiltratBulkFinderRowsResponsePublic;
	'finderJobs.previewRefind': FiltratReFindPreviewResponsePublic;
	'finderJobs.reFind': FiltratReFindResponsePublic;
	'finderJobs.resume': FiltratBulkFinderJobResponsePublic;
	'finderJobs.retryRow': FiltratBulkFinderRowItemPublic;
	'finderJobs.startFromFile': FiltratBulkFinderCreateResponsePublic;
	'finderJobs.startFromList': FiltratBulkFinderCreateResponsePublic;
	'finderJobs.stop': FiltratBulkFinderJobResponsePublic;
	'groupWatchers.cancel': FiltratJsonValue;
	'groupWatchers.create': FiltratGroupWatcherItemPublic;
	'groupWatchers.delete': {
		/** Filtrat accepted the call; it answered with no body. */
		success: true;
	};
	'groupWatchers.list': FiltratGroupWatcherListResponsePublic;
	'groupWatchers.listPosts': FiltratGroupWatcherPostsResponsePublic;
	'groupWatchers.pause': FiltratJsonValue;
	'groupWatchers.refresh': FiltratJsonValue;
	'groupWatchers.resume': FiltratJsonValue;
	'icps.cancelScoreJobs': FiltratJsonValue;
	'icps.clearScores': FiltratJsonValue;
	'icps.create': FiltratJsonValue;
	'icps.delete': FiltratJsonValue;
	'icps.estimateScore': FiltratJsonValue;
	'icps.getTest': FiltratJsonValue;
	'icps.list': FiltratJsonValue;
	'icps.listAll': Array<FiltratIcpDefinitionResponsePublic>;
	'icps.listScoreJobs': FiltratJsonValue;
	'icps.replace': FiltratJsonValue;
	'icps.resumeScoreJobs': FiltratJsonValue;
	'icps.score': FiltratJsonValue;
	'icps.scoreRow': FiltratJsonValue;
	'icps.test': FiltratJsonValue;
	'leadImports.cancel': Record<string, FiltratJsonValue>;
	'leadImports.estimateFile': Record<string, FiltratJsonValue>;
	'leadImports.getProgress': Record<string, FiltratJsonValue>;
	'leadImports.pause': Record<string, FiltratJsonValue>;
	'leadImports.previewFile': Record<string, FiltratJsonValue>;
	'leadImports.resume': Record<string, FiltratJsonValue>;
	'leadImports.startFromFile': Record<string, FiltratJsonValue>;
	'leadImports.startFromRows': Record<string, FiltratJsonValue>;
	'leadLists.addLeads': FiltratAppendLeadsResponsePublic;
	'leadLists.create': FiltratSnListSummaryPublic;
	'leadLists.delete': {
		/** Filtrat accepted the call; it answered with no body. */
		success: true;
	};
	'leadLists.deleteLeads': FiltratDeleteLeadsResponsePublic;
	'leadLists.exportCsv': FileOutput;
	'leadLists.findEmails': FiltratFindEmailsResponsePublic;
	'leadLists.get': FiltratSnListSummaryPublic;
	'leadLists.getFindEmails': FiltratFindEmailsStatusResponsePublic;
	'leadLists.list': FiltratSnListsResponsePublic;
	'leadLists.listLeads': FiltratSnLeadsResponsePublic;
	'leadLists.update': FiltratSnListSummaryPublic;
	'leads.listAlsoIn': Record<string, FiltratJsonValue>;
	'leads.update': FiltratSnLeadItemPublic;
	'linkedin.getCompany': FiltratJsonValue;
	'linkedin.getProfile': FiltratJsonValue;
	'linkedin.getUsage': FiltratUsageResponsePublic;
	'linkedin.listAccounts': FiltratJsonValue;
	'linkedin.listEventAttendees': FiltratEventEngagementResponsePublic;
	'linkedin.listPostEngagers': FiltratPostEngagementResponsePublic;
	'linkedinSearch.companies': FiltratCompanySearchResponsePublic;
	'linkedinSearch.events': FiltratEventSearchResponsePublic;
	'linkedinSearch.groups': FiltratGroupSearchResponsePublic;
	'linkedinSearch.jobs': FiltratJobSearchResponsePublic;
	'linkedinSearch.listFilterValues': FiltratJsonValue;
	'linkedinSearch.people': FiltratSearchResponsePublic;
	'linkedinSearch.posts': FiltratContentSearchResponsePublic;
	'monitors.captureAuthors': FiltratCaptureAuthorsResponsePublic;
	'monitors.captureCompanies': FiltratCaptureCompaniesResponsePublic;
	'monitors.create': FiltratMonitorItemPublic;
	'monitors.createKeyword': FiltratMonitorItemPublic;
	'monitors.createMany': FiltratBulkMonitorsResponsePublic;
	'monitors.delete': {
		/** Filtrat accepted the call; it answered with no body. */
		success: true;
	};
	'monitors.get': FiltratMonitorItemPublic;
	'monitors.list': FiltratMonitorListResponsePublic;
	'monitors.listPosts': FiltratMonitorPostsResponsePublic;
	'monitors.refresh': FiltratJsonValue;
	'monitors.update': FiltratMonitorItemPublic;
	'personas.list': Array<FiltratPersonaResponsePublic>;
	'postWatchers.cancel': FiltratJsonValue;
	'postWatchers.create': FiltratWatcherItemPublic;
	'postWatchers.delete': {
		/** Filtrat accepted the call; it answered with no body. */
		success: true;
	};
	'postWatchers.list': FiltratWatcherListResponsePublic;
	'postWatchers.pause': FiltratJsonValue;
	'postWatchers.refresh': FiltratJsonValue;
	'postWatchers.resume': FiltratJsonValue;
	'profileJobs.changeStatus': Record<string, FiltratJsonValue>;
	'profileJobs.exportCsv': FileOutput;
	'profileJobs.get': Record<string, FiltratJsonValue>;
	'profileJobs.list': Record<string, FiltratJsonValue>;
	'profileJobs.listRows': Record<string, FiltratJsonValue>;
	'profileJobs.preview': Record<string, FiltratJsonValue>;
	'profileJobs.saveToList': Record<string, FiltratJsonValue>;
	'profileJobs.startFromFile': Record<string, FiltratJsonValue>;
	'profileJobs.startFromList': Record<string, FiltratJsonValue>;
	'profiles.findByEmail': Record<string, FiltratJsonValue>;
	'signalTopics.create': Record<string, FiltratJsonValue>;
	'signalTopics.delete': Record<string, FiltratJsonValue>;
	'signalTopics.list': Array<Record<string, FiltratJsonValue>>;
	'signalTopics.update': Record<string, FiltratJsonValue>;
	'usage.listHistory': FiltratUsageHistoryResponsePublic;
	'verificationJobs.delete': {
		/** Filtrat accepted the call; it answered with no body. */
		success: true;
	};
	'verificationJobs.exportCsv': FileOutput;
	'verificationJobs.get': FiltratBulkJobResponsePublic;
	'verificationJobs.list': FiltratBulkHistoryResponsePublic;
	'verificationJobs.listRows': FiltratBulkRowsResponsePublic;
	'verificationJobs.previewReverification': FiltratReVerifyPreviewResponsePublic;
	'verificationJobs.reVerify': FiltratReVerifyResponsePublic;
	'verificationJobs.resolveCatchalls': FiltratResolveCatchallsResponsePublic;
	'verificationJobs.resumeResolve': FiltratResumeCatchallsResponsePublic;
	'verificationJobs.startFromFile': FiltratBulkCreateResponsePublic;
	'verificationJobs.startFromList': FiltratBulkCreateResponsePublic;
	'webhooks.delete': {
		/** Filtrat accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': FiltratWebhookOutPublic;
	'webhooks.list': FiltratWebhooksOutPublic;
	'webhooks.listDeliveries': FiltratDeliveriesOutPublic;
	'webhooks.resendDelivery': FiltratDeliveryOutPublic;
	'webhooks.test': FiltratDeliveryOutPublic;
	'webhooks.update': FiltratWebhookOutPublic;
	'workspaces.archive': FiltratWorkspaceOutPublic;
	'workspaces.create': FiltratWorkspaceOutPublic;
	'workspaces.getSpend': FiltratJsonValue;
	'workspaces.list': FiltratWorkspacesOutPublic;
	'workspaces.move': {
		/** Filtrat accepted the call; it answered with no body. */
		success: true;
	};
	'workspaces.restore': FiltratWorkspaceOutPublic;
	'workspaces.scopeLinkedinAccounts': FiltratJsonValue;
	'workspaces.update': FiltratWorkspaceOutPublic;
};
