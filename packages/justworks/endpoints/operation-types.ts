// Generated from Justworks's OpenAPI spec (https://public-api.justworks.com/v1/docs,
// fetched 2026-12-11); justworks-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type JustworksJsonValue =
	| null
	| boolean
	| number
	| string
	| JustworksJsonValue[]
	| { [key: string]: JustworksJsonValue | undefined };

export const JUSTWORKS_OPERATION_IDS = [
	'company.get',
	'company.getBusinessInfo',
	'customFields.list',
	'customFields.listValues',
	'deductionTypes.list',
	'deductions.cancel',
	'deductions.create',
	'deductions.list',
	'deductions.update',
	'members.create',
	'members.get',
	'members.list',
	'members.update',
	'payrolls.list',
	'payrolls.listFees',
	'paystubs.get',
	'paystubs.list',
	'subscriptions.list',
	'timeOffBalances.createReport',
	'timeOffBalances.getReport',
	'timeOffPolicies.list',
	'timeOffRequests.approve',
	'timeOffRequests.cancel',
	'timeOffRequests.decline',
	'timeOffRequests.get',
	'timeOffRequests.list',
	'timeOffRequests.update',
	'webhooks.list',
	'webhooks.resume',
	'webhooks.simulate',
] as const;

export type JustworksOperationId = (typeof JUSTWORKS_OPERATION_IDS)[number];

/** Type of compensation. */
export type JustworksCompensationTypeInput = 'salary' | 'hourly';

export type JustworksCreateContractorInput = JustworksCreateMemberBaseInput & {
	/** Must be "contractor". US/domestic only; international contractors are not currently supported. */
	member_type: 'contractor';
	/** Amount already paid to the contractor this year prior to joining, in cents. For 1099-NEC reporting. Must be greater than 0 if provided. */
	prepaid_amount_ytd?: number;
	/** Whether the member should appear in the company directory. Defaults to true. Typically used to hide contractors. */
	show_in_directory?: boolean;
};

export type JustworksCreateDeductionsRequestItemInput = {
	/** Client-generated idempotency key for this item. */
	operation_id?: string;
	/** Unique identifier of the member to create the deduction for. */
	member_id: JustworksMemberIDInput;
	/** External deduction type code. */
	deduction_type_code: string;
	/** Frequency at which the deduction is taken. */
	frequency: JustworksDeductionFrequencyInput;
	/** Description of the deduction. */
	description: JustworksMultiLineTextInput;
	/** Currency of the deduction amount. Required when amount_type is fixed. */
	currency?: string;
	/** Type of the deduction amount. */
	amount_type: JustworksDeductionAmountTypeInput;
	/** Amount of the deduction. For fixed amounts this is in cents; for percent this is 4-decimal precision. */
	amount: number;
	/** Date when the deduction starts. */
	start_date: string;
	/** Date when the deduction ends. */
	end_date?: string;
};

export type JustworksCreateEmployeeFullTimeInput =
	JustworksCreateMemberBaseInput & {
		/** Must be "employee_full_time". US/domestic only; international employees are not currently supported. */
		member_type: 'employee_full_time';
		/** Annual compensation in subunits (cents for USD). */
		compensation_amount: number;
		compensation_type: JustworksCompensationTypeInput;
		exemption_status: JustworksExemptionStatusInput;
		worker_type: JustworksWorkerTypeInput;
		/** Array of at least 5 unique valid work days. */
		work_days: Array<JustworksWorkDayInput>;
	};

export type JustworksCreateMemberBaseInput = {
	/** First name of the member. */
	first_name?: JustworksSingleLineTextInput;
	/** Last name of the member. */
	last_name?: JustworksSingleLineTextInput;
	/** Work email address for the member. Must not exceed 254 bytes in UTF-8. */
	work_email?: string;
	/** Home email address for the member. Must not exceed 254 bytes in UTF-8. */
	home_email?: string;
	/** Start date for the member (YYYY-MM-DD). */
	start_date?: string;
	/** Job title for the member. */
	job_title?: JustworksSingleLineTextInput;
	/** Canonical department ID. Available via GET /v1/company. */
	department_id?: JustworksDepartmentIDInput;
	recipient_email?: JustworksRecipientEmailInput;
	/** Canonical member ID of the member's manager. */
	manager_id?: JustworksMemberIDInput;
	/** Canonical office ID to assign the member to. Available via GET /v1/company. */
	office_id?: JustworksOfficeIDInput;
	/** Custom welcome message included in the onboarding email. */
	message?: JustworksMultiLineTextInput;
	/** Whether to send the onboarding email immediately. */
	send_now?: boolean;
	/** Candidate ID from an external applicant tracking system (e.g. Greenhouse). */
	ats_candidate_id?: JustworksSingleLineTextInput;
};

export type JustworksCreateMemberRequestInput =
	| JustworksCreateEmployeeFullTimeInput
	| JustworksCreateContractorInput;

/** Opaque pagination cursor. */
export type JustworksCursorInput = string;

export type JustworksDeductionAmountTypeInput = 'fixed' | 'percent';

export type JustworksDeductionFrequencyInput =
	| 'one_time'
	| 'every_paycheck'
	| 'first'
	| 'second'
	| 'first_second'
	| 'regular'
	| 'split_month'
	| 'split_year'
	| 'never';

/** Prefixed ULID identifier for a department. */
export type JustworksDepartmentIDInput = string;

/** Exemption status of the member. */
export type JustworksExemptionStatusInput = 'exempt' | 'nonexempt';

/** Prefixed ULID identifier for a member. */
export type JustworksMemberIDInput = string;

export type JustworksMemberStatusInput = 'active' | 'terminated';

/** Multi-line text. Rejects ASCII control characters except tab, line feed, and carriage return. */
export type JustworksMultiLineTextInput = string;

/** Prefixed ULID identifier for an office. */
export type JustworksOfficeIDInput = string;

/** Which email address to send the onboarding email to. */
export type JustworksRecipientEmailInput = 'work_email' | 'home_email';

/** Single-line text. Rejects ASCII control characters. */
export type JustworksSingleLineTextInput = string;

/** UUID with an optional -topl suffix. */
export type JustworksTimeOffPolicyIDInput = string;

