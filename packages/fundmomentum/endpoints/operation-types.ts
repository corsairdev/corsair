// Generated from Fundmomentum's OpenAPI spec (https://fundmomentum.vc/openapi.json,
// fetched 2026-12-12); fundmomentum-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type FundmomentumJsonValue =
	| null
	| boolean
	| number
	| string
	| FundmomentumJsonValue[]
	| { [key: string]: FundmomentumJsonValue | undefined };

export const FUNDMOMENTUM_OPERATION_IDS = [
	'account.getAgent',
	'account.getUsage',
	'funds.get',
	'funds.getSignals',
	'funds.listChanges',
	'funds.listPartners',
	'funds.matchStartup',
	'funds.search',
	'limitedPartners.getCoverage',
	'limitedPartners.search',
	'options.list',
	'subscriptions.create',
	'subscriptions.delete',
	'subscriptions.list',
	'subscriptions.sendTest',
] as const;

export type FundmomentumOperationId =
	(typeof FUNDMOMENTUM_OPERATION_IDS)[number];

/** GET /_api/agent/me for an agent key. */
export type FundmomentumAgentSelf = {
	principal?: string | null;
	agent_id?: string | null;
	agent_name?: string | null;
	tier?: string | null;
	credits_remaining?: number | null;
	credits_value_eur?: string | null;
	cost_per_call?: string | null;
	credits_never_expire?: boolean | null;
	billing?: string | null;
	spend_today_eur?: string | null;
	daily_spend_limit_eur?: string | null;
	daily_spend_remaining_eur?: string | null;
	calls_today?: number | null;
	calls_per_day_limit?: number | null;
	calls_per_minute_limit?: number | null;
	calls_remaining_today?: number | null;
	resets_at?: string | null;
	/** True once the key has completed a payment: rate limits double. */
	trusted?: boolean | null;
	trust_note?: string | null;
	/** True only after the mailbox owner confirmed the link. */
	linked_account?: boolean | null;
	link_pending?: boolean | null;
	/** Masked address. Present only while a link is pending. */
	link_pending_email?: string | null;
	link_email_endpoint?: string | null;
	tools_on_credits?: Array<string> | null;
	tools_paid_per_call?: Record<string, string> | null;
	topup_endpoint?: string | null;
	buy_credits?: string | null;
	mcp_endpoint?: string | null;
	docs?: string | null;
};

/** GET /_api/agent/me for a human subscriber key: monthly quota instead of credits. */
export type FundmomentumAgentUserSelf = {
	principal?: string | null;
	tier?: string | null;
	calls_used?: number | null;
	calls_limit?: number | null;
	calls_remaining?: number | null;
	billing?: string | null;
	docs?: string | null;
};

export type FundmomentumEnumGroup = {
	values?: Array<string> | null;
	options?: Array<{
		value?: string | null;
		label?: string | null;
	}> | null;
};

export type FundmomentumEnums = {
	stage?: FundmomentumEnumGroup | null;
	industry?: FundmomentumEnumGroup | null;
	lp_type?: FundmomentumEnumGroup | null;
	limits?: {
		search_funds_default_limit?: number | null;
		search_lps_max_limit?: number | null;
	} | null;
	note?: string | null;
};

/** check_lp_coverage result: counts only, never names. */
export type FundmomentumLpCoverage = {
	matched?: FundmomentumSuppressedCount | null;
	/** All disclosed LPs in the dataset, regardless of filters. */
	of_total_disclosed?: number | null;
	backs_emerging_managers?: FundmomentumSuppressedCount | null;
	known_warm_path?: FundmomentumSuppressedCount | null;
	filters_applied?: {
		/** Canonical country name after normalisation. */
		country?: string | null;
		lp_type?: string | null;
	} | null;
	undisclosed_hq_count?: FundmomentumSuppressedCount | null;
	coverage_note?: string | null;
	next_step?: string | null;
	_meta?: FundmomentumMeta | null;
};

/** Usage and billing for this call (calls_remaining, credits, resets_at, payment_receipt when paid). */
export type FundmomentumMeta = Record<string, FundmomentumJsonValue>;

/** A count. Counts below 5 are returned as the string "<5" and zero as "none", so a narrow filter cannot identify a single LP. */
export type FundmomentumSuppressedCount = number | string;

/** The tool result object, as the MCP tool returns it, plus _meta. */
export type FundmomentumToolResult = {
	billing?: {
		credits_charged?: number | null;
		balance_after?: number | null;
		next_page_cost?: number | null;
		next_offset?: number | null;
		payment_mode?: 'credits' | 'mpp' | 'subscription' | 'keyless' | null;
		credits_unreturned?: number | null;
		truncated_reason?: string | null;
	} | null;
	_meta?: FundmomentumMeta | null;
};

