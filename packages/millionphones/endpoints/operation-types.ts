// Generated from Millionphones's OpenAPI spec (https://millionphones.com/v1/openapi.json,
// fetched 2026-12-12); millionphones-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type MillionphonesJsonValue =
	| null
	| boolean
	| number
	| string
	| MillionphonesJsonValue[]
	| { [key: string]: MillionphonesJsonValue | undefined };

export const MILLIONPHONES_OPERATION_IDS = [
	'companies.find',
	'credits.getBalance',
	'emails.find',
	'emails.verify',
	'people.count',
	'people.enrich',
	'people.listFilters',
	'people.saveSearch',
	'people.search',
	'phones.find',
	'phones.submitFeedback',
	'phones.verify',
	'tables.addRows',
	'tables.create',
	'tables.delete',
	'tables.deleteByName',
	'tables.get',
	'tables.list',
	'tables.startEnrichment',
] as const;

export type MillionphonesOperationId =
	(typeof MILLIONPHONES_OPERATION_IDS)[number];

export type MillionphonesOperationInputs = {
	'companies.find': {
		/** Company name. Repeat for several (up to 25). */
		name?: string | Array<string>;
		/** Company website domain; URLs are fine. Repeat or comma-separate for several (up to 100). */
		domain?: string | Array<string>;
	};
	'credits.getBalance': Record<string, never>;
	'emails.find': {
		/** Social profile URL or slug (e.g. "williamhgates"). Sales Navigator lead URLs and profile-ID URLs are accepted too, exactly as copied — they are case-sensitive. */
		social_url: string;
	};
	'emails.verify': {
		/** Email address to verify */
		email: string;
	};
	'people.count': {
		/** Industry name. Repeat the param for multiple (OR), e.g. `?industry=Fintech&industry=SaaS`. Partial/fuzzy names resolve when unambiguous. Valid values from `/v1/search/filters`. */
		industry?: string | Array<string>;
		/** Seniority level name, e.g. `C-Level`. Repeat the param for multiple (OR). Valid values from `/v1/search/filters`. */
		seniority?: string | Array<string>;
		/** Department name, e.g. `Engineering`. Repeat the param for multiple (OR). Valid values from `/v1/search/filters`. */
		department?: string | Array<string>;
		/** Country name or ISO-3166 alpha-2 code, e.g. `United States` or `US`. Repeat the param for multiple (OR). */
		country?: string | Array<string>;
		/** Company size bucket label, e.g. `11-50`. Repeat the param for multiple (OR). Valid values from `/v1/search/filters`. */
		size?: string | Array<string>;
		/** Company website domains to restrict to, e.g. `acme.com`. Repeat the param or comma-separate, up to 100. URLs are accepted (`https://www.acme.com/about` → `acme.com`). A company matches by its website or its email domain. A domain that matches no company is retried one level up and then at its… */
		company_domains?: string | Array<string>;
	};
	'people.enrich': {
		/** The `person_id` from an earlier /v1/person or /v1/search/people result. Use it alone. */
		person_id?: string;
		/** LinkedIn profile URL or slug. Sales Navigator lead URLs and profile-ID URLs are accepted too, exactly as copied — they are case-sensitive. */
		linkedin_url?: string;
		/** First name (with last_name and a company). */
		first_name?: string;
		/** Last name (with first_name and a company). */
		last_name?: string;
		/** Company website domain, e.g. `gatesfoundation.org`. Matches by website or email domain. */
		company_domain?: string;
		/** Company name, when you have no domain. Every company with that name is searched. */
		company?: string;
		/** Return the phone number. Default true. */
		phone?: boolean;
		/** Return the work email. Default true. */
		email?: boolean;
		/** Phone from the highest-confidence source only: lower coverage. Default false. */
		verified_only?: boolean;
	};
	'people.listFilters': Record<string, never>;
	'people.saveSearch': {
		/** Target table NAME. Existing → append; new → created. Omit to auto-create "MCP_Search_<timestamp>". */
		table?: string;
		industry?: Array<string>;
		seniority?: Array<string>;
		department?: Array<string>;
		country?: Array<string>;
		size?: Array<string>;
		/** Company website domains to restrict to (up to 100), same rules as `company_domains` on `/v1/search/people`: matches by website or email domain, a miss retries one level up and then the main domain. */
		company_domains?: Array<string>;
		/** Which profiles to save first when there are more matches than `limit`: `seniority` (with `direction`). Omit for the default order. */
		sort?: 'seniority';
		/** `desc` (default, most senior first) or `asc`. Only with `sort`. */
		direction?: 'asc' | 'desc';
		/** Max profiles to save this call (clamped to 10000 and to remaining capacity). Omit to save as many as fit. */
		limit?: number;
	};
	'people.search': {
		/** Industry name. Repeat the param for multiple (OR), e.g. `?industry=Fintech&industry=SaaS`. Partial/fuzzy names resolve when unambiguous. Valid values from `/v1/search/filters`. */
		industry?: string | Array<string>;
		/** Seniority level name, e.g. `C-Level`. Repeat the param for multiple (OR). Valid values from `/v1/search/filters`. */
		seniority?: string | Array<string>;
		/** Department name, e.g. `Engineering`. Repeat the param for multiple (OR). Valid values from `/v1/search/filters`. */
		department?: string | Array<string>;
		/** Country name or ISO-3166 alpha-2 code, e.g. `United States` or `US`. Repeat the param for multiple (OR). */
		country?: string | Array<string>;
		/** Company size bucket label, e.g. `11-50`. Repeat the param for multiple (OR). Valid values from `/v1/search/filters`. */
		size?: string | Array<string>;
		/** Company website domains to restrict to, e.g. `acme.com`. Repeat the param or comma-separate, up to 100. URLs are accepted (`https://www.acme.com/about` → `acme.com`). A company matches by its website or its email domain. A domain that matches no company is retried one level up and then at its… */
		company_domains?: string | Array<string>;
		/** Opaque pagination cursor from a prior response's `next_cursor`. Omit for the first page. */
		cursor?: string;
		/** Results per page (1..100). Default 50. */
		page_size?: number;
		/** Result order. Supported: `seniority` (Founder, Owner, C-Level, VP, Head, Director, Manager, … with `direction=desc`). Omit for the default order. Use with `company_domains` to get the most senior people at each account first. */
		sort?: 'seniority';
		/** `desc` (default, most senior first) or `asc`. Only with `sort`. */
		direction?: 'asc' | 'desc';
	};
	'phones.find': {
		/** Social profile URL or slug (e.g. "williamhgates"). Sales Navigator lead URLs and profile-ID URLs are accepted too, exactly as copied — they are case-sensitive. The preferred identifier: when present, the name, `company_domain` and `person_id` parameters are ignored. Required unless you identify… */
		social_url?: string;
		/** First name (with last_name and company_domain), when you have no profile URL. */
		first_name?: string;
		/** Last name (with first_name and company_domain). */
		last_name?: string;
		/** Company website domain, e.g. `gatesfoundation.org`. Matches by website or email domain. */
		company_domain?: string;
		/** The `person_id` of a candidate from an earlier answer, or from /v1/person or /v1/search/people. Use it alone. */
		person_id?: string;
		/** If "true", only return highest-confidence phones. If omitted or "false" (default), includes community-tier data. */
		verifiedOnly?: boolean;
		/** A phone number you already hold for this profile and want to improve on. Compared digit-for-digit, any formatting; at least 7 digits. The lookup looks for a different number, adds `existing_phone_status` to the response, and excludes this number from `phone_numbers`. Free unless a different… */
		existing_phone?: string;
	};
	'phones.submitFeedback': {
		/** Social profile URL or slug (e.g. "williamhgates"). Sales Navigator lead URLs and profile-ID URLs are accepted too, exactly as copied — they are case-sensitive. Required unless `person_id` is sent. */
		social_url?: string;
		/** The `person_id` of the person, from /v1/person, /v1/phone or /v1/search/people. Required unless `social_url` is sent. */
		person_id?: string;
		/** The number the feedback is about, in any formatting; at least 7 digits. */
		phone_number: string;
		/** Positive: "good" = the number reaches this person. Negative: "wrong_person" = it reaches someone else, "same_name_different_person" = it reaches someone with the same name who is not this person, "family" = it reaches a relative of this person, "disconnected" = it does not connect. */
		feedback:
			| 'good'
			| 'wrong_person'
			| 'same_name_different_person'
			| 'family'
			| 'disconnected';
	};
	'phones.verify': {
		/** Social profile URL or slug (e.g. "williamhgates"). Sales Navigator lead URLs and profile-ID URLs are accepted too, exactly as copied — they are case-sensitive. */
		social_url: string;
		/** Phone number to verify (e.g. "+1-555-123-4567") */
		phone_number: string;
	};
	'tables.addRows': {
		id: string;
		/** LinkedIn profile URLs or slugs. Sales Navigator lead URLs and profile-ID URLs are accepted too, exactly as copied — they are case-sensitive. */
		social_urls: Array<string>;
	};
	'tables.create': {
		name: string;
	};
	'tables.delete': {
		id: string;
	};
	'tables.deleteByName': {
		/** Exact table name (must be unique within your account). */
		name: string;
	};
	'tables.get': {
		id: string;
		/** Pass the previous response's `next_cursor`. Omit for the first page. */
		cursor?: string;
		/** Rows per page (1..100). Default 50. */
		page_size?: number;
	};
	'tables.list': Record<string, never>;
	'tables.startEnrichment': {
		id: string;
	};
};