/** `active`: policy has not ended, including policies with a future effective date. `inactive`: policy has ended. */
export type JustworksTimeOffPolicyStatusInput = 'active' | 'inactive';

/** Time off for one calendar day of a request. */
export type JustworksTimeOffRequestDayInputInput = {
	/** Calendar date. Must be unique within `days`. */
	date: string;
	/** Time off for this date, in minutes. */
	minutes: number;
};

/** UUID with an optional -torq suffix. */
export type JustworksTimeOffRequestIDInput = string;

export type JustworksTimeOffRequestStatusInput =
	| 'requested'
	| 'approved'
	| 'declined'
	| 'cancelled'
	| 'deleted'
	| 'manual';

export type JustworksUpdateDeductionsRequestItemInput = {
	/** Unique identifier of the deduction to update. */
	deduction_id: string;
	/** Type code of the deduction. */
	deduction_type_code?: string;
	/** Frequency at which the deduction is taken. */
	frequency?: JustworksDeductionFrequencyInput;
	/** Description of the deduction. */
	description?: JustworksMultiLineTextInput;
	/** Type of the deduction amount. */
	amount_type?: JustworksDeductionAmountTypeInput;
	/** Currency of the deduction amount. Required when amount_type is fixed. */
	currency?: string;
	/** Amount of the deduction. For fixed amounts this is in cents; for percent this is 4-decimal precision. */
	amount?: number;
	/** Date when the deduction starts. */
	start_date?: string;
	/** Date when the deduction ends. */
	end_date?: string;
};

/** Prefixed ULID identifier for a webhook delivery. The ID stays the same across retry attempts. */
export type JustworksWebhookDeliveryIDInput = string;

export type JustworksWebhookEventTypeInput =
	| 'department.created'
	| 'department.updated'
	| 'department.deleted'
	| 'member.profile.created'
	| 'member.profile.updated'
	| 'member.employment_state.termination_canceled'
	| 'member.employment_state.termination_scheduled';

/** Prefixed ULID identifier for a webhook registration. */
export type JustworksWebhookIDInput = string;

export type JustworksWebhookPayloadInput = {
	/** Unique delivery identifier shared by all retry attempts. */
	id: JustworksWebhookDeliveryIDInput;
	/** Type of webhook event being delivered. */
	event_type: JustworksWebhookEventTypeInput;
	/** Timestamp when the event occurred. */
	event_created_at: string;
	/** Timestamp when the event was delivered. */
	event_delivered_at: string;
	/** Event-specific payload data. */
	data: Record<string, JustworksJsonValue>;
};

export type JustworksWebhookStatusInput = 'opened' | 'closed';

/** A day of the week. */
export type JustworksWorkDayInput =
	| 'sunday'
	| 'monday'
	| 'tuesday'
	| 'wednesday'
	| 'thursday'
	| 'friday'
	| 'saturday';

/** Worker type classification. */
export type JustworksWorkerTypeInput = 'manual' | 'non-manual';

export type JustworksAddress = {
	/** Type of the address. */
	type?: JustworksAddressType | null;
	/** Primary address line of the address. Usually the street number and name. */
	line1?: string | null;
	/** Secondary address line of the address. Usually the apartment, suite, or unit number. */
	line2?: string | null;
	/** City of the address. */
	city?: string | null;
	/** State, province, or region code of the address. */
	zone_code?: string | null;
	/** Postal or ZIP code of the address. */
	postal_code?: string | null;
	/** ISO 3166-1 alpha-2 country code of the address. */
	country_code?: string | null;
};

export type JustworksAddressType = string;

export type JustworksCancelDeductionsResponse = {
	/** Results for each deduction cancellation request. */
	items?: Array<JustworksCancelDeductionsResponseItem> | null;
};

export type JustworksCancelDeductionsResponseItem = {
	/** Unique identifier of the canceled deduction. */
	deduction_id?: string | null;
	/** Unique identifier of the member associated with the deduction. */
	member_id?: JustworksMemberID | null;
	/** Whether the deduction was canceled successfully. */
	success?: boolean | null;
	/** Error message when success is false. */
	error_message?: JustworksMultiLineText | null;
};

export type JustworksCompany = {
	/** Unique identifier of the company. */
	id?: JustworksCompanyID | null;
	/** Display name of the company. */
	display_name?: JustworksSingleLineText | null;
	/** Legal name of the company. Requires the **company.detail:read** scope. */
	legal_name?: JustworksSingleLineText | null;
	/** Tax identification number of the company. Requires the **company.detail:read** scope. */
	tax_id?: string | null;
	/** Country-specific data of the company, keyed by ISO 3166-1 alpha-2 country code. */
	country_data?: JustworksCountryCompanyData | null;
	/** List of addresses associated with the company. */
	addresses?: Array<JustworksAddress> | null;
	/** List of phone numbers associated with the company. */
	phones?: Array<JustworksPhone> | null;
	/** List of departments within the company. */
	departments?: Array<JustworksDepartment> | null;
	/** List of offices within the company. */
	offices?: Array<JustworksOffice> | null;
	/** Timestamp when the company was created. */
	created_at?: string | null;
	/** Timestamp when the company was last updated. */
	updated_at?: string | null;
};

export type JustworksCompanyBusinessInfo = {
	/** Officers associated with the company. */
	officers?: Array<JustworksCompanyOfficer> | null;
	/** Entity identifiers filed for the company. */
	entity_identifiers?: Array<JustworksEntityIdentifier> | null;
};

export type JustworksCompanyDataUS = {
	/** Legal entity structure of the company. */
	structure?: JustworksLegalEntityStructure | null;
};

/** Prefixed ULID identifier for a company. */
export type JustworksCompanyID = string;

export type JustworksCompanyOfficer = {
	/** Full name of the company officer. */
	name?: JustworksSingleLineText | null;
	/** Titles held by the company officer. */
	titles?: Array<JustworksSingleLineText> | null;
};

export type JustworksCountryCompanyData = {
	/** Country-specific data of the company for the United States. */
	US?: JustworksCompanyDataUS | null;
};

export type JustworksCountryPayData = {
	/** Country-specific data of the pay rate for the United States. */
	US?: JustworksPayDataUS | null;
};

