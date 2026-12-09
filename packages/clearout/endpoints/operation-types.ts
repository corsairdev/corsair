// Generated from Clearout's OpenAPI spec (https://docs.clearout.io/developers/api,
// fetched 2026-12-09); clearout-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type ClearoutJsonValue =
	| null
	| boolean
	| number
	| string
	| ClearoutJsonValue[]
	| { [key: string]: ClearoutJsonValue | undefined };

export const CLEAROUT_OPERATION_IDS = [
	'account.getCredits',
	'account.getLimits',
	'account.getPlans',
	'companies.lookupByDomain',
	'companies.suggestDomains',
	'domains.lookupMx',
	'domains.lookupWhois',
	'emailFinder.find',
	'emailFinder.getQueuedResult',
	'emailVerifier.checkBusiness',
	'emailVerifier.checkCatchAll',
	'emailVerifier.checkDisposable',
	'emailVerifier.checkFree',
	'emailVerifier.checkGibberish',
	'emailVerifier.checkRole',
	'emailVerifier.verify',
	'finderLists.cancel',
	'finderLists.delete',
	'finderLists.download',
	'finderLists.getStatus',
	'finderLists.list',
	'finderLists.start',
	'leads.lookupByEmail',
	'leads.lookupByProfile',
	'names.validate',
	'verificationLists.cancel',
	'verificationLists.delete',
	'verificationLists.download',
	'verificationLists.getStatus',
	'verificationLists.list',
	'verificationLists.start',
] as const;

export type ClearoutOperationId = (typeof CLEAROUT_OPERATION_IDS)[number];

/** Addon subscription details */
export type ClearoutAddonType = {
	/** Name of the addon */
	name?: string | null;
	/** Current status of the addon */
	status?: string | null;
	/** Type of the addon */
	type?: string | null;
	/** Charge information for the addon */
	charge?: string | null;
	/** Date of the next charge renewal */
	next_charge_renewal?: string | null;
};

export type ClearoutAddressType = {
	full_address?: string | null;
	state?: string | null;
	city?: string | null;
	country?: string | null;
	country_code?: string | null;
};

/** API rate limit information for a specific service */
export type ClearoutApiRateLimitType = {
	/** Total API rate limit */
	total?: string | null;
	/** Remaining API rate limit */
	remaining?: string | null;
	/** Timestamp when the rate limit resets */
	next_limit_reset?: string | null;
};

export type ClearoutBulkCancelSuccessResponseType = {
	status?: string | null;
	data?: {
		name?: string | null;
		type?: string | null;
		created_on?: string | null;
	} | null;
};

export type ClearoutBulkEmailFinderFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutBulkEmailFinderProgressStatusFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutBulkEmailFinderProgressStatusSuccessResponseType = {
	status?: string | null;
	data?: {
		progress_status?: string | null;
		percentile?: number | null;
	} | null;
};

export type ClearoutBulkEmailFinderSuccessResponseType = {
	status?: string | null;
	data?: {
		list_id?: string | null;
	} | null;
};

export type ClearoutBulkFailureListNotAvailableResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutBulkFailureListNotRunningResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutBulkFinderResultDownloadFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutBulkFinderResultDownloadResultFileExpiredResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutBulkFinderResultDownloadSuccessResponseType = {
	status?: string | null;
	data?: {
		url?: string | null;
	} | null;
};

export type ClearoutBulkSuccessResponseType = {
	status?: string | null;
	data?: {
		name?: string | null;
		source?: string | null;
		created_on?: string | null;
	} | null;
};

