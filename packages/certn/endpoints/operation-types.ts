// Generated from Certn's OpenAPI spec (https://centric-api-docs.certn.co/openapi.json,
// fetched 2026-12-11); certn-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type CertnJsonValue =
	| null
	| boolean
	| number
	| string
	| CertnJsonValue[]
	| { [key: string]: CertnJsonValue | undefined };

export const CERTN_OPERATION_IDS = [
	'account.get',
	'auditEvents.list',
	'cases.cancel',
	'cases.generateReport',
	'cases.get',
	'cases.list',
	'cases.order',
	'cases.orderPackage',
	'cases.respondToCheck',
	'cases.setDecision',
	'events.list',
	'files.get',
	'files.list',
	'groups.create',
	'groups.deactivate',
	'groups.get',
	'groups.list',
	'groups.listBundles',
	'invoices.get',
	'invoices.list',
	'legacyCases.get',
	'legacyCases.list',
	'packages.activate',
	'packages.create',
	'packages.deactivate',
	'packages.list',
	'questionnaires.list',
	'reports.getStatus',
	'tags.create',
	'tags.list',
	'templates.listCredentialVerifications',
	'templates.listCreditReports',
	'templates.listCriminalRecords',
	'templates.listEmploymentVerifications',
	'templates.listReferences',
	'users.create',
	'users.get',
	'users.list',
	'users.update',
] as const;

export type CertnOperationId = (typeof CERTN_OPERATION_IDS)[number];

export type CertnAddressInputFieldInput = {
	country: string;
	administrative_division_1: string;
	administrative_division_2?: string | null;
	locality: string;
	address_line_1: string;
	postal_code: string;
	unit_number: string;
};

/** * `MEETS_CRITERIA` - MEETS_CRITERIA * `CRITERIA_NOT_MET` - CRITERIA_NOT_MET */
export type CertnDecisionEnumInput = 'MEETS_CRITERIA' | 'CRITERIA_NOT_MET';

/** * `en-CA` - English (Canada) * `en-US` - English (United States) * `en-GB` - English (United Kingdom) * `en-AU` - English (Australia) * `fr-CA` - Français (Canada) */
export type CertnLanguageInput =
	| 'en-CA'
	| 'en-US'
	| 'en-GB'
	| 'en-AU'
	| 'fr-CA';

export type CertnManualIdentityVerificationInputInput = {
	/** Confirm the applicant's identity was manually verified. */
	identity_manually_verified: boolean;
	/** Full name of the person who performed the manual identity verification. */
	name_of_verifier: string;
	/** DBS identity checking route used for this verification. */
	manual_idv_route_used?: string;
	/** How identity documents were reviewed with the applicant. */
	manual_idv_document_review_method?: string;
	/** Explain why documents were not reviewed in person. */
	manual_idv_not_in_person_reason?: string;
	/** Explain why a video call with physical documents was not practical. */
	manual_idv_option2_not_practical_reason?: string;
	/** Identity details as shown on the applicant's ID. */
	manual_idv_identity_on_document?: Record<string, CertnJsonValue>;
	/** Identity documents collected during manual verification. Upload each file with POST /api/public/files/upload/ and reference the returned file id in documents[].file_key. */
	documents?: Array<CertnManualIdvDocumentInput>;
};

export type CertnManualIdvDocumentInput = {
	/** Document group per DBS manual identity checking guidance. */
	document_group: string;
	/** Specific document type within the selected group. */
	document_type: string;
	/** Uploaded file id returned by POST /api/public/files/upload/. */
	file_key: string;
	/** Original filename for the uploaded document. */
	file_name: string;
	/** Required when document_type is PASSPORT. */
	passport_details?: Record<string, CertnJsonValue>;
	/** Required when document_type is CURRENT_DRIVING_LICENCE_PHOTOCARD. */
	uk_driving_licence_details?: Record<string, CertnJsonValue>;
};

/** * `SMS` - SMS */
export type CertnNotificationChannelsEnumInput = 'SMS';

/** * `EMPLOYMENT` - Employment (HR) * `TENANCY` - Tenancy (PM) * `INVESTING` - Investing * `INSURANCE` - Insurance * `LENDING` - Lending * `CONSUMER` - As directed by consumer * `LICENSING` - Licensing / Registration */
export type CertnPermissiblePurposeEnumInput =
	| 'EMPLOYMENT'
	| 'TENANCY'
	| 'INVESTING'
	| 'INSURANCE'
	| 'LENDING'
	| 'CONSUMER'
	| 'LICENSING';

export type CertnRoleEnumInput =
	| 'BILLING'
	| 'MANAGER'
	| 'CONTRIBUTOR'
	| 'REQUESTOR';

export type CertnOutAccountDetail = {
	id?: string | null;
	legacy_id?: string | null;
	legacy_source?: (CertnOutLegacySourceEnum | CertnOutNullEnum) | null;
	auth0_id?: string | null;
	auth0_name?: string | null;
	auth0_display_name?: string | null;
	primary_region?: (CertnOutPrimaryRegionEnum | CertnOutNullEnum) | null;
	subsidiary?: CertnOutSubsidiaryEnum | null;
	/** Determined by the type of agreement the client has signed with Certn. Drives allowable behaviour for API integrations. * `STANDARD_CLIENT` - Standard Client * `RESELLER_CLIENT` - Reseller Client * `REFERRAL_CLIENT` - Referral Client * `CONSUMER_CLIENT` - Consumer Client * `INTERNAL_CLIENT` -… */
	client_type?: CertnOutClientTypeEnum | null;
	account_manager?: string | null;
};

export type CertnOutAdjudicationScoreEnum = string;

/** * `NONE` - None * `PROSPECT` - Prospect * `OFFER_PENDING` - Offer Pending * `PRE_ADVERSE_ACTION` - Pre Adverse Action * `POST_ADVERSE_ACTION` - Post Adverse Action * `OFFER_ACCEPTED` - Offer Accepted * `ARCHIVED` - Archived */
export type CertnOutAdjudicationStatusEnum = string;

export type CertnOutAdjudicationSubScoreEnum = string;

/** * `NCCHC` - NCCHC * `AFP` - AFP */
export type CertnOutAustralianCriminalPreferenceEnum = string;

/** * `STANDARD_AUSTRALIAN_NCCHC_1` - Standard Australian Nationally Coordinated Criminal History Check * `VOLUNTEER_AUSTRALIAN_NCCHC_1` - Volunteer Australian Nationally Coordinated Criminal History Check */
export type CertnOutAustralianNcchcCheckTypeEnum = string;

export type CertnOutBlankEnum = string;

export type CertnOutBundlesList = {
	bundles?: Array<CertnOutPublicBundleList> | null;
};

/** * `BASIC` - Basic * `ENHANCED` - Enhanced */
export type CertnOutCanadianCriminalPreferenceEnum = string;

export type CertnOutCaseDetail = {
	id?: string | null;
	short_id?: string | null;
	created?: string | null;
	completed_on?: string | null;
	/** The overall score of the case. This field is `null` until all checks are closed (i.e. `COMPLETE` or `CANCELLED`) and a score has been determined — score descriptions are listed in order of precedence, and the first score whose conditions are met below determines the overall case score. -… */
	overall_score?: (CertnOutAdjudicationScoreEnum | CertnOutNullEnum) | null;
	applicant_language?: CertnOutLanguage | null;
	group?: string | null;
	email_address?: string | null;
	check_types_with_arguments?: Record<string, CertnJsonValue> | null;
	/** The overall status of the case. Before the applicant submits the case's application, the case status is the applicant status. After the applicant submits, the case status is derived from its check(s) — status descriptions are listed in order of precedence, and the first status whose conditions… */
	overall_status?: CertnOutOverallStatusEnum | null;
	ordered_by?: string | null;
	decision?: CertnOutClientPortalDecision | null;
	checks?: Array<CertnOutCaseDetailChecks> | null;
	tags?: Array<CertnOutCaseDetailTags> | null;
	/** Bundle IDs that were ordered and linked to the case. */
	bundles?: (string | Array<string>) | null;
	/** A list of IDs for cases linked to this case (e.g., co-applicants). */
	linked_cases?: (string | Array<string>) | null;
	/** The ID of the primary case, if this case is a linked case */
	primary_case?: string | null;
	/** Pre-invoice billing estimate for the case, or `null`. The whole object is `null` when the case-billing feature is not enabled for this reseller; when enabled it is always present (individual subtotals may still be null — see their help_text). */
	billing?: CertnOutPublicCaseBilling | null;
};

export type CertnOutCaseDetailChecks = {
	id?: string | null;
	short_id?: string | null;
	completed_on?: string | null;
	/** The status of the check. - `AWAITING_APPLICANT_SUBMISSION`: Check successfully created and is waiting for the applicant to submit the application - `PENDING_FULFILLMENT`: Check is ready for fulfillment - `IN_PROGRESS`: Check is being fulfilled - `SUBMITTED_TO_SOURCE`: Check has been submitted to… */
	status?: CertnOutStatus315Enum | null;
	/** The score of the check. This field is `null` until the check is closed (i.e. `COMPLETE` or `CANCELLED`). - `CLEAR`: Check completed with no issues in results - `REVIEW`: Check completed with results that may require review - `NOT_APPLICABLE`: Scoring does not apply to this check type -… */
	score?: (CertnOutAdjudicationScoreEnum | CertnOutNullEnum) | null;
	/** The sub-score of the check specifies the outcome or reason for the score. This field is `null` until the check is closed (i.e. `COMPLETE` or `CANCELLED`). - `NO_MATCH_FOUND`: No matching records found by the provider - `RESULTS_FOUND`: Matching records were found by the provider - `VERIFIED`:… */
	sub_score?: (CertnOutSubScoreEnum | CertnOutNullEnum) | null;
	/** The adjudication score of the check, determined by client-defined adjudication criteria. This field is `null` if adjudication is not configured or if the check is not closed (i.e. `COMPLETE` or `CANCELLED`). - `CLEAR`: Check completed with no issues in results - `REVIEW`: Check completed with… */
	adjudication_score?:
		| (CertnOutAdjudicationScoreEnum | CertnOutNullEnum)
		| null;
	/** The adjudication sub-score of the check, a finer-grained categorization that specifies the outcome or reason. This field is `null` if adjudication is not configured or if the check is not closed (i.e. `COMPLETE` or `CANCELLED`). - `NO_MATCH_FOUND`: No matching records found by the provider -… */
	adjudication_sub_score?:
		| (CertnOutAdjudicationSubScoreEnum | CertnOutNullEnum)
		| null;
	type?: string | null;
	/** Pre-invoice billing estimate for this check. `null` when the case-billing feature is not enabled for this reseller; an empty object `{}` when the feature is enabled but the check has not yet incurred a billable usage (mirrors `output_claims`); otherwise the populated estimate below.… */
	billing?: CertnOutPublicCheckBilling | null;
};

export type CertnOutCaseDetailTags = {
	id?: string | null;
	name?: string | null;
};

export type CertnOutCaseList = {
	id?: string | null;
	short_id?: string | null;
	created?: string | null;
	completed_on?: string | null;
	/** The overall score of the case. This field is `null` until all checks are closed (i.e. `COMPLETE` or `CANCELLED`) and a score has been determined — score descriptions are listed in order of precedence, and the first score whose conditions are met below determines the overall case score. -… */
	overall_score?: (CertnOutAdjudicationScoreEnum | CertnOutNullEnum) | null;
	group?: string | null;
	email_address?: string | null;
	/** The overall status of the case. Before the applicant submits the case's application, the case status is the applicant status. After the applicant submits, the case status is derived from its check(s) — status descriptions are listed in order of precedence, and the first status whose conditions… */
	overall_status?: CertnOutOverallStatusEnum | null;
	ordered_by?: string | null;
	checks?: Array<CertnOutCaseListChecks> | null;
	tags?: Array<CertnOutCaseListTags> | null;
	/** Bundle IDs that were ordered and linked to the case. */
	bundles?: (string | Array<string>) | null;
};