export type JustworksCreateDeductionsResponse = {
	/** Results for each deduction creation request. */
	items?: Array<JustworksCreateDeductionsResponseItem> | null;
};

export type JustworksCreateDeductionsResponseItem = {
	/** Client-generated idempotency key echoed back from the request. */
	operation_id?: string | null;
	/** Unique identifier of the created deduction. */
	deduction_id?: string | null;
	/** Unique identifier of the member associated with the deduction. */
	member_id?: JustworksMemberID | null;
	/** Whether the deduction was created successfully. */
	success?: boolean | null;
	/** Error message when success is false. */
	error_message?: JustworksMultiLineText | null;
};

export type JustworksCreateTimeOffBalancesReportResponse = {
	/** Unique identifier of the generated report. */
	report_id?: string | null;
};

/** Opaque pagination cursor. */
export type JustworksCursor = string;

export type JustworksCustomField = {
	/** Unique identifier of the custom field. */
	id?: string | null;
	/** Category of member information captured by the custom field. */
	category?: JustworksCustomFieldCategory | null;
	/** Data entry type of the custom field. */
	type?: JustworksCustomFieldType | null;
	/** Number of values the custom field can contain. */
	cardinality?: JustworksCustomFieldCardinality | null;
	/** Display label of the custom field. */
	label?: JustworksSingleLineText | null;
	/** Available values for selection custom fields. */
	options?: Array<JustworksSingleLineText> | null;
};

export type JustworksCustomFieldCardinality = string;

export type JustworksCustomFieldCategory = string;

export type JustworksCustomFieldType = string;

export type JustworksCustomFieldValue = {
	/** Unique identifier of the custom field. */
	id?: string | null;
	/** Values assigned to the custom field for the member. */
	values?: Array<JustworksMultiLineText> | null;
};

export type JustworksDeductionAmountType = string;

export type JustworksDeductionFrequency = string;

export type JustworksDeductionType = {
	/** Unique code of the deduction type. */
	code?: string | null;
	/** Description of the deduction type. */
	description?: JustworksMultiLineText | null;
};

export type JustworksDeductionsListItem = {
	/** Unique identifier of the deduction. */
	id?: string | null;
	/** Unique identifier of the member associated with the deduction. */
	member_id?: JustworksMemberID | null;
	/** Type code of the deduction. */
	deduction_type_code?: string | null;
	/** Frequency at which the deduction is taken. */
	frequency?: JustworksDeductionFrequency | null;
	/** Description of the deduction. */
	description?: JustworksMultiLineText | null;
	/** Currency of the deduction amount. */
	currency?: string | null;
	/** Type of the deduction amount. */
	amount_type?: JustworksDeductionAmountType | null;
	/** Amount of the deduction, in cents. */
	amount?: number | null;
	/** Date when the deduction starts. */
	start_date?: string | null;
	/** Date when the deduction ends. */
	end_date?: string | null;
};

export type JustworksDepartment = {
	/** Unique identifier of the department. */
	id?: JustworksDepartmentID | null;
	/** Name of the department. */
	name?: JustworksSingleLineText | null;
};

/** Prefixed ULID identifier for a department. */
export type JustworksDepartmentID = string;

export type JustworksDiscount = {
	/** Unique identifier for the discount. */
	id?: string | null;
	/** Display name of the discount. */
	name?: JustworksSingleLineText | null;
	/** Discount amount broken down by entity type. */
	amount?: JustworksDiscountAmount | null;
	/** How the discount is calculated: FIXED_ENTITY, FIXED_TOTAL, PERCENTAGE, or PREPAID_SEAT. */
	strategy?: string | null;
	/** Rule type governing discount eligibility: STANDARD, CUSTOM, or OVERRIDE. */
	rule_type?: string | null;
	/** ISO 8601 date-time when the discount takes effect. */
	start_date?: string | null;
	/** ISO 8601 date-time when the discount ends. */
	end_date?: string | null;
};

/** Discount amount broken down by entity type. Which fields are populated depends on the discount strategy and the entity types it applies to. */
export type JustworksDiscountAmount = {
	/** Tier-based discount amounts for full-time employees. */
	employee_full_time?: JustworksDiscountAmountTiers | null;
	/** Tier-based discount amounts for part-time employees. */
	employee_part_time?: JustworksDiscountAmountTiers | null;
	/** Tier-based discount amounts for employees of any type. */
	employee_any?: JustworksDiscountAmountTiers | null;
	/** Tier-based discount amounts for administrators. */
	administrator?: JustworksDiscountAmountTiers | null;
	/** Tier-based discount amounts for workplaces. */
	workplace?: JustworksDiscountAmountTiers | null;
	/** Tier-based discount amounts for companies. */
	company?: JustworksDiscountAmountTiers | null;
	/** Tier-based discount amounts for international contractors. */
	intl_contractor?: JustworksDiscountAmountTiers | null;
	/** Tier-based discount amounts for contractors. */
	contractor?: JustworksDiscountAmountTiers | null;
	/** Tier-based discount amounts for vendor companies. */
	vendor_company?: JustworksDiscountAmountTiers | null;
};

/** Tier-based adjustment amounts for a single entity type. */
export type JustworksDiscountAmountTiers = {
	/** Tier 1 (low) discount amount. */
	tier_1?: string | null;
	/** Tier 2 (high) discount amount. */
	tier_2?: string | null;
	/** Per-seat unit price for prepaid adjustments. */
	consumable_unit_price?: string | null;
	/** Initial prepaid seat counts at purchase or migration. */
	consumable_initial_counts?: number | null;
	/** Current un-used prepaid seat counts. */
	consumable_current_counts?: number | null;
	/** Flat discount amount. */
	flat?: string | null;
};

export type JustworksEmail = {
	/** Type of the email address. */
	type?: JustworksEmailType | null;
	/** Email address. */
	email?: string | null;
};

export type JustworksEmailType = string;

export type JustworksEmployment = {
	/** Status of the member of the employment. */
	status?: JustworksMemberStatus | null;
	/** Type of the member of the employment. */
	type?: JustworksMemberType | null;
	/** Date when the employment became effective. */
	effective_date?: string | null;
	/** Job title of the member of the employment. */
	job_title?: string | null;
};

export type JustworksEmploymentLocationType = string;

