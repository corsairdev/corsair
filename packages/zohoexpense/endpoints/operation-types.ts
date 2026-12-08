// Generated from the ZohoExpense API reference (https://www.zoho.com/expense/api/v1/openapi-all.zip,
// fetched 2026-12-08); zohoexpense-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type ZohoExpenseJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoExpenseJsonValue[]
	| { [key: string]: ZohoExpenseJsonValue | undefined };

export const ZOHOEXPENSE_OPERATION_IDS = [
	'advances.addAttachment',
	'advances.addComment',
	'advances.approve',
	'advances.attachments.delete',
	'advances.comments.delete',
	'advances.create',
	'advances.delete',
	'advances.get',
	'advances.getAttachment',
	'advances.list',
	'advances.recall',
	'advances.reject',
	'advances.submit',
	'advances.update',
	'advances.void',
	'categories.create',
	'categories.delete',
	'categories.disable',
	'categories.enable',
	'categories.get',
	'categories.list',
	'categories.update',
	'currencies.create',
	'currencies.delete',
	'currencies.get',
	'currencies.list',
	'currencies.update',
	'customers.create',
	'customers.delete',
	'customers.get',
	'customers.list',
	'customers.update',
	'expenses.addComment',
	'expenses.addDocuments',
	'expenses.addMany',
	'expenses.associateTags',
	'expenses.comments.delete',
	'expenses.create',
	'expenses.delete',
	'expenses.deleteMany',
	'expenses.documents.delete',
	'expenses.fieldUpdateMany',
	'expenses.get',
	'expenses.getDocument',
	'expenses.list',
	'expenses.listComments',
	'expenses.listDuplicates',
	'expenses.markPrimaryDocument',
	'expenses.merge',
	'expenses.skipDuplicate',
	'expenses.split',
	'expenses.update',
	'organizations.create',
	'organizations.get',
	'organizations.list',
	'organizations.update',
	'projects.activate',
	'projects.create',
	'projects.deactivate',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.update',
	'receipts.upload',
	'reportingTags.activate',
	'reportingTags.activateOption',
	'reportingTags.create',
	'reportingTags.deactivate',
	'reportingTags.deactivateOption',
	'reportingTags.delete',
	'reportingTags.list',
	'reportingTags.markDefaultOption',
	'reportingTags.options.get',
	'reportingTags.options.list',
	'reportingTags.reorder',
	'reportingTags.update',
	'reportingTags.updateCriteria',
	'reportingTags.updateOptions',
	'reports.addComment',
	'reports.addExpense',
	'reports.addExpenses',
	'reports.approvalHistory',
	'reports.approve',
	'reports.approveMany',
	'reports.archive',
	'reports.archiveMany',
	'reports.associateTags',
	'reports.attachments.delete',
	'reports.cancelReimbursement',
	'reports.changeStatus',
	'reports.changeStatusMany',
	'reports.comments.delete',
	'reports.create',
	'reports.delete',
	'reports.deleteMany',
	'reports.export',
	'reports.fieldUpdateMany',
	'reports.forwardApproval',
	'reports.forwardApprovalMany',
	'reports.get',
	'reports.getAttachment',
	'reports.getBudgetSummary',
	'reports.getReceipt',
	'reports.getReimbursement',
	'reports.list',
	'reports.reimburse',
	'reports.reimburseMany',
	'reports.reject',
	'reports.rejectExpense',
	'reports.rejectExpensesMany',
	'reports.rejectMany',
	'reports.removeAdvancePayment',
	'reports.removeExpenses',
	'reports.resetSubstatusMany',
	'reports.reuploadAttachment',
	'reports.share',
	'reports.submit',
	'reports.submitMany',
	'reports.takeback',
	'reports.unarchive',
	'reports.unarchiveMany',
	'reports.update',
	'reports.uploadAttachment',
	'reports.validate',
	'taxes.create',
	'taxes.delete',
	'taxes.get',
	'taxes.getGroup',
	'taxes.list',
	'taxes.update',
	'trips.approve',
	'trips.cancel',
	'trips.close',
	'trips.create',
	'trips.delete',
	'trips.get',
	'trips.list',
	'trips.reject',
	'trips.update',
	'users.activate',
	'users.assignRole',
	'users.create',
	'users.deactivate',
	'users.delete',
	'users.get',
	'users.list',
	'users.update',
] as const;

export type ZohoExpenseOperationId = (typeof ZOHOEXPENSE_OPERATION_IDS)[number];

/** Currency code. */
export type ZohoExpenseCurrenciesCurrencyCodeInput = string;

/** Currency format. */
export type ZohoExpenseCurrenciesCurrencyFormatInput = string;

/** Name of the currency. */
export type ZohoExpenseCurrenciesCurrencyNameInput = string;

/** Symbol for the currency. */
export type ZohoExpenseCurrenciesCurrencySymbolInput = string;

/** Precise amount upto n decimal points. */
export type ZohoExpenseCurrenciesPricePrecisionInput = number;

/** Address */
export type ZohoExpenseCustomersAddressInput = string;

/** Unique ID for address. */
export type ZohoExpenseCustomersAddressIdInput = string;

/** attention */
export type ZohoExpenseCustomersAttentionInput = string;

/** Contact's billing address object. */
export type ZohoExpenseCustomersBillingAddressInput = {
	address_id?: ZohoExpenseCustomersAddressIdInput;
	address?: ZohoExpenseCustomersAddressInput;
	city?: ZohoExpenseCustomersCityInput;
	state?: ZohoExpenseCustomersStateInput;
	zip?: ZohoExpenseCustomersZipInput;
	country?: ZohoExpenseCustomersCountryInput;
	fax?: ZohoExpenseCustomersFaxInput;
	attention?: ZohoExpenseCustomersAttentionInput;
};

/** Whether the contact person is allowed to invite others. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseCustomersCanInviteInput = boolean;

/** City */
export type ZohoExpenseCustomersCityInput = string;

/** Registered name of the company the contact represents. */
export type ZohoExpenseCustomersCompanyNameInput = string;

/** Name of the contact. */
export type ZohoExpenseCustomersContactNameInput = string;

/** Unique ID for contact person. This is used as an identifier. */
export type ZohoExpenseCustomersContactPersonIdInput = string;

/** List of contact persons for the contact. It contains <code>contact_person_id</code>, <code>salutation</code>, <code>first_name</code>,<code>last_name</code>,<code>email</code>,<code>phone</code>,<code>mobile</code> and <code>is_primary_contact</code>. */
export type ZohoExpenseCustomersContactPersonsInput = Array<{
	contact_person_id?: ZohoExpenseCustomersContactPersonIdInput;
	salutation?: ZohoExpenseCustomersSalutationInput;
	first_name?: ZohoExpenseCustomersFirstNameInput;
	last_name?: ZohoExpenseCustomersLastNameInput;
	email?: ZohoExpenseCustomersEmailInput;
	phone?: ZohoExpenseCustomersPhoneInput;
	mobile?: ZohoExpenseCustomersMobileInput;
	department?: ZohoExpenseCustomersDepartmentInput;
	designation?: ZohoExpenseCustomersDesignationInput;
	skype?: ZohoExpenseCustomersSkypeInput;
	fax?: ZohoExpenseCustomersFaxInput;
	can_invite?: ZohoExpenseCustomersCanInviteInput;
	is_primary_contact?: ZohoExpenseCustomersIsPrimaryContactInput;
}>;

/** Country */
export type ZohoExpenseCustomersCountryInput = string;

/** Custom fields for a customer. */
export type ZohoExpenseCustomersCustomFieldsInput = Array<{
	customfield_id?: ZohoExpenseCustomersCustomfieldIdInput;
	value?: ZohoExpenseCustomersValueInput;
}>;

/** Unique identifier of the custom field */
export type ZohoExpenseCustomersCustomfieldIdInput = string;

/** Department of the contact person. */
export type ZohoExpenseCustomersDepartmentInput = string;

/** Designation of the contact person. */
export type ZohoExpenseCustomersDesignationInput = string;

/** Email address of the contact person. */
export type ZohoExpenseCustomersEmailInput = string;

/** Facebook ID of the contact person. */
export type ZohoExpenseCustomersFacebookInput = string;

/** Fax Number */
export type ZohoExpenseCustomersFaxInput = string;

/** First name of the contact person. */
export type ZohoExpenseCustomersFirstNameInput = string;

/** Whether this person is the primary contact person for this contact. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseCustomersIsPrimaryContactInput = boolean;

/** Last name of the contact person. */
export type ZohoExpenseCustomersLastNameInput = string;

/** Mobile number of the contact person. */
export type ZohoExpenseCustomersMobileInput = number;

/** A short note about the contact. */
export type ZohoExpenseCustomersNotesInput = string;

/** Landline phone number of the contact person. */
export type ZohoExpenseCustomersPhoneInput = number;

/** Salutation of the contact person. Possible values are <code>Mr</code> or <code>Mrs</code> or <code>Miss</code> or <code>Ms</code> or <code>Dr</code> */
export type ZohoExpenseCustomersSalutationInput = string;

/** Contact's shipping address object. */
export type ZohoExpenseCustomersShippingAddressInput = {
	address_id?: ZohoExpenseCustomersAddressIdInput;
	address?: ZohoExpenseCustomersAddressInput;
	city?: ZohoExpenseCustomersCityInput;
	state?: ZohoExpenseCustomersStateInput;
	zip?: ZohoExpenseCustomersZipInput;
	country?: ZohoExpenseCustomersCountryInput;
	fax?: ZohoExpenseCustomersFaxInput;
	attention?: ZohoExpenseCustomersAttentionInput;
};

/** Skype Name / Number of the contact person. */
export type ZohoExpenseCustomersSkypeInput = string;

/** State */
export type ZohoExpenseCustomersStateInput = string;

/** Twitter handle of the contact person. */
export type ZohoExpenseCustomersTwitterInput = string;

/** Value of the Custom Field */
export type ZohoExpenseCustomersValueInput = string;

/** Website of the contact. */
export type ZohoExpenseCustomersWebsiteInput = string;

/** Zip Code */
export type ZohoExpenseCustomersZipInput = string;

/** Unique identifier of the custom field. */
export type ZohoExpenseEmployeeAdvancesCustomfieldIdInput = string;

/** Value of the custom field. */
export type ZohoExpenseEmployeeAdvancesValueInput = string;

/** List of all Expense Categories. */
export type ZohoExpenseExpenseCategoriesStatusAllInput = string;

/** List of all Inactive Expense Categories. */
export type ZohoExpenseExpenseCategoriesStatusInactiveInput = string;

/** Name of the expense category. */
export type ZohoExpenseExpenseCategoriesCategoryNameInput = string;

/** Description of the expense category. */
export type ZohoExpenseExpenseCategoriesDescriptionInput = string;

/** Amount for the expense category. */
export type ZohoExpenseExpenseCategoriesFlatAmountInput = number;

/** Unique account code for the expense category. */
export type ZohoExpenseExpenseCategoriesGlCodeInput = string;

/** Expense amount limit. */
export type ZohoExpenseExpenseCategoriesMaximumAllowedAmountInput = number;

/** Account ID of parent category. */
export type ZohoExpenseExpenseCategoriesParentAccountIdInput = string;

/** Amount limit above which receipt is mandatory. */
export type ZohoExpenseExpenseCategoriesReceiptRequiredAmountInput = number;

/** Total Amount. */
export type ZohoExpenseExpenseReportsAmountInput = number;

/** Unique ID for the current approver. */
export type ZohoExpenseExpenseReportsApproverIdInput = string;

/** Comments on the report. */
export type ZohoExpenseExpenseReportsCommentsInput = string;

/** Unique ID for currency. */
export type ZohoExpenseExpenseReportsCurrencyIdInput = string;

/** Unique Id for the Customer. */
export type ZohoExpenseExpenseReportsCustomerIdInput = string;

/** Unique Id for the Custom Field. */
export type ZohoExpenseExpenseReportsCustomfieldIdInput = string;

/** Date of Expense. */
export type ZohoExpenseExpenseReportsDateInput = string;

/** Description of the report. */
export type ZohoExpenseExpenseReportsDescriptionInput = string;

/** End date of the report. */
export type ZohoExpenseExpenseReportsEndDateInput = string;

/** Unique Id of the Expense. */
export type ZohoExpenseExpenseReportsExpenseIdInput = string;

/** Notes on Reimbursement. */
export type ZohoExpenseExpenseReportsNotesInput = string;

/** Order of the expense in Report. */
export type ZohoExpenseExpenseReportsOrderInput = number;

/** Unique ID for project. */
export type ZohoExpenseExpenseReportsProjectIdInput = string;

/** Reference Number */
export type ZohoExpenseExpenseReportsReferenceNumberInput = string;

/** Name of the report. */
export type ZohoExpenseExpenseReportsReportNameInput = string;

/** Start date of the report. */
export type ZohoExpenseExpenseReportsStartDateInput = string;

/** Unique ID for Tag generated by the server. */
export type ZohoExpenseExpenseReportsTagIdInput = string;

/** Unique ID for Tag option generated by the server. */
export type ZohoExpenseExpenseReportsTagOptionIdInput = string;

/** Value of the Custom Field. */
export type ZohoExpenseExpenseReportsValueInput = string;

/** Amount. */
export type ZohoExpenseExpensesAmountInput = number;

/** Unique ID for the attendee. */
export type ZohoExpenseExpensesAttendeeIdInput = string;

/** Unique ID for expense category. */
export type ZohoExpenseExpensesCategoryIdInput = string;

/** Content of the comment. */
export type ZohoExpenseExpensesCommentsInput = string;

/** Unique ID for currency. */
export type ZohoExpenseExpensesCurrencyIdInput = string;

/** Unique ID for the customer. */
export type ZohoExpenseExpensesCustomerIdInput = string;

/** Unique Id for the Custom Field. */
export type ZohoExpenseExpensesCustomfieldIdInput = string;

/** Date of the expense. */
export type ZohoExpenseExpensesDateInput = string;

/** Description about the line item. */
export type ZohoExpenseExpensesDescriptionInput = string;

/** Distance travelled. */
export type ZohoExpenseExpensesDistanceInput = number;

/** Whether the expense is billable. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpensesIsBillableInput = boolean;

/** Whether the expense amount is inclusive of tax. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpensesIsInclusiveTaxInput = boolean;

/** Whether the expense personal. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpensesIsPersonalInput = boolean;

/** Whether the expense is reimbursable. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpensesIsReimbursableInput = boolean;

/** Order of the line item. */
export type ZohoExpenseExpensesItemOrderInput = number;

/** Unique ID for the line item. */
export type ZohoExpenseExpensesLineItemIdInput = string;

/** Unique ID for merchant. */
export type ZohoExpenseExpensesMerchantIdInput = string;

/** Unique ID for the paid through account. */
export type ZohoExpenseExpensesPaidThroughAccountIdInput = string;

/** Payment mode. */
export type ZohoExpenseExpensesPaymentModeInput = string;

/** Unique ID for the project. */
export type ZohoExpenseExpensesProjectIdInput = string;

/** Reference number of the expense. */
export type ZohoExpenseExpensesReferenceNumberInput = string;

/** Unique ID for report. */
export type ZohoExpenseExpensesReportIdInput = string;

/** Unique ID for Tag generated by the server. */
export type ZohoExpenseExpensesTagIdInput = string;

/** Name of the Tag. */
export type ZohoExpenseExpensesTagNameInput = string;

/** Unique ID for Tag option generated by the server. */
export type ZohoExpenseExpensesTagOptionIdInput = string;

/** Name of the Tag Option. */
export type ZohoExpenseExpensesTagOptionNameInput = string;

/** Tags associated with the Line Item. */
export type ZohoExpenseExpensesTagsInput = Array<{
	tag_id: ZohoExpenseExpensesTagIdInput;
	tag_name?: ZohoExpenseExpensesTagNameInput;
	tag_option_id: ZohoExpenseExpensesTagOptionIdInput;
	tag_option_name?: ZohoExpenseExpensesTagOptionNameInput;
}>;

/** Unique ID for tax. */
export type ZohoExpenseExpensesTaxIdInput = string;

/** Unique ID for user. */
export type ZohoExpenseExpensesUserIdInput = string;

/** Value of the Custom Field. */
export type ZohoExpenseExpensesValueInput = string;

/** Billing address of the organisation */
export type ZohoExpenseOrganizationsAddressInput = {
	street_address1?: ZohoExpenseOrganizationsStreetAddress1Input;
	street_address2?: ZohoExpenseOrganizationsStreetAddress2Input;
	city?: ZohoExpenseOrganizationsCityInput;
	state?: ZohoExpenseOrganizationsStateInput;
	country?: ZohoExpenseOrganizationsCountryInput;
	zip?: ZohoExpenseOrganizationsZipInput;
};

/** City of the organisation */
export type ZohoExpenseOrganizationsCityInput = string;

/** Label " Company ID " */
export type ZohoExpenseOrganizationsCompanyidLabelInput = string;

/** value in field "company ID" */
export type ZohoExpenseOrganizationsCompanyidValueInput = string;

/** Name of the contact person of the organisation */
export type ZohoExpenseOrganizationsContactNameInput = string;

/** Country of the Organisation */
export type ZohoExpenseOrganizationsCountryInput = string;

/** ID of the organisation curreency */
export type ZohoExpenseOrganizationsCurrencyIdInput = string;

/** Additional fields to describe an organisation */
export type ZohoExpenseOrganizationsCustomFieldsInput = Array<{
	index?: ZohoExpenseOrganizationsIndexInput;
	value?: ZohoExpenseOrganizationsValueInput;
	label?: ZohoExpenseOrganizationsLabelInput;
}>;

/** email ID of the contact person of the organisation */
export type ZohoExpenseOrganizationsEmailInput = string;

/** FAX number of the organisation */
export type ZohoExpenseOrganizationsFaxInput = string;

/** Index used to list */
export type ZohoExpenseOrganizationsIndexInput = number;

/** The size of the industry. The possibe values could be "small scale", "medium scale", "large scale" */
export type ZohoExpenseOrganizationsIndustrySizeInput = string;

/** Business type */
export type ZohoExpenseOrganizationsIndustryTypeInput = string;

/** Label of each column */
export type ZohoExpenseOrganizationsLabelInput = string;

/** Billing address of the organisation */
export type ZohoExpenseOrganizationsOrgAddressInput = string;

/** Contact number of the organisation */
export type ZohoExpenseOrganizationsPhoneInput = string;

/** Poratal name for the organisation. Length of the portal name should be greater than 4 and less than 31. Allowed chars [a-z][A-Z][0-9] */
export type ZohoExpenseOrganizationsPortalNameInput = string;

/** Shipping address of the organisation */
export type ZohoExpenseOrganizationsRemitToAddressInput = string;

/** State where the organisation is located */
export type ZohoExpenseOrganizationsStateInput = string;

/** Street name of the Billing address of the Organisation */
export type ZohoExpenseOrganizationsStreetAddress1Input = string;

/** Continyed billing address of the organisation */
export type ZohoExpenseOrganizationsStreetAddress2Input = string;

/** Label "tax ID" */
export type ZohoExpenseOrganizationsTaxidLabelInput = string;

/** Value in "tax ID" */
export type ZohoExpenseOrganizationsTaxidValueInput = string;

/** Value of the list */
export type ZohoExpenseOrganizationsValueInput = string;

/** Organisation's website */
export type ZohoExpenseOrganizationsWebsiteInput = string;

/** ZIP/Postal code of the organisation's location */
export type ZohoExpenseOrganizationsZipInput = string;

/** Type of billing for the project. Give <code>based_on_task_hours</code> as default. */
export type ZohoExpenseProjectsBillingTypeInput = string;

/** Custom fields for a project. */
export type ZohoExpenseProjectsCustomFieldsInput = Array<{
	customfield_id?: ZohoExpenseProjectsCustomfieldIdInput;
	value?: ZohoExpenseProjectsValueInput;
}>;

/** Unique ID of the customer. */
export type ZohoExpenseProjectsCustomerIdInput = string;

/** Unique identifier of the custom field */
export type ZohoExpenseProjectsCustomfieldIdInput = string;

/** Description about the project. */
export type ZohoExpenseProjectsDescriptionInput = string;

/** Email ID of the user. */
export type ZohoExpenseProjectsEmailInput = string;

/** Whether he/she is the current user. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseProjectsIsCurrentUserInput = boolean;

/** Name of the user. */
export type ZohoExpenseProjectsNameInput = string;

/** Unique ID of Project Head. */
export type ZohoExpenseProjectsProjectHeadIdInput = string;

/** Name of the project. */
export type ZohoExpenseProjectsProjectNameInput = string;

/** Unique ID for the role. */
export type ZohoExpenseProjectsRoleIdInput = string;

/** Whether the Project is shown to all users. */
export type ZohoExpenseProjectsShowToAllUsersInput = boolean;

/** Status of the project. It can either be <code>active</code> or <code>inactive</code>. */
export type ZohoExpenseProjectsStatusInput = string;

/** Unique ID of the user. */
export type ZohoExpenseProjectsUserIdInput = string;

/** Role of the user. */
export type ZohoExpenseProjectsUserRoleInput = string;

/** Associated user details list. */
export type ZohoExpenseProjectsUsersInput = Array<{
	user_id?: ZohoExpenseProjectsUserIdInput;
	is_current_user?: ZohoExpenseProjectsIsCurrentUserInput;
	name?: ZohoExpenseProjectsNameInput;
	email?: ZohoExpenseProjectsEmailInput;
	user_role?: ZohoExpenseProjectsUserRoleInput;
	role_id?: ZohoExpenseProjectsRoleIdInput;
	status?: ZohoExpenseProjectsStatusInput;
	/** Fixed rate for user. */
	rate?: number;
}>;

/** Value of the Custom Field */
export type ZohoExpenseProjectsValueInput = string;

/** Options for criteria */
export type ZohoExpenseReportingTagsCriteriaOptionsInput = Array<{
	option_id?: ZohoExpenseReportingTagsOptionIdInput;
	/** List containing filter tags and location */
	criteria_options?: Array<{
		tag_id?: ZohoExpenseReportingTagsFilterTagIdInput;
		type?: ZohoExpenseReportingTagsFilterTypeInput;
		/** Options selected for the criteria */
		options?: Array<ZohoExpenseReportingTagsOptionIdInput>;
	}>;
}>;

/** Filter tags and location */
export type ZohoExpenseReportingTagsCriteriaTagsInput = Array<{
	tag_id?: ZohoExpenseReportingTagsFilterTagIdInput;
	type?: ZohoExpenseReportingTagsFilterTypeInput;
}>;

/** Description */
export type ZohoExpenseReportingTagsDescriptionInput = string;

/** Entities that can only be enabled or disabled which can also be called as mono-preference entities. */
export type ZohoExpenseReportingTagsEntitiesInput = Array<{
	/** Entity Name<br>Possible Values: <br>Vendor - <code>vendors</code>, <br>Item - <code>items</code>, <br>Expense Report - <code>expense_report</code> */
	entity_name?: 'vendors' | 'items' | 'expense_report';
	/** Is Enabled */
	is_enabled?: boolean;
}>;

/** Filter tag ID. If the filter 'type' is location, <code>null</code> should be passed */
export type ZohoExpenseReportingTagsFilterTagIdInput = string;

/** Type of filter entity. <br>Allowed values: Tag <code>tag</code> and Location <code>location</code>. <br> */
export type ZohoExpenseReportingTagsFilterTypeInput = string;

/** Is Mandatory */
export type ZohoExpenseReportingTagsIsMandatoryInput = boolean;

export type ZohoExpenseReportingTagsMultiPreferenceEntitiesInput = {
	/** Preference type. Currently, only <code>'transaction' and 'line_item'</code> is supported for this node */
	preference?: string;
	/** Entities that can only be enabled or disabled */
	entities?: Array<{
		/** Entity Name. Possible Values: <br>Expenses and Purchase Requests - <code>purchases</code> */
		entity_name?: string;
		/** Is Enabled */
		is_enabled?: boolean;
	}>;
};

/** Option ID */
export type ZohoExpenseReportingTagsOptionIdInput = string;

/** Is the option active for the tag */
export type ZohoExpenseReportingTagsOptionIsActiveInput = boolean;

/** Is the option default for the tag */
export type ZohoExpenseReportingTagsOptionIsDefaultInput = boolean;

/** Option Name */
export type ZohoExpenseReportingTagsOptionNameInput = string;

/** Tag ID */
export type ZohoExpenseReportingTagsTagIdInput = string;

/** Tag Name */
export type ZohoExpenseReportingTagsTagNameInput = string;

/** Whether it is a value added tax. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseTaxesIsValueAddedInput = boolean;

/** Name of the Tax Agency. */
export type ZohoExpenseTaxesTaxAuthorityNameInput = string;

/** Name of the tax. */
export type ZohoExpenseTaxesTaxNameInput = string;

/** Tax percentage. */
export type ZohoExpenseTaxesTaxPercentageInput = number;

/** Type of tax. Possible values are <code>tax</code> or <code>compound_tax</code> or <code>tax_group</code>. */
export type ZohoExpenseTaxesTaxTypeInput = string;

/** List all approved trip requests */
export type ZohoExpenseTripsTypeTripStatusApprovedInput = string;

/** List all the cancelled trips. */
export type ZohoExpenseTripsTypeTripStatusCancelledInput = string;

/** List all closed trips */
export type ZohoExpenseTripsTypeTripStatusClosedInput = string;

/** List all rejected trip requests */
export type ZohoExpenseTripsTypeTripStatusRejectedInput = string;

/** List all submitted trip requests */
export type ZohoExpenseTripsTypeTripStatusSubmittedInput = string;

/** Budget amount for the trip. */
export type ZohoExpenseTripsBudgetInput = {
	/** Budget amount for the trip. */
	amount: number;
	/** Unique ID for currency. */
	currency_id: string;
	/** Exchange rate of the currency with respect to base currency. */
	exchange_rate?: number;
};

/** Purpose of the trip. */
export type ZohoExpenseTripsBusinessPurposeInput = string;

/** Comment associated with the trip. */
export type ZohoExpenseTripsCommentInput = {
	/** Any comments about the trip. */
	description?: string;
	/** Unique ID of the person who commented. */
	commented_by_id?: string;
	/** Name of the User Commented. */
	commented_by?: string;
};

/** List of comments associated with the trip. */
export type ZohoExpenseTripsCommentsInput = Array<ZohoExpenseTripsCommentInput>;

/** Unique ID of the customer associated with the trip. */
export type ZohoExpenseTripsCustomerIdInput = string;

/** Enter the two-letter alpha-2 country code for the trip's destination country (for example, US for the United States, AU for Australia).<strong> This field is required when <code>travel_type</code> is set to <code>international</code></strong>. */
export type ZohoExpenseTripsDestinationCountryCodeInput = string;

/** Whether the customer needs to be billed for the trip. */
export type ZohoExpenseTripsIsBillableInput = boolean;

/** Indicates whether visa assistance is required for an international trip. Set this to true if the traveller requires assistance obtaining a visa for the destination country, or false otherwise. <strong>This field can only be specified when <code>travel_type</code> is… */
export type ZohoExpenseTripsIsVisaRequiredInput = boolean;

/** A single trip itinerary. Each itinerary object must include only the sub-object that matches its <code>travel_mode</code>. For example, include the <code>flight</code> object when <code>travel_mode</code> is <code>flight</code>, the <code>hotel</code> object when <code>travel_mode</code> is… */
export type ZohoExpenseTripsItineraryInput = {
	/** Unique ID of the trip itinerary. When provided, the existing itinerary with this ID is updated. When omitted, a new itinerary is created. */
	itinerary_id?: string | number;
	/** The mode of travel and accommodation for this itinerary. Accepted values: <ul> <li><code>flight</code></li> <li><code>hotel</code></li> <li><code>car</code></li> <li><code>train</code></li> <li><code>bus</code></li> <li><code>ferry</code></li> </ul> Each itinerary object must include only the… */
	travel_mode: 'flight' | 'hotel' | 'car' | 'bus' | 'train' | 'ferry';
	/** Whether it is a personal itinerary booking. */
	is_personal_travel?: boolean;
	/** Any comments about the trip itinerary. */
	description?: string;
	flight?: ZohoExpenseTripsItineraryFlightInput;
	car?: ZohoExpenseTripsItineraryCarInput;
	bus?: ZohoExpenseTripsItineraryBusInput;
	train?: ZohoExpenseTripsItineraryTrainInput;
	hotel?: ZohoExpenseTripsItineraryHotelInput;
	ferry?: ZohoExpenseTripsItineraryFerryInput;
};

/** Bus itinerary details. <strong>Required when <code>travel_mode</code> is <code>bus</code></strong>. Must not be included for any other travel mode. */
export type ZohoExpenseTripsItineraryBusInput = {
	/** Departure point of the bus. */
	departure_city: string;
	/** Departure date of the bus. */
	departure_date: string;
	/** Arrival point of the bus. */
	arrival_city: string;
};

/** Car itinerary details. <strong>Required when <code>travel_mode</code> is <code>car</code></strong>. Must not be included for any other travel mode. */
export type ZohoExpenseTripsItineraryCarInput = {
	/** The location from where the traveler wants the rental car to pick them up. This is typically a city name, or specific address. */
	pick_up_location: string;
	/** The location at which the traveler wants the rental car to drop them off. This can be the same as or different from the <code>pick_up_location</code>. */
	pick_up_date: string;
	/** Drop-off location for car rental. */
	drop_off_location: string;
	/** Drop-off date for car rental. */
	drop_off_date: string;
	/** Car type preference for the traveller. Allowed values: <code>small</code>, <code>medium</code>, <code>large</code>, <code>estate</code>, <code>premium</code>, <code>people_carrier</code>, <code>suv</code>. */
	car_type?:
		| 'small'
		| 'medium'
		| 'large'
		| 'estate'
		| 'premium'
		| 'people_carrier'
		| 'suv';
	/** Specifies whether a driver is required for the car rental. Set this to <code>available_free</code> if a driver is needed, or <code>not_available</code> if a driver is not required. */
	driver_type?: 'not_available' | 'available_free';
};

/** Ferry itinerary details. <strong>Required when <code>travel_mode</code> is <code>ferry</code></strong>. Must not be included for any other travel mode. */
export type ZohoExpenseTripsItineraryFerryInput = {
	/** Departure point of the ferry. */
	departure_city: string;
	/** Departure date of the ferry. */
	departure_date: string;
	/** Arrival point of the ferry. */
	arrival_city: string;
};

/** Flight itinerary details. <strong>Required when <code>travel_mode</code> is <code>flight</code></strong> . Must not be included for any other travel mode. */
export type ZohoExpenseTripsItineraryFlightInput = {
	/** Unique three-letter geocode used to identify the departure airport location. */
	departure_airport_code: string;
	/** Date of departure of the flight. */
	departure_date: string;
	/** Unique three-letter geocode used to identify the arrival airport location. */
	arrival_airport_code: string;
	/** The meal preference for the traveller on the flight. Accepted values are: <br/><code>avml</code> (Asian Vegetarian Meal), <code>vgml</code> (Vegetarian Meal (non-dairy)), <code>vlml</code> (Vegetarian Meal (lacto-ovo)), <code>vjml</code> (Vegetarian Jain Meal), <code>bbml</code> (Baby Meal),… */
	meal_type?:
		| 'avml'
		| 'vgml'
		| 'vlml'
		| 'vjml'
		| 'bbml'
		| 'chml'
		| 'dbml'
		| 'blml'
		| 'fpml'
		| 'gfml'
		| 'hnml'
		| 'ksml'
		| 'moml'
		| 'lfml'
		| 'lsml'
		| 'nlml'
		| 'lcml';
	/** Seat preference for the traveller in flight. Allowed values: <code>window</code>, <code>aisle</code>, <code>middle</code>. */
	seat_type?: 'window' | 'aisle' | 'middle';
	/** Class preference for the traveller in flight. Allowed values: <code>none</code>, <code>first</code>, <code>economy</code>, <code>premium_economy</code>, <code>business</code>. */
	class?: 'none' | 'first' | 'economy' | 'premium_economy' | 'business';
	/** Time preference for the traveller in flight. Allowed values: <code>morning</code>, <code>afternoon</code>, <code>evening</code>, <code>night</code>. */
	time_preference?: 'morning' | 'afternoon' | 'evening' | 'night';
};

/** Hotel itinerary details. <strong>Required when <code>travel_mode</code> is <code>hotel</code></strong>. Must not be included for any other travel mode. */
export type ZohoExpenseTripsItineraryHotelInput = {
	/** Check-in date for the hotel. */
	check_in_date: string;
	/** Check-out date for the hotel. */
	check_out_date: string;
	/** Location of the hotel. */
	city: string;
};

/** Train itinerary details. <strong>Required when <code>travel_mode</code> is <code>train</code></strong>. Must not be included for any other travel mode. */
export type ZohoExpenseTripsItineraryTrainInput = {
	/** Departure point of the train. */
	departure_city: string;
	/** Departure date of the train. */
	departure_date: string;
	/** Arrival point of the train. */
	arrival_city: string;
};

/** Co-travellers on the trip. */
export type ZohoExpenseTripsOtherTravellerInput = {
	/** Unique ID of the co-traveller of the trip. */
	user_id: number;
};

/** Unique ID of the policy applied to the trip request. */
export type ZohoExpenseTripsPolicyIdInput = string;

/** Unique ID of the project associated with the trip. */
export type ZohoExpenseTripsProjectIdInput = string;

/** Whether the trip is an <code>international</code> or <code>domestic</code> trip. */
export type ZohoExpenseTripsTravelTypeInput = 'domestic' | 'international';

export type ZohoExpenseTripsTripCustomFieldInput = {
	/** Unique ID for the Custom Field. */
	customfield_id: number;
	/** Value entered in the Custom Field. */
	value: string;
};

/** Name for the trip request. */
export type ZohoExpenseTripsTripNameInput = string;

/** Limit of the amount being approved. */
export type ZohoExpenseUsersApprovalAmountLimitInput = number;

/** Email ID of the user getting approved by. */
export type ZohoExpenseUsersApprovesToEmailInput = string;

/** Unique ID for the Custom Field. */
export type ZohoExpenseUsersCustomfieldIdInput = string;

/** Date Of Birth of the User. */
export type ZohoExpenseUsersDateOfBirthInput = string;

/** Date of Joining of the User. */
export type ZohoExpenseUsersDateOfJoiningInput = string;

/** Email Id of the Approver for a user. */
export type ZohoExpenseUsersDefaultApproverEmailInput = string;

/** Unique ID for the department. */
export type ZohoExpenseUsersDepartmentIdInput = string;

/** Name of the department. */
export type ZohoExpenseUsersDepartmentNameInput = string;

/** Name of the designation. */
export type ZohoExpenseUsersDesignationNameInput = string;

/** Active Email ID of the user. */
export type ZohoExpenseUsersEmailInput = string;

/** Number of the employee. */
export type ZohoExpenseUsersEmployeeNumberInput = string;

/** Gender of the User. */
export type ZohoExpenseUsersGenderInput = string;

/** Mobile Number of the User. */
export type ZohoExpenseUsersMobileInput = number;

/** Name of the user. */
export type ZohoExpenseUsersNameInput = string;

/** Name of the Policy. */
export type ZohoExpenseUsersPolicyNameInput = string;

/** Limit of the amount being submitted. */
export type ZohoExpenseUsersSubmissionAmountLimitInput = number;

/** Role of the user. */
export type ZohoExpenseUsersUserRoleInput = string;

/** Value entered in the Custom Field. */
export type ZohoExpenseUsersValueInput = string;

export type ZohoExpenseCurrenciesCreateACurrencyResponse = {
	code?: number | null;
	message?: string | null;
	currency?: ZohoExpenseCurrenciesCurrencyResponse | null;
};

export type ZohoExpenseCurrenciesCurrencyResponse = {
	currency_id?: ZohoExpenseCurrenciesCurrencyId | null;
	currency_code?: ZohoExpenseCurrenciesCurrencyCode | null;
	currency_name?: ZohoExpenseCurrenciesCurrencyName | null;
	currency_symbol?: ZohoExpenseCurrenciesCurrencySymbol | null;
	price_precision?: ZohoExpenseCurrenciesPricePrecision | null;
	currency_format?: ZohoExpenseCurrenciesCurrencyFormat | null;
	is_base_currency?: ZohoExpenseCurrenciesIsBaseCurrency | null;
};

/** Currency code. */
export type ZohoExpenseCurrenciesCurrencyCode = string;

/** Currency format. */
export type ZohoExpenseCurrenciesCurrencyFormat = string;

/** Unique ID for currency generated by the server. This is used as an identifier. */
export type ZohoExpenseCurrenciesCurrencyId = string;

/** Name of the currency. */
export type ZohoExpenseCurrenciesCurrencyName = string;

/** Symbol for the currency. */
export type ZohoExpenseCurrenciesCurrencySymbol = string;

export type ZohoExpenseCurrenciesDeleteACurrencyResponse = {
	code?: number | null;
	message?: string | null;
};

/** Effective date for the currency. */
export type ZohoExpenseCurrenciesEffectiveDate = string;

/** Exchange rate for the Currency. */
export type ZohoExpenseCurrenciesExchangeRate = number;

/** Whether it is the base currency. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseCurrenciesIsBaseCurrency = boolean;

/** Precise amount upto n decimal points. */
export type ZohoExpenseCurrenciesPricePrecision = number;

export type ZohoExpenseCurrenciesRetrieveDetailsOfACurrencyResponse = {
	code?: number | null;
	message?: string | null;
	currency?: {
		currency_id?: ZohoExpenseCurrenciesCurrencyId | null;
		currency_code?: ZohoExpenseCurrenciesCurrencyCode | null;
		currency_name?: ZohoExpenseCurrenciesCurrencyName | null;
		currency_symbol?: ZohoExpenseCurrenciesCurrencySymbol | null;
		price_precision?: ZohoExpenseCurrenciesPricePrecision | null;
		currency_format?: ZohoExpenseCurrenciesCurrencyFormat | null;
		is_base_currency?: ZohoExpenseCurrenciesIsBaseCurrency | null;
	} | null;
};

export type ZohoExpenseCurrenciesRetrieveListOfCurrenciesResponse = {
	code?: number | null;
	message?: string | null;
	currencies?: Array<{
		currency_id?: ZohoExpenseCurrenciesCurrencyId | null;
		currency_code?: ZohoExpenseCurrenciesCurrencyCode | null;
		currency_name?: ZohoExpenseCurrenciesCurrencyName | null;
		currency_symbol?: ZohoExpenseCurrenciesCurrencySymbol | null;
		price_precision?: ZohoExpenseCurrenciesPricePrecision | null;
		currency_format?: ZohoExpenseCurrenciesCurrencyFormat | null;
		is_base_currency?: ZohoExpenseCurrenciesIsBaseCurrency | null;
		exchange_rate?: ZohoExpenseCurrenciesExchangeRate | null;
		effective_date?: ZohoExpenseCurrenciesEffectiveDate | null;
	}> | null;
};

export type ZohoExpenseCurrenciesUpdateDetailsOfACurrencyResponse = {
	code?: number | null;
	message?: string | null;
	currency?: {
		currency_id?: ZohoExpenseCurrenciesCurrencyId | null;
		currency_code?: ZohoExpenseCurrenciesCurrencyCode | null;
		currency_name?: ZohoExpenseCurrenciesCurrencyName | null;
		currency_symbol?: ZohoExpenseCurrenciesCurrencySymbol | null;
		price_precision?: ZohoExpenseCurrenciesPricePrecision | null;
		currency_format?: ZohoExpenseCurrenciesCurrencyFormat | null;
	} | null;
};

/** Address */
export type ZohoExpenseCustomersAddress = string;

/** Unique ID for address. */
export type ZohoExpenseCustomersAddressId = string;

/** attention */
export type ZohoExpenseCustomersAttention = string;

/** Contact's billing address object. */
export type ZohoExpenseCustomersBillingAddress = {
	address_id?: ZohoExpenseCustomersAddressId | null;
	address?: ZohoExpenseCustomersAddress | null;
	city?: ZohoExpenseCustomersCity | null;
	state?: ZohoExpenseCustomersState | null;
	zip?: ZohoExpenseCustomersZip | null;
	country?: ZohoExpenseCustomersCountry | null;
	fax?: ZohoExpenseCustomersFax | null;
	attention?: ZohoExpenseCustomersAttention | null;
};

/** Whether the contact person is allowed to invite others. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseCustomersCanInvite = boolean;

/** City */
export type ZohoExpenseCustomersCity = string;

/** Registered name of the company the contact represents. */
export type ZohoExpenseCustomersCompanyName = string;

export type ZohoExpenseCustomersContactResponse = {
	contact_id?: ZohoExpenseCustomersContactId | null;
	contact_name?: ZohoExpenseCustomersContactName | null;
	company_name?: ZohoExpenseCustomersCompanyName | null;
	website?: ZohoExpenseCustomersWebsite | null;
	contact_salutation?: ZohoExpenseCustomersContactSalutation | null;
	has_transaction?: ZohoExpenseCustomersHasTransaction | null;
	contact_type?: ZohoExpenseCustomersContactType | null;
	source?: ZohoExpenseCustomersSource | null;
	is_crm_customer?: ZohoExpenseCustomersIsCrmCustomer | null;
	is_linked_with_zohocrm?: ZohoExpenseCustomersIsLinkedWithZohocrm | null;
	primary_contact_id?: ZohoExpenseCustomersPrimaryContactId | null;
	payment_terms?: ZohoExpenseCustomersPaymentTerms | null;
	payment_terms_label?: ZohoExpenseCustomersPaymentTermsLabel | null;
	currency_id?: ZohoExpenseCustomersCurrencyId | null;
	currency_code?: ZohoExpenseCustomersCurrencyCode | null;
	currency_symbol?: ZohoExpenseCustomersCurrencySymbol | null;
	price_precision?: ZohoExpenseCustomersPricePrecision | null;
	status?: ZohoExpenseCustomersStatus | null;
	vat_reg_no?: ZohoExpenseCustomersVatRegNo | null;
	vat_treatment?: ZohoExpenseCustomersVatTreatment | null;
	first_name?: ZohoExpenseCustomersFirstName | null;
	last_name?: ZohoExpenseCustomersLastName | null;
	email?: ZohoExpenseCustomersEmail | null;
	phone?: ZohoExpenseCustomersPhone | null;
	mobile?: ZohoExpenseCustomersMobile | null;
	twitter?: ZohoExpenseCustomersTwitter | null;
	facebook?: ZohoExpenseCustomersFacebook | null;
	billing_address?: ZohoExpenseCustomersBillingAddress | null;
	shipping_address?: ZohoExpenseCustomersShippingAddress | null;
	contact_persons?: ZohoExpenseCustomersContactPersons | null;
	notes?: ZohoExpenseCustomersNotes | null;
	custom_fields?: ZohoExpenseCustomersCustomFields | null;
	created_time?: ZohoExpenseCustomersCreatedTime | null;
	last_modified_time?: ZohoExpenseCustomersLastModifiedTime | null;
};

/** Unique ID for the contact. This is used as an identifier. */
export type ZohoExpenseCustomersContactId = string;

/** Name of the contact. */
export type ZohoExpenseCustomersContactName = string;

/** Unique ID for contact person. This is used as an identifier. */
export type ZohoExpenseCustomersContactPersonId = string;

/** List of contact persons for the contact. It contains <code>contact_person_id</code>, <code>salutation</code>, <code>first_name</code>,<code>last_name</code>,<code>email</code>,<code>phone</code>,<code>mobile</code> and <code>is_primary_contact</code>. */
export type ZohoExpenseCustomersContactPersons = Array<{
	contact_person_id?: ZohoExpenseCustomersContactPersonId | null;
	salutation?: ZohoExpenseCustomersSalutation | null;
	first_name?: ZohoExpenseCustomersFirstName | null;
	last_name?: ZohoExpenseCustomersLastName | null;
	email?: ZohoExpenseCustomersEmail | null;
	phone?: ZohoExpenseCustomersPhone | null;
	mobile?: ZohoExpenseCustomersMobile | null;
	department?: ZohoExpenseCustomersDepartment | null;
	designation?: ZohoExpenseCustomersDesignation | null;
	skype?: ZohoExpenseCustomersSkype | null;
	fax?: ZohoExpenseCustomersFax | null;
	can_invite?: ZohoExpenseCustomersCanInvite | null;
	is_primary_contact?: ZohoExpenseCustomersIsPrimaryContact | null;
}>;

/** Salutation of the contact person. Possible values are <code>Mr</code> or <code>Mrs</code> or <code>Miss</code> or <code>Ms</code> or <code>Dr</code> */
export type ZohoExpenseCustomersContactSalutation = string;

/** Type of the contact. */
export type ZohoExpenseCustomersContactType = string;

/** Country */
export type ZohoExpenseCustomersCountry = string;

export type ZohoExpenseCustomersCreateACustomerResponse = {
	code?: number | null;
	message?: string | null;
	contact?: ZohoExpenseCustomersContactResponse | null;
};

/** Time at which the contact details were created. */
export type ZohoExpenseCustomersCreatedTime = string;

/** Base currency of contact. */
export type ZohoExpenseCustomersCurrencyCode = string;

/** Unique ID for currency. */
export type ZohoExpenseCustomersCurrencyId = string;

/** Symbol of the currency. */
export type ZohoExpenseCustomersCurrencySymbol = string;

/** Custom fields for a customer. */
export type ZohoExpenseCustomersCustomFields = Array<{
	customfield_id?: ZohoExpenseCustomersCustomfieldId | null;
	value?: ZohoExpenseCustomersValue | null;
}>;

/** Unique identifier of the custom field */
export type ZohoExpenseCustomersCustomfieldId = string;

export type ZohoExpenseCustomersDeleteACustomerResponse = {
	code?: number | null;
	message?: string | null;
};

/** Department of the contact person. */
export type ZohoExpenseCustomersDepartment = string;

/** Designation of the contact person. */
export type ZohoExpenseCustomersDesignation = string;

/** Email address of the contact person. */
export type ZohoExpenseCustomersEmail = string;

/** Facebook ID of the contact person. */
export type ZohoExpenseCustomersFacebook = string;

/** Fax Number */
export type ZohoExpenseCustomersFax = string;

/** First name of the contact person. */
export type ZohoExpenseCustomersFirstName = string;

/** Whether the Contact has transactions. It can either be <code>true</code>or <code>false</code>. */
export type ZohoExpenseCustomersHasTransaction = boolean;

/** Whether the Contact is a CRM customer. It can either be <code>true</code>or <code>false</code>. */
export type ZohoExpenseCustomersIsCrmCustomer = boolean;

/** Whether the Contact is linked with ZOHO CRM. It can either be <code>true</code>or <code>false</code>. */
export type ZohoExpenseCustomersIsLinkedWithZohocrm = boolean;

/** Whether this person is the primary contact person for this contact. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseCustomersIsPrimaryContact = boolean;

/** Time at which the contact details were last updated. */
export type ZohoExpenseCustomersLastModifiedTime = string;

/** Last name of the contact person. */
export type ZohoExpenseCustomersLastName = string;

export type ZohoExpenseCustomersListOfAllCustomersResponse = {
	code?: number | null;
	message?: string | null;
	customers?: Array<{
		contact_id?: ZohoExpenseCustomersContactId | null;
		contact_name?: ZohoExpenseCustomersContactName | null;
		company_name?: ZohoExpenseCustomersCompanyName | null;
		contact_type?: ZohoExpenseCustomersContactType | null;
		status?: ZohoExpenseCustomersStatus | null;
		source?: ZohoExpenseCustomersSource | null;
		is_linked_with_zohocrm?: ZohoExpenseCustomersIsLinkedWithZohocrm | null;
		currency_id?: ZohoExpenseCustomersCurrencyId | null;
		currency_code?: ZohoExpenseCustomersCurrencyCode | null;
		first_name?: ZohoExpenseCustomersFirstName | null;
		last_name?: ZohoExpenseCustomersLastName | null;
		email?: ZohoExpenseCustomersEmail | null;
		phone?: ZohoExpenseCustomersPhone | null;
		mobile?: ZohoExpenseCustomersMobile | null;
		custom_fields?: ZohoExpenseCustomersCustomFields | null;
		created_time?: ZohoExpenseCustomersCreatedTime | null;
		last_modified_time?: ZohoExpenseCustomersLastModifiedTime | null;
	}> | null;
};

/** Mobile number of the contact person. */
export type ZohoExpenseCustomersMobile = number;

/** A short note about the contact. */
export type ZohoExpenseCustomersNotes = string;

/** Payment terms for contact. */
export type ZohoExpenseCustomersPaymentTerms = number;

/** Payment term label. */
export type ZohoExpenseCustomersPaymentTermsLabel = string;

/** Landline phone number of the contact person. */
export type ZohoExpenseCustomersPhone = number;

/** Precise amount upto n decimal points. */
export type ZohoExpenseCustomersPricePrecision = number;

/** Unique ID for Primary contact. */
export type ZohoExpenseCustomersPrimaryContactId = string;

export type ZohoExpenseCustomersRetrieveDetailsOfACustomerResponse = {
	code?: number | null;
	message?: string | null;
	contact?: {
		contact_id?: ZohoExpenseCustomersContactId | null;
		contact_name?: ZohoExpenseCustomersContactName | null;
		company_name?: ZohoExpenseCustomersCompanyName | null;
		website?: ZohoExpenseCustomersWebsite | null;
		contact_salutation?: ZohoExpenseCustomersContactSalutation | null;
		has_transaction?: ZohoExpenseCustomersHasTransaction | null;
		contact_type?: ZohoExpenseCustomersContactType | null;
		source?: ZohoExpenseCustomersSource | null;
		is_crm_customer?: ZohoExpenseCustomersIsCrmCustomer | null;
		is_linked_with_zohocrm?: ZohoExpenseCustomersIsLinkedWithZohocrm | null;
		primary_contact_id?: ZohoExpenseCustomersPrimaryContactId | null;
		payment_terms?: ZohoExpenseCustomersPaymentTerms | null;
		payment_terms_label?: ZohoExpenseCustomersPaymentTermsLabel | null;
		currency_id?: ZohoExpenseCustomersCurrencyId | null;
		currency_code?: ZohoExpenseCustomersCurrencyCode | null;
		currency_symbol?: ZohoExpenseCustomersCurrencySymbol | null;
		price_precision?: ZohoExpenseCustomersPricePrecision | null;
		status?: ZohoExpenseCustomersStatus | null;
		vat_reg_no?: ZohoExpenseCustomersVatRegNo | null;
		vat_treatment?: ZohoExpenseCustomersVatTreatment | null;
		first_name?: ZohoExpenseCustomersFirstName | null;
		last_name?: ZohoExpenseCustomersLastName | null;
		email?: ZohoExpenseCustomersEmail | null;
		phone?: ZohoExpenseCustomersPhone | null;
		mobile?: ZohoExpenseCustomersMobile | null;
		twitter?: ZohoExpenseCustomersTwitter | null;
		facebook?: ZohoExpenseCustomersFacebook | null;
		billing_address?: ZohoExpenseCustomersBillingAddress | null;
		shipping_address?: ZohoExpenseCustomersShippingAddress | null;
		contact_persons?: ZohoExpenseCustomersContactPersons | null;
		notes?: ZohoExpenseCustomersNotes | null;
		custom_fields?: ZohoExpenseCustomersCustomFields | null;
		created_time?: ZohoExpenseCustomersCreatedTime | null;
		last_modified_time?: ZohoExpenseCustomersLastModifiedTime | null;
	} | null;
};

/** Salutation of the contact person. Possible values are <code>Mr</code> or <code>Mrs</code> or <code>Miss</code> or <code>Ms</code> or <code>Dr</code> */
export type ZohoExpenseCustomersSalutation = string;

/** Contact's shipping address object. */
export type ZohoExpenseCustomersShippingAddress = {
	address_id?: ZohoExpenseCustomersAddressId | null;
	address?: ZohoExpenseCustomersAddress | null;
	city?: ZohoExpenseCustomersCity | null;
	state?: ZohoExpenseCustomersState | null;
	zip?: ZohoExpenseCustomersZip | null;
	country?: ZohoExpenseCustomersCountry | null;
	fax?: ZohoExpenseCustomersFax | null;
	attention?: ZohoExpenseCustomersAttention | null;
};

/** Skype Name / Number of the contact person. */
export type ZohoExpenseCustomersSkype = string;

/** Source of the contact. */
export type ZohoExpenseCustomersSource = string;

/** State */
export type ZohoExpenseCustomersState = string;

/** Status of the contact. It can either be <code>active</code>or <code>inactive</code>. */
export type ZohoExpenseCustomersStatus = string;

/** Twitter handle of the contact person. */
export type ZohoExpenseCustomersTwitter = string;

export type ZohoExpenseCustomersUpdateACustomerResponse = {
	code?: number | null;
	message?: string | null;
	contact?: {
		contact_id?: ZohoExpenseCustomersContactId | null;
		contact_name?: ZohoExpenseCustomersContactName | null;
		company_name?: ZohoExpenseCustomersCompanyName | null;
		website?: ZohoExpenseCustomersWebsite | null;
		contact_salutation?: ZohoExpenseCustomersContactSalutation | null;
		has_transaction?: ZohoExpenseCustomersHasTransaction | null;
		contact_type?: ZohoExpenseCustomersContactType | null;
		source?: ZohoExpenseCustomersSource | null;
		is_crm_customer?: ZohoExpenseCustomersIsCrmCustomer | null;
		is_linked_with_zohocrm?: ZohoExpenseCustomersIsLinkedWithZohocrm | null;
		primary_contact_id?: ZohoExpenseCustomersPrimaryContactId | null;
		payment_terms?: ZohoExpenseCustomersPaymentTerms | null;
		payment_terms_label?: ZohoExpenseCustomersPaymentTermsLabel | null;
		currency_id?: ZohoExpenseCustomersCurrencyId | null;
		currency_code?: ZohoExpenseCustomersCurrencyCode | null;
		currency_symbol?: ZohoExpenseCustomersCurrencySymbol | null;
		price_precision?: ZohoExpenseCustomersPricePrecision | null;
		status?: ZohoExpenseCustomersStatus | null;
		vat_reg_no?: ZohoExpenseCustomersVatRegNo | null;
		vat_treatment?: ZohoExpenseCustomersVatTreatment | null;
		first_name?: ZohoExpenseCustomersFirstName | null;
		last_name?: ZohoExpenseCustomersLastName | null;
		email?: ZohoExpenseCustomersEmail | null;
		phone?: ZohoExpenseCustomersPhone | null;
		mobile?: ZohoExpenseCustomersMobile | null;
		twitter?: ZohoExpenseCustomersTwitter | null;
		facebook?: ZohoExpenseCustomersFacebook | null;
		billing_address?: ZohoExpenseCustomersBillingAddress | null;
		shipping_address?: ZohoExpenseCustomersShippingAddress | null;
		contact_persons?: ZohoExpenseCustomersContactPersons | null;
		notes?: ZohoExpenseCustomersNotes | null;
		custom_fields?: ZohoExpenseCustomersCustomFields | null;
		created_time?: ZohoExpenseCustomersCreatedTime | null;
		last_modified_time?: ZohoExpenseCustomersLastModifiedTime | null;
	} | null;
};

/** Value of the Custom Field */
export type ZohoExpenseCustomersValue = string;

/** Reg no. of VAT. */
export type ZohoExpenseCustomersVatRegNo = string;

/** VAT treatment. */
export type ZohoExpenseCustomersVatTreatment = string;

/** Website of the contact. */
export type ZohoExpenseCustomersWebsite = string;

/** Zip Code */
export type ZohoExpenseCustomersZip = string;

/** Unique identifier of the paid-through account. */
export type ZohoExpenseEmployeeAdvancesAccountId = string;

/** Name of the paid-through account. */
export type ZohoExpenseEmployeeAdvancesAccountName = string;

export type ZohoExpenseEmployeeAdvancesAddAdvancePaymentAttachmentResponse = {
	code?: number | null;
	message?: string | null;
	documents?: ZohoExpenseEmployeeAdvancesDocuments | null;
};

export type ZohoExpenseEmployeeAdvancesAddAdvancePaymentCommentResponse = {
	code?: number | null;
	message?: string | null;
	comments?: ZohoExpenseEmployeeAdvancesComments | null;
};

export type ZohoExpenseEmployeeAdvancesAdvancePaymentResponse = {
	advance_payment_id?: ZohoExpenseEmployeeAdvancesAdvancePaymentId | null;
	currency_id?: ZohoExpenseEmployeeAdvancesCurrencyId | null;
	currency_code?: ZohoExpenseEmployeeAdvancesCurrencyCode | null;
	rcy_currency_id?: ZohoExpenseEmployeeAdvancesRcyCurrencyId | null;
	rcy_currency_code?: ZohoExpenseEmployeeAdvancesRcyCurrencyCode | null;
	refund_currency_id?: ZohoExpenseEmployeeAdvancesRefundCurrencyId | null;
	account_id?: ZohoExpenseEmployeeAdvancesAccountId | null;
	account_name?: ZohoExpenseEmployeeAdvancesAccountName | null;
	to_account_id?: ZohoExpenseEmployeeAdvancesToAccountId | null;
	to_account_name?: ZohoExpenseEmployeeAdvancesToAccountName | null;
	reference_number?: ZohoExpenseEmployeeAdvancesReferenceNumber | null;
	notes?: ZohoExpenseEmployeeAdvancesNotes | null;
	refund_notes?: ZohoExpenseEmployeeAdvancesRefundNotes | null;
	refund_reference_number?: ZohoExpenseEmployeeAdvancesRefundReferenceNumber | null;
	status?: ZohoExpenseEmployeeAdvancesStatus | null;
	sub_status?: ZohoExpenseEmployeeAdvancesSubStatus | null;
	advance_status?: ZohoExpenseEmployeeAdvancesAdvanceStatus | null;
	exchange_rate?: ZohoExpenseEmployeeAdvancesExchangeRate | null;
	rcy_exchange_rate?: ZohoExpenseEmployeeAdvancesRcyExchangeRate | null;
	refund_exchange_rate?: ZohoExpenseEmployeeAdvancesRefundExchangeRate | null;
	amount?: ZohoExpenseEmployeeAdvancesAmount | null;
	bcy_amount?: ZohoExpenseEmployeeAdvancesBcyAmount | null;
	rcy_amount?: ZohoExpenseEmployeeAdvancesRcyAmount | null;
	refund_amount?: ZohoExpenseEmployeeAdvancesRefundAmount | null;
	refund_bcy_amount?: ZohoExpenseEmployeeAdvancesRefundBcyAmount | null;
	refund_rcy_amount?: ZohoExpenseEmployeeAdvancesRefundRcyAmount | null;
	date?: ZohoExpenseEmployeeAdvancesDate | null;
	refund_date?: ZohoExpenseEmployeeAdvancesRefundDate | null;
	price_precision?: ZohoExpenseEmployeeAdvancesPricePrecision | null;
	created_time?: ZohoExpenseEmployeeAdvancesCreatedTime | null;
	created_date?: ZohoExpenseEmployeeAdvancesCreatedDate | null;
	last_modified_time?: ZohoExpenseEmployeeAdvancesLastModifiedTime | null;
	user_id?: ZohoExpenseEmployeeAdvancesUserId | null;
	user_name?: ZohoExpenseEmployeeAdvancesUserName | null;
	user_email?: ZohoExpenseEmployeeAdvancesUserEmail | null;
	user_zuid?: ZohoExpenseEmployeeAdvancesUserZuid | null;
	user_photo_url?: ZohoExpenseEmployeeAdvancesUserPhotoUrl | null;
	employee_no?: ZohoExpenseEmployeeAdvancesEmployeeNo | null;
	department_name?: ZohoExpenseEmployeeAdvancesDepartmentName | null;
	policy_id?: ZohoExpenseEmployeeAdvancesPolicyId | null;
	policy_name?: ZohoExpenseEmployeeAdvancesPolicyName | null;
	created_by?: ZohoExpenseEmployeeAdvancesCreatedBy | null;
	created_by_id?: ZohoExpenseEmployeeAdvancesCreatedById | null;
	created_by_name?: ZohoExpenseEmployeeAdvancesCreatedByName | null;
	created_by_email?: ZohoExpenseEmployeeAdvancesCreatedByEmail | null;
	created_by_employee_no?: ZohoExpenseEmployeeAdvancesCreatedByEmployeeNo | null;
	creator_photo_url?: ZohoExpenseEmployeeAdvancesCreatorPhotoUrl | null;
	submitted_date?: ZohoExpenseEmployeeAdvancesSubmittedDate | null;
	last_submitted_date?: ZohoExpenseEmployeeAdvancesLastSubmittedDate | null;
	approved_date?: ZohoExpenseEmployeeAdvancesApprovedDate | null;
	approver_id?: ZohoExpenseEmployeeAdvancesApproverId | null;
	approver_name?: ZohoExpenseEmployeeAdvancesApproverName | null;
	approver_email?: ZohoExpenseEmployeeAdvancesApproverEmail | null;
	approver_photo_url?: ZohoExpenseEmployeeAdvancesApproverPhotoUrl | null;
	approver_employee_no?: ZohoExpenseEmployeeAdvancesApproverEmployeeNo | null;
	approver_zuid?: ZohoExpenseEmployeeAdvancesApproverZuid | null;
	submitted_to_id?: ZohoExpenseEmployeeAdvancesSubmittedToId | null;
	submitted_to_name?: ZohoExpenseEmployeeAdvancesSubmittedToName | null;
	submitted_to_email?: ZohoExpenseEmployeeAdvancesSubmittedToEmail | null;
	submitted_to_employee_no?: ZohoExpenseEmployeeAdvancesSubmittedToEmployeeNo | null;
	customer_id?: ZohoExpenseEmployeeAdvancesCustomerId | null;
	customer_name?: ZohoExpenseEmployeeAdvancesCustomerName | null;
	project_id?: ZohoExpenseEmployeeAdvancesProjectId | null;
	project_name?: ZohoExpenseEmployeeAdvancesProjectName | null;
	report_id?: ZohoExpenseEmployeeAdvancesReportId | null;
	report_name?: ZohoExpenseEmployeeAdvancesReportName | null;
	report_number?: ZohoExpenseEmployeeAdvancesReportNumber | null;
	report_status?: ZohoExpenseEmployeeAdvancesReportStatus | null;
	trip_id?: ZohoExpenseEmployeeAdvancesTripId | null;
	trip_number?: ZohoExpenseEmployeeAdvancesTripNumber | null;
	trip_name?: ZohoExpenseEmployeeAdvancesTripName | null;
	trip_status?: ZohoExpenseEmployeeAdvancesTripStatus | null;
	is_carried_forward_advance?: ZohoExpenseEmployeeAdvancesIsCarriedForwardAdvance | null;
	reference_report_id?: ZohoExpenseEmployeeAdvancesReferenceReportId | null;
	refund_recorded_by?: ZohoExpenseEmployeeAdvancesRefundRecordedBy | null;
	refund_recorded_by_id?: ZohoExpenseEmployeeAdvancesRefundRecordedById | null;
	location_id?: ZohoExpenseEmployeeAdvancesLocationId | null;
	documents?: ZohoExpenseEmployeeAdvancesDocuments | null;
	expense_reports?: ZohoExpenseEmployeeAdvancesExpenseReports | null;
	comments?: ZohoExpenseEmployeeAdvancesComments | null;
	custom_fields?: ZohoExpenseEmployeeAdvancesCustomFields | null;
};

/** Unique identifier of the advance payment. */
export type ZohoExpenseEmployeeAdvancesAdvancePaymentId = string;

/** Applied status of the advance against expense reports. Possible values: <code>applied</code>, <code>unapplied</code>. */
export type ZohoExpenseEmployeeAdvancesAdvanceStatus = string;

/** Amount of the advance payment in the transaction currency. */
export type ZohoExpenseEmployeeAdvancesAmount = number;

/** Filter applied to the list. */
export type ZohoExpenseEmployeeAdvancesAppliedFilter = string;

export type ZohoExpenseEmployeeAdvancesApproveAdvancePaymentResponse = {
	code?: number | null;
	message?: string | null;
};

/** Date when the advance payment was approved. */
export type ZohoExpenseEmployeeAdvancesApprovedDate = string;

/** Email address of the approver. */
export type ZohoExpenseEmployeeAdvancesApproverEmail = string;

/** Employee number of the approver. */
export type ZohoExpenseEmployeeAdvancesApproverEmployeeNo = string;

/** Unique identifier of the approver. */
export type ZohoExpenseEmployeeAdvancesApproverId = string;

/** Name of the approver. */
export type ZohoExpenseEmployeeAdvancesApproverName = string;

/** Photo URL of the approver. */
export type ZohoExpenseEmployeeAdvancesApproverPhotoUrl = string;

/** ZUID of the approver. */
export type ZohoExpenseEmployeeAdvancesApproverZuid = string;

/** Order of the attached document. */
export type ZohoExpenseEmployeeAdvancesAttachmentOrder = number;

/** Advance amount in base currency. */
export type ZohoExpenseEmployeeAdvancesBcyAmount = number;

/** Approval status at the time of the comment. */
export type ZohoExpenseEmployeeAdvancesCommentApprovalStatus = string;

/** Date the comment was posted. */
export type ZohoExpenseEmployeeAdvancesCommentDate = string;

/** Unique identifier of the comment. */
export type ZohoExpenseEmployeeAdvancesCommentId = string;

/** Previous status of the advance before the comment action. */
export type ZohoExpenseEmployeeAdvancesCommentPreviousStatus = string;

/** Type of comment entry. */
export type ZohoExpenseEmployeeAdvancesCommentType = string;

/** Name of the person who posted the comment. */
export type ZohoExpenseEmployeeAdvancesCommentedBy = string;

/** Unique identifier of the commenter. */
export type ZohoExpenseEmployeeAdvancesCommentedById = string;

/** Comments and approval history of the advance payment. */
export type ZohoExpenseEmployeeAdvancesComments = Array<{
	comment_id?: ZohoExpenseEmployeeAdvancesCommentId | null;
	advance_id?: ZohoExpenseEmployeeAdvancesAdvancePaymentId | null;
	commented_by?: ZohoExpenseEmployeeAdvancesCommentedBy | null;
	commented_by_id?: ZohoExpenseEmployeeAdvancesCommentedById | null;
	date?: ZohoExpenseEmployeeAdvancesCommentDate | null;
	type?: ZohoExpenseEmployeeAdvancesCommentType | null;
	previous_status?: ZohoExpenseEmployeeAdvancesCommentPreviousStatus | null;
	approval_status?: ZohoExpenseEmployeeAdvancesCommentApprovalStatus | null;
}>;

export type ZohoExpenseEmployeeAdvancesCreateAnAdvancePaymentResponse = {
	code?: number | null;
	message?: string | null;
	advance_payment?: ZohoExpenseEmployeeAdvancesAdvancePaymentResponse | null;
};

/** Name of the user who created the advance payment. */
export type ZohoExpenseEmployeeAdvancesCreatedBy = string;

/** Email address of the user who created the advance payment. */
export type ZohoExpenseEmployeeAdvancesCreatedByEmail = string;

/** Employee number of the user who created the advance payment. */
export type ZohoExpenseEmployeeAdvancesCreatedByEmployeeNo = string;

/** Unique identifier of the user who created the advance payment. */
export type ZohoExpenseEmployeeAdvancesCreatedById = string;

/** Name of the user who created the advance payment. */
export type ZohoExpenseEmployeeAdvancesCreatedByName = string;

/** Date when the advance payment was created. */
export type ZohoExpenseEmployeeAdvancesCreatedDate = string;

/** Date and time when the advance payment was created. */
export type ZohoExpenseEmployeeAdvancesCreatedTime = string;

/** Photo URL of the user who created the advance payment. */
export type ZohoExpenseEmployeeAdvancesCreatorPhotoUrl = string;

/** Currency code. */
export type ZohoExpenseEmployeeAdvancesCurrencyCode = string;

/** Unique identifier of the currency. */
export type ZohoExpenseEmployeeAdvancesCurrencyId = string;

/** Custom fields associated with the advance payment. */
export type ZohoExpenseEmployeeAdvancesCustomFields = Array<{
	customfield_id?: ZohoExpenseEmployeeAdvancesCustomfieldId | null;
	label?: ZohoExpenseEmployeeAdvancesLabel | null;
	value?: ZohoExpenseEmployeeAdvancesValue | null;
}>;

/** Unique identifier of the customer. */
export type ZohoExpenseEmployeeAdvancesCustomerId = string;

/** Name of the customer. */
export type ZohoExpenseEmployeeAdvancesCustomerName = string;

/** Unique identifier of the custom field. */
export type ZohoExpenseEmployeeAdvancesCustomfieldId = string;

/** Date of the advance payment in <code>yyyy-MM-dd</code> format. */
export type ZohoExpenseEmployeeAdvancesDate = string;

export type ZohoExpenseEmployeeAdvancesDeleteAdvancePaymentAttachmentResponse =
	{
		code?: number | null;
		message?: string | null;
	};

export type ZohoExpenseEmployeeAdvancesDeleteAdvancePaymentCommentResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseEmployeeAdvancesDeleteAdvancePaymentResponse = {
	code?: number | null;
	message?: string | null;
};

/** Department of the employee. */
export type ZohoExpenseEmployeeAdvancesDepartmentName = string;

/** Unique identifier of the document. */
export type ZohoExpenseEmployeeAdvancesDocumentId = string;

/** Documents attached to the advance payment. */
export type ZohoExpenseEmployeeAdvancesDocuments = Array<{
	document_id?: ZohoExpenseEmployeeAdvancesDocumentId | null;
	file_name?: ZohoExpenseEmployeeAdvancesFileName | null;
	file_size_formatted?: ZohoExpenseEmployeeAdvancesFileSizeFormatted | null;
	attachment_order?: ZohoExpenseEmployeeAdvancesAttachmentOrder | null;
}>;

/** Employee number of the employee. */
export type ZohoExpenseEmployeeAdvancesEmployeeNo = string;

/** Exchange rate of the foreign currency. */
export type ZohoExpenseEmployeeAdvancesExchangeRate = number;

/** Expense reports associated with the advance payment. */
export type ZohoExpenseEmployeeAdvancesExpenseReports = Array<{
	reimbursement_entity_id?: ZohoExpenseEmployeeAdvancesReimbursementEntityId | null;
	report_id?: ZohoExpenseEmployeeAdvancesReportId | null;
	report_name?: ZohoExpenseEmployeeAdvancesReportName | null;
	amount?: ZohoExpenseEmployeeAdvancesReportAmount | null;
	date?: ZohoExpenseEmployeeAdvancesReportDate | null;
	report_number?: ZohoExpenseEmployeeAdvancesReportNumber | null;
	report_status?: ZohoExpenseEmployeeAdvancesReportStatus | null;
}>;

/** Name of the attached document. */
export type ZohoExpenseEmployeeAdvancesFileName = string;

/** Formatted file size of the attached document. */
export type ZohoExpenseEmployeeAdvancesFileSizeFormatted = string;

export type ZohoExpenseEmployeeAdvancesGetAdvancePaymentResponse = {
	code?: number | null;
	message?: string | null;
	advance_payment?: ZohoExpenseEmployeeAdvancesAdvancePaymentResponse | null;
};

/** Whether more pages are available. Allowed values <code>true</code> and <code>false</code>. */
export type ZohoExpenseEmployeeAdvancesHasMorePage = boolean;

/** Whether the advance is carried forward from a previous report. Allowed values <code>true</code> and <code>false</code>. */
export type ZohoExpenseEmployeeAdvancesIsCarriedForwardAdvance = boolean;

/** Label of the custom field. */
export type ZohoExpenseEmployeeAdvancesLabel = string;

/** Date and time when the advance payment was last modified. */
export type ZohoExpenseEmployeeAdvancesLastModifiedTime = string;

/** Date when the advance payment was last submitted. */
export type ZohoExpenseEmployeeAdvancesLastSubmittedDate = string;

export type ZohoExpenseEmployeeAdvancesListAdvancePaymentsResponse = {
	code?: number | null;
	message?: string | null;
	advance_payments?: Array<ZohoExpenseEmployeeAdvancesAdvancePaymentResponse> | null;
	page_context?: ZohoExpenseEmployeeAdvancesPageContext | null;
};

/** Unique identifier of the location. */
export type ZohoExpenseEmployeeAdvancesLocationId = string;

/** Notes on the advance payment. Max-length [255]. */
export type ZohoExpenseEmployeeAdvancesNotes = string;

/** Current page number. */
export type ZohoExpenseEmployeeAdvancesPage = number;

export type ZohoExpenseEmployeeAdvancesPageContext = {
	page?: ZohoExpenseEmployeeAdvancesPage | null;
	per_page?: ZohoExpenseEmployeeAdvancesPerPage | null;
	has_more_page?: ZohoExpenseEmployeeAdvancesHasMorePage | null;
	report_name?: ZohoExpenseEmployeeAdvancesReportNamePageContext | null;
	applied_filter?: ZohoExpenseEmployeeAdvancesAppliedFilter | null;
	sort_column?: ZohoExpenseEmployeeAdvancesSortColumnPageContext | null;
	sort_order?: ZohoExpenseEmployeeAdvancesSortOrderPageContext | null;
};

/** Number of records per page. Default value is 200. */
export type ZohoExpenseEmployeeAdvancesPerPage = number;

/** Unique identifier of the policy. */
export type ZohoExpenseEmployeeAdvancesPolicyId = string;

/** Name of the policy. */
export type ZohoExpenseEmployeeAdvancesPolicyName = string;

/** Decimal precision for amounts. */
export type ZohoExpenseEmployeeAdvancesPricePrecision = number;

/** Unique identifier of the project. */
export type ZohoExpenseEmployeeAdvancesProjectId = string;

/** Name of the project. */
export type ZohoExpenseEmployeeAdvancesProjectName = string;

/** Advance amount in reimbursement currency. */
export type ZohoExpenseEmployeeAdvancesRcyAmount = number;

/** Reimbursement currency code. */
export type ZohoExpenseEmployeeAdvancesRcyCurrencyCode = string;

/** Unique identifier of the reimbursement currency. */
export type ZohoExpenseEmployeeAdvancesRcyCurrencyId = string;

/** Exchange rate for the reimbursement currency. */
export type ZohoExpenseEmployeeAdvancesRcyExchangeRate = number;

export type ZohoExpenseEmployeeAdvancesRecallAdvancePaymentResponse = {
	code?: number | null;
	message?: string | null;
};

/** Reference number of the advance payment. Max-length [50]. */
export type ZohoExpenseEmployeeAdvancesReferenceNumber = string;

/** Unique identifier of the reference report for a carried-forward advance. */
export type ZohoExpenseEmployeeAdvancesReferenceReportId = string;

/** Refund amount in the transaction currency. */
export type ZohoExpenseEmployeeAdvancesRefundAmount = number;

/** Refund amount in base currency. */
export type ZohoExpenseEmployeeAdvancesRefundBcyAmount = number;

/** Unique identifier of the refund currency. */
export type ZohoExpenseEmployeeAdvancesRefundCurrencyId = string;

/** Date on which the refund was recorded. */
export type ZohoExpenseEmployeeAdvancesRefundDate = string;

/** Exchange rate for the refund currency. */
export type ZohoExpenseEmployeeAdvancesRefundExchangeRate = number;

/** Notes recorded with the refund. */
export type ZohoExpenseEmployeeAdvancesRefundNotes = string;

/** Refund amount in reimbursement currency. */
export type ZohoExpenseEmployeeAdvancesRefundRcyAmount = number;

/** Name of the user who recorded the refund. */
export type ZohoExpenseEmployeeAdvancesRefundRecordedBy = string;

/** Unique identifier of the user who recorded the refund. */
export type ZohoExpenseEmployeeAdvancesRefundRecordedById = string;

/** Reference number of the refund. */
export type ZohoExpenseEmployeeAdvancesRefundReferenceNumber = string;

/** Unique identifier of the reimbursement entity. */
export type ZohoExpenseEmployeeAdvancesReimbursementEntityId = string;

export type ZohoExpenseEmployeeAdvancesRejectAdvancePaymentResponse = {
	code?: number | null;
	message?: string | null;
};

/** Amount applied from the advance to the expense report. */
export type ZohoExpenseEmployeeAdvancesReportAmount = number;

/** Date the advance was applied to the expense report. */
export type ZohoExpenseEmployeeAdvancesReportDate = string;

/** Unique identifier of the linked expense report. */
export type ZohoExpenseEmployeeAdvancesReportId = string;

/** Name of the linked expense report. */
export type ZohoExpenseEmployeeAdvancesReportName = string;

/** Name of the internal report used for this list. */
export type ZohoExpenseEmployeeAdvancesReportNamePageContext = string;

/** Number of the linked expense report. */
export type ZohoExpenseEmployeeAdvancesReportNumber = string;

/** Status of the linked expense report. */
export type ZohoExpenseEmployeeAdvancesReportStatus = string;

/** Column by which results are sorted. */
export type ZohoExpenseEmployeeAdvancesSortColumnPageContext = string;

/** Sort order applied. Allowed values: <code>A</code> for ascending, <code>D</code> for descending. */
export type ZohoExpenseEmployeeAdvancesSortOrderPageContext = string;

/** Status of the advance payment. Possible values: <code>draft</code>, <code>submitted</code>, <code>approved</code>, <code>rejected</code>, <code>recalled</code>, <code>void</code>. */
export type ZohoExpenseEmployeeAdvancesStatus = string;

/** Custom status of the advance payment. */
export type ZohoExpenseEmployeeAdvancesSubStatus = string;

export type ZohoExpenseEmployeeAdvancesSubmitAdvancePaymentResponse = {
	code?: number | null;
	message?: string | null;
};

/** Date when the advance payment was submitted. */
export type ZohoExpenseEmployeeAdvancesSubmittedDate = string;

/** Email address of the user the advance was submitted to. */
export type ZohoExpenseEmployeeAdvancesSubmittedToEmail = string;

/** Employee number of the user the advance was submitted to. */
export type ZohoExpenseEmployeeAdvancesSubmittedToEmployeeNo = string;

/** Unique identifier of the user the advance was submitted to. */
export type ZohoExpenseEmployeeAdvancesSubmittedToId = string;

/** Name of the user the advance was submitted to. */
export type ZohoExpenseEmployeeAdvancesSubmittedToName = string;

/** Unique identifier of the destination account. */
export type ZohoExpenseEmployeeAdvancesToAccountId = string;

/** Name of the destination account. */
export type ZohoExpenseEmployeeAdvancesToAccountName = string;

/** Unique identifier of the associated trip. */
export type ZohoExpenseEmployeeAdvancesTripId = string;

/** Name of the associated trip. */
export type ZohoExpenseEmployeeAdvancesTripName = string;

/** Trip number of the associated trip. */
export type ZohoExpenseEmployeeAdvancesTripNumber = string;

/** Status of the associated trip. */
export type ZohoExpenseEmployeeAdvancesTripStatus = string;

export type ZohoExpenseEmployeeAdvancesUpdateAnAdvancePaymentResponse = {
	code?: number | null;
	message?: string | null;
	advance_payment?: ZohoExpenseEmployeeAdvancesAdvancePaymentResponse | null;
};

/** Email address of the employee receiving the advance. */
export type ZohoExpenseEmployeeAdvancesUserEmail = string;

/** Unique identifier of the employee receiving the advance. */
export type ZohoExpenseEmployeeAdvancesUserId = string;

/** Name of the employee receiving the advance. */
export type ZohoExpenseEmployeeAdvancesUserName = string;

/** Photo URL of the employee receiving the advance. */
export type ZohoExpenseEmployeeAdvancesUserPhotoUrl = string;

/** ZUID of the employee receiving the advance. */
export type ZohoExpenseEmployeeAdvancesUserZuid = string;

/** Value of the custom field. */
export type ZohoExpenseEmployeeAdvancesValue = string;

export type ZohoExpenseEmployeeAdvancesVoidAdvancePaymentResponse = {
	code?: number | null;
	message?: string | null;
};

/** Name of the attachment file. */
export type ZohoExpenseExpenseCategoriesAttachmentFileName = string;

/** Whether we can delete this expense category. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseCategoriesCanDelete = boolean;

/** Whether this expense category can override the default polices. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseCategoriesCanOverrideSettings = boolean;

/** Icon for the category. */
export type ZohoExpenseExpenseCategoriesCategoryIcon = string;

/** Unique ID for expense category generated by the server. This is used as an identifier. */
export type ZohoExpenseExpenseCategoriesCategoryId = string;

/** Name of the expense category. */
export type ZohoExpenseExpenseCategoriesCategoryName = string;

/** Type of the Category. */
export type ZohoExpenseExpenseCategoriesCategoryType = string;

/** Number of child categories the category contains. */
export type ZohoExpenseExpenseCategoriesChildCount = number;

export type ZohoExpenseExpenseCategoriesCreateAnExpenseCategoryResponse = {
	code?: number | null;
	message?: string | null;
	expense_category?: ZohoExpenseExpenseCategoriesExpenseCategory | null;
};

/** Time at which this expense category was created. */
export type ZohoExpenseExpenseCategoriesCreatedTime = string;

export type ZohoExpenseExpenseCategoriesDeleteAnExpenseCategoryResponse = {
	code?: number | null;
	message?: string | null;
};

/** Depth of the category. */
export type ZohoExpenseExpenseCategoriesDepth = number;

/** Description of the expense category. */
export type ZohoExpenseExpenseCategoriesDescription = string;

export type ZohoExpenseExpenseCategoriesDisableAnExpenseCategoryResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseCategoriesEnableAnExpenseCategoryResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseCategoriesExpenseCategory = {
	category_id?: ZohoExpenseExpenseCategoriesCategoryId | null;
	category_name?: ZohoExpenseExpenseCategoriesCategoryName | null;
	gl_code?: ZohoExpenseExpenseCategoriesGlCode | null;
	description?: ZohoExpenseExpenseCategoriesDescription | null;
	status?: ZohoExpenseExpenseCategoriesStatus | null;
	attachment_file_name?: ZohoExpenseExpenseCategoriesAttachmentFileName | null;
	flat_amount?: ZohoExpenseExpenseCategoriesFlatAmount | null;
	is_description_required?: ZohoExpenseExpenseCategoriesIsDescriptionRequired | null;
	is_receipt_required?: ZohoExpenseExpenseCategoriesIsReceiptRequired | null;
	is_maximum_amount_required?: ZohoExpenseExpenseCategoriesIsMaximumAmountRequired | null;
	receipt_required_amount?: ZohoExpenseExpenseCategoriesReceiptRequiredAmount | null;
	maximum_allowed_amount?: ZohoExpenseExpenseCategoriesMaximumAllowedAmount | null;
	created_time?: ZohoExpenseExpenseCategoriesCreatedTime | null;
	is_custom?: ZohoExpenseExpenseCategoriesIsCustom | null;
	is_mileage?: ZohoExpenseExpenseCategoriesIsMileage | null;
	has_transaction?: ZohoExpenseExpenseCategoriesHasTransaction | null;
	category_icon?: ZohoExpenseExpenseCategoriesCategoryIcon | null;
	last_modified_time?: ZohoExpenseExpenseCategoriesLastModifiedTime | null;
	can_override_settings?: ZohoExpenseExpenseCategoriesCanOverrideSettings | null;
	can_delete?: ZohoExpenseExpenseCategoriesCanDelete | null;
	category_type?: ZohoExpenseExpenseCategoriesCategoryType | null;
	is_enabled?: ZohoExpenseExpenseCategoriesIsEnabled | null;
	parent_account_id?: ZohoExpenseExpenseCategoriesParentAccountId | null;
	parent_account_name?: ZohoExpenseExpenseCategoriesParentAccountName | null;
};

/** Amount for the expense category. */
export type ZohoExpenseExpenseCategoriesFlatAmount = number;

/** Unique account code for the expense category. */
export type ZohoExpenseExpenseCategoriesGlCode = string;

/** Whether this expense category has transactions associated with it. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseCategoriesHasTransaction = boolean;

/** Whether the category contains any child category. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseCategoriesIsChildPresent = boolean;

/** Whether the expense category is custom. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseCategoriesIsCustom = boolean;

/** Whether description is mandatory. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseCategoriesIsDescriptionRequired = boolean;

/** Whether the category is currently enabled. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseCategoriesIsEnabled = boolean;

/** Whether there is any maximum amount limit for expense. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseCategoriesIsMaximumAmountRequired = boolean;

/** Whether this is a mileage category. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseCategoriesIsMileage = boolean;

/** Whether the category is a Per Diem one. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseCategoriesIsPerdiemAccount = boolean;

/** Whether receipt is required. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseCategoriesIsReceiptRequired = boolean;

/** Whether the category is a super parent. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseCategoriesIsSuperParent = boolean;

/** Last modified time. */
export type ZohoExpenseExpenseCategoriesLastModifiedTime = string;

export type ZohoExpenseExpenseCategoriesListOfExpenseCategoriesResponse = {
	code?: number | null;
	message?: string | null;
	expense_categories?: Array<{
		category_id?: ZohoExpenseExpenseCategoriesCategoryId | null;
		category_name?: ZohoExpenseExpenseCategoriesCategoryName | null;
		gl_code?: ZohoExpenseExpenseCategoriesGlCode | null;
		description?: ZohoExpenseExpenseCategoriesDescription | null;
		status?: ZohoExpenseExpenseCategoriesStatus | null;
		attachment_file_name?: ZohoExpenseExpenseCategoriesAttachmentFileName | null;
		flat_amount?: ZohoExpenseExpenseCategoriesFlatAmount | null;
		is_maximum_amount_required?: ZohoExpenseExpenseCategoriesIsMaximumAmountRequired | null;
		maximum_allowed_amount?: ZohoExpenseExpenseCategoriesMaximumAllowedAmount | null;
		is_description_required?: ZohoExpenseExpenseCategoriesIsDescriptionRequired | null;
		is_receipt_required?: ZohoExpenseExpenseCategoriesIsReceiptRequired | null;
		is_mileage?: ZohoExpenseExpenseCategoriesIsMileage | null;
		is_perdiem_account?: ZohoExpenseExpenseCategoriesIsPerdiemAccount | null;
		receipt_required_amount?: ZohoExpenseExpenseCategoriesReceiptRequiredAmount | null;
		can_override_settings?: ZohoExpenseExpenseCategoriesCanOverrideSettings | null;
		is_custom?: ZohoExpenseExpenseCategoriesIsCustom | null;
		is_super_parent?: ZohoExpenseExpenseCategoriesIsSuperParent | null;
		is_enabled?: ZohoExpenseExpenseCategoriesIsEnabled | null;
		category_icon?: ZohoExpenseExpenseCategoriesCategoryIcon | null;
		can_delete?: ZohoExpenseExpenseCategoriesCanDelete | null;
		category_type?: ZohoExpenseExpenseCategoriesCategoryType | null;
		parent_account_id?: ZohoExpenseExpenseCategoriesParentAccountId | null;
		parent_account_name?: ZohoExpenseExpenseCategoriesParentAccountName | null;
		depth?: ZohoExpenseExpenseCategoriesDepth | null;
		is_child_present?: ZohoExpenseExpenseCategoriesIsChildPresent | null;
		child_count?: ZohoExpenseExpenseCategoriesChildCount | null;
	}> | null;
};

/** Expense amount limit. */
export type ZohoExpenseExpenseCategoriesMaximumAllowedAmount = number;

/** Account ID of parent category. */
export type ZohoExpenseExpenseCategoriesParentAccountId = string;

/** Account name of the parent. */
export type ZohoExpenseExpenseCategoriesParentAccountName = string;

/** Amount limit above which receipt is mandatory. */
export type ZohoExpenseExpenseCategoriesReceiptRequiredAmount = number;

export type ZohoExpenseExpenseCategoriesRetrieveDetailsOfAnExpenseCategoryResponse =
	{
		code?: number | null;
		message?: string | null;
		expense_category?: ZohoExpenseExpenseCategoriesExpenseCategory | null;
	};

/** Whether the expense category is active. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseCategoriesStatus = string;

export type ZohoExpenseExpenseCategoriesUpdateAnExpenseCategoryResponse = {
	code?: number | null;
	message?: string | null;
	expense_category?: ZohoExpenseExpenseCategoriesExpenseCategory | null;
};

export type ZohoExpenseExpenseReportsAddCommentToExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseReportsAddExpenseToReportResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseReportsAddExpensesToExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
};

/** Unique Id of advance payment. */
export type ZohoExpenseExpenseReportsAdvancePaymentId = string;

/** Advance payments made on the report. */
export type ZohoExpenseExpenseReportsAdvancePayments = Array<{
	date?: ZohoExpenseExpenseReportsDate | null;
	advance_payment_id?: ZohoExpenseExpenseReportsAdvancePaymentId | null;
	reimbursement_entity_id?: ZohoExpenseExpenseReportsReimbursementEntityId | null;
	currency_id?: ZohoExpenseExpenseReportsCurrencyId | null;
	currency_code?: ZohoExpenseExpenseReportsCurrencyCode | null;
	exchange_rate?: ZohoExpenseExpenseReportsExchangeRate | null;
	amount?: ZohoExpenseExpenseReportsAmount | null;
	bcy_amount?: ZohoExpenseExpenseReportsBcyAmount | null;
	excess_amount?: ZohoExpenseExpenseReportsExcessAmount | null;
	excess_bcy_amount?: ZohoExpenseExpenseReportsExcessBcyAmount | null;
	applied_amount?: ZohoExpenseExpenseReportsAppliedAmount | null;
	applied_bcy_amount?: ZohoExpenseExpenseReportsAppliedBcyAmount | null;
	excess_applied_amount?: ZohoExpenseExpenseReportsExcessAppliedAmount | null;
	excess_applied_bcy_amount?: ZohoExpenseExpenseReportsExcessAppliedBcyAmount | null;
	excess_unapplied_amount?: ZohoExpenseExpenseReportsExcessUnappliedAmount | null;
	excess_unapplied_bcy_amount?: ZohoExpenseExpenseReportsExcessUnappliedBcyAmount | null;
	price_precision?: ZohoExpenseExpenseReportsPricePrecision | null;
}>;

/** Total advance amount. */
export type ZohoExpenseExpenseReportsAdvanceTotal = number;

/** Total Amount. */
export type ZohoExpenseExpenseReportsAmount = number;

/** Amount to be refunded. */
export type ZohoExpenseExpenseReportsAmountToBeRefunded = number;

/** Amount to be reimbursed. */
export type ZohoExpenseExpenseReportsAmountToBeReimbursed = number;

/** Applied Amount. */
export type ZohoExpenseExpenseReportsAppliedAmount = number;

/** Applied Amount in Base Currency. */
export type ZohoExpenseExpenseReportsAppliedBcyAmount = number;

export type ZohoExpenseExpenseReportsApprovalHistoryOfAnExpenseReportResponse =
	{
		code?: number | null;
		message?: string | null;
		approval_history?: Array<{
			approval_history_id?: ZohoExpenseExpenseReportsApprovalHistoryId | null;
			report_name?: ZohoExpenseExpenseReportsReportName | null;
			report_id?: ZohoExpenseExpenseReportsReportId | null;
			report_number?: ZohoExpenseExpenseReportsReportNumber | null;
			expense_id?: ZohoExpenseExpenseReportsExpenseId | null;
			comments?: ZohoExpenseExpenseReportsComments | null;
			description?: ZohoExpenseExpenseReportsDescription | null;
			type?: ZohoExpenseExpenseReportsType | null;
			previous_status?: ZohoExpenseExpenseReportsPreviousStatus | null;
			approval_status?: ZohoExpenseExpenseReportsApprovalStatus | null;
			previous_approver_id?: ZohoExpenseExpenseReportsPreviousApproverId | null;
			previous_approver_name?: ZohoExpenseExpenseReportsPreviousApproverName | null;
			previous_approver_email?: ZohoExpenseExpenseReportsPreviousApproverEmail | null;
			approver_id?: ZohoExpenseExpenseReportsApproverId | null;
			approver_name?: ZohoExpenseExpenseReportsApproverName | null;
			date?: ZohoExpenseExpenseReportsDate | null;
			time?: ZohoExpenseExpenseReportsTime | null;
			commented_by_id?: ZohoExpenseExpenseReportsCommentedById | null;
			commented_by?: ZohoExpenseExpenseReportsCommentedBy | null;
			photo_url?: ZohoExpenseExpenseReportsPhotoUrl | null;
		}> | null;
	};

/** Maximum amount for approval. */
export type ZohoExpenseExpenseReportsApprovalAmountLimit = number;

/** Unique Id of Approval. */
export type ZohoExpenseExpenseReportsApprovalHistoryId = string;

/** Approval Status of report. */
export type ZohoExpenseExpenseReportsApprovalStatus = string;

export type ZohoExpenseExpenseReportsApproveAnExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
};

/** Date of Report Approval. */
export type ZohoExpenseExpenseReportsApprovedDate = string;

/** Department Name of the Approver. */
export type ZohoExpenseExpenseReportsApproverDepartmentName = string;

/** Email ID of the current approver. */
export type ZohoExpenseExpenseReportsApproverEmail = string;

/** Employee Number of the Approver. */
export type ZohoExpenseExpenseReportsApproverEmployeeNo = string;

/** Unique ID for the current approver. */
export type ZohoExpenseExpenseReportsApproverId = string;

/** Current approver name. */
export type ZohoExpenseExpenseReportsApproverName = string;

/** Photo Url of the current approver. */
export type ZohoExpenseExpenseReportsApproverPhotoUrl = string;

/** Id of the User whose report can be approved. */
export type ZohoExpenseExpenseReportsApprovesToId = string;

/** Name of the User whose report can be approved. */
export type ZohoExpenseExpenseReportsApprovesToName = string;

export type ZohoExpenseExpenseReportsArchiveAnExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseReportsAssociateTagsToExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
};

/** Order of the Attached Document. */
export type ZohoExpenseExpenseReportsAttachmentOrder = number;

/** Attendees of the Expense. */
export type ZohoExpenseExpenseReportsAttendees = string;

/** Amount in Base Currency. */
export type ZohoExpenseExpenseReportsBcyAmount = number;

/** Tax Amount in Base Currency. */
export type ZohoExpenseExpenseReportsBcyTaxAmount = number;

/** Total in base currency. */
export type ZohoExpenseExpenseReportsBcyTotal = number;

export type ZohoExpenseExpenseReportsBulkApproveExpenseReportsResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseReportsBulkArchiveExpenseReportsResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseReportsBulkChangeStatusOfExpenseReportsResponse =
	{
		code?: number | null;
		message?: string | null;
	};

export type ZohoExpenseExpenseReportsBulkDeleteExpenseReportsResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseReportsBulkFieldUpdateExpenseReportsResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseReportsBulkForwardApprovalExpenseReportsResponse =
	{
		code?: number | null;
		message?: string | null;
	};

export type ZohoExpenseExpenseReportsBulkReimburseExpenseReportsResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseReportsBulkRejectExpenseReportsResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseReportsBulkRejectExpensesInAReportResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseReportsBulkResetSubstatusOfExpenseReportsResponse =
	{
		code?: number | null;
		message?: string | null;
	};

export type ZohoExpenseExpenseReportsBulkSubmitExpenseReportsResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseReportsBulkUnarchiveExpenseReportsResponse = {
	code?: number | null;
	message?: string | null;
};

/** Whether the User can approve request. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseReportsCanApprove = boolean;

/** Whether the user is allowed to create advance. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseReportsCanCreateAdvance = boolean;

export type ZohoExpenseExpenseReportsCancelReimbursementOfExpenseReportResponse =
	{
		code?: number | null;
		message?: string | null;
	};

/** Unique Id for the expense category. */
export type ZohoExpenseExpenseReportsCategoryId = string;

/** Name of the Expense Category. */
export type ZohoExpenseExpenseReportsCategoryName = string;

export type ZohoExpenseExpenseReportsChangeStatusOfExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
};

/** Name of the User Commented. */
export type ZohoExpenseExpenseReportsCommentedBy = string;

/** Id of the User commented. */
export type ZohoExpenseExpenseReportsCommentedById = string;

/** Comments on the report. */
export type ZohoExpenseExpenseReportsComments = string;

/** Number of Comments. */
export type ZohoExpenseExpenseReportsCommentsCount = number;

export type ZohoExpenseExpenseReportsCreateAnExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
	expense_report?: ZohoExpenseExpenseReportsExpenseReportResponse | null;
};

/** Email ID of the person who created the report. */
export type ZohoExpenseExpenseReportsCreatedByEmail = string;

/** ID of the person who created the report. */
export type ZohoExpenseExpenseReportsCreatedById = string;

/** Name of the person who created the report. */
export type ZohoExpenseExpenseReportsCreatedByName = string;

/** Date when the report was created. */
export type ZohoExpenseExpenseReportsCreatedDate = string;

/** Time when the report was created. */
export type ZohoExpenseExpenseReportsCreatedTime = string;

/** Photo Url of the person who created the report. */
export type ZohoExpenseExpenseReportsCreatorPhotoUrl = string;

/** Currency code. */
export type ZohoExpenseExpenseReportsCurrencyCode = string;

/** Unique ID for currency. */
export type ZohoExpenseExpenseReportsCurrencyId = string;

/** Custom Fields related to Expense. */
export type ZohoExpenseExpenseReportsCustomFields = Array<{
	customfield_id?: ZohoExpenseExpenseReportsCustomfieldId | null;
	label?: ZohoExpenseExpenseReportsLabel | null;
	value?: ZohoExpenseExpenseReportsValue | null;
}>;

/** Unique Id for the Customer. */
export type ZohoExpenseExpenseReportsCustomerId = string;

/** Name of the Customer. */
export type ZohoExpenseExpenseReportsCustomerName = string;

/** Unique Id for the Custom Field. */
export type ZohoExpenseExpenseReportsCustomfieldId = string;

/** Date of Expense. */
export type ZohoExpenseExpenseReportsDate = string;

/** Default Approver Id. */
export type ZohoExpenseExpenseReportsDefaultApproverId = string;

/** Default Approver Name. */
export type ZohoExpenseExpenseReportsDefaultApproverName = string;

export type ZohoExpenseExpenseReportsDeleteAnExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseReportsDeleteCommentOfExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseReportsDeleteExpenseReportAttachmentResponse = {
	code?: number | null;
	message?: string | null;
};

/** Unique Id of the department. */
export type ZohoExpenseExpenseReportsDepartmentId = string;

/** Name of the department. */
export type ZohoExpenseExpenseReportsDepartmentName = string;

/** Description of the report. */
export type ZohoExpenseExpenseReportsDescription = string;

/** Distance travelled. */
export type ZohoExpenseExpenseReportsDistance = number;

/** Unique Id for the Document. */
export type ZohoExpenseExpenseReportsDocumentId = string;

/** Details of Documents attached. */
export type ZohoExpenseExpenseReportsDocuments = Array<{
	file_name?: ZohoExpenseExpenseReportsFileName | null;
	file_size_formatted?: ZohoExpenseExpenseReportsFileSizeFormatted | null;
	attachment_order?: ZohoExpenseExpenseReportsAttachmentOrder | null;
	document_id?: ZohoExpenseExpenseReportsDocumentId | null;
}>;

/** Due date for the report. */
export type ZohoExpenseExpenseReportsDueDate = string;

/** Number of days till the due date. */
export type ZohoExpenseExpenseReportsDueDays = string;

/** Email Id of the User. */
export type ZohoExpenseExpenseReportsEmail = string;

/** EMail Ids of the User. */
export type ZohoExpenseExpenseReportsEmailIds = Array<{
	is_selected?: ZohoExpenseExpenseReportsIsSelected | null;
	email?: ZohoExpenseExpenseReportsEmail | null;
}>;

/** Employee Number. */
export type ZohoExpenseExpenseReportsEmployeeNumber = string;

/** Unique Id of reimbursement. */
export type ZohoExpenseExpenseReportsEmployeeReimbursementId = string;

/** End date of the report. */
export type ZohoExpenseExpenseReportsEndDate = string;

/** End readind of the odometer. */
export type ZohoExpenseExpenseReportsEndReading = number;

/** Type of entity. */
export type ZohoExpenseExpenseReportsEntityType = number;

/** Excess Amount. */
export type ZohoExpenseExpenseReportsExcessAmount = number;

/** Excess Applied Amount. */
export type ZohoExpenseExpenseReportsExcessAppliedAmount = number;

/** Excess Applied Amount in Base Currency. */
export type ZohoExpenseExpenseReportsExcessAppliedBcyAmount = number;

/** Excess Amount in Base Currency. */
export type ZohoExpenseExpenseReportsExcessBcyAmount = number;

/** Excess Unapplied Amount. */
export type ZohoExpenseExpenseReportsExcessUnappliedAmount = number;

/** Excess Unapplied Amount in Base Currency. */
export type ZohoExpenseExpenseReportsExcessUnappliedBcyAmount = number;

/** Exchange rate for the foreign currency. */
export type ZohoExpenseExpenseReportsExchangeRate = number;

/** Unique Id of the Expense. */
export type ZohoExpenseExpenseReportsExpenseId = string;

export type ZohoExpenseExpenseReportsExpenseReport = {
	report_id?: ZohoExpenseExpenseReportsReportId | null;
	report_name?: ZohoExpenseExpenseReportsReportName | null;
	description?: ZohoExpenseExpenseReportsDescription | null;
	report_number?: ZohoExpenseExpenseReportsReportNumber | null;
	start_date?: ZohoExpenseExpenseReportsStartDate | null;
	end_date?: ZohoExpenseExpenseReportsEndDate | null;
	due_date?: ZohoExpenseExpenseReportsDueDate | null;
	status?: ZohoExpenseExpenseReportsStatus | null;
	is_archived?: ZohoExpenseExpenseReportsIsArchived | null;
	due_days?: ZohoExpenseExpenseReportsDueDays | null;
	submitted_date?: ZohoExpenseExpenseReportsSubmittedDate | null;
	last_submitted_date?: ZohoExpenseExpenseReportsLastSubmittedDate | null;
	currency_id?: ZohoExpenseExpenseReportsCurrencyId | null;
	price_precision?: ZohoExpenseExpenseReportsPricePrecision | null;
	currency_code?: ZohoExpenseExpenseReportsCurrencyCode | null;
	approver_id?: ZohoExpenseExpenseReportsApproverId | null;
	approver_name?: ZohoExpenseExpenseReportsApproverName | null;
	approver_email?: ZohoExpenseExpenseReportsApproverEmail | null;
	approver_photo_url?: ZohoExpenseExpenseReportsApproverPhotoUrl | null;
	submitted_to_id?: ZohoExpenseExpenseReportsSubmittedToId | null;
	submitted_to_name?: ZohoExpenseExpenseReportsSubmittedToName | null;
	submitted_to_email?: ZohoExpenseExpenseReportsSubmittedToEmail | null;
	submitted_to_employee_no?: ZohoExpenseExpenseReportsSubmittedToEmployeeNo | null;
	submitted_to_department_name?: ZohoExpenseExpenseReportsSubmittedToDepartmentName | null;
	submitted_to_photo_url?: ZohoExpenseExpenseReportsSubmittedToPhotoUrl | null;
	submitted_by?: ZohoExpenseExpenseReportsSubmittedBy | null;
	submitter_name?: ZohoExpenseExpenseReportsSubmitterName | null;
	submitter_email?: ZohoExpenseExpenseReportsSubmitterEmail | null;
	submitter_photo_url?: ZohoExpenseExpenseReportsSubmitterPhotoUrl | null;
	submitter_employee_no?: ZohoExpenseExpenseReportsSubmitterEmployeeNo | null;
	submitter_department_name?: ZohoExpenseExpenseReportsSubmitterDepartmentName | null;
	total?: ZohoExpenseExpenseReportsTotal | null;
	reimbursable_total?: ZohoExpenseExpenseReportsReimbursableTotal | null;
	non_reimbursable_total?: ZohoExpenseExpenseReportsNonReimbursableTotal | null;
	created_time?: ZohoExpenseExpenseReportsCreatedTime | null;
	created_date?: ZohoExpenseExpenseReportsCreatedDate | null;
	last_modified_time?: ZohoExpenseExpenseReportsLastModifiedTime | null;
	created_by_id?: ZohoExpenseExpenseReportsCreatedById | null;
	created_by_name?: ZohoExpenseExpenseReportsCreatedByName | null;
	created_by_email?: ZohoExpenseExpenseReportsCreatedByEmail | null;
	creator_photo_url?: ZohoExpenseExpenseReportsCreatorPhotoUrl | null;
	tags?: ZohoExpenseExpenseReportsTags | null;
	expenses?: ZohoExpenseExpenseReportsExpenses | null;
	expired_expense_count?: ZohoExpenseExpenseReportsExpiredExpenseCount | null;
	reimbursable_expenses_count?: ZohoExpenseExpenseReportsReimbursableExpensesCount | null;
	non_reimbursable_expenses_count?: ZohoExpenseExpenseReportsNonReimbursableExpensesCount | null;
	custom_fields?: ZohoExpenseExpenseReportsCustomFields | null;
	uncategorized_expense_count?: ZohoExpenseExpenseReportsUncategorizedExpenseCount | null;
	policy_violated?: ZohoExpenseExpenseReportsPolicyViolated | null;
	reimbursements?: ZohoExpenseExpenseReportsReimbursements | null;
	advance_payments?: ZohoExpenseExpenseReportsAdvancePayments | null;
	is_advancepayment_allowed?: ZohoExpenseExpenseReportsIsAdvancepaymentAllowed | null;
	amount_to_be_reimbursed?: ZohoExpenseExpenseReportsAmountToBeReimbursed | null;
	remaining_reimbursement_total?: ZohoExpenseExpenseReportsRemainingReimbursementTotal | null;
	amount_to_be_refunded?: ZohoExpenseExpenseReportsAmountToBeRefunded | null;
	advance_total?: ZohoExpenseExpenseReportsAdvanceTotal | null;
	can_create_advance?: ZohoExpenseExpenseReportsCanCreateAdvance | null;
	customer_id?: ZohoExpenseExpenseReportsCustomerId | null;
	customer_name?: ZohoExpenseExpenseReportsCustomerName | null;
	project_id?: ZohoExpenseExpenseReportsProjectId | null;
	project_name?: ZohoExpenseExpenseReportsProjectName | null;
	employee_number?: ZohoExpenseExpenseReportsEmployeeNumber | null;
	department_id?: ZohoExpenseExpenseReportsDepartmentId | null;
	department_name?: ZohoExpenseExpenseReportsDepartmentName | null;
	next_approver_id?: ZohoExpenseExpenseReportsNextApproverId | null;
	next_approver_email?: ZohoExpenseExpenseReportsNextApproverEmail | null;
	next_approver_name?: ZohoExpenseExpenseReportsNextApproverName | null;
	approver_employee_no?: ZohoExpenseExpenseReportsApproverEmployeeNo | null;
	approver_department_name?: ZohoExpenseExpenseReportsApproverDepartmentName | null;
	previous_approver_id?: ZohoExpenseExpenseReportsPreviousApproverId | null;
	previous_approver_name?: ZohoExpenseExpenseReportsPreviousApproverName | null;
	previous_approver_employee_no?: ZohoExpenseExpenseReportsPreviousApproverEmployeeNo | null;
	previous_approver_department_name?: ZohoExpenseExpenseReportsPreviousApproverDepartmentName | null;
	policy_id?: ZohoExpenseExpenseReportsPolicyId | null;
	policy_name?: ZohoExpenseExpenseReportsPolicyName | null;
	unreported_expenses_count?: ZohoExpenseExpenseReportsUnreportedExpensesCount | null;
	unreported_expenses?: ZohoExpenseExpenseReportsUnreportedExpenses | null;
	users?: ZohoExpenseExpenseReportsUsers | null;
};

export type ZohoExpenseExpenseReportsExpenseReportResponse = {
	report_id?: ZohoExpenseExpenseReportsReportId | null;
	report_name?: ZohoExpenseExpenseReportsReportName | null;
	description?: ZohoExpenseExpenseReportsDescription | null;
	report_number?: ZohoExpenseExpenseReportsReportNumber | null;
	start_date?: ZohoExpenseExpenseReportsStartDate | null;
	end_date?: ZohoExpenseExpenseReportsEndDate | null;
	status?: ZohoExpenseExpenseReportsStatus | null;
	currency_id?: ZohoExpenseExpenseReportsCurrencyId | null;
	price_precision?: ZohoExpenseExpenseReportsPricePrecision | null;
	currency_code?: ZohoExpenseExpenseReportsCurrencyCode | null;
	total?: ZohoExpenseExpenseReportsTotal | null;
	reimbursable_total?: ZohoExpenseExpenseReportsReimbursableTotal | null;
	non_reimbursable_total?: ZohoExpenseExpenseReportsNonReimbursableTotal | null;
	created_time?: ZohoExpenseExpenseReportsCreatedTime | null;
	created_date?: ZohoExpenseExpenseReportsCreatedDate | null;
	created_by_id?: ZohoExpenseExpenseReportsCreatedById | null;
	created_by_name?: ZohoExpenseExpenseReportsCreatedByName | null;
	created_by_email?: ZohoExpenseExpenseReportsCreatedByEmail | null;
	tags?: ZohoExpenseExpenseReportsTags | null;
	expenses?: ZohoExpenseExpenseReportsExpenses | null;
	expired_expense_count?: ZohoExpenseExpenseReportsExpiredExpenseCount | null;
	reimbursable_expenses_count?: ZohoExpenseExpenseReportsReimbursableExpensesCount | null;
	non_reimbursable_expenses_count?: ZohoExpenseExpenseReportsNonReimbursableExpensesCount | null;
	custom_fields?: ZohoExpenseExpenseReportsCustomFields | null;
	customer_id?: ZohoExpenseExpenseReportsCustomerId | null;
	customer_name?: ZohoExpenseExpenseReportsCustomerName | null;
	project_id?: ZohoExpenseExpenseReportsProjectId | null;
	project_name?: ZohoExpenseExpenseReportsProjectName | null;
	employee_number?: ZohoExpenseExpenseReportsEmployeeNumber | null;
	department_id?: ZohoExpenseExpenseReportsDepartmentId | null;
	department_name?: ZohoExpenseExpenseReportsDepartmentName | null;
	policy_id?: ZohoExpenseExpenseReportsPolicyId | null;
	policy_name?: ZohoExpenseExpenseReportsPolicyName | null;
};

export type ZohoExpenseExpenseReportsExpenseReportReimbursed = {
	report_id?: ZohoExpenseExpenseReportsReportId | null;
	report_name?: ZohoExpenseExpenseReportsReportName | null;
	description?: ZohoExpenseExpenseReportsDescription | null;
	report_number?: ZohoExpenseExpenseReportsReportNumber | null;
	start_date?: ZohoExpenseExpenseReportsStartDate | null;
	end_date?: ZohoExpenseExpenseReportsEndDate | null;
	due_date?: ZohoExpenseExpenseReportsDueDate | null;
	status?: ZohoExpenseExpenseReportsStatus | null;
	is_archived?: ZohoExpenseExpenseReportsIsArchived | null;
	due_days?: ZohoExpenseExpenseReportsDueDays | null;
	submitted_date?: ZohoExpenseExpenseReportsSubmittedDate | null;
	last_submitted_date?: ZohoExpenseExpenseReportsLastSubmittedDate | null;
	currency_id?: ZohoExpenseExpenseReportsCurrencyId | null;
	price_precision?: ZohoExpenseExpenseReportsPricePrecision | null;
	currency_code?: ZohoExpenseExpenseReportsCurrencyCode | null;
	approver_id?: ZohoExpenseExpenseReportsApproverId | null;
	approver_name?: ZohoExpenseExpenseReportsApproverName | null;
	approver_email?: ZohoExpenseExpenseReportsApproverEmail | null;
	approver_photo_url?: ZohoExpenseExpenseReportsApproverPhotoUrl | null;
	submitted_to_id?: ZohoExpenseExpenseReportsSubmittedToId | null;
	submitted_to_name?: ZohoExpenseExpenseReportsSubmittedToName | null;
	submitted_to_email?: ZohoExpenseExpenseReportsSubmittedToEmail | null;
	submitted_to_employee_no?: ZohoExpenseExpenseReportsSubmittedToEmployeeNo | null;
	submitted_to_department_name?: ZohoExpenseExpenseReportsSubmittedToDepartmentName | null;
	submitted_to_photo_url?: ZohoExpenseExpenseReportsSubmittedToPhotoUrl | null;
	submitted_by?: ZohoExpenseExpenseReportsSubmittedBy | null;
	submitter_name?: ZohoExpenseExpenseReportsSubmitterName | null;
	submitter_email?: ZohoExpenseExpenseReportsSubmitterEmail | null;
	submitter_photo_url?: ZohoExpenseExpenseReportsSubmitterPhotoUrl | null;
	submitter_employee_no?: ZohoExpenseExpenseReportsSubmitterEmployeeNo | null;
	submitter_department_name?: ZohoExpenseExpenseReportsSubmitterDepartmentName | null;
	total?: ZohoExpenseExpenseReportsTotal | null;
	reimbursable_total?: ZohoExpenseExpenseReportsReimbursableTotal | null;
	non_reimbursable_total?: ZohoExpenseExpenseReportsNonReimbursableTotal | null;
	created_time?: ZohoExpenseExpenseReportsCreatedTime | null;
	created_date?: ZohoExpenseExpenseReportsCreatedDate | null;
	last_modified_time?: ZohoExpenseExpenseReportsLastModifiedTime | null;
	created_by_id?: ZohoExpenseExpenseReportsCreatedById | null;
	created_by_name?: ZohoExpenseExpenseReportsCreatedByName | null;
	created_by_email?: ZohoExpenseExpenseReportsCreatedByEmail | null;
	creator_photo_url?: ZohoExpenseExpenseReportsCreatorPhotoUrl | null;
	expenses?: ZohoExpenseExpenseReportsExpenses | null;
	expired_expense_count?: ZohoExpenseExpenseReportsExpiredExpenseCount | null;
	reimbursable_expenses_count?: ZohoExpenseExpenseReportsReimbursableExpensesCount | null;
	non_reimbursable_expenses_count?: ZohoExpenseExpenseReportsNonReimbursableExpensesCount | null;
	custom_fields?: ZohoExpenseExpenseReportsCustomFields | null;
	uncategorized_expense_count?: ZohoExpenseExpenseReportsUncategorizedExpenseCount | null;
	policy_violated?: ZohoExpenseExpenseReportsPolicyViolated | null;
	reimbursements?: ZohoExpenseExpenseReportsReimbursements | null;
	advance_payments?: ZohoExpenseExpenseReportsAdvancePayments | null;
	is_advancepayment_allowed?: ZohoExpenseExpenseReportsIsAdvancepaymentAllowed | null;
	amount_to_be_reimbursed?: ZohoExpenseExpenseReportsAmountToBeReimbursed | null;
	remaining_reimbursement_total?: ZohoExpenseExpenseReportsRemainingReimbursementTotal | null;
	amount_to_be_refunded?: ZohoExpenseExpenseReportsAmountToBeRefunded | null;
	advance_total?: ZohoExpenseExpenseReportsAdvanceTotal | null;
	can_create_advance?: ZohoExpenseExpenseReportsCanCreateAdvance | null;
	customer_id?: ZohoExpenseExpenseReportsCustomerId | null;
	customer_name?: ZohoExpenseExpenseReportsCustomerName | null;
	project_id?: ZohoExpenseExpenseReportsProjectId | null;
	project_name?: ZohoExpenseExpenseReportsProjectName | null;
	employee_number?: ZohoExpenseExpenseReportsEmployeeNumber | null;
	department_id?: ZohoExpenseExpenseReportsDepartmentId | null;
	department_name?: ZohoExpenseExpenseReportsDepartmentName | null;
	next_approver_id?: ZohoExpenseExpenseReportsNextApproverId | null;
	next_approver_email?: ZohoExpenseExpenseReportsNextApproverEmail | null;
	next_approver_name?: ZohoExpenseExpenseReportsNextApproverName | null;
	approver_employee_no?: ZohoExpenseExpenseReportsApproverEmployeeNo | null;
	approver_department_name?: ZohoExpenseExpenseReportsApproverDepartmentName | null;
	previous_approver_id?: ZohoExpenseExpenseReportsPreviousApproverId | null;
	previous_approver_name?: ZohoExpenseExpenseReportsPreviousApproverName | null;
	previous_approver_employee_no?: ZohoExpenseExpenseReportsPreviousApproverEmployeeNo | null;
	previous_approver_department_name?: ZohoExpenseExpenseReportsPreviousApproverDepartmentName | null;
	policy_id?: ZohoExpenseExpenseReportsPolicyId | null;
	policy_name?: ZohoExpenseExpenseReportsPolicyName | null;
};

/** Type of Expense. */
export type ZohoExpenseExpenseReportsExpenseType = string;

/** Expenses associated with User. */
export type ZohoExpenseExpenseReportsExpenses = Array<{
	date?: ZohoExpenseExpenseReportsDate | null;
	receipt_name?: ZohoExpenseExpenseReportsReceiptName | null;
	tax_amount?: ZohoExpenseExpenseReportsTaxAmount | null;
	start_reading?: ZohoExpenseExpenseReportsStartReading | null;
	category_name?: ZohoExpenseExpenseReportsCategoryName | null;
	line_item_count?: ZohoExpenseExpenseReportsLineItemCount | null;
	paid_through_account_id?: ZohoExpenseExpenseReportsPaidThroughAccountId | null;
	documents?: ZohoExpenseExpenseReportsDocuments | null;
	project_name?: ZohoExpenseExpenseReportsProjectName | null;
	per_diem_rate?: ZohoExpenseExpenseReportsPerDiemRate | null;
	per_diem_days?: ZohoExpenseExpenseReportsPerDiemDays | null;
	project_id?: ZohoExpenseExpenseReportsProjectId | null;
	mileage_rate?: ZohoExpenseExpenseReportsMileageRate | null;
	order?: ZohoExpenseExpenseReportsOrder | null;
	expense_type?: ZohoExpenseExpenseReportsExpenseType | null;
	exchange_rate?: ZohoExpenseExpenseReportsExchangeRate | null;
	is_inclusive_tax?: ZohoExpenseExpenseReportsIsInclusiveTax | null;
	custom_fields?: ZohoExpenseExpenseReportsCustomFields | null;
	attendees?: ZohoExpenseExpenseReportsAttendees | null;
	per_diem_name?: ZohoExpenseExpenseReportsPerDiemName | null;
	merchant_name?: ZohoExpenseExpenseReportsMerchantName | null;
	transaction_description?: ZohoExpenseExpenseReportsTransactionDescription | null;
	reference_number?: ZohoExpenseExpenseReportsReferenceNumber | null;
	tax_id?: ZohoExpenseExpenseReportsTaxId | null;
	is_personal?: ZohoExpenseExpenseReportsIsPersonal | null;
	due_days?: ZohoExpenseExpenseReportsDueDays | null;
	comments_count?: ZohoExpenseExpenseReportsCommentsCount | null;
	distance?: ZohoExpenseExpenseReportsDistance | null;
	policy_id?: ZohoExpenseExpenseReportsPolicyId | null;
	description?: ZohoExpenseExpenseReportsDescription | null;
	merchant_id?: ZohoExpenseExpenseReportsMerchantId | null;
	currency_code?: ZohoExpenseExpenseReportsCurrencyCode | null;
	end_reading?: ZohoExpenseExpenseReportsEndReading | null;
	bcy_total?: ZohoExpenseExpenseReportsBcyTotal | null;
	total?: ZohoExpenseExpenseReportsTotal | null;
	category_id?: ZohoExpenseExpenseReportsCategoryId | null;
	receipt_type?: ZohoExpenseExpenseReportsReceiptType | null;
	maximum_allowed_amount?: ZohoExpenseExpenseReportsMaximumAllowedAmount | null;
	is_uncategorized?: ZohoExpenseExpenseReportsIsUncategorized | null;
	is_mandatory_fields_missing?: ZohoExpenseExpenseReportsIsMandatoryFieldsMissing | null;
	paid_through_account_name?: ZohoExpenseExpenseReportsPaidThroughAccountName | null;
	amount?: ZohoExpenseExpenseReportsAmount | null;
	payment_mode?: ZohoExpenseExpenseReportsPaymentMode | null;
	last_modified_time?: ZohoExpenseExpenseReportsLastModifiedTime | null;
	per_diem_id?: ZohoExpenseExpenseReportsPerDiemId | null;
	tax_name?: ZohoExpenseExpenseReportsTaxName | null;
	bcy_tax_amount?: ZohoExpenseExpenseReportsBcyTaxAmount | null;
	vehicle_type?: ZohoExpenseExpenseReportsVehicleType | null;
	is_billable?: ZohoExpenseExpenseReportsIsBillable | null;
	mileage_unit?: ZohoExpenseExpenseReportsMileageUnit | null;
	is_expired?: ZohoExpenseExpenseReportsIsExpired | null;
	receipt_required_amount?: ZohoExpenseExpenseReportsReceiptRequiredAmount | null;
	is_reimbursable?: ZohoExpenseExpenseReportsIsReimbursable | null;
	expired_by?: ZohoExpenseExpenseReportsExpiredBy | null;
	tax_percentage?: ZohoExpenseExpenseReportsTaxPercentage | null;
	location?: ZohoExpenseExpenseReportsLocation | null;
	customer_name?: ZohoExpenseExpenseReportsCustomerName | null;
	customer_id?: ZohoExpenseExpenseReportsCustomerId | null;
	expense_id?: ZohoExpenseExpenseReportsExpenseId | null;
	currency_id?: ZohoExpenseExpenseReportsCurrencyId | null;
}>;

/** No. of days since the expense has expired. */
export type ZohoExpenseExpenseReportsExpiredBy = string;

/** Number of expenses expired. */
export type ZohoExpenseExpenseReportsExpiredExpenseCount = number;

export type ZohoExpenseExpenseReportsExportExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
	/** Identifier of the export job, used to poll status. */
	export_id?: string | null;
};

/** Name of the Document. */
export type ZohoExpenseExpenseReportsFileName = string;

/** Formatted value of File Size. */
export type ZohoExpenseExpenseReportsFileSizeFormatted = string;

export type ZohoExpenseExpenseReportsForwardApprovalOfAnExpenseReportResponse =
	{
		code?: number | null;
		message?: string | null;
	};

export type ZohoExpenseExpenseReportsGetExpenseReportBudgetSummaryResponse = {
	code?: number | null;
	message?: string | null;
	/** Budget vs. actual summary for the report. */
	budget_summary?: {
		budget_amount?: number | null;
		actual_amount?: number | null;
		variance?: number | null;
	} | null;
};

export type ZohoExpenseExpenseReportsGetExpenseReportReimbursementResponse = {
	code?: number | null;
	message?: string | null;
	/** Reimbursement details for the report. */
	reimbursement?: {
		reimbursement_id?: string | null;
		status?: string | null;
		amount?: number | null;
		reimbursed_date?: string | null;
	} | null;
};

/** Whether the Advance Payment is allowed. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseReportsIsAdvancepaymentAllowed = boolean;

/** Whether the report is archived. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseReportsIsArchived = boolean;

/** Whether the expense is a billable expense. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseReportsIsBillable = boolean;

/** Whether the User is a Current User. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseReportsIsCurrentUser = boolean;

/** Whether the expense is expired. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseReportsIsExpired = boolean;

/** Whether the Expense is inclusive of tax. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseReportsIsInclusiveTax = boolean;

/** Whether the mandatory fields are missing. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseReportsIsMandatoryFieldsMissing = boolean;

/** Whether the expense is personal. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseReportsIsPersonal = boolean;

/** Whether the expense is reimbursable. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseReportsIsReimbursable = boolean;

/** Whether the EMail Id is selected. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseReportsIsSelected = boolean;

/** Whether the expense is Uncategorized. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseReportsIsUncategorized = boolean;

/** Label of the Custom Field. */
export type ZohoExpenseExpenseReportsLabel = string;

/** Time when the report was last modified. */
export type ZohoExpenseExpenseReportsLastModifiedTime = string;

/** Date of previous submission. */
export type ZohoExpenseExpenseReportsLastSubmittedDate = string;

/** Number of Line Items. */
export type ZohoExpenseExpenseReportsLineItemCount = number;

export type ZohoExpenseExpenseReportsListOfAllExpenseReportsResponse = {
	code?: number | null;
	message?: string | null;
	expense_reports?: Array<{
		report_id?: ZohoExpenseExpenseReportsReportId | null;
		report_name?: ZohoExpenseExpenseReportsReportName | null;
		description?: ZohoExpenseExpenseReportsDescription | null;
		report_number?: ZohoExpenseExpenseReportsReportNumber | null;
		start_date?: ZohoExpenseExpenseReportsStartDate | null;
		end_date?: ZohoExpenseExpenseReportsEndDate | null;
		status?: ZohoExpenseExpenseReportsStatus | null;
		is_archived?: ZohoExpenseExpenseReportsIsArchived | null;
		due_date?: ZohoExpenseExpenseReportsDueDate | null;
		submitted_date?: ZohoExpenseExpenseReportsSubmittedDate | null;
		approved_date?: ZohoExpenseExpenseReportsApprovedDate | null;
		last_submitted_date?: ZohoExpenseExpenseReportsLastSubmittedDate | null;
		currency_id?: ZohoExpenseExpenseReportsCurrencyId | null;
		currency_code?: ZohoExpenseExpenseReportsCurrencyCode | null;
		approver_id?: ZohoExpenseExpenseReportsApproverId | null;
		approver_name?: ZohoExpenseExpenseReportsApproverName | null;
		approver_email?: ZohoExpenseExpenseReportsApproverEmail | null;
		submitted_to_id?: ZohoExpenseExpenseReportsSubmittedToId | null;
		submitted_to_name?: ZohoExpenseExpenseReportsSubmittedToName | null;
		submitted_to_email?: ZohoExpenseExpenseReportsSubmittedToEmail | null;
		submitter_email?: ZohoExpenseExpenseReportsSubmitterEmail | null;
		submitted_by?: ZohoExpenseExpenseReportsSubmittedBy | null;
		submitter_name?: ZohoExpenseExpenseReportsSubmitterName | null;
		total?: ZohoExpenseExpenseReportsTotal | null;
		reimbursable_total?: ZohoExpenseExpenseReportsReimbursableTotal | null;
		reimbursement_date?: ZohoExpenseExpenseReportsReimbursementDate | null;
		non_reimbursable_total?: ZohoExpenseExpenseReportsNonReimbursableTotal | null;
		created_time?: ZohoExpenseExpenseReportsCreatedTime | null;
		last_modified_time?: ZohoExpenseExpenseReportsLastModifiedTime | null;
		created_by_id?: ZohoExpenseExpenseReportsCreatedById | null;
		created_by_name?: ZohoExpenseExpenseReportsCreatedByName | null;
		comments_count?: ZohoExpenseExpenseReportsCommentsCount | null;
		policy_violated?: ZohoExpenseExpenseReportsPolicyViolated | null;
		uncategorized_expense_count?: ZohoExpenseExpenseReportsUncategorizedExpenseCount | null;
		customer_id?: ZohoExpenseExpenseReportsCustomerId | null;
		custom_fields?: ZohoExpenseExpenseReportsCustomFields | null;
		project_id?: ZohoExpenseExpenseReportsProjectId | null;
		customer_name?: ZohoExpenseExpenseReportsCustomerName | null;
		project_name?: ZohoExpenseExpenseReportsProjectName | null;
		policy_id?: ZohoExpenseExpenseReportsPolicyId | null;
		policy_name?: ZohoExpenseExpenseReportsPolicyName | null;
		due_days?: ZohoExpenseExpenseReportsDueDays | null;
	}> | null;
};

/** Location. */
export type ZohoExpenseExpenseReportsLocation = string;

/** Maximum allowed expense amount. */
export type ZohoExpenseExpenseReportsMaximumAllowedAmount = number;

/** Unique Id for Merchant. */
export type ZohoExpenseExpenseReportsMerchantId = string;

/** Name of the merchant. */
export type ZohoExpenseExpenseReportsMerchantName = string;

/** Rate for mileage. */
export type ZohoExpenseExpenseReportsMileageRate = number;

/** Mileage type. Possible values can be <code>non_mileage</code> or <code>manual</code> or <code>odometer</code> or <code>gps</code> or <code>imaps</code> or <code>gmaps</code> or <code>wmaps</code>. */
export type ZohoExpenseExpenseReportsMileageType = string;

/** Unit of mileage. Can be <code>km</code> or <code>mile</code>. */
export type ZohoExpenseExpenseReportsMileageUnit = string;

/** Name of the User. */
export type ZohoExpenseExpenseReportsName = string;

/** Email Id of Next Approver. */
export type ZohoExpenseExpenseReportsNextApproverEmail = string;

/** Id of the Next Approver. */
export type ZohoExpenseExpenseReportsNextApproverId = string;

/** Name of the Next Approver. */
export type ZohoExpenseExpenseReportsNextApproverName = string;

/** Number of expenses that cannot be reimbursed. */
export type ZohoExpenseExpenseReportsNonReimbursableExpensesCount = number;

/** Non reimbursable total. */
export type ZohoExpenseExpenseReportsNonReimbursableTotal = number;

/** Notes on Reimbursement. */
export type ZohoExpenseExpenseReportsNotes = string;

/** Order of the expense in Report. */
export type ZohoExpenseExpenseReportsOrder = number;

/** Unique ID for the paid through account. */
export type ZohoExpenseExpenseReportsPaidThroughAccountId = string;

/** Name of the paid through account. */
export type ZohoExpenseExpenseReportsPaidThroughAccountName = string;

/** Mode of payment for the expense. */
export type ZohoExpenseExpenseReportsPaymentMode = string;

/** Number of Days for Diem. */
export type ZohoExpenseExpenseReportsPerDiemDays = number;

/** Unique Id for Per Diem. */
export type ZohoExpenseExpenseReportsPerDiemId = string;

/** Name of the Per Diem. */
export type ZohoExpenseExpenseReportsPerDiemName = string;

/** Rate per Diem. */
export type ZohoExpenseExpenseReportsPerDiemRate = number;

/** Url of the Photo */
export type ZohoExpenseExpenseReportsPhotoUrl = string;

/** Unique Id for the Policy. */
export type ZohoExpenseExpenseReportsPolicyId = string;

/** Name of the Policy. */
export type ZohoExpenseExpenseReportsPolicyName = string;

/** Whether expense policies are violated. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpenseReportsPolicyViolated = boolean;

/** Department Name of the Previous Approver. */
export type ZohoExpenseExpenseReportsPreviousApproverDepartmentName = string;

/** Email Id of the Previous Approver. */
export type ZohoExpenseExpenseReportsPreviousApproverEmail = string;

/** Employee Number of the Previous Approver. */
export type ZohoExpenseExpenseReportsPreviousApproverEmployeeNo = string;

/** Id of the Previous Approver. */
export type ZohoExpenseExpenseReportsPreviousApproverId = string;

/** Name of the Previous Approver. */
export type ZohoExpenseExpenseReportsPreviousApproverName = string;

/** Previous status of report. */
export type ZohoExpenseExpenseReportsPreviousStatus = string;

/** Precise amount upto n decimal points. */
export type ZohoExpenseExpenseReportsPricePrecision = number;

/** Unique ID for project. */
export type ZohoExpenseExpenseReportsProjectId = string;

/** Name of the project. */
export type ZohoExpenseExpenseReportsProjectName = string;

/** Receipt Name */
export type ZohoExpenseExpenseReportsReceiptName = string;

/** Required Amount for Receipt. */
export type ZohoExpenseExpenseReportsReceiptRequiredAmount = number;

/** Type of receipt. */
export type ZohoExpenseExpenseReportsReceiptType = string;

/** Reference Number */
export type ZohoExpenseExpenseReportsReferenceNumber = string;

/** Number of expenses that can be reimbursed. */
export type ZohoExpenseExpenseReportsReimbursableExpensesCount = number;

/** Reimbursable amount. */
export type ZohoExpenseExpenseReportsReimbursableTotal = number;

export type ZohoExpenseExpenseReportsReimburseAnExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
	expense_report_reimbursed?: ZohoExpenseExpenseReportsExpenseReportReimbursed | null;
};

/** Date of Reimbursement. */
export type ZohoExpenseExpenseReportsReimbursementDate = string;

/** Entity Id of reimbursement. */
export type ZohoExpenseExpenseReportsReimbursementEntityId = string;

/** Reimbursements made for the report. */
export type ZohoExpenseExpenseReportsReimbursements = Array<{
	employee_reimbursement_id?: ZohoExpenseExpenseReportsEmployeeReimbursementId | null;
	date?: ZohoExpenseExpenseReportsDate | null;
	amount?: ZohoExpenseExpenseReportsAmount | null;
	entity_type?: ZohoExpenseExpenseReportsEntityType | null;
	bcy_amount?: ZohoExpenseExpenseReportsBcyAmount | null;
	notes?: ZohoExpenseExpenseReportsNotes | null;
	currency_code?: ZohoExpenseExpenseReportsCurrencyCode | null;
	currency_id?: ZohoExpenseExpenseReportsCurrencyId | null;
}>;

export type ZohoExpenseExpenseReportsRejectAnExpenseInAReportResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpenseReportsRejectAnExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
};

/** Remaining reimbursement amount. */
export type ZohoExpenseExpenseReportsRemainingReimbursementTotal = number;

export type ZohoExpenseExpenseReportsRemoveAdvancePaymentFromExpenseReportResponse =
	{
		code?: number | null;
		message?: string | null;
	};

export type ZohoExpenseExpenseReportsRemoveExpensesFromExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
};

/** Unique ID for report generated by the server . This is used as identifier. */
export type ZohoExpenseExpenseReportsReportId = string;

/** Name of the report. */
export type ZohoExpenseExpenseReportsReportName = string;

/** Report Number. */
export type ZohoExpenseExpenseReportsReportNumber = string;

export type ZohoExpenseExpenseReportsRetrieveDetailsOfAnExpenseReportResponse =
	{
		code?: number | null;
		message?: string | null;
		expense_report?: ZohoExpenseExpenseReportsExpenseReport | null;
	};

export type ZohoExpenseExpenseReportsReuploadExpenseReportAttachmentResponse = {
	code?: number | null;
	message?: string | null;
};

/** unique Id of the User Role. */
export type ZohoExpenseExpenseReportsRoleId = string;

export type ZohoExpenseExpenseReportsShareAnExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
};

/** Start date of the report. */
export type ZohoExpenseExpenseReportsStartDate = string;

/** Start reading of the odometer. */
export type ZohoExpenseExpenseReportsStartReading = string;

/** Status of the report. Possible values can be <code>draft</code> or <code>submitted</code> or <code>approved</code> or <code>rejected</code> or <code>reimbursed</code> or <code>recalled</code>. */
export type ZohoExpenseExpenseReportsStatus = string;

/** Maximum amount for submission. */
export type ZohoExpenseExpenseReportsSubmissionAmountLimit = number;

export type ZohoExpenseExpenseReportsSubmitAReportResponse = {
	code?: number | null;
	message?: string | null;
};

/** Unique ID of the submitter. */
export type ZohoExpenseExpenseReportsSubmittedBy = string;

/** Date of report submission. */
export type ZohoExpenseExpenseReportsSubmittedDate = string;

/** Department Name of the person to whom the report was submitted first. */
export type ZohoExpenseExpenseReportsSubmittedToDepartmentName = string;

/** Email ID of the person to whom the report was submitted first. */
export type ZohoExpenseExpenseReportsSubmittedToEmail = string;

/** Employee Number of the person to whom the report was submitted first. */
export type ZohoExpenseExpenseReportsSubmittedToEmployeeNo = string;

/** ID of the person to whom the report was submitted first. */
export type ZohoExpenseExpenseReportsSubmittedToId = string;

/** Name of the person to whom the report was submitted first. */
export type ZohoExpenseExpenseReportsSubmittedToName = string;

/** Photo Url of the person to whom the report was submitted first. */
export type ZohoExpenseExpenseReportsSubmittedToPhotoUrl = string;

/** Department Name of the submitter. */
export type ZohoExpenseExpenseReportsSubmitterDepartmentName = string;

/** Email ID of the submitter. */
export type ZohoExpenseExpenseReportsSubmitterEmail = string;

/** Employee Number of the submitter. */
export type ZohoExpenseExpenseReportsSubmitterEmployeeNo = string;

/** Name of the submitter. */
export type ZohoExpenseExpenseReportsSubmitterName = string;

/** Photo Url of the submitter. */
export type ZohoExpenseExpenseReportsSubmitterPhotoUrl = string;

/** Unique ID for Tag generated by the server. */
export type ZohoExpenseExpenseReportsTagId = string;

/** Name of the Tag. */
export type ZohoExpenseExpenseReportsTagName = string;

/** Unique ID for Tag option generated by the server. */
export type ZohoExpenseExpenseReportsTagOptionId = string;

/** Name of the Tag Option. */
export type ZohoExpenseExpenseReportsTagOptionName = string;

/** Tags associated with the Report. */
export type ZohoExpenseExpenseReportsTags = Array<{
	tag_id?: ZohoExpenseExpenseReportsTagId | null;
	tag_name?: ZohoExpenseExpenseReportsTagName | null;
	tag_option_id?: ZohoExpenseExpenseReportsTagOptionId | null;
	tag_option_name?: ZohoExpenseExpenseReportsTagOptionName | null;
}>;

export type ZohoExpenseExpenseReportsTakebackAnExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
};

/** Tax amount. */
export type ZohoExpenseExpenseReportsTaxAmount = number;

/** Unique Id for the tax. */
export type ZohoExpenseExpenseReportsTaxId = string;

/** Name of the tax. */
export type ZohoExpenseExpenseReportsTaxName = string;

/** Percentage of Tax. */
export type ZohoExpenseExpenseReportsTaxPercentage = number;

/** Time of approval. */
export type ZohoExpenseExpenseReportsTime = string;

/** Total amount. */
export type ZohoExpenseExpenseReportsTotal = number;

/** Decription for Transaction. */
export type ZohoExpenseExpenseReportsTransactionDescription = string;

/** Type of the Approval History. */
export type ZohoExpenseExpenseReportsType = string;

export type ZohoExpenseExpenseReportsUnarchiveAnExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
};

/** Number of uncategorised expenses. */
export type ZohoExpenseExpenseReportsUncategorizedExpenseCount = number;

/** Details of Unreported expenses. */
export type ZohoExpenseExpenseReportsUnreportedExpenses = Array<{
	expense_id?: ZohoExpenseExpenseReportsExpenseId | null;
	date?: ZohoExpenseExpenseReportsDate | null;
	category_id?: ZohoExpenseExpenseReportsCategoryId | null;
	category_name?: ZohoExpenseExpenseReportsCategoryName | null;
	total?: ZohoExpenseExpenseReportsTotal | null;
	paid_through_account_id?: ZohoExpenseExpenseReportsPaidThroughAccountId | null;
	paid_through_account_name?: ZohoExpenseExpenseReportsPaidThroughAccountName | null;
	bcy_total?: ZohoExpenseExpenseReportsBcyTotal | null;
	currency_code?: ZohoExpenseExpenseReportsCurrencyCode | null;
	currency_id?: ZohoExpenseExpenseReportsCurrencyId | null;
	receipt_name?: ZohoExpenseExpenseReportsReceiptName | null;
	is_billable?: ZohoExpenseExpenseReportsIsBillable | null;
	customer_id?: ZohoExpenseExpenseReportsCustomerId | null;
	customer_name?: ZohoExpenseExpenseReportsCustomerName | null;
	project_id?: ZohoExpenseExpenseReportsProjectId | null;
	project_name?: ZohoExpenseExpenseReportsProjectName | null;
	is_reimbursable?: ZohoExpenseExpenseReportsIsReimbursable | null;
	merchant_id?: ZohoExpenseExpenseReportsMerchantId | null;
	merchant_name?: ZohoExpenseExpenseReportsMerchantName | null;
	distance?: ZohoExpenseExpenseReportsDistance | null;
	mileage_rate?: ZohoExpenseExpenseReportsMileageRate | null;
	mileage_unit?: ZohoExpenseExpenseReportsMileageUnit | null;
	mileage_type?: ZohoExpenseExpenseReportsMileageType | null;
	start_reading?: ZohoExpenseExpenseReportsStartReading | null;
	end_reading?: ZohoExpenseExpenseReportsEndReading | null;
	receipt_type?: ZohoExpenseExpenseReportsReceiptType | null;
	documents?: ZohoExpenseExpenseReportsDocuments | null;
	exchange_rate?: ZohoExpenseExpenseReportsExchangeRate | null;
	is_uncategorized?: ZohoExpenseExpenseReportsIsUncategorized | null;
	due_days?: ZohoExpenseExpenseReportsDueDays | null;
	expired_by?: ZohoExpenseExpenseReportsExpiredBy | null;
	is_expired?: ZohoExpenseExpenseReportsIsExpired | null;
	payment_mode?: ZohoExpenseExpenseReportsPaymentMode | null;
	transaction_description?: ZohoExpenseExpenseReportsTransactionDescription | null;
}>;

/** Number of Unreported expenses. */
export type ZohoExpenseExpenseReportsUnreportedExpensesCount = number;

export type ZohoExpenseExpenseReportsUpdateAnExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
	expense_report?: {
		report_id?: ZohoExpenseExpenseReportsReportId | null;
		report_name?: ZohoExpenseExpenseReportsReportName | null;
		description?: ZohoExpenseExpenseReportsDescription | null;
		report_number?: ZohoExpenseExpenseReportsReportNumber | null;
		start_date?: ZohoExpenseExpenseReportsStartDate | null;
		end_date?: ZohoExpenseExpenseReportsEndDate | null;
		status?: ZohoExpenseExpenseReportsStatus | null;
		currency_id?: ZohoExpenseExpenseReportsCurrencyId | null;
		price_precision?: ZohoExpenseExpenseReportsPricePrecision | null;
		currency_code?: ZohoExpenseExpenseReportsCurrencyCode | null;
		total?: ZohoExpenseExpenseReportsTotal | null;
		reimbursable_total?: ZohoExpenseExpenseReportsReimbursableTotal | null;
		non_reimbursable_total?: ZohoExpenseExpenseReportsNonReimbursableTotal | null;
		created_time?: ZohoExpenseExpenseReportsCreatedTime | null;
		created_date?: ZohoExpenseExpenseReportsCreatedDate | null;
		created_by_id?: ZohoExpenseExpenseReportsCreatedById | null;
		created_by_name?: ZohoExpenseExpenseReportsCreatedByName | null;
		created_by_email?: ZohoExpenseExpenseReportsCreatedByEmail | null;
		last_modified_time?: ZohoExpenseExpenseReportsLastModifiedTime | null;
		tags?: ZohoExpenseExpenseReportsTags | null;
		expenses?: ZohoExpenseExpenseReportsExpenses | null;
		expired_expense_count?: ZohoExpenseExpenseReportsExpiredExpenseCount | null;
		reimbursable_expenses_count?: ZohoExpenseExpenseReportsReimbursableExpensesCount | null;
		non_reimbursable_expenses_count?: ZohoExpenseExpenseReportsNonReimbursableExpensesCount | null;
		custom_fields?: ZohoExpenseExpenseReportsCustomFields | null;
		customer_id?: ZohoExpenseExpenseReportsCustomerId | null;
		customer_name?: ZohoExpenseExpenseReportsCustomerName | null;
		project_id?: ZohoExpenseExpenseReportsProjectId | null;
		project_name?: ZohoExpenseExpenseReportsProjectName | null;
		employee_number?: ZohoExpenseExpenseReportsEmployeeNumber | null;
		department_id?: ZohoExpenseExpenseReportsDepartmentId | null;
		department_name?: ZohoExpenseExpenseReportsDepartmentName | null;
		policy_id?: ZohoExpenseExpenseReportsPolicyId | null;
		policy_name?: ZohoExpenseExpenseReportsPolicyName | null;
	} | null;
};

export type ZohoExpenseExpenseReportsUploadExpenseReportAttachmentResponse = {
	code?: number | null;
	message?: string | null;
};

/** Unique Id of User. */
export type ZohoExpenseExpenseReportsUserId = string;

/** Role of the User. */
export type ZohoExpenseExpenseReportsUserRole = string;

/** Details of Users. */
export type ZohoExpenseExpenseReportsUsers = Array<{
	user_id?: ZohoExpenseExpenseReportsUserId | null;
	role_id?: ZohoExpenseExpenseReportsRoleId | null;
	name?: ZohoExpenseExpenseReportsName | null;
	email?: ZohoExpenseExpenseReportsEmail | null;
	default_approver_id?: ZohoExpenseExpenseReportsDefaultApproverId | null;
	default_approver_name?: ZohoExpenseExpenseReportsDefaultApproverName | null;
	user_role?: ZohoExpenseExpenseReportsUserRole | null;
	can_approve?: ZohoExpenseExpenseReportsCanApprove | null;
	is_current_user?: ZohoExpenseExpenseReportsIsCurrentUser | null;
	email_ids?: ZohoExpenseExpenseReportsEmailIds | null;
	status?: ZohoExpenseExpenseReportsStatus | null;
	photo_url?: ZohoExpenseExpenseReportsPhotoUrl | null;
	approves_to_id?: ZohoExpenseExpenseReportsApprovesToId | null;
	approves_to_name?: ZohoExpenseExpenseReportsApprovesToName | null;
	submission_amount_limit?: ZohoExpenseExpenseReportsSubmissionAmountLimit | null;
	approval_amount_limit?: ZohoExpenseExpenseReportsApprovalAmountLimit | null;
	created_time?: ZohoExpenseExpenseReportsCreatedTime | null;
	last_modified_time?: ZohoExpenseExpenseReportsLastModifiedTime | null;
	policy_id?: ZohoExpenseExpenseReportsPolicyId | null;
	policy_name?: ZohoExpenseExpenseReportsPolicyName | null;
}>;

export type ZohoExpenseExpenseReportsValidateAnExpenseReportResponse = {
	code?: number | null;
	message?: string | null;
	/** Indicates whether the report is ready to be submitted. */
	is_valid?: boolean | null;
	/** List of policy violations or warnings that would block submission. */
	violations?: Array<{
		expense_id?: string | null;
		violation_type?: string | null;
		message?: string | null;
	}> | null;
};

/** Value of the Custom Field. */
export type ZohoExpenseExpenseReportsValue = string;

/** Type of Vehicle. */
export type ZohoExpenseExpenseReportsVehicleType = string;

export type ZohoExpenseExpensesAddExpenseCommentResponse = {
	code?: number | null;
	message?: string | null;
	comment?: {
		comment_id?: ZohoExpenseExpensesCommentId | null;
		expense_id?: ZohoExpenseExpensesExpenseId | null;
		description?: ZohoExpenseExpensesDescription | null;
		commented_by_id?: ZohoExpenseExpensesCommentedById | null;
		commented_by?: ZohoExpenseExpensesCommentedBy | null;
		date?: ZohoExpenseExpensesCommentDate | null;
		time?: ZohoExpenseExpensesCommentTime | null;
	} | null;
};

/** Amount. */
export type ZohoExpenseExpensesAmount = number;

export type ZohoExpenseExpensesAssociateExpenseTagsResponse = {
	code?: number | null;
	message?: string | null;
};

/** Order of the attached receipt. */
export type ZohoExpenseExpensesAttachmentOrder = number;

/** Unique ID for the attendee. */
export type ZohoExpenseExpensesAttendeeId = string;

/** Attendees for the expense. */
export type ZohoExpenseExpensesAttendees = Array<{
	attendee_id?: ZohoExpenseExpensesAttendeeId | null;
	user_id?: ZohoExpenseExpensesUserId | null;
	department_id?: ZohoExpenseExpensesDepartmentId | null;
	department_name?: ZohoExpenseExpensesDepartmentName | null;
	name?: ZohoExpenseExpensesName | null;
	employee_number?: ZohoExpenseExpensesEmployeeNumber | null;
	customer_id?: ZohoExpenseExpensesCustomerId | null;
	email?: ZohoExpenseExpensesEmail | null;
}>;

/** Sub total in base currency. */
export type ZohoExpenseExpensesBcySubtotal = number;

/** Total in base currency. */
export type ZohoExpenseExpensesBcyTotal = number;

export type ZohoExpenseExpensesBulkAddExpensesResponse = {
	code?: number | null;
	message?: string | null;
	expenses?: Array<ZohoExpenseExpensesExpensesResponse> | null;
};

export type ZohoExpenseExpensesBulkFieldUpdateExpensesResponse = {
	code?: number | null;
	message?: string | null;
};

/** Unique ID for expense category. */
export type ZohoExpenseExpensesCategoryId = string;

/** Name of the expense category. */
export type ZohoExpenseExpensesCategoryName = string;

/** Date on which the comment was added. */
export type ZohoExpenseExpensesCommentDate = string;

/** Unique ID for the comment. */
export type ZohoExpenseExpensesCommentId = string;

/** Time at which the comment was added. */
export type ZohoExpenseExpensesCommentTime = string;

/** Type of the comment. Possible values are <code>system</code> or <code>comment</code>. */
export type ZohoExpenseExpensesCommentType = string;

/** Name of the person who added the comment. */
export type ZohoExpenseExpensesCommentedBy = string;

/** Unique ID of the person who added the comment. */
export type ZohoExpenseExpensesCommentedById = string;

/** Content of the comment. */
export type ZohoExpenseExpensesComments = string;

/** Number of comments. */
export type ZohoExpenseExpensesCommentsCount = number;

export type ZohoExpenseExpensesCreateAnExpenseResponse = {
	code?: number | null;
	message?: string | null;
	expenses?: Array<ZohoExpenseExpensesExpensesResponse> | null;
};

/** Unique ID of the person who created the expense. */
export type ZohoExpenseExpensesCreatedBy = string;

/** Name of the person who created the expense. */
export type ZohoExpenseExpensesCreatedByName = string;

/** Time when the expense was created. */
export type ZohoExpenseExpensesCreatedTime = string;

/** Currency code. */
export type ZohoExpenseExpensesCurrencyCode = string;

/** Unique ID for currency. */
export type ZohoExpenseExpensesCurrencyId = string;

/** Custom Fields. */
export type ZohoExpenseExpensesCustomFields = Array<{
	customfield_id?: ZohoExpenseExpensesCustomfieldId | null;
	label?: ZohoExpenseExpensesLabel | null;
	value?: ZohoExpenseExpensesValue | null;
}>;

/** Unique ID for the customer. */
export type ZohoExpenseExpensesCustomerId = string;

/** Name of the customer. */
export type ZohoExpenseExpensesCustomerName = string;

/** Unique Id for the Custom Field. */
export type ZohoExpenseExpensesCustomfieldId = string;

/** Date of the expense. */
export type ZohoExpenseExpensesDate = string;

export type ZohoExpenseExpensesDeleteAnExpenseResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpensesDeleteExpenseCommentResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpensesDeleteExpenseDocumentResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpensesDeleteMultipleExpensesResponse = {
	code?: number | null;
	message?: string | null;
};

/** Unique ID of the department. */
export type ZohoExpenseExpensesDepartmentId = string;

/** Name of the department. */
export type ZohoExpenseExpensesDepartmentName = string;

/** Description about the line item. */
export type ZohoExpenseExpensesDescription = string;

/** Distance travelled. */
export type ZohoExpenseExpensesDistance = number;

/** Unique id for the receipt. */
export type ZohoExpenseExpensesDocumentId = string;

/** Documents attached with expense. */
export type ZohoExpenseExpensesDocuments = Array<{
	file_name?: ZohoExpenseExpensesFileName | null;
	file_size_formatted?: ZohoExpenseExpensesFileSizeFormatted | null;
	attachment_order?: ZohoExpenseExpensesAttachmentOrder | null;
	document_id?: ZohoExpenseExpensesDocumentId | null;
}>;

/** Number of days till the due date. */
export type ZohoExpenseExpensesDueDays = string;

/** Email Id of the User. */
export type ZohoExpenseExpensesEmail = string;

/** Employee Number. */
export type ZohoExpenseExpensesEmployeeNumber = string;

/** End reading of the odometer. */
export type ZohoExpenseExpensesEndReading = string;

/** Range of the Engine Capacity.Possible values can be <code>less_than_1400cc</code> or <code>between_1401cc_and_1600cc</code> or <code>between_1601cc_and_2000cc</code> or <code>more_than_2000cc</code>.(UK Edition Only) */
export type ZohoExpenseExpensesEngineCapacityRange = string;

/** Exchange rate. */
export type ZohoExpenseExpensesExchangeRate = number;

export type ZohoExpenseExpensesExpenseDocumentsResponse = {
	code?: number | null;
	message?: string | null;
	documents?: Array<{
		document_id?: ZohoExpenseExpensesDocumentId | null;
		file_name?: ZohoExpenseExpensesFileName | null;
		file_type?: ZohoExpenseExpensesFileType | null;
		file_size?: ZohoExpenseExpensesFileSize | null;
		file_size_formatted?: ZohoExpenseExpensesFileSizeFormatted | null;
	}> | null;
};

/** Unique ID for expense. This is used as an identifier. */
export type ZohoExpenseExpensesExpenseId = string;

/** Type of expense.Possible values can be <code>non_mileage</code> or <code>manual</code> or <code>per_diem</code>. */
export type ZohoExpenseExpensesExpenseType = string;

export type ZohoExpenseExpensesExpensesResponse = {
	expense_id?: ZohoExpenseExpensesExpenseId | null;
	total?: ZohoExpenseExpensesTotal | null;
	bcy_total?: ZohoExpenseExpensesBcyTotal | null;
	is_billable?: ZohoExpenseExpensesIsBillable | null;
	is_reimbursable?: ZohoExpenseExpensesIsReimbursable | null;
	date?: ZohoExpenseExpensesDate | null;
	currency_id?: ZohoExpenseExpensesCurrencyId | null;
	currency_code?: ZohoExpenseExpensesCurrencyCode | null;
	exchange_rate?: ZohoExpenseExpensesExchangeRate | null;
	is_inclusive_tax?: ZohoExpenseExpensesIsInclusiveTax | null;
	customer_id?: ZohoExpenseExpensesCustomerId | null;
	customer_name?: ZohoExpenseExpensesCustomerName | null;
	project_id?: ZohoExpenseExpensesProjectId | null;
	project_name?: ZohoExpenseExpensesProjectName | null;
	paid_through_account_id?: ZohoExpenseExpensesPaidThroughAccountId | null;
	paid_through_account_name?: ZohoExpenseExpensesPaidThroughAccountName | null;
	created_time?: ZohoExpenseExpensesCreatedTime | null;
	last_modified_time?: ZohoExpenseExpensesLastModifiedTime | null;
	status?: ZohoExpenseExpensesStatus | null;
	merchant_id?: ZohoExpenseExpensesMerchantId | null;
	merchant_name?: ZohoExpenseExpensesMerchantName | null;
	report_id?: ZohoExpenseExpensesReportId | null;
	report_name?: ZohoExpenseExpensesReportName | null;
	mileage_type?: ZohoExpenseExpensesMileageType | null;
	due_days?: ZohoExpenseExpensesDueDays | null;
	is_expired?: ZohoExpenseExpensesIsExpired | null;
	gl_code?: ZohoExpenseExpensesGlCode | null;
	payment_mode?: ZohoExpenseExpensesPaymentMode | null;
	attendees?: ZohoExpenseExpensesAttendees | null;
	custom_fields?: ZohoExpenseExpensesCustomFields | null;
	line_items?: ZohoExpenseExpensesLineItems | null;
};

/** Name of the receipt file. */
export type ZohoExpenseExpensesFileName = string;

/** Size of the document file in bytes. */
export type ZohoExpenseExpensesFileSize = number;

/** Formatted file size of receipt. */
export type ZohoExpenseExpensesFileSizeFormatted = string;

/** File type of the document. */
export type ZohoExpenseExpensesFileType = string;

/** Type of Fuel.Possible values can be <code>petrol</code> or <code>lpg</code> or <code>diesel</code>.(UK Edition Only) */
export type ZohoExpenseExpensesFuelType = string;

export type ZohoExpenseExpensesGetAnExpenseResponse = {
	code?: number | null;
	message?: string | null;
	expense?: ZohoExpenseExpensesExpensesResponse | null;
};

/** A unique reference code for the category. */
export type ZohoExpenseExpensesGlCode = string;

/** Whether the expense is billable. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpensesIsBillable = boolean;

/** Whether the expense is expired. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpensesIsExpired = boolean;

/** Whether the expense amount is inclusive of tax. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpensesIsInclusiveTax = boolean;

/** Whether the expense personal. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpensesIsPersonal = boolean;

/** Whether the expense is a receipt only expense. */
export type ZohoExpenseExpensesIsReceiptOnly = string;

/** Whether the expense is reimbursable. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpensesIsReimbursable = boolean;

/** Whether the expense is uncategorized. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpensesIsUncategorized = boolean;

/** Order of the line item. */
export type ZohoExpenseExpensesItemOrder = number;

/** Total amount for the line item. */
export type ZohoExpenseExpensesItemTotal = number;

/** Label of the Custom Field. */
export type ZohoExpenseExpensesLabel = string;

/** Time when the expense was last modified. */
export type ZohoExpenseExpensesLastModifiedTime = string;

/** Unique ID for the line item. */
export type ZohoExpenseExpensesLineItemId = string;

/** Line Items of the expense. */
export type ZohoExpenseExpensesLineItems = Array<{
	line_item_id?: ZohoExpenseExpensesLineItemId | null;
	category_id?: ZohoExpenseExpensesCategoryId | null;
	category_name?: ZohoExpenseExpensesCategoryName | null;
	description?: ZohoExpenseExpensesDescription | null;
	tax_id?: ZohoExpenseExpensesTaxId | null;
	tax_name?: ZohoExpenseExpensesTaxName | null;
	tax_percentage?: ZohoExpenseExpensesTaxPercentage | null;
	item_total?: ZohoExpenseExpensesItemTotal | null;
	amount?: ZohoExpenseExpensesAmount | null;
	item_order?: ZohoExpenseExpensesItemOrder | null;
	tags?: ZohoExpenseExpensesTags | null;
}>;

export type ZohoExpenseExpensesListAllExpensesResponse = {
	code?: number | null;
	message?: string | null;
	page_context?: {
		page?: number | null;
		per_page?: number | null;
		has_more_page?: boolean | null;
		report_name?: string | null;
		applied_filter?: string | null;
		sort_column?: string | null;
		sort_order?: string | null;
	} | null;
	expenses?: Array<{
		expense_id?: ZohoExpenseExpensesExpenseId | null;
		date?: ZohoExpenseExpensesDate | null;
		description?: ZohoExpenseExpensesDescription | null;
		created_by?: ZohoExpenseExpensesCreatedBy | null;
		created_by_name?: ZohoExpenseExpensesCreatedByName | null;
		employee_number?: ZohoExpenseExpensesEmployeeNumber | null;
		currency_id?: ZohoExpenseExpensesCurrencyId | null;
		currency_code?: ZohoExpenseExpensesCurrencyCode | null;
		paid_through_account_id?: ZohoExpenseExpensesPaidThroughAccountId | null;
		paid_through_account_name?: ZohoExpenseExpensesPaidThroughAccountName | null;
		bcy_total?: ZohoExpenseExpensesBcyTotal | null;
		bcy_subtotal?: ZohoExpenseExpensesBcySubtotal | null;
		total?: ZohoExpenseExpensesTotal | null;
		total_without_tax?: ZohoExpenseExpensesTotalWithoutTax | null;
		is_billable?: ZohoExpenseExpensesIsBillable | null;
		is_reimbursable?: ZohoExpenseExpensesIsReimbursable | null;
		reference_number?: ZohoExpenseExpensesReferenceNumber | null;
		due_days?: ZohoExpenseExpensesDueDays | null;
		merchant_id?: ZohoExpenseExpensesMerchantId | null;
		merchant_name?: ZohoExpenseExpensesMerchantName | null;
		status?: ZohoExpenseExpensesStatus | null;
		created_time?: ZohoExpenseExpensesCreatedTime | null;
		last_modified_time?: ZohoExpenseExpensesLastModifiedTime | null;
		receipt_name?: ZohoExpenseExpensesReceiptName | null;
		report_id?: ZohoExpenseExpensesReportId | null;
		mileage_type?: ZohoExpenseExpensesMileageType | null;
		report_name?: ZohoExpenseExpensesReportName | null;
		is_receipt_only?: ZohoExpenseExpensesIsReceiptOnly | null;
		distance?: ZohoExpenseExpensesDistance | null;
		per_diem_rate?: ZohoExpenseExpensesPerDiemRate | null;
		per_diem_days?: ZohoExpenseExpensesPerDiemDays | null;
		per_diem_id?: ZohoExpenseExpensesPerDiemId | null;
		per_diem_name?: ZohoExpenseExpensesPerDiemName | null;
		expense_type?: ZohoExpenseExpensesExpenseType | null;
		location?: ZohoExpenseExpensesLocation | null;
		receipt_type?: ZohoExpenseExpensesReceiptType | null;
		policy_violated?: ZohoExpenseExpensesPolicyViolated | null;
		comments_count?: ZohoExpenseExpensesCommentsCount | null;
		report_status?: ZohoExpenseExpensesReportStatus | null;
		price_precision?: ZohoExpenseExpensesPricePrecision | null;
		mileage_rate?: ZohoExpenseExpensesMileageRate | null;
		mileage_unit?: ZohoExpenseExpensesMileageUnit | null;
		receipt_status?: ZohoExpenseExpensesReceiptStatus | null;
		is_uncategorized?: ZohoExpenseExpensesIsUncategorized | null;
		is_expired?: ZohoExpenseExpensesIsExpired | null;
		gl_code?: ZohoExpenseExpensesGlCode | null;
		exchange_rate?: ZohoExpenseExpensesExchangeRate | null;
		start_reading?: ZohoExpenseExpensesStartReading | null;
		end_reading?: ZohoExpenseExpensesEndReading | null;
		payment_mode?: ZohoExpenseExpensesPaymentMode | null;
		customer_id?: ZohoExpenseExpensesCustomerId | null;
		customer_name?: ZohoExpenseExpensesCustomerName | null;
		custom_fields?: ZohoExpenseExpensesCustomFields | null;
		project_id?: ZohoExpenseExpensesProjectId | null;
		project_name?: ZohoExpenseExpensesProjectName | null;
		transaction_description?: ZohoExpenseExpensesTransactionDescription | null;
		tax_id?: ZohoExpenseExpensesTaxId | null;
		tax_name?: ZohoExpenseExpensesTaxName | null;
		tax_percentage?: ZohoExpenseExpensesTaxPercentage | null;
		amount?: ZohoExpenseExpensesAmount | null;
		is_inclusive_tax?: ZohoExpenseExpensesIsInclusiveTax | null;
		vehicle_type?: ZohoExpenseExpensesVehicleType | null;
		vehicle_id?: ZohoExpenseExpensesVehicleId | null;
		fuel_type?: ZohoExpenseExpensesFuelType | null;
		engine_capacity_range?: ZohoExpenseExpensesEngineCapacityRange | null;
		is_personal?: ZohoExpenseExpensesIsPersonal | null;
		policy_id?: ZohoExpenseExpensesPolicyId | null;
		policy_name?: ZohoExpenseExpensesPolicyName | null;
		documents?: ZohoExpenseExpensesDocuments | null;
		reimbursement_reference?: ZohoExpenseExpensesReimbursementReference | null;
		reimbursement_date?: ZohoExpenseExpensesReimbursementDate | null;
		reimbursement_paid_through_account_id?: ZohoExpenseExpensesReimbursementPaidThroughAccountId | null;
		reimbursement_paid_through_account_name?: ZohoExpenseExpensesReimbursementPaidThroughAccountName | null;
		reimbursement_currency_id?: ZohoExpenseExpensesReimbursementCurrencyId | null;
		reimbursement_currency_code?: ZohoExpenseExpensesReimbursementCurrencyCode | null;
	}> | null;
};

export type ZohoExpenseExpensesListExpenseCommentsResponse = {
	code?: number | null;
	message?: string | null;
	comments?: Array<{
		comment_id?: ZohoExpenseExpensesCommentId | null;
		expense_id?: ZohoExpenseExpensesExpenseId | null;
		description?: ZohoExpenseExpensesDescription | null;
		comments?: ZohoExpenseExpensesComments | null;
		commented_by_id?: ZohoExpenseExpensesCommentedById | null;
		commented_by?: ZohoExpenseExpensesCommentedBy | null;
		date?: ZohoExpenseExpensesCommentDate | null;
		time?: ZohoExpenseExpensesCommentTime | null;
		type?: ZohoExpenseExpensesCommentType | null;
	}> | null;
};

/** Location. */
export type ZohoExpenseExpensesLocation = string;

/** Unique ID for merchant. */
export type ZohoExpenseExpensesMerchantId = string;

/** Name of the merchant. */
export type ZohoExpenseExpensesMerchantName = string;

export type ZohoExpenseExpensesMergeExpensesResponse = {
	code?: number | null;
	message?: string | null;
};

/** Mileage rate. */
export type ZohoExpenseExpensesMileageRate = number;

/** Mileage type. Possible values can be <code>non_mileage</code> or <code>manual</code> or <code>odometer</code> or <code>gps</code> or <code>imaps</code> or <code>gmaps</code> or <code>wmaps</code>. */
export type ZohoExpenseExpensesMileageType = string;

/** Mileage unit. */
export type ZohoExpenseExpensesMileageUnit = string;

/** Name of the User. */
export type ZohoExpenseExpensesName = string;

/** Unique ID for the paid through account. */
export type ZohoExpenseExpensesPaidThroughAccountId = string;

/** Name of the paid through account. */
export type ZohoExpenseExpensesPaidThroughAccountName = string;

/** Payment mode. */
export type ZohoExpenseExpensesPaymentMode = string;

/** No of days for which per diem is applied. */
export type ZohoExpenseExpensesPerDiemDays = number;

/** Unique id for per diem. */
export type ZohoExpenseExpensesPerDiemId = string;

/** Name of the per diem. */
export type ZohoExpenseExpensesPerDiemName = string;

/** Allowance per day. */
export type ZohoExpenseExpensesPerDiemRate = number;

/** Unique id for the policy. */
export type ZohoExpenseExpensesPolicyId = string;

/** Name of the policy. */
export type ZohoExpenseExpensesPolicyName = string;

/** Whether expense policies are violated. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseExpensesPolicyViolated = boolean;

/** Precise amount upto n decimal points. */
export type ZohoExpenseExpensesPricePrecision = number;

/** Unique ID for the project. */
export type ZohoExpenseExpensesProjectId = string;

/** Name of the project. */
export type ZohoExpenseExpensesProjectName = string;

/** Receipt name. */
export type ZohoExpenseExpensesReceiptName = string;

/** Status of the receipt. */
export type ZohoExpenseExpensesReceiptStatus = string;

/** Receipt type.Possible values can be <code>jpg</code> or <code>png</code>. */
export type ZohoExpenseExpensesReceiptType = string;

/** Reference number of the expense. */
export type ZohoExpenseExpensesReferenceNumber = string;

/** Currency code for Reimbursement. */
export type ZohoExpenseExpensesReimbursementCurrencyCode = string;

/** Unique ID for Reimbursement currency. */
export type ZohoExpenseExpensesReimbursementCurrencyId = string;

/** Date for Reimbursement. */
export type ZohoExpenseExpensesReimbursementDate = string;

/** Account id of the Reimbursement Payment. */
export type ZohoExpenseExpensesReimbursementPaidThroughAccountId = string;

/** Account Name of the Reimbursement. */
export type ZohoExpenseExpensesReimbursementPaidThroughAccountName = string;

/** Reference id for Reimbursement. */
export type ZohoExpenseExpensesReimbursementReference = string;

/** Unique ID for report. */
export type ZohoExpenseExpensesReportId = string;

/** Name of the expense report. */
export type ZohoExpenseExpensesReportName = string;

/** Status of the expense report. */
export type ZohoExpenseExpensesReportStatus = string;

export type ZohoExpenseExpensesSkipDuplicateExpenseResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseExpensesSplitExpenseResponse = {
	code?: number | null;
	message?: string | null;
	expenses?: Array<ZohoExpenseExpensesExpensesResponse> | null;
};

/** Start reading of the odometer. */
export type ZohoExpenseExpensesStartReading = string;

/** Status of the expense report with which the expense is associated. */
export type ZohoExpenseExpensesStatus = string;

/** Unique ID for Tag generated by the server. */
export type ZohoExpenseExpensesTagId = string;

/** Name of the Tag. */
export type ZohoExpenseExpensesTagName = string;

/** Unique ID for Tag option generated by the server. */
export type ZohoExpenseExpensesTagOptionId = string;

/** Name of the Tag Option. */
export type ZohoExpenseExpensesTagOptionName = string;

/** Tags associated with the Line Item. */
export type ZohoExpenseExpensesTags = Array<{
	tag_id?: ZohoExpenseExpensesTagId | null;
	tag_name?: ZohoExpenseExpensesTagName | null;
	tag_option_id?: ZohoExpenseExpensesTagOptionId | null;
	tag_option_name?: ZohoExpenseExpensesTagOptionName | null;
}>;

/** Unique ID for tax. */
export type ZohoExpenseExpensesTaxId = string;

/** Name of the tax. */
export type ZohoExpenseExpensesTaxName = string;

/** Tax percentage. */
export type ZohoExpenseExpensesTaxPercentage = number;

/** Total. */
export type ZohoExpenseExpensesTotal = number;

/** Total excluding tax. */
export type ZohoExpenseExpensesTotalWithoutTax = number;

/** Description about the transaction */
export type ZohoExpenseExpensesTransactionDescription = string;

export type ZohoExpenseExpensesUpdateAnExpenseResponse = {
	code?: number | null;
	message?: string | null;
	expense?: {
		expense_id?: ZohoExpenseExpensesExpenseId | null;
		total?: ZohoExpenseExpensesTotal | null;
		bcy_total?: ZohoExpenseExpensesBcyTotal | null;
		is_billable?: ZohoExpenseExpensesIsBillable | null;
		is_reimbursable?: ZohoExpenseExpensesIsReimbursable | null;
		date?: ZohoExpenseExpensesDate | null;
		currency_id?: ZohoExpenseExpensesCurrencyId | null;
		currency_code?: ZohoExpenseExpensesCurrencyCode | null;
		exchange_rate?: ZohoExpenseExpensesExchangeRate | null;
		is_inclusive_tax?: ZohoExpenseExpensesIsInclusiveTax | null;
		customer_id?: ZohoExpenseExpensesCustomerId | null;
		customer_name?: ZohoExpenseExpensesCustomerName | null;
		project_id?: ZohoExpenseExpensesProjectId | null;
		project_name?: ZohoExpenseExpensesProjectName | null;
		paid_through_account_id?: ZohoExpenseExpensesPaidThroughAccountId | null;
		paid_through_account_name?: ZohoExpenseExpensesPaidThroughAccountName | null;
		created_time?: ZohoExpenseExpensesCreatedTime | null;
		last_modified_time?: ZohoExpenseExpensesLastModifiedTime | null;
		status?: ZohoExpenseExpensesStatus | null;
		merchant_id?: ZohoExpenseExpensesMerchantId | null;
		merchant_name?: ZohoExpenseExpensesMerchantName | null;
		report_id?: ZohoExpenseExpensesReportId | null;
		report_name?: ZohoExpenseExpensesReportName | null;
		mileage_type?: ZohoExpenseExpensesMileageType | null;
		due_days?: ZohoExpenseExpensesDueDays | null;
		is_expired?: ZohoExpenseExpensesIsExpired | null;
		gl_code?: ZohoExpenseExpensesGlCode | null;
		payment_mode?: ZohoExpenseExpensesPaymentMode | null;
		attendees?: ZohoExpenseExpensesAttendees | null;
		policy_name?: ZohoExpenseExpensesPolicyName | null;
		custom_fields?: ZohoExpenseExpensesCustomFields | null;
		line_items?: ZohoExpenseExpensesLineItems | null;
	} | null;
};

/** Unique ID for user. */
export type ZohoExpenseExpensesUserId = string;

/** Value of the Custom Field. */
export type ZohoExpenseExpensesValue = string;

/** Unique id for the Vehicle. */
export type ZohoExpenseExpensesVehicleId = string;

/** Type of vehicle.(UK Edition Only) */
export type ZohoExpenseExpensesVehicleType = string;

/** Date of creation of the account */
export type ZohoExpenseOrganizationsAccountCreatedDate = string;

export type ZohoExpenseOrganizationsAccountCreatedDateFormatted = string;

/** Billing address of the organisation */
export type ZohoExpenseOrganizationsAddress = {
	street_address1?: ZohoExpenseOrganizationsStreetAddress1 | null;
	street_address2?: ZohoExpenseOrganizationsStreetAddress2 | null;
	city?: ZohoExpenseOrganizationsCity | null;
	state?: ZohoExpenseOrganizationsState | null;
	country?: ZohoExpenseOrganizationsCountry | null;
	zip?: ZohoExpenseOrganizationsZip | null;
};

/** City of the organisation */
export type ZohoExpenseOrganizationsCity = string;

/** Label denoting company ID */
export type ZohoExpenseOrganizationsCompanyIdLabel = string;

/** Value in the label "company ID" */
export type ZohoExpenseOrganizationsCompanyIdValue = string;

/** Name of the contact person of the organisation */
export type ZohoExpenseOrganizationsContactName = string;

/** Country of the Organisation */
export type ZohoExpenseOrganizationsCountry = string;

export type ZohoExpenseOrganizationsCreateAnOrganizationResponse = {
	code?: number | null;
	message?: string | null;
	organization?: ZohoExpenseOrganizationsOrganizationResponse | null;
};

/** Code of the organisation's base currency */
export type ZohoExpenseOrganizationsCurrencyCode = string;

/** Format of the organisation's currency */
export type ZohoExpenseOrganizationsCurrencyFormat = string;

/** ID of the organisation curreency */
export type ZohoExpenseOrganizationsCurrencyId = string;

/** Symbol used to denote currency of a country */
export type ZohoExpenseOrganizationsCurrencySymbol = string;

/** Additional fields to describe an organisation */
export type ZohoExpenseOrganizationsCustomFields = Array<{
	index?: ZohoExpenseOrganizationsIndex | null;
	value?: ZohoExpenseOrganizationsValue | null;
	label?: ZohoExpenseOrganizationsLabel | null;
}>;

export type ZohoExpenseOrganizationsDateFormat = string;

/** email ID of the contact person of the organisation */
export type ZohoExpenseOrganizationsEmail = string;

/** FAX number of the organisation */
export type ZohoExpenseOrganizationsFax = string;

/** Separator used to classify fields */
export type ZohoExpenseOrganizationsFieldSeparator = string;

/** Starting month of teh financial year */
export type ZohoExpenseOrganizationsFiscalYearStartMonth = number;

export type ZohoExpenseOrganizationsGetAnOrganizationResponse = {
	code?: number | null;
	message?: string | null;
	/** List of Organisation - details */
	organization?: {
		organization_id?: ZohoExpenseOrganizationsOrganizationId | null;
		name?: ZohoExpenseOrganizationsName | null;
		is_default_org?: ZohoExpenseOrganizationsIsDefaultOrg | null;
		account_created_date?: ZohoExpenseOrganizationsAccountCreatedDate | null;
		time_zone?: ZohoExpenseOrganizationsTimeZone | null;
		language_code?: ZohoExpenseOrganizationsLanguageCode | null;
		date_format?: ZohoExpenseOrganizationsDateFormat | null;
		field_separator?: ZohoExpenseOrganizationsFieldSeparator | null;
		fiscal_year_start_month?: ZohoExpenseOrganizationsFiscalYearStartMonth | null;
		contact_name?: ZohoExpenseOrganizationsContactName | null;
		industry_type?: ZohoExpenseOrganizationsIndustryType | null;
		industry_size?: ZohoExpenseOrganizationsIndustrySize | null;
		company_id_label?: ZohoExpenseOrganizationsCompanyIdLabel | null;
		company_id_value?: ZohoExpenseOrganizationsCompanyIdValue | null;
		tax_id_label?: ZohoExpenseOrganizationsTaxIdLabel | null;
		tax_id_value?: ZohoExpenseOrganizationsTaxIdValue | null;
		currency_id?: ZohoExpenseOrganizationsCurrencyId | null;
		currency_code?: ZohoExpenseOrganizationsCurrencyCode | null;
		currency_symbol?: ZohoExpenseOrganizationsCurrencySymbol | null;
		currency_format?: ZohoExpenseOrganizationsCurrencyFormat | null;
		price_precision?: ZohoExpenseOrganizationsPricePrecision | null;
		org_address?: ZohoExpenseOrganizationsOrgAddress | null;
		remit_to_address?: ZohoExpenseOrganizationsRemitToAddress | null;
		phone?: ZohoExpenseOrganizationsPhone | null;
		fax?: ZohoExpenseOrganizationsFax | null;
		website?: ZohoExpenseOrganizationsWebsite | null;
		email?: ZohoExpenseOrganizationsEmail | null;
		is_org_active?: ZohoExpenseOrganizationsIsOrgActive | null;
		address?: ZohoExpenseOrganizationsAddress | null;
		custom_fields?: ZohoExpenseOrganizationsCustomFields | null;
	} | null;
};

/** Index used to list */
export type ZohoExpenseOrganizationsIndex = number;

/** The size of the industry. The possibe values could be "small scale", "medium scale", "large scale" */
export type ZohoExpenseOrganizationsIndustrySize = string;

/** Business type */
export type ZohoExpenseOrganizationsIndustryType = string;

export type ZohoExpenseOrganizationsIsDefaultOrg = boolean;

/** Boolean to check if logo of the organisation if available */
export type ZohoExpenseOrganizationsIsLogoUploaded = string;

export type ZohoExpenseOrganizationsIsOrgActive = boolean;

/** Label of each column */
export type ZohoExpenseOrganizationsLabel = string;

/** Language for use */
export type ZohoExpenseOrganizationsLanguageCode = string;

export type ZohoExpenseOrganizationsListOrganizationsResponse = {
	code?: number | null;
	message?: string | null;
	organizations?: Array<{
		organization_id?: ZohoExpenseOrganizationsOrganizationId | null;
		name?: ZohoExpenseOrganizationsName | null;
		contact_name?: ZohoExpenseOrganizationsContactName | null;
		email?: ZohoExpenseOrganizationsEmail | null;
		is_default_org?: ZohoExpenseOrganizationsIsDefaultOrg | null;
		plan_type?: ZohoExpenseOrganizationsPlanType | null;
		tax_group_enabled?: ZohoExpenseOrganizationsTaxGroupEnabled | null;
		zi_migration_status?: ZohoExpenseOrganizationsZiMigrationStatus | null;
		plan_name?: ZohoExpenseOrganizationsPlanName | null;
		plan_period?: ZohoExpenseOrganizationsPlanPeriod | null;
		language_code?: ZohoExpenseOrganizationsLanguageCode | null;
		fiscal_year_start_month?: ZohoExpenseOrganizationsFiscalYearStartMonth | null;
		account_created_date?: ZohoExpenseOrganizationsAccountCreatedDate | null;
		account_created_date_formatted?: ZohoExpenseOrganizationsAccountCreatedDateFormatted | null;
		time_zone?: ZohoExpenseOrganizationsTimeZone | null;
		is_org_active?: ZohoExpenseOrganizationsIsOrgActive | null;
		currency_id?: ZohoExpenseOrganizationsCurrencyId | null;
		currency_code?: ZohoExpenseOrganizationsCurrencyCode | null;
		currency_symbol?: ZohoExpenseOrganizationsCurrencySymbol | null;
		currency_format?: ZohoExpenseOrganizationsCurrencyFormat | null;
		price_precision?: ZohoExpenseOrganizationsPricePrecision | null;
	}> | null;
};

/** Name of the Organisation */
export type ZohoExpenseOrganizationsName = string;

/** Billing address of the organisation */
export type ZohoExpenseOrganizationsOrgAddress = string;

/** List of Organisation - details */
export type ZohoExpenseOrganizationsOrganizationResponse = {
	organization_id?: ZohoExpenseOrganizationsOrganizationId | null;
	name?: ZohoExpenseOrganizationsName | null;
	is_logo_uploaded?: ZohoExpenseOrganizationsIsLogoUploaded | null;
	is_default_org?: ZohoExpenseOrganizationsIsDefaultOrg | null;
	user_role?: ZohoExpenseOrganizationsUserRole | null;
	account_created_date?: ZohoExpenseOrganizationsAccountCreatedDate | null;
	time_zone?: ZohoExpenseOrganizationsTimeZone | null;
	language_code?: ZohoExpenseOrganizationsLanguageCode | null;
	date_format?: ZohoExpenseOrganizationsDateFormat | null;
	field_separator?: ZohoExpenseOrganizationsFieldSeparator | null;
	fiscal_year_start_month?: ZohoExpenseOrganizationsFiscalYearStartMonth | null;
	tax_group_enabled?: ZohoExpenseOrganizationsTaxGroupEnabled | null;
	user_status?: ZohoExpenseOrganizationsUserStatus | null;
	contact_name?: ZohoExpenseOrganizationsContactName | null;
	industry_type?: ZohoExpenseOrganizationsIndustryType | null;
	address?: ZohoExpenseOrganizationsAddress | null;
};

/** ID of the organisation generated by the server */
export type ZohoExpenseOrganizationsOrganizationId = string;

/** Contact number of the organisation */
export type ZohoExpenseOrganizationsPhone = string;

/** Name of the subscribed plan */
export type ZohoExpenseOrganizationsPlanName = string;

/** Duration/Cycle of the plan cycle */
export type ZohoExpenseOrganizationsPlanPeriod = string;

/** Type of the plan subscribed */
export type ZohoExpenseOrganizationsPlanType = number;

/** Precision of the number of places of decimal in price */
export type ZohoExpenseOrganizationsPricePrecision = number;

/** Shipping address of the organisation */
export type ZohoExpenseOrganizationsRemitToAddress = string;

/** State where the organisation is located */
export type ZohoExpenseOrganizationsState = string;

/** Street name of the Billing address of the Organisation */
export type ZohoExpenseOrganizationsStreetAddress1 = string;

/** Continyed billing address of the organisation */
export type ZohoExpenseOrganizationsStreetAddress2 = string;

export type ZohoExpenseOrganizationsTaxGroupEnabled = boolean;

/** Label in "Tax ID" field */
export type ZohoExpenseOrganizationsTaxIdLabel = string;

/** Value in the tax ID field */
export type ZohoExpenseOrganizationsTaxIdValue = string;

/** Time Zone of the Organisation's country */
export type ZohoExpenseOrganizationsTimeZone = string;

export type ZohoExpenseOrganizationsUpdateAnOrganizationResponse = {
	code?: number | null;
	message?: string | null;
	/** List of Organisation - details */
	organization?: {
		organization_id?: ZohoExpenseOrganizationsOrganizationId | null;
		name?: ZohoExpenseOrganizationsName | null;
		is_default_org?: ZohoExpenseOrganizationsIsDefaultOrg | null;
		account_created_date?: ZohoExpenseOrganizationsAccountCreatedDate | null;
		time_zone?: ZohoExpenseOrganizationsTimeZone | null;
		language_code?: ZohoExpenseOrganizationsLanguageCode | null;
		date_format?: ZohoExpenseOrganizationsDateFormat | null;
		field_separator?: ZohoExpenseOrganizationsFieldSeparator | null;
		fiscal_year_start_month?: ZohoExpenseOrganizationsFiscalYearStartMonth | null;
		contact_name?: ZohoExpenseOrganizationsContactName | null;
		industry_type?: ZohoExpenseOrganizationsIndustryType | null;
		industry_size?: ZohoExpenseOrganizationsIndustrySize | null;
		company_id_label?: ZohoExpenseOrganizationsCompanyIdLabel | null;
		company_id_value?: ZohoExpenseOrganizationsCompanyIdValue | null;
		tax_id_label?: ZohoExpenseOrganizationsTaxIdLabel | null;
		tax_id_value?: ZohoExpenseOrganizationsTaxIdValue | null;
		currency_id?: ZohoExpenseOrganizationsCurrencyId | null;
		currency_code?: ZohoExpenseOrganizationsCurrencyCode | null;
		currency_symbol?: ZohoExpenseOrganizationsCurrencySymbol | null;
		currency_format?: ZohoExpenseOrganizationsCurrencyFormat | null;
		price_precision?: ZohoExpenseOrganizationsPricePrecision | null;
		org_address?: ZohoExpenseOrganizationsOrgAddress | null;
		remit_to_address?: ZohoExpenseOrganizationsRemitToAddress | null;
		phone?: ZohoExpenseOrganizationsPhone | null;
		fax?: ZohoExpenseOrganizationsFax | null;
		website?: ZohoExpenseOrganizationsWebsite | null;
		email?: ZohoExpenseOrganizationsEmail | null;
		is_org_active?: ZohoExpenseOrganizationsIsOrgActive | null;
		address?: ZohoExpenseOrganizationsAddress | null;
		custom_fields?: ZohoExpenseOrganizationsCustomFields | null;
	} | null;
};

/** Role of the user(s). A user can be an admin or a non-admin user, accountant, staff member, special user ( this includes custom users) */
export type ZohoExpenseOrganizationsUserRole = string;

/** Status of the user */
export type ZohoExpenseOrganizationsUserStatus = string;

/** Value of the list */
export type ZohoExpenseOrganizationsValue = string;

/** Organisation's website */
export type ZohoExpenseOrganizationsWebsite = string;

export type ZohoExpenseOrganizationsZiMigrationStatus = number;

/** ZIP/Postal code of the organisation's location */
export type ZohoExpenseOrganizationsZip = string;

/** Type of billing for the project. Give <code>based_on_task_hours</code> as default. */
export type ZohoExpenseProjectsBillingType = string;

/** Type of budget of the project. Possible values are <code>hours_per_staff</code> or <code>hours_per_task</code> or <code>total_project_hours</code> or <code>total_project_cost</code>. */
export type ZohoExpenseProjectsBudgetType = string;

export type ZohoExpenseProjectsCreateAProjectResponse = {
	code?: number | null;
	message?: string | null;
	project?: ZohoExpenseProjectsProject | null;
};

/** Time of project creation. */
export type ZohoExpenseProjectsCreatedTime = string;

/** Base currency for the project. */
export type ZohoExpenseProjectsCurrencyCode = string;

/** Custom fields for a project. */
export type ZohoExpenseProjectsCustomFields = Array<{
	customfield_id?: ZohoExpenseProjectsCustomfieldId | null;
	value?: ZohoExpenseProjectsValue | null;
}>;

/** Unique ID of the customer. */
export type ZohoExpenseProjectsCustomerId = string;

/** Name of the customer. */
export type ZohoExpenseProjectsCustomerName = string;

/** Unique identifier of the custom field */
export type ZohoExpenseProjectsCustomfieldId = string;

export type ZohoExpenseProjectsDeleteAProjectResponse = {
	code?: number | null;
	message?: string | null;
};

/** Description about the project. */
export type ZohoExpenseProjectsDescription = string;

/** Email ID of the user. */
export type ZohoExpenseProjectsEmail = string;

/** Whether he/she is the current user. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseProjectsIsCurrentUser = boolean;

export type ZohoExpenseProjectsListOfAllProjectsResponse = {
	code?: number | null;
	message?: string | null;
	projects?: Array<{
		project_id?: ZohoExpenseProjectsProjectId | null;
		project_name?: ZohoExpenseProjectsProjectName | null;
		customer_id?: ZohoExpenseProjectsCustomerId | null;
		customer_name?: ZohoExpenseProjectsCustomerName | null;
		description?: ZohoExpenseProjectsDescription | null;
		status?: ZohoExpenseProjectsStatus | null;
		custom_fields?: ZohoExpenseProjectsCustomFields | null;
		created_time?: ZohoExpenseProjectsCreatedTime | null;
	}> | null;
};

export type ZohoExpenseProjectsMakeAProjectActiveResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseProjectsMakeAProjectInactiveResponse = {
	code?: number | null;
	message?: string | null;
};

/** Name of the user. */
export type ZohoExpenseProjectsName = string;

export type ZohoExpenseProjectsProject = {
	project_id?: ZohoExpenseProjectsProjectId | null;
	project_name?: ZohoExpenseProjectsProjectName | null;
	customer_id?: ZohoExpenseProjectsCustomerId | null;
	customer_name?: ZohoExpenseProjectsCustomerName | null;
	currency_code?: ZohoExpenseProjectsCurrencyCode | null;
	description?: ZohoExpenseProjectsDescription | null;
	status?: ZohoExpenseProjectsStatus | null;
	billing_type?: ZohoExpenseProjectsBillingType | null;
	budget_type?: ZohoExpenseProjectsBudgetType | null;
	show_to_all_users?: ZohoExpenseProjectsShowToAllUsers | null;
	project_head_id?: ZohoExpenseProjectsProjectHeadId | null;
	project_head_name?: ZohoExpenseProjectsProjectHeadName | null;
	custom_fields?: ZohoExpenseProjectsCustomFields | null;
	created_time?: ZohoExpenseProjectsCreatedTime | null;
	users?: ZohoExpenseProjectsUsers | null;
};

/** Unique ID of Project Head. */
export type ZohoExpenseProjectsProjectHeadId = string;

/** Name of the Project Head. */
export type ZohoExpenseProjectsProjectHeadName = string;

/** Unique ID for the project generated by the server. This is used as identifier. */
export type ZohoExpenseProjectsProjectId = string;

/** Name of the project. */
export type ZohoExpenseProjectsProjectName = string;

export type ZohoExpenseProjectsRetrieveDetailsOfAProjectResponse = {
	code?: number | null;
	message?: string | null;
	project?: ZohoExpenseProjectsProject | null;
};

/** Unique ID for the role. */
export type ZohoExpenseProjectsRoleId = string;

/** Whether the Project is shown to all users. */
export type ZohoExpenseProjectsShowToAllUsers = boolean;

/** Status of the project. It can either be <code>active</code> or <code>inactive</code>. */
export type ZohoExpenseProjectsStatus = string;

export type ZohoExpenseProjectsUpdateTheDetailsOfAProjectResponse = {
	code?: number | null;
	message?: string | null;
	project?: ZohoExpenseProjectsProject | null;
};

/** Unique ID of the user. */
export type ZohoExpenseProjectsUserId = string;

/** Role of the user. */
export type ZohoExpenseProjectsUserRole = string;

/** Associated user details list. */
export type ZohoExpenseProjectsUsers = Array<{
	user_id?: ZohoExpenseProjectsUserId | null;
	is_current_user?: ZohoExpenseProjectsIsCurrentUser | null;
	name?: ZohoExpenseProjectsName | null;
	email?: ZohoExpenseProjectsEmail | null;
	user_role?: ZohoExpenseProjectsUserRole | null;
	role_id?: ZohoExpenseProjectsRoleId | null;
	status?: ZohoExpenseProjectsStatus | null;
	/** Fixed rate for user. */
	rate?: number | null;
}>;

/** Value of the Custom Field */
export type ZohoExpenseProjectsValue = string;

export type ZohoExpenseReceiptsUploadReceiptsResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseReportingTagsAllOptionsResponse = {
	code?: number | null;
	message?: string | null;
	/** List of all options under a reporting tag */
	results?: Array<{
		/** Option ID or <code>untagged</code> for untagged option if the show_untagged is true */
		option_id?: string | null;
		/** Option's name or 'Untagged' for untagged option if the show_untagged is true */
		option_name?: string | null;
		depth?: ZohoExpenseReportingTagsDepth | null;
	}> | null;
};

/** Options selected for the criteria */
export type ZohoExpenseReportingTagsCriteriaOptionsResponseForDetailsPage =
	Array<{
		option_id?: ZohoExpenseReportingTagsOptionId | null;
		option_name?: ZohoExpenseReportingTagsOptionName | null;
		/** The order in which the options appear. */
		option_order?: number | null;
		/** Parent Option ID. If the options does not have a parent, this will be empty */
		parent_id?: string | null;
		/** Parent Option Name. If the options does not have a parent, this will be empty */
		parent_name?: string | null;
		is_active?: ZohoExpenseReportingTagsOptionIsActive | null;
		is_default?: ZohoExpenseReportingTagsOptionIsDefault | null;
		criteria?: {
			/** Filter ID */
			criteria_id?: string | null;
			tag_id?: ZohoExpenseReportingTagsFilterTagId | null;
			type?: ZohoExpenseReportingTagsFilterType | null;
			/** Options selected for the criteria */
			options?: Array<ZohoExpenseReportingTagsFilterOptionName> | null;
		} | null;
		/** Child options of the option */
		children?: Array<{
			option_id?: ZohoExpenseReportingTagsOptionId | null;
			option_name?: ZohoExpenseReportingTagsOptionName | null;
			/** The order in which the options appear. */
			option_order?: number | null;
			/** Parent Option ID. If the options does not have a parent, this will be empty */
			parent_id?: string | null;
			/** Parent Option Name. If the options does not have a parent, this will be empty */
			parent_name?: string | null;
			is_active?: ZohoExpenseReportingTagsOptionIsActive | null;
			is_default?: ZohoExpenseReportingTagsOptionIsDefault | null;
			criteria?: {
				/** Filter ID */
				criteria_id?: string | null;
				tag_id?: ZohoExpenseReportingTagsFilterTagId | null;
				type?: ZohoExpenseReportingTagsFilterType | null;
				/** Options selected for the criteria */
				options?: Array<ZohoExpenseReportingTagsFilterOptionId> | null;
			} | null;
		}> | null;
	}>;

/** The tags and location that is associated as filter for the tag */
export type ZohoExpenseReportingTagsDependentTags = Array<{
	/** Dependent Tag's ID. If the dependent is location, value will be empty */
	dependent_id?: string | null;
	/** Dependent Tag's Name. If the dependent is location, value will be <code>Location</code> */
	dependent_name?: string | null;
	/** The order in which the dependent tags appear. If the dependent is location, value will be empty */
	dependent_order?: number | null;
	/** Type of the dependent. Allowed values: Tag <code>tag</code>, Location <code>location</code> */
	dependent_type?: string | null;
	/** Options selected for the dependent tag. If the dependent is location, this will be empty */
	dependent_options?: Array<{
		/** Dependent Option ID */
		dependent_option_id?: string | null;
		/** Dependent Option Name */
		dependent_option_name?: string | null;
		/** The order in which the options appear. */
		dependent_option_order?: number | null;
	}> | null;
	tag_name?: ZohoExpenseReportingTagsTagName | null;
}>;

/** Depth or how much indentation required of the option in the hierarchy */
export type ZohoExpenseReportingTagsDepth = number;

/** Description */
export type ZohoExpenseReportingTagsDescription = string;

/** Entities that can only be enabled or disabled which can also be called as mono-preference entities. */
export type ZohoExpenseReportingTagsEntities = Array<{
	/** Entity Name<br>Possible Values: <br>Vendor - <code>vendors</code>, <br>Item - <code>items</code>, <br>Expense Report - <code>expense_report</code> */
	entity_name?: string | null;
	/** Is Enabled */
	is_enabled?: boolean | null;
}>;

/** Option ID for the filter. It can be an option ID or flags. <br>Allowed flags: <code>all</code> - Instead of selecting all options, you can send this flag to denote all options of the filter tag or location are selected for the filter to the respective tag. <code>untagged</code> - When you want… */
export type ZohoExpenseReportingTagsFilterOptionId = string;

/** Option Name for the filter. It can be an option name or flags. <br>Allowed flags: <code>All</code> - Instead of selecting all options, you can send this flag to denote all options of the filter tag or location are selected for the filter to the respective tag. <code>Untagged</code> - When you… */
export type ZohoExpenseReportingTagsFilterOptionName = string;

/** Filter tag ID. If the filter 'type' is location, <code>null</code> should be passed */
export type ZohoExpenseReportingTagsFilterTagId = string;

/** Type of filter entity. <br>Allowed values: Tag <code>tag</code> and Location <code>location</code>. <br> */
export type ZohoExpenseReportingTagsFilterType = string;

/** Is segmentation enabled for the tag */
export type ZohoExpenseReportingTagsIsClass = boolean;

/** Is tag still in draft state */
export type ZohoExpenseReportingTagsIsDraft = boolean;

/** Is Mandatory */
export type ZohoExpenseReportingTagsIsMandatory = boolean;

export type ZohoExpenseReportingTagsListReportingTagsResponse = Array<{
	tag_id?: ZohoExpenseReportingTagsTagId | null;
	tag_name?: ZohoExpenseReportingTagsTagName | null;
	tag_order?: ZohoExpenseReportingTagsTagOrder | null;
	description?: ZohoExpenseReportingTagsDescription | null;
	is_active?: ZohoExpenseReportingTagsTagIsActive | null;
	is_mandatory?: ZohoExpenseReportingTagsIsMandatory | null;
	is_class?: ZohoExpenseReportingTagsIsClass | null;
	is_draft?: ZohoExpenseReportingTagsIsDraft | null;
}>;

export type ZohoExpenseReportingTagsMarkDefaultOptionResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseReportingTagsMultiPreferenceEntities = {
	/** Preference type. Currently, only <code>'transaction' and 'line_item'</code> is supported for this node */
	preference?: string | null;
	/** Entities that can only be enabled or disabled */
	entities?: Array<{
		/** Entity Name. Possible Values: <br>Expenses and Purchase Requests - <code>purchases</code> */
		entity_name?: string | null;
		/** Is Enabled */
		is_enabled?: boolean | null;
	}> | null;
};

/** Option ID */
export type ZohoExpenseReportingTagsOptionId = string;

/** Is the option active for the tag */
export type ZohoExpenseReportingTagsOptionIsActive = boolean;

/** Is the option default for the tag */
export type ZohoExpenseReportingTagsOptionIsDefault = boolean;

/** Option Name */
export type ZohoExpenseReportingTagsOptionName = string;

export type ZohoExpenseReportingTagsOptionsDetailPageResponse = {
	code?: number | null;
	message?: string | null;
	dependent_tags?: ZohoExpenseReportingTagsDependentTags | null;
	description?: ZohoExpenseReportingTagsDescription | null;
	is_class?: ZohoExpenseReportingTagsIsClass | null;
	is_draft?: ZohoExpenseReportingTagsIsDraft | null;
	tag_id?: ZohoExpenseReportingTagsTagId | null;
	tag_name?: ZohoExpenseReportingTagsTagName | null;
	options?: ZohoExpenseReportingTagsCriteriaOptionsResponseForDetailsPage | null;
	page_context?: {
		page?: number | null;
		per_page?: number | null;
		has_more_page?: boolean | null;
	} | null;
};

export type ZohoExpenseReportingTagsReportingTagsResponse = {
	tag?: ZohoExpenseReportingTagsTagResponse | null;
};

/** Tag ID */
export type ZohoExpenseReportingTagsTagId = string;

/** Is the tag active */
export type ZohoExpenseReportingTagsTagIsActive = boolean;

/** Tag Name */
export type ZohoExpenseReportingTagsTagName = string;

/** The order in which the tag appears */
export type ZohoExpenseReportingTagsTagOrder = number;

export type ZohoExpenseReportingTagsTagResponse = {
	tag_id?: ZohoExpenseReportingTagsTagId | null;
	tag_name?: ZohoExpenseReportingTagsTagName | null;
	description?: ZohoExpenseReportingTagsDescription | null;
	is_mandatory?: ZohoExpenseReportingTagsIsMandatory | null;
	entities?: ZohoExpenseReportingTagsEntities | null;
	multi_preference_entities?: ZohoExpenseReportingTagsMultiPreferenceEntities | null;
};

export type ZohoExpenseReportingTagsUpdateCriteriaResponse = {
	message?: string | null;
};

export type ZohoExpenseReportingTagsUpdateOptionsResponse = {
	message?: string | null;
};

export type ZohoExpenseTaxesCreateATaxResponse = {
	code?: number | null;
	message?: string | null;
	tax?: ZohoExpenseTaxesTaxResponse | null;
};

export type ZohoExpenseTaxesDeleteATaxResponse = {
	code?: number | null;
	message?: string | null;
};

/** Whether it is a value added tax. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseTaxesIsValueAdded = boolean;

export type ZohoExpenseTaxesRetrieveDetailsOfATaxGroupResponse = {
	code?: number | null;
	message?: string | null;
	tax_group?: {
		tax_group_id?: ZohoExpenseTaxesTaxGroupId | null;
		tax_group_name?: ZohoExpenseTaxesTaxGroupName | null;
		tax_group_percentage?: ZohoExpenseTaxesTaxGroupPercentage | null;
		taxes?: Array<{
			tax_id?: ZohoExpenseTaxesTaxId | null;
			tax_name?: ZohoExpenseTaxesTaxName | null;
			tax_percentage?: ZohoExpenseTaxesTaxPercentage | null;
			tax_type?: ZohoExpenseTaxesTaxType | null;
		}> | null;
	} | null;
};

export type ZohoExpenseTaxesRetrieveDetailsOfATaxResponse = {
	code?: number | null;
	message?: string | null;
	tax?: {
		tax_id?: ZohoExpenseTaxesTaxId | null;
		tax_name?: ZohoExpenseTaxesTaxName | null;
		tax_percentage?: ZohoExpenseTaxesTaxPercentage | null;
		tax_type?: ZohoExpenseTaxesTaxType | null;
		is_value_added?: ZohoExpenseTaxesIsValueAdded | null;
	} | null;
};

export type ZohoExpenseTaxesRetrieveListOfTaxesResponse = {
	code?: number | null;
	message?: string | null;
	taxes?: Array<{
		tax_id?: ZohoExpenseTaxesTaxId | null;
		tax_name?: ZohoExpenseTaxesTaxName | null;
		tax_percentage?: ZohoExpenseTaxesTaxPercentage | null;
		tax_type?: ZohoExpenseTaxesTaxType | null;
		is_value_added?: ZohoExpenseTaxesIsValueAdded | null;
		tax_authority_id?: ZohoExpenseTaxesTaxAuthorityId | null;
		tax_authority_name?: ZohoExpenseTaxesTaxAuthorityName | null;
	}> | null;
};

export type ZohoExpenseTaxesTaxResponse = {
	tax_id?: ZohoExpenseTaxesTaxId | null;
	tax_name?: ZohoExpenseTaxesTaxName | null;
	tax_percentage?: ZohoExpenseTaxesTaxPercentage | null;
	tax_type?: ZohoExpenseTaxesTaxType | null;
	is_value_added?: ZohoExpenseTaxesIsValueAdded | null;
	tax_authority_id?: ZohoExpenseTaxesTaxAuthorityId | null;
	tax_authority_name?: ZohoExpenseTaxesTaxAuthorityName | null;
};

/** Unique Id of the Tax Agency. */
export type ZohoExpenseTaxesTaxAuthorityId = string;

/** Name of the Tax Agency. */
export type ZohoExpenseTaxesTaxAuthorityName = string;

/** Unique ID for tax group generated by the server. This is used as an identifier. */
export type ZohoExpenseTaxesTaxGroupId = string;

/** Name of the tax group. */
export type ZohoExpenseTaxesTaxGroupName = string;

/** Total percentage of the tax group. */
export type ZohoExpenseTaxesTaxGroupPercentage = number;

/** Unique ID for tax generated by the server. This is used as an identifier. */
export type ZohoExpenseTaxesTaxId = string;

/** Name of the tax. */
export type ZohoExpenseTaxesTaxName = string;

/** Tax percentage. */
export type ZohoExpenseTaxesTaxPercentage = number;

/** Type of tax. Possible values are <code>tax</code> or <code>compound_tax</code> or <code>tax_group</code>. */
export type ZohoExpenseTaxesTaxType = string;

export type ZohoExpenseTaxesUpdateDetailsOfATaxResponse = {
	code?: number | null;
	message?: string | null;
	tax?: {
		tax_id?: ZohoExpenseTaxesTaxId | null;
		tax_name?: ZohoExpenseTaxesTaxName | null;
		tax_percentage?: ZohoExpenseTaxesTaxPercentage | null;
		tax_type?: ZohoExpenseTaxesTaxType | null;
		is_value_added?: ZohoExpenseTaxesIsValueAdded | null;
	} | null;
};

export type ZohoExpenseTripsApproveATripRequestResponse = {
	code?: number | null;
	message?: string | null;
};

/** Date of trip Approval. */
export type ZohoExpenseTripsApprovedDate = string;

/** Department Name of the Approver. */
export type ZohoExpenseTripsApproverDepartmentName = string;

/** Email ID of the current approver. */
export type ZohoExpenseTripsApproverEmail = string;

/** Employee Number of the Approver. */
export type ZohoExpenseTripsApproverEmployeeNo = string;

/** Unique ID for the current approver. */
export type ZohoExpenseTripsApproverId = string;

/** Current approver name. */
export type ZohoExpenseTripsApproverName = string;

/** Budget amount for the trip. */
export type ZohoExpenseTripsBudget = {
	/** Budget amount for the trip. */
	amount?: number | null;
	/** Unique ID for currency. */
	currency_id?: string | null;
	/** Exchange rate of the currency with respect to base currency. */
	exchange_rate?: number | null;
};

/** Purpose of the trip. */
export type ZohoExpenseTripsBusinessPurpose = string;

export type ZohoExpenseTripsCancelATripResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseTripsCloseATripResponse = {
	code?: number | null;
	message?: string | null;
};

/** Comment associated with the trip. */
export type ZohoExpenseTripsComment = {
	/** Any comments about the trip. */
	description?: string | null;
	/** Unique ID of the person who commented. */
	commented_by_id?: string | null;
	/** Name of the User Commented. */
	commented_by?: string | null;
};

/** List of comments associated with the trip. */
export type ZohoExpenseTripsComments = Array<ZohoExpenseTripsComment>;

export type ZohoExpenseTripsCreateATripResponse = {
	code?: number | null;
	message?: string | null;
	trip?: ZohoExpenseTripsTrip | null;
};

/** Email ID of the person who created the trip. */
export type ZohoExpenseTripsCreatedByEmail = string;

/** Unique ID of the person who created the trip. */
export type ZohoExpenseTripsCreatedById = string;

/** Name of the person who created the trip. */
export type ZohoExpenseTripsCreatedByName = string;

/** Date when the trip was created. */
export type ZohoExpenseTripsCreatedDate = string;

/** Time when the trip was created. */
export type ZohoExpenseTripsCreatedTime = string;

/** Custom field added to the trip. */
export type ZohoExpenseTripsCustomField = {
	/** Unique ID for the Custom Field. */
	customfield_id?: string | null;
	/** Data Type of the Custom Field. */
	data_type?: string | null;
	/** Whether the Custom Field is Active. It can either be <code>true</code> or <code>false</code>. */
	is_active?: boolean | null;
	/** Whether the Custom Field is Mandatory. It can either be <code>true</code> or <code>false</code>. */
	is_mandatory?: boolean | null;
	/** Label for the Custom Field. */
	label?: string | null;
	/** Value entered in the Custom Field. */
	value?: string | null;
};

/** Custom field added. */
export type ZohoExpenseTripsCustomFields = Array<ZohoExpenseTripsCustomField>;

/** Unique ID of the customer associated with the trip. */
export type ZohoExpenseTripsCustomerId = string;

/** Name of the customer associated with the trip. */
export type ZohoExpenseTripsCustomerName = string;

export type ZohoExpenseTripsDeleteATripRequestResponse = {
	code?: number | null;
	message?: string | null;
};

/** Unique ID of the department. */
export type ZohoExpenseTripsDepartmentId = string;

/** Name of the department. */
export type ZohoExpenseTripsDepartmentName = string;

/** Place of departure. */
export type ZohoExpenseTripsDeparture = string;

/** Any comments about the trip. */
export type ZohoExpenseTripsDescription = string;

/** Destination City of the trip. */
export type ZohoExpenseTripsDestinationCity = string;

/** Destination Country of the trip. */
export type ZohoExpenseTripsDestinationCountry = string;

/** Enter the two-letter alpha-2 country code for the trip's destination country (for example, US for the United States, AU for Australia).<strong> This field is required when <code>travel_type</code> is set to <code>international</code></strong>. */
export type ZohoExpenseTripsDestinationCountryCode = string;

/** Details of a document attached to the trip. */
export type ZohoExpenseTripsDocument = {
	/** Name of the Document. */
	file_name?: string | null;
	/** Formatted value of File Size. */
	file_size_formatted?: string | null;
	/** Order of the Attached Document. */
	attachment_order?: number | null;
	/** Unique Id for the Document. */
	document_id?: string | null;
};

/** Details of Documents attached. */
export type ZohoExpenseTripsDocuments = Array<ZohoExpenseTripsDocument>;

/** Employee Number of the owner of the trip. */
export type ZohoExpenseTripsEmployeeNumber = string;

/** End date of the trip. */
export type ZohoExpenseTripsEndDate = string;

/** Whether the customer needs to be billed for the trip. */
export type ZohoExpenseTripsIsBillable = boolean;

/** Indicates whether visa assistance is required for an international trip. Set this to true if the traveller requires assistance obtaining a visa for the destination country, or false otherwise. <strong>This field can only be specified when <code>travel_type</code> is… */
export type ZohoExpenseTripsIsVisaRequired = boolean;

/** A single trip itinerary. Each itinerary object must include only the sub-object that matches its <code>travel_mode</code>. For example, include the <code>flight</code> object when <code>travel_mode</code> is <code>flight</code>, the <code>hotel</code> object when <code>travel_mode</code> is… */
export type ZohoExpenseTripsItinerary = {
	/** Unique ID of the trip itinerary. When provided, the existing itinerary with this ID is updated. When omitted, a new itinerary is created. */
	itinerary_id?: (string | number) | null;
	/** The mode of travel and accommodation for this itinerary. Accepted values: <ul> <li><code>flight</code></li> <li><code>hotel</code></li> <li><code>car</code></li> <li><code>train</code></li> <li><code>bus</code></li> <li><code>ferry</code></li> </ul> Each itinerary object must include only the… */
	travel_mode?: string | null;
	/** Whether it is a personal itinerary booking. */
	is_personal_travel?: boolean | null;
	/** Any comments about the trip itinerary. */
	description?: string | null;
	flight?: ZohoExpenseTripsItineraryFlight | null;
	car?: ZohoExpenseTripsItineraryCar | null;
	bus?: ZohoExpenseTripsItineraryBus | null;
	train?: ZohoExpenseTripsItineraryTrain | null;
	hotel?: ZohoExpenseTripsItineraryHotel | null;
	ferry?: ZohoExpenseTripsItineraryFerry | null;
};

/** Bus itinerary details. <strong>Required when <code>travel_mode</code> is <code>bus</code></strong>. Must not be included for any other travel mode. */
export type ZohoExpenseTripsItineraryBus = {
	/** Departure point of the bus. */
	departure_city?: string | null;
	/** Departure date of the bus. */
	departure_date?: string | null;
	/** Arrival point of the bus. */
	arrival_city?: string | null;
};

/** Car itinerary details. <strong>Required when <code>travel_mode</code> is <code>car</code></strong>. Must not be included for any other travel mode. */
export type ZohoExpenseTripsItineraryCar = {
	/** The location from where the traveler wants the rental car to pick them up. This is typically a city name, or specific address. */
	pick_up_location?: string | null;
	/** The location at which the traveler wants the rental car to drop them off. This can be the same as or different from the <code>pick_up_location</code>. */
	pick_up_date?: string | null;
	/** Drop-off location for car rental. */
	drop_off_location?: string | null;
	/** Drop-off date for car rental. */
	drop_off_date?: string | null;
	/** Car type preference for the traveller. Allowed values: <code>small</code>, <code>medium</code>, <code>large</code>, <code>estate</code>, <code>premium</code>, <code>people_carrier</code>, <code>suv</code>. */
	car_type?: string | null;
	/** Specifies whether a driver is required for the car rental. Set this to <code>available_free</code> if a driver is needed, or <code>not_available</code> if a driver is not required. */
	driver_type?: string | null;
};

/** Ferry itinerary details. <strong>Required when <code>travel_mode</code> is <code>ferry</code></strong>. Must not be included for any other travel mode. */
export type ZohoExpenseTripsItineraryFerry = {
	/** Departure point of the ferry. */
	departure_city?: string | null;
	/** Departure date of the ferry. */
	departure_date?: string | null;
	/** Arrival point of the ferry. */
	arrival_city?: string | null;
};

/** Flight itinerary details. <strong>Required when <code>travel_mode</code> is <code>flight</code></strong> . Must not be included for any other travel mode. */
export type ZohoExpenseTripsItineraryFlight = {
	/** Unique three-letter geocode used to identify the departure airport location. */
	departure_airport_code?: string | null;
	/** Date of departure of the flight. */
	departure_date?: string | null;
	/** Unique three-letter geocode used to identify the arrival airport location. */
	arrival_airport_code?: string | null;
	/** The meal preference for the traveller on the flight. Accepted values are: <br/><code>avml</code> (Asian Vegetarian Meal), <code>vgml</code> (Vegetarian Meal (non-dairy)), <code>vlml</code> (Vegetarian Meal (lacto-ovo)), <code>vjml</code> (Vegetarian Jain Meal), <code>bbml</code> (Baby Meal),… */
	meal_type?: string | null;
	/** Seat preference for the traveller in flight. Allowed values: <code>window</code>, <code>aisle</code>, <code>middle</code>. */
	seat_type?: string | null;
	/** Class preference for the traveller in flight. Allowed values: <code>none</code>, <code>first</code>, <code>economy</code>, <code>premium_economy</code>, <code>business</code>. */
	class?: string | null;
	/** Time preference for the traveller in flight. Allowed values: <code>morning</code>, <code>afternoon</code>, <code>evening</code>, <code>night</code>. */
	time_preference?: string | null;
};

/** Hotel itinerary details. <strong>Required when <code>travel_mode</code> is <code>hotel</code></strong>. Must not be included for any other travel mode. */
export type ZohoExpenseTripsItineraryHotel = {
	/** Check-in date for the hotel. */
	check_in_date?: string | null;
	/** Check-out date for the hotel. */
	check_out_date?: string | null;
	/** Location of the hotel. */
	city?: string | null;
};

/** Train itinerary details. <strong>Required when <code>travel_mode</code> is <code>train</code></strong>. Must not be included for any other travel mode. */
export type ZohoExpenseTripsItineraryTrain = {
	/** Departure point of the train. */
	departure_city?: string | null;
	/** Departure date of the train. */
	departure_date?: string | null;
	/** Arrival point of the train. */
	arrival_city?: string | null;
};

/** Time when the trip was last modified. */
export type ZohoExpenseTripsLastModifiedTime = string;

/** Date of previous submission. */
export type ZohoExpenseTripsLastSubmittedDate = string;

/** Email Id of Next Approver. */
export type ZohoExpenseTripsNextApproverEmail = string;

/** Unique ID of the Next Approver. */
export type ZohoExpenseTripsNextApproverId = string;

/** Name of the Next Approver. */
export type ZohoExpenseTripsNextApproverName = string;

/** Co-travellers on the trip. */
export type ZohoExpenseTripsOtherTraveller = {
	/** Unique ID of the co-traveller of the trip. */
	user_id?: number | null;
};

/** Unique ID of the policy applied to the trip request. */
export type ZohoExpenseTripsPolicyId = string;

/** Name of the Policy. */
export type ZohoExpenseTripsPolicyName = string;

/** Department Name of the Previous Approver. */
export type ZohoExpenseTripsPreviousApproverDepartmentName = string;

/** Email ID of the Previous Approver. */
export type ZohoExpenseTripsPreviousApproverEmail = string;

/** Employee Number of the Previous Approver. */
export type ZohoExpenseTripsPreviousApproverEmployeeNo = string;

/** Unique ID of Previous Approver. */
export type ZohoExpenseTripsPreviousApproverId = string;

/** Name of the Previous Approver. */
export type ZohoExpenseTripsPreviousApproverName = string;

/** Unique ID of the project associated with the trip. */
export type ZohoExpenseTripsProjectId = string;

/** Name of the project associated with the trip. */
export type ZohoExpenseTripsProjectName = string;

export type ZohoExpenseTripsRejectATripRequestResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseTripsRetrieveDetailsOfATripResponse = {
	code?: number | null;
	message?: string | null;
	trip?: ZohoExpenseTripsTrip | null;
};

export type ZohoExpenseTripsRetrieveListOfAllTripsResponse = {
	code?: number | null;
	message?: string | null;
	trips?: Array<{
		trip_id?: ZohoExpenseTripsTripId | null;
		travel_type?: ZohoExpenseTripsTravelType | null;
		trip_name?: ZohoExpenseTripsTripName | null;
		destination_country_code?: ZohoExpenseTripsDestinationCountryCode | null;
		policy_id?: ZohoExpenseTripsPolicyId | null;
		policy_name?: ZohoExpenseTripsPolicyName | null;
		is_visa_required?: ZohoExpenseTripsIsVisaRequired | null;
		start_date?: ZohoExpenseTripsStartDate | null;
		end_date?: ZohoExpenseTripsEndDate | null;
		trip_number?: ZohoExpenseTripsTripNumber | null;
		business_purpose?: ZohoExpenseTripsBusinessPurpose | null;
		description?: ZohoExpenseTripsDescription | null;
		departure?: ZohoExpenseTripsDeparture | null;
		destination_country?: ZohoExpenseTripsDestinationCountry | null;
		destination_city?: ZohoExpenseTripsDestinationCity | null;
		is_billable?: ZohoExpenseTripsIsBillable | null;
		customer_id?: ZohoExpenseTripsCustomerId | null;
		project_id?: ZohoExpenseTripsProjectId | null;
		project_name?: ZohoExpenseTripsProjectName | null;
		customer_name?: ZohoExpenseTripsCustomerName | null;
		status?: ZohoExpenseTripsStatus | null;
		custom_fields?: ZohoExpenseTripsCustomFields | null;
		submitted_date?: ZohoExpenseTripsSubmittedDate | null;
		last_submitted_date?: ZohoExpenseTripsLastSubmittedDate | null;
		approved_date?: ZohoExpenseTripsApprovedDate | null;
		approver_id?: ZohoExpenseTripsApproverId | null;
		approver_name?: ZohoExpenseTripsApproverName | null;
		approver_email?: ZohoExpenseTripsApproverEmail | null;
		submitted_to_id?: ZohoExpenseTripsSubmittedToId | null;
		submitted_to_name?: ZohoExpenseTripsSubmittedToName | null;
		submitted_to_email?: ZohoExpenseTripsSubmittedToEmail | null;
		submitted_to_employee_no?: ZohoExpenseTripsSubmittedToEmployeeNo | null;
		submitted_to_department_name?: ZohoExpenseTripsSubmittedToDepartmentName | null;
		submitted_by?: ZohoExpenseTripsSubmittedBy | null;
		submitter_name?: ZohoExpenseTripsSubmitterName | null;
		submitter_email?: ZohoExpenseTripsSubmitterEmail | null;
		submitter_employee_no?: ZohoExpenseTripsSubmitterEmployeeNo | null;
		submitter_department_name?: ZohoExpenseTripsSubmitterDepartmentName | null;
		employee_number?: ZohoExpenseTripsEmployeeNumber | null;
		department_id?: ZohoExpenseTripsDepartmentId | null;
		department_name?: ZohoExpenseTripsDepartmentName | null;
		next_approver_id?: ZohoExpenseTripsNextApproverId | null;
		next_approver_email?: ZohoExpenseTripsNextApproverEmail | null;
		next_approver_name?: ZohoExpenseTripsNextApproverName | null;
		approver_employee_no?: ZohoExpenseTripsApproverEmployeeNo | null;
		approver_department_name?: ZohoExpenseTripsApproverDepartmentName | null;
		previous_approver_id?: ZohoExpenseTripsPreviousApproverId | null;
		previous_approver_name?: ZohoExpenseTripsPreviousApproverName | null;
		previous_approver_email?: ZohoExpenseTripsPreviousApproverEmail | null;
		previous_approver_employee_no?: ZohoExpenseTripsPreviousApproverEmployeeNo | null;
		previous_approver_department_name?: ZohoExpenseTripsPreviousApproverDepartmentName | null;
		comments?: ZohoExpenseTripsComments | null;
		created_time?: ZohoExpenseTripsCreatedTime | null;
		created_date?: ZohoExpenseTripsCreatedDate | null;
		last_modified_time?: ZohoExpenseTripsLastModifiedTime | null;
		created_by_id?: ZohoExpenseTripsCreatedById | null;
		created_by_name?: ZohoExpenseTripsCreatedByName | null;
		created_by_email?: ZohoExpenseTripsCreatedByEmail | null;
		user_id?: ZohoExpenseTripsUserId | null;
		user_name?: ZohoExpenseTripsUserName | null;
		user_email?: ZohoExpenseTripsUserEmail | null;
		user_employee_no?: ZohoExpenseTripsUserEmployeeNo | null;
		user_department_name?: ZohoExpenseTripsUserDepartmentName | null;
		documents?: ZohoExpenseTripsDocuments | null;
	}> | null;
	/** Pagination and list context. */
	page_context?: {
		page?: number | null;
		per_page?: number | null;
		has_more_page?: boolean | null;
	} | null;
};

/** Start date of the trip. */
export type ZohoExpenseTripsStartDate = string;

/** Status of the trip. */
export type ZohoExpenseTripsStatus = string;

/** Unique ID of the submitter. */
export type ZohoExpenseTripsSubmittedBy = string;

/** Date of trip submission. */
export type ZohoExpenseTripsSubmittedDate = string;

/** Department Name of the person to whom the trip was submitted first. */
export type ZohoExpenseTripsSubmittedToDepartmentName = string;

/** Email ID of the person to whom the trip was submitted first. */
export type ZohoExpenseTripsSubmittedToEmail = string;

/** Employee Number of the person to whom the trip was submitted first. */
export type ZohoExpenseTripsSubmittedToEmployeeNo = string;

/** Unique ID of the person to whom the trip was submitted first. */
export type ZohoExpenseTripsSubmittedToId = string;

/** Name of the person to whom the trip was submitted first. */
export type ZohoExpenseTripsSubmittedToName = string;

/** Department Name of the submitter. */
export type ZohoExpenseTripsSubmitterDepartmentName = string;

/** Email ID of the submitter. */
export type ZohoExpenseTripsSubmitterEmail = string;

/** Employee Number of the submitter. */
export type ZohoExpenseTripsSubmitterEmployeeNo = string;

/** Name of the submitter. */
export type ZohoExpenseTripsSubmitterName = string;

/** Whether the trip is an <code>international</code> or <code>domestic</code> trip. */
export type ZohoExpenseTripsTravelType = string;

export type ZohoExpenseTripsTrip = {
	trip_id?: ZohoExpenseTripsTripId | null;
	travel_type?: ZohoExpenseTripsTravelType | null;
	trip_name?: ZohoExpenseTripsTripName | null;
	destination_country_code?: ZohoExpenseTripsDestinationCountryCode | null;
	policy_id?: ZohoExpenseTripsPolicyId | null;
	policy_name?: ZohoExpenseTripsPolicyName | null;
	is_visa_required?: ZohoExpenseTripsIsVisaRequired | null;
	start_date?: ZohoExpenseTripsStartDate | null;
	end_date?: ZohoExpenseTripsEndDate | null;
	trip_number?: ZohoExpenseTripsTripNumber | null;
	business_purpose?: ZohoExpenseTripsBusinessPurpose | null;
	departure?: ZohoExpenseTripsDeparture | null;
	destination_country?: ZohoExpenseTripsDestinationCountry | null;
	destination_city?: ZohoExpenseTripsDestinationCity | null;
	is_billable?: ZohoExpenseTripsIsBillable | null;
	customer_id?: ZohoExpenseTripsCustomerId | null;
	project_id?: ZohoExpenseTripsProjectId | null;
	project_name?: ZohoExpenseTripsProjectName | null;
	customer_name?: ZohoExpenseTripsCustomerName | null;
	budget?: ZohoExpenseTripsBudget | null;
	status?: ZohoExpenseTripsStatus | null;
	custom_fields?: ZohoExpenseTripsCustomFields | null;
	submitted_date?: ZohoExpenseTripsSubmittedDate | null;
	last_submitted_date?: ZohoExpenseTripsLastSubmittedDate | null;
	approved_date?: ZohoExpenseTripsApprovedDate | null;
	approver_id?: ZohoExpenseTripsApproverId | null;
	approver_name?: ZohoExpenseTripsApproverName | null;
	approver_email?: ZohoExpenseTripsApproverEmail | null;
	submitted_to_id?: ZohoExpenseTripsSubmittedToId | null;
	submitted_to_name?: ZohoExpenseTripsSubmittedToName | null;
	submitted_to_email?: ZohoExpenseTripsSubmittedToEmail | null;
	submitted_to_employee_no?: ZohoExpenseTripsSubmittedToEmployeeNo | null;
	submitted_to_department_name?: ZohoExpenseTripsSubmittedToDepartmentName | null;
	submitted_by?: ZohoExpenseTripsSubmittedBy | null;
	submitter_name?: ZohoExpenseTripsSubmitterName | null;
	submitter_email?: ZohoExpenseTripsSubmitterEmail | null;
	submitter_employee_no?: ZohoExpenseTripsSubmitterEmployeeNo | null;
	submitter_department_name?: ZohoExpenseTripsSubmitterDepartmentName | null;
	employee_number?: ZohoExpenseTripsEmployeeNumber | null;
	department_id?: ZohoExpenseTripsDepartmentId | null;
	department_name?: ZohoExpenseTripsDepartmentName | null;
	next_approver_id?: ZohoExpenseTripsNextApproverId | null;
	next_approver_email?: ZohoExpenseTripsNextApproverEmail | null;
	next_approver_name?: ZohoExpenseTripsNextApproverName | null;
	approver_employee_no?: ZohoExpenseTripsApproverEmployeeNo | null;
	approver_department_name?: ZohoExpenseTripsApproverDepartmentName | null;
	previous_approver_id?: ZohoExpenseTripsPreviousApproverId | null;
	previous_approver_name?: ZohoExpenseTripsPreviousApproverName | null;
	previous_approver_email?: ZohoExpenseTripsPreviousApproverEmail | null;
	previous_approver_employee_no?: ZohoExpenseTripsPreviousApproverEmployeeNo | null;
	previous_approver_department_name?: ZohoExpenseTripsPreviousApproverDepartmentName | null;
	/** Co-travellers on the trip. Returned only in GET detail. */
	other_travellers?: Array<ZohoExpenseTripsOtherTraveller> | null;
	/** A list of itineraries for the trip. */
	itineraries?: Array<ZohoExpenseTripsItinerary> | null;
	/** Number of days of the trip. */
	no_of_days?: number | null;
	comments?: ZohoExpenseTripsComments | null;
	created_time?: ZohoExpenseTripsCreatedTime | null;
	created_date?: ZohoExpenseTripsCreatedDate | null;
	last_modified_time?: ZohoExpenseTripsLastModifiedTime | null;
	documents?: ZohoExpenseTripsDocuments | null;
	created_by_id?: ZohoExpenseTripsCreatedById | null;
	created_by_name?: ZohoExpenseTripsCreatedByName | null;
	user_id?: ZohoExpenseTripsUserId | null;
	user_name?: ZohoExpenseTripsUserName | null;
	user_email?: ZohoExpenseTripsUserEmail | null;
	created_by_email?: ZohoExpenseTripsCreatedByEmail | null;
};

/** Unique ID generated by the server. This is used as a identifier. */
export type ZohoExpenseTripsTripId = string;

/** Name for the trip request. */
export type ZohoExpenseTripsTripName = string;

/** Trip's unique number */
export type ZohoExpenseTripsTripNumber = string;

export type ZohoExpenseTripsUpdateATripResponse = {
	code?: number | null;
	message?: string | null;
	trip?: ZohoExpenseTripsTrip | null;
};

/** Department of the user */
export type ZohoExpenseTripsUserDepartmentName = string;

/** Email Id of the User. */
export type ZohoExpenseTripsUserEmail = string;

/** Employee number of the user */
export type ZohoExpenseTripsUserEmployeeNo = string;

/** Unique ID of the owner of the trip. */
export type ZohoExpenseTripsUserId = string;

/** Name of the User. */
export type ZohoExpenseTripsUserName = string;

/** Limit of the amount being approved. */
export type ZohoExpenseUsersApprovalAmountLimit = number;

/** Email ID of the user getting approved by. */
export type ZohoExpenseUsersApprovesToEmail = string;

/** ID of the User getting approved by. */
export type ZohoExpenseUsersApprovesToId = string;

/** Name of to user getting approved by. */
export type ZohoExpenseUsersApprovesToName = string;

export type ZohoExpenseUsersAssignARoleToUserResponse = {
	code?: number | null;
	message?: string | null;
};

/** Type of Bank Account. */
export type ZohoExpenseUsersBankAccountType = string;

/** Name of the bank. */
export type ZohoExpenseUsersBankName = string;

/** Whether the the user is allowed to approve. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseUsersCanApprove = boolean;

export type ZohoExpenseUsersCreateAnUserResponse = {
	code?: number | null;
	message?: string | null;
	user?: ZohoExpenseUsersUser | null;
};

/** Time at which this user was created. */
export type ZohoExpenseUsersCreatedTime = string;

/** Custom Fields added. */
export type ZohoExpenseUsersCustomFields = Array<{
	customfield_id?: ZohoExpenseUsersCustomfieldId | null;
	data_type?: ZohoExpenseUsersDataType | null;
	is_active?: ZohoExpenseUsersIsActive | null;
	is_basecurrency_amount?: ZohoExpenseUsersIsBasecurrencyAmount | null;
	is_mandatory?: ZohoExpenseUsersIsMandatory | null;
	label?: ZohoExpenseUsersLabel | null;
	value?: ZohoExpenseUsersValue | null;
}>;

/** Unique ID for the Custom Field. */
export type ZohoExpenseUsersCustomfieldId = string;

/** Data Type of the Custom Field. */
export type ZohoExpenseUsersDataType = string;

/** Date Of Birth of the User. */
export type ZohoExpenseUsersDateOfBirth = string;

/** Date of Joining of the User. */
export type ZohoExpenseUsersDateOfJoining = string;

/** Email Id of the Approver for a user. */
export type ZohoExpenseUsersDefaultApproverEmail = string;

/** ID of the Approver. */
export type ZohoExpenseUsersDefaultApproverId = string;

/** Name of the Approver for a user. */
export type ZohoExpenseUsersDefaultApproverName = string;

export type ZohoExpenseUsersDeleteAnUserResponse = {
	code?: number | null;
	message?: string | null;
};

/** Unique ID for the department. */
export type ZohoExpenseUsersDepartmentId = string;

/** Name of the department. */
export type ZohoExpenseUsersDepartmentName = string;

/** Unique ID for the designation generated by server. */
export type ZohoExpenseUsersDesignationId = string;

/** Name of the designation. */
export type ZohoExpenseUsersDesignationName = string;

/** Active Email ID of the user. */
export type ZohoExpenseUsersEmail = string;

/** Registered Email Ids of the user. */
export type ZohoExpenseUsersEmailIds = Array<{
	email?: ZohoExpenseUsersEmail | null;
	is_selected?: ZohoExpenseUsersIsSelected | null;
}>;

/** Number of the employee. */
export type ZohoExpenseUsersEmployeeNumber = string;

/** First Name of the User. */
export type ZohoExpenseUsersFirstName = string;

/** Gender of the User. */
export type ZohoExpenseUsersGender = string;

/** Whether the Custom Field is Active. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseUsersIsActive = boolean;

/** Whether the Custom Field is Base Currency Amount. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseUsersIsBasecurrencyAmount = boolean;

/** Whether the the user is a Current User or not. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseUsersIsCurrentUser = boolean;

/** Whether the the user is from CRM. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseUsersIsFromCrm = boolean;

/** Whether the Custom Field is Mandatory. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseUsersIsMandatory = boolean;

/** Whether selected as active. It can either be <code>true</code> or <code>false</code>. */
export type ZohoExpenseUsersIsSelected = boolean;

/** Label for the Custom Field. */
export type ZohoExpenseUsersLabel = string;

/** Time at which this user's details were last modified. */
export type ZohoExpenseUsersLastModifiedTime = string;

/** Last Name of the User. */
export type ZohoExpenseUsersLastName = string;

export type ZohoExpenseUsersMakeAnUserActiveResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoExpenseUsersMakeAnUserInactiveResponse = {
	code?: number | null;
	message?: string | null;
};

/** Mobile Number of the User. */
export type ZohoExpenseUsersMobile = number;

/** Name of the user. */
export type ZohoExpenseUsersName = string;

/** Url of the profile photo. */
export type ZohoExpenseUsersPhotoUrl = string;

/** Unique ID for the Policy. */
export type ZohoExpenseUsersPolicyId = string;

/** Name of the Policy. */
export type ZohoExpenseUsersPolicyName = string;

export type ZohoExpenseUsersRetrieveDetailsOfAnUserResponse = {
	code?: number | null;
	message?: string | null;
	user?: ZohoExpenseUsersUser | null;
};

export type ZohoExpenseUsersRetrieveListOfUsersResponse = {
	code?: number | null;
	message?: string | null;
	users?: Array<{
		user_id?: ZohoExpenseUsersUserId | null;
		role_id?: ZohoExpenseUsersRoleId | null;
		name?: ZohoExpenseUsersName | null;
		email?: ZohoExpenseUsersEmail | null;
		user_role?: ZohoExpenseUsersUserRole | null;
		user_type?: ZohoExpenseUsersUserType | null;
		can_approve?: ZohoExpenseUsersCanApprove | null;
		status?: ZohoExpenseUsersStatus | null;
		default_approver_id?: ZohoExpenseUsersDefaultApproverId | null;
		default_approver_name?: ZohoExpenseUsersDefaultApproverName | null;
		default_approver_email?: ZohoExpenseUsersDefaultApproverEmail | null;
		is_from_crm?: ZohoExpenseUsersIsFromCrm | null;
		is_current_user?: ZohoExpenseUsersIsCurrentUser | null;
		photo_url?: ZohoExpenseUsersPhotoUrl | null;
		approves_to_id?: ZohoExpenseUsersApprovesToId | null;
		approves_to_name?: ZohoExpenseUsersApprovesToName | null;
		approves_to_email?: ZohoExpenseUsersApprovesToEmail | null;
		submission_amount_limit?: ZohoExpenseUsersSubmissionAmountLimit | null;
		approval_amount_limit?: ZohoExpenseUsersApprovalAmountLimit | null;
		created_time?: ZohoExpenseUsersCreatedTime | null;
		last_modified_time?: ZohoExpenseUsersLastModifiedTime | null;
		user_mail_in_id?: ZohoExpenseUsersUserMailInId | null;
		employee_number?: ZohoExpenseUsersEmployeeNumber | null;
		department_id?: ZohoExpenseUsersDepartmentId | null;
		department_name?: ZohoExpenseUsersDepartmentName | null;
		policy_id?: ZohoExpenseUsersPolicyId | null;
		policy_name?: ZohoExpenseUsersPolicyName | null;
	}> | null;
};

/** Unique ID for the role of user. */
export type ZohoExpenseUsersRoleId = string;

/** Status of the user. It can either be <code>active</code> or <code>inactive</code> or <code>deleted</code> or <code>invited</code>. */
export type ZohoExpenseUsersStatus = string;

/** Limit of the amount being submitted. */
export type ZohoExpenseUsersSubmissionAmountLimit = number;

export type ZohoExpenseUsersUpdateDetailsOfAnUserResponse = {
	code?: number | null;
	message?: string | null;
	user_id?: ZohoExpenseUsersUserId | null;
	name?: ZohoExpenseUsersName | null;
	first_name?: ZohoExpenseUsersFirstName | null;
	last_name?: ZohoExpenseUsersLastName | null;
	email?: ZohoExpenseUsersEmail | null;
	email_ids?: ZohoExpenseUsersEmailIds | null;
	status?: ZohoExpenseUsersStatus | null;
	role_id?: ZohoExpenseUsersRoleId | null;
	user_role?: ZohoExpenseUsersUserRole | null;
	user_type?: ZohoExpenseUsersUserType | null;
	photo_url?: ZohoExpenseUsersPhotoUrl | null;
	default_approver_id?: ZohoExpenseUsersDefaultApproverId | null;
	default_approver_name?: ZohoExpenseUsersDefaultApproverName | null;
	default_approver_email?: ZohoExpenseUsersDefaultApproverEmail | null;
	created_time?: ZohoExpenseUsersCreatedTime | null;
	last_modified_time?: ZohoExpenseUsersLastModifiedTime | null;
	approves_to_id?: ZohoExpenseUsersApprovesToId | null;
	approves_to_name?: ZohoExpenseUsersApprovesToName | null;
	approves_to_email?: ZohoExpenseUsersApprovesToEmail | null;
	submission_amount_limit?: ZohoExpenseUsersSubmissionAmountLimit | null;
	approval_amount_limit?: ZohoExpenseUsersApprovalAmountLimit | null;
	employee_number?: ZohoExpenseUsersEmployeeNumber | null;
	department_id?: ZohoExpenseUsersDepartmentId | null;
	department_name?: ZohoExpenseUsersDepartmentName | null;
	designation_name?: ZohoExpenseUsersDesignationName | null;
	designation_id?: ZohoExpenseUsersDesignationId | null;
	date_of_birth?: ZohoExpenseUsersDateOfBirth | null;
	date_of_joining?: ZohoExpenseUsersDateOfJoining | null;
	mobile?: ZohoExpenseUsersMobile | null;
	gender?: ZohoExpenseUsersGender | null;
	policy_id?: ZohoExpenseUsersPolicyId | null;
	policy_name?: ZohoExpenseUsersPolicyName | null;
	bank_name?: ZohoExpenseUsersBankName | null;
	bank_account_type?: ZohoExpenseUsersBankAccountType | null;
	custom_fields?: ZohoExpenseUsersCustomFields | null;
	user_mail_in_id?: ZohoExpenseUsersUserMailInId | null;
};

export type ZohoExpenseUsersUser = {
	user_id?: ZohoExpenseUsersUserId | null;
	name?: ZohoExpenseUsersName | null;
	first_name?: ZohoExpenseUsersFirstName | null;
	last_name?: ZohoExpenseUsersLastName | null;
	email?: ZohoExpenseUsersEmail | null;
	email_ids?: ZohoExpenseUsersEmailIds | null;
	status?: ZohoExpenseUsersStatus | null;
	role_id?: ZohoExpenseUsersRoleId | null;
	user_role?: ZohoExpenseUsersUserRole | null;
	user_type?: ZohoExpenseUsersUserType | null;
	photo_url?: ZohoExpenseUsersPhotoUrl | null;
	default_approver_id?: ZohoExpenseUsersDefaultApproverId | null;
	default_approver_name?: ZohoExpenseUsersDefaultApproverName | null;
	default_approver_email?: ZohoExpenseUsersDefaultApproverEmail | null;
	created_time?: ZohoExpenseUsersCreatedTime | null;
	last_modified_time?: ZohoExpenseUsersLastModifiedTime | null;
	approves_to_id?: ZohoExpenseUsersApprovesToId | null;
	approves_to_name?: ZohoExpenseUsersApprovesToName | null;
	approves_to_email?: ZohoExpenseUsersApprovesToEmail | null;
	submission_amount_limit?: ZohoExpenseUsersSubmissionAmountLimit | null;
	approval_amount_limit?: ZohoExpenseUsersApprovalAmountLimit | null;
	employee_number?: ZohoExpenseUsersEmployeeNumber | null;
	department_id?: ZohoExpenseUsersDepartmentId | null;
	department_name?: ZohoExpenseUsersDepartmentName | null;
	designation_name?: ZohoExpenseUsersDesignationName | null;
	designation_id?: ZohoExpenseUsersDesignationId | null;
	date_of_birth?: ZohoExpenseUsersDateOfBirth | null;
	date_of_joining?: ZohoExpenseUsersDateOfJoining | null;
	mobile?: ZohoExpenseUsersMobile | null;
	gender?: ZohoExpenseUsersGender | null;
	policy_id?: ZohoExpenseUsersPolicyId | null;
	policy_name?: ZohoExpenseUsersPolicyName | null;
	bank_name?: ZohoExpenseUsersBankName | null;
	bank_account_type?: ZohoExpenseUsersBankAccountType | null;
	custom_fields?: ZohoExpenseUsersCustomFields | null;
	user_mail_in_id?: ZohoExpenseUsersUserMailInId | null;
};

/** Unique ID for user generated by the server. This is used as identifier. */
export type ZohoExpenseUsersUserId = string;

/** Mail ID generated by Zoho Expense for the User. */
export type ZohoExpenseUsersUserMailInId = string;

/** Role of the user. */
export type ZohoExpenseUsersUserRole = string;

/** Type of the User. */
export type ZohoExpenseUsersUserType = string;

/** Value entered in the Custom Field. */
export type ZohoExpenseUsersValue = string;

export type ZohoExpenseOperationInputs = {
	'advances.addAttachment': {
		/** Unique identifier of the advance payment. */
		advance_payment_id: string;
		/** ID of the organization */
		organizationId: string;
		/** File to upload. Allowed extensions: gif, png, jpeg, jpg, bmp, webp, pdf, xls, xlsx, doc, docx, xml, csv, txt, tif, tiff, msg, eml, dwg, ai, eps, ppt, pptx, odt, ods, odf, rtf, json, zip, rar, 7z, key, numbers, pages, dst, asice. Max size 10240 KB. Max files 20. */
		attachment: FileInput;
		/** Comma-separated list of existing document IDs to associate. */
		document_ids?: string;
	};
	'advances.addComment': {
		/** Unique identifier of the advance payment. */
		advance_payment_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Comment text. Max-length [5000]. */
		comments: string;
	};
	'advances.approve': {
		/** Unique identifier of the advance payment. */
		advance_payment_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'advances.attachments.delete': {
		/** Unique identifier of the advance payment. */
		advance_payment_id: string;
		/** Unique identifier of the document. */
		document_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Whether to only un-associate the document and keep it in the org. Allowed values <code>true</code> and <code>false</code>. */
		un_associate?: boolean;
	};
	'advances.comments.delete': {
		/** Unique identifier of the advance payment. */
		advance_payment_id: string;
		/** Unique identifier of the comment. */
		comment_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'advances.create': {
		/** ID of the organization */
		organizationId: string;
		/** ID of the user on whose behalf the advance is being created. */
		delegate_user_id?: string;
		/** Date of the advance in <code>yyyy-MM-dd</code> format. */
		date: string;
		/** Advance amount in the document currency. */
		amount: number;
		/** Exchange rate to base currency. */
		exchange_rate?: number;
		/** Exchange rate to reimbursement currency. */
		rcy_exchange_rate?: number;
		/** Notes on the advance. Max-length [255]. */
		notes?: string;
		/** Reference number. Max-length [50]. */
		reference_number?: string;
		/** Unique ID of the currency. */
		currency_id: string;
		/** Unique ID of the paid-through account. */
		account_id?: string;
		/** Unique ID of the user receiving the advance. */
		user_id: string;
		/** Unique ID of the linked trip. */
		trip_id?: string;
		/** Unique ID of the customer. */
		customer_id?: string;
		/** Unique ID of the project. */
		project_id?: string;
		/** Unique ID of the location. */
		location_id?: string;
		/** Custom fields recorded against the advance. */
		custom_fields?: Array<{
			customfield_id?: ZohoExpenseEmployeeAdvancesCustomfieldIdInput;
			value?: ZohoExpenseEmployeeAdvancesValueInput;
		}>;
	};
	'advances.delete': {
		/** Unique identifier of the advance payment. */
		advance_payment_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'advances.get': {
		/** Unique identifier of the advance payment. */
		advance_payment_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Whether the response is requested in a printable format. Allowed values <code>true</code> and <code>false</code>. */
		print?: boolean;
	};
	'advances.getAttachment': {
		/** Unique identifier of the advance payment. */
		advance_payment_id: string;
		/** Unique identifier of the document. */
		document_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Size of the image to retrieve. Allowed values <code>xlarge</code>, <code>large</code>, <code>small</code>, <code>tiny</code>. */
		image_size?: 'xlarge' | 'large' | 'small' | 'tiny';
		/** Whether the attachment is rendered inline. Allowed values <code>true</code> and <code>false</code>. */
		inline?: boolean;
	};
	'advances.list': {
		/** ID of the organization */
		organizationId: string;
		/** Filter advance payments by status or type. Allowed values: <code>Status.All</code>, <code>Status.Draft</code>, <code>Status.Submitted</code>, <code>Status.Approved</code>, <code>Status.UnApproved</code>, <code>Status.Rejected</code>, <code>Status.Unsubmitted</code>,… */
		filter_by?: string;
		/** Filter by advance status. Allowed values: <code>all</code>, <code>submitted</code>, <code>draft</code>, <code>recalled</code>, <code>approved</code>, <code>unapproved</code>, <code>rejected</code>, <code>unsubmitted</code>, <code>modifiable</code>, <code>applied</code>, <code>unapplied</code>,… */
		status?: string;
		/** Type of view. Allowed values: <code>approval</code>, <code>myapproval</code>, <code>advance</code>. */
		type?: string;
		/** Type of advance. Allowed value <code>cash</code>. */
		advance_type?: string;
		/** Filter by the employee's user ID. */
		user_id?: string;
		/** Filter advances by the user who created them. */
		created_by?: string;
		/** Filter advances by trip. */
		trip_id?: string;
		/** Filter advances by associated expense report. */
		report_id?: string;
		/** Filter advances by customer. */
		customer_id?: string;
		/** Filter advances by project. */
		project_id?: string;
		/** Filter advances by currency. */
		currency_id?: string;
		/** Filter advances by paid-through account. */
		from_account_id?: string;
		/** Filter advances by destination account. */
		to_account_id?: string;
		/** Filter by export status. Allowed values: <code>exported</code>, <code>unexported</code>. */
		export_status?: string;
		/** Filter advances by the user who approved them. */
		approved_by?: string;
		/** Filter advances by the user who submitted them. */
		submitted_by?: string;
		/** Filter advances by the user to whom they were submitted. */
		submitted_to?: string;
		/** ID of the custom view. */
		customview_id?: string;
		/** Search advances by reference number, notes, or user name. */
		search_text?: string;
		/** Column to sort the results by. Allowed values: <code>user_name</code>, <code>date</code>, <code>reference_number</code>, <code>created_by_name</code>, <code>amount</code>, <code>status</code>, <code>approver_name</code>, <code>customer_name</code>, <code>employee_no</code>,… */
		sort_column?: string;
		/** Sort order. Allowed values: <code>A</code> for ascending, <code>D</code> for descending. */
		sort_order?: 'A' | 'D';
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'advances.recall': {
		/** Unique identifier of the advance payment. */
		advance_payment_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'advances.reject': {
		/** Unique identifier of the advance payment. */
		advance_payment_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Reason for rejecting the advance payment. Max-length [500]. */
		comments?: string;
	};
	'advances.submit': {
		/** Unique identifier of the advance payment. */
		advance_payment_id: string;
		/** ID of the organization */
		organizationId: string;
		/** ID of the user to submit the advance to. */
		approver_id?: string;
	};
	'advances.update': {
		/** Unique identifier of the advance payment. */
		advance_payment_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Whether to submit the advance for approval after update. Allowed values <code>true</code> and <code>false</code>. */
		send?: boolean;
		/** Date of the advance in <code>yyyy-MM-dd</code> format. */
		date: string;
		/** Advance amount in the document currency. */
		amount: number;
		/** Exchange rate to base currency. */
		exchange_rate?: number;
		/** Exchange rate to reimbursement currency. */
		rcy_exchange_rate?: number;
		/** Notes on the advance. Max-length [255]. */
		notes?: string;
		/** Reference number. Max-length [50]. */
		reference_number?: string;
		/** Unique ID of the currency. */
		currency_id: string;
		/** Unique ID of the paid-through account. */
		account_id?: string;
		/** Unique ID of the user receiving the advance. */
		user_id: string;
		/** Unique ID of the linked trip. */
		trip_id?: string;
		/** Unique ID of the customer. */
		customer_id?: string;
		/** Unique ID of the project. */
		project_id?: string;
		/** Unique ID of the location. */
		location_id?: string;
		/** Custom fields recorded against the advance. */
		custom_fields?: Array<{
			customfield_id?: ZohoExpenseEmployeeAdvancesCustomfieldIdInput;
			value?: ZohoExpenseEmployeeAdvancesValueInput;
		}>;
	};
	'advances.void': {
		/** Unique identifier of the advance payment. */
		advance_payment_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Date the advance is voided in <code>yyyy-MM-dd</code> format. */
		date: string;
		/** Notes on the refund. */
		refund_notes?: string;
		/** Reference number of the refund. */
		refund_reference_number?: string;
		/** Unique ID of the account the refund is recorded against. */
		account_id?: string;
	};
	'categories.create': {
		/** ID of the organization */
		organizationId: string;
		category_name: ZohoExpenseExpenseCategoriesCategoryNameInput;
		gl_code?: ZohoExpenseExpenseCategoriesGlCodeInput;
		description?: ZohoExpenseExpenseCategoriesDescriptionInput;
		maximum_allowed_amount?: ZohoExpenseExpenseCategoriesMaximumAllowedAmountInput;
		receipt_required_amount?: ZohoExpenseExpenseCategoriesReceiptRequiredAmountInput;
		flat_amount?: ZohoExpenseExpenseCategoriesFlatAmountInput;
		parent_account_id?: ZohoExpenseExpenseCategoriesParentAccountIdInput;
	};
	'categories.delete': {
		/** Unique identifier of the expense category. */
		expense_category_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'categories.disable': {
		/** Unique identifier of the expense category. */
		expense_category_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'categories.enable': {
		/** Unique identifier of the expense category. */
		expense_category_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'categories.get': {
		/** Unique identifier of the expense category. */
		expense_category_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'categories.list': {
		/** ID of the organization */
		organizationId: string;
		/** For filtering Expense Categories based on Status. */
		filter_by?: {
			'Status.Inactive'?: ZohoExpenseExpenseCategoriesStatusInactiveInput;
			'Status.All'?: ZohoExpenseExpenseCategoriesStatusAllInput;
		};
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'categories.update': {
		/** Unique identifier of the expense category. */
		expense_category_id: string;
		/** ID of the organization */
		organizationId: string;
		category_name?: ZohoExpenseExpenseCategoriesCategoryNameInput;
		gl_code?: ZohoExpenseExpenseCategoriesGlCodeInput;
		description?: ZohoExpenseExpenseCategoriesDescriptionInput;
		maximum_allowed_amount?: ZohoExpenseExpenseCategoriesMaximumAllowedAmountInput;
		receipt_required_amount?: ZohoExpenseExpenseCategoriesReceiptRequiredAmountInput;
		flat_amount?: ZohoExpenseExpenseCategoriesFlatAmountInput;
	};
	'currencies.create': {
		/** ID of the organization */
		organizationId: string;
		currency_code: ZohoExpenseCurrenciesCurrencyCodeInput;
		currency_name?: ZohoExpenseCurrenciesCurrencyNameInput;
		currency_symbol?: ZohoExpenseCurrenciesCurrencySymbolInput;
		price_precision?: ZohoExpenseCurrenciesPricePrecisionInput;
		currency_format: ZohoExpenseCurrenciesCurrencyFormatInput;
	};
	'currencies.delete': {
		/** Unique identifier of the currency. */
		currency_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'currencies.get': {
		/** Unique identifier of the currency. */
		currency_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'currencies.list': {
		/** ID of the organization */
		organizationId: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'currencies.update': {
		/** Unique identifier of the currency. */
		currency_id: string;
		/** ID of the organization */
		organizationId: string;
		currency_symbol?: ZohoExpenseCurrenciesCurrencySymbolInput;
		price_precision?: ZohoExpenseCurrenciesPricePrecisionInput;
		currency_format: ZohoExpenseCurrenciesCurrencyFormatInput;
	};
	'customers.create': {
		/** ID of the organization */
		organizationId: string;
		contact_name: ZohoExpenseCustomersContactNameInput;
		company_name?: ZohoExpenseCustomersCompanyNameInput;
		website?: ZohoExpenseCustomersWebsiteInput;
		email?: ZohoExpenseCustomersEmailInput;
		mobile?: ZohoExpenseCustomersMobileInput;
		twitter?: ZohoExpenseCustomersTwitterInput;
		facebook?: ZohoExpenseCustomersFacebookInput;
		phone?: ZohoExpenseCustomersPhoneInput;
		custom_fields?: ZohoExpenseCustomersCustomFieldsInput;
		billing_address?: ZohoExpenseCustomersBillingAddressInput;
		shipping_address?: ZohoExpenseCustomersShippingAddressInput;
		contact_persons?: ZohoExpenseCustomersContactPersonsInput;
	};
	'customers.delete': {
		/** Unique identifier of the customer. */
		customer_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'customers.get': {
		/** Unique identifier of the customer. */
		customer_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'customers.list': {
		/** ID of the organization */
		organizationId: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'customers.update': {
		/** Unique identifier of the customer. */
		customer_id: string;
		/** ID of the organization */
		organizationId: string;
		contact_name?: ZohoExpenseCustomersContactNameInput;
		company_name?: ZohoExpenseCustomersCompanyNameInput;
		website?: ZohoExpenseCustomersWebsiteInput;
		notes?: ZohoExpenseCustomersNotesInput;
		email?: ZohoExpenseCustomersEmailInput;
		phone?: ZohoExpenseCustomersPhoneInput;
		facebook?: ZohoExpenseCustomersFacebookInput;
		mobile?: ZohoExpenseCustomersMobileInput;
		custom_fields?: ZohoExpenseCustomersCustomFieldsInput;
		billing_address?: ZohoExpenseCustomersBillingAddressInput;
	};
	'expenses.addComment': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** ID of the organization */
		organizationId: string;
		comments: ZohoExpenseExpensesCommentsInput;
	};
	'expenses.addDocuments': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Receipt document file to attach to the expense. Used for direct file uploads. */
		attachment: FileInput;
		/** JSON string describing documents to attach from a connected cloud source. Supported sources: Zoho WorkDrive, Google Drive, OneDrive, Dropbox, Box, and Evernote. Each entry contains the docId, docName, and docType of the cloud file. */
		doc?: string;
		/** Total number of files being attached from the cloud source. */
		totalFiles?: number;
	};
	'expenses.addMany': {
		/** ID of the organization */
		organizationId: string;
		/** List of expenses. Each expense carries its category and amount directly (not nested under line_items). */
		expenses: Array<{
			category_id: ZohoExpenseExpensesCategoryIdInput;
			amount: ZohoExpenseExpensesAmountInput;
			date?: ZohoExpenseExpensesDateInput;
			currency_id?: ZohoExpenseExpensesCurrencyIdInput;
			tax_id?: ZohoExpenseExpensesTaxIdInput;
			description?: ZohoExpenseExpensesDescriptionInput;
			reference_number?: ZohoExpenseExpensesReferenceNumberInput;
			merchant_id?: ZohoExpenseExpensesMerchantIdInput;
			report_id?: ZohoExpenseExpensesReportIdInput;
			customer_id?: ZohoExpenseExpensesCustomerIdInput;
			project_id?: ZohoExpenseExpensesProjectIdInput;
			payment_mode?: ZohoExpenseExpensesPaymentModeInput;
			is_billable?: ZohoExpenseExpensesIsBillableInput;
			is_reimbursable?: ZohoExpenseExpensesIsReimbursableInput;
			is_inclusive_tax?: ZohoExpenseExpensesIsInclusiveTaxInput;
			is_personal?: ZohoExpenseExpensesIsPersonalInput;
			tags?: ZohoExpenseExpensesTagsInput;
		}>;
	};
	'expenses.associateTags': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** ID of the organization */
		organizationId: string;
		tags: ZohoExpenseExpensesTagsInput;
	};
	'expenses.comments.delete': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** Unique identifier of the comment. */
		comment_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'expenses.create': {
		/** ID of the organization */
		organizationId: string;
		currency_id: ZohoExpenseExpensesCurrencyIdInput;
		date: ZohoExpenseExpensesDateInput;
		is_reimbursable?: ZohoExpenseExpensesIsReimbursableInput;
		paid_through_account_id?: ZohoExpenseExpensesPaidThroughAccountIdInput;
		distance?: ZohoExpenseExpensesDistanceInput;
		merchant_id?: ZohoExpenseExpensesMerchantIdInput;
		report_id?: ZohoExpenseExpensesReportIdInput;
		payment_mode?: ZohoExpenseExpensesPaymentModeInput;
		customer_id?: ZohoExpenseExpensesCustomerIdInput;
		project_id?: ZohoExpenseExpensesProjectIdInput;
		is_billable?: ZohoExpenseExpensesIsBillableInput;
		is_inclusive_tax?: ZohoExpenseExpensesIsInclusiveTaxInput;
		/** Attendees for the expense. */
		attendees?: Array<{
			user_id?: ZohoExpenseExpensesUserIdInput;
		}>;
		/** Custom Fields. */
		custom_fields?: Array<{
			customfield_id: ZohoExpenseExpensesCustomfieldIdInput;
			value: ZohoExpenseExpensesValueInput;
		}>;
		/** Line Items of the expense. */
		line_items: Array<{
			category_id: ZohoExpenseExpensesCategoryIdInput;
			amount: ZohoExpenseExpensesAmountInput;
			tax_id?: ZohoExpenseExpensesTaxIdInput;
			description?: ZohoExpenseExpensesDescriptionInput;
			tags?: ZohoExpenseExpensesTagsInput;
		}>;
	};
	'expenses.delete': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Set to <code>true</code> to delete only the receipt attached to the expense. Allowed values <code>true</code> and <code>false</code>. */
		receipt?: boolean;
	};
	'expenses.deleteMany': {
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated unique IDs of the expenses to be deleted. */
		expense_ids: string;
		/** Set to <code>true</code> to delete only the receipts attached to the expenses. Allowed values <code>true</code> and <code>false</code>. */
		receipt?: boolean;
	};
	'expenses.documents.delete': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** Unique identifier of the document. */
		document_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'expenses.fieldUpdateMany': {
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated unique IDs of the expenses to update. */
		expense_ids: string;
		description?: ZohoExpenseExpensesDescriptionInput;
		paid_through_account_id?: ZohoExpenseExpensesPaidThroughAccountIdInput;
		date?: ZohoExpenseExpensesDateInput;
		is_reimbursable?: ZohoExpenseExpensesIsReimbursableInput;
		currency_id?: ZohoExpenseExpensesCurrencyIdInput;
		merchant_id?: ZohoExpenseExpensesMerchantIdInput;
		report_id?: ZohoExpenseExpensesReportIdInput;
		payment_mode?: ZohoExpenseExpensesPaymentModeInput;
		customer_id?: ZohoExpenseExpensesCustomerIdInput;
		project_id?: ZohoExpenseExpensesProjectIdInput;
		is_billable?: ZohoExpenseExpensesIsBillableInput;
		is_inclusive_tax?: ZohoExpenseExpensesIsInclusiveTaxInput;
	};
	'expenses.get': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'expenses.getDocument': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** Unique identifier of the document. */
		document_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Size of the document image to be returned. Allowed values <code>thumb</code>, <code>medium</code>, <code>large</code> and <code>original</code>. */
		image_size?: string;
	};
	'expenses.list': {
		/** ID of the organization */
		organizationId: string;
		/** Status of the expense report with which the expense is associated. */
		status?: string;
		/** Starting Date */
		date_start?: string;
		/** Ending Date */
		date_end?: string;
		/** Unique ID for expense category. */
		category_id?: string;
		/** Unique ID for merchant. */
		merchant_id?: string;
		/** Unique ID for the customer. */
		customer_id?: string;
		/** Unique ID for the project. */
		project_id?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'expenses.listComments': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'expenses.listDuplicates': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'expenses.markPrimaryDocument': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** Unique identifier of the document. */
		document_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'expenses.merge': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Unique ID of the expense to be merged. */
		duplicate_expense_id: string;
	};
	'expenses.skipDuplicate': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'expenses.split': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** ID of the organization */
		organizationId: string;
		/** List of expenses. Each expense carries its category and amount directly (not nested under line_items). */
		expenses: Array<{
			category_id: ZohoExpenseExpensesCategoryIdInput;
			amount: ZohoExpenseExpensesAmountInput;
			date?: ZohoExpenseExpensesDateInput;
			currency_id?: ZohoExpenseExpensesCurrencyIdInput;
			tax_id?: ZohoExpenseExpensesTaxIdInput;
			description?: ZohoExpenseExpensesDescriptionInput;
			reference_number?: ZohoExpenseExpensesReferenceNumberInput;
			merchant_id?: ZohoExpenseExpensesMerchantIdInput;
			report_id?: ZohoExpenseExpensesReportIdInput;
			customer_id?: ZohoExpenseExpensesCustomerIdInput;
			project_id?: ZohoExpenseExpensesProjectIdInput;
			payment_mode?: ZohoExpenseExpensesPaymentModeInput;
			is_billable?: ZohoExpenseExpensesIsBillableInput;
			is_reimbursable?: ZohoExpenseExpensesIsReimbursableInput;
			is_inclusive_tax?: ZohoExpenseExpensesIsInclusiveTaxInput;
			is_personal?: ZohoExpenseExpensesIsPersonalInput;
			tags?: ZohoExpenseExpensesTagsInput;
		}>;
	};
	'expenses.update': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** ID of the organization */
		organizationId: string;
		paid_through_account_id?: ZohoExpenseExpensesPaidThroughAccountIdInput;
		date?: ZohoExpenseExpensesDateInput;
		is_reimbursable?: ZohoExpenseExpensesIsReimbursableInput;
		currency_id?: ZohoExpenseExpensesCurrencyIdInput;
		merchant_id?: ZohoExpenseExpensesMerchantIdInput;
		report_id?: ZohoExpenseExpensesReportIdInput;
		payment_mode?: ZohoExpenseExpensesPaymentModeInput;
		customer_id?: ZohoExpenseExpensesCustomerIdInput;
		project_id?: ZohoExpenseExpensesProjectIdInput;
		is_billable?: ZohoExpenseExpensesIsBillableInput;
		is_inclusive_tax?: ZohoExpenseExpensesIsInclusiveTaxInput;
		/** Attendees for the expense. */
		attendees?: Array<{
			attendee_id?: ZohoExpenseExpensesAttendeeIdInput;
			user_id?: ZohoExpenseExpensesUserIdInput;
		}>;
		/** Custom Fields. */
		custom_fields?: Array<{
			customfield_id: ZohoExpenseExpensesCustomfieldIdInput;
			value: ZohoExpenseExpensesValueInput;
		}>;
		/** Line Items of the expense. */
		line_items: Array<{
			line_item_id?: ZohoExpenseExpensesLineItemIdInput;
			category_id?: ZohoExpenseExpensesCategoryIdInput;
			description?: ZohoExpenseExpensesDescriptionInput;
			tax_id?: ZohoExpenseExpensesTaxIdInput;
			amount?: ZohoExpenseExpensesAmountInput;
			item_order?: ZohoExpenseExpensesItemOrderInput;
			tags?: ZohoExpenseExpensesTagsInput;
		}>;
	};
	'organizations.create': {
		/** Name of the project. */
		name: string;
		/** Fiscal or financial starting year of your business. Allowed Values: <code>january</code>, <code>february</code>, <code>march</code>, <code>april</code>,<code> may</code>, <code>june</code>, <code>july</code>, <code>august</code>, <code>september</code>, <code>october</code>,… */
		fiscal_year_start_month?: string;
		/** Standard code for currency. */
		currency_code: string;
		/** Time zone in with the organization is located geographically. */
		time_zone: string;
		/** Format for representing the date. */
		date_format?: string;
		/** Field separator for components in date. */
		field_separator?: string;
		/** language code for organization.For instance <code>en</code> represents english. */
		language_code?: string;
		industry_type?: ZohoExpenseOrganizationsIndustryTypeInput;
		industry_size?: ZohoExpenseOrganizationsIndustrySizeInput;
		portal_name: ZohoExpenseOrganizationsPortalNameInput;
		org_address?: ZohoExpenseOrganizationsOrgAddressInput;
		remit_to_address?: ZohoExpenseOrganizationsRemitToAddressInput;
		address?: ZohoExpenseOrganizationsAddressInput;
	};
	'organizations.get': {
		/** Unique identifier of the organization. */
		organization_id: string;
	};
	'organizations.list': Record<string, never>;
	'organizations.update': {
		/** Unique identifier of the organization. */
		organization_id: string;
		/** Name of the project. */
		name?: string;
		/** Fiscal or financial starting year of your business. Allowed Values: <code>january</code>, <code>february</code>, <code>march</code>, <code>april</code>,<code> may</code>, <code>june</code>, <code>july</code>, <code>august</code>, <code>september</code>, <code>october</code>,… */
		fiscal_year_start_month?: string;
		/** To determine whether logo is uploaded. */
		is_logo_uploaded?: boolean;
		/** Time zone in with the organization is located geographically. */
		time_zone?: string;
		/** Format for representing the date. */
		date_format?: string;
		/** Field separator for components in date. */
		field_separator?: string;
		/** language code for organization.For instance <code>en</code> represents english. */
		language_code?: string;
		org_address?: ZohoExpenseOrganizationsOrgAddressInput;
		remit_to_address?: ZohoExpenseOrganizationsRemitToAddressInput;
		address?: ZohoExpenseOrganizationsAddressInput;
		contact_name?: ZohoExpenseOrganizationsContactNameInput;
		phone?: ZohoExpenseOrganizationsPhoneInput;
		fax?: ZohoExpenseOrganizationsFaxInput;
		website?: ZohoExpenseOrganizationsWebsiteInput;
		email?: ZohoExpenseOrganizationsEmailInput;
		currency_id?: ZohoExpenseOrganizationsCurrencyIdInput;
		companyid_label?: ZohoExpenseOrganizationsCompanyidLabelInput;
		companyid_value?: ZohoExpenseOrganizationsCompanyidValueInput;
		taxid_label?: ZohoExpenseOrganizationsTaxidLabelInput;
		taxid_value?: ZohoExpenseOrganizationsTaxidValueInput;
		custom_fields?: ZohoExpenseOrganizationsCustomFieldsInput;
	};
	'projects.activate': {
		/** Unique identifier of the project. */
		project_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'projects.create': {
		/** ID of the organization */
		organizationId: string;
		project_name: ZohoExpenseProjectsProjectNameInput;
		customer_id: ZohoExpenseProjectsCustomerIdInput;
		description?: ZohoExpenseProjectsDescriptionInput;
		billing_type?: ZohoExpenseProjectsBillingTypeInput;
		show_to_all_users?: ZohoExpenseProjectsShowToAllUsersInput;
		project_head_id?: ZohoExpenseProjectsProjectHeadIdInput;
		custom_fields?: ZohoExpenseProjectsCustomFieldsInput;
		users?: ZohoExpenseProjectsUsersInput;
	};
	'projects.deactivate': {
		/** Unique identifier of the project. */
		project_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'projects.delete': {
		/** Unique identifier of the project. */
		project_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'projects.get': {
		/** Unique identifier of the project. */
		project_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'projects.list': {
		/** ID of the organization */
		organizationId: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'projects.update': {
		/** Unique identifier of the project. */
		project_id: string;
		/** ID of the organization */
		organizationId: string;
		project_name?: ZohoExpenseProjectsProjectNameInput;
		customer_id?: ZohoExpenseProjectsCustomerIdInput;
		description?: ZohoExpenseProjectsDescriptionInput;
		billing_type?: ZohoExpenseProjectsBillingTypeInput;
		custom_fields?: ZohoExpenseProjectsCustomFieldsInput;
	};
	'receipts.upload': {
		/** ID of the organization */
		organizationId: string;
		/** File Path of the Receipt to be uploaded. */
		receipt: FileInput;
	};
	'reportingTags.activate': {
		/** ID of the organization */
		organization_id: string;
		/** ID of the reporting tag */
		tag_id: string;
	};
	'reportingTags.activateOption': {
		/** ID of the organization */
		organization_id: string;
		/** ID of the reporting tag */
		tag_id: string;
		/** ID of a reporting tag's option */
		option_id: string;
	};
	'reportingTags.create': {
		/** ID of the organization */
		organization_id: string;
		tag_name: ZohoExpenseReportingTagsTagNameInput;
		description?: ZohoExpenseReportingTagsDescriptionInput;
		is_mandatory?: ZohoExpenseReportingTagsIsMandatoryInput;
		entities: ZohoExpenseReportingTagsEntitiesInput;
		multi_preference_entities: ZohoExpenseReportingTagsMultiPreferenceEntitiesInput;
	};
	'reportingTags.deactivate': {
		/** ID of the organization */
		organization_id: string;
		/** ID of the reporting tag */
		tag_id: string;
	};
	'reportingTags.deactivateOption': {
		/** ID of the organization */
		organization_id: string;
		/** ID of the reporting tag */
		tag_id: string;
		/** ID of a reporting tag's option */
		option_id: string;
	};
	'reportingTags.delete': {
		/** ID of the organization */
		organization_id: string;
		/** ID of the reporting tag */
		tag_id: string;
	};
	'reportingTags.list': {
		/** ID of the organization */
		organization_id: string;
	};
	'reportingTags.markDefaultOption': {
		/** ID of the organization */
		organization_id: string;
		/** ID of the reporting tag */
		tag_id: string;
		/** ID of the option to be marked as default. If this parameter is not sent or sent empty, the current default option of the tag will be removed. */
		default_option_id: ZohoExpenseReportingTagsOptionIdInput;
	};
	'reportingTags.options.get': {
		/** ID of the organization */
		organization_id: string;
		/** ID of the reporting tag */
		tag_id: string;
	};
	'reportingTags.options.list': {
		/** ID of the organization */
		organization_id: string;
		/** ID of the reporting tag */
		tag_id: string;
		/** 'untagged' will be included in the response if this parameter is set to true. */
		show_untagged?: boolean;
	};
	'reportingTags.reorder': {
		/** ID of the organization */
		organization_id: string;
		/** List of reporting tag IDs in the desired order */
		tags?: Array<ZohoExpenseReportingTagsTagIdInput>;
	};
	'reportingTags.update': {
		/** ID of the organization */
		organization_id: string;
		/** ID of the reporting tag */
		tag_id: string;
		tag_name: ZohoExpenseReportingTagsTagNameInput;
		description?: ZohoExpenseReportingTagsDescriptionInput;
		is_mandatory?: ZohoExpenseReportingTagsIsMandatoryInput;
		entities: ZohoExpenseReportingTagsEntitiesInput;
		multi_preference_entities: ZohoExpenseReportingTagsMultiPreferenceEntitiesInput;
	};
	'reportingTags.updateCriteria': {
		/** ID of the organization */
		organization_id: string;
		/** ID of the reporting tag */
		tag_id: string;
		criteria_tags: ZohoExpenseReportingTagsCriteriaTagsInput;
		options: ZohoExpenseReportingTagsCriteriaOptionsInput;
	};
	'reportingTags.updateOptions': {
		/** ID of the organization */
		organization_id: string;
		/** ID of the reporting tag */
		tag_id: string;
		/** List of options to be updated. */
		options: Array<{
			option_name?: ZohoExpenseReportingTagsOptionNameInput;
			option_id?: ZohoExpenseReportingTagsOptionIdInput;
			is_active?: ZohoExpenseReportingTagsOptionIsActiveInput;
			is_default?: ZohoExpenseReportingTagsOptionIsDefaultInput;
			/** Child options of the option. */
			children?: Array<{
				/** Option ID */
				option_id?: string;
				/** Option Name */
				option_name?: string;
				is_active?: ZohoExpenseReportingTagsOptionIsActiveInput;
				is_default?: ZohoExpenseReportingTagsOptionIsDefaultInput;
			}>;
		}>;
	};
	'reports.addComment': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Optional expense ID if the comment is tied to a specific line item. */
		expense_id?: string;
		/** Comment body. Supports rich text. Maximum 5000 characters. */
		comments: string;
	};
	'reports.addExpense': {
		/** Unique identifier of the expense. */
		expense_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Unique identifier of the report the expense should be attached to. */
		reportId: string;
	};
	'reports.addExpenses': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of expense IDs to attach to the report (max 200). */
		expense_ids: string;
	};
	'reports.approvalHistory': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		/** When true, includes duplicate-detection audit entries that were later resolved. */
		show_resolved_duplicates?: boolean;
		/** When true, includes policy violation details for each history entry. */
		show_policy_info?: boolean;
		/** Group history rows in the response (refer to the groupbyregex regex for accepted values). */
		group_by?: string;
		/** When true, includes bank account details for reimbursement events. */
		show_bank_account_details?: boolean;
	};
	'reports.approve': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'reports.approveMany': {
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of report IDs to approve (max 200). */
		report_ids: string;
	};
	'reports.archive': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'reports.archiveMany': {
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of report IDs to archive (max 200). */
		report_ids: string;
	};
	'reports.associateTags': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		/** List of tag option associations to apply to the report. */
		tags?: Array<{
			/** Unique identifier of the tag. */
			tag_id?: string;
			/** Unique identifier of the tag option being applied. */
			tag_option_id?: string;
		}>;
	};
	'reports.attachments.delete': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** Unique identifier of the attachment document. */
		document_id: string;
		/** ID of the organization */
		organizationId: string;
		/** When true, the document is detached from the report but not deleted. */
		unassociate?: boolean;
	};
	'reports.cancelReimbursement': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'reports.changeStatus': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** Status action token (lowercase, e.g. submitted, approved). */
		action: string;
		/** ID of the organization */
		organizationId: string;
	};
	'reports.changeStatusMany': {
		/** Status action token (lowercase, e.g. submitted, approved). */
		action: string;
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of report IDs to update (max 30). */
		report_ids: string;
	};
	'reports.comments.delete': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** Unique identifier of the comment. */
		comment_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'reports.create': {
		/** ID of the organization */
		organizationId: string;
		report_name: ZohoExpenseExpenseReportsReportNameInput;
		description?: ZohoExpenseExpenseReportsDescriptionInput;
		start_date: ZohoExpenseExpenseReportsStartDateInput;
		end_date: ZohoExpenseExpenseReportsEndDateInput;
		/** Expenses associated with User. */
		expenses?: Array<{
			expense_id: ZohoExpenseExpenseReportsExpenseIdInput;
			order?: ZohoExpenseExpenseReportsOrderInput;
		}>;
		/** Custom Fields related to Expense. */
		custom_fields?: Array<{
			customfield_id: ZohoExpenseExpenseReportsCustomfieldIdInput;
			value: ZohoExpenseExpenseReportsValueInput;
		}>;
		customer_id?: ZohoExpenseExpenseReportsCustomerIdInput;
		project_id?: ZohoExpenseExpenseReportsProjectIdInput;
		/** Tags associated with the Report. */
		tags?: Array<{
			tag_id: ZohoExpenseExpenseReportsTagIdInput;
			tag_option_id: ZohoExpenseExpenseReportsTagOptionIdInput;
		}>;
	};
	'reports.delete': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'reports.deleteMany': {
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of report IDs to delete (max 200). */
		report_ids: string;
	};
	'reports.export': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'reports.fieldUpdateMany': {
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of report IDs whose fields should be updated. */
		report_ids: string;
		/** Map of field name to new value to apply to every listed report. */
		fields?: Record<string, ZohoExpenseJsonValue>;
	};
	'reports.forwardApproval': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		approver_id?: ZohoExpenseExpenseReportsApproverIdInput;
		/** Note shown to the next approver explaining why approval is being forwarded. */
		comments?: string;
		/** Reason recorded with the forward action in the audit trail. */
		approval_reason?: string;
	};
	'reports.forwardApprovalMany': {
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of report IDs to forward (max 200). */
		report_ids: string;
		approver_id?: ZohoExpenseExpenseReportsApproverIdInput;
		/** Note shown to the next approver for every forwarded report. */
		comments?: string;
	};
	'reports.get': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		/** When true, returns the report formatted for printing. */
		print?: boolean;
		/** Group expense lines in the response (refer to the reportgroupby regex for accepted values). */
		group_by?: string;
		/** Use a specific PDF template for rendering the report. */
		template_id?: string;
		/** Internal flag indicating the request originates from an oEmbed context. */
		isCallForOEmbed?: boolean;
		/** Password to unlock a password-protected report. Sensitive value - prefer transport via header. */
		password?: string;
	};
	'reports.getAttachment': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** Unique identifier of the attachment document. */
		document_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Render size for image attachments. */
		image_size?: 'xlarge' | 'large' | 'small' | 'tiny';
		/** When true, returns the file optimized for printing. */
		print?: boolean;
		/** When true, returns the file inline (display) instead of as an attachment download. */
		inline?: boolean;
	};
	'reports.getBudgetSummary': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'reports.getReceipt': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		/** When true, returns the file inline (display) instead of as an attachment download. */
		inline?: boolean;
	};
	'reports.getReimbursement': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'reports.list': {
		/** ID of the organization */
		organizationId: string;
		/** Filters the list of reports using dotted tokens combined with commas. You can combine multiple tokens to narrow results. Example: <code>Type.Approval,Status.Submitted</code>.<br>Status tokens - filter by report status: <br><code>Status.All</code> - Displays reports of all statuses.… */
		filter_by?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
		/** Filter by report status (comma-separated, lowercase). Values: All, submitted, recalled, approved, unapproved, reimbursed, rejected, overdue, unsubmitted, draft, archived, modifiable. */
		status?: string;
		/** Selects the report view, that is, whose reports are listed and in which role. Equivalent to the <code>Type.*</code> tokens of <code>filter_by</code>; narrow the sharing dimension further with <code>report_shared_type</code>. The <code>status</code> filter applies independently to any… */
		type?:
			| 'report'
			| 'approval'
			| 'myapproval'
			| 'shared'
			| 'sharedreport'
			| 'trip'
			| 'request'
			| 'sharedrequest';
		/** Free-text search across the report name, number, and description. */
		search_text?: string;
		/** Filter by export state. */
		export_status?: 'exported' | 'unexported';
		/** Column to sort the list by. Supported values include start_date, end_date, approved_date, due_date, report_name, report_number, created_time, total, last_submitted_date, submitted_by, submitted_date, submitter_name, approver_id, approver_name, status, customer_name, project_name,… */
		sort_column?: string;
		/** Filters the list of reports based on a selected criterion.<br>Possible Values: <br><code>all</code> - Displays all reports owned by you, along with reports submitted or shared with them. <br><code>shared</code> - Displays reports shared with you by other users in the organization.… */
		report_shared_type?: 'all' | 'own' | 'shared' | 'myapproval';
		/** Filter by policy violation type. */
		violation_type?:
			| 'All'
			| 'amount'
			| 'receipt'
			| 'uncategorized'
			| 'description';
		/** Filter by sub-status code (alphanumeric/underscore, up to 10 chars). */
		sub_status?: string;
		/** Lookup reports by submitter email. Accepts a username, domain or full email. */
		user_email?: string;
		/** Restrict to reports originating from a specific integration source. */
		ozs_name?:
			| 'crm'
			| 'projects'
			| 'desk'
			| 'people'
			| 'zworkerly'
			| 'zcampaigns'
			| 'qbo'
			| 'qbd'
			| 'xero';
		/** Hint about the calling user-agent context. */
		user_agent?: 'zcrm';
		/** Caller view-type context. Refer to the view_type regex in security configuration. */
		view_type?: string;
		/** Apply a saved custom view's filter set. */
		customview_id?: string;
		/** Filter by User Id. */
		user_id?: string;
		/** Filter by Customer Id. */
		customer_id?: string;
		/** Filter by Project Id. */
		project_id?: string;
		/** Filter by Policy Id. */
		policy_id?: string;
		/** Filter by Department Id. */
		department_id?: string;
		/** Filter by Approver Id. */
		approver_id?: string;
		/** Filter by Submitted By. */
		submitted_by?: string;
		/** Filter by Submitted To. */
		submitted_to?: string;
		/** Filter by Approved By. */
		approved_by?: string;
		/** Filter by Created By. */
		created_by?: string;
		/** Filter by Claim Type Id. */
		claim_type_id?: string;
		/** Filter by Trip Id. */
		trip_id?: string;
		/** Filter by Imprest Account Id. */
		imprest_account_id?: string;
		/** Filter by Rcy Currency Id. */
		rcy_currency_id?: string;
		/** Filter by Crm Account Id. */
		zcrm_account_id?: string;
		/** Filter by Crm Contact Id. */
		zcrm_contact_id?: string;
		/** Filter by Crm Potential Id. */
		zcrm_potential_id?: string;
		/** When true, returns only imprest reports. */
		is_imprest_report?: boolean;
		/** When true, restricts the list to the user view. */
		is_user_view?: boolean;
		/** When true, returns only international reports. */
		is_international?: boolean;
		/** Internal flag used by the quick-create flow. */
		quickCreateReport?: boolean;
		/** When true, applies the saved search criteria. */
		search_criteria?: boolean;
		/** Restrict to reports that can be associated to a payment batch. */
		can_associate_report_to_batch?: boolean;
		/** Filter by multiple user IDs (comma-separated, up to 50). */
		user_ids?: string;
		/** Filter by multiple policy IDs (comma-separated, up to 50; -1 allowed for "no policy"). */
		policy_ids?: string;
		/** Filter by trip status (comma-separated, up to 8). Values: All, draft, submitted, approved, rejected, cancelled, closed, recalled. */
		trip_status?: string;
		/** Tag slot 1: comma-separated list of tag option IDs (or `all`, `untagged`). Up to 100 values. */
		tag_option_id1?: string;
		/** Tag slot 2: comma-separated list of tag option IDs (or `all`, `untagged`). Up to 100 values. */
		tag_option_id2?: string;
		/** Tag slot 3: comma-separated list of tag option IDs (or `all`, `untagged`). Up to 100 values. */
		tag_option_id3?: string;
		/** Tag slot 4: comma-separated list of tag option IDs (or `all`, `untagged`). Up to 100 values. */
		tag_option_id4?: string;
		/** Tag slot 5: comma-separated list of tag option IDs (or `all`, `untagged`). Up to 100 values. */
		tag_option_id5?: string;
		/** Tag slot 6: comma-separated list of tag option IDs (or `all`, `untagged`). Up to 100 values. */
		tag_option_id6?: string;
		/** Tag slot 7: comma-separated list of tag option IDs (or `all`, `untagged`). Up to 100 values. */
		tag_option_id7?: string;
		/** Tag slot 8: comma-separated list of tag option IDs (or `all`, `untagged`). Up to 100 values. */
		tag_option_id8?: string;
		/** Tag slot 9: comma-separated list of tag option IDs (or `all`, `untagged`). Up to 100 values. */
		tag_option_id9?: string;
		/** Tag slot 10: comma-separated list of tag option IDs (or `all`, `untagged`). Up to 100 values. */
		tag_option_id10?: string;
		/** Search by name. Supports variants: <code>name_startswith</code>, <code>name_contains</code>, <code>name_in</code> and <code>name_not_in</code>. Maximum length is 100 characters per term. */
		name?: string;
		/** Search by report number. Supports variants: <code>report_number_startswith</code>, <code>report_number_contains</code>, <code>report_number_in</code> and <code>report_number_not_in</code>. Maximum length is 100 characters per term. */
		report_number?: string;
		/** Search by description. Supports variants: <code>description_startswith</code>, <code>description_contains</code>, <code>description_in</code> and <code>description_not_in</code>. Maximum length is 100 characters per term. */
		description?: string;
		/** Search by customer name. Supports variants: <code>customer_name_startswith</code>, <code>customer_name_contains</code>, <code>customer_name_in</code> and <code>customer_name_not_in</code>. Maximum length is 100 characters per term. */
		customer_name?: string;
		/** Search by project name. Supports variants: <code>project_name_startswith</code>, <code>project_name_contains</code>, <code>project_name_in</code> and <code>project_name_not_in</code>. Maximum length is 100 characters per term. */
		project_name?: string;
		/** Search by department name. Supports variants: <code>department_name_startswith</code>, <code>department_name_contains</code>, <code>department_name_in</code> and <code>department_name_not_in</code>. Maximum length is 100 characters per term. */
		department_name?: string;
		/** Start date of the report period (yyyy-mm-dd). Supports variants: <code>start_date_start</code>, <code>start_date_end</code>, <code>start_date_before</code> and <code>start_date_after</code>. */
		start_date?: string;
		/** Filter for reports where start_date is on or after the given date (yyyy-mm-dd). */
		start_date_start?: string;
		/** Filter for reports where start_date is on or before the given date (yyyy-mm-dd). */
		start_date_end?: string;
		/** Filter for reports where start_date is strictly before the given date (exclusive, yyyy-mm-dd). */
		start_date_before?: string;
		/** Filter for reports where start_date is strictly after the given date (exclusive, yyyy-mm-dd). */
		start_date_after?: string;
		/** End date of the report period (yyyy-mm-dd). Supports variants: <code>end_date_start</code>, <code>end_date_end</code>, <code>end_date_before</code> and <code>end_date_after</code>. */
		end_date?: string;
		/** Filter for reports where end_date is on or after the given date (yyyy-mm-dd). */
		end_date_start?: string;
		/** Filter for reports where end_date is on or before the given date (yyyy-mm-dd). */
		end_date_end?: string;
		/** Filter for reports where end_date is strictly before the given date (exclusive, yyyy-mm-dd). */
		end_date_before?: string;
		/** Filter for reports where end_date is strictly after the given date (exclusive, yyyy-mm-dd). */
		end_date_after?: string;
		/** Date the report was submitted for approval (yyyy-mm-dd). Supports variants: <code>submitted_date_start</code>, <code>submitted_date_end</code>, <code>submitted_date_before</code> and <code>submitted_date_after</code>. */
		submitted_date?: string;
		/** Filter for reports where submitted_date is on or after the given date (yyyy-mm-dd). */
		submitted_date_start?: string;
		/** Filter for reports where submitted_date is on or before the given date (yyyy-mm-dd). */
		submitted_date_end?: string;
		/** Filter for reports where submitted_date is strictly before the given date (exclusive, yyyy-mm-dd). */
		submitted_date_before?: string;
		/** Filter for reports where submitted_date is strictly after the given date (exclusive, yyyy-mm-dd). */
		submitted_date_after?: string;
		/** Due date for the report (yyyy-mm-dd). Supports variants: <code>due_date_start</code>, <code>due_date_end</code>, <code>due_date_before</code> and <code>due_date_after</code>. */
		due_date?: string;
		/** Filter for reports where due_date is on or after the given date (yyyy-mm-dd). */
		due_date_start?: string;
		/** Filter for reports where due_date is on or before the given date (yyyy-mm-dd). */
		due_date_end?: string;
		/** Filter for reports where due_date is strictly before the given date (exclusive, yyyy-mm-dd). */
		due_date_before?: string;
		/** Filter for reports where due_date is strictly after the given date (exclusive, yyyy-mm-dd). */
		due_date_after?: string;
		/** Report date (yyyy-mm-dd). Supports variants: <code>date_start</code>, <code>date_end</code>, <code>date_before</code> and <code>date_after</code>. */
		date?: string;
		/** Filter for reports where date is on or after the given date (yyyy-mm-dd). */
		date_start?: string;
		/** Filter for reports where date is on or before the given date (yyyy-mm-dd). */
		date_end?: string;
		/** Filter for reports where date is strictly before the given date (exclusive, yyyy-mm-dd). */
		date_before?: string;
		/** Filter for reports where date is strictly after the given date (exclusive, yyyy-mm-dd). */
		date_after?: string;
		/** Date the report was approved (yyyy-mm-dd). Supports variants: <code>approved_date_start</code>, <code>approved_date_end</code>, <code>approved_date_before</code> and <code>approved_date_after</code>. */
		approved_date?: string;
		/** Filter for reports where approved_date is on or after the given date (yyyy-mm-dd). */
		approved_date_start?: string;
		/** Filter for reports where approved_date is on or before the given date (yyyy-mm-dd). */
		approved_date_end?: string;
		/** Filter for reports where approved_date is strictly before the given date (exclusive, yyyy-mm-dd). */
		approved_date_before?: string;
		/** Filter for reports where approved_date is strictly after the given date (exclusive, yyyy-mm-dd). */
		approved_date_after?: string;
		/** Date the report was last modified (yyyy-mm-dd). Supports variants: <code>last_modified_date_start</code>, <code>last_modified_date_end</code>, <code>last_modified_date_before</code> and <code>last_modified_date_after</code>. */
		last_modified_date?: string;
		/** Filter for reports where last_modified_date is on or after the given date (yyyy-mm-dd). */
		last_modified_date_start?: string;
		/** Filter for reports where last_modified_date is on or before the given date (yyyy-mm-dd). */
		last_modified_date_end?: string;
		/** Filter for reports where last_modified_date is strictly before the given date (exclusive, yyyy-mm-dd). */
		last_modified_date_before?: string;
		/** Filter for reports where last_modified_date is strictly after the given date (exclusive, yyyy-mm-dd). */
		last_modified_date_after?: string;
		/** Datetime the report was last modified (UTC). Supports variants: <code>last_modified_time_start</code>, <code>last_modified_time_end</code>, <code>last_modified_time_before</code> and <code>last_modified_time_after</code>. */
		last_modified_time?: string;
		/** Filter for reports where last_modified_time is start the given datetime (UTC). */
		last_modified_time_start?: string;
		/** Filter for reports where last_modified_time is end the given datetime (UTC). */
		last_modified_time_end?: string;
		/** Filter for reports where last_modified_time is before the given datetime (UTC). */
		last_modified_time_before?: string;
		/** Filter for reports where last_modified_time is after the given datetime (UTC). */
		last_modified_time_after?: string;
		/** Filter by total report amount. Supports variants: <code>amount_start</code>, <code>amount_end</code>, <code>amount_less_than</code>, <code>amount_less_equals</code>, <code>amount_greater_than</code> and <code>amount_greater_equals</code>. */
		amount?: number;
		/** Filter for reports where amount matches the start comparator. */
		amount_start?: number;
		/** Filter for reports where amount matches the end comparator. */
		amount_end?: number;
		/** Filter for reports where amount matches the less than comparator. */
		amount_less_than?: number;
		/** Filter for reports where amount matches the less equals comparator. */
		amount_less_equals?: number;
		/** Filter for reports where amount matches the greater than comparator. */
		amount_greater_than?: number;
		/** Filter for reports where amount matches the greater equals comparator. */
		amount_greater_equals?: number;
		/** Filter by reimbursable amount. Supports variants: <code>reimbursable_amount_start</code>, <code>reimbursable_amount_end</code>, <code>reimbursable_amount_less_than</code>, <code>reimbursable_amount_less_equals</code>, <code>reimbursable_amount_greater_than</code> and… */
		reimbursable_amount?: number;
		/** Filter for reports where reimbursable_amount matches the start comparator. */
		reimbursable_amount_start?: number;
		/** Filter for reports where reimbursable_amount matches the end comparator. */
		reimbursable_amount_end?: number;
		/** Filter for reports where reimbursable_amount matches the less than comparator. */
		reimbursable_amount_less_than?: number;
		/** Filter for reports where reimbursable_amount matches the less equals comparator. */
		reimbursable_amount_less_equals?: number;
		/** Filter for reports where reimbursable_amount matches the greater than comparator. */
		reimbursable_amount_greater_than?: number;
		/** Filter for reports where reimbursable_amount matches the greater equals comparator. */
		reimbursable_amount_greater_equals?: number;
	};
	'reports.reimburse': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		notes?: ZohoExpenseExpenseReportsNotesInput;
		date?: ZohoExpenseExpenseReportsDateInput;
		amount?: ZohoExpenseExpenseReportsAmountInput;
		reference_number?: ZohoExpenseExpenseReportsReferenceNumberInput;
		currency_id?: ZohoExpenseExpenseReportsCurrencyIdInput;
	};
	'reports.reimburseMany': {
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of report IDs to reimburse. */
		report_ids: string;
		/** Date the reimbursement was made (yyyy-mm-dd). */
		reimbursed_date?: string;
		/** Optional payment reference recorded with the reimbursement. */
		reference_number?: string;
	};
	'reports.reject': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		comments?: ZohoExpenseExpenseReportsCommentsInput;
	};
	'reports.rejectExpense': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** Unique identifier of the expense within the report. */
		expense_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Reason for rejecting this expense line item. Recorded in the audit trail and visible to the submitter. */
		comments?: string;
	};
	'reports.rejectExpensesMany': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Reason applied to every rejected expense. Recorded in the audit trail. */
		comments?: string;
		/** Comma-separated list of expense IDs to reject (max 30). */
		expense_ids?: string;
	};
	'reports.rejectMany': {
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of report IDs to reject (max 200). */
		report_ids: string;
		/** Reason applied to every rejected report. Recorded in the audit trail. */
		comments?: string;
	};
	'reports.removeAdvancePayment': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of advance payment IDs to detach from the report (max 200). */
		advance_payment_ids: string;
	};
	'reports.removeExpenses': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of expense IDs to detach from the report (max 200). */
		expense_ids: string;
	};
	'reports.resetSubstatusMany': {
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of report IDs to reset substatus for (max 30). */
		report_ids: string;
	};
	'reports.reuploadAttachment': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** Unique identifier of the attachment document. */
		document_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Folder identifier when re-uploading from a cloud source. */
		folderId?: string;
		/** New document name (max 5000 chars). */
		docName?: string;
		/** Cloud source identifier (e.g. drive, dropbox). */
		source?: string;
		/** Optional JSON metadata describing the re-upload. */
		doc?: string;
	};
	'reports.share': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of user IDs the report should be shared with. */
		user_ids?: string;
	};
	'reports.submit': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		approver_id?: ZohoExpenseExpenseReportsApproverIdInput;
		/** Array of email address of the recipients to be cced */
		cc_mail_ids?: Array<string>;
	};
	'reports.submitMany': {
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of report IDs to submit (max 25). */
		report_ids: string;
		approver_id?: ZohoExpenseExpenseReportsApproverIdInput;
	};
	'reports.takeback': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Reason for recalling the submitted report. Recorded in the audit trail. */
		comments?: string;
	};
	'reports.unarchive': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'reports.unarchiveMany': {
		/** ID of the organization */
		organizationId: string;
		/** Comma-separated list of report IDs to unarchive (max 200). */
		report_ids: string;
	};
	'reports.update': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		report_name?: ZohoExpenseExpenseReportsReportNameInput;
		description?: ZohoExpenseExpenseReportsDescriptionInput;
		start_date?: ZohoExpenseExpenseReportsStartDateInput;
		end_date?: ZohoExpenseExpenseReportsEndDateInput;
		/** Expenses associated with User. */
		expenses?: Array<{
			expense_id: ZohoExpenseExpenseReportsExpenseIdInput;
			order?: ZohoExpenseExpenseReportsOrderInput;
		}>;
		/** Custom Fields related to Expense. */
		custom_fields?: Array<{
			customfield_id: ZohoExpenseExpenseReportsCustomfieldIdInput;
			value: ZohoExpenseExpenseReportsValueInput;
		}>;
		customer_id?: ZohoExpenseExpenseReportsCustomerIdInput;
		project_id?: ZohoExpenseExpenseReportsProjectIdInput;
		/** Tags associated with the Report. */
		tags?: Array<{
			tag_id: ZohoExpenseExpenseReportsTagIdInput;
			tag_option_id: ZohoExpenseExpenseReportsTagOptionIdInput;
		}>;
		expense_id?: ZohoExpenseExpenseReportsExpenseIdInput;
		customfield_id?: ZohoExpenseExpenseReportsCustomfieldIdInput;
		value?: ZohoExpenseExpenseReportsValueInput;
		tag_id?: ZohoExpenseExpenseReportsTagIdInput;
		tag_option_id?: ZohoExpenseExpenseReportsTagOptionIdInput;
	};
	'reports.uploadAttachment': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
		/** File(s) to upload. Up to 20 files per request, 10 MB each. Allowed types include common image, document, and archive formats. */
		attachment: Array<FileInput>;
		/** Optional JSON metadata describing the upload. */
		doc?: string;
		/** Total number of files being uploaded in this request. */
		totalFiles?: number;
		/** Comma-separated list of existing document IDs to associate with this upload (max 10). */
		document_ids?: string;
		/** Set to true if the uploaded file represents a multi-page receipt. */
		is_multi_page?: boolean;
	};
	'reports.validate': {
		/** Unique identifier of the report. */
		expense_report_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'taxes.create': {
		/** ID of the organization */
		organizationId: string;
		tax_name: ZohoExpenseTaxesTaxNameInput;
		tax_percentage: ZohoExpenseTaxesTaxPercentageInput;
		tax_type?: ZohoExpenseTaxesTaxTypeInput;
		is_value_added?: ZohoExpenseTaxesIsValueAddedInput;
		tax_authority_name: ZohoExpenseTaxesTaxAuthorityNameInput;
	};
	'taxes.delete': {
		/** Unique identifier of the tax. */
		tax_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'taxes.get': {
		/** Unique identifier of the tax. */
		tax_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'taxes.getGroup': {
		/** Unique identifier of the tax group. */
		tax_group_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'taxes.list': {
		/** ID of the organization */
		organizationId: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'taxes.update': {
		/** Unique identifier of the tax. */
		tax_id: string;
		/** ID of the organization */
		organizationId: string;
		tax_name?: ZohoExpenseTaxesTaxNameInput;
		tax_percentage?: ZohoExpenseTaxesTaxPercentageInput;
		tax_type?: ZohoExpenseTaxesTaxTypeInput;
		is_value_added?: ZohoExpenseTaxesIsValueAddedInput;
	};
	'trips.approve': {
		/** Unique identifier of the trip. */
		trip_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'trips.cancel': {
		/** Unique identifier of the trip. */
		trip_id: string;
		/** ID of the organization */
		organizationId: string;
		comments?: ZohoExpenseTripsCommentsInput;
	};
	'trips.close': {
		/** Unique identifier of the trip. */
		trip_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'trips.create': {
		/** ID of the organization */
		organizationId: string;
		policy_id?: ZohoExpenseTripsPolicyIdInput;
		trip_name: ZohoExpenseTripsTripNameInput;
		travel_type: ZohoExpenseTripsTravelTypeInput;
		destination_country_code?: ZohoExpenseTripsDestinationCountryCodeInput;
		is_visa_required?: ZohoExpenseTripsIsVisaRequiredInput;
		business_purpose?: ZohoExpenseTripsBusinessPurposeInput;
		budget?: ZohoExpenseTripsBudgetInput;
		/** Co-travellers on the trip. */
		other_travellers?: Array<ZohoExpenseTripsOtherTravellerInput>;
		customer_id?: ZohoExpenseTripsCustomerIdInput;
		project_id?: ZohoExpenseTripsProjectIdInput;
		is_billable?: ZohoExpenseTripsIsBillableInput;
		/** Custom fields for the trip. */
		custom_fields?: Array<ZohoExpenseTripsTripCustomFieldInput>;
	};
	'trips.delete': {
		/** Unique identifier of the trip. */
		trip_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'trips.get': {
		/** Unique identifier of the trip. */
		trip_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'trips.list': {
		/** ID of the organization */
		organizationId: string;
		/** For filtering trips based on status. */
		filter_by?: {
			'Type.Trip%2CStatus.Submitted'?: ZohoExpenseTripsTypeTripStatusSubmittedInput;
			'Type.Trip%2CStatus.Approved'?: ZohoExpenseTripsTypeTripStatusApprovedInput;
			'Type.Trip%2CStatus.Rejected'?: ZohoExpenseTripsTypeTripStatusRejectedInput;
			'Type.Trip%2CStatus.Closed'?: ZohoExpenseTripsTypeTripStatusClosedInput;
			'Type.Trip%2CStatus.Cancelled'?: ZohoExpenseTripsTypeTripStatusCancelledInput;
		};
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'trips.reject': {
		/** Unique identifier of the trip. */
		trip_id: string;
		/** ID of the organization */
		organizationId: string;
		comments?: ZohoExpenseTripsCommentsInput;
	};
	'trips.update': {
		/** Unique identifier of the trip. */
		trip_id: string;
		/** ID of the organization */
		organizationId: string;
		policy_id?: ZohoExpenseTripsPolicyIdInput;
		trip_name?: ZohoExpenseTripsTripNameInput;
		travel_type?: ZohoExpenseTripsTravelTypeInput;
		destination_country_code?: ZohoExpenseTripsDestinationCountryCodeInput;
		is_visa_required?: ZohoExpenseTripsIsVisaRequiredInput;
		business_purpose?: ZohoExpenseTripsBusinessPurposeInput;
		budget?: ZohoExpenseTripsBudgetInput;
		/** Co-travellers on the trip. */
		other_travellers?: Array<ZohoExpenseTripsOtherTravellerInput>;
		customer_id?: ZohoExpenseTripsCustomerIdInput;
		project_id?: ZohoExpenseTripsProjectIdInput;
		is_billable?: ZohoExpenseTripsIsBillableInput;
		/** Custom fields for the trip. */
		custom_fields?: Array<ZohoExpenseTripsTripCustomFieldInput>;
		/** A list of itineraries for the trip. <ul> <li><strong>Delete an existing itinerary:</strong> Remove it from the list. Any itinerary not included in the request will be permanently removed from the trip.</li> <li><strong>Add a new itinerary:</strong> Include the new itinerary details in the list.… */
		itineraries: Array<ZohoExpenseTripsItineraryInput>;
	};
	'users.activate': {
		/** Unique identifier of the user. */
		user_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'users.assignRole': {
		/** Unique identifier of the user. */
		user_id: string;
		/** ID of the organization */
		organizationId: string;
		/** Unique identifier of the role. */
		role_id: string;
	};
	'users.create': {
		/** ID of the organization */
		organizationId: string;
		name: ZohoExpenseUsersNameInput;
		email: ZohoExpenseUsersEmailInput;
		user_role: ZohoExpenseUsersUserRoleInput;
		default_approver_email?: ZohoExpenseUsersDefaultApproverEmailInput;
		approves_to_email?: ZohoExpenseUsersApprovesToEmailInput;
		submission_amount_limit?: ZohoExpenseUsersSubmissionAmountLimitInput;
		approval_amount_limit?: ZohoExpenseUsersApprovalAmountLimitInput;
		employee_number?: ZohoExpenseUsersEmployeeNumberInput;
		department_name?: ZohoExpenseUsersDepartmentNameInput;
		designation_name?: ZohoExpenseUsersDesignationNameInput;
		date_of_birth?: ZohoExpenseUsersDateOfBirthInput;
		date_of_joining?: ZohoExpenseUsersDateOfJoiningInput;
		mobile?: ZohoExpenseUsersMobileInput;
		gender?: ZohoExpenseUsersGenderInput;
		policy_name?: ZohoExpenseUsersPolicyNameInput;
		/** Custom Fields added. */
		custom_fields?: Array<{
			customfield_id: ZohoExpenseUsersCustomfieldIdInput;
			value: ZohoExpenseUsersValueInput;
		}>;
	};
	'users.deactivate': {
		/** Unique identifier of the user. */
		user_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'users.delete': {
		/** Unique identifier of the user. */
		user_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'users.get': {
		/** Unique identifier of the user. */
		user_id: string;
		/** ID of the organization */
		organizationId: string;
	};
	'users.list': {
		/** ID of the organization */
		organizationId: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'users.update': {
		/** Unique identifier of the user. */
		user_id: string;
		/** ID of the organization */
		organizationId: string;
		name?: ZohoExpenseUsersNameInput;
		user_role?: ZohoExpenseUsersUserRoleInput;
		approval_amount_limit?: ZohoExpenseUsersApprovalAmountLimitInput;
		submission_amount_limit?: ZohoExpenseUsersSubmissionAmountLimitInput;
		department_id?: ZohoExpenseUsersDepartmentIdInput;
		department_name?: ZohoExpenseUsersDepartmentNameInput;
		designation_name?: ZohoExpenseUsersDesignationNameInput;
		mobile?: ZohoExpenseUsersMobileInput;
		/** Custom Fields added. */
		custom_fields?: Array<{
			customfield_id: ZohoExpenseUsersCustomfieldIdInput;
			value: ZohoExpenseUsersValueInput;
		}>;
	};
};

export type ZohoExpenseOperationOutputs = {
	'advances.addAttachment': ZohoExpenseEmployeeAdvancesAddAdvancePaymentAttachmentResponse;
	'advances.addComment': ZohoExpenseEmployeeAdvancesAddAdvancePaymentCommentResponse;
	'advances.approve': ZohoExpenseEmployeeAdvancesApproveAdvancePaymentResponse;
	'advances.attachments.delete': ZohoExpenseEmployeeAdvancesDeleteAdvancePaymentAttachmentResponse;
	'advances.comments.delete': ZohoExpenseEmployeeAdvancesDeleteAdvancePaymentCommentResponse;
	'advances.create': ZohoExpenseEmployeeAdvancesCreateAnAdvancePaymentResponse;
	'advances.delete': ZohoExpenseEmployeeAdvancesDeleteAdvancePaymentResponse;
	'advances.get': ZohoExpenseEmployeeAdvancesGetAdvancePaymentResponse;
	'advances.getAttachment': FileOutput;
	'advances.list': ZohoExpenseEmployeeAdvancesListAdvancePaymentsResponse;
	'advances.recall': ZohoExpenseEmployeeAdvancesRecallAdvancePaymentResponse;
	'advances.reject': ZohoExpenseEmployeeAdvancesRejectAdvancePaymentResponse;
	'advances.submit': ZohoExpenseEmployeeAdvancesSubmitAdvancePaymentResponse;
	'advances.update': ZohoExpenseEmployeeAdvancesUpdateAnAdvancePaymentResponse;
	'advances.void': ZohoExpenseEmployeeAdvancesVoidAdvancePaymentResponse;
	'categories.create': ZohoExpenseExpenseCategoriesCreateAnExpenseCategoryResponse;
	'categories.delete': ZohoExpenseExpenseCategoriesDeleteAnExpenseCategoryResponse;
	'categories.disable': ZohoExpenseExpenseCategoriesDisableAnExpenseCategoryResponse;
	'categories.enable': ZohoExpenseExpenseCategoriesEnableAnExpenseCategoryResponse;
	'categories.get': ZohoExpenseExpenseCategoriesRetrieveDetailsOfAnExpenseCategoryResponse;
	'categories.list': ZohoExpenseExpenseCategoriesListOfExpenseCategoriesResponse;
	'categories.update': ZohoExpenseExpenseCategoriesUpdateAnExpenseCategoryResponse;
	'currencies.create': ZohoExpenseCurrenciesCreateACurrencyResponse;
	'currencies.delete': ZohoExpenseCurrenciesDeleteACurrencyResponse;
	'currencies.get': ZohoExpenseCurrenciesRetrieveDetailsOfACurrencyResponse;
	'currencies.list': ZohoExpenseCurrenciesRetrieveListOfCurrenciesResponse;
	'currencies.update': ZohoExpenseCurrenciesUpdateDetailsOfACurrencyResponse;
	'customers.create': ZohoExpenseCustomersCreateACustomerResponse;
	'customers.delete': ZohoExpenseCustomersDeleteACustomerResponse;
	'customers.get': ZohoExpenseCustomersRetrieveDetailsOfACustomerResponse;
	'customers.list': ZohoExpenseCustomersListOfAllCustomersResponse;
	'customers.update': ZohoExpenseCustomersUpdateACustomerResponse;
	'expenses.addComment': ZohoExpenseExpensesAddExpenseCommentResponse;
	'expenses.addDocuments': ZohoExpenseExpensesExpenseDocumentsResponse;
	'expenses.addMany': ZohoExpenseExpensesBulkAddExpensesResponse;
	'expenses.associateTags': ZohoExpenseExpensesAssociateExpenseTagsResponse;
	'expenses.comments.delete': ZohoExpenseExpensesDeleteExpenseCommentResponse;
	'expenses.create': ZohoExpenseExpensesCreateAnExpenseResponse;
	'expenses.delete': ZohoExpenseExpensesDeleteAnExpenseResponse;
	'expenses.deleteMany': ZohoExpenseExpensesDeleteMultipleExpensesResponse;
	'expenses.documents.delete': ZohoExpenseExpensesDeleteExpenseDocumentResponse;
	'expenses.fieldUpdateMany': ZohoExpenseExpensesBulkFieldUpdateExpensesResponse;
	'expenses.get': ZohoExpenseExpensesGetAnExpenseResponse;
	'expenses.getDocument': FileOutput;
	'expenses.list': ZohoExpenseExpensesListAllExpensesResponse;
	'expenses.listComments': ZohoExpenseExpensesListExpenseCommentsResponse;
	'expenses.listDuplicates': ZohoExpenseExpensesListAllExpensesResponse;
	'expenses.markPrimaryDocument': ZohoExpenseExpensesExpenseDocumentsResponse;
	'expenses.merge': ZohoExpenseExpensesMergeExpensesResponse;
	'expenses.skipDuplicate': ZohoExpenseExpensesSkipDuplicateExpenseResponse;
	'expenses.split': ZohoExpenseExpensesSplitExpenseResponse;
	'expenses.update': ZohoExpenseExpensesUpdateAnExpenseResponse;
	'organizations.create': ZohoExpenseOrganizationsCreateAnOrganizationResponse;
	'organizations.get': ZohoExpenseOrganizationsGetAnOrganizationResponse;
	'organizations.list': ZohoExpenseOrganizationsListOrganizationsResponse;
	'organizations.update': ZohoExpenseOrganizationsUpdateAnOrganizationResponse;
	'projects.activate': ZohoExpenseProjectsMakeAProjectActiveResponse;
	'projects.create': ZohoExpenseProjectsCreateAProjectResponse;
	'projects.deactivate': ZohoExpenseProjectsMakeAProjectInactiveResponse;
	'projects.delete': ZohoExpenseProjectsDeleteAProjectResponse;
	'projects.get': ZohoExpenseProjectsRetrieveDetailsOfAProjectResponse;
	'projects.list': ZohoExpenseProjectsListOfAllProjectsResponse;
	'projects.update': ZohoExpenseProjectsUpdateTheDetailsOfAProjectResponse;
	'receipts.upload': ZohoExpenseReceiptsUploadReceiptsResponse;
	'reportingTags.activate': {
		message?: string | null;
	};
	'reportingTags.activateOption': {
		message?: string | null;
	};
	'reportingTags.create': ZohoExpenseReportingTagsReportingTagsResponse;
	'reportingTags.deactivate': {
		message?: string | null;
	};
	'reportingTags.deactivateOption': {
		message?: string | null;
	};
	'reportingTags.delete': {
		message?: string | null;
	};
	'reportingTags.list': {
		reporting_tags?: ZohoExpenseReportingTagsListReportingTagsResponse | null;
	};
	'reportingTags.markDefaultOption': ZohoExpenseReportingTagsMarkDefaultOptionResponse;
	'reportingTags.options.get': ZohoExpenseReportingTagsOptionsDetailPageResponse;
	'reportingTags.options.list': ZohoExpenseReportingTagsAllOptionsResponse;
	'reportingTags.reorder': {
		code?: number | null;
		message?: string | null;
		tags?: ZohoExpenseReportingTagsListReportingTagsResponse | null;
	};
	'reportingTags.update': ZohoExpenseReportingTagsReportingTagsResponse;
	'reportingTags.updateCriteria': ZohoExpenseReportingTagsUpdateCriteriaResponse;
	'reportingTags.updateOptions': ZohoExpenseReportingTagsUpdateOptionsResponse;
	'reports.addComment': ZohoExpenseExpenseReportsAddCommentToExpenseReportResponse;
	'reports.addExpense': ZohoExpenseExpenseReportsAddExpenseToReportResponse;
	'reports.addExpenses': ZohoExpenseExpenseReportsAddExpensesToExpenseReportResponse;
	'reports.approvalHistory': ZohoExpenseExpenseReportsApprovalHistoryOfAnExpenseReportResponse;
	'reports.approve': ZohoExpenseExpenseReportsApproveAnExpenseReportResponse;
	'reports.approveMany': ZohoExpenseExpenseReportsBulkApproveExpenseReportsResponse;
	'reports.archive': ZohoExpenseExpenseReportsArchiveAnExpenseReportResponse;
	'reports.archiveMany': ZohoExpenseExpenseReportsBulkArchiveExpenseReportsResponse;
	'reports.associateTags': ZohoExpenseExpenseReportsAssociateTagsToExpenseReportResponse;
	'reports.attachments.delete': ZohoExpenseExpenseReportsDeleteExpenseReportAttachmentResponse;
	'reports.cancelReimbursement': ZohoExpenseExpenseReportsCancelReimbursementOfExpenseReportResponse;
	'reports.changeStatus': ZohoExpenseExpenseReportsChangeStatusOfExpenseReportResponse;
	'reports.changeStatusMany': ZohoExpenseExpenseReportsBulkChangeStatusOfExpenseReportsResponse;
	'reports.comments.delete': ZohoExpenseExpenseReportsDeleteCommentOfExpenseReportResponse;
	'reports.create': ZohoExpenseExpenseReportsCreateAnExpenseReportResponse;
	'reports.delete': ZohoExpenseExpenseReportsDeleteAnExpenseReportResponse;
	'reports.deleteMany': ZohoExpenseExpenseReportsBulkDeleteExpenseReportsResponse;
	'reports.export': ZohoExpenseExpenseReportsExportExpenseReportResponse;
	'reports.fieldUpdateMany': ZohoExpenseExpenseReportsBulkFieldUpdateExpenseReportsResponse;
	'reports.forwardApproval': ZohoExpenseExpenseReportsForwardApprovalOfAnExpenseReportResponse;
	'reports.forwardApprovalMany': ZohoExpenseExpenseReportsBulkForwardApprovalExpenseReportsResponse;
	'reports.get': ZohoExpenseExpenseReportsRetrieveDetailsOfAnExpenseReportResponse;
	'reports.getAttachment': FileOutput;
	'reports.getBudgetSummary': ZohoExpenseExpenseReportsGetExpenseReportBudgetSummaryResponse;
	'reports.getReceipt': FileOutput;
	'reports.getReimbursement': ZohoExpenseExpenseReportsGetExpenseReportReimbursementResponse;
	'reports.list': ZohoExpenseExpenseReportsListOfAllExpenseReportsResponse;
	'reports.reimburse': ZohoExpenseExpenseReportsReimburseAnExpenseReportResponse;
	'reports.reimburseMany': ZohoExpenseExpenseReportsBulkReimburseExpenseReportsResponse;
	'reports.reject': ZohoExpenseExpenseReportsRejectAnExpenseReportResponse;
	'reports.rejectExpense': ZohoExpenseExpenseReportsRejectAnExpenseInAReportResponse;
	'reports.rejectExpensesMany': ZohoExpenseExpenseReportsBulkRejectExpensesInAReportResponse;
	'reports.rejectMany': ZohoExpenseExpenseReportsBulkRejectExpenseReportsResponse;
	'reports.removeAdvancePayment': ZohoExpenseExpenseReportsRemoveAdvancePaymentFromExpenseReportResponse;
	'reports.removeExpenses': ZohoExpenseExpenseReportsRemoveExpensesFromExpenseReportResponse;
	'reports.resetSubstatusMany': ZohoExpenseExpenseReportsBulkResetSubstatusOfExpenseReportsResponse;
	'reports.reuploadAttachment': ZohoExpenseExpenseReportsReuploadExpenseReportAttachmentResponse;
	'reports.share': ZohoExpenseExpenseReportsShareAnExpenseReportResponse;
	'reports.submit': ZohoExpenseExpenseReportsSubmitAReportResponse;
	'reports.submitMany': ZohoExpenseExpenseReportsBulkSubmitExpenseReportsResponse;
	'reports.takeback': ZohoExpenseExpenseReportsTakebackAnExpenseReportResponse;
	'reports.unarchive': ZohoExpenseExpenseReportsUnarchiveAnExpenseReportResponse;
	'reports.unarchiveMany': ZohoExpenseExpenseReportsBulkUnarchiveExpenseReportsResponse;
	'reports.update': ZohoExpenseExpenseReportsUpdateAnExpenseReportResponse;
	'reports.uploadAttachment': ZohoExpenseExpenseReportsUploadExpenseReportAttachmentResponse;
	'reports.validate': ZohoExpenseExpenseReportsValidateAnExpenseReportResponse;
	'taxes.create': ZohoExpenseTaxesCreateATaxResponse;
	'taxes.delete': ZohoExpenseTaxesDeleteATaxResponse;
	'taxes.get': ZohoExpenseTaxesRetrieveDetailsOfATaxResponse;
	'taxes.getGroup': ZohoExpenseTaxesRetrieveDetailsOfATaxGroupResponse;
	'taxes.list': ZohoExpenseTaxesRetrieveListOfTaxesResponse;
	'taxes.update': ZohoExpenseTaxesUpdateDetailsOfATaxResponse;
	'trips.approve': ZohoExpenseTripsApproveATripRequestResponse;
	'trips.cancel': ZohoExpenseTripsCancelATripResponse;
	'trips.close': ZohoExpenseTripsCloseATripResponse;
	'trips.create': ZohoExpenseTripsCreateATripResponse;
	'trips.delete': ZohoExpenseTripsDeleteATripRequestResponse;
	'trips.get': ZohoExpenseTripsRetrieveDetailsOfATripResponse;
	'trips.list': ZohoExpenseTripsRetrieveListOfAllTripsResponse;
	'trips.reject': ZohoExpenseTripsRejectATripRequestResponse;
	'trips.update': ZohoExpenseTripsUpdateATripResponse;
	'users.activate': ZohoExpenseUsersMakeAnUserActiveResponse;
	'users.assignRole': ZohoExpenseUsersAssignARoleToUserResponse;
	'users.create': ZohoExpenseUsersCreateAnUserResponse;
	'users.deactivate': ZohoExpenseUsersMakeAnUserInactiveResponse;
	'users.delete': ZohoExpenseUsersDeleteAnUserResponse;
	'users.get': ZohoExpenseUsersRetrieveDetailsOfAnUserResponse;
	'users.list': ZohoExpenseUsersRetrieveListOfUsersResponse;
	'users.update': ZohoExpenseUsersUpdateDetailsOfAnUserResponse;
};