export type CertnOutCaseListChecks = {
	id?: string | null;
	short_id?: string | null;
	completed_on?: string | null;
	/** The status of the check. - `AWAITING_APPLICANT_SUBMISSION`: Check successfully created and is waiting for the applicant to submit the application - `PENDING_FULFILLMENT`: Check is ready for fulfillment - `IN_PROGRESS`: Check is being fulfilled - `SUBMITTED_TO_SOURCE`: Check has been submitted to… */
	status?: CertnOutStatus315Enum | null;
	/** The score of the check. This field is `null` until the check is closed (i.e. `COMPLETE` or `CANCELLED`). - `CLEAR`: Check completed with no issues in results - `REVIEW`: Check completed with results that may require review - `NOT_APPLICABLE`: Scoring does not apply to this check type -… */
	score?: (CertnOutAdjudicationScoreEnum | CertnOutNullEnum) | null;
	/** The sub-score of the check specifies the outcome or reason for the score. This field is `null` until the check is closed (i.e. `COMPLETE` or `CANCELLED`). - `NO_MATCH_FOUND`: No matching records found by the provider - `RESULTS_FOUND`: Matching records were found by the provider - `VERIFIED`:… */
	sub_score?: (CertnOutSubScoreEnum | CertnOutNullEnum) | null;
	/** The adjudication score of the check, determined by client-defined adjudication criteria. This field is `null` if adjudication is not configured or if the check is not closed (i.e. `COMPLETE` or `CANCELLED`). - `CLEAR`: Check completed with no issues in results - `REVIEW`: Check completed with… */
	adjudication_score?:
		| (CertnOutAdjudicationScoreEnum | CertnOutNullEnum)
		| null;
	/** The adjudication sub-score of the check, a finer-grained categorization that specifies the outcome or reason. This field is `null` if adjudication is not configured or if the check is not closed (i.e. `COMPLETE` or `CANCELLED`). - `NO_MATCH_FOUND`: No matching records found by the provider -… */
	adjudication_sub_score?:
		| (CertnOutAdjudicationSubScoreEnum | CertnOutNullEnum)
		| null;
	type?: string | null;
};

export type CertnOutCaseListTags = {
	id?: string | null;
	name?: string | null;
};

export type CertnOutCaseReportFile = {
	/** If the status is `FAILED`, something went wrong when generating the report. Try the Generate Report endpoint again. * `PENDING` - Pending * `COMPLETE` - Complete * `FAILED` - Failed */
	status?: CertnOutCaseReportFileStatusEnum | null;
};

/** * `PENDING` - Pending * `COMPLETE` - Complete * `FAILED` - Failed */
export type CertnOutCaseReportFileStatusEnum = string;

export type CertnOutCaseReportResponse = {
	case_report_file_id?: string | null;
};

export type CertnOutCheckArguments = {
	umbrella_minimum_address_duration_months?: number | null;
	umbrella_address_history_range_months?: number | null;
	maximum_price?: Record<string, number> | null;
	canadian_criminal_preference?:
		| (CertnOutCanadianCriminalPreferenceEnum | CertnOutNullEnum)
		| null;
	australian_criminal_preference?:
		| (CertnOutAustralianCriminalPreferenceEnum | CertnOutNullEnum)
		| null;
	australian_ncchc_check_type?:
		| (CertnOutAustralianNcchcCheckTypeEnum | CertnOutNullEnum)
		| null;
};

/** * `softcheck` - Softcheck * `equifax` - Equifax * `identity_verification` - Identity Verification * `enhanced_identity_verification` - Enhanced Identity Verification * `criminal_record_check` - Criminal Record Check * `enhanced_criminal_record_check` - Enhanced Criminal Record Check *… */
export type CertnOutChecksEnum = string;

export type CertnOutClientPortalDecision = {
	name?: string | null;
	label?: string | null;
};

/** * `STANDARD_CLIENT` - Standard Client * `RESELLER_CLIENT` - Reseller Client * `REFERRAL_CLIENT` - Referral Client * `CONSUMER_CLIENT` - Consumer Client * `INTERNAL_CLIENT` - Internal Client */
export type CertnOutClientTypeEnum = string;

export type CertnOutCreatePackageResponse = {
	package_id?: string | null;
};

export type CertnOutCreateTagResponse = {
	id?: string | null;
};

export type CertnOutCredentialVerificationCheckArguments = {
	/** Minimum number of credentials to verify */
	minimum?: number | null;
	/** Maximum number of credentials to verify */
	maximum?: number | null;
	/** Whether to allow insufficient credentials when a reason is provided */
	allow_insufficient_with_reason?: boolean | null;
};

export type CertnOutCredentialVerificationCheckTemplateList = {
	id?: string | null;
	name?: string | null;
	is_active?: boolean | null;
	created?: string | null;
	check_arguments?: CertnOutCredentialVerificationCheckArguments | null;
};

export type CertnOutCreditCheckArguments = {
	umbrella_minimum_address_duration_months?: number | null;
	umbrella_address_history_range_months?: number | null;
};

export type CertnOutCreditReportTemplateList = {
	id?: string | null;
	name?: string | null;
	is_active?: boolean | null;
	created?: string | null;
	check_arguments?: CertnOutCreditCheckArguments | null;
};

export type CertnOutCriminalRecordCheckTemplateList = {
	id?: string | null;
	name?: string | null;
	is_active?: boolean | null;
	created?: string | null;
	check_arguments?: CertnOutCheckArguments | null;
};

/** * `MOST_RECENT` - Most recent * `START_AND_MOST_RECENT` - Start and most recent * `FULL_DURATION` - Full duration */
export type CertnOutDocumentCollectionModeEnum = string;

export type CertnOutEmploymentVerificationCheckArguments = {
	/** The type of validation: QUANTITY (verify a specific number of employers) or YEARS (verify employment history for a number of years) * `YEARS` - Years * `QUANTITY` - Quantity */
	validation_type?: (CertnOutValidationTypeEnum | CertnOutNullEnum) | null;
	/** Minimum number of employers to verify. Only applicable when validation_type is QUANTITY */
	minimum?: number | null;
	/** Maximum number of employers to verify. Only applicable when validation_type is QUANTITY */
	maximum?: number | null;
	/** Number of years of employment history to verify. Only applicable when validation_type is YEARS */
	years?: number | null;
	/** Whether to notify when the verification criteria are not met */
	notify_when_criteria_unmet?: boolean | null;
	/** Maximum allowed gap period in days between employments. Default is 180 days */
	maximum_gap_period_in_days?: number | null;
	/** Unit for the gap detection threshold: MONTHS or DAYS * `MONTHS` - Months * `DAYS` - Days */
	gap_threshold_unit?: (CertnOutGapThresholdUnitEnum | CertnOutNullEnum) | null;
	/** Minimum gap period in months. Applies when gap_threshold_unit is MONTHS (or unit is not set, legacy behaviour). */
	minimum_gap_period_months?: number | null;
	/** Minimum gap period in days. Applies when gap_threshold_unit is DAYS. */
	minimum_gap_period_days?: number | null;
	/** How gaps are verified: STATEMENT, REFERENCE, or DOCUMENTATION * `REFERENCE` - Reference * `STATEMENT` - Statement * `DOCUMENTATION` - Documentation */
	gap_verification_type?:
		| (CertnOutGapVerificationTypeEnum | CertnOutNullEnum)
		| null;
	/** Which pay stubs to collect: MOST_RECENT, START_AND_MOST_RECENT, or FULL_DURATION * `MOST_RECENT` - Most recent * `START_AND_MOST_RECENT` - Start and most recent * `FULL_DURATION` - Full duration */
	document_collection_mode?:
		| (CertnOutDocumentCollectionModeEnum | CertnOutNullEnum)
		| null;
	/** Reference rules applied to gap references * `DEFAULT` - Default reference rules * `BPSS` - BPSS reference rules */
	reference_rule_options?:
		| (CertnOutReferenceRuleOptionsEnum | CertnOutNullEnum)
		| null;
	/** FCA Firm Reference Number for UK regulated references */
	fca_firm_reference_number?: string | null;
	/** Whether digital employment verification is enabled when available */
	digital_verification?: boolean | null;
};

export type CertnOutEmploymentVerificationCheckTemplateList = {
	id?: string | null;
	name?: string | null;
	is_active?: boolean | null;
	created?: string | null;
	check_arguments?: CertnOutEmploymentVerificationCheckArguments | null;
};

/** * `CASE_STATUS_CHANGED` - Case status changed * `CHECK_STATUS_CHANGED` - Check status changed * `CREDENTIAL_REQUEST_STATUS_CHANGED` - Credential request status changed * `CREDENTIAL_REQUEST_INVITE_BOUNCED` - Credential request invite bounced * `CASE_INPUT_CLAIMS_AUTOMATICALLY_GENERATED` - Case… */
export type CertnOutEventTypeEnum = string;

export type CertnOutFileDetail = {
	id?: string | null;
	filename?: string | null;
};

export type CertnOutFileList = {
	id?: string | null;
	filename?: string | null;
};

/** * `MONTHS` - Months * `DAYS` - Days */
export type CertnOutGapThresholdUnitEnum = string;

/** * `REFERENCE` - Reference * `STATEMENT` - Statement * `DOCUMENTATION` - Documentation */
export type CertnOutGapVerificationTypeEnum = string;

export type CertnOutGroupCreateResponse = {
	id?: string | null;
};

export type CertnOutGroupDetail = {
	id?: string | null;
	short_id?: string | null;
	parent_id?: string | null;
	name?: string | null;
	applicant_facing_name?: string | null;
	created?: string | null;
	modified?: string | null;
	permissible_purpose?: CertnOutPermissiblePurposeEnum | null;
	is_active?: boolean | null;
	legacy_id?: string | null;
	users?: Array<CertnOutGroupDetailUsers> | null;
};

export type CertnOutGroupDetailUsers = {
	id?: string | null;
	email?: string | null;
	full_name?: string | null;
};

export type CertnOutGroupList = {
	id?: string | null;
	short_id?: string | null;
	parent_id?: string | null;
	name?: string | null;
	is_active?: boolean | null;
	legacy_id?: string | null;
};

export type CertnOutInvoiceDetail = {
	public_document_data?: Record<string, CertnJsonValue> | null;
};

export type CertnOutInvoiceList = {
	id?: string | null;
	issue_date?: string | null;
	status?: string | null;
	number?: number | null;
	posting_period?: string | null;
	billing_profile?: CertnOutInvoiceListBillingProfile | null;
	total?: string | null;
};

export type CertnOutInvoiceListBillingProfile = {
	id?: string | null;
	profile_name?: string | null;
};

/** * `en-CA` - English (Canada) * `en-US` - English (United States) * `en-GB` - English (United Kingdom) * `en-AU` - English (Australia) * `fr-CA` - Français (Canada) */
export type CertnOutLanguage = string;