export type JustworksEntityIdentifier = {
	/** State where the entity identifier was issued. */
	state?: string | null;
	/** Date when the entity identifier was issued. */
	issue_date?: string | null;
	/** Filing number assigned to the entity identifier. */
	file_number?: string | null;
};

export type JustworksFLSAExemptStatus = string;

export type JustworksGetTimeOffBalancesReportResponse = {
	/** Time off balances returned in the report response. */
	items?: Array<JustworksTimeOffBalanceReport> | null;
	/** Cursor for fetching the next page of this report. Omitted when no additional pages are available. */
	next_cursor?: JustworksCursor | null;
	/** Message describing the report status or error. */
	message?: JustworksMultiLineText | null;
	/** Status of the report. */
	status?: JustworksReportStatus | null;
};

export type JustworksLegalEntityStructure = string;

export type JustworksListCompanyCustomFieldsResponse = {
	/** List of custom fields configured for the company. */
	items?: Array<JustworksCustomField> | null;
};

export type JustworksListCustomFieldValuesByMemberIDResponse = {
	/** List of custom field values associated with the member. */
	items?: Array<JustworksCustomFieldValue> | null;
};

export type JustworksListDeductionTypesResponse = {
	/** Deduction types returned in the response. */
	items?: Array<JustworksDeductionType> | null;
};

export type JustworksListDeductionsResponse = {
	/** Deductions returned in the current page. */
	items?: Array<JustworksDeductionsListItem> | null;
	/** Cursor for fetching the next page of results. Omitted when no additional pages are available. */
	next_cursor?: JustworksCursor | null;
};

export type JustworksListFeesByPayrollIDResponse = {
	/** Payroll fees returned in the current page. */
	items?: Array<JustworksPayrollFee> | null;
	/** Cursor for fetching the next page of results. Omitted when no additional pages are available. */
	next_cursor?: JustworksCursor | null;
};

export type JustworksListMembersResponse = {
	/** Members returned in the current page. */
	items?: Array<JustworksMember> | null;
	/** Cursor for fetching the next page of results. Omitted when no additional pages are available. */
	next_cursor?: JustworksCursor | null;
};

export type JustworksListPayrollsResponse = {
	/** Payrolls returned in the current page. */
	items?: Array<JustworksPayroll> | null;
	/** Cursor for fetching the next page of results. Omitted when no additional pages are available. */
	next_cursor?: JustworksCursor | null;
};

export type JustworksListPaystubsByPayrollIDResponse = {
	/** Paystubs returned in the current page. */
	items?: Array<JustworksPaystubListItem> | null;
	/** Cursor for fetching the next page of results. Omitted when no additional pages are available. */
	next_cursor?: JustworksCursor | null;
};

export type JustworksListSubscriptionsResponse = {
	/** Subscriptions associated with the company. */
	items?: Array<JustworksSubscription> | null;
};

export type JustworksListTimeOffPoliciesResponse = {
	/** Policies returned in the current page. */
	items?: Array<JustworksTimeOffPolicyListItem> | null;
	/** Cursor for fetching the next page of results. Omitted when no additional pages are available. */
	next_cursor?: JustworksCursor | null;
};

export type JustworksListTimeOffRequestsResponse = {
	/** Time off requests returned in the current page. */
	items?: Array<JustworksTimeOffRequest> | null;
	/** Cursor for fetching the next page of results. Omitted when no additional pages are available. */
	next_cursor?: JustworksCursor | null;
};

export type JustworksManager = {
	/** Unique identifier of the manager. */
	id?: JustworksMemberID | null;
	/** Full preferred name of the manager. */
	full_preferred_name?: JustworksSingleLineText | null;
};

export type JustworksMember = {
	/** Unique identifier of the member. */
	id?: JustworksMemberID | null;
	/** Unique identifier of the company the member belongs to. */
	company_id?: JustworksCompanyID | null;
	/** Company-assigned work identifier of the member. */
	work_id?: string | null;
	/** Name of the member. */
	name?: JustworksName | null;
	/** Type of the member. Requires the **member.detail:read** scope. */
	type?: JustworksMemberType | null;
	/** Indicates whether the member is currently active. */
	active?: boolean | null;
	/** Job title of the member. */
	job_title?: string | null;
	/** Sex assigned at birth of the member. Requires the **member.sex:read** scope. */
	sex_assigned_at_birth?: JustworksSexAssignedAtBirth | null;
	/** Date of birth of the member. Requires the **member.dob:read** scope. */
	date_of_birth?: string | null;
	/** List of email addresses associated with the member. Requires the **member.detail:read** scope. */
	emails?: Array<JustworksEmail> | null;
	/** List of phone numbers associated with the member. Requires the **member.detail:read** scope. */
	phones?: Array<JustworksPhone> | null;
	/** List of addresses associated with the member. Requires the **member.detail:read** scope. */
	addresses?: Array<JustworksAddress> | null;
	/** Current pay frequency of the member. Requires the **member.pay:read** scope. */
	current_pay_frequency?: JustworksPayFrequency | null;
	/** Current pay details of the member. Requires the **member.pay:read** scope. */
	current_pay?: JustworksMemberPay | null;
	/** Historical pay records for the member, ordered by the oldest effective date first. Requires the **member.pay:read** scope. */
	pay_history?: Array<JustworksMemberPay> | null;
	/** Current employment details of the member. Requires the **member.employment:read** scope. */
	current_employment?: JustworksEmployment | null;
	/** Historical employment records for the member, ordered by the oldest effective date first. Requires the **member.employment:read** scope. */
	employment_history?: Array<JustworksEmployment> | null;
	/** Location type where the member works. */
	employment_location_type?: JustworksEmploymentLocationType | null;
	/** Department the member belongs to within the company. */
	department?: JustworksDepartment | null;
	/** Office the member belongs to within the company. */
	office?: JustworksOffice | null;
	/** Manager of the member. Requires the **member.detail:read** scope. */
	manager?: JustworksManager | null;
	/** Partner settings associated with the member. */
	partner_settings?: JustworksOAuthApplicationSettings | null;
	/** Date the member was added to the platform. */
	date_added_to_justworks?: string | null;
	/** Date the member started working at the company. */
	employment_start_date?: string | null;
	/** Date the member was terminated from the company. Requires the **member.employment:read** scope. */
	employment_termination_date?: string | null;
	/** Timestamp when the member record was created. */
	created_at?: string | null;
	/** Timestamp when the member record was last updated. */
	updated_at?: string | null;
	/** Pronouns of the member. Requires the **member.detail:read** scope. */
	pronouns?: JustworksSingleLineText | null;
};