export type ClearoutBulkVerifyDailyLimitReachedResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutBulkVerifyFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutBulkVerifyProgressStatusDailyLimitReachedResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutBulkVerifyProgressStatusDeepVerifyRejectedResponseType = {
	status?: string | null;
	error?: {
		/** 3025 - the list exceeds your Deep Verify list size limit, 3024 - Deep Verify of the list would take longer than the allowed limit */
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutBulkVerifyProgressStatusFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutBulkVerifyProgressStatusSuccessResponseType = {
	status?: string | null;
	data?: {
		/** Status of the verify request, e.g. 'running', 'completed'. Deep Verify lists report 'deep_verify_in_progress' between the two */
		progress_status?: string | null;
		/** Progress of the standard verification pass, stays at or near 100 while progress_status is 'deep_verify_in_progress' */
		percentile?: number | null;
	} | null;
};

export type ClearoutBulkVerifyResultDownloadFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutBulkVerifyResultDownloadResultFileExpiredResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutBulkVerifyResultDownloadSuccessResponseType = {
	status?: string | null;
	data?: {
		url?: string | null;
	} | null;
};

export type ClearoutBulkVerifySuccessResponseType = {
	status?: string | null;
	data?: {
		list_id?: string | null;
	} | null;
};

export type ClearoutBusinessAccountVerifyFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutBusinessAccountVerifySuccessResponseType = {
	status?: string | null;
	data?: {
		email_address?: string | null;
		business_account?: string | null;
		verified_on?: string | null;
		time_taken?: number | null;
	} | null;
};

export type ClearoutCatchAllVerifyFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutCatchAllVerifySuccessResponseType = {
	status?: string | null;
	data?: {
		email_address?: string | null;
		catchall?: string | null;
		verified_on?: string | null;
		time_taken?: number | null;
	} | null;
};

export type ClearoutCompanyAddressType = {
	full_address?: string | null;
	country?: string | null;
	country_code?: string | null;
};

export type ClearoutCompanyLeadType = {
	id?: string | null;
	type?: string | null;
	name?: string | null;
	profile_picture?: string | null;
	linkedin_url?: string | null;
	addresses?: ClearoutCompanyAddressType | null;
};

/** Concurrency limit information for bulk operations */
export type ClearoutConcurrencyLimitType = {
	/** Total concurrency limit */
	total?: string | null;
	/** Remaining concurrency limit */
	remaining?: string | null;
};

export type ClearoutCreditsDataType = {
	/** Total credits available in the account (sum of pay_as_you_go, subscription and reccuring_credits) */
	total_remaining_credits?: number | null;
	/** Remaining credits split by plan type */
	plan_remaining_credits?: {
		/** Credits available from pay-as-you-go plan */
		pay_as_you_go?: number | null;
		/** Credits available from subscription plan */
		subscription?: number | null;
		/** Credits available from recurring credit allocation */
		reccuring_credits?: number | null;
	} | null;
	/** Minimum threshold to trigger low credit alert, 0 when low credit balance alert is disabled */
	low_credit_balance_min_threshold?: number | null;
};

export type ClearoutDisposableVerifyFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutDisposableVerifySuccessResponseType = {
	status?: string | null;
	data?: {
		email_address?: string | null;
		disposable?: string | null;
		verified_on?: string | null;
		time_taken?: number | null;
	} | null;
};

export type ClearoutEmailFinderListResponse = {
	data?: Array<{
		list_id?: string | null;
		name?: string | null;
		/** Source of the list */
		type?: string | null;
		action_inprogress?: {
			action?: string | null;
			status?: string | null;
		} | null;
		last_processed_on?: string | null;
		created_on?: string | null;
		email_finder_result?: {
			total?: number | null;
			duplicate?: {
				value?: number | null;
				percentage?: number | null;
			} | null;
			found?: {
				found?: number | null;
				percentage?: number | null;
			} | null;
			billable?: number | null;
			business?: {
				value?: number | null;
				percentage?: number | null;
			} | null;
			role?: {
				value?: number | null;
				percentage?: number | null;
			} | null;
			confidence_score?: {
				/** Average confidence score across the found emails */
				average?: number | null;
			} | null;
			confidence_level?: string | null;
			/** Time taken in milliseconds */
			time_taken?: number | null;
		} | null;
	}> | null;
	page_info?: {
		limit?: number | null;
		has_more?: boolean | null;
		/** Use this value as `start_after` for next page */
		last_cursor?: string | null;
	} | null;
};

export type ClearoutEmailVerifierListResponse = {
	data?: Array<{
		list_id?: string | null;
		name?: string | null;
		/** Source of the list */
		type?: string | null;
		action_inprogress?: {
			action?: string | null;
			status?: string | null;
		} | null;
		last_verified_on?: string | null;
		last_cancelled_on?: string | null;
		result_expires_on?: string | null;
		last_exported_on?: string | null;
		non_verified_list_expires_on?: string | null;
		last_analysed_on?: string | null;
		created_on?: string | null;
	}> | null;
	page_info?: {
		limit?: number | null;
		has_more?: boolean | null;
		/** Use this value as `start_after` for next page */
		last_cursor?: string | null;
	} | null;
};

/** Service-specific limits for email verify API */
export type ClearoutEmailVerifyLimitsType = {
	api_rate_limit?: ClearoutApiRateLimitType | null;
	bulk_concurrency_limit?: ClearoutConcurrencyLimitType | null;
};

export type ClearoutFreeAccountVerifyFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutFreeAccountVerifySuccessResponseType = {
	status?: string | null;
	data?: {
		email_address?: string | null;
		free_account?: string | null;
		verified_on?: string | null;
		time_taken?: number | null;
	} | null;
};

export type ClearoutGibberishAccountVerifyFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutGibberishAccountVerifySuccessResponseType = {
	status?: string | null;
	data?: {
		email_address?: string | null;
		gibberish?: string | null;
		verified_on?: string | null;
		time_taken?: number | null;
	} | null;
};

export type ClearoutInstantEmailFinderFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutInstantEmailFinderStatusFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutInstantEmailFinderStatusSuccessResponseType = {
	status?: string | null;
	data?: {
		emails?: Array<{
			email_address?: string | null;
			role?: string | null;
			business?: string | null;
		}> | null;
		first_name?: string | null;
		last_name?: string | null;
		full_name?: string | null;
		domain?: string | null;
		confidence_score?: number | null;
		total?: number | null;
		company?: {
			name?: string | null;
		} | null;
		found_on?: string | null;
	} | null;
};

export type ClearoutInstantEmailFinderSuccessResponseType = {
	status?: string | null;
	data?: {
		emails?: Array<{
			email_address?: string | null;
			role?: string | null;
			business?: string | null;
		}> | null;
		first_name?: string | null;
		last_name?: string | null;
		full_name?: string | null;
		domain?: string | null;
		confidence_score?: number | null;
		total?: number | null;
		company?: {
			name?: string | null;
		} | null;
		found_on?: string | null;
	} | null;
};

export type ClearoutInstantVerifyFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutInstantVerifySuccessResponseType = {
	/** Response Object status */
	status?: string | null;
	data?: {
		email_address?: string | null;
		safe_to_send?: string | null;
		status?: string | null;
		verified_on?: string | null;
		time_taken?: number | null;
		sub_status?: {
			code?: number | null;
			desc?: string | null;
		} | null;
		detail_info?: {
			mx_record?: string | null;
			smtp_provider?: string | null;
			account?: string | null;
			domain?: string | null;
		} | null;
		disposable?: string | null;
		free?: string | null;
		role?: string | null;
		gibberish?: string | null;
		suggested_email_address?: string | null;
		profile?: string | null;
		bounce_type?: string | null;
	} | null;
};

export type ClearoutLeadType = {
	id?: string | null;
	type?: string | null;
	name?: string | null;
	contructed_title?: string | null;
	profile_picture?: string | null;
	linkedin_url?: string | null;
	title?: string | null;
	company_name?: string | null;
	company_domain?: string | null;
	addresses?: Array<ClearoutAddressType> | null;
	total_experience_in_months?: number | null;
};

/** Account service limits and concurrency restrictions */
export type ClearoutLimitsDataType = {
	email_verify?: ClearoutEmailVerifyLimitsType | null;
};

/** User's current plan and addons information */
export type ClearoutMyPlansDataType = {
	current_plan?: ClearoutPlanType | null;
	/** List of active addons for the account */
	addons?: Array<ClearoutAddonType> | null;
};

export type ClearoutNameValidateSuccessResponseType = {
	/** Response Object status */
	status?: string | null;
	data?: {
		/** Original input name */
		input_name?: string | null;
		/** Validation status */
		status?: string | null;
		/** Whether the name contains profanity */
		profanity?: boolean | null;
		/** Whether the name is gibberish */
		gibberish?: boolean | null;
		/** Time taken to process in milliseconds */
		time_taken?: number | null;
	} | null;
};

/** Plan information for the current subscription */
export type ClearoutPlanType = {
	/** Name of the plan */
	name?: string | null;
	/** Current status of the plan */
	status?: string | null;
	/** Type of the plan */
	type?: string | null;
	/** Charge information for the plan */
	charge?: string | null;
	/** Date when next credits will be allocated */
	next_credit_allocation?: string | null;
	/** Date of the next charge renewal */
	next_charge_renewal?: string | null;
};

export type ClearoutReverseLookupDomainSuccessResponseType = {
	/** Response Object status */
	status?: string | null;
	data?: {
		name?: string | null;
		lead?: ClearoutCompanyLeadType | null;
	} | null;
};

export type ClearoutReverseLookupEmailSuccessResponseType = {
	/** Response Object status */
	status?: string | null;
	data?: {
		email_address?: string | null;
		lead?: ClearoutLeadType | null;
	} | null;
};

export type ClearoutReverseLookupLinkedinSuccessResponseType = {
	/** Response Object status */
	status?: string | null;
	data?: {
		lead?: ClearoutLeadType | null;
	} | null;
};

export type ClearoutRoleAccountVerifyFailureResponseType = {
	status?: string | null;
	error?: {
		code?: number | null;
		message?: string | null;
	} | null;
};

export type ClearoutRoleAccountVerifySuccessResponseType = {
	status?: string | null;
	data?: {
		email_address?: string | null;
		role_account?: string | null;
		verified_on?: string | null;
		time_taken?: number | null;
	} | null;
};

export type ClearoutOperationInputs = {
	'account.getCredits': Record<string, never>;
	'account.getLimits': Record<string, never>;
	'account.getPlans': Record<string, never>;
	'companies.lookupByDomain': {
		/** Domain name to lookup */
		name: string;
	};
	'companies.suggestDomains': {
		/** A company name or domain or even the website URL */
		query: string;
	};
	'domains.lookupMx': {
		/** Find MX records for domain */
		domain: string;
		/** Request wait time (in milliseconds), Maximum allowed wait time should not exceed 110000 milliseconds */
		timeout?: number;
	};
	'domains.lookupWhois': {
		/** Find Whois record for domain */
		domain: string;
		/** Request wait time (in milliseconds), Maximum allowed wait time should not exceed 110000 milliseconds */
		timeout?: number;
	};
	'emailFinder.find': {
		/** Name of the person (eg:- Mr. Tony Stark or Robert Downey Jr.) */
		name: string;
		/** Domain or Company name (eg:- marvel.com or Marvel Entertainment Company) */
		domain: string;
		/** Request wait time (in milliseconds) */
		timeout?: number;
		/** Flag to indicate whether email discovery can be performed in background even after the request timed out, this will help to retrieve result later using queue id or downloaded from Clearout App -> My Activities. Setting 'false' will stop the email discovery immediately when timeout occured */
		queue?: boolean;
	};
	'emailFinder.getQueuedResult': {
		/** Queue ID received as part of the instant email finder response object */
		qid: string;
	};
	'emailVerifier.checkBusiness': {
		email: string;
		timeout?: number;
	};
	'emailVerifier.checkCatchAll': {
		email: string;
		timeout?: number;
	};
	'emailVerifier.checkDisposable': {
		email: string;
		timeout?: number;
	};
	'emailVerifier.checkFree': {
		email: string;
		timeout?: number;
	};
	'emailVerifier.checkGibberish': {
		email: string;
		timeout?: number;
	};
	'emailVerifier.checkRole': {
		email: string;
		timeout?: number;
	};
	'emailVerifier.verify': {
		email: string;
		/** Request wait time (in milliseconds), Maximum allowed wait time should not exceed 180,000 milliseconds */
		timeout?: number;
	};
	'finderLists.cancel': {
		/** Pass the value of bulk list_id property from response object */
		list_id: string;
	};
	'finderLists.delete': {
		/** Pass the value of bulk list_id property from response object */
		list_id: string;
		/** Set this value to true when download request is in progress, otherwise list removal will be denied */
		ignore_result?: boolean;
	};
	'finderLists.download': {
		/** Pass the value of bulk list_id property from response object */
		list_id: string;
	};
	'finderLists.getStatus': {
		/** Pass the value of bulk list_id property from response object */
		list_id: string;
	};
	'finderLists.list': {
		/** Number of records to fetch (max 100) */
		limit: number;
		/** Cursor for pagination. - Pass null for first request - Use `page_info.last_cursor` from previous response for next page */
		start_after?: string | null;
		/** Filters to refine the email finder list results. If `filter` is omitted, lists created in the last 30 days (`ps_last_30_days_including_today`) are returned. */
		filter?: {
			/** Select any one predefined date range to filter results based on `created_on`. Required when `filter` is provided. */
			date_range:
				| 'ps_today'
				| 'ps_yesterday'
				| 'ps_last_24_hours'
				| 'ps_this_week_mon_today'
				| 'ps_last_7_days_including_today'
				| 'ps_last_week_mon_sun'
				| 'ps_this_month'
				| 'ps_last_30_days';
			/** Filter lists based on processing status. If not provided, results will include all processing statuses. */
			processed?: 'non_processed' | 'processed' | 'in_progress' | 'cancelled';
		};
	};
	'finderLists.start': {
		/** Whether to allow file with the same name and size that match with your recent upload */
		ignore_duplicate_file?: boolean;
		/** UTF-8 CSV text with one header row and at most 100 contact rows. */
		csv: string;
	};
	'leads.lookupByEmail': {
		/** Email address to lookup */
		email_address: string;
	};
	'leads.lookupByProfile': {
		/** LinkedIn profile URL to lookup */
		url: string;
	};
	'names.validate': {
		/** The full name or name string to validate. */
		name: string;
		/** Optional validation settings. */
		settings?: {
			/** Adjusts the sensitivity of the AI model's gibberish detection. Allowed values are off, medium, high. */
			gibberish_threshold?: string;
		};
		/** Request timeout in milliseconds */
		timeout?: number;
	};
	'verificationLists.cancel': {
		/** Pass the value of bulk list_id property from response object */
		list_id: string;
	};
	'verificationLists.delete': {
		/** Pass the value of bulk list_id property from response object */
		list_id: string;
		/** Set this value to true when download request is in progress, otherwise list removal will be denied */
		ignore_result?: boolean;
	};
	'verificationLists.download': {
		/** Pass the value of bulk list_id property from response object */
		list_id: string;
	};
	'verificationLists.getStatus': {
		/** Pass the value of bulk verify list_id property from response object */
		list_id: string;
	};
	'verificationLists.list': {
		/** Number of records to fetch (max 100) */
		limit?: number;
		/** Cursor for pagination. - Pass null for first request - Use `page_info.last_cursor` from previous response */
		start_after?: string | null;
		/** Filters to refine the email verifier list results. If `filter` is omitted, lists created in the last 30 days (`ps_last_30_days_including_today`) are returned. */
		filter?: {
			/** Select any one predefined date range to filter results based on `created_on`. Required when `filter` is provided. */
			date_range:
				| 'ps_today'
				| 'ps_yesterday'
				| 'ps_last_24_hours'
				| 'ps_this_week_mon_today'
				| 'ps_last_7_days_including_today'
				| 'ps_last_week_mon_sun'
				| 'ps_this_month'
				| 'ps_last_30_days';
			/** Filter lists based on verification status. If not provided, results will include all verification statuses. */
			verified?: 'non_verified' | 'verified' | 'in_progress' | 'cancelled';
			/** Filter lists based on source type. If not provided, results will include all source types. */
			type?:
				| 'upload'
				| 'leads'
				| 'mailchimp'
				| 'active_campaign'
				| 'moosend'
				| 'sendgrid'
				| 'automizy'
				| 'hubspot'
				| 'mailerlite'
				| 'clevertap'
				| 'apollo'
				| 'lemlist'
				| 'go_high_level'
				| 'kit'
				| 'zoho'
				| 'skylead';
		};
	};
	'verificationLists.start': {
		/** Choose highest_accuracy or fastest_turnaround. Clearout defaults to highest_accuracy. */
		optimize?: 'highest_accuracy' | 'fastest_turnaround';
		/** Whether to allow file with the same name and size that match with your recent upload */
		ignore_duplicate_file?: boolean;
		/** UTF-8 CSV text with one header row and at most 100 contact rows. */
		csv: string;
	};
};

export type ClearoutOperationOutputs = {
	'account.getCredits': {
		/** Response status */
		status?: string | null;
		data?: ClearoutCreditsDataType | null;
	};
	'account.getLimits': {
		/** Response status */
		status?: string | null;
		data?: ClearoutLimitsDataType | null;
	};
	'account.getPlans': {
		/** Response status */
		status?: string | null;
		data?: ClearoutMyPlansDataType | null;
	};
	'companies.lookupByDomain': ClearoutReverseLookupDomainSuccessResponseType;
	'companies.suggestDomains':
		| Record<string, ClearoutJsonValue>
		| Array<Record<string, ClearoutJsonValue>>;
	'domains.lookupMx': {
		status?: string | null;
		data?: {
			domain?: string | null;
			mx_records?: Array<{
				exchange?: string | null;
				priority?: number | null;
			}> | null;
		} | null;
	};
	'domains.lookupWhois': {
		status?: string | null;
		data?: Record<string, ClearoutJsonValue> | null;
	};
	'emailFinder.find':
		| ClearoutInstantEmailFinderSuccessResponseType
		| ClearoutInstantEmailFinderFailureResponseType;
	'emailFinder.getQueuedResult':
		| ClearoutInstantEmailFinderStatusSuccessResponseType
		| ClearoutInstantEmailFinderStatusFailureResponseType;
	'emailVerifier.checkBusiness':
		| ClearoutBusinessAccountVerifySuccessResponseType
		| ClearoutBusinessAccountVerifyFailureResponseType;
	'emailVerifier.checkCatchAll':
		| ClearoutCatchAllVerifySuccessResponseType
		| ClearoutCatchAllVerifyFailureResponseType;
	'emailVerifier.checkDisposable':
		| ClearoutDisposableVerifySuccessResponseType
		| ClearoutDisposableVerifyFailureResponseType;
	'emailVerifier.checkFree':
		| ClearoutFreeAccountVerifySuccessResponseType
		| ClearoutFreeAccountVerifyFailureResponseType;
	'emailVerifier.checkGibberish':
		| ClearoutGibberishAccountVerifySuccessResponseType
		| ClearoutGibberishAccountVerifyFailureResponseType;
	'emailVerifier.checkRole':
		| ClearoutRoleAccountVerifySuccessResponseType
		| ClearoutRoleAccountVerifyFailureResponseType;
	'emailVerifier.verify':
		| ClearoutInstantVerifySuccessResponseType
		| ClearoutInstantVerifyFailureResponseType;
	'finderLists.cancel':
		| ClearoutBulkCancelSuccessResponseType
		| ClearoutBulkFailureListNotAvailableResponseType
		| ClearoutBulkFailureListNotRunningResponseType;
	'finderLists.delete':
		| ClearoutBulkSuccessResponseType
		| ClearoutBulkFailureListNotAvailableResponseType;
	'finderLists.download':
		| ClearoutBulkFinderResultDownloadSuccessResponseType
		| ClearoutBulkFinderResultDownloadFailureResponseType
		| ClearoutBulkFinderResultDownloadResultFileExpiredResponseType;
	'finderLists.getStatus':
		| ClearoutBulkEmailFinderProgressStatusSuccessResponseType
		| ClearoutBulkEmailFinderProgressStatusFailureResponseType;
	'finderLists.list': ClearoutEmailFinderListResponse;
	'finderLists.start':
		| ClearoutBulkEmailFinderSuccessResponseType
		| ClearoutBulkEmailFinderFailureResponseType;
	'leads.lookupByEmail': ClearoutReverseLookupEmailSuccessResponseType;
	'leads.lookupByProfile': ClearoutReverseLookupLinkedinSuccessResponseType;
	'names.validate': ClearoutNameValidateSuccessResponseType;
	'verificationLists.cancel':
		| ClearoutBulkCancelSuccessResponseType
		| ClearoutBulkFailureListNotAvailableResponseType
		| ClearoutBulkFailureListNotRunningResponseType;
	'verificationLists.delete':
		| ClearoutBulkSuccessResponseType
		| ClearoutBulkFailureListNotAvailableResponseType;
	'verificationLists.download':
		| ClearoutBulkVerifyResultDownloadSuccessResponseType
		| ClearoutBulkVerifyResultDownloadFailureResponseType
		| ClearoutBulkVerifyResultDownloadResultFileExpiredResponseType;
	'verificationLists.getStatus':
		| ClearoutBulkVerifyProgressStatusSuccessResponseType
		| ClearoutBulkVerifyProgressStatusFailureResponseType
		| ClearoutBulkVerifyProgressStatusDailyLimitReachedResponseType
		| ClearoutBulkVerifyProgressStatusDeepVerifyRejectedResponseType;
	'verificationLists.list': ClearoutEmailVerifierListResponse;
	'verificationLists.start':
		| ClearoutBulkVerifySuccessResponseType
		| ClearoutBulkVerifyFailureResponseType
		| ClearoutBulkVerifyDailyLimitReachedResponseType;
};