export type CertnOutLegacyCaseDetail = {
	id?: string | null;
	legacy_applicant_id?: string | null;
	report_id?: string | null;
	created?: string | null;
	modified?: string | null;
	applicant_first_name?: string | null;
	applicant_last_name?: string | null;
	email_address?: string | null;
	status?:
		| (CertnOutStatus0aeEnum | CertnOutBlankEnum | CertnOutNullEnum)
		| null;
	/** Report generation status from Legacy API-Server * `NONE` - None * `IN_PROGRESS` - In Progress * `ANALYZING` - Analyzing * `PARTIAL` - Partial * `COMPLETE` - Complete * `DISPUTE` - In Dispute * `SENT` - Sent * `ACTION_REQUIRED` - Action Required * `UNRESPONSIVE` - Unresponsive */
	report_status?:
		| (CertnOutReportStatusEnum | CertnOutBlankEnum | CertnOutNullEnum)
		| null;
	score?: (CertnOutScoreC01Enum | CertnOutBlankEnum | CertnOutNullEnum) | null;
	checks?: Array<CertnOutChecksEnum> | null;
	/** Array of co-signer objects with first_name, last_name, and email */
	co_signers?: CertnJsonValue | null;
	/** Array of co-applicant objects with first_name, last_name, and email */
	co_applicants?: CertnJsonValue | null;
	adjudication_status?:
		| (CertnOutAdjudicationStatusEnum | CertnOutBlankEnum | CertnOutNullEnum)
		| null;
	/** Listing information with unit and address */
	listing_data?: CertnJsonValue | null;
	comments?: Array<Record<string, CertnJsonValue>> | null;
	/** Team type: HR or PM * `HR` - HR * `PM` - PM */
	team_type?: CertnOutTeamTypeEnum | null;
	tag?: string | null;
	group?: string | null;
	ordered_by?: string | null;
};

export type CertnOutLegacyCaseList = {
	id?: string | null;
	legacy_applicant_id?: string | null;
	report_id?: string | null;
	created?: string | null;
	modified?: string | null;
	applicant_first_name?: string | null;
	applicant_last_name?: string | null;
	email_address?: string | null;
	status?:
		| (CertnOutStatus0aeEnum | CertnOutBlankEnum | CertnOutNullEnum)
		| null;
	/** Report generation status from Legacy API-Server * `NONE` - None * `IN_PROGRESS` - In Progress * `ANALYZING` - Analyzing * `PARTIAL` - Partial * `COMPLETE` - Complete * `DISPUTE` - In Dispute * `SENT` - Sent * `ACTION_REQUIRED` - Action Required * `UNRESPONSIVE` - Unresponsive */
	report_status?:
		| (CertnOutReportStatusEnum | CertnOutBlankEnum | CertnOutNullEnum)
		| null;
	score?: (CertnOutScoreC01Enum | CertnOutBlankEnum | CertnOutNullEnum) | null;
	checks?: Array<CertnOutChecksEnum> | null;
	/** Array of co-signer objects with first_name, last_name, and email */
	co_signers?: CertnJsonValue | null;
	/** Array of co-applicant objects with first_name, last_name, and email */
	co_applicants?: CertnJsonValue | null;
	adjudication_status?:
		| (CertnOutAdjudicationStatusEnum | CertnOutBlankEnum | CertnOutNullEnum)
		| null;
	/** Listing information with unit and address */
	listing_data?: CertnJsonValue | null;
	/** Team type: HR or PM * `HR` - HR * `PM` - PM */
	team_type?: CertnOutTeamTypeEnum | null;
	tag?: string | null;
	group?: string | null;
	ordered_by?: string | null;
};

/** * `CERTN` - Certn * `CREDENCE` - Credence */
export type CertnOutLegacySourceEnum = string;

/** * `AD` - Andorra * `AE` - United Arab Emirates * `AF` - Afghanistan * `AG` - Antigua and Barbuda * `AI` - Anguilla * `AL` - Albania * `AM` - Armenia * `AO` - Angola * `AQ` - Antarctica * `AR` - Argentina * `AS` - American Samoa * `AT` - Austria * `AU` - Australia * `AW` - Aruba * `AX` - Åland… */
export type CertnOutLocationCountryEnum = string;

export type CertnOutNullEnum = CertnJsonValue;

export type CertnOutOrderCaseResponse = {
	id?: string | null;
};

export type CertnOutOverallStatusEnum = string;

export type CertnOutPackageList = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	is_active?: boolean | null;
	permissible_purposes?: Array<CertnOutPermissiblePurposeEnum> | null;
	created_by?: string | null;
	checks?: Array<CertnOutPackageListChecks> | null;
	tags?: Array<CertnOutPackageListTags> | null;
	bundles?: Array<CertnOutPackageListBundles> | null;
};

export type CertnOutPackageListBundles = {
	id?: string | null;
};

export type CertnOutPackageListChecks = {
	check_type?: string | null;
	arguments?: CertnJsonValue | null;
};

export type CertnOutPackageListTags = {
	id?: string | null;
	name?: string | null;
};

export type CertnOutPaginatedAuditSubscriptionEventListList = {
	results?: Array<{
		/** Per-customer commit-visibility sequence. Events are delivered in ascending event_id order; sort by event_datetime and dedupe on event_id. */
		event_id?: number | null;
		/** Event type code (UPPER_SNAKE). Open / extensible list - tolerate unrecognised values. */
		event_type_id?: string | null;
		/** UTC timestamp (microsecond precision) when the event occurred. */
		event_datetime?: string | null;
		/** Actor identifiers for the event; may include user_id and/or ip_address. Empty object when the event has no actor. */
		source_entity?: Record<string, CertnJsonValue> | null;
		/** Originating system. Known values: CLIENT_PORTAL, CASE_MANAGEMENT, APPLICANT_PORTAL, CERTN_API, EXTERNAL_SYSTEM_CONNECTION, SYSTEM, UNKNOWN. */
		source_system?: string | null;
		/** Impacted object type. Open / extensible list. */
		target_type?: string | null;
		/** Impacted object identifier (raw object_pk, a UUID for V1 target types). */
		target_id?: string | null;
	}> | null;
};

export type CertnOutPaginatedCaseListList = {
	/** Pagination information for the results */
	pagination?: {
		/** Total number of results */
		result_count?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		/** Number of results per page */
		page_size?: number | null;
		/** Page number of the current page */
		current_page?: number | null;
		/** Page number of the next page */
		next_page?: number | null;
		/** Page number of the previous page */
		previous_page?: number | null;
	} | null;
	results?: Array<CertnOutCaseList> | null;
};

export type CertnOutPaginatedCredentialVerificationCheckTemplateListList = {
	/** Pagination information for the results */
	pagination?: {
		/** Total number of results */
		result_count?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		/** Number of results per page */
		page_size?: number | null;
		/** Page number of the current page */
		current_page?: number | null;
		/** Page number of the next page */
		next_page?: number | null;
		/** Page number of the previous page */
		previous_page?: number | null;
	} | null;
	results?: Array<CertnOutCredentialVerificationCheckTemplateList> | null;
};

export type CertnOutPaginatedCreditReportTemplateListList = {
	/** Pagination information for the results */
	pagination?: {
		/** Total number of results */
		result_count?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		/** Number of results per page */
		page_size?: number | null;
		/** Page number of the current page */
		current_page?: number | null;
		/** Page number of the next page */
		next_page?: number | null;
		/** Page number of the previous page */
		previous_page?: number | null;
	} | null;
	results?: Array<CertnOutCreditReportTemplateList> | null;
};

export type CertnOutPaginatedCriminalRecordCheckTemplateListList = {
	/** Pagination information for the results */
	pagination?: {
		/** Total number of results */
		result_count?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		/** Number of results per page */
		page_size?: number | null;
		/** Page number of the current page */
		current_page?: number | null;
		/** Page number of the next page */
		next_page?: number | null;
		/** Page number of the previous page */
		previous_page?: number | null;
	} | null;
	results?: Array<CertnOutCriminalRecordCheckTemplateList> | null;
};

export type CertnOutPaginatedEmploymentVerificationCheckTemplateListList = {
	/** Pagination information for the results */
	pagination?: {
		/** Total number of results */
		result_count?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		/** Number of results per page */
		page_size?: number | null;
		/** Page number of the current page */
		current_page?: number | null;
		/** Page number of the next page */
		next_page?: number | null;
		/** Page number of the previous page */
		previous_page?: number | null;
	} | null;
	results?: Array<CertnOutEmploymentVerificationCheckTemplateList> | null;
};

export type CertnOutPaginatedFileListList = {
	/** Pagination information for the results */
	pagination?: {
		/** Total number of results */
		result_count?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		/** Number of results per page */
		page_size?: number | null;
		/** Page number of the current page */
		current_page?: number | null;
		/** Page number of the next page */
		next_page?: number | null;
		/** Page number of the previous page */
		previous_page?: number | null;
	} | null;
	results?: Array<CertnOutFileList> | null;
};

export type CertnOutPaginatedGroupListList = {
	/** Pagination information for the results */
	pagination?: {
		/** Total number of results */
		result_count?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		/** Number of results per page */
		page_size?: number | null;
		/** Page number of the current page */
		current_page?: number | null;
		/** Page number of the next page */
		next_page?: number | null;
		/** Page number of the previous page */
		previous_page?: number | null;
	} | null;
	results?: Array<CertnOutGroupList> | null;
};

export type CertnOutPaginatedInvoiceListList = {
	/** Pagination information for the results */
	pagination?: {
		/** Total number of results */
		result_count?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		/** Number of results per page */
		page_size?: number | null;
		/** Page number of the current page */
		current_page?: number | null;
		/** Page number of the next page */
		next_page?: number | null;
		/** Page number of the previous page */
		previous_page?: number | null;
	} | null;
	results?: Array<CertnOutInvoiceList> | null;
};

export type CertnOutPaginatedLegacyCaseListList = {
	/** Pagination information for the results */
	pagination?: {
		/** Total number of results */
		result_count?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		/** Number of results per page */
		page_size?: number | null;
		/** Page number of the current page */
		current_page?: number | null;
		/** Page number of the next page */
		next_page?: number | null;
		/** Page number of the previous page */
		previous_page?: number | null;
	} | null;
	results?: Array<CertnOutLegacyCaseList> | null;
};

export type CertnOutPaginatedPackageListList = {
	/** Pagination information for the results */
	pagination?: {
		/** Total number of results */
		result_count?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		/** Number of results per page */
		page_size?: number | null;
		/** Page number of the current page */
		current_page?: number | null;
		/** Page number of the next page */
		next_page?: number | null;
		/** Page number of the previous page */
		previous_page?: number | null;
	} | null;
	results?: Array<CertnOutPackageList> | null;
};

export type CertnOutPaginatedPublicAPIEventListList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<CertnOutPublicAPIEventList> | null;
};

export type CertnOutPaginatedQuestionnaireTemplateListList = {
	/** Pagination information for the results */
	pagination?: {
		/** Total number of results */
		result_count?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		/** Number of results per page */
		page_size?: number | null;
		/** Page number of the current page */
		current_page?: number | null;
		/** Page number of the next page */
		next_page?: number | null;
		/** Page number of the previous page */
		previous_page?: number | null;
	} | null;
	results?: Array<CertnOutQuestionnaireTemplateList> | null;
};

export type CertnOutPaginatedReferenceCheckTemplateListList = {
	/** Pagination information for the results */
	pagination?: {
		/** Total number of results */
		result_count?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		/** Number of results per page */
		page_size?: number | null;
		/** Page number of the current page */
		current_page?: number | null;
		/** Page number of the next page */
		next_page?: number | null;
		/** Page number of the previous page */
		previous_page?: number | null;
	} | null;
	results?: Array<CertnOutReferenceCheckTemplateList> | null;
};

export type CertnOutPaginatedTagListList = {
	/** Pagination information for the results */
	pagination?: {
		/** Total number of results */
		result_count?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		/** Number of results per page */
		page_size?: number | null;
		/** Page number of the current page */
		current_page?: number | null;
		/** Page number of the next page */
		next_page?: number | null;
		/** Page number of the previous page */
		previous_page?: number | null;
	} | null;
	results?: Array<CertnOutTagList> | null;
};

export type CertnOutPaginatedUserListList = {
	/** Pagination information for the results */
	pagination?: {
		/** Total number of results */
		result_count?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		/** Number of results per page */
		page_size?: number | null;
		/** Page number of the current page */
		current_page?: number | null;
		/** Page number of the next page */
		next_page?: number | null;
		/** Page number of the previous page */
		previous_page?: number | null;
	} | null;
	results?: Array<CertnOutUserList> | null;
};

