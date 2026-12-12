// Generated from Web3Career's OpenAPI spec (https://docs.bondex.app/api-reference/web3-career-jobs-api/api-reference.md,
// fetched 2026-12-12); web3career-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type Web3CareerJsonValue =
	| null
	| boolean
	| number
	| string
	| Web3CareerJsonValue[]
	| { [key: string]: Web3CareerJsonValue | undefined };

export const WEB3CAREER_OPERATION_IDS = ['jobs.rss', 'jobs.search'] as const;

export type Web3CareerOperationId = (typeof WEB3CAREER_OPERATION_IDS)[number];

/** A single Web3 job listing. */
export type Web3CareerJob = {
	id?: (number | string) | null;
	/** Job title. */
	title?: string | null;
	/** Hiring company name. */
	company?: string | null;
	/** Job location (e.g., "Remote", "New York, US", "Berlin, Germany"). */
	location?: string | null;
	/** Whether the position is fully remote. */
	remote?: boolean | null;
	/** Full job description. **May contain raw HTML markup** (`<p>`, `<ul>`, `<li>`, `<strong>`, `<br>`, etc.). Strip HTML tags if you need plain text. Absent when `show_description=false` is set on the request. */
	description?: string | null;
	/** Skill and technology tags associated with the job. */
	tags?: Array<string> | null;
	/** Application URL with embedded tracking parameters. **This is the primary link you must use when directing users to a job.** Do not append query parameters (utm_source, utm_medium, ref, etc.) — they are already included. Links must use rel="follow" or have no rel attribute. Using rel="nofollow"… */
	apply_url?: string | null;
	/** Direct link to the job posting on web3.career (without tracking params). Use `apply_url` for user-facing links. */
	url?: string | null;
	/** Salary range when disclosed. Many listings omit this field. */
	salary?: string | null;
	/** When the job was posted. Format may vary between listings. */
	postedAt?: string | null;
	is_remote?: boolean | null;
	date?: string | null;
	date_epoch?: number | null;
	country?: string | null;
	city?: string | null;
	salary_min_value?: (string | null | number | null) | null;
	salary_max_value?: (string | null | number | null) | null;
	estimated_min_salary?: number | null;
	estimated_max_salary?: number | null;
	estimated_avg_salary?: number | null;
	salary_currency?: string | null;
	salary_unit?: string | null;
};

export type Web3CareerOperationInputs = {
	'jobs.rss': {
		/** Filter by a single tag, skill, or category. Must be an exact slug from the supported tags list. Only one tag per request — multi-tag searches require separate API calls. Invalid tags silently return empty results. */
		tag?: string;
		/** Filter by country using a lowercase, hyphenated slug (e.g., `united-states`, `united-kingdom`, `germany`). Do not use country names, ISO codes, or abbreviations. Invalid slugs silently return empty results. */
		country?: string;
		/** Set to `true` to return only remote positions. Omit entirely to return all jobs (remote and on-site). There is no `false` value — omission is "show all". */
		remote?: boolean;
		/** Number of job listings to return. Defaults to approximately 20 if omitted. There is no offset or cursor parameter — results are always the most recent listings. */
		limit?: number;
		/** Set to `false` to exclude job descriptions from the response. Reduces payload size significantly. Descriptions may contain raw HTML when included. */
		show_description?: boolean;
	};
	'jobs.search': {
		/** Filter by a single tag, skill, or category. Must be an exact slug from the supported tags list. Only one tag per request — multi-tag searches require separate API calls. Invalid tags silently return empty results. */
		tag?: string;
		/** Filter by country using a lowercase, hyphenated slug (e.g., `united-states`, `united-kingdom`, `germany`). Do not use country names, ISO codes, or abbreviations. Invalid slugs silently return empty results. */
		country?: string;
		/** Set to `true` to return only remote positions. Omit entirely to return all jobs (remote and on-site). There is no `false` value — omission is "show all". */
		remote?: boolean;
		/** Number of job listings to return. Defaults to approximately 20 if omitted. There is no offset or cursor parameter — results are always the most recent listings. */
		limit?: number;
		/** Set to `false` to exclude job descriptions from the response. Reduces payload size significantly. Descriptions may contain raw HTML when included. */
		show_description?: boolean;
	};
};

export type Web3CareerOperationOutputs = {
	'jobs.rss': {
		/** The response body as text. */
		text: string;
		/** The content type Web3Career answered with. */
		contentType: string | null;
	};
	'jobs.search':
		| {
				jobs?: Array<Web3CareerJob> | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