/** Prefixed ULID identifier for a member. */
export type JustworksMemberID = string;

export type JustworksMemberPay = {
	/** Pay rate amount in cents. */
	pay_rate?: number | null;
	/** Country-specific data of the pay rate, keyed by ISO 3166-1 alpha-2 country code. */
	country_data?: JustworksCountryPayData | null;
	/** Date when the pay rate becomes effective. */
	effective_date?: string | null;
	/** Pay basis of the pay rate. */
	pay_basis?: JustworksPayBasis | null;
	/** Currency code of the pay rate. */
	pay_currency?: string | null;
};

export type JustworksMemberStatus = string;

export type JustworksMemberType = string;

/** Multi-line text. Rejects ASCII control characters except tab, line feed, and carriage return. */
export type JustworksMultiLineText = string;

export type JustworksName = {
	/** Full name combining preferred name, additional names, and family name. */
	full_preferred_name?: JustworksSingleLineText | null;
	/** Given name or first name. */
	given_name?: JustworksSingleLineText | null;
	/** Family name or last name. */
	family_name?: JustworksSingleLineText | null;
	/** Additional names or middle name. */
	additional_names?: JustworksSingleLineText | null;
	/** Preferred name or given name. */
	preferred_name?: JustworksSingleLineText | null;
};

export type JustworksOAuthApplicationSettings = Record<
	string,
	JustworksJsonValue
>;

export type JustworksOffice = {
	/** Unique identifier of the office. */
	id?: JustworksOfficeID | null;
	/** Name of the office. */
	name?: JustworksSingleLineText | null;
	/** Address of the office. Requires the **company.detail:read** scope. */
	address?: JustworksAddress | null;
};

/** Prefixed ULID identifier for an office. */
export type JustworksOfficeID = string;

export type JustworksPayBasis = string;

export type JustworksPayDataUS = {
	/** FLSA (Fair Labor Standards Act) exempt status of the member. */
	flsa_status?: JustworksFLSAExemptStatus | null;
};

export type JustworksPayFrequency = string;

export type JustworksPaymentMethod = string;

export type JustworksPayroll = {
	/** Unique identifier of the payroll. */
	id?: string | null;
	/** Date when the payroll was debited from the company's account. */
	debit_date?: string | null;
	/** Date when employees were paid. */
	pay_date?: string | null;
	/** Payment method used for the payroll. */
	payment_method?: JustworksPaymentMethod | null;
	/** Amount debited from the company's account, in cents. */
	company_debit?: number | null;
	/** Currency of the payroll. */
	currency?: string | null;
	/** Sum of employees' gross pay, in cents. */
	gross_pay?: number | null;
	/** Sum of employees' net pay, in cents. */
	net_pay?: number | null;
	/** Sum of taxes paid by employees, in cents. */
	employee_taxes?: number | null;
	/** Sum of taxes paid by the employer, in cents. */
	employer_taxes?: number | null;
};

export type JustworksPayrollFee = {
	/** Type of entity associated with the fee. */
	reference_type?: JustworksPayrollFeeReferenceType | null;
	/** Unique identifier of the entity associated with the fee. */
	reference_id?: string | null;
	/** Unique identifier of the member associated with the fee. */
	member_id?: JustworksMemberID | null;
	/** Name of the fee. */
	name?: JustworksSingleLineText | null;
	/** Amount of the fee, in cents. */
	amount?: number | null;
	/** Currency of the fee. */
	currency?: string | null;
	/** Type of the fee. */
	type?: JustworksPayrollFeeType | null;
};

export type JustworksPayrollFeeReferenceType = string;

export type JustworksPayrollFeeType = string;

export type JustworksPaystub = {
	/** Unique identifier of the paystub. */
	paystub_id?: string | null;
	/** Unique identifier of the member associated with the paystub. */
	member_id?: JustworksMemberID | null;
	/** Start date of the pay period. */
	pay_period_start?: string | null;
	/** End date of the pay period. */
	pay_period_end?: string | null;
	/** Date when the paystub was issued. */
	pay_date?: string | null;
	/** Currency of the paystub. */
	currency?: string | null;
	/** Gross pay amount, in cents. */
	gross_pay?: number | null;
	/** Net pay amount, in cents. */
	net_pay?: number | null;
	/** Pay group the employee belonged to at the time of the paystub. */
	pay_group?: string | null;
	/** List of earnings associated with the paystub. */
	earnings?: Array<JustworksPaystubEarningsItem> | null;
	/** List of deductions taken from the employee's pay. */
	employee_deductions?: Array<JustworksPaystubDeductionsItem> | null;
	/** List of employer contributions associated with the paystub. */
	employer_contributions?: Array<JustworksPaystubContributionsItem> | null;
	/** Total compensated minutes worked during the pay period. Omitted when service hours are unavailable. */
	minutes_worked?: number | null;
	/** Total compensated minutes not worked during the pay period, such as PTO and holidays. Omitted when service hours are unavailable. */
	minutes_not_worked?: number | null;
};

export type JustworksPaystubContributionCategory = string;

export type JustworksPaystubContributionsItem = {
	/** Name of the employer contribution. */
	name?: JustworksSingleLineText | null;
	/** Amount of the employer contribution, in cents. */
	amount?: number | null;
	/** Currency of the employer contribution. */
	currency?: string | null;
	/** Type of the employer contribution. */
	type?: string | null;
	/** Category of the employer contribution. */
	category?: JustworksPaystubContributionCategory | null;
};

export type JustworksPaystubDeductionCategory = string;

