// Generated from Anymail Finder's API reference (https://api.anymailfinder.com/openapi.json,
// fetched 2026-12-08) and its docs pages (anymailfinder.com/email-finder-api/docs);
// anymailfinder-manifest.json is the same contract as JSON. Inputs are the
// published parameters and request bodies in one object, the bodies as the
// docs pages describe them. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. The generator is kept outside this repository:
// change anymailfinder-manifest.json, this file and endpoints/catalog.ts together.

export type AnymailFinderJsonValue =
	| null
	| boolean
	| number
	| string
	| AnymailFinderJsonValue[]
	| { [key: string]: AnymailFinderJsonValue | undefined };

export const ANYMAILFINDER_OPERATION_IDS = [
	'account.getCredits',
	'bulkSearches.create',
	'bulkSearches.download',
	'bulkSearches.get',
	'emails.findCompany',
	'emails.findDecisionMaker',
	'emails.findPerson',
	'emails.reportBad',
	'emails.reverseLookup',
	'emails.verify',
	'geoLeads.create',
	'geoLeads.download',
	'geoLeads.get',
] as const;

export type AnymailFinderOperationId =
	(typeof ANYMAILFINDER_OPERATION_IDS)[number];

export type AnymailFinderOperationInputs = {
	'account.getCredits': Record<string, never>;
	'bulkSearches.create': {
		/** The table to search: a list of rows, each a list of cells. The first row holds the column names unless has_header is false. Up to 100,000 rows. */
		data: Array<Array<string>>;
		/** Whether the first row holds column names. Defaults to true. */
		has_header?: boolean;
		/** A label for the bulk search. */
		file_name?: string;
		/** The zero-based column holding the company domain (preferred over the company name). */
		domain_field_index?: number;
		/** The zero-based column holding the company name. */
		company_name_field_index?: number;
		/** The zero-based column holding the full name. */
		full_name_field_index?: number;
		/** The zero-based column holding the first name. */
		first_name_field_index?: number;
		/** The zero-based column holding the last name. */
		last_name_field_index?: number;
		/** The zero-based column holding the LinkedIn profile URL. */
		linkedin_url_field_index?: number;
		/** The zero-based column holding the emails to verify (a verification bulk: map this column only). */
		email_field_index?: number;
		/** With a domain or company column: search for a decision maker in these 1 to 5 categories, tried in order. Built-in values: ceo (CEO / owner / president / founder), engineering, finance, hr, it, logistics, marketing, operations (operations / administration), buyer (procurement), sales. A custom… */
		decision_maker_category?: Array<string>;
	};
	'bulkSearches.download': {
		/** The bulk search id that bulkSearches.create returned (e.g. blk_123a4b5c). */
		searchId: string;
		/** json_obj (default): one object per row, keyed by column name. json_arr: a list of rows, the column names first. */
		download_as?: 'json_obj' | 'json_arr';
		/** "true": a free preview without the paid data (emails and the like), no credits charged. Defaults to "false": the full results, charged the first time. */
		preview_only?: 'true' | 'false';
		/** Verification bulks only: "1" (default) keeps rows with a risky email; "0" leaves them out. */
		partially_verified?: '1' | '0';
		/** "1" (default) keeps rows with a valid email; "0" leaves them out. */
		fully_verified?: '1' | '0';
		/** "1" (default) keeps rows where no email was found; "0" leaves them out. */
		not_found?: '1' | '0';
		/** default, or company-one-email-per-line: for company searches, one email per row instead of all of a company's emails in one row. */
		format?: 'default' | 'company-one-email-per-line';
		/** Adds a column with the search label under this column name. */
		file_name_column_name?: string;
	};
	'bulkSearches.get': {
		/** The bulk search id that bulkSearches.create returned (e.g. blk_123a4b5c). */
		searchId: string;
	};
	'emails.findCompany': {
		/** The company domain, e.g. microsoft.com. Preferred over company_name; a company name sent here is resolved to a domain. */
		domain?: string;
		/** The company name, when the domain is not known. Anymail Finder resolves it to a domain. */
		company_name?: string;
		/** Which emails to return: any (default), generic (role addresses such as info@ or sales@) or personal (one person each). */
		email_type?: 'any' | 'generic' | 'personal';
	};
	'emails.findDecisionMaker': {
		/** 1 to 5 decision-maker categories, tried in order: the search returns the first one that resolves to a valid email. Built-in values: ceo (CEO / owner / president / founder), engineering, finance, hr, it, logistics, marketing, operations (operations / administration), buyer (procurement), sales. A… */
		decision_maker_category: Array<string>;
		/** The company domain, e.g. microsoft.com. Preferred over company_name; a company name sent here is resolved to a domain. */
		domain?: string;
		/** The company name, when the domain is not known. Anymail Finder resolves it to a domain. */
		company_name?: string;
	};
	'emails.findPerson': {
		/** The person's LinkedIn profile URL. It can be sent alone. With a name and company too, the name and company are tried first and the profile is the fallback, which may return an email at another company. */
		linkedin_url?: string;
		/** The person's full name; or send first_name and last_name. */
		full_name?: string;
		/** The person's first name, sent with last_name. */
		first_name?: string;
		/** The person's last name, sent with first_name. */
		last_name?: string;
		/** The company domain, e.g. microsoft.com. Preferred over company_name; a company name sent here is resolved to a domain. */
		domain?: string;
		/** The company name, when the domain is not known. Anymail Finder resolves it to a domain. */
		company_name?: string;
	};
	'emails.reportBad': {
		/** The email Anymail Finder returned as valid that bounced. */
		email: string;
		/** Why the email is bad, e.g. "Email bounced with error: mailbox not found". */
		additional_info: string;
		/** The bounce message the mail server sent, e.g. "550 5.1.1 User unknown". */
		bounce_message?: string;
	};
	'emails.reverseLookup': {
		/** The email of the person to look up. */
		email: string;
	};
	'emails.verify': {
		/** The email address to verify. */
		email: string;
	};
	'geoLeads.create': {
		/** The kind of business to find, e.g. "restaurants". */
		query: string;
		/** Latitude of the search center. */
		latitude: number;
		/** Longitude of the search center. */
		longitude: number;
		/** Search radius in km from the center, 1 to 25. */
		radius_km: number;
		/** Whether to search for company emails of each business found. */
		find_company_emails: boolean;
		/** Decision-maker categories to search for at each business; an empty list turns the decision-maker search off. Built-in values: ceo (CEO / owner / president / founder), engineering, finance, hr, it, logistics, marketing, operations (operations / administration), buyer (procurement), sales. A… */
		find_decision_maker_categories: Array<string>;
		/** Stop after this many businesses. Left out, every match is kept. */
		result_limit?: number;
		/** A label for the GeoLead search. */
		file_name?: string;
	};
	'geoLeads.download': {
		/** The geo search id that geoLeads.create returned (e.g. blk_9x8y7z6w). */
		searchId: string;
		/** json_obj (default): one object per row, keyed by column name. json_arr: a list of rows, the column names first. */
		download_as?: 'json_obj' | 'json_arr';
		/** "true": a free preview without the paid data (emails and the like), no credits charged. Defaults to "false": the full results, charged the first time. */
		preview_only?: 'true' | 'false';
		/** "1" (default) keeps rows with a valid email; "0" leaves them out. */
		fully_verified?: '1' | '0';
		/** "1" (default) keeps rows where no email was found; "0" leaves them out. */
		not_found?: '1' | '0';
		/** Adds a column with the search label under this column name. */
		file_name_column_name?: string;
	};
	'geoLeads.get': {
		/** The geo search id that geoLeads.create returned (e.g. blk_9x8y7z6w). */
		searchId: string;
	};
};

