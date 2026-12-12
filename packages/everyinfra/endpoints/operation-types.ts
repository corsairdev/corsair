// Generated from Everyinfra's OpenAPI spec (https://api.everyinfra.com/openapi.json,
// fetched 2026-12-12); everyinfra-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type EveryinfraJsonValue =
	| null
	| boolean
	| number
	| string
	| EveryinfraJsonValue[]
	| { [key: string]: EveryinfraJsonValue | undefined };

export const EVERYINFRA_OPERATION_IDS = [
	'account.get',
	'account.getPreferences',
	'account.getQuality',
	'account.getRequest',
	'account.listCalls',
	'account.listUsage',
	'billing.get',
	'billing.getMonthlyDiscount',
	'billing.listDaily',
	'billing.listLedger',
	'catalog.getAvailability',
	'catalog.getHealth',
	'catalog.list',
	'chat.complete',
	'data.collect',
	'data.getAvailability',
	'data.listCapabilities',
	'data.listFields',
	'jobs.get',
	'keys.getUsage',
	'keys.list',
	'market.estimate',
	'market.getOffering',
	'market.getProduct',
	'market.list',
	'market.quote',
	'models.list',
	'search.listTools',
	'search.run',
	'tickets.create',
	'tickets.get',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.listDeliveries',
	'webhooks.sendTest',
] as const;

export type EveryinfraOperationId = (typeof EVERYINFRA_OPERATION_IDS)[number];

export type EveryinfraOperationInputs = {
	'account.get': Record<string, never>;
	'account.getPreferences': Record<string, never>;
	'account.getQuality': {
		/** Window in UTC days, today included */
		days?: number;
	};
	'account.getRequest': {
		/** The X-Request-Id header of the call */
		request_id: string;
	};
	'account.listCalls': {
		/** Start, ISO 8601 with a timezone (inclusive); default 7 days before to_at */
		from_at?: string;
		/** End, ISO 8601 with a timezone (exclusive); default now. At most 366 days */
		to_at?: string;
		/** Only calls made with this key */
		key_id?: string;
		/** Only this platform, e.g. xiaohongshu */
		platform?: string;
		/** Only this capability, e.g. xiaohongshu.search */
		endpoint?: string;
		/** Only successful or failed calls */
		result?: 'ok' | 'error';
		/** Only sync or async calls */
		mode?: 'sync' | 'async';
		/** Only this call (within the range) */
		request_id?: string;
		/** Newest first (default) or oldest first */
		order?: 'desc' | 'asc';
		/** Calls per page */
		limit?: number;
		/** next_cursor from the previous page */
		cursor?: string;
		/** IANA timezone for `daily` when the account has not set one */
		tz?: string;
	};
	'account.listUsage': {
		/** Window in days */
		days?: number;
	};
	'billing.get': {
		/** Window in days */
		days?: number;
	};
	'billing.getMonthlyDiscount': Record<string, never>;
	'billing.listDaily': {
		/** Window in days, today included */
		days?: number;
		/** IANA timezone for the day when the account has not set one */
		tz?: string;
	};
	'billing.listLedger': {
		/** Entries per page */
		limit?: number;
		/** Entries to skip */
		offset?: number;
		/** day: one row per day for call charges */
		group?: 'day';
		/** IANA timezone for group=day when the account has not set one */
		tz?: string;
	};
	'catalog.getAvailability': {
		/** Product line. */
		line: 'search' | 'ai' | 'sms' | 'email' | 'proxy' | 'captcha';
		/** One item, e.g. a search tool (`web`), an AI model (`chat:gemini-3.6-flash`) or a captcha type; omit it to get every item of the line. */
		item?: string;
	};
	'catalog.getHealth': Record<string, never>;
	'catalog.list': {
		/** Expand a single line's capabilities. */
		line?: string;
	};
	'chat.complete': {
		/** Available model IDs: gemini-3.6-flash / gemini-flash-lite */
		model?: string;
		/** OpenAI-style chat messages */
		messages: Array<{
			role: 'system' | 'user' | 'assistant' | 'developer';
			content: string;
		}>;
		temperature?: number;
		/** Return one JSON completion. */
		stream?: false;
	};
	'data.collect': {
		/** 1-255 visible ASCII characters, one new key per logical request. Synchronous calls: the same key with the same platform/action/params within 24 hours replays the first successful response (same `billing`, not run or charged again, `replayed: true`, header `Idempotent-Replayed: true`); different… */
		idempotencyKey?: string;
		/** Platform: xiaohongshu / twitter / reddit / tiktok / youtube / facebook / threads / linkedin / instagram / web */
		platform: string;
		/** Action: search / post / profile / user_posts / discover / persona */
		action: string;
		/** Neutral params for the capability, e.g. {"keyword": "...", "limit": 20} */
		params?: Record<string, EveryinfraJsonValue>;
		/** sync (default) waits for the result; async applies to EVERY capability and returns 202 + job_id immediately — poll GET /api/v1/jobs/{job_id}. Use async for slow tasks or large limits to stay clear of the 85s sync budget. Async submissions accept an `Idempotency-Key` header (see the header parameter) */
		mode?: 'sync' | 'async';
	};
	'data.getAvailability': {
		/** Platform, e.g. `taobao`. */
		platform: string;
		/** One capability; omit it to get every capability of the platform. */
		action?: string;
	};
	'data.listCapabilities': {
		/** Set to 1 for the minimal actionable view (~320KB instead of ~2.2MB). */
		compact?: string;
		/** Only this platform's capabilities, e.g. xiaohongshu. */
		platform?: string;
		/** Set to meanings to append the shared field glossary. */
		fields?: string;
	};
	'data.listFields': {
		/** Narrow to one platform. */
		platform?: string;
		/** Narrow further to one capability (needs `platform`). */
		action?: string;
	};
	'jobs.get': {
		job_id: string;
	};
	'keys.getUsage': {
		/** From GET /portal/api/keys */
		key_id: string;
		/** Window in days, counted back from now */
		days?: number;
	};
	'keys.list': Record<string, never>;
	'market.estimate': {
		family: string;
		product: string;
		capability: string;
		mode?: 'budget' | 'quantity';
		/** Use the supplied custom budget for an anonymous estimate. */
		budget_source?: 'custom';
		budget_usd?: number | null;
		units?: number | null;
		batch_size?: number;
	};
	'market.getOffering': {
		family: string;
		product: string;
		capability: string;
	};
	'market.getProduct': {
		family: string;
		product: string;
	};
	'market.list': {
		/** Expand one family, for example data, proxy or sms. */
		family?: string;
		/** `listing` returns every family flattened into one row per offering, with its type, facts and logo key: the list the EveryInfra marketplace page shows. */
		view?: 'listing';
	};
	'market.quote': {
		family: string;
		product: string;
		capability: string;
		units?: number;
	};
	'models.list': Record<string, never>;
	'search.listTools': Record<string, never>;
	'search.run': {
		request:
			| {
					tool: 'crawl';
					params: {
						url: string;
						num?: string | boolean | number | Array<string>;
						instructions?: string | boolean | number | Array<string>;
					};
			  }
			| {
					tool: 'crawl';
					url: string;
					num?: string | boolean | number | Array<string>;
					instructions?: string | boolean | number | Array<string>;
			  }
			| {
					tool: 'crosscheck';
					params: {
						q: string;
						num?: string | boolean | number | Array<string>;
						since?: string | boolean | number | Array<string>;
						read_top?: string | boolean | number | Array<string>;
						depth?: 'quick' | 'standard' | 'deep';
						mechanisms?: string | boolean | number | Array<string>;
					};
			  }
			| {
					tool: 'crosscheck';
					q: string;
					num?: string | boolean | number | Array<string>;
					since?: string | boolean | number | Array<string>;
					read_top?: string | boolean | number | Array<string>;
					depth?: 'quick' | 'standard' | 'deep';
					mechanisms?: string | boolean | number | Array<string>;
			  }
			| {
					tool: 'deep';
					params: {
						q: string;
						num?: string | boolean | number | Array<string>;
						full?: string | boolean | number | Array<string>;
					};
			  }
			| {
					tool: 'deep';
					q: string;
					num?: string | boolean | number | Array<string>;
					full?: string | boolean | number | Array<string>;
			  }
			| {
					tool: 'forum';
					params: {
						q: string;
						num?: string | boolean | number | Array<string>;
						sites?: string | boolean | number | Array<string>;
					};
			  }
			| {
					tool: 'forum';
					q: string;
					num?: string | boolean | number | Array<string>;
					sites?: string | boolean | number | Array<string>;
			  }
			| {
					tool: 'harvest';
					params: {
						target: string;
						fields?: string | boolean | number | Array<string>;
						num?: string | boolean | number | Array<string>;
					};
			  }
			| {
					tool: 'harvest';
					target: string;
					fields?: string | boolean | number | Array<string>;
					num?: string | boolean | number | Array<string>;
			  }
			| {
					tool: 'lens';
					params: {
						url: string;
						num?: string | boolean | number | Array<string>;
					};
			  }
			| {
					tool: 'lens';
					url: string;
					num?: string | boolean | number | Array<string>;
			  }
			| {
					tool: 'map';
					params: {
						url: string;
						num?: string | boolean | number | Array<string>;
					};
			  }
			| {
					tool: 'map';
					url: string;
					num?: string | boolean | number | Array<string>;
			  }
			| {
					tool: 'media';
					params: {
						q: string;
						kind?: 'image' | 'video';
						num?: string | boolean | number | Array<string>;
					};
			  }
			| {
					tool: 'media';
					q: string;
					kind?: 'image' | 'video';
					num?: string | boolean | number | Array<string>;
			  }
			| {
					tool: 'news';
					params: {
						q: string;
						num?: string | boolean | number | Array<string>;
					};
			  }
			| {
					tool: 'news';
					q: string;
					num?: string | boolean | number | Array<string>;
			  }
			| {
					tool: 'places';
					params: {
						q: string;
						location?: string | boolean | number | Array<string>;
						num?: string | boolean | number | Array<string>;
					};
			  }
			| {
					tool: 'places';
					q: string;
					location?: string | boolean | number | Array<string>;
					num?: string | boolean | number | Array<string>;
			  }
			| {
					tool: 'read';
					params: {
						url: string;
					};
			  }
			| {
					tool: 'read';
					url: string;
			  }
			| {
					tool: 'scholar';
					params: {
						q: string;
						num?: string | boolean | number | Array<string>;
						kind?: 'papers' | 'patents';
					};
			  }
			| {
					tool: 'scholar';
					q: string;
					num?: string | boolean | number | Array<string>;
					kind?: 'papers' | 'patents';
			  }
			| {
					tool: 'semantic';
					params: {
						q: string;
						num?: string | boolean | number | Array<string>;
						mode?: 'quick' | 'deep';
					};
			  }
			| {
					tool: 'semantic';
					q: string;
					num?: string | boolean | number | Array<string>;
					mode?: 'quick' | 'deep';
			  }
			| {
					tool: 'shopping';
					params: {
						q: string;
						num?: string | boolean | number | Array<string>;
					};
			  }
			| {
					tool: 'shopping';
					q: string;
					num?: string | boolean | number | Array<string>;
			  }
			| {
					tool: 'similar';
					params: {
						url: string;
						num?: string | boolean | number | Array<string>;
					};
			  }
			| {
					tool: 'similar';
					url: string;
					num?: string | boolean | number | Array<string>;
			  }
			| {
					tool: 'suggest';
					params: {
						q: string;
					};
			  }
			| {
					tool: 'suggest';
					q: string;
			  }
			| {
					tool: 'web';
					params: {
						q: string;
						site?: string | boolean | number | Array<string>;
						location?: string | boolean | number | Array<string>;
						after?: string | boolean | number | Array<string>;
						before?: string | boolean | number | Array<string>;
						page?: string | boolean | number | Array<string>;
						num?: string | boolean | number | Array<string>;
					};
			  }
			| {
					tool: 'web';
					q: string;
					site?: string | boolean | number | Array<string>;
					location?: string | boolean | number | Array<string>;
					after?: string | boolean | number | Array<string>;
					before?: string | boolean | number | Array<string>;
					page?: string | boolean | number | Array<string>;
					num?: string | boolean | number | Array<string>;
			  };
	};
	'tickets.create': {
		/** 1-255 visible ASCII characters; reuse it when retrying the same ticket */
		idempotencyKey?: string;
		subject: string;
		description: string;
		/** incident: looks like an outage; integration: a call returns an error, parameters, auth, SDK or MCP setup; product: questions about data, platforms and fields, or asking for new ones; billing: top-ups, charges, refunds; order: resources such as proxies or numbers; general: anything else */
		category?:
			| 'general'
			| 'product'
			| 'integration'
			| 'billing'
			| 'order'
			| 'incident';
		/** The X-Request-Id of the call this ticket is about */
		request_id?: string;
		/** The job_id of the async job this ticket is about */
		job_id?: string;
		/** An extra address support can reach you at; reply emails still go to the account's verified email */
		contact_email?: string;
	};
	'tickets.get': {
		/** The ticket number returned when it was opened */
		ticket_id: number;
	};
	'webhooks.delete': Record<string, never>;
	'webhooks.get': Record<string, never>;
	'webhooks.listDeliveries': {
		/** How many */
		limit?: number;
	};
	'webhooks.sendTest': Record<string, never>;
};