export type JustworksPaystubDeductionsItem = {
	/** Name of the employee deduction. */
	name?: JustworksSingleLineText | null;
	/** Amount of the deduction, in cents. */
	amount?: number | null;
	/** Currency of the deduction. */
	currency?: string | null;
	/** Type of the deduction. */
	type?: string | null;
	/** Category of the deduction. */
	category?: JustworksPaystubDeductionCategory | null;
	/** Identifier of the deduction that produced this line, matching the `deduction_id` returned by `POST /v1/deductions`. Treat it as an opaque string; it is not always a UUID. Omitted when the line was not produced by a deduction, such as taxes or plan-driven benefits. */
	source_deduction_id?: string | null;
};

export type JustworksPaystubEarningsItem = {
	/** Name of the earnings item. */
	name?: JustworksSingleLineText | null;
	/** Amount of the earnings item, in cents. */
	amount?: number | null;
	/** Currency of the earnings item. */
	currency?: string | null;
	/** Type of the earnings item. */
	type?: string | null;
};

export type JustworksPaystubListItem = {
	/** Unique identifier of the paystub. */
	paystub_id?: string | null;
	/** Unique identifier of the member associated with the paystub. */
	member_id?: JustworksMemberID | null;
	/** Start date of the pay period. */
	pay_period_start?: string | null;
	/** End date of the pay period. */
	pay_period_end?: string | null;
	/** Date when the paystub was issued. */
	pay_date?: string | null;
	/** Currency of the paystub. */
	currency?: string | null;
	/** Gross pay amount, in cents. */
	gross_pay?: number | null;
	/** Net pay amount, in cents. */
	net_pay?: number | null;
	/** Pay group the employee belonged to at the time of the paystub. */
	pay_group?: string | null;
};

export type JustworksPhone = {
	/** Type of the phone number */
	type?: JustworksPhoneType | null;
	/** Phone number in E.164 format. */
	phone?: string | null;
};

export type JustworksPhoneType = string;

export type JustworksPrice = {
	/** The entity type this price applies to (e.g. EMPLOYEE_FULL_TIME, CONTRACTOR). */
	type?: string | null;
	/** Pricing style: FLAT or STEP_TIER. */
	style?: string | null;
	/** Unit price amount for this entity type. */
	amount?: string | null;
};

export type JustworksReportStatus = string;

export type JustworksSexAssignedAtBirth = string;

export type JustworksSimulateWebhookByIDResponse = {
	/** HTTP status code returned by the webhook endpoint. */
	status_code?: number | null;
	/** Destination URL used for the simulated webhook delivery. */
	url?: string | null;
	/** JSON request body sent to the webhook endpoint. */
	request_body?: JustworksMultiLineText | null;
	/** Timestamp when the simulated request was sent. */
	sent_at?: string | null;
	/** Time taken to complete the simulated request, in milliseconds. */
	duration_ms?: number | null;
	/** HTTP headers sent with the simulated request. */
	request_headers?: Record<string, Array<string>> | null;
	/** Error message returned when the simulated request could not be completed. */
	error_message?: JustworksMultiLineText | null;
	/** Response body returned by the webhook endpoint. */
	response_body?: JustworksMultiLineText | null;
};

/** Single-line text. Rejects ASCII control characters. */
export type JustworksSingleLineText = string;

export type JustworksSubscription = {
	/** Unique identifier for the subscription. */
	id?: string | null;
	/** Canonical ID of the company this subscription belongs to. */
	company_id?: JustworksCompanyID | null;
	/** Name of the subscribed product (e.g. PEO, Payroll PEPM, Payroll Base). */
	product_name?: JustworksSingleLineText | null;
	/** ISO 8601 date-time when billing for this subscription began. */
	start_date?: string | null;
	/** ISO 8601 date-time when the subscription ends. */
	end_date?: string | null;
	/** Lifecycle status of the subscription: ACTIVE, EXPIRED, or PENDING. */
	status?: string | null;
	/** Pricing adjustments that reduce the subscription cost. */
	discounts?: Array<JustworksDiscount> | null;
	/** Pricing per entity type for this subscription. */
	prices?: Array<JustworksPrice> | null;
	/** Child subscriptions bundled under this subscription. */
	add_ons?: Array<JustworksSubscription> | null;
};

export type JustworksTimeOffBalanceReport = {
	/** Amount of time off available. */
	available?: number | null;
	/** Unique identifier of the member associated with the balance. */
	member_id?: JustworksMemberID | null;
	/** Unique identifier of the time off policy associated with the balance. */
	policy_id?: JustworksTimeOffPolicyID | null;
	/** Unit of time represented by `used` and `available`. */
	unit_type?: JustworksTimeOffUnitType | null;
	/** Amount of time off used. */
	used?: number | null;
};

/** UUID with an optional -topl suffix. */
export type JustworksTimeOffPolicyID = string;

export type JustworksTimeOffPolicyListItem = {
	/** Unique identifier of the policy. */
	id?: JustworksTimeOffPolicyID | null;
	/** Name of the policy. Limited to 254 UTF-8 bytes. */
	name?: JustworksSingleLineText | null;
	/** Type of the policy. The international type is available only to PEO companies for limited-access (Non-US) employees and requires balance_type to be flexible. Balances are not tracked or calculated for international policies. */
	type?: JustworksTimeOffPolicyType | null;
	/** Status of the policy. */
	status?: JustworksTimeOffPolicyStatus | null;
	/** Date when the policy becomes effective. */
	effective_date?: string | null;
	/** Inclusive last active date of the policy. Omitted when no end date is set. */
	deactivation_date?: string | null;
};

/** `active`: policy has not ended, including policies with a future effective date. `inactive`: policy has ended. */
export type JustworksTimeOffPolicyStatus = string;

/** `vacation`: time off for vacations and personal use. `sick_leave`: time off for illness or health-related needs. `other`: time off for other purposes. `international`: time off for international employees. */
export type JustworksTimeOffPolicyType = string;