export type AnymailFinderOperationOutputs = {
	'account.getCredits': {
		/** How many credits are left. */
		credits_left?: AnymailFinderJsonValue | null;
		/** The email address associated with the account that owns the API key used to make the call. */
		email?: AnymailFinderJsonValue | null;
	};
	'bulkSearches.create': {
		/** The current status of the bulk operation. Each status represents a specific stage in the bulk operation lifecycle: - "on_deck": Indicates the bulk file has been uploaded through the UI, but the columns have not been mapped yet. This status is internal and typically not encountered by API users.… */
		status?: AnymailFinderJsonValue | null;
		counts?: {
			failed?: AnymailFinderJsonValue | null;
			found_unknown?: AnymailFinderJsonValue | null;
			found_valid?: AnymailFinderJsonValue | null;
			not_found?: AnymailFinderJsonValue | null;
			total?: AnymailFinderJsonValue | null;
		} | null;
		created_at?: AnymailFinderJsonValue | null;
		credits_needed?: AnymailFinderJsonValue | null;
		decision_maker_category?: AnymailFinderJsonValue | null;
		file_name?: AnymailFinderJsonValue | null;
		id?: AnymailFinderJsonValue | null;
		paid?: AnymailFinderJsonValue | null;
		started_running_at?: AnymailFinderJsonValue | null;
	};
	'bulkSearches.download': Array<AnymailFinderJsonValue>;
	'bulkSearches.get': {
		/** The current status of the bulk operation. Each status represents a specific stage in the bulk operation lifecycle: - "on_deck": Indicates the bulk file has been uploaded through the UI, but the columns have not been mapped yet. This status is internal and typically not encountered by API users.… */
		status?: AnymailFinderJsonValue | null;
		counts?: {
			failed?: AnymailFinderJsonValue | null;
			found_unknown?: AnymailFinderJsonValue | null;
			found_valid?: AnymailFinderJsonValue | null;
			not_found?: AnymailFinderJsonValue | null;
			total?: AnymailFinderJsonValue | null;
		} | null;
		created_at?: AnymailFinderJsonValue | null;
		credits_needed?: AnymailFinderJsonValue | null;
		decision_maker_category?: AnymailFinderJsonValue | null;
		file_name?: AnymailFinderJsonValue | null;
		id?: AnymailFinderJsonValue | null;
		paid?: AnymailFinderJsonValue | null;
		started_running_at?: AnymailFinderJsonValue | null;
	};
	'emails.findCompany': {
		/** Your request original input. */
		input?: Record<string, AnymailFinderJsonValue> | null;
		/** Number of credits charged for this request. */
		credits_charged?: AnymailFinderJsonValue | null;
		/** The email status. One of the following: valid, not_found, blacklisted. */
		email_status?: AnymailFinderJsonValue | null;
		/** An array containing up to 20 email addresses found for the specified company. */
		emails?: Array<AnymailFinderJsonValue> | null;
		/** The root domain of the MX hostname, e.g. google.com or outlook.com. null when mx_host is null. */
		mx_domain?: AnymailFinderJsonValue | null;
		/** The domain's primary MX hostname, or null if no email was found. */
		mx_host?: AnymailFinderJsonValue | null;
		/** An array containing up to 20 email addresses found for the company, only when email_status is valid. Otherwise, this array is empty. */
		valid_emails?: Array<AnymailFinderJsonValue> | null;
	};
	'emails.findDecisionMaker': {
		/** Your request original input. */
		input?: Record<string, AnymailFinderJsonValue> | null;
		/** Number of credits charged for this request. */
		credits_charged?: AnymailFinderJsonValue | null;
		/** The decision maker category that matched, or null if not found. */
		decision_maker_category?: AnymailFinderJsonValue | null;
		/** The email found, or null if not found. */
		email?: AnymailFinderJsonValue | null;
		/** The email status. One of the following: valid, not_found, blacklisted. */
		email_status?: AnymailFinderJsonValue | null;
		/** The root domain of the MX hostname, e.g. google.com or outlook.com. null when mx_host is null. */
		mx_domain?: AnymailFinderJsonValue | null;
		/** The domain's primary MX hostname, or null if no email was found. */
		mx_host?: AnymailFinderJsonValue | null;
		/** The decision maker's first (given) name. Null when the full name could not be confidently split into first and last name. */
		person_first_name?: AnymailFinderJsonValue | null;
		/** The full name of the decision maker. */
		person_full_name?: AnymailFinderJsonValue | null;
		/** The job title of the decision maker. */
		person_job_title?: AnymailFinderJsonValue | null;
		/** The decision maker's last (family) name. Null when the full name could not be confidently split into first and last name. */
		person_last_name?: AnymailFinderJsonValue | null;
		/** The LinkedIn profile URL of the decision maker, if available. */
		person_linkedin_url?: AnymailFinderJsonValue | null;
		/** The email only when email_status is valid. Otherwise null. */
		valid_email?: AnymailFinderJsonValue | null;
	};
	'emails.findPerson': {
		/** Your request original input. */
		input?: Record<string, AnymailFinderJsonValue> | null;
		/** Number of credits charged for this request. */
		credits_charged?: AnymailFinderJsonValue | null;
		/** The email found, or null if not found. */
		email?: AnymailFinderJsonValue | null;
		/** The email status. One of the following: valid, not_found, blacklisted. */
		email_status?: AnymailFinderJsonValue | null;
		/** The root domain of the MX hostname, e.g. google.com or outlook.com. null when mx_host is null. */
		mx_domain?: AnymailFinderJsonValue | null;
		/** The domain's primary MX hostname, or null if no email was found. */
		mx_host?: AnymailFinderJsonValue | null;
		/** Name of the company at which the returned email lives. Populated when email_status is valid, otherwise null. */
		person_company_name?: AnymailFinderJsonValue | null;
		/** Full name of the person we found the email for. May reflect a LinkedIn-extended version of the supplied name. Populated when email_status is valid, otherwise null. */
		person_full_name?: AnymailFinderJsonValue | null;
		/** Job title of the person, sourced from LinkedIn. Populated when email_status is valid AND a LinkedIn URL was provided whose profile we successfully fetched. Otherwise null. */
		person_job_title?: AnymailFinderJsonValue | null;
		/** The email only when email_status is valid. Otherwise null. */
		valid_email?: AnymailFinderJsonValue | null;
	};
	'emails.reportBad': {
		/** Your request original input. */
		input?: Record<string, AnymailFinderJsonValue> | null;
	};
	'emails.reverseLookup': {
		/** Your request original input. */
		input?: Record<string, AnymailFinderJsonValue> | null;
		/** Number of credits charged for this request. */
		credits_charged?: AnymailFinderJsonValue | null;
		/** The person's company name. */
		person_company_name?: AnymailFinderJsonValue | null;
		/** The full name of the person. */
		person_full_name?: AnymailFinderJsonValue | null;
		/** The job title of the person. */
		person_job_title?: AnymailFinderJsonValue | null;
		/** The LinkedIn profile URL of the person, or null if not found. */
		person_linkedin_url?: AnymailFinderJsonValue | null;
		/** The lookup status. One of the following: found, not_found. */
		person_status?: AnymailFinderJsonValue | null;
	};
	'emails.verify': {
		/** Your request original input. */
		input?: Record<string, AnymailFinderJsonValue> | null;
		/** Number of credits charged for this request. */
		credits_charged?: AnymailFinderJsonValue | null;
		/** The result of the email validation: 'valid', 'risky' or 'invalid'. */
		email_status?: AnymailFinderJsonValue | null;
		/** The root domain of the MX hostname, e.g. google.com or outlook.com. null if mx_host is null. */
		mx_domain?: AnymailFinderJsonValue | null;
		/** The domain's primary MX hostname, or null if none found. */
		mx_host?: AnymailFinderJsonValue | null;
	};
	'geoLeads.create': {
		/** The current status of the GeoLead search: - "extraction_queued": The search for companies matching the specified criteria is queued and will start soon. - "extraction_running": The search for companies is in progress. - "queued": The search for emails of the found companies is queued and will… */
		status?: AnymailFinderJsonValue | null;
		counts?: {
			failed?: AnymailFinderJsonValue | null;
			found_unknown?: AnymailFinderJsonValue | null;
			found_valid?: AnymailFinderJsonValue | null;
			not_found?: AnymailFinderJsonValue | null;
			total?: AnymailFinderJsonValue | null;
		} | null;
		created_at?: AnymailFinderJsonValue | null;
		credits_needed?: AnymailFinderJsonValue | null;
		file_name?: AnymailFinderJsonValue | null;
		find_company_emails?: AnymailFinderJsonValue | null;
		find_decision_maker_categories?: Array<AnymailFinderJsonValue> | null;
		id?: AnymailFinderJsonValue | null;
		latitude?: AnymailFinderJsonValue | null;
		longitude?: AnymailFinderJsonValue | null;
		paid?: AnymailFinderJsonValue | null;
		query?: AnymailFinderJsonValue | null;
		radius_km?: AnymailFinderJsonValue | null;
		result_limit?: AnymailFinderJsonValue | null;
		started_running_at?: AnymailFinderJsonValue | null;
	};
	'geoLeads.download': Array<AnymailFinderJsonValue>;
	'geoLeads.get': {
		/** The current status of the GeoLead search: - "extraction_queued": The search for companies matching the specified criteria is queued and will start soon. - "extraction_running": The search for companies is in progress. - "queued": The search for emails of the found companies is queued and will… */
		status?: AnymailFinderJsonValue | null;
		counts?: {
			failed?: AnymailFinderJsonValue | null;
			found_unknown?: AnymailFinderJsonValue | null;
			found_valid?: AnymailFinderJsonValue | null;
			not_found?: AnymailFinderJsonValue | null;
			total?: AnymailFinderJsonValue | null;
		} | null;
		created_at?: AnymailFinderJsonValue | null;
		credits_needed?: AnymailFinderJsonValue | null;
		file_name?: AnymailFinderJsonValue | null;
		find_company_emails?: AnymailFinderJsonValue | null;
		find_decision_maker_categories?: Array<AnymailFinderJsonValue> | null;
		id?: AnymailFinderJsonValue | null;
		latitude?: AnymailFinderJsonValue | null;
		longitude?: AnymailFinderJsonValue | null;
		paid?: AnymailFinderJsonValue | null;
		query?: AnymailFinderJsonValue | null;
		radius_km?: AnymailFinderJsonValue | null;
		result_limit?: AnymailFinderJsonValue | null;
		started_running_at?: AnymailFinderJsonValue | null;
	};
};