/** * `EMPLOYMENT` - Employment (HR) * `TENANCY` - Tenancy (PM) * `INVESTING` - Investing * `INSURANCE` - Insurance * `LENDING` - Lending * `CONSUMER` - As directed by consumer * `LICENSING` - Licensing / Registration */
export type CertnOutPermissiblePurposeEnum = string;

/** * `UK` - Europe, Middle East and Africa * `CA` - North America * `AU` - Asia Pacific */
export type CertnOutPrimaryRegionEnum = string;

export type CertnOutPublicAPIEventList = {
	id?: string | null;
	created?: string | null;
	event_type?: CertnOutEventTypeEnum | null;
	object_id?: string | null;
	object_type?: string | null;
};

export type CertnOutPublicBundleList = {
	id?: string | null;
	/** The title of the Bundle which can have multiple translations, e.g. - {'en-CA': Flavour Bundle, 'en-US': Flavor Bundle}. */
	title?: Record<string, CertnJsonValue> | null;
	/** A dictionary of Check Types and their arguments that are part of the Bundle, e.g. - {'IDENTITY_VERIFICATION_1': {}} */
	check_types_with_arguments?: Record<string, CertnJsonValue> | null;
};

export type CertnOutPublicCaseBilling = {
	/** The 3-letter ISO currency code the case is billed in (e.g. `CAD`). Null when no billing currency can be resolved (no billing-profile currency and no priced usage to infer it from). */
	currency?: string | null;
	/** Number of checks on the case that have incurred a billable usage. Increments each time a check registers a usage. */
	num_billed_checks?: number | null;
	/** Estimated sum of billed check charges, excluding taxes and pass-through access fees, expressed in `currency`. A usage in a different currency is converted to `currency` in real time using the current exchange rate, so this is an estimate and may differ from the rate applied on the eventual… */
	subtotal_billed_amount?: number | null;
	/** Estimated sum of incurred pass-through access fees across billed checks, expressed in `currency`. A fee incurred in a different currency is converted to `currency` in real time using the current exchange rate, so this is an estimate and may differ from the rate applied on the eventual… */
	subtotal_passthrough_access_fees?: number | null;
	/** Estimated sum of taxes incurred across billed checks, computed on amounts already converted to `currency`. Null when no check has been billed, tax cannot be determined, or a required exchange rate is unavailable. Tax is the largest source of variance and may differ from the final invoice (e.g.… */
	subtotal_tax_amount?: number | null;
	/** Estimated case total: subtotal_billed_amount + subtotal_passthrough_access_fees + subtotal_tax_amount, all expressed in `currency`. Null when nothing has been billed yet, or when any component is indeterminable (a billable usage has no resolvable price, or a required exchange rate is… */
	total_billed_case_amount?: number | null;
	/** True once the case is ready to be invoiced (when the case has reached a terminal state). A cancelled case is only invoiceable when it incurred billable costs — a cancelled case with no billable usages does not appear on an invoice and is `false`. */
	is_invoiceable?: boolean | null;
};

export type CertnOutPublicCheckBilling = {
	/** The 3-letter ISO currency code the check is billed in (e.g. `CAD`). Null when no billing currency can be resolved (no billing-profile currency and no priced usage to infer it from). */
	currency?: string | null;
	/** Estimated incurred pass-through access fees for this check, expressed in `currency`. Null when no access fees have been incurred; 0 only when access fees were incurred but total to 0. A fee incurred in a different currency is converted to `currency` in real time using the current exchange rate,… */
	subtotal_passthrough_access_fees?: number | null;
	/** Estimated billed charge for this check, excluding taxes and pass-through access fees, expressed in `currency`. A usage in a different currency is converted to `currency` in real time using the current exchange rate, so this is an estimate and may differ from the rate applied on the eventual… */
	subtotal_billed_amount?: number | null;
	/** Estimated tax incurred on this check, computed on amounts already converted to `currency`. Null when not yet determinable, or when a required exchange rate is unavailable. Tax is the largest source of variance and may differ from the final invoice (e.g. multiple tax jurisdictions or… */
	subtotal_tax_amount?: number | null;
	/** Estimated check total: subtotal_passthrough_access_fees + subtotal_billed_amount + subtotal_tax_amount, all expressed in `currency`. Null when any component is indeterminable (a billable usage has no resolvable price, or a required exchange rate is unavailable). Pre-invoice, real-time estimate… */
	total_billed_check_amount?: number | null;
};

export type CertnOutQuestionnaireTemplateList = {
	id?: string | null;
	name?: string | null;
	template_type?: CertnOutQuestionnaireTemplateType | null;
	is_default?: boolean | null;
	is_active?: boolean | null;
};

/** * `TENANCY` - Tenancy * `EMPLOYMENT` - Employment * `CUSTOM` - Custom * `FITNESS_PROPRIETY` - Fitness & Propriety */
export type CertnOutQuestionnaireTemplateType = string;

export type CertnOutReferenceCheckTemplateList = {
	id?: string | null;
	name?: string | null;
	is_active?: boolean | null;
	created?: string | null;
};

/** * `DEFAULT` - Default reference rules * `BPSS` - BPSS reference rules */
export type CertnOutReferenceRuleOptionsEnum = string;

/** * `NONE` - None * `IN_PROGRESS` - In Progress * `ANALYZING` - Analyzing * `PARTIAL` - Partial * `COMPLETE` - Complete * `DISPUTE` - In Dispute * `SENT` - Sent * `ACTION_REQUIRED` - Action Required * `UNRESPONSIVE` - Unresponsive */
export type CertnOutReportStatusEnum = string;

/** * `PASS` - Pass * `WARN` - Warn * `FAIL` - Fail * `CLEARED` - Cleared * `REVIEW` - Review * `NA` - N/A * `DIDNOTPASS` - Did Not Pass * `NONE` - None */
export type CertnOutScoreC01Enum = string;

export type CertnOutSetCaseDecisionResponse = {
	id?: string | null;
	decision?: CertnOutClientPortalDecision | null;
};

/** * `ACTION_REQUIRED` - Action required * `CANCELLED` - Cancelled * `COMPLETE` - Complete * `IN_DISPUTE` - In dispute * `IN_PROGRESS` - In progress * `WAITING_ON_CANDIDATE` - Waiting on candidate * `APPLICATION_EXPIRED` - Application expired */
export type CertnOutStatus0aeEnum = string;

export type CertnOutStatus315Enum = string;

export type CertnOutSubScoreEnum = string;

/** * `CERTN_CANADA` - Certn Canada * `CERTN_USA` - Certn USA * `CREDENCE` - Certn UK * `INTERCHECK` - Intercheck */
export type CertnOutSubsidiaryEnum = string;

export type CertnOutTagList = {
	id?: string | null;
	created?: string | null;
	name?: string | null;
	is_active?: boolean | null;
};

/** * `HR` - HR * `PM` - PM */
export type CertnOutTeamTypeEnum = string;

export type CertnOutUserAttachResponse = {
	id?: string | null;
};

export type CertnOutUserCreateResponse = {
	id?: string | null;
};

export type CertnOutUserDetail = {
	id?: string | null;
	created?: string | null;
	email?: string | null;
	full_name?: string | null;
	groups?: Array<CertnOutUserDetailGroups> | null;
	roles?: Array<CertnOutUserDetailRoles> | null;
	/** User's current location country. * `AD` - Andorra * `AE` - United Arab Emirates * `AF` - Afghanistan * `AG` - Antigua and Barbuda * `AI` - Anguilla * `AL` - Albania * `AM` - Armenia * `AO` - Angola * `AQ` - Antarctica * `AR` - Argentina * `AS` - American Samoa * `AT` - Austria * `AU` - Australia… */
	location_country?:
		| (CertnOutLocationCountryEnum | CertnOutBlankEnum | CertnOutNullEnum)
		| null;
	is_active?: boolean | null;
};

export type CertnOutUserDetailGroups = {
	id?: string | null;
	name?: string | null;
};

export type CertnOutUserDetailRoles = {
	id?: string | null;
	name?: string | null;
};

export type CertnOutUserList = {
	id?: string | null;
	email?: string | null;
	full_name?: string | null;
	groups?: Array<CertnOutUserListGroups> | null;
	roles?: Array<CertnOutUserListRoles> | null;
	/** User's current location country. * `AD` - Andorra * `AE` - United Arab Emirates * `AF` - Afghanistan * `AG` - Antigua and Barbuda * `AI` - Anguilla * `AL` - Albania * `AM` - Armenia * `AO` - Angola * `AQ` - Antarctica * `AR` - Argentina * `AS` - American Samoa * `AT` - Austria * `AU` - Australia… */
	location_country?:
		| (CertnOutLocationCountryEnum | CertnOutBlankEnum | CertnOutNullEnum)
		| null;
	is_active?: boolean | null;
};

export type CertnOutUserListGroups = {
	id?: string | null;
	name?: string | null;
};

export type CertnOutUserListRoles = {
	id?: string | null;
	name?: string | null;
};

export type CertnOutUserUpdateResponse = {
	id?: string | null;
};

/** * `YEARS` - Years * `QUANTITY` - Quantity */
export type CertnOutValidationTypeEnum = string;

