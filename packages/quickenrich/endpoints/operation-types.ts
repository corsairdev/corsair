// Generated from Quickenrich's OpenAPI spec (https://app.quickenrich.io/docs/openapi.json,
// fetched 1.0.0); quickenrich-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type QuickenrichJsonValue =
	| null
	| boolean
	| number
	| string
	| QuickenrichJsonValue[]
	| { [key: string]: QuickenrichJsonValue | undefined };

export const QUICKENRICH_OPERATION_IDS = [
	'companies.search',
	'contacts.reveal',
	'contacts.search',
	'employees.enrich',
	'employees.enrichPhone',
	'employees.getBulkVerification',
	'employees.reverseEmail',
	'employees.searchDomain',
	'employees.startBulkVerification',
	'lookups.companyServices',
	'lookups.countries',
	'lookups.employeeBands',
	'lookups.employeeRanges',
	'lookups.industries',
	'lookups.press',
	'lookups.regions',
	'lookups.revenueRanges',
	'lookups.technologies',
] as const;

export type QuickenrichOperationId = (typeof QUICKENRICH_OPERATION_IDS)[number];

export type QuickenrichIncludeExcludeFilterInput = {
	include?: Array<string>;
	exclude?: Array<string>;
};

export type QuickenrichApiSuccess = {
	success?: boolean | null;
	message?: string | null;
	code?: number | null;
	data?: QuickenrichJsonValue | null;
	meta?: Record<string, QuickenrichJsonValue> | null;
};

export type QuickenrichCompanyFinderCompany = {
	company_name?: string | null;
	url?: string | null;
	email_domain?: string | null;
	final_email_domain?: string | null;
	home_page_email?: string | null;
	phone?: string | null;
	linkedin_url?: string | null;
	city?: string | null;
	region_code?: string | null;
	country_code?: string | null;
	industry?: string | null;
	employee_count?: string | null;
	revenue?: string | null;
	services?: Array<string> | null;
	service_count?: number | null;
	home_page_text_snippet?: string | null;
	bio_li_snippet?: string | null;
	/** Only present when include_full_text=true */
	home_page_text?: string | null;
};

export type QuickenrichCompanyServiceLookup = {
	value?: string | null;
	count?: number | null;
};

/** Masked contact (no email/phone values). Use reveal to unlock. */
export type QuickenrichContactFinderEmployee = {
	emp_id?: number | null;
	first_name?: string | null;
	last_name?: string | null;
	title?: string | null;
	employee_linkedin?: string | null;
	has_email?: boolean | null;
	has_phone?: boolean | null;
	has_linkedin?: boolean | null;
	company_url?: string | null;
	company_name?: string | null;
	email_domain?: string | null;
	home_page_email?: string | null;
	company_linked?: string | null;
	company_phone?: string | null;
	industry?: string | null;
	revenue?: string | null;
	employee_count?: string | null;
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	region_code?: string | null;
	zip?: string | null;
	locality?: string | null;
	country_code?: string | null;
};

export type QuickenrichContactFinderEmployeeRevealed =
	QuickenrichContactFinderEmployee & {
		email?: string | null;
		employee_phone?: string | null;
		employee_phone_type?: string | null;
		email_verification_date?: string | null;
	};

export type QuickenrichCreditsMeta = {
	credits_used?: number | null;
	remaining_credits?: number | null;
	/** Present on empty/not-found success responses. */
	reason?: string | null;
};

export type QuickenrichEnrichmentEmployee = {
	first_name?: string | null;
	last_name?: string | null;
	title?: string | null;
	email?: string | null;
	employee_phone?: string | null;
	employee_phone_type?: string | null;
	employee_linkedin?: string | null;
	email_verification_date?: string | null;
	company_url?: string | null;
	company_name?: string | null;
	email_domain?: string | null;
	company_linked?: string | null;
	company_phone?: string | null;
	industry?: string | null;
	revenue?: string | null;
	employee_count?: string | null;
	address?: string | null;
	city?: string | null;
	region_code?: string | null;
	zip?: string | null;
	country_code?: string | null;
};