export type JustworksTimeOffRequest = {
	/** Unique identifier of the time off request. */
	id?: string | null;
	/** Unique identifier of the time off policy associated with the request. */
	policy_id?: JustworksTimeOffPolicyID | null;
	/** Unique identifier of the member the time off is for. */
	member_id?: JustworksMemberID | null;
	/** Amount of time off requested. */
	amount?: number | null;
	/** Unit of time represented by `amount`. */
	unit_type?: JustworksTimeOffUnitType | null;
	/** Notes submitted by the employee for the request. */
	notes?: JustworksMultiLineText | null;
	/** Date when the time off request starts. */
	start_date?: string | null;
	/** Date when the time off request ends. */
	end_date?: string | null;
	/** Status of the time off request. */
	status?: JustworksTimeOffRequestStatus | null;
	/** Employee-facing explanation of the review decision. */
	review_note?: string | null;
	/** Internal review note. Visible to company tokens, admins with manage_all_paid_time_off, and managers with manage_paid_time_off. Omitted for callers without those permissions. */
	private_review_note?: string | null;
	/** Timestamp when the time off request was created. */
	created_at?: string | null;
	/** Timestamp when the time off request was last updated. */
	updated_at?: string | null;
};

export type JustworksTimeOffRequestStatus = string;

export type JustworksTimeOffUnitType = string;

export type JustworksUpdateDeductionsResponse = {
	/** Results for each deduction update request. */
	items?: Array<JustworksUpdateDeductionsResponseItem> | null;
};

export type JustworksUpdateDeductionsResponseItem = {
	/** Client-generated idempotency key echoed back from the request. */
	operation_id?: string | null;
	/** Unique identifier of the updated deduction. */
	deduction_id?: string | null;
	/** Unique identifier of the member associated with the deduction. */
	member_id?: JustworksMemberID | null;
	/** Whether the deduction was updated successfully. */
	success?: boolean | null;
	/** Error message when success is false. */
	error_message?: JustworksMultiLineText | null;
};

export type JustworksWebhook = {
	/** Unique identifier of the webhook registration. */
	id?: JustworksWebhookID | null;
	/** Unique identifier of the OAuth application associated with the webhook. */
	application_id?: string | null;
	/** URL where webhook events are delivered. */
	url?: string | null;
	/** Current status of the webhook. */
	status?: JustworksWebhookStatus | null;
	/** Timestamp when the webhook was created. */
	created_at?: string | null;
	/** Timestamp when the webhook was last updated. */
	updated_at?: string | null;
	/** Timestamp when the webhook was deleted, when applicable. */
	deleted_at?: string | null;
};

/** Prefixed ULID identifier for a webhook registration. */
export type JustworksWebhookID = string;

export type JustworksWebhookStatus = string;

export type JustworksOperationInputs = {
	'company.get': Record<string, never>;
	'company.getBusinessInfo': Record<string, never>;
	'customFields.list': Record<string, never>;
	'customFields.listValues': {
		/** Member ID */
		member_id: JustworksMemberIDInput;
	};
	'deductionTypes.list': Record<string, never>;
	'deductions.cancel': {
		/** Unique identifiers of the deductions to cancel. */
		deduction_ids: Array<string>;
	};
	'deductions.create': {
		/** Deductions to create. */
		items?: Array<JustworksCreateDeductionsRequestItemInput>;
	};
	'deductions.list': {
		/** Deduction Type */
		deduction_type?: string;
		/** Frequency */
		frequency?: string;
		/** Description */
		description?: string;
		/** Member ID */
		member_id?: JustworksMemberIDInput;
		/** Cursor */
		cursor?: JustworksCursorInput;
		/** Limit */
		limit?: number;
	};
	'deductions.update': {
		/** Deductions to update. */
		items?: Array<JustworksUpdateDeductionsRequestItemInput>;
	};
	'members.create': {
		body: JustworksCreateMemberRequestInput;
	};
	'members.get': {
		/** Member ID */
		member_id: JustworksMemberIDInput;
	};
	'members.list': {
		/** Cursor */
		cursor?: JustworksMemberIDInput;
		/** Limit */
		limit?: number;
		/** Status */
		status?: JustworksMemberStatusInput;
		/** Date format: YYYY-MM-DD */
		updated_at?: string;
		/** Date format: YYYY-MM-DD */
		updated_at_gt?: string;
		/** Date format: YYYY-MM-DD */
		updated_at_gte?: string;
		/** Date format: YYYY-MM-DD */
		updated_at_lt?: string;
		/** Date format: YYYY-MM-DD */
		updated_at_lte?: string;
		/** Date format: YYYY-MM-DD */
		updated_at_ne?: string;
	};
	'members.update': {
		/** Member ID */
		member_id: JustworksMemberIDInput;
		/** Job title for the member. */
		job_title?: JustworksSingleLineTextInput;
		/** Canonical department ID. */
		department_id?: JustworksDepartmentIDInput;
		/** Canonical member ID of the member's manager. */
		manager_id?: JustworksMemberIDInput;
		/** Preferred first name of the member, used in place of the given name. */
		preferred_name?: JustworksSingleLineTextInput;
		/** Pronouns of the member, as free text. */
		pronouns?: JustworksSingleLineTextInput;
		/** Date of birth of the member. Must not be in the future. */
		date_of_birth?: string;
	};
	'payrolls.list': {
		/** Processing start date */
		start_date: string;
		/** Processing end date */
		end_date: string;
		/** Limit */
		limit?: number;
		/** Cursor */
		cursor?: JustworksCursorInput;
	};
	'payrolls.listFees': {
		/** Payroll ID */
		payroll_id: string;
		/** Limit */
		limit?: number;
		/** Cursor */
		cursor?: JustworksCursorInput;
	};
	'paystubs.get': {
		/** Paystub ID */
		paystub_id: string;
	};
	'paystubs.list': {
		/** Payroll ID */
		payroll_id: string;
		/** Limit */
		limit?: number;
		/** Cursor */
		cursor?: JustworksCursorInput;
	};
	'subscriptions.list': {
		/** Whether to include expired subscriptions in the response. */
		include_expired?: boolean;
	};
	'timeOffBalances.createReport': {
		/** Date to calculate balances as of. */
		as_of_date?: string;
		/** Filter the report to a specific member. */
		member_id?: JustworksMemberIDInput;
		/** Filter the report to a specific policy. */
		policy_id?: JustworksTimeOffPolicyIDInput;
	};
	'timeOffBalances.getReport': {
		/** Report ID */
		report_id: string;
		/** Maximum number of balances to return per page. */
		limit?: number;
		/** Cursor from next_cursor for this report. Omit for the first page. */
		cursor?: JustworksCursorInput;
	};
	'timeOffPolicies.list': {
		/** Status */
		status?: JustworksTimeOffPolicyStatusInput;
		/** Limit */
		limit?: number;
		/** Cursor */
		cursor?: JustworksCursorInput;
	};
	'timeOffRequests.approve': {
		/** Time Off Request ID */
		request_id: string;
		/** Optional employee-facing note explaining why the request is approved. */
		review_note?: JustworksMultiLineTextInput;
		/** Optional internal review note. */
		private_review_note?: JustworksMultiLineTextInput;
	};
	'timeOffRequests.cancel': {
		/** Unique identifier of the time off request. */
		request_id: JustworksTimeOffRequestIDInput;
	};
	'timeOffRequests.decline': {
		/** Time Off Request ID */
		request_id: string;
		/** Optional employee-facing note explaining why the request is declined. */
		review_note?: JustworksMultiLineTextInput;
		/** Optional internal review note. */
		private_review_note?: JustworksMultiLineTextInput;
	};
	'timeOffRequests.get': {
		/** Unique identifier of the time off request. */
		request_id: JustworksTimeOffRequestIDInput;
	};
	'timeOffRequests.list': {
		/** Start Date */
		start_date: string;
		/** End date. Must be on or after `start_date`. */
		end_date: string;
		/** Member ID */
		member_id?: JustworksMemberIDInput;
		/** Policy ID */
		policy_id?: JustworksTimeOffPolicyIDInput;
		/** Status */
		status?: JustworksTimeOffRequestStatusInput;
		/** Limit */
		limit?: number;
		/** Cursor */
		cursor?: JustworksCursorInput;
	};
	'timeOffRequests.update': {
		/** Unique identifier of the time off request. */
		request_id: JustworksTimeOffRequestIDInput;
		/** Unique identifier of the policy to move the request to. When `days` is omitted, the request keeps its existing days. */
		policy_id?: JustworksTimeOffPolicyIDInput;
		/** Complete time off for each day of the request, replacing the existing days. When `policy_id` is omitted, the request stays on its current policy. Dates must be unique and at least one entry must have minutes greater than zero. The request starts on the earliest date and ends on the latest date… */
		days?: Array<JustworksTimeOffRequestDayInputInput>;
		/** Notes submitted by the employee for the request. Only the member the request belongs to can update them, and only on their own request. When omitted, the notes are unchanged. Clearing notes is not supported, so an empty string is rejected. Limited to 65,535 bytes of UTF-8, so multi-byte… */
		notes?: JustworksMultiLineTextInput;
	};
	'webhooks.list': {
		/** Filter webhooks by status. */
		status?: JustworksWebhookStatusInput;
	};
	'webhooks.resume': {
		/** Webhook ID */
		webhook_id: JustworksWebhookIDInput;
	};
	'webhooks.simulate': {
		/** Webhook ID */
		webhook_id: JustworksWebhookIDInput;
		/** Destination URL for this simulation. If omitted, the registered webhook URL is used. */
		url_override?: string;
		/** Webhook payload to send for this simulation. If omitted, a sample payload is generated. */
		payload_override?: JustworksWebhookPayloadInput;
	};
};