export type CertnOperationInputs = {
	'account.get': Record<string, never>;
	'auditEvents.list': {
		/** Cursor - the event_id of the last event you processed. An empty last_processed_event_id is treated as omitted (not an error). Delivery resumes strictly after it. A malformed value or one below 1 is rejected with 400; a well-formed id that is unknown or aged-out is forward-only and simply resumes… */
		lastProcessedEventId?: number;
		/** Maximum number of records to return per request (batch size for cursor paging). The server enforces a batch cap; values above the cap are reduced to the cap. If limit is omitted, a server-side default batch size applies. */
		limit?: number;
	};
	'cases.cancel': {
		id: string;
	};
	'cases.generateReport': {
		id: string;
		language?: CertnLanguageInput;
	};
	'cases.get': {
		id: string;
	};
	'cases.list': {
		checkType?: Array<
			| 'BASIC_CANADIAN_CRIMINAL_RECORD_REPORT_1'
			| 'IDENTITY_VERIFICATION_1'
			| 'ONE_ID_2'
			| 'CLIENT_ATTESTED_IDENTITY_1'
			| 'NON_BIOMETRIC_ID_CANADA_1'
			| 'UK_MANUAL_IDENTITY_VERIFICATION_1'
			| 'ADDRESS_VERIFICATION_1'
			| 'ACRO_POLICE_CERTIFICATE_1'
			| 'AD_CRIMINAL_RECORD_1'
			| 'AE_CRIMINAL_RECORD_1'
			| 'AF_CRIMINAL_RECORD_1'
			| 'AG_CRIMINAL_RECORD_1'
			| 'AL_CRIMINAL_RECORD_1'
			| 'AM_CRIMINAL_RECORD_1'
			| 'AO_CRIMINAL_RECORD_1'
			| 'AR_CREDIT_REPORT_1'
			| 'AR_CRIMINAL_RECORD_1'
			| 'AT_CRIMINAL_RECORD_1'
			| 'AU_DRIVER_ABSTRACT_1'
			| 'AZ_CRIMINAL_RECORD_1'
			| 'BASIC_CANADIAN_CRIMINAL_RECORD_REPORT_2'
			| 'BA_CRIMINAL_RECORD_1'
			| 'BB_CRIMINAL_RECORD_1'
			| 'BC_CA_DRIVER_ABSTRACT_1'
			| 'BD_CREDIT_REPORT_1'
			| 'BD_CRIMINAL_RECORD_1'
			| 'BE_CRIMINAL_RECORD_1'
			| 'BF_CRIMINAL_RECORD_1'
			| 'BG_CRIMINAL_RECORD_1'
			| 'BH_CREDIT_REPORT_1'
			| 'BH_CRIMINAL_RECORD_1'
			| 'BI_CRIMINAL_RECORD_1'
			| 'BJ_CRIMINAL_RECORD_1'
			| 'BM_CRIMINAL_RECORD_1'
			| 'BN_CRIMINAL_RECORD_1'
			| 'BO_CRIMINAL_RECORD_1'
			| 'BR_CREDIT_REPORT_1'
			| 'BR_CRIMINAL_RECORD_1'
			| 'BR_CRIMINAL_RECORD_2'
			| 'BS_CRIMINAL_RECORD_1'
			| 'BW_CREDIT_REPORT_1'
			| 'BW_CRIMINAL_RECORD_1'
			| 'BY_CRIMINAL_RECORD_1'
			| 'BZ_CRIMINAL_RECORD_1'
			| 'CANADIAN_CREDIT_REPORT_1'
			| 'CA_DRIVER_ABSTRACT_1'
			| 'CD_CRIMINAL_RECORD_1'
			| 'CF_CRIMINAL_RECORD_1'
			| 'CH_CREDIT_REPORT_1'
			| 'CH_CRIMINAL_RECORD_1'
			| 'CI_CRIMINAL_RECORD_1'
			| 'CL_CRIMINAL_RECORD_1'
			| 'CM_CRIMINAL_RECORD_1'
			| 'CN_CRIMINAL_RECORD_1'
			| 'CO_CRIMINAL_RECORD_1'
			| 'CREDENTIAL_VERIFICATION_1'
			| 'CRIMINAL_RECORD_REPORT_1'
			| 'CR_CRIMINAL_RECORD_1'
			| 'CU_CRIMINAL_RECORD_1'
			| 'CV_CRIMINAL_RECORD_1'
			| 'CY_CRIMINAL_RECORD_1'
			| 'CZ_CRIMINAL_RECORD_1'
			| 'DE_CREDIT_REPORT_1'
			| 'DE_CRIMINAL_RECORD_1'
			| 'DK_CREDIT_REPORT_1'
			| 'DK_CRIMINAL_RECORD_1'
			| 'DM_CRIMINAL_RECORD_1'
			| 'DO_CRIMINAL_RECORD_1'
			| 'DZ_CRIMINAL_RECORD_1'
			| 'EC_CRIMINAL_RECORD_1'
			| 'EDUCATION_VERIFICATION_CA_1'
			| 'EDUCATION_VERIFICATION_DIRECT_TO_SOURCE_1'
			| 'EDUCATION_VERIFICATION_UK_1'
			| 'EDUCATION_VERIFICATION_US_1'
			| 'EE_CREDIT_REPORT_1'
			| 'EE_CRIMINAL_RECORD_1'
			| 'EG_CREDIT_REPORT_1'
			| 'EG_CRIMINAL_RECORD_1'
			| 'EMPLOYMENT_VERIFICATION_DIRECT_TO_SOURCE_1'
			| 'EMPLOYMENT_VERIFICATION_MANUAL_1'
			| 'EMPLOYMENT_VERIFICATION_MANUAL_US_1'
			| 'ENHANCED_CANADIAN_CRIMINAL_RECORD_REPORT_1'
			| 'ENHANCED_CANADIAN_CRIMINAL_RECORD_REPORT_2'
			| 'ES_CREDIT_REPORT_1'
			| 'ES_CRIMINAL_RECORD_1'
			| 'ET_CRIMINAL_RECORD_1'
			| 'FI_CREDIT_REPORT_1'
			| 'FI_CRIMINAL_RECORD_1'
			| 'FJ_CRIMINAL_RECORD_1'
			| 'FK_CRIMINAL_RECORD_1'
			| 'FO_CREDIT_REPORT_1'
			| 'FO_CRIMINAL_RECORD_1'
			| 'FR_CRIMINAL_RECORD_1'
			| 'GAP_DOCUMENTATION_1'
			| 'GAP_REFERENCE_1'
			| 'GAP_STATEMENT_1'
			| 'GA_CRIMINAL_RECORD_1'
			| 'GB_CREDIT_REPORT_1'
			| 'GD_CRIMINAL_RECORD_1'
			| 'GE_CRIMINAL_RECORD_1'
			| 'GH_CREDIT_REPORT_1'
			| 'GH_CRIMINAL_RECORD_1'
			| 'GI_CRIMINAL_RECORD_1'
			| 'GL_CRIMINAL_RECORD_1'
			| 'GM_CRIMINAL_RECORD_1'
			| 'GN_CRIMINAL_RECORD_1'
			| 'GR_CRIMINAL_RECORD_1'
			| 'GT_CREDIT_REPORT_1'
			| 'GT_CRIMINAL_RECORD_1'
			| 'HK_CREDIT_REPORT_1'
			| 'HK_CRIMINAL_RECORD_1'
			| 'HN_CRIMINAL_RECORD_1'
			| 'HR_CRIMINAL_RECORD_1'
			| 'HT_CRIMINAL_RECORD_1'
			| 'HU_CRIMINAL_RECORD_1'
			| 'ID_CRIMINAL_RECORD_1'
			| 'IE_CREDIT_REPORT_1'
			| 'IE_CRIMINAL_RECORD_1'
			| 'IL_CREDIT_REPORT_1'
			| 'IL_CRIMINAL_RECORD_1'
			| 'IN_CREDIT_REPORT_1'
			| 'IN_CRIMINAL_RECORD_2'
			| 'IQ_CRIMINAL_RECORD_1'
			| 'IR_CRIMINAL_RECORD_1'
			| 'IS_CRIMINAL_RECORD_1'
			| 'IT_CREDIT_REPORT_1'
			| 'IT_CRIMINAL_RECORD_2'
			| 'JM_CRIMINAL_RECORD_1'
			| 'JO_CREDIT_REPORT_1'
			| 'JO_CRIMINAL_RECORD_1'
			| 'JP_CRIMINAL_RECORD_1'
			| 'KE_CREDIT_REPORT_1'
			| 'KE_CRIMINAL_RECORD_1'
			| 'KG_CRIMINAL_RECORD_1'
			| 'KH_CRIMINAL_RECORD_1'
			| 'KN_CRIMINAL_RECORD_1'
			| 'KR_CRIMINAL_RECORD_1'
			| 'KW_CRIMINAL_RECORD_1'
			| 'KY_CRIMINAL_RECORD_1'
			| 'KZ_CRIMINAL_RECORD_1'
			| 'LB_CRIMINAL_RECORD_1'
			| 'LC_CRIMINAL_RECORD_1'
			| 'LI_CRIMINAL_RECORD_1'
			| 'LK_CRIMINAL_RECORD_1'
			| 'LR_CRIMINAL_RECORD_1'
			| 'LS_CREDIT_REPORT_1'
			| 'LS_CRIMINAL_RECORD_1'
			| 'LT_CRIMINAL_RECORD_1'
			| 'LU_CREDIT_REPORT_1'
			| 'LU_CRIMINAL_RECORD_1'
			| 'LV_CRIMINAL_RECORD_1'
			| 'LY_CRIMINAL_RECORD_1'
			| 'MA_CRIMINAL_RECORD_1'
			| 'MC_CRIMINAL_RECORD_1'
			| 'MD_CRIMINAL_RECORD_1'
			| 'ME_CRIMINAL_RECORD_1'
			| 'MG_CRIMINAL_RECORD_1'
			| 'MK_CRIMINAL_RECORD_1'
			| 'ML_CRIMINAL_RECORD_1'
			| 'MM_CRIMINAL_RECORD_1'
			| 'MN_CRIMINAL_RECORD_1'
			| 'MOTOR_VEHICLE_RECORD_1'
			| 'MO_CRIMINAL_RECORD_1'
			| 'MT_CRIMINAL_RECORD_1'
			| 'MU_CRIMINAL_RECORD_1'
			| 'MW_CRIMINAL_RECORD_1'
			| 'MX_CREDIT_REPORT_1'
			| 'MX_CRIMINAL_RECORD_1'
			| 'MY_CREDIT_REPORT_1'
			| 'MY_CRIMINAL_RECORD_1'
			| 'MZ_CRIMINAL_RECORD_1'
			| 'NA_CREDIT_REPORT_1'
			| 'NA_CRIMINAL_RECORD_1'
			| 'NE_CRIMINAL_RECORD_1'
			| 'NG_CREDIT_REPORT_1'
			| 'NG_CRIMINAL_RECORD_1'
			| 'NG_CRIMINAL_RECORD_2'
			| 'NI_CRIMINAL_RECORD_1'
			| 'NL_CRIMINAL_RECORD_1'
			| 'NO_CREDIT_REPORT_1'
			| 'NO_CRIMINAL_RECORD_1'
			| 'NP_CRIMINAL_RECORD_1'
			| 'NZ_CREDIT_REPORT_1'
			| 'OM_CRIMINAL_RECORD_1'
			| 'PA_CREDIT_REPORT_1'
			| 'PA_CRIMINAL_RECORD_1'
			| 'PERSONAL_REFERENCE_1'
			| 'PE_CREDIT_REPORT_1'
			| 'PE_CRIMINAL_RECORD_1'
			| 'PG_CREDIT_REPORT_1'
			| 'PG_CRIMINAL_RECORD_1'
			| 'PH_CREDIT_REPORT_1'
			| 'PH_CRIMINAL_RECORD_1'
			| 'PK_CREDIT_REPORT_1'
			| 'PK_CRIMINAL_RECORD_1'
			| 'PL_CREDIT_REPORT_1'
			| 'PL_CRIMINAL_RECORD_1'
			| 'PROFESSIONAL_REFERENCE_1'
			| 'PS_CRIMINAL_RECORD_1'
			| 'PT_CRIMINAL_RECORD_1'
			| 'PY_CRIMINAL_RECORD_1'
			| 'QA_CRIMINAL_RECORD_1'
			| 'RO_CRIMINAL_RECORD_1'
			| 'RS_CRIMINAL_RECORD_1'
			| 'RU_CRIMINAL_RECORD_1'
			| 'RW_CRIMINAL_RECORD_1'
			| 'SA_CREDIT_REPORT_1'
			| 'SA_CRIMINAL_RECORD_1'
			| 'SD_CRIMINAL_RECORD_1'
			| 'SE_CREDIT_REPORT_1'
			| 'SE_CRIMINAL_RECORD_1'
			| 'SG_CREDIT_REPORT_1'
			| 'SG_CRIMINAL_RECORD_1'
			| 'SI_CRIMINAL_RECORD_1'
			| 'SK_CRIMINAL_RECORD_1'
			| 'SL_CRIMINAL_RECORD_1'
			| 'SN_CRIMINAL_RECORD_1'
			| 'SO_CRIMINAL_RECORD_1'
			| 'SR_CRIMINAL_RECORD_1'
			| 'SV_CRIMINAL_RECORD_1'
			| 'SY_CRIMINAL_RECORD_1'
			| 'SZ_CREDIT_REPORT_1'
			| 'SZ_CRIMINAL_RECORD_1'
			| 'TC_CRIMINAL_RECORD_1'
			| 'TG_CRIMINAL_RECORD_1'
			| 'TH_CREDIT_REPORT_1'
			| 'TH_CRIMINAL_RECORD_1'
			| 'TJ_CRIMINAL_RECORD_1'
			| 'TM_CRIMINAL_RECORD_1'
			| 'TN_CRIMINAL_RECORD_1'
			| 'TR_CRIMINAL_RECORD_1'
			| 'TT_CRIMINAL_RECORD_1'
			| 'TW_CREDIT_REPORT_1'
			| 'TW_CRIMINAL_RECORD_1'
			| 'TZ_CRIMINAL_RECORD_1'
			| 'UA_CRIMINAL_RECORD_1'
			| 'UG_CRIMINAL_RECORD_1'
			| 'UK_ACCESS_NI_BASIC_1'
			| 'UK_ACCESS_NI_ENHANCED_1'
			| 'UK_ACCESS_NI_STANDARD_1'
			| 'UK_MOT_1'
			| 'US_COUNTY_CRIMINAL_COURT_RECORD_1'
			| 'US_COUNTY_CRIMINAL_COURT_RECORD_CHECK_1'
			| 'US_CREDIT_REPORT_1'
			| 'US_FEDERAL_CRIMINAL_COURT_RECORD_1'
			| 'US_FEDERAL_CRIMINAL_COURT_RECORD_CHECK_1'
			| 'US_MOTOR_VEHICLE_RECORD_1'
			| 'US_NATIONAL_CRIMINAL_DATABASE_1'
			| 'US_NATIONAL_SEX_OFFENDER_REGISTRY_1'
			| 'US_SSN_TRACE_1'
			| 'UY_CRIMINAL_RECORD_1'
			| 'UZ_CREDIT_REPORT_1'
			| 'UZ_CRIMINAL_RECORD_1'
			| 'VE_CRIMINAL_RECORD_1'
			| 'VN_CREDIT_REPORT_1'
			| 'VN_CRIMINAL_RECORD_1'
			| 'ZA_CREDIT_REPORT_1'
			| 'ZA_CRIMINAL_RECORD_1'
			| 'ZM_CREDIT_REPORT_1'
			| 'ZM_CRIMINAL_RECORD_1'
			| 'ZW_CREDIT_REPORT_1'
			| 'ZW_CRIMINAL_RECORD_1'
			| 'AE_BANKRUPTCY_1'
			| 'AE_DIRECTORSHIP_1'
			| 'AO_BANKRUPTCY_1'
			| 'AO_CIVIL_LITIGATION_1'
			| 'AO_DIRECTORSHIP_1'
			| 'AR_BANKRUPTCY_1'
			| 'AR_CIVIL_LITIGATION_1'
			| 'AR_DIRECTORSHIP_1'
			| 'AT_BANKRUPTCY_1'
			| 'AT_DIRECTORSHIP_1'
			| 'AU_BANKRUPTCY_1'
			| 'AU_BANKRUPTCY_2'
			| 'AU_CIVIL_LITIGATION_1'
			| 'AU_DIRECTORSHIP_1'
			| 'BANKRUPTCY_RECORD_CHECK_1'
			| 'BD_BANKRUPTCY_1'
			| 'BD_CIVIL_LITIGATION_1'
			| 'BD_DIRECTORSHIP_1'
			| 'BE_BANKRUPTCY_1'
			| 'BE_CIVIL_LITIGATION_1'
			| 'BE_DIRECTORSHIP_1'
			| 'BG_DIRECTORSHIP_1'
			| 'BH_BANKRUPTCY_1'
			| 'BH_CIVIL_LITIGATION_1'
			| 'BH_DIRECTORSHIP_1'
			| 'BI_BANKRUPTCY_1'
			| 'BI_CIVIL_LITIGATION_1'
			| 'BI_DIRECTORSHIP_1'
			| 'BN_CIVIL_LITIGATION_1'
			| 'BR_BANKRUPTCY_1'
			| 'BR_CIVIL_LITIGATION_1'
			| 'BR_DIRECTORSHIP_1'
			| 'BW_BANKRUPTCY_1'
			| 'BW_CIVIL_LITIGATION_1'
			| 'BW_DIRECTORSHIP_1'
			| 'CA_BANKRUPTCY_1'
			| 'CA_CIVIL_LITIGATION_1'
			| 'CA_DIRECTORSHIP_1'
			| 'CD_BANKRUPTCY_1'
			| 'CD_CIVIL_LITIGATION_1'
			| 'CD_DIRECTORSHIP_1'
			| 'CH_BANKRUPTCY_1'
			| 'CH_CIVIL_LITIGATION_1'
			| 'CH_DIRECTORSHIP_1'
			| 'CIVIL_LITIGATION_RECORD_CHECK_1'
			| 'CL_CIVIL_LITIGATION_1'
			| 'CM_CIVIL_LITIGATION_1'
			| 'CM_DIRECTORSHIP_1'
			| 'CN_CIVIL_LITIGATION_1'
			| 'CN_DIRECTORSHIP_1'
			| 'CO_CIVIL_LITIGATION_1'
			| 'CY_BANKRUPTCY_1'
			| 'CY_DIRECTORSHIP_1'
			| 'CZ_BANKRUPTCY_1'
			| 'CZ_DIRECTORSHIP_1'
			| 'DE_BANKRUPTCY_1'
			| 'DE_CIVIL_LITIGATION_1'
			| 'DE_DIRECTORSHIP_1'
			| 'DIRECTORSHIP_RECORD_CHECK_1'
			| 'DK_CIVIL_LITIGATION_1'
			| 'DK_DIRECTORSHIP_1'
			| 'DO_CIVIL_LITIGATION_1'
			| 'EE_BANKRUPTCY_1'
			| 'EE_CIVIL_LITIGATION_1'
			| 'EG_CIVIL_LITIGATION_1'
			| 'ES_BANKRUPTCY_1'
			| 'ES_CIVIL_LITIGATION_1'
			| 'ES_DIRECTORSHIP_1'
			| 'ET_BANKRUPTCY_1'
			| 'ET_CIVIL_LITIGATION_1'
			| 'ET_DIRECTORSHIP_1'
			| 'FI_BANKRUPTCY_1'
			| 'FI_DIRECTORSHIP_1'
			| 'FR_BANKRUPTCY_1'
			| 'FR_DIRECTORSHIP_1'
			| 'GB_BANKRUPTCY_1'
			| 'GB_CIVIL_LITIGATION_1'
			| 'GB_DIRECTORSHIP_1'
			| 'GE_DIRECTORSHIP_1'
			| 'GH_BANKRUPTCY_1'
			| 'GH_DIRECTORSHIP_1'
			| 'HK_BANKRUPTCY_1'
			| 'HK_CIVIL_LITIGATION_1'
			| 'HK_DIRECTORSHIP_1'
			| 'HR_CIVIL_LITIGATION_1'
			| 'HR_DIRECTORSHIP_1'
			| 'HU_DIRECTORSHIP_1'
			| 'ID_BANKRUPTCY_1'
			| 'ID_CIVIL_LITIGATION_1'
			| 'ID_DIRECTORSHIP_1'
			| 'IE_BANKRUPTCY_1'
			| 'IE_CIVIL_LITIGATION_1'
			| 'IE_DIRECTORSHIP_1'
			| 'IL_BANKRUPTCY_1'
			| 'IL_CIVIL_LITIGATION_1'
			| 'IL_DIRECTORSHIP_1'
			| 'IN_BANKRUPTCY_1'
			| 'IN_CIVIL_LITIGATION_1'
			| 'IN_DIRECTORSHIP_1'
			| 'IT_CIVIL_LITIGATION_1'
			| 'IT_DIRECTORSHIP_1'
			| 'JO_CIVIL_LITIGATION_1'
			| 'JP_BANKRUPTCY_1'
			| 'JP_CIVIL_LITIGATION_1'
			| 'JP_DIRECTORSHIP_1'
			| 'KE_BANKRUPTCY_1'
			| 'KE_CIVIL_LITIGATION_1'
			| 'KE_DIRECTORSHIP_1'
			| 'KH_CIVIL_LITIGATION_1'
			| 'KH_DIRECTORSHIP_1'
			| 'KR_BANKRUPTCY_1'
			| 'KR_CIVIL_LITIGATION_1'
			| 'KR_DIRECTORSHIP_1'
			| 'LK_BANKRUPTCY_1'
			| 'LK_CIVIL_LITIGATION_1'
			| 'LK_DIRECTORSHIP_1'
			| 'LR_BANKRUPTCY_1'
			| 'LR_CIVIL_LITIGATION_1'
			| 'LR_DIRECTORSHIP_1'
			| 'LT_BANKRUPTCY_1'
			| 'LT_DIRECTORSHIP_1'
			| 'LU_DIRECTORSHIP_1'
			| 'LV_BANKRUPTCY_1'
			| 'MG_BANKRUPTCY_1'
			| 'MG_CIVIL_LITIGATION_1'
			| 'MG_DIRECTORSHIP_1'
			| 'ML_BANKRUPTCY_1'
			| 'ML_CIVIL_LITIGATION_1'
			| 'ML_DIRECTORSHIP_1'
			| 'MM_CIVIL_LITIGATION_1'
			| 'MT_BANKRUPTCY_1'
			| 'MT_CIVIL_LITIGATION_1'
			| 'MW_BANKRUPTCY_1'
			| 'MW_CIVIL_LITIGATION_1'
			| 'MW_DIRECTORSHIP_1'
			| 'MX_CIVIL_LITIGATION_1'
			| 'MX_DIRECTORSHIP_1'
			| 'MY_BANKRUPTCY_1'
			| 'MY_CIVIL_LITIGATION_1'
			| 'MY_DIRECTORSHIP_1'
			| 'MZ_BANKRUPTCY_1'
			| 'MZ_CIVIL_LITIGATION_1'
			| 'NE_BANKRUPTCY_1'
			| 'NE_CIVIL_LITIGATION_1'
			| 'NE_DIRECTORSHIP_1'
			| 'NG_BANKRUPTCY_1'
			| 'NG_CIVIL_LITIGATION_1'
			| 'NG_DIRECTORSHIP_1'
			| 'NL_BANKRUPTCY_1'
			| 'NL_DIRECTORSHIP_1'
			| 'NO_BANKRUPTCY_1'
			| 'NO_CIVIL_LITIGATION_1'
			| 'NO_DIRECTORSHIP_1'
			| 'NP_BANKRUPTCY_1'
			| 'NP_CIVIL_LITIGATION_1'
			| 'NZ_BANKRUPTCY_1'
			| 'NZ_CIVIL_LITIGATION_1'
			| 'NZ_DIRECTORSHIP_1'
			| 'OM_BANKRUPTCY_1'
			| 'OM_DIRECTORSHIP_1'
			| 'PA_CIVIL_LITIGATION_1'
			| 'PE_BANKRUPTCY_1'
			| 'PG_BANKRUPTCY_1'
			| 'PG_CIVIL_LITIGATION_1'
			| 'PG_DIRECTORSHIP_1'
			| 'PH_CIVIL_LITIGATION_1'
			| 'PH_DIRECTORSHIP_1'
			| 'PK_BANKRUPTCY_1'
			| 'PK_CIVIL_LITIGATION_1'
			| 'PK_DIRECTORSHIP_1'
			| 'PL_DIRECTORSHIP_1'
			| 'PT_BANKRUPTCY_1'
			| 'PT_DIRECTORSHIP_1'
			| 'PY_CIVIL_LITIGATION_1'
			| 'QA_BANKRUPTCY_1'
			| 'QA_DIRECTORSHIP_1'
			| 'RO_CIVIL_LITIGATION_1'
			| 'RO_DIRECTORSHIP_1'
			| 'RU_CIVIL_LITIGATION_1'
			| 'RU_DIRECTORSHIP_1'
			| 'RW_BANKRUPTCY_1'
			| 'RW_CIVIL_LITIGATION_1'
			| 'RW_DIRECTORSHIP_1'
			| 'SA_CIVIL_LITIGATION_1'
			| 'SD_DIRECTORSHIP_1'
			| 'SE_BANKRUPTCY_1'
			| 'SE_CIVIL_LITIGATION_1'
			| 'SE_DIRECTORSHIP_1'
			| 'SG_BANKRUPTCY_1'
			| 'SG_CIVIL_LITIGATION_1'
			| 'SG_DIRECTORSHIP_1'
			| 'SI_BANKRUPTCY_1'
			| 'SK_BANKRUPTCY_1'
			| 'SK_DIRECTORSHIP_1'
			| 'SL_BANKRUPTCY_1'
			| 'SL_CIVIL_LITIGATION_1'
			| 'SL_DIRECTORSHIP_1'
			| 'TH_BANKRUPTCY_1'
			| 'TH_CIVIL_LITIGATION_1'
			| 'TH_DIRECTORSHIP_1'
			| 'TR_CIVIL_LITIGATION_1'
			| 'TR_DIRECTORSHIP_1'
			| 'TW_CIVIL_LITIGATION_1'
			| 'TW_DIRECTORSHIP_1'
			| 'TZ_BANKRUPTCY_1'
			| 'TZ_CIVIL_LITIGATION_1'
			| 'TZ_DIRECTORSHIP_1'
			| 'UG_BANKRUPTCY_1'
			| 'UG_CIVIL_LITIGATION_1'
			| 'UG_DIRECTORSHIP_1'
			| 'US_BANKRUPTCY_1'
			| 'US_CIVIL_LITIGATION_1'
			| 'US_DIRECTORSHIP_1'
			| 'UZ_BANKRUPTCY_1'
			| 'UZ_CIVIL_LITIGATION_1'
			| 'VN_BANKRUPTCY_1'
			| 'VN_CIVIL_LITIGATION_1'
			| 'VN_DIRECTORSHIP_1'
			| 'ZA_BANKRUPTCY_1'
			| 'ZA_CIVIL_LITIGATION_1'
			| 'ZA_DIRECTORSHIP_1'
			| 'ZM_BANKRUPTCY_1'
			| 'ZM_CIVIL_LITIGATION_1'
			| 'ZM_DIRECTORSHIP_1'
			| 'ZW_BANKRUPTCY_1'
			| 'ZW_CIVIL_LITIGATION_1'
			| 'ZW_DIRECTORSHIP_1'
			| 'ADVERSE_MEDIA_1'
			| 'AU_ENHANCED_PUBLIC_RECORD_1'
			| 'LEGAL_RECORDS_1'
			| 'PUBLIC_LEGAL_RECORDS_1'
			| 'SOQUIJ_1'
			| 'STANDARD_AUSTRALIAN_NCCHC_1'
			| 'UK_EMPLOYMENT_TRIBUNAL_REGISTER_1'
			| 'VOLUNTEER_AUSTRALIAN_NCCHC_1'
			| 'AU_CRIMINAL_RECORD_2'
			| 'AU_WORKING_WITH_CHILDREN_CHECK_1'
			| 'CHARITY_COMMISSION_TRUSTEE_REMOVAL_1'
			| 'FINANCIAL_SERVICES_REGISTER_1'
			| 'NZ_CRIMINAL_RECORD_2'
			| 'PROFESSIONAL_REGULATORY_REGISTER_1'
			| 'SECURITY_INDUSTRY_AUTHORITY_1'
			| 'GENERAL_MEDICAL_COUNCIL_REGISTER_1'
			| 'SOLICITORS_REGULATION_AUTHORITY_1'
			| 'UK_DISQUALIFIED_DIRECTORS_1'
			| 'APRA_DISQUALIFIED_REGISTER_1'
			| 'ASIC_BANNED_DISQUALIFIED_REGISTER_1'
			| 'ASIC_ENFORCEABLE_UNDERTAKINGS_REGISTER_1'
			| 'DISQUALIFICATION_DISCIPLINARY_1'
			| 'NURSING_MIDWIFERY_COUNCIL_REGISTER_1'
			| 'AFS_AUTHORISED_REPRESENTATIVE_REGISTER_1'
			| 'AFS_LICENCE_REGISTER_1'
			| 'AHPRA_HEALTH_PRACTITIONER_REGISTER_1'
			| 'ASIC_CREDIT_LICENCE_REGISTER_1'
			| 'ASIC_CREDIT_REGISTERED_PERSONS_1'
			| 'ASIC_CREDIT_REPRESENTATIVES_REGISTER_1'
			| 'FINANCIAL_SERVICES_CHECKS_1'
			| 'GLOBAL_WATCHLIST_AND_SANCTIONS_1'
			| 'INTERNATIONAL_POLICE_CERTIFICATE_1'
			| 'BASIC_UK_DBS_1'
			| 'ENHANCED_UK_DBS_1'
			| 'POLITICALLY_EXPOSED_PERSONS_1'
			| 'STANDARD_UK_DBS_1'
			| 'CREDIT_REPORT_1'
			| 'EXPERIENCE_VERIFICATIONS_1'
			| 'EMPLOYMENT_VERIFICATIONS_1'
			| 'EDUCATION_VERIFICATIONS_1'
			| 'QUESTIONNAIRE_1'
			| 'SOCIAL_MEDIA_1'
			| 'CREDENTIAL_VERIFICATIONS_1'
			| 'DIGITAL_REFERENCE_CHECKS_1'
			| 'DIGITAL_REFERENCE_CHECK_1'
			| 'AU_RIGHT_TO_WORK_1'
			| 'REFERENCE_1'
			| 'UK_RIGHT_TO_WORK_1'
			| 'BASIC_UK_DS_1'
			| 'UK_DIGI_FRAUD_1'
			| 'UK_DS_LVL2_BARRED_1'
			| 'UK_DS_LVL2_1'
		>;
		emailAddress?: string;
		group?: Array<string>;
		orderTimeframeAfter?: string;
		orderTimeframeBefore?: string;
		orderedBy?: Array<string>;
		/** The overall status of the case. Before the applicant submits the case's application, the case status is the applicant status. After the applicant submits, the case status is derived from its check(s) — status descriptions are listed in order of precedence, and the first status whose conditions… */
		overallStatus?: Array<
			| 'APPLICANT_ACTION_REQUIRED'
			| 'APPLICANT_DECLINED'
			| 'APPLICANT_EXPIRED'
			| 'APPLICANT_INVITED'
			| 'APPLICANT_OPENED'
			| 'APPLICANT_STARTED'
			| 'APPLICANT_SUBMITTED'
			| 'AWAITING_APPLICANT_SUBMISSION'
			| 'CANCELLED'
			| 'CASE_ORDERED'
			| 'CLIENT_ACTION_REQUIRED'
			| 'COMPLETE'
			| 'DRAFT'
			| 'INVITE_UNDELIVERABLE'
			| 'IN_COMPLIANCE_REVIEW'
			| 'IN_DISPUTE'
			| 'IN_PROGRESS'
			| 'IN_QUALITY_REVIEW'
			| 'MANUAL_REVIEW_SOURCE'
			| 'PENDING_COMPLIANCE_REVIEW'
			| 'PENDING_FULFILLMENT'
			| 'PENDING_QUALITY_REVIEW'
			| 'SUBMITTED_TO_SOURCE'
			| 'SUPERSEDED'
		>;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. Defaults to 10, maximum 100. */
		pageSize?: number;
		tag?: Array<string>;
	};
	'cases.order': {
		/** The applicant's email address */
		email_address: string;
		/** A custom message to add to the invite */
		message?: string | null;
		/** A dictionary of input claims for the case */
		input_claims?: Record<string, CertnJsonValue>;
		/** The User who is ordering the Case */
		ordered_by?: string;
		/** The Group that the Case should belong to */
		group?: string;
		/** The language the applicant prefers. If this field is omitted and the order is placed from a package that has a language, that package language is used. Otherwise the default is en-US. * `en-CA` - English (Canada) * `en-US` - English (United States) * `en-GB` - English (United Kingdom) * `en-AU`… */
		applicant_language?: CertnLanguageInput;
		/** Ask Certn to use invitation mode. With send_invite_email false, Certn does not send the invitation. The connector omits the temporary invitation URL. */
		return_invite_link?: boolean;
		/** Send an email invitation to the applicant to submit the case */
		send_invite_email: boolean;
		/** Send the report to the applicant upon completion. For quickscreen orders, this setting overrides the Check Settings configured in the Client Portal for completion email notifications. For API invite orders, the applicant will receive a copy of the report, unless disabled in the aforementioned… */
		send_report_email?: boolean;
		/** A dictionary of versioned check types keys ordered, and arguments specific to the check as values */
		check_types_with_arguments: Record<string, Record<string, CertnJsonValue>>;
		/** A list of tag IDs to attach to the case */
		tags?: Array<string>;
		/** A list of bundle IDs to attach to the case */
		bundles?: Array<string>;
		/** Optional mobile number for SMS notifications to this applicant, in E.164 format. */
		mobile_number?: string | null;
		/** Channels to use for mobile_number. The allowed value is SMS. When mobile_number is set and this field is omitted, SMS is used. */
		notification_channels?: Array<CertnNotificationChannelsEnumInput> | null;
	};
	'cases.orderPackage': {
		/** The applicant's email address */
		email_address: string;
		/** A custom message to add to the invite */
		message?: string | null;
		/** A dictionary of input claims for the case */
		input_claims?: Record<string, CertnJsonValue>;
		/** The User who is ordering the Case */
		ordered_by?: string;
		/** The Group that the Case should belong to */
		group?: string;
		/** The language the applicant prefers. If this field is omitted and the order is placed from a package that has a language, that package language is used. Otherwise the default is en-US. * `en-CA` - English (Canada) * `en-US` - English (United States) * `en-GB` - English (United Kingdom) * `en-AU`… */
		applicant_language?: CertnLanguageInput;
		/** Ask Certn to use invitation mode. With send_invite_email false, Certn does not send the invitation. The connector omits the temporary invitation URL. */
		return_invite_link?: boolean;
		/** The Package to order the Case from */
		package: string;
	};
	'cases.respondToCheck': {
		check_id: string;
		id: string;
		/** Respond payload for UK Manual Identity Verification. Set this property to an object containing the fields in body_schema_requirements from the webhook respond step. */
		UK_MANUAL_IDENTITY_VERIFICATION_1: CertnManualIdentityVerificationInputInput;
	};
	'cases.setDecision': {
		id: string;
		/** The decision to record on the case. * `MEETS_CRITERIA` - MEETS_CRITERIA * `CRITERIA_NOT_MET` - CRITERIA_NOT_MET */
		decision: CertnDecisionEnumInput;
	};
	'events.list': {
		lastProcessedEventId?: string;
		/** A page number within the paginated result set. */
		page?: number;
	};
	'files.get': {
		id: string;
	};
	'files.list': {
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. Defaults to 10, maximum 100. */
		pageSize?: number;
	};
	'groups.create': {
		name: string;
		billing_profile: string;
		address: CertnAddressInputFieldInput;
		applicant_facing_name: string;
		users?: Array<string>;
		permissible_purpose: CertnPermissiblePurposeEnumInput;
	};
	'groups.deactivate': {
		id: string;
	};
	'groups.get': {
		id: string;
	};
	'groups.list': {
		id?: string;
		isActive?: boolean;
		name?: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. Defaults to 10, maximum 100. */
		pageSize?: number;
		parentId?: string;
	};
	'groups.listBundles': {
		id: string;
	};
	'invoices.get': {
		id: string;
	};
	'invoices.list': {
		/** Multiple values may be separated by commas. */
		billingProfileIdIn?: Array<string>;
		issueDate?: string;
		/** Multiple values may be separated by commas. */
		issueDateRange?: Array<string>;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. Defaults to 10, maximum 100. */
		pageSize?: number;
		/** Multiple values may be separated by commas. */
		status?: Array<string>;
	};
	'legacyCases.get': {
		id: string;
	};
	'legacyCases.list': {
		/** * `NONE` - None * `PROSPECT` - Prospect * `OFFER_PENDING` - Offer Pending * `PRE_ADVERSE_ACTION` - Pre Adverse Action * `POST_ADVERSE_ACTION` - Post Adverse Action * `OFFER_ACCEPTED` - Offer Accepted * `ARCHIVED` - Archived */
		adjudicationStatus?: Array<
			| 'ARCHIVED'
			| 'NONE'
			| 'OFFER_ACCEPTED'
			| 'OFFER_PENDING'
			| 'POST_ADVERSE_ACTION'
			| 'PRE_ADVERSE_ACTION'
			| 'PROSPECT'
		>;
		checks?: Array<string>;
		emailAddress?: string;
		group?: Array<string>;
		legacyApplicantId?: string;
		orderTimeframeAfter?: string;
		orderTimeframeBefore?: string;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. Defaults to 10, maximum 100. */
		pageSize?: number;
		reportId?: string;
		/** Report generation status from Legacy API-Server * `NONE` - None * `IN_PROGRESS` - In Progress * `ANALYZING` - Analyzing * `PARTIAL` - Partial * `COMPLETE` - Complete * `DISPUTE` - In Dispute * `SENT` - Sent * `ACTION_REQUIRED` - Action Required * `UNRESPONSIVE` - Unresponsive */
		reportStatus?: Array<
			| 'ACTION_REQUIRED'
			| 'ANALYZING'
			| 'COMPLETE'
			| 'DISPUTE'
			| 'IN_PROGRESS'
			| 'NONE'
			| 'PARTIAL'
			| 'SENT'
			| 'UNRESPONSIVE'
		>;
		/** * `PASS` - Pass * `WARN` - Warn * `FAIL` - Fail * `CLEARED` - Cleared * `REVIEW` - Review * `NA` - N/A * `DIDNOTPASS` - Did Not Pass * `NONE` - None */
		score?: Array<
			| 'CLEARED'
			| 'DIDNOTPASS'
			| 'FAIL'
			| 'NA'
			| 'NONE'
			| 'PASS'
			| 'REVIEW'
			| 'WARN'
		>;
		/** A search term. */
		search?: string;
		/** * `ACTION_REQUIRED` - Action required * `CANCELLED` - Cancelled * `COMPLETE` - Complete * `IN_DISPUTE` - In dispute * `IN_PROGRESS` - In progress * `WAITING_ON_CANDIDATE` - Waiting on candidate * `APPLICATION_EXPIRED` - Application expired */
		status?: Array<
			| 'ACTION_REQUIRED'
			| 'APPLICATION_EXPIRED'
			| 'CANCELLED'
			| 'COMPLETE'
			| 'IN_DISPUTE'
			| 'IN_PROGRESS'
			| 'WAITING_ON_CANDIDATE'
		>;
		/** Team type: HR or PM * `HR` - HR * `PM` - PM */
		teamType?: 'HR' | 'PM';
	};
	'packages.activate': {
		package_id: string;
	};
	'packages.create': {
		name: string;
		description?: string;
		/** A dictionary of versioned check types keys ordered, and arguments specific to the check as values */
		check_types_with_arguments: Record<string, Record<string, CertnJsonValue>>;
		tag_names?: Array<string>;
		/** A list of bundle IDs to associate with the package */
		bundles?: Array<string>;
		/** If True, the package will be marked as applicant pay and all checks must be eligible for applicant pay */
		is_applicant_pay?: boolean;
	};
	'packages.deactivate': {
		package_id: string;
	};
	'packages.list': {
		isActive?: boolean;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. Defaults to 10, maximum 100. */
		pageSize?: number;
		/** * `EMPLOYMENT` - Employment (HR) * `TENANCY` - Tenancy (PM) * `INVESTING` - Investing * `INSURANCE` - Insurance * `LENDING` - Lending * `CONSUMER` - As directed by consumer * `LICENSING` - Licensing / Registration */
		permissiblePurposes?: Array<
			| 'EMPLOYMENT'
			| 'TENANCY'
			| 'INVESTING'
			| 'INSURANCE'
			| 'LENDING'
			| 'CONSUMER'
			| 'LICENSING'
		>;
	};
	'questionnaires.list': {
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. Defaults to 10, maximum 100. */
		pageSize?: number;
	};
	'reports.getStatus': {
		id: string;
	};
	'tags.create': {
		name: string;
	};
	'tags.list': {
		id?: string;
		isActive?: boolean;
		name?: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. Defaults to 10, maximum 100. */
		pageSize?: number;
	};
	'templates.listCredentialVerifications': {
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. Defaults to 10, maximum 100. */
		pageSize?: number;
	};
	'templates.listCreditReports': {
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. Defaults to 10, maximum 100. */
		pageSize?: number;
	};
	'templates.listCriminalRecords': {
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. Defaults to 10, maximum 100. */
		pageSize?: number;
	};
	'templates.listEmploymentVerifications': {
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. Defaults to 10, maximum 100. */
		pageSize?: number;
	};
	'templates.listReferences': {
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. Defaults to 10, maximum 100. */
		pageSize?: number;
	};
	'users.create': {
		/** The User's full name as it should appear in the Client Portal. */
		full_name: string;
		/** The User's email address. Used as their Client Portal login and as the destination for the invitation email (unless `send_invite_email` is `false`). */
		email: string;
		/** The Client Portal role assigned to the User. Admin is not an assignable value. Alternatively, the 'Admin' role can be granted from the Client Portal UI. - `BILLING`: View and manage invoices, billing profiles, payments, and export data. Cannot order or manage cases. - `MANAGER`: Manage details… */
		role: CertnRoleEnumInput;
		/** One or more Group IDs the User will belong to. Retrieve available Group IDs via `GET /api/public/groups/`. At least one Group is required. */
		groups: Array<string>;
		/** Optional ISO 3166-1 alpha-2 country code (e.g. `CA`, `GB`, `US`) representing the User's location. Used for region-specific defaults; leave blank or omit to inherit the Account's default. */
		location_country?: string | null;
		/** If `true` (default), the new User receives an invitation email prompting them to verify their address and set their Client Portal password. Set to `false` to suppress the invitation email; the User will be created but cannot sign in to the Client Portal until verified through another flow. */
		send_invite_email?: boolean;
	};
	'users.get': {
		id: string;
	};
	'users.list': {
		email?: string;
		fullName?: string;
		group?: Array<string>;
		id?: string;
		isActive?: boolean;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. Defaults to 10, maximum 100. */
		pageSize?: number;
		/** Filter Users by their Client Portal role. Repeat the parameter to filter by multiple roles (e.g. `?role=MANAGER&role=CONTRIBUTOR`). - `ADMIN`: Full access to all functionalities across regions within the account. Can see and manage almost anything. - `BILLING`: View and manage invoices, billing… */
		role?: Array<'ADMIN' | 'BILLING' | 'CONTRIBUTOR' | 'MANAGER' | 'REQUESTOR'>;
	};
	'users.update': {
		id: string;
		/** The User's full name as it should appear in the Client Portal. */
		full_name?: string;
		/** The User's email address. Used as their Client Portal login. Changing this updates the address the User signs in with. */
		email?: string;
		/** The Client Portal role assigned to the User. Admin is not an assignable value. Alternatively, the 'Admin' role can be granted from the Client Portal UI. - `BILLING`: View and manage invoices, billing profiles, payments, and export data. Cannot order or manage cases. - `MANAGER`: Manage details… */
		role?: CertnRoleEnumInput;
		/** One or more Group IDs the User will belong to. Retrieve available Group IDs via `GET /api/public/groups/`. At least one Group is required when this field is included. Updating the groups attribute overwrites all existing group membership for the specified User. */
		groups?: Array<string>;
		/** Optional ISO 3166-1 alpha-2 country code (e.g. `CA`, `GB`, `US`) representing the User's location. Used for region-specific defaults; pass blank or null to clear. */
		location_country?: string | null;
		/** The state of the User's account. When `false`, the User account is deactivated and cannot sign in to the Client Portal. Set to `true` to unblock a previously deactivated User. Omit to leave the current activation state unchanged. */
		is_active?: boolean;
	};
};