/** get_usage result. The same fields come back for every caller type; fields that do not apply to a caller are null. Never counts against any quota or credits. */
export type FundmomentumUsage = {
	tier?: string | null;
	/** The period calls_used and calls_limit are counted over. credits means pay-per-call with no call window. */
	window?: string | null;
	calls_used?: number | null;
	/** null means unlimited or not applicable. */
	calls_limit?: number | null;
	calls_remaining?: number | null;
	/** Agent keys only. */
	credits_remaining?: number | null;
	resets_at?: string | null;
	/** Profile pulls: one get_fund call or one search_lps row. null = no pull cap (Pro, Enterprise, agent keys). */
	pulls_used?: number | null;
	pulls_limit?: number | null;
	pulls_remaining?: number | null;
	/** Keyless pulls come out of the same daily pool as calls. */
	pulls_window?: string | null;
	pulls_resets_at?: string | null;
	/** Agent keys only. */
	pulls_note?: string | null;
	pace_limit_per_minute?: number | null;
	/** Agent keys only. */
	search_funds_rows_limit_per_day?: number | null;
	/** Keyless callers only: the tools that work without a key. */
	keyless_tools?: Array<string> | null;
	/** Pro keys only: LP rows served today against the fair-use limit. */
	lp_rows_today?: number | null;
	lp_rows_daily_limit?: number | null;
	lp_rows_resets_at?: string | null;
	/** Keyless and Free callers only. */
	upgrade_url?: string | null;
	counts_against_quota?: boolean | null;
	_meta?: FundmomentumMeta | null;
};

export type FundmomentumWebhookTestResult = {
	delivered?: boolean | null;
	/** What the receiver answered. */
	status_code?: number | null;
	/** For a failing receiver: HTTP <status>: <excerpt of its answer>. */
	error?: string | null;
	/** First 300 characters of the receiver's answer body (control characters removed) when it did not answer 2xx; null for a healthy receiver. Never contains request headers or the secret. */
	receiver_response?: string | null;
	duration_ms?: number | null;
	event_id?: string | null;
	/** True when a subscription that had been switched off after repeated failures was switched back on. */
	reactivated?: boolean | null;
};

export type FundmomentumOperationInputs = {
	'account.getAgent': Record<string, never>;
	'account.getUsage': {
		/** Optional label recorded in provider usage statistics. */
		client_label?: string;
	};
	'funds.get': {
		/** Fund slug exactly as returned by GET /_api/v1/funds. Do not construct it from a name. */
		slug: string;
		/** Optional label recorded in provider usage statistics. */
		client_label?: string;
	};
	'funds.getSignals': {
		/** Fund slug exactly as returned by GET /_api/v1/funds. Do not construct it from a name. */
		slug: string;
		/** Optional label recorded in provider usage statistics. */
		client_label?: string;
	};
	'funds.listChanges': {
		/** ISO 8601 timestamp or unix epoch in ms. Omit for the last 7 days. */
		since?: string;
		/** Optional filter: one or more of created, signal_updated, close_updated, comma-separated or repeated. For what closed, use close_updated. A fund is listed when that kind of change happened after since, even if something else changed later. etag and next_since belong to the filter. Omit for all… */
		change_type?: Array<'created' | 'signal_updated' | 'close_updated'>;
		/** 1 to 200. */
		limit?: number;
		/** ETag from the previous response (quoted or bare). Preferred over the header, because some proxies drop If-None-Match. */
		if_none_match?: string;
		/** ETag from the previous response. */
		if_none_match_header?: string;
		/** Optional label recorded in provider usage statistics. */
		client_label?: string;
	};
	'funds.listPartners': {
		/** Fund slug exactly as returned by GET /_api/v1/funds. Do not construct it from a name. */
		slug: string;
		/** Optional GP name to filter by. */
		gp_name?: string;
		/** Optional label recorded in provider usage statistics. */
		client_label?: string;
	};
	'funds.matchStartup': {
		/** Optional label recorded in provider usage statistics. */
		client_label?: string;
		/** Startup description. */
		description: string;
		country?: string;
		/** Accepted values: GET /_api/v1/enums. */
		stage?: string;
		/** Soft boost, never excludes a fund. */
		region?: 'DACH' | 'EU' | 'Nordics' | 'UK' | 'US';
	};
	'funds.search': {
		/** Funding stage. Accepted values: GET /_api/v1/enums. */
		stage?:
			| 'growth'
			| 'late_stage'
			| 'pre_seed'
			| 'seed'
			| 'series_a'
			| 'series_b'
			| 'series_c';
		/** Country spelled out in full (not an ISO code for funds). */
		country?: string;
		/** Hard filter on the country of the manager's headquarters (not domicile or investment focus). DACH = Germany, Austria, Switzerland; EU = the 27 member states; Nordics = Sweden, Norway, Denmark, Finland, Iceland. A region name sent as country is treated as region. */
		region?: 'DACH' | 'EU' | 'Nordics' | 'UK' | 'US';
		/** Industry focus. Accepted values: GET /_api/v1/enums. */
		industry?: string;
		/** Only funds whose latest covered close is on or after this date (YYYY-MM-DD). */
		closed_since?: string;
		/** Results to return. Default 10; the maximum depends on the plan and an over-cap value is rejected, not clamped. */
		limit?: number;
		/** Paging offset. Pro and paying agents only. */
		offset?: number;
		/** Optional. Caps the page at this many rows (1 credit per fund). Only lowers limit, never raises it. Above 25 is clamped to 25; zero, negative and non-integer values are rejected before any charge. Not applied to Starter/Pro subscribers. */
		max_credits?: number;
		/** Optional label recorded in provider usage statistics. */
		client_label?: string;
	};
	'limitedPartners.getCoverage': {
		/** Country spelled out in full (not an ISO code for funds). */
		country?: string;
		/** LP type. Accepted values: GET /_api/v1/enums. */
		lp_type?: string;
		/** Optional label recorded in provider usage statistics. */
		client_label?: string;
	};
	'limitedPartners.search': {
		/** Country spelled out in full (not an ISO code for funds). */
		country?: string;
		/** LP type. Accepted values: GET /_api/v1/enums. */
		lp_type?: string;
		/** true: only LPs that have backed an emerging manager. */
		backs_emerging_managers?: boolean;
		/** 1 to 25. Above 25 is rejected, not clamped. */
		limit?: number;
		/** Optional label recorded in provider usage statistics. */
		client_label?: string;
	};
	'options.list': {
		/** Optional label recorded in provider usage statistics. */
		client_label?: string;
	};
	'subscriptions.create': {
		url: string;
		filters?: {
			stage?: string;
			country?: string;
			industry?: string;
		};
		description?: string;
	};
	'subscriptions.delete': {
		subscription_id?: string;
		url?: string;
	};
	'subscriptions.list': Record<string, never>;
	'subscriptions.sendTest': {
		subscription_id: string;
	};
};