export type JustworksOperationOutputs = {
	'company.get':
		| JustworksCompany
		| { ok: true; status: number; body?: unknown };
	'company.getBusinessInfo':
		| JustworksCompanyBusinessInfo
		| { ok: true; status: number; body?: unknown };
	'customFields.list':
		| JustworksListCompanyCustomFieldsResponse
		| { ok: true; status: number; body?: unknown };
	'customFields.listValues':
		| JustworksListCustomFieldValuesByMemberIDResponse
		| { ok: true; status: number; body?: unknown };
	'deductionTypes.list':
		| JustworksListDeductionTypesResponse
		| { ok: true; status: number; body?: unknown };
	'deductions.cancel':
		| JustworksCancelDeductionsResponse
		| { ok: true; status: number; body?: unknown };
	'deductions.create':
		| JustworksCreateDeductionsResponse
		| { ok: true; status: number; body?: unknown };
	'deductions.list':
		| JustworksListDeductionsResponse
		| { ok: true; status: number; body?: unknown };
	'deductions.update':
		| JustworksUpdateDeductionsResponse
		| { ok: true; status: number; body?: unknown };
	'members.create':
		| JustworksMember
		| { ok: true; status: number; body?: unknown };
	'members.get': JustworksMember | { ok: true; status: number; body?: unknown };
	'members.list':
		| JustworksListMembersResponse
		| { ok: true; status: number; body?: unknown };
	'members.update':
		| JustworksMember
		| { ok: true; status: number; body?: unknown };
	'payrolls.list':
		| JustworksListPayrollsResponse
		| { ok: true; status: number; body?: unknown };
	'payrolls.listFees':
		| JustworksListFeesByPayrollIDResponse
		| { ok: true; status: number; body?: unknown };
	'paystubs.get':
		| JustworksPaystub
		| { ok: true; status: number; body?: unknown };
	'paystubs.list':
		| JustworksListPaystubsByPayrollIDResponse
		| { ok: true; status: number; body?: unknown };
	'subscriptions.list':
		| JustworksListSubscriptionsResponse
		| { ok: true; status: number; body?: unknown };
	'timeOffBalances.createReport':
		| JustworksCreateTimeOffBalancesReportResponse
		| { ok: true; status: number; body?: unknown };
	'timeOffBalances.getReport':
		| JustworksGetTimeOffBalancesReportResponse
		| { ok: true; status: number; body?: unknown };
	'timeOffPolicies.list':
		| JustworksListTimeOffPoliciesResponse
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.approve':
		| JustworksTimeOffRequest
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.cancel':
		| JustworksTimeOffRequest
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.decline':
		| JustworksTimeOffRequest
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.get':
		| JustworksTimeOffRequest
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.list':
		| JustworksListTimeOffRequestsResponse
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.update':
		| JustworksTimeOffRequest
		| { ok: true; status: number; body?: unknown };
	'webhooks.list':
		| Array<JustworksWebhook>
		| { ok: true; status: number; body?: unknown };
	'webhooks.resume':
		| JustworksWebhook
		| { ok: true; status: number; body?: unknown };
	'webhooks.simulate':
		| JustworksSimulateWebhookByIDResponse
		| { ok: true; status: number; body?: unknown };
};