export type MillionphonesOperationOutputs = {
	'companies.find': {
		/** One entry per name sent. */
		results?: Array<{
			/** The name as sent. */
			name?: string | null;
			/** How many companies carry this name; `candidates` shows up to 10. */
			total_matches?: number | null;
			candidates?: Array<{
				name?: string | null;
				/** Company website domain — pass it to `company_domains` on `/v1/search/people`. Null when no domain is known. */
				domain?: string | null;
				linkedin_url?: string | null;
				industry?: string | null;
				employee_count?: number | null;
				city?: string | null;
				country?: string | null;
			}> | null;
		}> | null;
		/** Present when `domain` was sent: one entry per domain that matched. */
		domain_results?: Array<{
			/** The domain as sent (normalised). */
			domain?: string | null;
			/** The parent domain that matched, when the domain itself did not. */
			matched_via?: string | null;
			/** How many companies match this domain; `candidates` shows up to 10. */
			total_matches?: number | null;
			candidates?: Array<{
				name?: string | null;
				/** Company website domain — pass it to `company_domains` on `/v1/search/people`. Null when no domain is known. */
				domain?: string | null;
				linkedin_url?: string | null;
				industry?: string | null;
				employee_count?: number | null;
				city?: string | null;
				country?: string | null;
			}> | null;
		}> | null;
		/** Present when `domain` was sent: domains that did not match a known company. */
		unmatched_domains?: Array<string> | null;
		/** Credits debited for this call. */
		credits_charged?: number | null;
	};
	'credits.getBalance': {
		/** Credits available to spend right now (granted − used). */
		remaining?: number | null;
		/** Lifetime credits spent on this account. */
		used?: number | null;
		/** Current plan tier. Determines the per-minute rate limit (100/min free; 300/min pro, with email finds counted separately at 450/min and email verifications at 2,500/min). */
		plan?: string | null;
	};
	'emails.find': {
		/** Whether an email was found for this person. */
		found?: boolean | null;
		/** The email address, when found. */
		email?: string | null;
		/** Deliverability: verified = mailbox confirmed, will not bounce; risky = could not be confirmed (may bounce — send with care); none = no viable email */
		status?: string | null;
		/** Probability (0–1) that this is the requested person’s address — independent of status, which speaks only to deliverability. */
		match_confidence?: number | null;
		/** Why the find was not attempted (found=false without a status). */
		reason?: string | null;
	};
	'emails.verify': {
		/** The address that was verified (normalized to lowercase). */
		email?: string | null;
		/** valid = mailbox exists, invalid = mailbox or domain rejects mail, catch_all = domain accepts everything, unknown = could not determine */
		result?: string | null;
		/** Credits this call cost: 0.1 for a valid, invalid or catch_all result, 0 for unknown. */
		credits_charged?: number | null;
	};
	'people.count': {
		/** Number of matching profiles (position rows). A person with multiple current roles is counted once per role — dedupe by person_id from /search/people for distinct people. */
		count?: number | null;
		/** Present when `company_domains` was sent: domains that did not match a known company. */
		unmatched_domains?: Array<string> | null;
		/** Present when `company_domains` was sent: domains that matched only through a parent domain, and the parent that matched. */
		domain_fallbacks?: Array<{
			/** The domain as sent (normalised). */
			domain?: string | null;
			/** The parent domain that matched. */
			matched?: string | null;
		}> | null;
	};
	'people.enrich': {
		/** The matched person. Null when nobody (or several people) matched. */
		person?: {
			/** Opaque stable person identifier (int64 as string) — the same `person_id` /v1/search/people returns. Null only for a person found without a stored profile. */
			person_id?: string | null;
			linkedin_url?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			title?: string | null;
			company_name?: string | null;
			company_domain?: string | null;
		} | null;
		/** Present when `phone` was requested for a single match. */
		phone_numbers?: Array<string> | null;
		/** Present with `phone_numbers`. The same numbers as `phone_numbers`, in the same order, each with a `dnc` object when it is on a do-not-call registry and your team has switched on do-not-call flagging (Team page in the dashboard; off by default). A flag only: listed numbers are still returned and… */
		phones?: Array<{
			/** The phone number, as in `phone_numbers`. */
			number?: string | null;
			/** Present only when your team has switched on do-not-call flagging (Team page in the dashboard; off by default) and the number is on a do-not-call registry. A number without this field has NOT been cleared: registries change daily, only some are checked (today: the US National Do Not Call… */
			dnc?: {
				listed?: boolean | null;
				/** The registries that list the number. `us-national` = the US National Do Not Call Registry. */
				registries?: Array<string> | null;
			} | null;
		}> | null;
		tier?: string | null;
		/** Present only when a number exists for this person but can only be shared once the person has consented. `phone_numbers` is then empty and nothing is charged. */
		phone_status?: string | null;
		/** Present when `email` was requested for a single match. Null when none was found. */
		email?: string | null;
		email_status?: string | null;
		/** When several people match, or the last name was an initial: up to 5, no phone or email — free (`credits_charged` 0). Call again with the chosen person_id. */
		candidates?: Array<{
			/** Opaque stable person identifier (int64 as string) — the same `person_id` /v1/search/people returns. Null only for a person found without a stored profile. */
			person_id?: string | null;
			linkedin_url?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			title?: string | null;
			company_name?: string | null;
			company_domain?: string | null;
		}> | null;
		/** With `candidates`: how many people matched in all. More than listed → narrow the query. */
		total_matches?: number | null;
		/** Why nobody matched. */
		reason?: string | null;
		credits_charged?: number | null;
	};
	'people.listFilters': {
		industries?: Array<string> | null;
		seniorities?: Array<string> | null;
		departments?: Array<string> | null;
		countries?: Array<{
			name?: string | null;
			iso2?: string | null;
		}> | null;
		size_buckets?: Array<{
			label?: string | null;
			min_employees?: number | null;
			max_employees?: number | null;
		}> | null;
	};
	'people.saveSearch': {
		/** The resolved (or created) table — pass id to enrich/get it. */
		table?: {
			id?: string | null;
			name?: string | null;
			/** true if this call created the table, false if it appended to an existing one. */
			created?: boolean | null;
		} | null;
		/** Total profiles matching the filters. */
		matched_total?: number | null;
		/** Rows inserted this call. */
		added?: number | null;
		/** Matches not added because the table hit 100000 rows. */
		skipped_over_cap?: number | null;
		/** Credits debited for the profiles saved. */
		credits_charged?: number | null;
		/** Present when `company_domains` was sent: domains that did not match a known company. */
		unmatched_domains?: Array<string> | null;
		/** Present when `company_domains` was sent: domains that matched only through a parent domain, and the parent that matched. */
		domain_fallbacks?: Array<{
			domain?: string | null;
			matched?: string | null;
		}> | null;
	};
	'people.search': {
		results?: Array<{
			/** Opaque stable person identifier (int64 as string). Empty on an anonymous row (free plan). */
			person_id?: string | null;
			/** LinkedIn URL slug — pass to `/v1/phone` to unlock the phone number. Empty on an anonymous row (free plan). */
			linkedin_slug?: string | null;
			/** Best display name (first+last; falls back to slug if name fields are empty). Empty on an anonymous row (free plan). */
			name?: string | null;
			/** Present (true) only on an anonymous row: on the free plan a row shows the position (title, company and category fields) but not who holds it — no name, slug or person_id — unless your account already unlocked that person. Paid plans see every row in full. */
			anonymous?: boolean | null;
			/** Current job title from this position row. */
			title?: string | null;
			/** Employer name for this position. Null when the position does not resolve to a known company. */
			company_name?: string | null;
			/** Industry name. */
			industry?: string | null;
			/** Seniority level parsed from title (IC, Manager, Director, VP, C-Level, …). */
			seniority?: string | null;
			/** Functional department parsed from title (Engineering, Sales, Finance, …). */
			department?: string | null;
			/** Country name. */
			country?: string | null;
			/** ISO-3166 alpha-2 country code. */
			country_iso2?: string | null;
			/** Company size bucket label. */
			size?: string | null;
		}> | null;
		page?: number | null;
		page_size?: number | null;
		/** Total matching results (may exceed the hard cap; pagination stops at the cap). */
		total_results?: number | null;
		/** Number of pages reachable given the page_size and hard cap. */
		total_pages?: number | null;
		/** Pass as `cursor` to fetch the next page. Null when the result set is exhausted or the hard cap is reached. */
		next_cursor?: string | null;
		/** Credits debited from the caller account for this response. */
		credits_charged?: number | null;
		/** Present when `company_domains` was sent: domains that did not match a known company. */
		unmatched_domains?: Array<string> | null;
		/** Present when `company_domains` was sent: domains that matched only through a parent domain, and the parent that matched. */
		domain_fallbacks?: Array<{
			/** The domain as sent (normalised). */
			domain?: string | null;
			/** The parent domain that matched. */
			matched?: string | null;
		}> | null;
	};
	'phones.find': {
		/** Array of phone numbers in E.164 format */
		phone_numbers?: Array<string> | null;
		/** The same numbers as `phone_numbers`, in the same order, each with a `dnc` object when it is on a do-not-call registry and your team has switched on do-not-call flagging (Team page in the dashboard; off by default). A flag only: listed numbers are still returned and cost the same. */
		phones?: Array<{
			/** The phone number, as in `phone_numbers`. */
			number?: string | null;
			/** Present only when your team has switched on do-not-call flagging (Team page in the dashboard; off by default) and the number is on a do-not-call registry. A number without this field has NOT been cleared: registries change daily, only some are checked (today: the US National Do Not Call… */
			dnc?: {
				listed?: boolean | null;
				/** The registries that list the number. `us-national` = the US National Do Not Call Registry. */
				registries?: Array<string> | null;
			} | null;
		}> | null;
		/** Data tier that served this result. Only present when phone_numbers is non-empty. "verified" = highest-confidence source. "community" = all other sources. */
		tier?: string | null;
		/** Present only when a number exists for this person but can only be shared once the person has consented. `phone_numbers` is then empty and nothing is charged. */
		phone_status?: string | null;
		/** Only when `existing_phone` was supplied. "alternative" = a different number was found, returned in `phone_numbers` (charged as a normal lookup). "confirmed" = the number you supplied held up and nothing different appeared (no charge, `phone_numbers` empty). "not_found" = nothing was found either… */
		existing_phone_status?: string | null;
		/** Only when the person was identified by name + company domain or `person_id`: who was matched. Null when nobody (or several people) matched. */
		person?: {
			/** Opaque stable person identifier (int64 as string) — the same `person_id` /v1/search/people returns. Null only for a person found without a stored profile. */
			person_id?: string | null;
			linkedin_url?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			title?: string | null;
			company_name?: string | null;
			company_domain?: string | null;
		} | null;
		/** When several people match the name, or the last name was an initial: up to 5, no phone — free. Call again with the chosen `person_id`. */
		candidates?: Array<{
			/** Opaque stable person identifier (int64 as string) — the same `person_id` /v1/search/people returns. Null only for a person found without a stored profile. */
			person_id?: string | null;
			linkedin_url?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			title?: string | null;
			company_name?: string | null;
			company_domain?: string | null;
		}> | null;
		/** With `candidates`: how many people matched in all. More than listed → narrow the query. */
		total_matches?: number | null;
		/** Why nobody matched the name. */
		reason?: string | null;
		/** Only when the person was identified by name + company domain or `person_id`: credits this call cost. */
		credits_charged?: number | null;
	};
	'phones.submitFeedback': {
		/** Millionphones accepted the call; it answered with no body. */
		success: true;
	};
	'phones.verify': {
		/** verified = valid phone data exists, invalid = phone data known to be incorrect, unknown = no data available */
		status?: string | null;
		/** Basic person info. Null when status is unknown. */
		person?: {
			first_name?: string | null;
			last_name?: string | null;
			company_name?: string | null;
			title?: string | null;
			linkedin_slug?: string | null;
		} | null;
	};
	'tables.addRows': {
		/** Rows inserted. */
		added?: number | null;
		/** Slugs dropped because the table hit 100000 rows. */
		skipped_over_cap?: number | null;
		/** Inputs that did not yield a LinkedIn slug. */
		skipped_unparseable?: number | null;
		/** Total rows after the add. */
		row_count?: number | null;
	};
	'tables.create': {
		table?: {
			id?: string | null;
			name?: string | null;
			/** Rows currently in the table (max 100000). */
			row_count?: number | null;
			/** Rows that already have a phone number. */
			enriched_count?: number | null;
			/** In-flight (or most recent, on `get`) enrichment job, or null. */
			active_job?: {
				id?: string | null;
				/** queued · running · paused · done · failed · cancelled */
				status?: string | null;
				/** Rows the job will attempt (snapshotted at start). */
				total_rows?: number | null;
				processed_rows?: number | null;
				/** Rows for which a phone was found + unlocked. */
				unlocked_rows?: number | null;
				not_found_rows?: number | null;
				failed_rows?: number | null;
				/** Why a paused job stopped, e.g. "insufficient_credits". Null unless paused. */
				pause_reason?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'tables.delete': {
		deleted?: boolean | null;
		table?: {
			id?: string | null;
			name?: string | null;
		} | null;
		/** Rows removed along with the table. */
		rows_deleted?: number | null;
	};
	'tables.deleteByName': {
		deleted?: boolean | null;
		table?: {
			id?: string | null;
			name?: string | null;
		} | null;
		/** Rows removed along with the table. */
		rows_deleted?: number | null;
	};
	'tables.get': {
		table?: {
			id?: string | null;
			name?: string | null;
			/** Rows currently in the table (max 100000). */
			row_count?: number | null;
			/** Rows that already have a phone number. */
			enriched_count?: number | null;
			/** In-flight (or most recent, on `get`) enrichment job, or null. */
			active_job?: {
				id?: string | null;
				/** queued · running · paused · done · failed · cancelled */
				status?: string | null;
				/** Rows the job will attempt (snapshotted at start). */
				total_rows?: number | null;
				processed_rows?: number | null;
				/** Rows for which a phone was found + unlocked. */
				unlocked_rows?: number | null;
				not_found_rows?: number | null;
				failed_rows?: number | null;
				/** Why a paused job stopped, e.g. "insufficient_credits". Null unless paused. */
				pause_reason?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		rows?: Array<{
			/** LinkedIn slug — pass to `/v1/phone` to unlock individually. */
			linkedin_slug?: string | null;
			name?: string | null;
			company_name?: string | null;
			/** E.164 numbers once enriched; null until then. */
			phone_numbers?: Array<string> | null;
			/** Null until the row is enriched. The same numbers as `phone_numbers`, in the same order, each with a `dnc` object when it is on a do-not-call registry and your team has switched on do-not-call flagging (Team page in the dashboard; off by default). A flag only: listed numbers are still returned… */
			phones?: Array<{
				/** The phone number, as in `phone_numbers`. */
				number?: string | null;
				/** Present only when your team has switched on do-not-call flagging (Team page in the dashboard; off by default) and the number is on a do-not-call registry. A number without this field has NOT been cleared: registries change daily, only some are checked (today: the US National Do Not Call… */
				dnc?: {
					listed?: boolean | null;
					/** The registries that list the number. `us-national` = the US National Do Not Call Registry. */
					registries?: Array<string> | null;
				} | null;
			}> | null;
			/** Coverage tier of the enriched phone. Null until the row is enriched. */
			tier?: string | null;
		}> | null;
		next_cursor?: string | null;
	};
	'tables.list': {
		tables?: Array<{
			id?: string | null;
			name?: string | null;
			/** Rows currently in the table (max 100000). */
			row_count?: number | null;
			/** Rows that already have a phone number. */
			enriched_count?: number | null;
			/** In-flight (or most recent, on `get`) enrichment job, or null. */
			active_job?: {
				id?: string | null;
				/** queued · running · paused · done · failed · cancelled */
				status?: string | null;
				/** Rows the job will attempt (snapshotted at start). */
				total_rows?: number | null;
				processed_rows?: number | null;
				/** Rows for which a phone was found + unlocked. */
				unlocked_rows?: number | null;
				not_found_rows?: number | null;
				failed_rows?: number | null;
				/** Why a paused job stopped, e.g. "insufficient_credits". Null unless paused. */
				pause_reason?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'tables.startEnrichment': {
		job?: {
			id?: string | null;
			/** queued · running · paused · done · failed · cancelled */
			status?: string | null;
			/** Rows the job will attempt (snapshotted at start). */
			total_rows?: number | null;
			processed_rows?: number | null;
			/** Rows for which a phone was found + unlocked. */
			unlocked_rows?: number | null;
			not_found_rows?: number | null;
			failed_rows?: number | null;
			/** Why a paused job stopped, e.g. "insufficient_credits". Null unless paused. */
			pause_reason?: string | null;
		} | null;
	};
};