export type FundmomentumOperationOutputs = {
	'account.getAgent': FundmomentumAgentSelf | FundmomentumAgentUserSelf;
	'account.getUsage': FundmomentumUsage;
	'funds.get': FundmomentumToolResult;
	'funds.getSignals': FundmomentumToolResult;
	'funds.listChanges': {
		etag?: string | null;
		next_since?: (number | string) | null;
		unchanged?: boolean | null;
		changes?: Array<Record<string, FundmomentumJsonValue>> | null;
		_meta?: FundmomentumMeta | null;
	};
	'funds.listPartners': FundmomentumToolResult;
	'funds.matchStartup': FundmomentumToolResult;
	'funds.search': FundmomentumToolResult;
	'limitedPartners.getCoverage': FundmomentumLpCoverage;
	'limitedPartners.search': FundmomentumToolResult;
	'options.list': FundmomentumEnums;
	'subscriptions.create':
		| {
				subscription_id?: string | null;
				subscription?: Record<string, FundmomentumJsonValue> | null;
				allowance?: {
					max_subscriptions?: number | null;
					events_limit?: number | null;
					events_this_month?: number | null;
				} | null;
				secret_note?: string | null;
				next?: string | null;
				docs?: string | null;
		  }
		| {
				subscription_id?: string | null;
				/** The stored subscription: url, filters, description, created_at. */
				subscription?: Record<string, FundmomentumJsonValue> | null;
				allowance?: {
					max_subscriptions?: number | null;
					events_limit?: number | null;
					events_this_month?: number | null;
				} | null;
				secret_note?: string | null;
				next?: string | null;
				docs?: string | null;
		  };
	'subscriptions.delete': {
		/** The subscription_id, or the url when deleted by url. */
		deleted?: string | null;
		deleted_count?: number | null;
	};
	'subscriptions.list': {
		plan?: string | null;
		/** Present when a Free or Starter key has used its monthly allowance. */
		next_step?: (string | Record<string, FundmomentumJsonValue>) | null;
		subscriptions?: Array<{
			subscription_id?: string | null;
			/** false once the subscription was switched off. */
			active?: boolean | null;
			/** Why it was switched off, for example: disabled after 40 failed attempts in a row; last error: HTTP 400: <receiver answer>. */
			disabled_reason?: string | null;
			consecutive_failures?: number | null;
			/** Last failure while the subscription is failing or off, as HTTP <status>: <first 300 characters of the receiver's answer>. Never contains headers or the secret. */
			last_error?: string | null;
		}> | null;
		/** The last 20 deliveries. */
		recent_deliveries?: Array<{
			id?: string | null;
			subscription_id?: string | null;
			event_id?: string | null;
			event_type?: string | null;
			status?: string | null;
			attempts?: number | null;
			last_status_code?: number | null;
			last_error?: string | null;
			created_at?: string | null;
			delivered_at?: string | null;
			next_attempt_at?: string | null;
		}> | null;
		docs?: string | null;
	};
	'subscriptions.sendTest': FundmomentumWebhookTestResult;
};