export type EveryinfraOperationOutputs = {
	'account.get': {
		object?: string | null;
		currency?: string | null;
		/** Wallet balance. Bonus balance is spent first. */
		balance?: {
			total_usd?: number | null;
			paid_usd?: number | null;
			bonus_usd?: number | null;
			/** Time-limited bonus not yet expired */
			bonus_expiring?: Array<{
				amount_usd?: number | null;
				expires_at?: string | null;
			}> | null;
		} | null;
		/** Monthly top-up discount, based on top-ups credited in the current calendar month (Beijing time), at face value: 10% off from USD 500; 20% off from USD 1,000; 30% off from USD 2,000 — applies from the next call once reached and resets on the 1st; credit codes and bonus credit over $1 each count… */
		discount?: {
			month?: string | null;
			timezone?: string | null;
			month_topup_usd?: number | null;
			/** Current price multiplier, 1.0 = no discount */
			rate?: number | null;
			/** null at the top tier */
			next?: {
				rate?: number | null;
				threshold_usd?: number | null;
				gap_usd?: number | null;
			} | null;
			tiers?: Array<{
				threshold_usd?: number | null;
				rate?: number | null;
			}> | null;
		} | null;
		/** Requests per minute for paid calls, shared by every key on the account. The AI API has its own tiers. */
		rate_limit?: {
			scope?: string | null;
			requests_per_minute?: number | null;
			/** What this key can use (lower if the key has its own cap) */
			key_requests_per_minute?: number | null;
			source?: string | null;
			package?: {
				requests_per_minute?: number | null;
				expires_at?: string | null;
				active?: boolean | null;
			} | null;
			gift?: {
				requests_per_minute?: number | null;
				expires_at?: string | null;
				active?: boolean | null;
			} | null;
			/** Tier unlocked by cumulative top-ups */
			recharge?: {
				requests_per_minute?: number | null;
				next?: {
					requests_per_minute?: number | null;
					threshold_usd?: number | null;
					gap_usd?: number | null;
				} | null;
			} | null;
		} | null;
		/** The API key used for this request */
		key?: {
			id?: string | null;
			name?: string | null;
			/** Masked key fragment */
			prefix?: string | null;
			created_at?: string | null;
			expires_at?: string | null;
		} | null;
		/** Calls and actual spend (refunds excluded) over the last 24 hours, whole account; `this_key` is this key alone. May lag up to a minute. */
		usage_24h?: {
			calls?: number | null;
			succeeded?: number | null;
			failed?: number | null;
			spent_usd?: number | null;
			window_hours?: number | null;
			this_key?: {
				calls?: number | null;
				succeeded?: number | null;
				failed?: number | null;
				spent_usd?: number | null;
			} | null;
		} | null;
		as_of?: string | null;
	};
	'account.getPreferences': Record<string, EveryinfraJsonValue>;
	'account.getQuality': {
		range?: {
			timezone?: string | null;
			/** First day counted */
			start?: string | null;
			/** Today */
			end?: string | null;
			requested_days?: number | null;
			point_count?: number | null;
			/** true: the last day runs up to now */
			last_bucket_partial?: boolean | null;
		} | null;
		as_of?: string | null;
		/** Sums of the `by_capability` rows */
		totals?: {
			calls?: number | null;
			/** Calls that succeeded, `empty` ones included */
			ok?: number | null;
			/** Succeeded with nothing to return; not charged */
			empty?: number | null;
			failed?: number | null;
			/** ok / calls, 0 to 1; null without calls */
			success_rate?: number | null;
			/** Failed calls by kind, only the kinds that occurred: `client` (4xx: parameters, key, unknown capability), `rate_limit` (429), `quota` (402, balance), `service` (5xx), `other` */
			errors_by_kind?: Record<string, number> | null;
		} | null;
		/** At most 100 rows, one per capability, most calls first */
		by_capability?: Array<{
			platform?: string | null;
			action?: string | null;
			calls?: number | null;
			/** Calls that succeeded, `empty` ones included */
			ok?: number | null;
			/** Succeeded with nothing to return; not charged */
			empty?: number | null;
			failed?: number | null;
			/** ok / calls, 0 to 1; null without calls */
			success_rate?: number | null;
			/** Failed calls by kind, only the kinds that occurred: `client` (4xx: parameters, key, unknown capability), `rate_limit` (429), `quota` (402, balance), `service` (5xx), `other` */
			errors_by_kind?: Record<string, number> | null;
			/** Median latency of the successful calls; null without one */
			p50_ms?: number | null;
			/** 95th percentile latency of the successful calls; null without one */
			p95_ms?: number | null;
			/** Successful calls that have a latency */
			latency_samples?: number | null;
		}> | null;
	};
	'account.getRequest': {
		/** The X-Request-Id of that call */
		request_id?: string | null;
		key_id?: string | null;
		endpoint?: string | null;
		platform?: string | null;
		action?: string | null;
		status_code?: number | null;
		error_kind?: string | null;
		latency_ms?: number | null;
		items?: number | null;
		/** null while the outcome of a refund is not confirmed yet */
		charged?: boolean | null;
		amount?: {
			currency?: string | null;
			value?: number | null;
		} | null;
		occurred_at?: string | null;
		job_id?: string | null;
		settlement?: {
			reference?: string | null;
			status?: string | null;
			original_amount?: {
				currency?: string | null;
				value?: number | null;
			} | null;
			refund_status?: string | null;
			refund_amount?: {
				currency?: string | null;
				value?: number | null;
			} | null;
		} | null;
	};
	'account.listCalls': {
		total?: number | null;
		has_more?: boolean | null;
		next_cursor?: string | null;
		items?: Array<{
			request_id?: string | null;
			ts?: string | null;
			endpoint?: string | null;
			mode?: string | null;
			result?: string | null;
			status?: number | null;
			latency_ms?: number | null;
			items?: number | null;
			charged?: boolean | null;
			/** Amount envelope; `base` is USD. */
			amount?: {
				base?: string | null;
				amount?: number | null;
			} | null;
			/** Refund state of the charge for this call. `refunded`: the whole charge was returned. `partially_refunded`: the call was charged and part of the charge was returned. `not_applicable`: nothing was returned, including calls that were never charged. `unknown`: the charge is not settled yet. */
			refund_state?: string | null;
			/** Amount returned to your balance, in the same shape as `amount`: the whole charge when `refund_state` is `refunded`, the returned part when it is `partially_refunded`, otherwise null. */
			refunded?: {
				base?: string | null;
				amount?: number | null;
			} | null;
			/** What the call cost in the end, after anything returned, in the same shape as `amount`; null when `amount` is null. Show it, not `amount`, as what a call cost: `amount` is the amount recorded on the call, which for an async call is the amount held when the job was accepted, even if the job later… */
			net_amount?: {
				base?: string | null;
				amount?: number | null;
			} | null;
			key_id?: string | null;
			key_name?: string | null;
			job?: Record<string, EveryinfraJsonValue> | null;
		}> | null;
	};
	'account.listUsage': Record<string, EveryinfraJsonValue>;
	'billing.get': Record<string, EveryinfraJsonValue>;
	'billing.getMonthlyDiscount': {
		object?: string | null;
		/** false for service-provider accounts and their customers, whose prices come from the provider; the progress fields are then null */
		applies?: boolean | null;
		currency?: string | null;
		/** Rule version, e.g. `monthly_topup_v1` */
		policy?: string | null;
		/** `Asia/Shanghai`: months are Beijing-time calendar months */
		timezone?: string | null;
		/** The month being counted, `YYYY-MM` */
		month?: string | null;
		/** When the count starts again: the 1st of next month, 00:00 Beijing time */
		resets_at?: string | null;
		/** Top-ups credited this month that count, at face value */
		topped_up_usd?: number | null;
		/** Multiplier on list price right now; 1.0 below the first tier */
		rate?: number | null;
		/** The tier reached; null below the first tier */
		current_tier?: {
			/** Top-ups credited this month needed for this tier, USD */
			threshold_usd?: number | null;
			/** Price multiplier at this tier: you pay list price × rate */
			rate?: number | null;
			/** Display label from the pricing table, in Chinese; compose your own text from threshold_usd and rate */
			label?: string | null;
		} | null;
		/** The next tier; null at the top tier */
		next_tier?: {
			/** Top-ups credited this month needed for this tier, USD */
			threshold_usd?: number | null;
			/** Price multiplier at this tier: you pay list price × rate */
			rate?: number | null;
			/** Display label from the pricing table, in Chinese; compose your own text from threshold_usd and rate */
			label?: string | null;
		} | null;
		/** How much more to top up this month to reach next_tier; null (not 0) at the top tier */
		remaining_usd?: number | null;
		/** Every tier, lowest threshold first */
		tiers?: Array<{
			/** Top-ups credited this month needed for this tier, USD */
			threshold_usd?: number | null;
			/** Price multiplier at this tier: you pay list price × rate */
			rate?: number | null;
			/** Display label from the pricing table, in Chinese; compose your own text from threshold_usd and rate */
			label?: string | null;
		} | null> | null;
		as_of?: string | null;
	};
	'billing.listDaily': Record<string, EveryinfraJsonValue>;
	'billing.listLedger': Record<string, EveryinfraJsonValue>;
	'catalog.getAvailability': {
		object?: string | null;
		checked_at?: string | null;
		/** true = an older snapshot served while a refresh failed */
		stale?: boolean | null;
		/** Present when `item` is omitted */
		items?: Array<{
			line?: string | null;
			item?: string | null;
			/** State over the last 24 hours, read with `level`: `operational`; `degraded` = some recent calls are failing; `down` = recent calls are failing; `paused` = temporarily unavailable while we restore it (failed calls are not charged) */
			status?: string | null;
			/** Why, when `status` is not `operational`: `source_unavailable` = the data source is temporarily unavailable; `timeout` = calls are timing out; `paused` = paused; `empty_results` = calls mostly return no results; `other`; null when operational */
			cause?: string | null;
			/** `normal` = working normally; no health percent for that period */
			level?: string | null;
			/** Health in percent; null when the level is `normal` */
			score_24h?: number | null;
			/** Average time (ms); null when the level is `normal` */
			avg_ms_24h?: number | null;
			/** 24 hourly UTC buckets, oldest first; the last is partial */
			hourly_24h?: Array<{
				start?: string | null;
				/** `normal` = working normally; no health percent for that period */
				level?: string | null;
				/** Health in percent; null when the level is `normal` */
				score?: number | null;
				/** Average time (ms); null when the level is `normal` */
				avg_ms?: number | null;
				partial?: boolean | null;
			}> | null;
			/** 30 daily UTC buckets, oldest first; the last is partial */
			daily_30d?: Array<{
				start?: string | null;
				/** `normal` = working normally; no health percent for that period */
				level?: string | null;
				/** Health in percent; null when the level is `normal` */
				score?: number | null;
				/** Average time (ms); null when the level is `normal` */
				avg_ms?: number | null;
				partial?: boolean | null;
			}> | null;
		}> | null;
		line?: string | null;
		item?: string | null;
		/** State over the last 24 hours, read with `level`: `operational`; `degraded` = some recent calls are failing; `down` = recent calls are failing; `paused` = temporarily unavailable while we restore it (failed calls are not charged) */
		status?: string | null;
		/** Why, when `status` is not `operational`: `source_unavailable` = the data source is temporarily unavailable; `timeout` = calls are timing out; `paused` = paused; `empty_results` = calls mostly return no results; `other`; null when operational */
		cause?: string | null;
		/** `normal` = working normally; no health percent for that period */
		level?: string | null;
		/** Health in percent; null when the level is `normal` */
		score_24h?: number | null;
		/** Average time (ms); null when the level is `normal` */
		avg_ms_24h?: number | null;
		/** 24 hourly UTC buckets, oldest first; the last is partial */
		hourly_24h?: Array<{
			start?: string | null;
			/** `normal` = working normally; no health percent for that period */
			level?: string | null;
			/** Health in percent; null when the level is `normal` */
			score?: number | null;
			/** Average time (ms); null when the level is `normal` */
			avg_ms?: number | null;
			partial?: boolean | null;
		}> | null;
		/** 30 daily UTC buckets, oldest first; the last is partial */
		daily_30d?: Array<{
			start?: string | null;
			/** `normal` = working normally; no health percent for that period */
			level?: string | null;
			/** Health in percent; null when the level is `normal` */
			score?: number | null;
			/** Average time (ms); null when the level is `normal` */
			avg_ms?: number | null;
			partial?: boolean | null;
		}> | null;
	};
	'catalog.getHealth': {
		object?: string | null;
		window?: string | null;
		checked_at?: string | null;
		/** true = an older snapshot served while a refresh failed */
		stale?: boolean | null;
		totals?: {
			/** Data capabilities plus product-line items listed below */
			items?: number | null;
			/** The overall level of everything listed */
			level?: string | null;
			/** `partial_outage` = some capabilities are degraded or down; `major_outage` = all of them are down; `paused` = all of them are paused */
			status?: string | null;
			/** How many capabilities or items are at each level (not call counts) */
			by_level?: {
				healthy?: number | null;
				available?: number | null;
				limited?: number | null;
				down?: number | null;
				normal?: number | null;
			} | null;
			/** How many capabilities or items are in each status (not call counts) */
			by_status?: {
				operational?: number | null;
				degraded?: number | null;
				down?: number | null;
				paused?: number | null;
			} | null;
			/** Data capabilities marked temporarily unavailable */
			unavailable?: number | null;
		} | null;
		/** Every data platform */
		platforms?: Array<{
			platform?: string | null;
			/** The overall level of the group */
			level?: string | null;
			/** `partial_outage` = some capabilities are degraded or down; `major_outage` = all of them are down; `paused` = all of them are paused */
			status?: string | null;
			/** How many capabilities or items are at each level (not call counts) */
			by_level?: {
				healthy?: number | null;
				available?: number | null;
				limited?: number | null;
				down?: number | null;
				normal?: number | null;
			} | null;
			/** How many capabilities or items are in each status (not call counts) */
			by_status?: {
				operational?: number | null;
				degraded?: number | null;
				down?: number | null;
				paused?: number | null;
			} | null;
			capabilities?: Array<{
				action?: string | null;
				/** Same statement as the catalog `supply_note`, plus what recent calls show: `unavailable` = temporarily unavailable while we restore it (calls are refused with 503 `unavailable`, error.reason `temporarily_unavailable`, and Retry-After; not charged), or recent calls could not be served (failed… */
				supply?: string | null;
				/** State over the last 24 hours, read with `level`: `operational`; `degraded` = some recent calls are failing; `down` = recent calls are failing; `paused` = temporarily unavailable while we restore it (failed calls are not charged) */
				status?: string | null;
				/** Why, when `status` is not `operational`: `source_unavailable` = the data source is temporarily unavailable; `timeout` = calls are timing out; `paused` = paused; `empty_results` = calls mostly return no results; `other`; null when operational */
				cause?: string | null;
				/** `normal` = working normally; no health percent for that period */
				level?: string | null;
				/** Health in percent; null when the level is `normal` */
				score_24h?: number | null;
			}> | null;
		}> | null;
		/** Search, AI, captcha, SMS, email and proxy */
		lines?: Array<{
			line?: string | null;
			/** The overall level of the group */
			level?: string | null;
			/** `partial_outage` = some capabilities are degraded or down; `major_outage` = all of them are down; `paused` = all of them are paused */
			status?: string | null;
			/** How many capabilities or items are at each level (not call counts) */
			by_level?: {
				healthy?: number | null;
				available?: number | null;
				limited?: number | null;
				down?: number | null;
				normal?: number | null;
			} | null;
			/** How many capabilities or items are in each status (not call counts) */
			by_status?: {
				operational?: number | null;
				degraded?: number | null;
				down?: number | null;
				paused?: number | null;
			} | null;
			items?: Array<{
				item?: string | null;
				/** State over the last 24 hours, read with `level`: `operational`; `degraded` = some recent calls are failing; `down` = recent calls are failing; `paused` = temporarily unavailable while we restore it (failed calls are not charged) */
				status?: string | null;
				/** Why, when `status` is not `operational`: `source_unavailable` = the data source is temporarily unavailable; `timeout` = calls are timing out; `paused` = paused; `empty_results` = calls mostly return no results; `other`; null when operational */
				cause?: string | null;
				/** `normal` = working normally; no health percent for that period */
				level?: string | null;
				/** Health in percent; null when the level is `normal` */
				score_24h?: number | null;
			}> | null;
		}> | null;
		/** Product lines that could not be read right now: no status is implied */
		unread_lines?: Array<string> | null;
	};
	'catalog.list': Record<string, EveryinfraJsonValue>;
	'chat.complete':
		| {
				id?: string | null;
				object?: string | null;
				created?: number | null;
				model?: string | null;
				choices?: Array<{
					index?: number | null;
					message?: {
						role?: string | null;
						content?: string | null;
					} | null;
					finish_reason?: string | null;
				}> | null;
				usage?: {
					prompt_tokens?: number | null;
					completion_tokens?: number | null;
					total_tokens?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'data.collect':
		| (
				| {
						/** Request id — the same value as the `X-Request-Id` header and, on errors, `error.request_id`. Quote it when reporting a problem. */
						id?: string | null;
						/** Present (true) when this is the stored first response for the same `Idempotency-Key` (also signalled by the `Idempotent-Replayed: true` header); nothing was run or charged again. `id` is the first request's id. */
						replayed?: boolean | null;
						platform?: string | null;
						action?: string | null;
						/** Result rows. **The key is always `results`** — never `posts`/`comments`/`videos` (an older description claimed otherwise; it was wrong and made clients write dead branches). Shape depends on the capability: list actions give an array, single-object actions (profile, note, product_detail…) give… */
						results?:
							| (
									| Array<{
											/** 数据来源平台标识，与请求里的 platform 一致（如 xiaohongshu、tiktok）。 */
											platform?: string | null;
											/** 该记录在原平台上的唯一标识。仅在同一平台内唯一，跨平台可能重复。 */
											id?: string | null;
											/** 该记录在原平台上的可访问链接。 */
											url?: string | null;
											/** 记录类型，取值随能力而定（如 video / image / text）。 */
											type?: string | null;
											/** 这一行在榜单或结果里的名次，从 1 开始；榜单口径（按什么排、统计多久）以能力说明为准。 */
											rank?: string | null;
											/** 标题。平台无标题概念时（如纯文本帖）为 null。 */
											title?: string | null;
											/** 正文内容，已去除 HTML 标签，全文返回、不截断（个别平台的列表结果本身只有摘要，以该平台的字段说明为准）。 */
											text?: string | null;
											/** 简介或描述，通常比 text 短。 */
											description?: string | null;
											/** 发布时间，ISO 8601 格式、UTC 时区（如 2026-08-07T12:34:56+00:00）。平台只给非标准字符串时原样透传，解析前建议做容错。null 表示平台未公开。 */
											posted_at?: string | null;
											/** 创建时间，格式同 posted_at。 */
											created_at?: string | null;
											/** 内容语言代码（如 zh、en），由平台判定，可能不准。 */
											language?: string | null;
											/** 标签数组。无标签时为空数组，不是 null。 */
											tags?: Array<EveryinfraJsonValue> | null;
											/** 正文里的话题标签数组，按出现顺序；没有时不出现这个字段。 */
											hashtags?: Array<EveryinfraJsonValue> | null;
											/** 分类名称，取值为原平台的分类体系，未做跨平台归一。 */
											category?: string | null;
											/** 地理位置描述，原文透传，格式随平台而异。 */
											location?: string | null;
											/** 点赞数。null 表示该平台或该接口不公开此数据，不等于 0。 */
											like_count?: number | null;
											/** 评论数。null 表示不公开，不等于 0。 */
											comment_count?: number | null;
											/** 分享/转发数。null 表示不公开，不等于 0。 */
											share_count?: number | null;
											/** 浏览/播放数。null 表示不公开，不等于 0。 */
											view_count?: number | null;
											/** 收藏数。null 表示不公开，不等于 0。 */
											collect_count?: number | null;
											/** 转发数（区别于引用转发）。null 表示不公开。 */
											repost_count?: number | null;
											/** 回复数，通常用于评论的子回复。null 表示不公开。 */
											reply_count?: number | null;
											/** 评价条数，用于商品/商家类能力。null 表示不公开，不等于 0。 */
											review_count?: number | null;
											/** 评分。**分制随平台而异**，同一行的 `rating_scale` 给出该平台满分 (多数是 5，Booking/豆瓣/爱奇艺/NAVER 是 10)。跨平台比较前必须先按 rating_scale 换算。直接比数字会得出反的结论。 */
											rating?: number | null;
											/** 上一列 `rating` 的满分。5 表示五星制、10 表示十分制。只在该行有 rating 时出现。 */
											rating_scale?: number | null;
											/** 参与评分的人数。null 表示不公开，不等于 0。 */
											rating_count?: number | null;
											/** 作者昵称（显示名）。 */
											author_name?: string | null;
											/** 作者头像图片链接（多数平台带签名、会过期）。 */
											author_avatar_url?: string | null;
											/** 作者用户名（@handle），通常可用于拼 URL。 */
											author_username?: string | null;
											/** 作者在原平台的唯一 ID。 */
											author_id?: string | null;
											/** 作者在原平台的主页链接。 */
											author_url?: string | null;
											/** 作者粉丝数。null 表示不公开。 */
											author_follower_count?: number | null;
											/** 名称。用于账号/商品/商家类能力，指该对象本身的名字。 */
											name?: string | null;
											/** 用户名（@handle）。 */
											username?: string | null;
											/** 显示名，可能与 username 不同。 */
											display_name?: string | null;
											/** 用户在原平台的唯一 ID。 */
											user_id?: string | null;
											/** 个人简介，账号自己填写的文本。可能含换行和 emoji。 */
											bio?: string | null;
											/** 头像图片链接。部分平台给的是带尺寸参数的 CDN 链接，可能有时效。 */
											avatar_url?: string | null;
											/** 粉丝数。null 表示不公开，不等于 0。 */
											follower_count?: number | null;
											/** 关注数。null 表示不公开，不等于 0。 */
											following_count?: number | null;
											/** 发布内容总数。null 表示不公开，不等于 0。 */
											post_count?: number | null;
											/** 是否为平台认证账号（蓝V等）。null 表示无法判定。 */
											is_verified?: boolean | null;
											/** 账号或商家填写的外链网址。 */
											website?: string | null;
											/** 图片链接。多图能力可能返回 image_urls 数组。 */
											image_url?: string | null;
											/** 图片链接数组，按平台展示顺序；没有图片时不出现这个字段。 */
											image_urls?: Array<EveryinfraJsonValue> | null;
											/** 图片链接数组，按平台展示顺序；没有图片时不出现这个字段。 */
											images?: Array<EveryinfraJsonValue> | null;
											/** 缩略图链接，分辨率低于 image_url。 */
											thumbnail_url?: string | null;
											/** 该条内容是否为视频。 */
											is_video?: boolean | null;
											/** 时长，单位秒。非视频/音频内容为 null。 */
											duration_seconds?: number | null;
											/** 时长，单位秒。 */
											duration_sec?: string | null;
											/** 最近发布的视频列表，每项是一个视频（标题、链接、播放数、时长等）；没有时不出现这个字段。 */
											recent_videos?: Array<EveryinfraJsonValue> | null;
											/** 价格数值，不含货币符号；币种见 currency。 */
											price?: number | null;
											/** 价格币种代码（如 CNY、USD）。price 存在但 currency 为 null 时不要假定币种。 */
											currency?: string | null;
											/** 详细地址，原文透传。 */
											address?: string | null;
											/** 城市名，用原平台的语言书写，未做中英归一。 */
											city?: string | null;
											/** 国家或地区。可能是全称也可能是 ISO 代码，取决于平台，未归一。 */
											country?: string | null;
											/** 联系电话，原文透传，未做号码格式归一。 */
											phone?: string | null;
											/** 联系邮箱，原文透传。 */
											email?: string | null;
											/** 联系邮箱列表（一条记录可能有多个），原文透传、去重。 */
											emails?: Array<EveryinfraJsonValue> | null;
											/** 商家对这条评价的公开回复，含正文（text）、回复人（author_name）和回复时间（posted_at）；没有回复时不出现这个字段。 */
											owner_response?: Record<
												string,
												EveryinfraJsonValue
											> | null;
									  }>
									| {
											/** 数据来源平台标识，与请求里的 platform 一致（如 xiaohongshu、tiktok）。 */
											platform?: string | null;
											/** 该记录在原平台上的唯一标识。仅在同一平台内唯一，跨平台可能重复。 */
											id?: string | null;
											/** 该记录在原平台上的可访问链接。 */
											url?: string | null;
											/** 记录类型，取值随能力而定（如 video / image / text）。 */
											type?: string | null;
											/** 这一行在榜单或结果里的名次，从 1 开始；榜单口径（按什么排、统计多久）以能力说明为准。 */
											rank?: string | null;
											/** 标题。平台无标题概念时（如纯文本帖）为 null。 */
											title?: string | null;
											/** 正文内容，已去除 HTML 标签，全文返回、不截断（个别平台的列表结果本身只有摘要，以该平台的字段说明为准）。 */
											text?: string | null;
											/** 简介或描述，通常比 text 短。 */
											description?: string | null;
											/** 发布时间，ISO 8601 格式、UTC 时区（如 2026-08-07T12:34:56+00:00）。平台只给非标准字符串时原样透传，解析前建议做容错。null 表示平台未公开。 */
											posted_at?: string | null;
											/** 创建时间，格式同 posted_at。 */
											created_at?: string | null;
											/** 内容语言代码（如 zh、en），由平台判定，可能不准。 */
											language?: string | null;
											/** 标签数组。无标签时为空数组，不是 null。 */
											tags?: Array<EveryinfraJsonValue> | null;
											/** 正文里的话题标签数组，按出现顺序；没有时不出现这个字段。 */
											hashtags?: Array<EveryinfraJsonValue> | null;
											/** 分类名称，取值为原平台的分类体系，未做跨平台归一。 */
											category?: string | null;
											/** 地理位置描述，原文透传，格式随平台而异。 */
											location?: string | null;
											/** 点赞数。null 表示该平台或该接口不公开此数据，不等于 0。 */
											like_count?: number | null;
											/** 评论数。null 表示不公开，不等于 0。 */
											comment_count?: number | null;
											/** 分享/转发数。null 表示不公开，不等于 0。 */
											share_count?: number | null;
											/** 浏览/播放数。null 表示不公开，不等于 0。 */
											view_count?: number | null;
											/** 收藏数。null 表示不公开，不等于 0。 */
											collect_count?: number | null;
											/** 转发数（区别于引用转发）。null 表示不公开。 */
											repost_count?: number | null;
											/** 回复数，通常用于评论的子回复。null 表示不公开。 */
											reply_count?: number | null;
											/** 评价条数，用于商品/商家类能力。null 表示不公开，不等于 0。 */
											review_count?: number | null;
											/** 评分。**分制随平台而异**，同一行的 `rating_scale` 给出该平台满分 (多数是 5，Booking/豆瓣/爱奇艺/NAVER 是 10)。跨平台比较前必须先按 rating_scale 换算。直接比数字会得出反的结论。 */
											rating?: number | null;
											/** 上一列 `rating` 的满分。5 表示五星制、10 表示十分制。只在该行有 rating 时出现。 */
											rating_scale?: number | null;
											/** 参与评分的人数。null 表示不公开，不等于 0。 */
											rating_count?: number | null;
											/** 作者昵称（显示名）。 */
											author_name?: string | null;
											/** 作者头像图片链接（多数平台带签名、会过期）。 */
											author_avatar_url?: string | null;
											/** 作者用户名（@handle），通常可用于拼 URL。 */
											author_username?: string | null;
											/** 作者在原平台的唯一 ID。 */
											author_id?: string | null;
											/** 作者在原平台的主页链接。 */
											author_url?: string | null;
											/** 作者粉丝数。null 表示不公开。 */
											author_follower_count?: number | null;
											/** 名称。用于账号/商品/商家类能力，指该对象本身的名字。 */
											name?: string | null;
											/** 用户名（@handle）。 */
											username?: string | null;
											/** 显示名，可能与 username 不同。 */
											display_name?: string | null;
											/** 用户在原平台的唯一 ID。 */
											user_id?: string | null;
											/** 个人简介，账号自己填写的文本。可能含换行和 emoji。 */
											bio?: string | null;
											/** 头像图片链接。部分平台给的是带尺寸参数的 CDN 链接，可能有时效。 */
											avatar_url?: string | null;
											/** 粉丝数。null 表示不公开，不等于 0。 */
											follower_count?: number | null;
											/** 关注数。null 表示不公开，不等于 0。 */
											following_count?: number | null;
											/** 发布内容总数。null 表示不公开，不等于 0。 */
											post_count?: number | null;
											/** 是否为平台认证账号（蓝V等）。null 表示无法判定。 */
											is_verified?: boolean | null;
											/** 账号或商家填写的外链网址。 */
											website?: string | null;
											/** 图片链接。多图能力可能返回 image_urls 数组。 */
											image_url?: string | null;
											/** 图片链接数组，按平台展示顺序；没有图片时不出现这个字段。 */
											image_urls?: Array<EveryinfraJsonValue> | null;
											/** 图片链接数组，按平台展示顺序；没有图片时不出现这个字段。 */
											images?: Array<EveryinfraJsonValue> | null;
											/** 缩略图链接，分辨率低于 image_url。 */
											thumbnail_url?: string | null;
											/** 该条内容是否为视频。 */
											is_video?: boolean | null;
											/** 时长，单位秒。非视频/音频内容为 null。 */
											duration_seconds?: number | null;
											/** 时长，单位秒。 */
											duration_sec?: string | null;
											/** 最近发布的视频列表，每项是一个视频（标题、链接、播放数、时长等）；没有时不出现这个字段。 */
											recent_videos?: Array<EveryinfraJsonValue> | null;
											/** 价格数值，不含货币符号；币种见 currency。 */
											price?: number | null;
											/** 价格币种代码（如 CNY、USD）。price 存在但 currency 为 null 时不要假定币种。 */
											currency?: string | null;
											/** 详细地址，原文透传。 */
											address?: string | null;
											/** 城市名，用原平台的语言书写，未做中英归一。 */
											city?: string | null;
											/** 国家或地区。可能是全称也可能是 ISO 代码，取决于平台，未归一。 */
											country?: string | null;
											/** 联系电话，原文透传，未做号码格式归一。 */
											phone?: string | null;
											/** 联系邮箱，原文透传。 */
											email?: string | null;
											/** 联系邮箱列表（一条记录可能有多个），原文透传、去重。 */
											emails?: Array<EveryinfraJsonValue> | null;
											/** 商家对这条评价的公开回复，含正文（text）、回复人（author_name）和回复时间（posted_at）；没有回复时不出现这个字段。 */
											owner_response?: Record<
												string,
												EveryinfraJsonValue
											> | null;
									  }
							  )
							| null;
						/** Number of rows returned (list actions only) */
						count?: number | null;
						/** Present on actions that can be paged (catalog `pagination`). Send the same request with `page_token` set to this value for the next page; null on the last page. Opaque, tied to your account and this request, valid for 24 hours. */
						next_page_token?: string | null;
						/** Present on actions that can be paged (catalog `pagination`). */
						pagination?: {
							/** The page just returned, starting at 1 */
							page?: number | null;
							has_more?: boolean | null;
							/** Why there is no next page: `end_of_list` (nothing more) or `depth_limit` (the action's paging depth `max_rows` is reached). null while `has_more` is true. */
							stop_reason?: string | null;
						} | null;
						/** Present only when there are no results and we know why (e.g. `not_a_video`: the Xiaohongshu note is an image post; `video_unavailable`: Xiaohongshu is not showing that video right now; `note_unavailable`: Xiaohongshu is not showing that note right now; `shop_not_found`: the Taobao shop does not… */
						empty_reason?: {
							code?: string | null;
							message?: string | null;
						} | null;
						/** Present only when the main source did not answer the request. Responses answered by the main source don't include this key. Synchronous responses and job results carry the same object. `code` identifies the case, and `message` explains it in one sentence. For example, `code` is `backup_source`… */
						source_notice?: {
							code?: string | null;
							message?: string | null;
							/** Names of result fields that are empty for the reason given in `code`. Can be an empty array, which means no field is empty for this reason; see `message` for details. */
							missing_fields?: Array<string> | null;
						} | null;
						/** true = some fan-out targets failed, or (taobao.shop) page 1 returned at most its first 20 items */
						partial?: boolean | null;
						/** Targets that could not be fetched (present when partial) */
						missed?: Array<string> | null;
						/** Fan-out targets the source confirmed have nothing to return, with the reason (e.g. `no_comments` for a Xiaohongshu note without comments). Each is charged as one target. */
						empty_targets?: Array<{
							input?: string | null;
							/** Present only when there are no results and we know why (e.g. `not_a_video`: the Xiaohongshu note is an image post; `video_unavailable`: Xiaohongshu is not showing that video right now; `note_unavailable`: Xiaohongshu is not showing that note right now; `shop_not_found`: the Taobao shop does not… */
							empty_reason?: {
								code?: string | null;
								message?: string | null;
							} | null;
						}> | null;
						/** Only for instagram/persona: an AI-written read of the profile, the same object in the synchronous response and in GET /api/v1/jobs/{job_id}. `null` when it could not be generated; a key the model left empty is omitted. The profile in `results` is still complete. */
						persona?: {
							industry?: string | null;
							niche?: string | null;
							authenticity?: string | null;
							summary?: string | null;
						} | null;
						/** What this single call actually cost and why. */
						billing?: {
							/** false = refunded (empty result, or a result missing the core fields named in its capability's documentation) or unlimited account */
							charged?: boolean | null;
							/** Credits actually deducted (1 credit = USD 0.00001389) */
							credits?: number | null;
							/** Same amount converted to CNY at the current rate */
							cny?: number | null;
							/** Undiscounted price for this call */
							list_price_credits?: number | null;
							/** Platform tier unit price */
							tier_credits?: number | null;
							/** Number of units billed: targets for fan-out actions, tokens for captcha type `castle`, minutes for a per-minute action; absent means 1 */
							units?: number | null;
							/** Present for a per-minute action (catalog `price_per`): `tier_credits` is the price of one minute */
							price_per?: string | null;
							/** With `price_per`: minutes charged, the audio length rounded up (1 minute minimum) */
							billed_minutes?: number | null;
							/** With `price_per`: minutes charged before the audio length was known; the difference from `billed_minutes` is in `refunded_credits` */
							held_minutes?: number | null;
							/** With `price_per`: length of the audio in seconds */
							duration_sec?: number | null;
							/** Present only when a discount applied, e.g. 0.7 */
							discount_rate?: number | null;
							/** Present only when not charged */
							reason?: string | null;
							/** What this call cost, as a money envelope (USD in `display.USD`) */
							amount?: {
								credits?: number | null;
								base?: string | null;
								amount?: number | null;
								display?: Record<string, number> | null;
								per_1k?: Record<string, number> | null;
								rate_source?: string | null;
							} | null;
							/** What this call actually cost, in USD (0 when refunded or not charged; null when the outcome is still under review) */
							charged_usd?: number | null;
							/** Wallet balance (paid + bonus) right after this call settled, in USD; null if it could not be read. Full account summary: GET /api/v1/account */
							balance_after_usd?: number | null;
						} | null;
						/** Present only when this call's charge was returned: an empty result refunded in full (200), or a repeated async submission within the 5-minute window (202 with `replayed`). When a refund's outcome is unknown the response is a 503, not a 200 or 202. */
						refund?: {
							/** `succeeded` = returned to your balance; `not_applicable` = nothing was charged */
							status?: string | null;
							/** Credits returned to your balance */
							credits?: number | null;
						} | null;
						quota?: {
							remaining_cny?: number | null;
							remaining_credits?: number | null;
							/** Wallet balance after this call as a money envelope (USD in `display.USD`); null if it could not be read */
							remaining?: {
								credits?: number | null;
								base?: string | null;
								amount?: number | null;
								display?: Record<string, number> | null;
								per_1k?: Record<string, number> | null;
								rate_source?: string | null;
							} | null;
						} | null;
						/** Present on every synchronous success except for the sync-only batch actions (see POST /api/v1/social). It reminds you the same request can be sent with {"mode":"async"} in the body to get 202 + job_id immediately instead of waiting — poll GET /api/v1/jobs/{job_id}. */
						async_hint?: string | null;
				  }
				| {
						/** Request id — the same value as the `X-Request-Id` header and, on errors, `error.request_id`. Quote it when reporting a problem. */
						id?: string | null;
						platform?: string | null;
						action?: string | null;
						/** `running` for a new job; `succeeded` when the result was ready at submission (the first GET of poll_url returns it). A replayed submission (`replayed: true`) reports that job's current status. */
						status?: string | null;
						job_id?: string | null;
						/** GET this until status is succeeded or failed */
						poll_url?: string | null;
						/** Present (true) when this request matched an earlier async submission — same `Idempotency-Key`, or no key and the same parameters within the same 5-minute window — and returns that job instead of starting and charging a new one. A job that failed and was refunded (or never charged) is not… */
						replayed?: boolean | null;
						/** What this single call actually cost and why. */
						billing?: {
							/** false = refunded (empty result, or a result missing the core fields named in its capability's documentation) or unlimited account */
							charged?: boolean | null;
							/** Credits actually deducted (1 credit = USD 0.00001389) */
							credits?: number | null;
							/** Same amount converted to CNY at the current rate */
							cny?: number | null;
							/** Undiscounted price for this call */
							list_price_credits?: number | null;
							/** Platform tier unit price */
							tier_credits?: number | null;
							/** Number of units billed: targets for fan-out actions, tokens for captcha type `castle`, minutes for a per-minute action; absent means 1 */
							units?: number | null;
							/** Present for a per-minute action (catalog `price_per`): `tier_credits` is the price of one minute */
							price_per?: string | null;
							/** With `price_per`: minutes charged, the audio length rounded up (1 minute minimum) */
							billed_minutes?: number | null;
							/** With `price_per`: minutes charged before the audio length was known; the difference from `billed_minutes` is in `refunded_credits` */
							held_minutes?: number | null;
							/** With `price_per`: length of the audio in seconds */
							duration_sec?: number | null;
							/** Present only when a discount applied, e.g. 0.7 */
							discount_rate?: number | null;
							/** Present only when not charged */
							reason?: string | null;
							/** What this call cost, as a money envelope (USD in `display.USD`) */
							amount?: {
								credits?: number | null;
								base?: string | null;
								amount?: number | null;
								display?: Record<string, number> | null;
								per_1k?: Record<string, number> | null;
								rate_source?: string | null;
							} | null;
							/** What this call actually cost, in USD (0 when refunded or not charged; null when the outcome is still under review) */
							charged_usd?: number | null;
							/** Wallet balance (paid + bonus) right after this call settled, in USD; null if it could not be read. Full account summary: GET /api/v1/account */
							balance_after_usd?: number | null;
						} | null;
						/** Present only when this call's charge was returned: an empty result refunded in full (200), or a repeated async submission within the 5-minute window (202 with `replayed`). When a refund's outcome is unknown the response is a 503, not a 200 or 202. */
						refund?: {
							/** `succeeded` = returned to your balance; `not_applicable` = nothing was charged */
							status?: string | null;
							/** Credits returned to your balance */
							credits?: number | null;
						} | null;
						quota?: {
							remaining_cny?: number | null;
							remaining_credits?: number | null;
							/** Wallet balance after this call as a money envelope (USD in `display.USD`); null if it could not be read */
							remaining?: {
								credits?: number | null;
								base?: string | null;
								amount?: number | null;
								display?: Record<string, number> | null;
								per_1k?: Record<string, number> | null;
								rate_source?: string | null;
							} | null;
						} | null;
				  }
		  )
		| { ok: true; status: number; body?: unknown };
	'data.getAvailability': {
		object?: string | null;
		checked_at?: string | null;
		/** true = an older snapshot served while a refresh failed */
		stale?: boolean | null;
		/** Present when `action` is omitted */
		capabilities?: Array<{
			platform?: string | null;
			action?: string | null;
			/** Same statement as the catalog `supply_note`, plus what recent calls show: `unavailable` = temporarily unavailable while we restore it (calls are refused with 503 `unavailable`, error.reason `temporarily_unavailable`, and Retry-After; not charged), or recent calls could not be served (failed… */
			supply?: string | null;
			/** State over the last 24 hours, read with `level`: `operational`; `degraded` = some recent calls are failing; `down` = recent calls are failing; `paused` = temporarily unavailable while we restore it (failed calls are not charged) */
			status?: string | null;
			/** Why, when `status` is not `operational`: `source_unavailable` = the data source is temporarily unavailable; `timeout` = calls are timing out; `paused` = paused; `empty_results` = calls mostly return no results; `other`; null when operational */
			cause?: string | null;
			/** `normal` = working normally; no health percent for that period */
			level?: string | null;
			/** Health in percent; null when the level is `normal` */
			score_24h?: number | null;
			/** Average time (ms); null when the level is `normal` */
			avg_ms_24h?: number | null;
			/** 24 hourly UTC buckets, oldest first; the last is partial */
			hourly_24h?: Array<{
				start?: string | null;
				/** `normal` = working normally; no health percent for that period */
				level?: string | null;
				/** Health in percent; null when the level is `normal` */
				score?: number | null;
				/** Average time (ms); null when the level is `normal` */
				avg_ms?: number | null;
				partial?: boolean | null;
			}> | null;
			/** 30 daily UTC buckets, oldest first; the last is partial */
			daily_30d?: Array<{
				start?: string | null;
				/** `normal` = working normally; no health percent for that period */
				level?: string | null;
				/** Health in percent; null when the level is `normal` */
				score?: number | null;
				/** Average time (ms); null when the level is `normal` */
				avg_ms?: number | null;
				partial?: boolean | null;
			}> | null;
		}> | null;
		/** Present when `action` is omitted: the platform as a whole; scores are health in percent */
		overall?: {
			/** `normal` = working normally; no health percent for that period */
			level?: string | null;
			/** `partial_outage` = some capabilities are degraded or down; `major_outage` = all of them are down; `paused` = all of them are paused */
			status?: string | null;
			/** Health in percent; null when the level is `normal` */
			score_24h?: number | null;
			/** 30 daily UTC buckets, oldest first; the last is partial */
			daily_30d?: Array<{
				start?: string | null;
				/** `normal` = working normally; no health percent for that period */
				level?: string | null;
				/** Health in percent; null when the level is `normal` */
				score?: number | null;
				partial?: boolean | null;
			}> | null;
		} | null;
		platform?: string | null;
		action?: string | null;
		/** Same statement as the catalog `supply_note`, plus what recent calls show: `unavailable` = temporarily unavailable while we restore it (calls are refused with 503 `unavailable`, error.reason `temporarily_unavailable`, and Retry-After; not charged), or recent calls could not be served (failed… */
		supply?: string | null;
		/** State over the last 24 hours, read with `level`: `operational`; `degraded` = some recent calls are failing; `down` = recent calls are failing; `paused` = temporarily unavailable while we restore it (failed calls are not charged) */
		status?: string | null;
		/** Why, when `status` is not `operational`: `source_unavailable` = the data source is temporarily unavailable; `timeout` = calls are timing out; `paused` = paused; `empty_results` = calls mostly return no results; `other`; null when operational */
		cause?: string | null;
		/** `normal` = working normally; no health percent for that period */
		level?: string | null;
		/** Health in percent; null when the level is `normal` */
		score_24h?: number | null;
		/** Average time (ms); null when the level is `normal` */
		avg_ms_24h?: number | null;
		/** 24 hourly UTC buckets, oldest first; the last is partial */
		hourly_24h?: Array<{
			start?: string | null;
			/** `normal` = working normally; no health percent for that period */
			level?: string | null;
			/** Health in percent; null when the level is `normal` */
			score?: number | null;
			/** Average time (ms); null when the level is `normal` */
			avg_ms?: number | null;
			partial?: boolean | null;
		}> | null;
		/** 30 daily UTC buckets, oldest first; the last is partial */
		daily_30d?: Array<{
			start?: string | null;
			/** `normal` = working normally; no health percent for that period */
			level?: string | null;
			/** Health in percent; null when the level is `normal` */
			score?: number | null;
			/** Average time (ms); null when the level is `normal` */
			avg_ms?: number | null;
			partial?: boolean | null;
		}> | null;
	};
	'data.listCapabilities': {
		platforms?: Array<string> | null;
		capabilities?: Array<{
			platform?: string | null;
			action?: string | null;
			/** 面向人的能力名称；请求仍传 action 机器键 */
			action_label?: string | null;
			required_params?: Array<string> | null;
			/** Absent when the action takes no optional params */
			optional_params?: Array<string> | null;
			mode?: string | null;
			cost_credits?: number | null;
			price_cny?: number | null;
			/** Price per call in USD (`cost_credits` converted exactly); `billed_by` and `rows_per_unit` actions multiply it; per unit with `price_per` */
			price_usd?: number | null;
			/** Present when the price is per block of rows: a call is billed one `cost_credits` for every block of this many rows it asks for (`limit`), and blocks it does not fill are not charged. Omitting `limit` asks for `default_limit` rows. */
			rows_per_unit?: number | null;
			/** Present when the price is per minute of audio instead of per call: a call is billed one `cost_credits` for every started minute of the audio it returns a transcript for (1 minute minimum). */
			price_per?: string | null;
			/** Present with `price_per`: the audio length, in seconds, charged up front on a sync call (`sync`) and on an async job (`async`). Without your own `max_duration_sec`, both accept audio up to the `async` length; a sync call charges the minutes past `sync` when the length is known. Audio longer than… */
			max_duration_sec?: {
				sync?: number | null;
				async?: number | null;
			} | null;
			/** Present when the price is per array element: the parameter whose elements are counted (e.g. `usernames`). A call is billed one `cost_credits` for every element in that array. */
			billed_by?: string | null;
			/** Present when some empty results of this action are charged: a call that returns no rows with one of these `empty_reason.code` values is charged as one call. Absent = empty results are not charged. */
			charged_empty_reasons?: Array<string> | null;
			/** false = this capability cannot be ordered right now. */
			available?: boolean | null;
			/** Present when some declared response fields are temporarily not returned: which fields come back for now. */
			field_note?: string | null;
			/** Present only on temporarily unavailable capabilities, when a per-account daily cap is enabled, or when a capability may be temporarily unavailable at peak times: what the restriction is and how it is billed. */
			supply_note?: string | null;
			/** Public merchandising groups for this existing capability. These IDs do not replace platform or the API-key scope. */
			market_products?: Array<{
				id?: string | null;
				title?: string | null;
			}> | null;
			returns_list?: boolean | null;
			param_meanings?: Record<
				string,
				{
					description?: string | null;
					allowed_values?: Array<string> | null;
					/** JSON type to send. `array` = a JSON array (most also accept a single string). */
					type?: string | null;
					/** `date` = YYYY-MM-DD; `uri` = a full link (some actions also accept the bare ID, see description). */
					format?: string | null;
				}
			> | null;
			response_fields?: Array<string> | null;
			platform_field_meanings?: Record<string, string> | null;
			/** Rows fetched when you omit `limit` */
			default_limit?: number | null;
			/** `limit` must not exceed this. With `rows_per_unit`, a larger `limit` is billed per block of rows (see `rows_per_unit`). */
			max_limit?: number | null;
			/** Present when a `limit` above `max_limit` is accepted and capped at `max_limit` instead of rejected with 422 (actions whose limit was lowered). */
			limit_over_max?: string | null;
			/** Rows per page. When `limit` is set, the response returns whole pages instead of cutting to `limit`, so it can exceed `limit` by less than one page. */
			whole_pages_of?: number | null;
			/** Page-based action: each call returns one page of this many rows (fewer on the last page; at most this many when `page_size_varies` is true). When the action also has `pagination`, pass the response's top-level `next_page_token` as `page_token` for the next page; each page is one call. Such… */
			page_size?: number | null;
			/** Present (true) when the number of rows varies from page to page: a page holds at most `page_size` rows and a short page is not the end. Keep paging while `next_page_token` is set. */
			page_size_varies?: boolean | null;
			/** Present on list actions that can be paged: send `next_page_token` back as `page_token`. */
			pagination?: {
				page_token?: boolean | null;
				token_ttl_hours?: number | null;
				/** How deep the action can be paged */
				max_rows?: number | null;
				/** Deeper pages must be requested with mode=async (422 async_required) */
				sync_max_rows?: number | null;
			} | null;
			/** Present (true) on page-based actions: `limit` is accepted for compatibility and has no effect. */
			limit_ignored?: boolean | null;
		}> | null;
	};
	'data.listFields': {
		items?: Array<Record<string, EveryinfraJsonValue>> | null;
	};
	'jobs.get': {
		/** Request id — the same value as the `X-Request-Id` header and, on errors, `error.request_id`. Quote it when reporting a problem. */
		id?: string | null;
		job_id?: string | null;
		/** Keep polling while `submitting`, `running` or `finalizing`. Stop at `succeeded` or `failed`. `submit_unknown`: we could not confirm the submission — do **not** resubmit; read `next_action` and poll again later. */
		status?: string | null;
		/** Present when status is succeeded */
		platform?: string | null;
		/** Present when status is succeeded */
		action?: string | null;
		/** Present when status is succeeded — an array for list actions, one object for single-object actions (catalog `returns_list`) */
		results?:
			| (
					| Array<Record<string, EveryinfraJsonValue>>
					| Record<string, EveryinfraJsonValue>
			  )
			| null;
		/** Rows in `results` (list actions, succeeded) */
		count?: number | null;
		/** Present only when there are no results and we know why (e.g. `not_a_video`: the Xiaohongshu note is an image post; `video_unavailable`: Xiaohongshu is not showing that video right now; `note_unavailable`: Xiaohongshu is not showing that note right now; `shop_not_found`: the Taobao shop does not… */
		empty_reason?: {
			code?: string | null;
			message?: string | null;
		} | null;
		/** Present only when the main source did not answer the request. Responses answered by the main source don't include this key. Synchronous responses and job results carry the same object. `code` identifies the case, and `message` explains it in one sentence. For example, `code` is `backup_source`… */
		source_notice?: {
			code?: string | null;
			message?: string | null;
			/** Names of result fields that are empty for the reason given in `code`. Can be an empty array, which means no field is empty for this reason; see `message` for details. */
			missing_fields?: Array<string> | null;
		} | null;
		/** true = (taobao.shop) page 1 returned at most its first 20 items */
		partial?: boolean | null;
		/** Only for instagram/persona: an AI-written read of the profile, the same object in the synchronous response and in GET /api/v1/jobs/{job_id}. `null` when it could not be generated; a key the model left empty is omitted. The profile in `results` is still complete. */
		persona?: {
			industry?: string | null;
			niche?: string | null;
			authenticity?: string | null;
			summary?: string | null;
		} | null;
		/** Present on actions that can be paged (catalog `pagination`). Send the same request with `page_token` set to this value for the next page; null on the last page. Opaque, tied to your account and this request, valid for 24 hours. */
		next_page_token?: string | null;
		/** Present on actions that can be paged (catalog `pagination`). */
		pagination?: {
			/** The page just returned, starting at 1 */
			page?: number | null;
			has_more?: boolean | null;
			/** Why there is no next page: `end_of_list` (nothing more) or `depth_limit` (the action's paging depth `max_rows` is reached). null while `has_more` is true. */
			stop_reason?: string | null;
		} | null;
		/** Whether the job's charge stands */
		billing_state?: string | null;
		/** `refunded` once a failed or empty job, or a job whose result lacked the core fields named in its capability's documentation, was refunded; `partially_refunded` when blocks of a `rows_per_unit` action were not filled; `unknown` while unconfirmed */
		refund_state?: string | null;
		/** Present when partially_refunded */
		refunded_credits?: number | null;
		/** Present when partially_refunded */
		billed_units?: number | null;
		/** Present when partially_refunded */
		requested_units?: number | null;
		/** Present when partially_refunded */
		rows_per_unit?: number | null;
		/** Present once a job of a per-minute action (catalog `price_per`) is settled */
		price_per?: string | null;
		/** With `price_per`: minutes charged, the audio length rounded up */
		billed_minutes?: number | null;
		/** With `price_per`: minutes charged at submission; the difference from `billed_minutes` was refunded */
		held_minutes?: number | null;
		/** With `price_per`: length of the audio in seconds */
		duration_sec?: number | null;
		/** Present when status is submit_unknown */
		submission_outcome?: string | null;
		/** Present when status is submit_unknown: what to do (never resubmit) */
		next_action?: string | null;
		/** Present when status is failed */
		error?: {
			code?: string | null;
			message?: string | null;
			reason?: string | null;
			/** false once refunded; null while unconfirmed */
			charged?: boolean | null;
			/** Seconds; set when capacity ran out or the capability is temporarily unavailable */
			retry_after?: number | null;
		} | null;
	};
	'keys.getUsage': {
		object?: string | null;
		key_id?: string | null;
		/** The window used, 1 to 90 */
		days?: number | null;
		calls?: number | null;
		/** Calls that succeeded, those that returned nothing included */
		succeeded?: number | null;
		failed?: number | null;
		/** succeeded / calls, 0 to 1; null without calls */
		success_rate?: number | null;
		/** Charged for this key's calls in the window */
		spend?: {
			base?: string | null;
			amount?: number | null;
		} | null;
		/** Last call in the window; null without one */
		last_used_at?: string | null;
		/** The key's alert thresholds reached in the window; empty when none are, or alerts are off for this key */
		alerts?: Array<{
			code?: string | null;
			/** Calls in the window (a number) for usage_threshold_reached; spend in the window (an amount envelope) for spend_threshold_reached */
			value?: EveryinfraJsonValue | null;
			/** The key's threshold, in the same form as `value` */
			threshold?: EveryinfraJsonValue | null;
		}> | null;
		as_of?: string | null;
	};
	'keys.list': {
		keys?: Array<{
			key_id?: string | null;
			name?: string | null;
			prefix?: string | null;
			status?: string | null;
			scope_mode?: string | null;
			account_scopes?: Array<string> | null;
			effective_rpm_limit?: number | null;
			/** Amount envelope; `base` is USD. */
			spend_limit?: {
				base?: string | null;
				amount?: number | null;
			} | null;
			/** Amount envelope; `base` is USD. */
			spent?: {
				base?: string | null;
				amount?: number | null;
			} | null;
			/** Amount envelope; `base` is USD. */
			spend_limit_remaining?: {
				base?: string | null;
				amount?: number | null;
			} | null;
			accessed_at?: string | null;
		}> | null;
	};
	'market.estimate':
		| {
				object?: string | null;
				offering_id?: string | null;
				mode?: string | null;
				status?: string | null;
				/** Units of the offering's estimate basis; rows when the basis unit is `row` */
				units?: number | null;
				/** Only for actions billed per block of rows (catalog `rows_per_unit`, e.g. AliExpress search: 50) */
				rows_per_unit?: number | null;
				/** Calls charged for `units` rows: ceil(units / rows_per_unit) */
				billed_units?: number | null;
				batch_size?: number | null;
				quantity?: Record<string, EveryinfraJsonValue> | null;
				unit_amount?: Record<string, EveryinfraJsonValue> | null;
				total?: Record<string, EveryinfraJsonValue> | null;
				budget?: Record<string, EveryinfraJsonValue> | null;
				remaining?: Record<string, EveryinfraJsonValue> | null;
				budget_source?: string | null;
				pricing_scope?: string | null;
				binding?: boolean | null;
				issued_at?: string | null;
				valid_until?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'market.getOffering': {
		object?: string | null;
		family?: Record<string, EveryinfraJsonValue> | null;
		product?: Record<string, EveryinfraJsonValue> | null;
		offering?: Record<string, EveryinfraJsonValue> | null;
	};
	'market.getProduct': {
		object?: string | null;
		family?: Record<string, EveryinfraJsonValue> | null;
		product?: Record<string, EveryinfraJsonValue> | null;
	};
	'market.list': {
		object?: string | null;
		name?: Record<string, string> | null;
		contract?: Record<string, EveryinfraJsonValue> | null;
		families?: Array<{
			family?: string | null;
			title?: string | null;
			lifecycle?: string | null;
			availability?: string | null;
			products?: Array<Record<string, EveryinfraJsonValue>> | null;
		}> | null;
		summary?: Record<string, EveryinfraJsonValue> | null;
	};
	'market.quote':
		| {
				object?: string | null;
				offering_id?: string | null;
				status?: string | null;
				pricing_model?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'models.list': {
		object?: string | null;
		default_model?: string | null;
		data?: Array<{
			id?: string | null;
			object?: string | null;
			owned_by?: string | null;
		}> | null;
	};
	'search.listTools': {
		object?: string | null;
		unit_price_cny?: number | null;
		/** One entry per tool: what it does, its params and its price. */
		tools?: Array<Record<string, EveryinfraJsonValue>> | null;
	};
	'search.run':
		| {
				/** Request id — the same value as the `X-Request-Id` header and, on errors, `error.request_id`. Quote it when reporting a problem. */
				id?: string | null;
				tool?: string | null;
				/** Normalised hits. `harvest` returns the raw structured rows instead (optionally projected via its `fields` param). */
				results?: Array<{
					title?: string | null;
					url?: string | null;
					snippet?: string | null;
					published?: string | null;
					/** Full or excerpted page text, when the tool returns it. */
					content?: string | null;
					/** `places` only. */
					address?: string | null;
					/** `places` only. */
					latitude?: number | null;
					/** `places` only. */
					longitude?: number | null;
					/** `places` only: main business type. */
					category?: string | null;
					/** `places` only. */
					categories?: Array<string> | null;
					/** `places` only. */
					phone?: string | null;
					/** `places` only: the business's own site. */
					website?: string | null;
					/** `places` only: weekday → hours text. */
					opening_hours?: Record<string, EveryinfraJsonValue> | null;
					/** `places` only. */
					thumbnail_url?: string | null;
					/** `places` only: Google Maps place ID. */
					place_id?: string | null;
					/** `places` and `shopping`. */
					rating?: number | null;
					/** `places` and `shopping`. */
					rating_count?: number | null;
					/** `shopping` only: price text as listed, with currency. */
					price?: string | null;
					/** `shopping` only: store selling the item. */
					merchant?: string | null;
					/** `shopping` only. */
					image_url?: string | null;
					/** `shopping` only. */
					product_id?: string | null;
					/** `shopping` only, when listed. */
					delivery?: string | null;
				}> | null;
				/** Present only for tools that return one. */
				answer?: string | null;
				/** `web` only, when `location` was sent: whether it was applied. It works at country level only. */
				location?: {
					requested?: string | null;
					applied?: boolean | null;
					/** Two-letter country code. */
					country?: string | null;
					note?: string | null;
				} | null;
				/** What this single call actually cost and why. */
				billing?: {
					/** false = refunded (empty result, or a result missing the core fields named in its capability's documentation) or unlimited account */
					charged?: boolean | null;
					/** Credits actually deducted (1 credit = USD 0.00001389) */
					credits?: number | null;
					/** Same amount converted to CNY at the current rate */
					cny?: number | null;
					/** Undiscounted price for this call */
					list_price_credits?: number | null;
					/** Platform tier unit price */
					tier_credits?: number | null;
					/** Number of units billed: targets for fan-out actions, tokens for captcha type `castle`, minutes for a per-minute action; absent means 1 */
					units?: number | null;
					/** Present for a per-minute action (catalog `price_per`): `tier_credits` is the price of one minute */
					price_per?: string | null;
					/** With `price_per`: minutes charged, the audio length rounded up (1 minute minimum) */
					billed_minutes?: number | null;
					/** With `price_per`: minutes charged before the audio length was known; the difference from `billed_minutes` is in `refunded_credits` */
					held_minutes?: number | null;
					/** With `price_per`: length of the audio in seconds */
					duration_sec?: number | null;
					/** Present only when a discount applied, e.g. 0.7 */
					discount_rate?: number | null;
					/** Present only when not charged */
					reason?: string | null;
					/** What this call cost, as a money envelope (USD in `display.USD`) */
					amount?: {
						credits?: number | null;
						base?: string | null;
						amount?: number | null;
						display?: Record<string, number> | null;
						per_1k?: Record<string, number> | null;
						rate_source?: string | null;
					} | null;
					/** What this call actually cost, in USD (0 when refunded or not charged; null when the outcome is still under review) */
					charged_usd?: number | null;
					/** Wallet balance (paid + bonus) right after this call settled, in USD; null if it could not be read. Full account summary: GET /api/v1/account */
					balance_after_usd?: number | null;
				} | null;
				/** Present only when this call's charge was returned: an empty result refunded in full (200), or a repeated async submission within the 5-minute window (202 with `replayed`). When a refund's outcome is unknown the response is a 503, not a 200 or 202. */
				refund?: {
					/** `succeeded` = returned to your balance; `not_applicable` = nothing was charged */
					status?: string | null;
					/** Credits returned to your balance */
					credits?: number | null;
				} | null;
				quota?: {
					remaining_cny?: number | null;
					remaining_credits?: number | null;
					/** Wallet balance after this call as a money envelope (USD in `display.USD`); null if it could not be read */
					remaining?: {
						credits?: number | null;
						base?: string | null;
						amount?: number | null;
						display?: Record<string, number> | null;
						per_1k?: Record<string, number> | null;
						rate_source?: string | null;
					} | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tickets.create':
		| {
				object?: string | null;
				/** The ticket number (#N in the console and in emails) */
				ticket_id?: number | null;
				/** The ticket in the console, for the account owner */
				url?: string | null;
				subject?: string | null;
				status?: string | null;
				status_text?: string | null;
				/** Support asked the account owner to confirm the problem is solved */
				resolution_pending?: boolean | null;
				/** The ticket's category as support files it */
				category?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				last_message?: {
					from?: string | null;
					at?: string | null;
				} | null;
				/** What happens next and what to do, in one sentence */
				next_step?: string | null;
				support_hours?: string | null;
				/** What this key sent when opening it */
				submitted?: {
					via?: string | null;
					category?: string | null;
					request_id?: string | null;
					/** Whether that request_id is a call of this account */
					request_found?: boolean | null;
					job_id?: string | null;
					/** Whether that job_id is a job of this account */
					job_found?: boolean | null;
					contact_email?: string | null;
				} | null;
				/** true when a retry returned the ticket opened earlier */
				replayed?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tickets.get': {
		object?: string | null;
		/** The ticket number (#N in the console and in emails) */
		ticket_id?: number | null;
		/** The ticket in the console, for the account owner */
		url?: string | null;
		subject?: string | null;
		status?: string | null;
		status_text?: string | null;
		/** Support asked the account owner to confirm the problem is solved */
		resolution_pending?: boolean | null;
		/** The ticket's category as support files it */
		category?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		last_message?: {
			from?: string | null;
			at?: string | null;
		} | null;
		/** What happens next and what to do, in one sentence */
		next_step?: string | null;
		support_hours?: string | null;
		/** What this key sent when opening it */
		submitted?: {
			via?: string | null;
			category?: string | null;
			request_id?: string | null;
			/** Whether that request_id is a call of this account */
			request_found?: boolean | null;
			job_id?: string | null;
			/** Whether that job_id is a job of this account */
			job_found?: boolean | null;
			contact_email?: string | null;
		} | null;
		/** Up to the latest 100 messages, oldest first */
		messages?: Array<{
			id?: number | null;
			from?: string | null;
			text?: string | null;
			created_at?: string | null;
		}> | null;
		messages_truncated?: boolean | null;
	};
	'webhooks.delete':
		| {
				deleted?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'webhooks.get': Record<string, EveryinfraJsonValue>;
	'webhooks.listDeliveries': Record<string, EveryinfraJsonValue>;
	'webhooks.sendTest':
		| Record<string, EveryinfraJsonValue>
		| { ok: true; status: number; body?: unknown };
};