export type QuickenrichNotFoundMeta = QuickenrichCreditsMeta & {
	credits_used?: number | null;
	reason?: string | null;
};

export type QuickenrichPaginationCreditsMeta = {
	page?: number | null;
	per_page?: number | null;
	total?: number | null;
	last_page?: number | null;
	credits_used?: number | null;
	remaining_credits?: number | null;
	/** Opaque cursor for the next page. Null when there are no more results. Pass this value as `cursor` to continue past the first 10,000 rows. */
	next_cursor?: string | null;
	/** True when more results can be fetched via `cursor`. */
	has_more?: boolean | null;
	/** Present on Free plans. Contact Finder and Company Finder search is limited to this many pages (5). Cursor pagination is not available. */
	max_pages?: number | null;
	reason?: string | null;
};

export type QuickenrichPhoneEnrichmentEmployee = {
	first_name?: string | null;
	last_name?: string | null;
	company_name?: string | null;
	company_url?: string | null;
	employee_phone?: string | null;
	employee_phone_type?: string | null;
	employee_count?: string | null;
	address?: string | null;
	city?: string | null;
	region_code?: string | null;
	zip?: string | null;
	country_code?: string | null;
};

export type QuickenrichRegionCodeLookup = {
	/** Abbreviation to send as the region_code filter. Matches statesregions.state_abbrev. */
	region_code?: string | null;
	full_state?: string | null;
};