export type CertnOperationOutputs = {
	'account.get':
		| CertnOutAccountDetail
		| { ok: true; status: number; body?: unknown };
	'auditEvents.list':
		| CertnOutPaginatedAuditSubscriptionEventListList
		| { ok: true; status: number; body?: unknown };
	'cases.cancel': {
		/** Certn accepted the call; it answered with no body. */
		success: true;
	};
	'cases.generateReport':
		| CertnOutCaseReportResponse
		| { ok: true; status: number; body?: unknown };
	'cases.get':
		| CertnOutCaseDetail
		| { ok: true; status: number; body?: unknown };
	'cases.list':
		| CertnOutPaginatedCaseListList
		| { ok: true; status: number; body?: unknown };
	'cases.order':
		| CertnOutOrderCaseResponse
		| { ok: true; status: number; body?: unknown };
	'cases.orderPackage':
		| CertnOutOrderCaseResponse
		| { ok: true; status: number; body?: unknown };
	'cases.respondToCheck': {
		/** Certn accepted the call; it answered with no body. */
		success: true;
	};
	'cases.setDecision':
		| CertnOutSetCaseDecisionResponse
		| { ok: true; status: number; body?: unknown };
	'events.list':
		| CertnOutPaginatedPublicAPIEventListList
		| { ok: true; status: number; body?: unknown };
	'files.get':
		| CertnOutFileDetail
		| { ok: true; status: number; body?: unknown };
	'files.list':
		| CertnOutPaginatedFileListList
		| { ok: true; status: number; body?: unknown };
	'groups.create':
		| CertnOutGroupCreateResponse
		| { ok: true; status: number; body?: unknown };
	'groups.deactivate': {
		/** Certn accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get':
		| CertnOutGroupDetail
		| { ok: true; status: number; body?: unknown };
	'groups.list':
		| CertnOutPaginatedGroupListList
		| { ok: true; status: number; body?: unknown };
	'groups.listBundles':
		| CertnOutBundlesList
		| { ok: true; status: number; body?: unknown };
	'invoices.get':
		| CertnOutInvoiceDetail
		| { ok: true; status: number; body?: unknown };
	'invoices.list':
		| CertnOutPaginatedInvoiceListList
		| { ok: true; status: number; body?: unknown };
	'legacyCases.get':
		| CertnOutLegacyCaseDetail
		| { ok: true; status: number; body?: unknown };
	'legacyCases.list':
		| CertnOutPaginatedLegacyCaseListList
		| { ok: true; status: number; body?: unknown };
	'packages.activate': {
		/** Certn accepted the call; it answered with no body. */
		success: true;
	};
	'packages.create':
		| CertnOutCreatePackageResponse
		| { ok: true; status: number; body?: unknown };
	'packages.deactivate': {
		/** Certn accepted the call; it answered with no body. */
		success: true;
	};
	'packages.list':
		| CertnOutPaginatedPackageListList
		| { ok: true; status: number; body?: unknown };
	'questionnaires.list':
		| CertnOutPaginatedQuestionnaireTemplateListList
		| { ok: true; status: number; body?: unknown };
	'reports.getStatus':
		| CertnOutCaseReportFile
		| { ok: true; status: number; body?: unknown };
	'tags.create':
		| CertnOutCreateTagResponse
		| { ok: true; status: number; body?: unknown };
	'tags.list':
		| CertnOutPaginatedTagListList
		| { ok: true; status: number; body?: unknown };
	'templates.listCredentialVerifications':
		| CertnOutPaginatedCredentialVerificationCheckTemplateListList
		| { ok: true; status: number; body?: unknown };
	'templates.listCreditReports':
		| CertnOutPaginatedCreditReportTemplateListList
		| { ok: true; status: number; body?: unknown };
	'templates.listCriminalRecords':
		| CertnOutPaginatedCriminalRecordCheckTemplateListList
		| { ok: true; status: number; body?: unknown };
	'templates.listEmploymentVerifications':
		| CertnOutPaginatedEmploymentVerificationCheckTemplateListList
		| { ok: true; status: number; body?: unknown };
	'templates.listReferences':
		| CertnOutPaginatedReferenceCheckTemplateListList
		| { ok: true; status: number; body?: unknown };
	'users.create':
		| (CertnOutUserAttachResponse | CertnOutUserCreateResponse)
		| { ok: true; status: number; body?: unknown };
	'users.get':
		| CertnOutUserDetail
		| { ok: true; status: number; body?: unknown };
	'users.list':
		| CertnOutPaginatedUserListList
		| { ok: true; status: number; body?: unknown };
	'users.update':
		| CertnOutUserUpdateResponse
		| { ok: true; status: number; body?: unknown };
};