export type QuickenrichOperationInputs = {
	'companies.search': {
		/** Offset page. Limited to the first 10,000 results. Ignored when `cursor` is set. */
		page?: number;
		per_page?: number;
		/** Opaque cursor from `meta.next_cursor`. Use to fetch past the first 10,000 rows. Echo unchanged. */
		cursor?: string;
		/** When true, include full home_page_text on each company. */
		include_full_text?: boolean;
		company_name?: QuickenrichIncludeExcludeFilterInput;
		/** The public guide accepts a single company domain or URL. The API specification also lists an include-only filter. */
		company_url?:
			| string
			| {
					include?: Array<string>;
			  };
		city?: QuickenrichIncludeExcludeFilterInput;
		country_code?: QuickenrichIncludeExcludeFilterInput;
		region_code?: QuickenrichIncludeExcludeFilterInput & QuickenrichJsonValue;
		number_of_employees?: QuickenrichIncludeExcludeFilterInput;
		revenue?: QuickenrichIncludeExcludeFilterInput;
		industry?: QuickenrichIncludeExcludeFilterInput;
		services?: QuickenrichIncludeExcludeFilterInput;
		home_page_text?: QuickenrichIncludeExcludeFilterInput &
			QuickenrichJsonValue;
		bio_li?: QuickenrichIncludeExcludeFilterInput & QuickenrichJsonValue;
		technology?: QuickenrichIncludeExcludeFilterInput;
		press?: QuickenrichIncludeExcludeFilterInput;
		hiring_for?: QuickenrichIncludeExcludeFilterInput;
	};
	'contacts.reveal': {
		document_id?: string;
		emp_id?: number;
		employee_linkedin?: string;
		first_name?: string;
		last_name?: string;
		company_url?: string;
	};
	'contacts.search': {
		/** Offset page. Limited to the first 10,000 results. Ignored when `cursor` is set. */
		page?: number;
		per_page?: number;
		/** Opaque cursor from `meta.next_cursor`. Use to fetch past the first 10,000 rows. Echo unchanged. */
		cursor?: string;
		has_email?: boolean;
		has_phone?: boolean;
		company_name?: QuickenrichIncludeExcludeFilterInput;
		company_url?: QuickenrichIncludeExcludeFilterInput;
		city?: QuickenrichIncludeExcludeFilterInput;
		country_code?: QuickenrichIncludeExcludeFilterInput & QuickenrichJsonValue;
		region_code?: QuickenrichIncludeExcludeFilterInput & QuickenrichJsonValue;
		industry_linkedin?: QuickenrichIncludeExcludeFilterInput &
			QuickenrichJsonValue;
		number_of_employees?: QuickenrichIncludeExcludeFilterInput &
			QuickenrichJsonValue;
		revenue?: QuickenrichIncludeExcludeFilterInput & QuickenrichJsonValue;
		title?: QuickenrichIncludeExcludeFilterInput;
		locality?: QuickenrichIncludeExcludeFilterInput;
		bio_li?: QuickenrichIncludeExcludeFilterInput & QuickenrichJsonValue;
		services?: QuickenrichIncludeExcludeFilterInput & QuickenrichJsonValue;
		technology?: QuickenrichIncludeExcludeFilterInput;
		press?: QuickenrichIncludeExcludeFilterInput;
		hiring_for?: QuickenrichIncludeExcludeFilterInput;
	};
	'employees.enrich': {
		/** LinkedIn profile URL. Provide this OR (company_url + first_name + last_name). */
		linkedin_url?: string;
		/** Company website URL or domain (normalized server-side). */
		company_url?: string;
		first_name?: string;
		last_name?: string;
	};
	'employees.enrichPhone': {
		linkedin_url?: string;
		company_url?: string;
		first_name?: string;
		last_name?: string;
	};
	'employees.getBulkVerification': {
		task_id: string;
		page?: number;
		per_page?: number;
	};
	'employees.reverseEmail': {
		email: string;
	};
	'employees.searchDomain': {
		company_url: string;
		/** Single title or comma-separated titles (e.g. "CEO, CFO"). */
		title?: string;
		page?: number;
		/** When true, only contacts with a real email in the dataset. */
		has_email?: boolean;
	};
	'employees.startBulkVerification': {
		/** Optional. Default false. True reverifies every stored email in the task. */
		reverify?: boolean;
		/** Optional. Default false. Used only when reverify is true. Returns risky and unknown emails for every row. */
		include_risky?: boolean;
		people: Array<{
			linkedin_url?: string;
			first_name?: string;
			last_name?: string;
			company_url?: string;
		}>;
	};
	'lookups.companyServices': {
		/** Optional search query for service autocomplete. */
		q?: string;
	};
	'lookups.countries': Record<string, never>;
	'lookups.employeeBands': Record<string, never>;
	'lookups.employeeRanges': Record<string, never>;
	'lookups.industries': Record<string, never>;
	'lookups.press': Record<string, never>;
	'lookups.regions': Record<string, never>;
	'lookups.revenueRanges': Record<string, never>;
	'lookups.technologies': {
		/** Search text. Omit to return top values. */
		q?: string;
	};
};

export type QuickenrichOperationOutputs = {
	'companies.search': QuickenrichApiSuccess & {
		data?: Array<QuickenrichCompanyFinderCompany> | null;
		meta?: QuickenrichPaginationCreditsMeta | null;
	};
	'contacts.reveal': QuickenrichApiSuccess & {
		data?: QuickenrichContactFinderEmployeeRevealed | null;
		meta?: QuickenrichCreditsMeta | null;
	};
	'contacts.search': QuickenrichApiSuccess & {
		data?: Array<QuickenrichContactFinderEmployee> | null;
		meta?: QuickenrichPaginationCreditsMeta | null;
	};
	'employees.enrich':
		| (QuickenrichApiSuccess & {
				data?: QuickenrichEnrichmentEmployee | null;
				meta?: QuickenrichCreditsMeta | null;
		  })
		| (QuickenrichApiSuccess & {
				data?: Array<QuickenrichJsonValue> | null;
				meta?: QuickenrichNotFoundMeta | null;
		  });
	'employees.enrichPhone': QuickenrichApiSuccess & {
		data?:
			| (QuickenrichPhoneEnrichmentEmployee | Array<QuickenrichJsonValue>)
			| null;
		meta?: QuickenrichCreditsMeta | null;
	};
	'employees.getBulkVerification':
		| {
				success?: boolean | null;
				message?: string | null;
				code?: number | null;
				data?: {
					task_id?: string | null;
					status?: string | null;
					reverify?: boolean | null;
					include_risky?: boolean | null;
					total_rows?: number | null;
				} | null;
		  }
		| {
				success?: boolean | null;
				message?: string | null;
				code?: number | null;
				data?: {
					task_id?: string | null;
					status?: string | null;
					reverify?: boolean | null;
					include_risky?: boolean | null;
					total_rows?: number | null;
					results?: Array<
						| {
								first_name?: string | null;
								last_name?: string | null;
								company_url?: string | null;
								status?: string | null;
								email_status?: string | null;
								title?: string | null;
								email?: string | null;
								employee_phone?: string | null;
								employee_phone_type?: string | null;
								employee_linkedin?: string | null;
								email_verification_date?: string | null;
								company_name?: string | null;
								email_domain?: string | null;
								company_linked?: string | null;
								company_phone?: string | null;
								industry?: string | null;
								revenue?: string | null;
								employee_count?: string | null;
								address?: string | null;
								city?: string | null;
								region_code?: string | null;
								zip?: string | null;
								country_code?: string | null;
						  }
						| {
								first_name?: string | null;
								last_name?: string | null;
								company_url?: string | null;
								status?: string | null;
								email_status?: QuickenrichJsonValue | null;
								title?: string | null;
								email?: string | null;
								employee_phone?: string | null;
								employee_phone_type?: string | null;
								employee_linkedin?: string | null;
								email_verification_date?: string | null;
								company_name?: string | null;
								email_domain?: string | null;
								company_linked?: string | null;
								company_phone?: string | null;
								industry?: string | null;
								revenue?: string | null;
								employee_count?: string | null;
								address?: string | null;
								city?: string | null;
								region_code?: string | null;
								zip?: string | null;
								country_code?: string | null;
						  }
					> | null;
				} | null;
				meta?: {
					page?: number | null;
					per_page?: number | null;
					total?: number | null;
				} | null;
		  }
		| {
				success?: boolean | null;
				message?: string | null;
				code?: number | null;
				data?: {
					task_id?: string | null;
					status?: string | null;
					reverify?: boolean | null;
					include_risky?: boolean | null;
					total_rows?: number | null;
					error_message?: string | null;
				} | null;
		  };
	'employees.reverseEmail': QuickenrichApiSuccess & {
		data?: (QuickenrichEnrichmentEmployee | Array<QuickenrichJsonValue>) | null;
		meta?: QuickenrichCreditsMeta | null;
	};
	'employees.searchDomain': QuickenrichApiSuccess & {
		data?: Array<QuickenrichEnrichmentEmployee> | null;
		meta?: QuickenrichPaginationCreditsMeta | null;
	};
	'employees.startBulkVerification': {
		success?: boolean | null;
		message?: string | null;
		code?: number | null;
		data?: {
			task_id?: string | null;
			status?: string | null;
			reverify?: boolean | null;
			include_risky?: boolean | null;
			total_rows?: number | null;
		} | null;
	};
	'lookups.companyServices': QuickenrichApiSuccess & {
		data?: Array<QuickenrichCompanyServiceLookup> | null;
	};
	'lookups.countries': QuickenrichApiSuccess & {
		data?: Array<string> | null;
	};
	'lookups.employeeBands': QuickenrichApiSuccess & {
		data?: Array<string> | null;
	};
	'lookups.employeeRanges': QuickenrichApiSuccess & {
		data?: Array<string> | null;
	};
	'lookups.industries': QuickenrichApiSuccess & {
		data?: Array<string> | null;
	};
	'lookups.press': QuickenrichApiSuccess & {
		data?: Array<QuickenrichJsonValue> | null;
	};
	'lookups.regions': QuickenrichApiSuccess & {
		data?: Array<QuickenrichRegionCodeLookup> | null;
	};
	'lookups.revenueRanges': QuickenrichApiSuccess & {
		data?: Array<string> | null;
	};
	'lookups.technologies': QuickenrichApiSuccess & {
		data?: Array<QuickenrichJsonValue> | null;
	};
};
