// Generated from Clio's OpenAPI spec (https://docs.developers.clio.com/openapi.json,
// fetched 2026-12-10); clio-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type ClioJsonValue =
	| null
	| boolean
	| number
	| string
	| ClioJsonValue[]
	| { [key: string]: ClioJsonValue | undefined };

export const CLIO_OPERATION_IDS = [
	'activities.create',
	'activities.delete',
	'activities.get',
	'activities.list',
	'activities.update',
	'activityDescriptions.create',
	'activityDescriptions.delete',
	'activityDescriptions.get',
	'activityDescriptions.list',
	'activityDescriptions.update',
	'activityRates.create',
	'activityRates.delete',
	'activityRates.get',
	'activityRates.list',
	'activityRates.update',
	'allocations.get',
	'allocations.list',
	'bankAccounts.create',
	'bankAccounts.delete',
	'bankAccounts.get',
	'bankAccounts.list',
	'bankAccounts.update',
	'bankTransactions.create',
	'bankTransactions.delete',
	'bankTransactions.get',
	'bankTransactions.list',
	'bankTransactions.update',
	'bankTransfers.get',
	'billThemes.list',
	'billThemes.update',
	'billableClients.list',
	'billableMatters.list',
	'billableMatters.listIds',
	'billingSettings.get',
	'bills.delete',
	'bills.get',
	'bills.list',
	'bills.markAsSent',
	'bills.preview',
	'bills.update',
	'calendarEntries.create',
	'calendarEntries.delete',
	'calendarEntries.get',
	'calendarEntries.list',
	'calendarEntries.update',
	'calendarEntryEventTypes.create',
	'calendarEntryEventTypes.delete',
	'calendarEntryEventTypes.get',
	'calendarEntryEventTypes.list',
	'calendarEntryEventTypes.update',
	'calendarVisibilities.get',
	'calendarVisibilities.list',
	'calendarVisibilities.update',
	'calendars.create',
	'calendars.delete',
	'calendars.get',
	'calendars.list',
	'calendars.update',
	'clients.get',
	'clioPaymentsLinks.create',
	'clioPaymentsLinks.get',
	'clioPaymentsLinks.list',
	'clioPaymentsLinks.update',
	'clioPaymentsPayments.get',
	'clioPaymentsPayments.list',
	'comments.create',
	'comments.delete',
	'comments.get',
	'comments.list',
	'comments.update',
	'communications.create',
	'communications.delete',
	'communications.get',
	'communications.list',
	'communications.update',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.update',
	'conversationMessages.create',
	'conversationMessages.get',
	'conversationMessages.list',
	'conversations.get',
	'conversations.list',
	'conversations.update',
	'creditMemos.get',
	'creditMemos.list',
	'currencies.list',
	'customActions.create',
	'customActions.delete',
	'customActions.get',
	'customActions.list',
	'customActions.update',
	'customFieldSets.create',
	'customFieldSets.delete',
	'customFieldSets.get',
	'customFieldSets.list',
	'customFieldSets.update',
	'customFields.create',
	'customFields.delete',
	'customFields.get',
	'customFields.list',
	'customFields.update',
	'damages.create',
	'damages.delete',
	'damages.get',
	'damages.list',
	'damages.update',
	'documentArchives.create',
	'documentArchives.download',
	'documentArchives.get',
	'documentAutomations.create',
	'documentAutomations.get',
	'documentAutomations.list',
	'documentCategories.create',
	'documentCategories.delete',
	'documentCategories.get',
	'documentCategories.list',
	'documentCategories.update',
	'documentTemplates.create',
	'documentTemplates.delete',
	'documentTemplates.download',
	'documentTemplates.get',
	'documentTemplates.list',
	'documentTemplates.update',
	'documentVersions.list',
	'documentVersions.saveAsLatestVersion',
	'documents.copy',
	'documents.create',
	'documents.delete',
	'documents.download',
	'documents.get',
	'documents.list',
	'documents.update',
	'emailAddresses.list',
	'eventMetrics.list',
	'expenseCategories.create',
	'expenseCategories.delete',
	'expenseCategories.get',
	'expenseCategories.list',
	'expenseCategories.update',
	'fixedFeeCategories.create',
	'fixedFeeCategories.delete',
	'fixedFeeCategories.get',
	'fixedFeeCategories.list',
	'fixedFeeCategories.update',
	'folders.create',
	'folders.delete',
	'folders.get',
	'folders.list',
	'folders.listContents',
	'folders.update',
	'grantFundingSources.create',
	'grantFundingSources.delete',
	'grantFundingSources.list',
	'grantFundingSources.update',
	'grants.create',
	'grants.delete',
	'grants.get',
	'grants.list',
	'grants.update',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.update',
	'interestCharges.delete',
	'interestCharges.list',
	'jurisdictions.get',
	'jurisdictions.list',
	'jurisdictionsToTriggers.get',
	'jurisdictionsToTriggers.list',
	'laukCivilCertificatedRates.list',
	'laukCivilControlledRates.list',
	'laukCriminalControlledRates.list',
	'laukExpenseCategories.list',
	'lineItems.delete',
	'lineItems.list',
	'lineItems.update',
	'logEntries.list',
	'matterContacts.list',
	'matterDockets.create',
	'matterDockets.delete',
	'matterDockets.get',
	'matterDockets.list',
	'matterDockets.preview',
	'matterProtectedFunds.list',
	'matterProtectedFunds.listForAccount',
	'matterStages.list',
	'matterTransfers.create',
	'matterTransfers.get',
	'matterTransfers.update',
	'matters.create',
	'matters.delete',
	'matters.get',
	'matters.list',
	'matters.update',
	'medicalBills.delete',
	'medicalBills.update',
	'medicalRecords.delete',
	'medicalRecords.update',
	'medicalRecordsRequests.create',
	'medicalRecordsRequests.delete',
	'medicalRecordsRequests.get',
	'medicalRecordsRequests.list',
	'medicalRecordsRequests.update',
	'myEvents.delete',
	'myEvents.list',
	'myEvents.update',
	'notes.create',
	'notes.delete',
	'notes.get',
	'notes.list',
	'notes.update',
	'outstandingClientBalances.list',
	'phoneNumbers.list',
	'practiceAreaSettings.create',
	'practiceAreaSettings.delete',
	'practiceAreaSettings.get',
	'practiceAreaSettings.list',
	'practiceAreaSettings.update',
	'practiceAreas.create',
	'practiceAreas.delete',
	'practiceAreas.get',
	'practiceAreas.list',
	'practiceAreas.update',
	'rateTableAssignments.list',
	'rateTableCategories.adjustRates',
	'rateTableCategories.create',
	'rateTableCategories.delete',
	'rateTableCategories.update',
	'rateTableRates.create',
	'rateTableTimekeepers.adjustRates',
	'rateTableTimekeepers.create',
	'rateTableTimekeepers.delete',
	'rateTableTimekeepers.list',
	'rateTableTimekeepers.reassign',
	'rateTables.activate',
	'rateTables.archive',
	'rateTables.copy',
	'rateTables.create',
	'rateTables.deactivate',
	'rateTables.delete',
	'rateTables.get',
	'rateTables.list',
	'rateTables.unarchive',
	'rateTables.update',
	'relatedContacts.list',
	'relationships.create',
	'relationships.delete',
	'relationships.get',
	'relationships.list',
	'relationships.update',
	'reminders.create',
	'reminders.delete',
	'reminders.get',
	'reminders.list',
	'reminders.update',
	'reportPresets.create',
	'reportPresets.delete',
	'reportPresets.generateReport',
	'reportPresets.get',
	'reportPresets.list',
	'reportPresets.update',
	'reportSchedules.create',
	'reportSchedules.delete',
	'reportSchedules.get',
	'reportSchedules.list',
	'reportSchedules.update',
	'reports.create',
	'reports.download',
	'reports.get',
	'reports.list',
	'safeCustodyPacketLocations.create',
	'safeCustodyPacketLocations.list',
	'safeCustodyPackets.create',
	'safeCustodyPackets.get',
	'safeCustodyPackets.list',
	'safeCustodyPackets.update',
	'safeCustodyRecords.changeState',
	'safeCustodyRecords.create',
	'safeCustodyRecords.get',
	'safeCustodyRecords.list',
	'safeCustodyRecords.update',
	'serviceTypes.get',
	'serviceTypes.list',
	'taskTemplateLists.copy',
	'taskTemplateLists.create',
	'taskTemplateLists.delete',
	'taskTemplateLists.get',
	'taskTemplateLists.list',
	'taskTemplateLists.update',
	'taskTemplates.create',
	'taskTemplates.delete',
	'taskTemplates.get',
	'taskTemplates.list',
	'taskTemplates.update',
	'taskTypes.create',
	'taskTypes.get',
	'taskTypes.list',
	'taskTypes.update',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.update',
	'taxRateConfigurations.create',
	'taxRateConfigurations.delete',
	'taxRateConfigurations.get',
	'taxRateConfigurations.list',
	'taxRateConfigurations.update',
	'textSnippets.create',
	'textSnippets.delete',
	'textSnippets.get',
	'textSnippets.list',
	'textSnippets.update',
	'timers.create',
	'timers.delete',
	'timers.get',
	'trustLineItems.list',
	'trustLineItems.update',
	'trustRequests.create',
	'users.get',
	'users.list',
	'users.whoAmI',
	'utbmsCodes.get',
	'utbmsCodes.list',
	'utbmsSets.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
] as const;

export type ClioOperationId = (typeof CLIO_OPERATION_IDS)[number];

export type ClioAccountBalanceBase = {
	/** Unique identifier for the *AccountBalance* */
	id?: number | null;
	/** The current balance of the bank account available to the matter or contact */
	balance?: number | null;
	/** The bank account type. Either Operating or Trust */
	type?: string | null;
	/** The name of the bank account */
	name?: string | null;
	/** The currency ID of the bank account */
	currency_id?: number | null;
};

export type ClioAccountBase = {
	/** Unique identifier for the *Account* */
	id?: number | null;
	/** ETag for the *Account* */
	etag?: string | null;
	/** The name of the *Account* */
	name?: string | null;
	/** Account state */
	state?: string | null;
	/** The street address of the firm */
	address?: string | null;
	/** The city of the firm's address */
	city?: string | null;
	/** The province or state of the firm's address */
	province?: string | null;
	/** The postal code of the firm's address */
	postal_code?: string | null;
	/** The country of the firm's address */
	country?: string | null;
	/** The phone number of the firm */
	phone?: string | null;
	/** The fax number of the firm */
	fax?: string | null;
	/** A short-lived URL for the firm's logo image. It expires 5 minutes after the response is generated, so fetch the image on receipt rather than storing the URL */
	logo_url?: string | null;
	/** The time the *Account* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Account* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioActivity = ClioActivityBase & {
	/** ActivityDescription */
	activity_description?: ClioActivityDescriptionBase | null;
	/** ExpenseCategory */
	expense_category?: ClioExpenseCategoryBase | null;
	/** Bill */
	bill?: ClioBillBase | null;
	/** Communication */
	communication?: ClioCommunicationBase | null;
	/** ClientPortal */
	client_portal?: ClioClientPortalBase | null;
	/** Matter */
	matter?: ClioMatterBase | null;
	/** Note */
	matter_note?: ClioNoteBase | null;
	/** Note */
	contact_note?: ClioNoteBase | null;
	/** PolymorphicObject */
	subject?: ClioPolymorphicObjectBase | null;
	/** Timer */
	timer?: ClioTimerBase | null;
	/** User */
	user?: ClioUserBase | null;
	/** UtbmsCode */
	utbms_expense?: ClioUtbmsCodeBase | null;
	/** Contact */
	vendor?: ClioContactBase | null;
	/** CalendarEntry */
	calendar_entry?: ClioActivityCalendarEntryBase | null;
	/** Task */
	task?: ClioActivityTaskBase | null;
	/** TextMessageConversation */
	text_message_conversation?: ClioActivityTextMessageConversationBase | null;
	/** DocumentVersion */
	document_version?: ClioDocumentVersionBase | null;
	/** LegalAidUkActivity */
	legal_aid_uk_activity?: ClioLegalAidUkActivityBase | null;
	/** Currency */
	currency?: ClioCurrencyBase | null;
	/** TaxSetting */
	tax_settings?: Array<ClioTaxSettingBase> | null;
	/** TaxSetting */
	input_tax_settings?: Array<ClioTaxSettingBase> | null;
};

export type ClioActivityDescription = ClioActivityDescriptionBase & {
	/** Group */
	groups?: Array<ClioGroupBase> | null;
	/** ActivityDescriptionRate */
	rate?: ClioActivityDescriptionRateBase | null;
	/** UtbmsCode */
	utbms_task?: ClioUtbmsCodeBase | null;
	/** UtbmsCode */
	utbms_activity?: ClioUtbmsCodeBase | null;
	/** Currency */
	currency?: ClioCurrencyBase | null;
};

export type ClioActivityDescriptionRateBase = {
	/** Monetary value of this rate. Either hourly value or fixed fee value */
	amount?: number | null;
	/** Monetary value of this rate for non billable activities. Either hourly value or fixed fee value */
	non_billable_amount?: number | null;
	/** What kind of rate it is. */
	type?: string | null;
	/** What rate hierarchy the rate belongs to. */
	hierarchy?: string | null;
	/** The name of the rate table the rate resolved from, when the rate comes from an assigned rate table. */
	rate_table_name?: string | null;
	/** The name of the rate table category the rate resolved from, when the rate comes from an assigned rate table. */
	rate_table_category_name?: string | null;
};

export type ClioActivityDescriptionList = {
	/** ActivityDescription List Response */
	data?: Array<ClioActivityDescription> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioActivityDescriptionShow = {
	data?: ClioActivityDescription | null;
};

export type ClioActivityDescriptionBase = {
	/** Unique identifier for the *ActivityDescription* */
	id?: number | null;
	/** ETag for the *ActivityDescription* */
	etag?: string | null;
	/** The name of the *ActivityDescription* */
	name?: string | null;
	/** A predefined description that pre-fills the note when this activity category is selected on a time entry */
	description?: string | null;
	/** A toggle that determines if a co-counsel user of the firm can have access to this activity description */
	visible_to_co_counsel?: boolean | null;
	/** The time the *ActivityDescription* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *ActivityDescription* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** Whether it is the user's default activity description */
	default?: boolean | null;
	/** The type of the *ActivityDescription* */
	type?: string | null;
	/** The UTBMS activity id if the *ActivityDescription* is a UTBMS activity description */
	utbms_activity_id?: number | null;
	/** The UTBMS activity task name if attached to a UTBMS activity description */
	utbms_task_name?: string | null;
	/** The UTBMS activity task id if attached to a UTBMS activity description */
	utbms_task_id?: number | null;
	/** Custom Xero service code for this activity description */
	xero_service_code?: string | null;
	/** Determines if activity description is accessible to user */
	accessible_to_user?: boolean | null;
	/** Activity category rate type. Either hourly or fixed fee */
	category_type?: string | null;
	/** The currency of the activity description */
	currency?: Record<string, ClioJsonValue> | null;
	/** Whether the activity description applies in every billing currency, using the user's default rate in each matter's time currency */
	all_currencies?: boolean | null;
};

export type ClioActivityRate = ClioActivityRateBase & {
	/** User */
	user?: ClioUserBase | null;
	/** Group */
	group?: ClioGroupBase | null;
};

export type ClioActivityRateList = {
	/** ActivityRate List Response */
	data?: Array<ClioActivityRate> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioActivityRateShow = {
	data?: ClioActivityRate | null;
};

export type ClioActivityRateBase = {
	/** Unique identifier for the *ActivityRate* */
	id?: number | null;
	/** ETag for the *ActivityRate* */
	etag?: string | null;
	/** Monetary value of this rate. Either hourly value or fixed fee value */
	rate?: number | null;
	/** Whether this is a fixed fee */
	flat_rate?: boolean | null;
	/** The time the *ActivityRate* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *ActivityRate* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** Filter ActivityRate records for the contact. */
	contact_id?: number | null;
	/** Filter ActivityRate records for the co-counsel. */
	co_counsel_contact_id?: number | null;
};

export type ClioActivityCalendarEntryBase = {
	/** Unique identifier for the *CalendarEntry* */
	id?: string | null;
	/** ETag for the *CalendarEntry* */
	etag?: string | null;
	/** The id of the calendar owner. */
	calendar_owner_id?: number | null;
};

export type ClioActivityList = {
	/** Activity List Response */
	data?: Array<ClioActivity> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioActivityShow = {
	data?: ClioActivity | null;
};

export type ClioActivityTaskBase = {
	/** Unique identifier for the *Task* */
	id?: number | null;
	/** ETag for the *Task* */
	etag?: string | null;
};

export type ClioActivityTextMessageConversationBase = {
	/** Unique identifier for the *TextMessageConversation* */
	id?: number | null;
	/** ETag for the *TextMessageConversation* */
	etag?: string | null;
};

export type ClioActivityBase = {
	/** Unique identifier for the *Activity* */
	id?: number | null;
	/** ETag for the *Activity* */
	etag?: string | null;
	/** The type of the *Activity* */
	type?: string | null;
	/** The date the *Activity* was performed (as a ISO-8601 date) */
	date?: string | null;
	/** The number of hours the TimeEntry took. */
	quantity_in_hours?: number | null;
	/** The number of hours rounded accordingly to the billing settings. The rounded value is used to calculate the total. */
	rounded_quantity_in_hours?: number | null;
	/** The field is applicable to TimeEntry, ExpenseEntry, and SoftCostEntry. **Version <= 4.0.3:** The number of hours the TimeEntry took. **Latest version:** The number of seconds the TimeEntry took. */
	quantity?: number | null;
	/** The field is applicable to time entries only. **Version <= 4.0.3:** The number of hours rounded accordingly to the billing settings. The rounded value is used to calculate the total. **Latest version:** The number of seconds rounded accordingly to the billing settings. The rounded value is used… */
	rounded_quantity?: number | null;
	/** Is `true` if any of the following fields are redacted: `quantity`, `rounded_quantity`, `rounded_quantity_in_hours`, `quantity_in_hours`, `total`, `non_billable_total` */
	quantity_redacted?: boolean | null;
	/** The hourly rate or fixed fee amount of the *Activity* */
	price?: number | null;
	/** The details about the *Activity* */
	note?: string | null;
	/** Whether the *Activity* is a fixed fee */
	flat_rate?: boolean | null;
	/** Whether the *Activity* has been added to an active bill that is in the state of `awaiting_payment` or `paid` */
	billed?: boolean | null;
	/** Whether the *Activity* has been added to an active bill that is in the state of `draft`, `awaiting_approval`, `awaiting_payment` or `paid` */
	on_bill?: boolean | null;
	/** The total cost of draft, billable and billed items in the *Activity* */
	total?: number | null;
	/** Whether or not the *Activity* is a contingency fee */
	contingency_fee?: boolean | null;
	/** The time the *Activity* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Activity* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** A check reference for a HardCostEntry. */
	reference?: string | null;
	/** Whether the *Activity* is non-billable */
	non_billable?: boolean | null;
	/** The total cost of non-billable items in the *Activity* */
	non_billable_total?: number | null;
	/** Whether the non-billable *Activity* is shown on the bill. */
	no_charge?: boolean | null;
	/** The option denoting whether primary tax, secondary tax, or both is applied to an expense entry. */
	tax_setting?: string | null;
	/** Array of objects, with each object representing a tax setting that is applied to an expense entry with 'tax_rate_configuration_id', 'order', and 'rule' as the object properties. */
	tax_settings?: Array<Record<string, ClioJsonValue>> | null;
	/** Array of objects, with each object representing an input tax setting that can be applied to a hard cost expense entry with 'tax_rate_configuration_id', 'order', and 'rule' as the object properties. */
	input_tax_settings?: Array<Record<string, ClioJsonValue>> | null;
	/** The input tax on the vendor's bill for a HardCostEntry, stored apart from its cost. When it is set, `price` and `total` hold the amount before input tax. `null` when no input tax is recorded, and on other activity types. */
	input_tax_amount?: number | null;
	/** Whether the amount of a HardCostEntry was entered inclusive (`true`) or exclusive (`false`) of input tax. It records how the amount was entered and does not change any amount: `price` and `total` always exclude input tax. `null` when no input tax is recorded, and on other activity types. */
	tax_inclusive?: boolean | null;
	/** The vendor bill amount of a HardCostEntry: `total` plus `input_tax_amount`, or `total` when no input tax is recorded. `null` on other activity types and wherever `total` is hidden. */
	tax_inclusive_total?: number | null;
	/** The currency of the *Activity* */
	currency?: Record<string, ClioJsonValue> | null;
	/** The rate table and category that priced a TimeEntry, as an object with `rate_table_name`, `rate_table_category_name`, `rate_table_deleted` (whether the table or category has since been deleted) and `rate_table_archived` (whether the table has since been archived). Only returned for a TimeEntry… */
	rate_table_lineage?: Record<string, ClioJsonValue> | null;
};

export type ClioAddressBase = {
	/** Unique identifier for the *Address* */
	id?: number | null;
	/** ETag for the *Address* */
	etag?: string | null;
	/** Street of the *Address* */
	street?: string | null;
	/** City of the *Address* */
	city?: string | null;
	/** Province or state of the *Address* */
	province?: string | null;
	/** Postal code of the *Address* */
	postal_code?: string | null;
	/** Country of the *Address* */
	country?: string | null;
	/** The name of the *Address* */
	name?: string | null;
	/** The time the *Address* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Address* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** Whether it is the default for this contact */
	primary?: boolean | null;
};

export type ClioAllocation = ClioAllocationBase & {
	/** Bill */
	bill?: ClioBillBase | null;
	/** BankAccount */
	source_bank_account?: ClioBankAccountBase | null;
	/** BankAccount */
	destination_bank_account?: ClioBankAccountBase | null;
	/** Matter */
	matter?: ClioMatterBase | null;
	/** Contact */
	contact?: ClioContactBase | null;
	/** PolymorphicObject */
	parent?: ClioPolymorphicObjectBase | null;
};

export type ClioAllocationList = {
	/** Allocation List Response */
	data?: Array<ClioAllocation> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioAllocationShow = {
	data?: ClioAllocation | null;
};

export type ClioAllocationBase = {
	/** Unique identifier for the *Allocation* */
	id?: number | null;
	/** ETag for the *Allocation* */
	etag?: string | null;
	/** The date the allocation was applied (as a ISO-8601 date) */
	date?: string | null;
	/** The total amount of money that the user has allocated */
	amount?: number | null;
	/** Whether the allocation is applied to interest amount */
	interest?: boolean | null;
	/** Time the *Allocation* was voided (as a ISO-8601 timestamp) */
	voided_at?: string | null;
	/** The time the *Allocation* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Allocation* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The description from the associated Credit Memo (if applicable) */
	description?: string | null;
	/** Whether this allocation is associated with an online payment or not */
	has_online_payment?: boolean | null;
	/** Whether the record can be deleted or not */
	destroyable?: boolean | null;
	/** A string indicating whether the payment is a card or an eCheck payment. */
	payment_type?: string | null;
};

export type ClioAttendeeBase = {
	/** Unique identifier for the *Attendee* */
	id?: number | null;
	/** ETag for the *Attendee* */
	etag?: string | null;
	/** The class name of the *Attendee* */
	type?: string | null;
	/** The name of the *Attendee* */
	name?: string | null;
	/** If the Attendee is a user, represents whether the user is enabled or disabled. Returns null if attendee is a Contact. */
	enabled?: boolean | null;
	/** If the Attendee is a User, this is the User's email. If the Attendee is a contact, this is the Contact's primary email address. */
	email?: string | null;
	/** The time the *Attendee* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Attendee* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioAttorneyAllocationBase = {
	/** Unique identifier for the *AttorneyAllocation* */
	id?: number | null;
	/** ETag for the *AttorneyAllocation* */
	etag?: string | null;
	/** The unique account identifier */
	account_id?: number | null;
	/** The unique identifier of the resource (e.g., Matter) this allocation belongs to */
	resource_id?: number | null;
	/** The type of the resource the allocation is associated with (e.g., Matter) */
	resource_type?: string | null;
	/** The percentage of fees allocated to the originating attorney (0-100) */
	originating_attorney_allocation?: number | null;
	/** The percentage of fees allocated to the responsible attorney (0-100) */
	responsible_attorney_allocation?: number | null;
	/** The time the *AttorneyAllocation* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *AttorneyAllocation* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioAvatarBase = {
	/** Unique identifier for the *Avatar* */
	id?: number | null;
	/** ETag for the *Avatar* */
	etag?: string | null;
	/** The time the *Avatar* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Avatar* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The URL for the *Avatar* */
	url?: string | null;
	/** Whether to destroy the *Avatar* */
	_destroy?: boolean | null;
};

export type ClioBalanceBase = {
	/** Unique identifier for the *Balance* */
	id?: number | null;
	/** The amount for this Balance. */
	amount?: number | null;
	/** The type of Balance this data is for. */
	type?: string | null;
	/** The interest amount for this Balance. */
	interest_amount?: number | null;
	/** The amount due for this Balance, factoring in applicable discounts. */
	due?: number | null;
};

export type ClioBankAccount = ClioBankAccountBase & {
	/** User */
	user?: ClioUserBase | null;
};

export type ClioBankAccountList = {
	/** BankAccount List Response */
	data?: Array<ClioBankAccount> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioBankAccountShow = {
	data?: ClioBankAccount | null;
};

export type ClioBankAccountBase = {
	/** The account number for *BankAccount* */
	account_number?: string | null;
	/** The current balance of the *BankAccount* */
	balance?: number | null;
	/** The number of bank transactions associated with the account. */
	bank_transactions_count?: number | null;
	/** Link to Single Payment Page which allows to transfer funds without logging in. */
	clio_payment_page_link?: string | null;
	/** A QR code that links to a Single Payment Page which allows to transfer funds without logging in. */
	clio_payment_page_qr_code?: string | null;
	/** Whether the bank account is connected to Clio Payments */
	clio_payments_enabled?: boolean | null;
	/** The account-level trust accounting compliance region. Every bank account in a firm reports the same value. */
	compliance_region?: string | null;
	/** Whether is a controlled account */
	controlled_account?: boolean | null;
	/** The time the *BankAccount* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The currency type of the *BankAccount* */
	currency?: string | null;
	/** The currency symbol of the *BankAccount* */
	currency_symbol?: string | null;
	/** The currency ID of the *BankAccount* */
	currency_id?: number | null;
	/** Whether it is the default account */
	default_account?: boolean | null;
	/** The name of the branch where the account was opened */
	domicile_branch?: string | null;
	/** ETag for the *BankAccount* */
	etag?: string | null;
	/** General ledger number */
	general_ledger_number?: string | null;
	/** The name of the person or business that owns the *BankAccount* */
	holder?: string | null;
	/** Unique identifier for the *BankAccount* */
	id?: number | null;
	/** The financial institution where the *BankAccount* is registered */
	institution?: string | null;
	/** The name of the *BankAccount* */
	name?: string | null;
	/** A unique identification code for the financial institution */
	swift?: string | null;
	/** Transit number for the bank account branch */
	transit_number?: string | null;
	/** The type of the *BankAccount* */
	type?: string | null;
	/** The time the *BankAccount* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioBankTransaction = ClioBankTransactionBase & {
	/** Contact */
	client?: ClioContactBase | null;
	/** Matter */
	matter?: ClioMatterBase | null;
	/** BankAccount */
	bank_account?: ClioBankAccountBase | null;
	/** Bill */
	bill?: ClioBillBase | null;
	/** Allocation */
	allocation?: ClioAllocationBase | null;
};

export type ClioBankTransactionList = {
	/** BankTransaction List Response */
	data?: Array<ClioBankTransaction> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioBankTransactionShow = {
	data?: ClioBankTransaction | null;
};

export type ClioBankTransactionBase = {
	/** Unique identifier for the *BankTransaction* */
	id?: number | null;
	/** The type of the *BankTransaction* */
	type?: string | null;
	/** ETag for the *BankTransaction* */
	etag?: string | null;
	/** The time the *BankTransaction* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *BankTransaction* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The associated bank account. */
	bank_account_id?: number | null;
	/** Where the transaction came from. */
	source?: string | null;
	/** The reference code for the transaction. */
	confirmation?: string | null;
	/** The date of the transaction. */
	date?: string | null;
	/** The amount of the transaction. */
	amount?: number | null;
	/** The currency of the transaction. */
	currency?: string | null;
	/** The id of the currency of the transaction. */
	currency_id?: number | null;
	/** The description of the transaction. */
	description?: string | null;
	/** The exchange rate of the transaction. */
	exchange_rate?: number | null;
	/** What kind of transaction. */
	transaction_type?: string | null;
	/** The amount of funds received in this transaction. */
	funds_in?: number | null;
	/** The amount of funds withdrawn in this transaction. */
	funds_out?: number | null;
	/** Whether the transaction was created through online payments. */
	clio_payments_transaction?: boolean | null;
	/** The current account balance. */
	current_account_balance?: number | null;
	/** Whether the transaction's reference code is read-only. */
	read_only_confirmation?: boolean | null;
	/** The name of the payer or payee associated with the transaction. */
	payer_payee?: string | null;
};

export type ClioBankTransfer = ClioBankTransferBase & {
	/** Contact */
	client?: ClioContactBase | null;
	/** BankAccount */
	destination_account?: ClioBankAccountBase | null;
	/** Matter */
	matter?: ClioMatterBase | null;
	/** BankAccount */
	source_account?: ClioBankAccountBase | null;
};

export type ClioBankTransferShow = {
	data?: ClioBankTransfer | null;
};

export type ClioBankTransferBase = {
	/** Unique identifier for the *BankTransfer* */
	id?: number | null;
	/** ETag for the *BankTransfer* */
	etag?: string | null;
	/** The amount of the transfer. */
	amount?: number | null;
	/** The date of the transfer. */
	date?: string | null;
	/** The description of the transfer. */
	description?: string | null;
	/** The primary authorizer of the transfer. */
	primary_authorizer?: string | null;
	/** The secondary authorizer of the transfer. */
	secondary_authorizer?: string | null;
	/** The time the *BankTransfer* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *BankTransfer* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioBill = ClioBillBase & {
	/** User */
	user?: ClioUserBase | null;
	/** Contact */
	client?: ClioContactBase | null;
	/** Discount */
	discount?: ClioDiscountBase | null;
	/** Interest */
	interest?: ClioInterestBase | null;
	/** Matter */
	matters?: Array<ClioMatterBase> | null;
	/** Group */
	group?: ClioGroupBase | null;
	/** BillTheme */
	bill_theme?: ClioBillThemeBase | null;
	/** BillTemplate */
	bill_template?: ClioBillTemplateBase | null;
	/** Bill */
	original_bill?: ClioBillBase | null;
	/** BankAccount */
	destination_account?: ClioBankAccountBase | null;
	/** Balance */
	balances?: Array<ClioBalanceBase> | null;
	/** MatterBalance */
	matter_totals?: Array<ClioMatterBalanceBase> | null;
	/** Currency */
	currency?: ClioCurrencyBase | null;
	/** BillingSetting */
	billing_setting?: ClioBillingSettingBase | null;
	/** Address */
	client_addresses?: Array<ClioAddressBase> | null;
	/** LegalAidUkBill */
	legal_aid_uk_bill?: ClioLegalAidUkBillBase | null;
	/** SplitInvoice */
	split_invoice?: ClioSplitInvoiceBase | null;
};

export type ClioBillTemplateBase = {
	/** Unique identifier for the *BillTemplate* */
	id?: number | null;
	/** ETag for the *BillTemplate* */
	etag?: string | null;
	/** The time the *BillTemplate* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *BillTemplate* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The account number the *BillTemplate* belongs to */
	account_id?: number | null;
	/** The name of the *BillTemplate* */
	name?: string | null;
	/** The type of the *BillTemplate* — BillTemplate for invoices, TrustTemplate for trust requests */
	type?: string | null;
	/** Whether the *BillTemplate* is the firm default for its template type */
	default?: boolean | null;
	/** The paper size the *BillTemplate* renders at. Returns null when the *BillTemplate* inherits the account's page size */
	paper_size?: string | null;
};

export type ClioBillTheme = ClioBillThemeBase & Record<string, ClioJsonValue>;

export type ClioBillThemeList = {
	/** BillTheme List Response */
	data?: Array<ClioBillTheme> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioBillThemeShow = {
	data?: ClioBillTheme | null;
};

export type ClioBillThemeBase = {
	/** Unique identifier for the *BillTheme* */
	id?: number | null;
	/** ETag for the *BillTheme* */
	etag?: string | null;
	/** The time the *BillTheme* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *BillTheme* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The account number the *BillTheme* belongs to */
	account_id?: number | null;
	/** Whether the *BillTheme* is the default for its account */
	default?: boolean | null;
	/** The name of the *BillTheme* */
	name?: string | null;
	/** The configuration of the *BillTheme* */
	config?: string | null;
};

export type ClioBillList = {
	/** Bill List Response */
	data?: Array<ClioBill> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioBillShow = {
	data?: ClioBill | null;
};

export type ClioBillBase = {
	/** Unique identifier for the *Bill* */
	id?: number | null;
	/** ETag for the *Bill* */
	etag?: string | null;
	/** The *Bill* identifier (not necessarily numeric)' */
	number?: string | null;
	/** The time the *Bill* was issued (as a ISO-8601 date) */
	issued_at?: string | null;
	/** The time the *Bill* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The date the *Bill* is due (as a ISO-8601 date) */
	due_at?: string | null;
	/** The tax rate to the *Bill* */
	tax_rate?: number | null;
	/** A secondary tax rate applied to the *Bill* */
	secondary_tax_rate?: number | null;
	/** The time the *Bill* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The subject of the *Bill* */
	subject?: string | null;
	/** The purchase order of the *Bill* */
	purchase_order?: string | null;
	/** The type of the *Bill* */
	type?: string | null;
	/** A memo for the *Bill* */
	memo?: string | null;
	/** The time the billing period starts (as a ISO-8601 date) */
	start_at?: string | null;
	/** The time the billing period ends (as a ISO-8601 date) */
	end_at?: string | null;
	/** The outstanding balance of the *Bill* */
	balance?: number | null;
	/** The billing state the *Bill* is in */
	state?: string | null;
	/** The kind of the *Bill* */
	kind?: string | null;
	/** The total with interest of the *Bill* */
	total?: number | null;
	/** The total amount paid for the *Bill* */
	paid?: number | null;
	/** The date of the last payment on the *Bill* */
	paid_at?: string | null;
	/** The amount of pending credit card payments on the *Bill* */
	pending?: number | null;
	/** The total amount of the *Bill* with interest and less discounts */
	due?: number | null;
	/** The selected discount is applied to services only. */
	discount_services_only?: boolean | null;
	/** This value indicates if your *Bill*'s line items and information can be updated. */
	can_update?: boolean | null;
	/** The total credits issued for the *Bill* */
	credits_issued?: number | null;
	/** Whether the *Bill* is a shared */
	shared?: boolean | null;
	/** The last time the *Bill* was sent (as a ISO-8601 date) */
	last_sent_at?: string | null;
	/** The total secondary tax of the bill's line items of a service kind */
	services_secondary_tax?: number | null;
	/** The sub total of all the bill's line items of a service kind */
	services_sub_total?: number | null;
	/** The total tax of the bill's line items of a service kind */
	services_tax?: number | null;
	/** The services portion of the bill's primary tax */
	services_taxable_sub_total?: number | null;
	/** The services portion of the bill's secondary tax */
	services_secondary_taxable_sub_total?: number | null;
	/** The total taxable bill amount */
	taxable_sub_total?: number | null;
	/** The subtotal of the bill's secondary tax */
	secondary_taxable_sub_total?: number | null;
	/** Sub total for the *Bill* */
	sub_total?: number | null;
	/** Sum of primary tax for the model */
	tax_sum?: number | null;
	/** Sum of secondary tax for the model */
	secondary_tax_sum?: number | null;
	/** The total amount of tax for the bill. */
	total_tax?: number | null;
	/** The available *Bill* state transitions. */
	available_state_transitions?: Array<string> | null;
	/** The unique identifier of the Invoice Template the *Bill* renders with, resolved from the *Bill*'s own template or the default inherited from its matter, client, or firm. Returns null when the *Bill* renders with a bill theme instead */
	effective_bill_template_id?: number | null;
};

export type ClioBillableClient = ClioBillableClientBase & {
	/** BillableMatter */
	billable_matters?: Array<ClioBillableMatterBase> | null;
};

export type ClioBillableClientList = {
	/** BillableClient List Response */
	data?: Array<ClioBillableClient> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioBillableClientBase = {
	/** Unique identifier for the *BillableClient* */
	id?: number | null;
	/** The unbilled hours of the client */
	unbilled_hours?: number | null;
	/** The unbilled amount of the client */
	unbilled_amount?: number | null;
	/** The trust amount available for the client */
	amount_in_trust?: number | null;
	/** The name of the Client */
	name?: string | null;
	/** The total number of billable matters the client has */
	billable_matters_count?: number | null;
};

export type ClioBillableMatter = ClioBillableMatterBase & {
	/** Contact */
	client?: ClioContactBase | null;
};

export type ClioBillableMatterList = {
	/** BillableMatter List Response */
	data?: Array<ClioBillableMatter> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioBillableMatterShow = {
	data?: ClioBillableMatter | null;
};

export type ClioBillableMatterBase = {
	/** The currency code */
	currency_code?: string | null;
	/** The currency ID */
	currency_id?: number | null;
	/** Unique identifier for the *BillableMatter* */
	id?: number | null;
	/** The unbilled number of hours for the matter */
	unbilled_hours?: number | null;
	/** The unbilled amount for the matter */
	unbilled_amount?: number | null;
	/** The trust amount available for the matter */
	amount_in_trust?: number | null;
	/** The reference to the matter */
	display_number?: string | null;
};

export type ClioBillingSetting = ClioBillingSettingBase & {
	/** TaxSetting */
	tax_settings?: Array<ClioTaxSettingBase> | null;
};

export type ClioBillingSettingShow = {
	data?: ClioBillingSetting | null;
};

export type ClioBillingSettingBase = {
	/** Unique identifier for the *BillingSetting* */
	id?: number | null;
	/** ETag for the *BillingSetting* */
	etag?: string | null;
	/** Rounded equivalent of duration submitted */
	rounded_duration?: number | null;
	/** Minute increment for time rounding */
	rounding?: number | null;
	/** Round time to two decimal places */
	use_decimal_rounding?: boolean | null;
	/** Current user setting of currency */
	currency?: string | null;
	/** The sign of the current currency */
	currency_sign?: string | null;
	/** Rate applied for primary tax on invoices using this BillingSetting */
	tax_rate?: number | null;
	/** Name shown for primary tax on invoices using this BillingSetting */
	tax_name?: string | null;
	/** Used to determine if primary tax should be applied to invoices by default */
	apply_tax_by_default?: boolean | null;
	/** Used to determine if secondary tax should be applied to invoices by default */
	apply_secondary_tax_by_default?: boolean | null;
	/** Used to determine if hourly time entries on fixed fee or contingency fee matters should be non-billable by default */
	time_on_flat_rate_contingency_matters_is_non_billable?: boolean | null;
	/** Used to determine if secondary tax applies to invoices using this BillingSetting */
	use_secondary_tax?: boolean | null;
	/** Rate applied for secondary tax on invoices using this BillingSetting */
	secondary_tax_rate?: number | null;
	/** Used to determine if secondary tax should be applied separately or additionally to primary tax */
	secondary_tax_rule?: string | null;
	/** Name shown for secondary tax on invoices using this BillingSetting */
	secondary_tax_name?: string | null;
	/** Flag to indicate if users should have the option to notify other users when generating a bill */
	notify_after_bill_created?: boolean | null;
	/** Controls usage of UTBMS codes, allowing creation of coded time entries and expenses */
	use_utbms_codes?: boolean | null;
	/** The time the *BillingSetting* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *BillingSetting* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** Whether multi-currency billing is enabled */
	multi_currency_billing?: boolean | null;
	/** The currencies that an account has available for billing, if multi-currency billing is enabled */
	billing_currencies?: Array<Record<string, ClioJsonValue>> | null;
	/** Array of objects representing invoice tax defaults, with each object containing 'tax_rate_configuration_id', 'order', and 'rule' */
	tax_settings?: Array<Record<string, ClioJsonValue>> | null;
};

export type ClioCalendar = ClioCalendarBase & {
	/** User */
	creator?: ClioUserBase | null;
};

export type ClioCalendarEntry = ClioCalendarEntryBase & {
	/** Activity */
	time_entries?: Array<ClioActivityBase> | null;
	/** ConferenceMeeting */
	conference_meeting?: ClioConferenceMeetingBase | null;
	/** Matter */
	matter?: ClioMatterBase | null;
	/** MatterDocket */
	matter_docket?: ClioMatterDocketBase | null;
	/** Calendar */
	calendar_owner?: ClioCalendarBase | null;
	/** CalendarEntry */
	parent_calendar_entry?: ClioCalendarEntryBase | null;
	/** CalendarEntryEventType */
	calendar_entry_event_type?: ClioCalendarEntryEventTypeBase | null;
	/** Attendee */
	attendees?: Array<ClioAttendeeBase> | null;
	/** Calendar */
	calendars?: Array<ClioCalendarBase> | null;
	/** Reminder */
	reminders?: Array<ClioReminderBase> | null;
	/** ExternalProperty */
	external_properties?: Array<ClioExternalPropertyBase> | null;
};

export type ClioCalendarEntryEventType = ClioCalendarEntryEventTypeBase &
	Record<string, ClioJsonValue>;

export type ClioCalendarEntryEventTypeBase = {
	/** Unique identifier for the *CalendarEntryEventType* */
	id?: number | null;
	/** ETag for the *CalendarEntryEventType* */
	etag?: string | null;
	/** The time the *CalendarEntryEventType* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *CalendarEntryEventType* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The color describing the *CalendarEntryEventType* */
	color?: string | null;
	/** The name for the *CalendarEntryEventType* */
	name?: string | null;
};

export type ClioCalendarEntryList = {
	/** CalendarEntry List Response */
	data?: Array<ClioCalendarEntry> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioCalendarEntryShow = {
	data?: ClioCalendarEntry | null;
};

export type ClioCalendarEntryBase = {
	/** Unique identifier for the *CalendarEntry* */
	id?: string | null;
	/** ETag for the *CalendarEntry* */
	etag?: string | null;
	/** A short summary of the *CalendarEntry* */
	summary?: string | null;
	/** A detailed description of the *CalendarEntry* */
	description?: string | null;
	/** The geographic location of the *CalendarEntry* */
	location?: string | null;
	/** The time the *CalendarEntry* starts (as an ISO-8601 timestamp) */
	start_at?: string | null;
	/** The date the *CalendarEntry* starts (in the current user's timezone) */
	start_date?: string | null;
	/** The time the *CalendarEntry* starts (in the current user's timezone, including timezone abbreviation) */
	start_time?: string | null;
	/** The time the *CalendarEntry* ends (as an ISO-8601 timestamp) */
	end_at?: string | null;
	/** The date the *CalendarEntry* ends (in the current user's timezone) */
	end_date?: string | null;
	/** The time the *CalendarEntry* ends (in the current user's timezone, including timezone abbreviation) */
	end_time?: string | null;
	/** Whether the event is all day */
	all_day?: boolean | null;
	/** Recurrence rule for expanding */
	recurrence_rule?: string | null;
	/** Identifier for the parent *CalendarEntry* */
	parent_calendar_entry_id?: number | null;
	/** Whether this event is associated with a Court Rule */
	court_rule?: boolean | null;
	/** The time the *CalendarEntry* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *CalendarEntry* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The view permission for the current user, will return 'viewer' when permission is 'limited_viewer' and the user is an attendee. */
	permission?: string | null;
	/** The id of the calendar owner. */
	calendar_owner_id?: number | null;
	/** Original start at time zone of the event. */
	start_at_time_zone?: string | null;
	/** The number of `TimeEntry` activities associated with the *CalendarEntry* */
	time_entries_count?: number | null;
};

export type ClioCalendarVisibility = ClioCalendarVisibilityBase &
	Record<string, ClioJsonValue>;

export type ClioCalendarVisibilityList = {
	/** CalendarVisibility List Response */
	data?: Array<ClioCalendarVisibility> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioCalendarVisibilityShow = {
	data?: ClioCalendarVisibility | null;
};

export type ClioCalendarVisibilityBase = {
	/** Unique identifier for the *CalendarVisibility* */
	id?: number | null;
	/** ETag for the *CalendarVisibility* */
	etag?: string | null;
	/** Calendar color */
	color?: string | null;
	/** Accent color to complement the main calendar color. */
	light_color?: string | null;
	/** Whether the *CalendarVisibility* will be shown by default in the Clio Web UI. */
	visible?: boolean | null;
	/** Calendar name */
	name?: string | null;
	/** The localized, human-readable calendar name for display. */
	display_name?: string | null;
	/** The time the *CalendarVisibility* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *CalendarVisibility* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioCalendarList = {
	/** Calendar List Response */
	data?: Array<ClioCalendar> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioCalendarShow = {
	data?: ClioCalendar | null;
};

export type ClioCalendarBase = {
	/** Unique identifier for the *Calendar* */
	id?: number | null;
	/** ETag for the *Calendar* */
	etag?: string | null;
	/** Color */
	color?: string | null;
	/** Accent color to complement the main calendar color. */
	light_color?: string | null;
	/** Whether the calendar is default court rules calendar for current user */
	court_rules_default_calendar?: boolean | null;
	/** The name of the *Calendar* */
	name?: string | null;
	/** The user's permission to the *Calendar* */
	permission?: string | null;
	/** The type of the *Calendar* */
	type?: string | null;
	/** Whether the *Calendar* will be shown by default in the Clio Web UI (assuming no source is provided). */
	visible?: boolean | null;
	/** The time the *Calendar* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Calendar* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The source that visible applies to, by default the Clio Web UI (Expects 'mobile' or 'web'). */
	source?: string | null;
};

export type ClioCascadingTaskTemplateBase = {
	/** Unique identifier for the *TaskTemplate* */
	id?: number | null;
	/** The name of the *TaskTemplate* */
	name?: string | null;
};

export type ClioClient = ClioClientBase & {
	/** Avatar */
	avatar?: ClioAvatarBase | null;
	/** Contact */
	company?: ClioContactBase | null;
	/** Address */
	addresses?: Array<ClioAddressBase> | null;
	/** EmailAddress */
	email_addresses?: Array<ClioEmailAddressBase> | null;
	/** PhoneNumber */
	phone_numbers?: Array<ClioPhoneNumberBase> | null;
	/** WebSite */
	web_sites?: Array<ClioWebSiteBase> | null;
};

export type ClioClientPortalBase = {
	/** Unique identifier for the *ClientPortal* */
	id?: number | null;
	/** ETag for the *ClientPortal* */
	etag?: string | null;
	/** The time the *ClientPortal* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *ClientPortal* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The number of unread count messages for the current user. */
	unread_count?: number | null;
	/** The number of unread messages for the current user once their notification settings have been applied. */
	unread_notifiable_count?: number | null;
	/** Whether the channel is unread for the current user, either because it has unread messages or because the user marked it as unread. */
	unread?: boolean | null;
	/** Like unread, but only counting messages allowed by the user's notification settings. A manual unread mark counts only when marking as unread is enabled. */
	unread_notifiable?: boolean | null;
};

export type ClioClientShow = {
	data?: ClioClient | null;
};

export type ClioClientBase = {
	/** Unique identifier for the *Client* */
	id?: number | null;
	/** The full name of the *Client* */
	name?: string | null;
	/** First name of the Person */
	first_name?: string | null;
	/** Middle name of the Person */
	middle_name?: string | null;
	/** Last name of the Person */
	last_name?: string | null;
	/** The type of the *Client* */
	type?: string | null;
	/** The time the *Client* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Client* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The prefix of the *Client* (Mr, Mrs, etc) */
	prefix?: string | null;
	/** The designated title of the *Client* */
	title?: string | null;
	/** The initials of the *Client* */
	initials?: string | null;
	/** Whether or not the Client is also the client of the matter */
	is_matter_client?: boolean | null;
	/** The primary email address of client */
	primary_email_address?: string | null;
	/** The primary phone number of client */
	primary_phone_number?: string | null;
	/** The client connect ID of the contacts associated user */
	client_connect_user_id?: number | null;
	/** Date of Birth */
	date_of_birth?: string | null;
};

export type ClioClioCreatorBase = {
	/** Whether the *ClioCreator* is the owner of the account */
	account_owner?: boolean | null;
	/** Whether the *ClioCreator* is a Clio Connect user */
	clio_connect?: boolean | null;
	/** Whether the *ClioCreator* is a default attendee for court rules events */
	court_rules_default_attendee?: boolean | null;
	/** Default calendar id for *ClioCreator*. */
	default_calendar_id?: number | null;
	/** The email of the *ClioCreator* */
	email?: string | null;
	/** Whether the *ClioCreator* is allowed to log in */
	enabled?: boolean | null;
	/** ETag for the *ClioCreator* */
	etag?: string | null;
	/** Unique identifier for the *ClioCreator* */
	id?: number | null;
	/** The type of the *ClioCreator* */
	type?: string | null;
	/** The initials of the *ClioCreator* */
	initials?: string | null;
	/** The first name of the *ClioCreator* */
	first_name?: string | null;
	/** The last name of the *ClioCreator* */
	last_name?: string | null;
	/** The full name of the *ClioCreator* */
	name?: string | null;
	/** The primary phone number for the *ClioCreator*. */
	phone_number?: string | null;
	/** Default user activity rate for *ClioCreator*. */
	rate?: number | null;
	/** The subscription type of the *ClioCreator* */
	subscription_type?: string | null;
	/** The selected time zone of the *ClioCreator* */
	time_zone?: string | null;
	/** An array of roles assigned to this *ClioCreator* */
	roles?: Array<string> | null;
	/** The time the *ClioCreator* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *ClioCreator* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioClioPaymentsLink = ClioClioPaymentsLinkBase & {
	/** BankAccount */
	bank_account?: ClioBankAccountBase | null;
	/** Bill */
	bill?: ClioBillBase | null;
	/** ClioPaymentsPayment */
	clio_payments_payment?: ClioClioPaymentsPaymentBase | null;
	/** Contact */
	contact?: ClioContactBase | null;
	/** BankAccount */
	destination_account?: ClioBankAccountBase | null;
	/** Contact */
	destination_contact?: ClioContactBase | null;
};

export type ClioClioPaymentsLinkList = {
	/** ClioPaymentsLink List Response */
	data?: Array<ClioClioPaymentsLink> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioClioPaymentsLinkShow = {
	data?: ClioClioPaymentsLink | null;
};

export type ClioClioPaymentsLinkBase = {
	/** Whether or not the payment link is active. */
	active?: boolean | null;
	/** The defined amount of the payment link, if set. */
	amount?: number | null;
	/** The time the *ClioPaymentsLink* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The currency the payment link will collect. */
	currency?: string | null;
	/** The defined description of the payment link, if set. */
	description?: string | null;
	/** The email address to pre-fill the field on the payment link, if set. */
	email_address?: string | null;
	/** ETag for the *ClioPaymentsLink* */
	etag?: string | null;
	/** The ISO 8601 date and time the payment link will expire. */
	expires_at?: string | null;
	/** Unique identifier for the *ClioPaymentsLink* */
	id?: number | null;
	/** Whether the payment link is allocated as revenue. */
	is_allocated_as_revenue?: boolean | null;
	/** The URL to redirect the client to after the payment has been made. */
	redirect_url?: string | null;
	/** The URL of the payment link. */
	url?: string | null;
};

export type ClioClioPaymentsPayment = ClioClioPaymentsPaymentBase & {
	/** BankTransaction */
	bank_transaction?: ClioBankTransactionBase | null;
	/** ClioPaymentsLink */
	clio_payments_link?: ClioClioPaymentsLinkBase | null;
	/** Contact */
	contact?: ClioContactBase | null;
	/** BankAccount */
	destination_account?: ClioBankAccountBase | null;
	/** User */
	user?: ClioUserBase | null;
	/** Allocation */
	allocations?: Array<ClioAllocationBase> | null;
	/** Bill */
	bills?: Array<ClioBillBase> | null;
	/** Matter */
	matters?: Array<ClioMatterBase> | null;
};

export type ClioClioPaymentsPaymentList = {
	/** ClioPaymentsPayment List Response */
	data?: Array<ClioClioPaymentsPayment> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioClioPaymentsPaymentShow = {
	data?: ClioClioPaymentsPayment | null;
};

export type ClioClioPaymentsPaymentBase = {
	/** The amount of the payment. */
	amount?: number | null;
	/** The confirmation number of the payment. */
	confirmation_number?: string | null;
	/** The time the *ClioPaymentsPayment* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The currency the payment was processed in. */
	currency?: string | null;
	/** Whether the payment was deposited as revenue. */
	deposit_as_revenue?: boolean | null;
	/** The description of the payment. */
	description?: string | null;
	/** The email address of the client. */
	email_address?: string | null;
	/** Unique identifier for the *ClioPaymentsPayment* */
	id?: number | null;
	/** The state of the payment (authorized, completed, failed, etc). */
	state?: string | null;
	/** The time the *ClioPaymentsPayment* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioComment = ClioCommentBase & {
	/** User */
	creator?: ClioUserBase | null;
	/** DocumentVersion */
	document_version?: ClioDocumentVersionBase | null;
};

export type ClioCommentList = {
	/** Comment List Response */
	data?: Array<ClioComment> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioCommentShow = {
	data?: ClioComment | null;
};

export type ClioCommentBase = {
	/** Unique identifier for the *Comment* */
	id?: number | null;
	/** ETag for the *Comment* */
	etag?: string | null;
	/** The content of the Comment */
	message?: string | null;
	/** The time the *Comment* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Comment* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The time the *Comment* was deleted (as a ISO-8601 timestamp) */
	deleted_at?: string | null;
};

export type ClioCommunication = ClioCommunicationBase & {
	/** User */
	user?: ClioUserBase | null;
	/** Matter */
	matter?: ClioMatterBase | null;
	/** CommunicationEmlFile */
	communication_eml_file?: ClioCommunicationEmlFileBase | null;
	/** Participant */
	senders?: Array<ClioParticipant> | null;
	/** Participant */
	receivers?: Array<ClioParticipant> | null;
	/** ExternalProperty */
	external_properties?: Array<ClioExternalPropertyBase> | null;
	/** Activity */
	time_entries?: Array<ClioActivityBase> | null;
	/** Document */
	documents?: Array<ClioDocumentBase> | null;
	/** NotificationEventSubscriber */
	notification_event_subscribers?: Array<ClioNotificationEventSubscriberBase> | null;
};

export type ClioCommunicationEmlFileBase = {
	/** Unique identifier for the *CommunicationEmlFile* */
	id?: number | null;
};

export type ClioCommunicationList = {
	/** Communication List Response */
	data?: Array<ClioCommunication> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioCommunicationShow = {
	data?: ClioCommunication | null;
};

export type ClioCommunicationBase = {
	/** Unique identifier for the *Communication* */
	id?: number | null;
	/** ETag for the *Communication* */
	etag?: string | null;
	/** The subject line of the *Communication* */
	subject?: string | null;
	/** The main content of the *Communication* */
	body?: string | null;
	/** The type of the *Communication* */
	type?: string | null;
	/** The date of the *Communication* (as a ISO-8601 datestamp) */
	date?: string | null;
	/** The number of time_entries associated with the *Communication* */
	time_entries_count?: number | null;
	/** The time the *Communication* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Communication* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The date-time of the *Communication* (in ISO-8601 format) */
	received_at?: string | null;
};

export type ClioConferenceMeetingBase = {
	/** Third-party provider unique meeting ID */
	conference_id?: number | null;
	/** Third-party provider meeting password */
	conference_password?: string | null;
	/** The time the *ConferenceMeeting* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** ETag for the *ConferenceMeeting* */
	etag?: string | null;
	/** Unique identifier for the *ConferenceMeeting* */
	id?: number | null;
	/** URL for participants to join the video conference */
	join_url?: string | null;
	/** The type of video conference */
	type?: string | null;
	/** The external ID of the video conference meeting */
	source_id?: number | null;
	/** The time the *ConferenceMeeting* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioContact = ClioContactBase & {
	/** ActivityRate */
	activity_rates?: Array<ClioActivityRateBase> | null;
	/** Address */
	addresses?: Array<ClioAddressBase> | null;
	/** CustomFieldValue */
	custom_field_values?: Array<ClioCustomFieldValue> | null;
	/** CustomFieldSetAssociation */
	custom_field_set_associations?: Array<ClioCustomFieldSetAssociationBase> | null;
	/** EmailAddress */
	email_addresses?: Array<ClioEmailAddressBase> | null;
	/** InstantMessenger */
	instant_messengers?: Array<ClioInstantMessengerBase> | null;
	/** PhoneNumber */
	phone_numbers?: Array<ClioPhoneNumberBase> | null;
	/** WebSite */
	web_sites?: Array<ClioWebSiteBase> | null;
	/** NotificationMethod */
	notification_methods?: Array<ClioNotificationMethodBase> | null;
	/** AccountBalance */
	account_balances?: Array<ClioAccountBalanceBase> | null;
	/** Contact */
	related_contacts?: Array<ClioContactBase> | null;
	/** KycFieldValue */
	kyc_field_values?: Array<ClioKycFieldValueBase> | null;
	/** Address */
	primary_work_address?: ClioAddressBase | null;
	/** Address */
	primary_address?: ClioAddressBase | null;
	/** Address */
	secondary_address?: ClioAddressBase | null;
	/** Contact */
	company?: ClioContactBase | null;
	/** Avatar */
	avatar?: ClioAvatarBase | null;
	/** PaymentProfile */
	payment_profile?: ClioPaymentProfileBase | null;
	/** Folder */
	folder?: ClioFolderBase | null;
	/** ActivityRate */
	co_counsel_rate?: ClioActivityRateBase | null;
	/** WebSite */
	primary_web_site?: ClioWebSiteBase | null;
	/** LegalAidUkContact */
	legal_aid_uk_contact?: ClioLegalAidUkContactBase | null;
	/** ItalyContact */
	italy_contact?: ClioItalyContactBase | null;
	/** Currency */
	currency?: ClioCurrencyBase | null;
	/** RateTableAssignment */
	rate_table_assignment?: ClioRateTableAssignmentBase | null;
};

export type ClioContactList = {
	/** Contact List Response */
	data?: Array<ClioContact> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioContactShow = {
	data?: ClioContact | null;
};

export type ClioContactBase = {
	/** Unique identifier for the *Contact* */
	id?: number | null;
	/** ETag for the *Contact* */
	etag?: string | null;
	/** The full name of the *Contact* */
	name?: string | null;
	/** First name of the Person */
	first_name?: string | null;
	/** Middle name of the Person */
	middle_name?: string | null;
	/** Last name of the Person */
	last_name?: string | null;
	/** Date of birth */
	date_of_birth?: string | null;
	/** The type of the *Contact* */
	type?: string | null;
	/** The time the *Contact* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Contact* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The prefix of the *Contact* (Mr, Mrs, etc) */
	prefix?: string | null;
	/** The designated title of the *Contact* */
	title?: string | null;
	/** The initials of the *Contact* */
	initials?: string | null;
	/** Clio Connect email if the *Contact* is a ClioConnect User */
	clio_connect_email?: string | null;
	/** A boolean indicating if the ability to modify this *Contact*'s Clio Connect email is locked. */
	locked_clio_connect_email?: boolean | null;
	/** The ID for the Clio Connect user associated with this *Contact* */
	client_connect_user_id?: number | null;
	/** The primary email address associated with this *Contact*. */
	primary_email_address?: string | null;
	/** The secondary email address associated with this *Contact*. */
	secondary_email_address?: string | null;
	/** The primary phone number associated with this *Contact*. */
	primary_phone_number?: string | null;
	/** The secondary phone number of the *Contact*. */
	secondary_phone_number?: string | null;
	/** LEDES client id of the Contact */
	ledes_client_id?: string | null;
	/** True if at least one resource has been shared with the contact using Clio for Clients. */
	has_clio_for_clients_permission?: boolean | null;
	/** Whether or not the Contact is a client */
	is_client?: boolean | null;
	/** Whether or not this contact has client_login and client_user (can be created due to addition to client portal or client_share_permissions) */
	is_clio_for_client_user?: boolean | null;
	/** Whether or not the Contact has matters shared as co-counsel */
	is_co_counsel?: boolean | null;
	/** Whether the Contact is a bill recipient on at least one matter. */
	is_bill_recipient?: boolean | null;
	/** The sales tax number of the *Contact* */
	sales_tax_number?: string | null;
	/** Currency of the *Contact*. From version 4.0.14, must be one of the account's billing currencies. */
	currency?: Record<string, ClioJsonValue> | null;
	/** When true, new matters created for this client default to requiring UTBMS/LEDES codes on billable time and expense entries. Requires the firm to have mandatory LEDES billing enabled; otherwise the value is ignored. */
	require_utbms_codes?: boolean | null;
};

export type ClioContingencyFeeBase = {
	/** Unique identifier for the *ContingencyFee* */
	id?: number | null;
	/** ETag for the *ContingencyFee* */
	etag?: string | null;
	/** The time the *ContingencyFee* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *ContingencyFee* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** Whether the *ContingencyFee* is posted or on a bill */
	show_contingency_award?: boolean | null;
};

export type ClioConversation = ClioConversationBase & {
	/** ConversationMessage */
	last_message?: ClioConversationMessageBase | null;
	/** ConversationMessage */
	first_message?: ClioConversationMessageBase | null;
	/** Matter */
	matter?: ClioMatterBase | null;
	/** ConversationMessage */
	messages?: Array<ClioConversationMessageBase> | null;
	/** Document */
	documents?: Array<ClioDocumentBase> | null;
	/** ConversationMembership */
	memberships?: Array<ClioConversationMembership> | null;
};

export type ClioConversationMembership = ClioConversationMembershipBase & {
	/** UnredactedParticipant */
	member?: ClioUnredactedParticipantBase | null;
};

export type ClioConversationMembershipBase = {
	/** Unique identifier for the *ConversationMembership* */
	id?: number | null;
	/** ETag for the *ConversationMembership* */
	etag?: string | null;
	/** Whether or not the ConversationMembership has been read by the member */
	read?: boolean | null;
	/** Whether or not the ConversationMembership has been archived by the member */
	archived?: boolean | null;
	/** The time the *ConversationMembership* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *ConversationMembership* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioConversationMessage = ClioConversationMessageBase & {
	/** UnredactedParticipant */
	sender?: ClioUnredactedParticipantBase | null;
	/** Document */
	document?: ClioDocumentBase | null;
	/** Conversation */
	conversation?: ClioConversationBase | null;
	/** UnredactedParticipant */
	receivers?: Array<ClioUnredactedParticipantBase> | null;
};

export type ClioConversationMessageList = {
	/** ConversationMessage List Response */
	data?: Array<ClioConversationMessage> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioConversationMessageShow = {
	data?: ClioConversationMessage | null;
};

export type ClioConversationMessageBase = {
	/** Unique identifier for the *ConversationMessage* */
	id?: number | null;
	/** ETag for the *ConversationMessage* */
	etag?: string | null;
	/** The creation date of the message in the current user's time zone */
	date?: string | null;
	/** The main content of the *ConversationMessage* */
	body?: string | null;
	/** The time the *ConversationMessage* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *ConversationMessage* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioConversationList = {
	/** Conversation List Response */
	data?: Array<ClioConversation> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioConversationShow = {
	data?: ClioConversation | null;
};

export type ClioConversationBase = {
	/** Unique identifier for the *Conversation* */
	id?: number | null;
	/** ETag for the *Conversation* */
	etag?: string | null;
	/** Whether the conversation has been archived */
	archived?: boolean | null;
	/** Whether the conversation is read only */
	read_only?: boolean | null;
	/** Whether the current user is a member of this conversation */
	current_user_is_member?: boolean | null;
	/** The subject of the *Conversation* */
	subject?: string | null;
	/** The number of messages in this conversation */
	message_count?: number | null;
	/** The number of time entries applied to this conversation */
	time_entries_count?: number | null;
	/** Whether any messages in this conversation have been viewed */
	read?: boolean | null;
	/** The time the *Conversation* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Conversation* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioCreditMemo = ClioCreditMemoBase & {
	/** User */
	user?: ClioUserBase | null;
	/** Contact */
	contact?: ClioContactBase | null;
	/** Allocation */
	allocations?: Array<ClioAllocationBase> | null;
};

export type ClioCreditMemoList = {
	/** CreditMemo List Response */
	data?: Array<ClioCreditMemo> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioCreditMemoShow = {
	data?: ClioCreditMemo | null;
};

export type ClioCreditMemoBase = {
	/** Unique identifier for the *CreditMemo* */
	id?: number | null;
	/** ETag for the *CreditMemo* */
	etag?: string | null;
	/** Date the *CreditMemo* was recorded (as a ISO-8601 date) */
	date?: string | null;
	/** Total amount credited */
	amount?: number | null;
	/** A detailed description for the *CreditMemo* */
	description?: string | null;
	/** Whether the *CreditMemo* is applied as discount */
	discount?: boolean | null;
	/** Time the *CreditMemo* was voided (as a ISO-8601 timestamp) */
	voided_at?: string | null;
	/** The time the *CreditMemo* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *CreditMemo* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioCurrency = ClioCurrencyBase & Record<string, ClioJsonValue>;

export type ClioCurrencyList = {
	/** Currency List Response */
	data?: Array<ClioCurrency> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioCurrencyBase = {
	/** Unique identifier for the *Currency* */
	id?: number | null;
	/** ETag for the *Currency* */
	etag?: string | null;
	/** ISO 4217 code for the *Currency* */
	code?: string | null;
	/** Symbol used to denote monetary values using this *Currency* */
	sign?: string | null;
	/** The time the *Currency* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Currency* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioCustomAction = ClioCustomActionBase &
	Record<string, ClioJsonValue>;

export type ClioCustomActionList = {
	/** CustomAction List Response */
	data?: Array<ClioCustomAction> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioCustomActionShow = {
	data?: ClioCustomAction | null;
};

export type ClioCustomActionBase = {
	/** Unique identifier for the *CustomAction* */
	id?: number | null;
	/** ETag for the *CustomAction* */
	etag?: string | null;
	/** The time the *CustomAction* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *CustomAction* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** Text label to be displayed on the custom link. */
	label?: string | null;
	/** Target URL which will be opened in a new tab when the user clicks the custom link. */
	target_url?: string | null;
	/** UI reference location within Clio where the link will be displayed. */
	ui_reference?: string | null;
};

export type ClioCustomField = ClioCustomFieldBase & {
	/** PicklistOption */
	picklist_options?: Array<ClioPicklistOptionBase> | null;
};

export type ClioCustomFieldMatterSelectionBase = {
	/** Unique identifier for the *CustomFieldMatterSelection* */
	id?: number | null;
	/** The reference and label of the *CustomFieldMatterSelection*. Depending on the account's manual_matter_numbering setting, this is either read only (generated) or customizable. */
	display_number?: string | null;
};

export type ClioCustomFieldSet = ClioCustomFieldSetBase & {
	/** CustomField */
	custom_fields?: Array<ClioCustomFieldBase> | null;
};

export type ClioCustomFieldSetAssociationBase = {
	/** Unique identifier for the *CustomFieldSetAssociation* */
	id?: number | null;
	/** ETag for the *CustomFieldSetAssociation* */
	etag?: string | null;
	/** The display position of the *CustomFieldSetAssociation* */
	display_order?: number | null;
	/** The time the *CustomFieldSetAssociation* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *CustomFieldSetAssociation* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioCustomFieldSetList = {
	/** CustomFieldSet List Response */
	data?: Array<ClioCustomFieldSet> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioCustomFieldSetShow = {
	data?: ClioCustomFieldSet | null;
};

export type ClioCustomFieldSetBase = {
	/** Unique identifier for the *CustomFieldSet* */
	id?: number | null;
	/** ETag for the *CustomFieldSet* */
	etag?: string | null;
	/** The name of the custom field set. */
	name?: string | null;
	/** Type of object the *CustomFieldSet* is for. */
	parent_type?: string | null;
	/** Whether or not the *CustomFieldSet* should be displayed by default. */
	displayed?: boolean | null;
	/** The time the *CustomFieldSet* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *CustomFieldSet* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioCustomFieldValue = ClioCustomFieldValueBase & {
	/** CustomField */
	custom_field?: ClioCustomField | null;
	/** PicklistOption */
	picklist_option?: ClioPicklistOption | null;
	/** CustomFieldMatterSelection */
	matter?: ClioCustomFieldMatterSelectionBase | null;
	/** Contact */
	contact?: ClioContactBase | null;
};

export type ClioCustomFieldValueBase = {
	/** Unique identifier for the *CustomFieldValue* */
	id?: string | null;
	/** ETag for the *CustomFieldValue* */
	etag?: string | null;
	/** The name of the custom field */
	field_name?: string | null;
	/** The time the *CustomFieldValue* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *CustomFieldValue* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The type of the *CustomFieldValue* */
	field_type?: string | null;
	/** Whether the *CustomFieldValue* requires a value */
	field_required?: boolean | null;
	/** Whether the *CustomFieldValue* is displayed by default */
	field_displayed?: boolean | null;
	/** The display position of the *CustomFieldValue* */
	field_display_order?: number | null;
	/** The value of the *CustomFieldValue* */
	value?: string | null;
	/** Whether the value is associated with a deleted custom field */
	soft_deleted?: boolean | null;
};

export type ClioCustomFieldList = {
	/** CustomField List Response */
	data?: Array<ClioCustomField> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioCustomFieldShow = {
	data?: ClioCustomField | null;
};

export type ClioCustomFieldBase = {
	/** Unique identifier for the *CustomField* */
	id?: number | null;
	/** ETag for the *CustomField* */
	etag?: string | null;
	/** The time the *CustomField* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *CustomField* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The name of the *CustomField* */
	name?: string | null;
	/** Type of object the *CustomField* is for */
	parent_type?: string | null;
	/** Field type of the *CustomField* */
	field_type?: string | null;
	/** Whether the *CustomField* is displayed by default */
	displayed?: boolean | null;
	/** Whether the *CustomField* is deleted for future use */
	deleted?: boolean | null;
	/** Whether the *CustomField* requires a value */
	required?: boolean | null;
	/** The display position of the *CustomField* */
	display_order?: number | null;
	/** Whether users may edit the value of the *CustomField* or only read it. One of read_and_write_access or read_access_only; absent for contact custom fields, and for accounts that have not enabled granular custom field permissions. */
	permission_level?: string | null;
};

export type ClioDamage = ClioDamageBase & {
	/** Matter */
	matter?: ClioMatterBase | null;
};

export type ClioDamageList = {
	/** Damage List Response */
	data?: Array<ClioDamage> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioDamageShow = {
	data?: ClioDamage | null;
};

export type ClioDamageBase = {
	/** Unique identifier for the *Damage* */
	id?: number | null;
	/** Amount for Damage */
	amount?: number | null;
	/** Damage type of the record */
	damage_type?: string | null;
	/** Description for Damage */
	description?: string | null;
	/** ETag for the *Damage* */
	etag?: string | null;
	/** The time the *Damage* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Damage* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioDiscountBase = {
	/** The rate of the *Discount* */
	rate?: number | null;
	/** The type of *Discount* being applied in your *Discount* rate. */
	type?: string | null;
	/** A note for your *Discount* */
	note?: string | null;
	/** The % discount that will be applied if your *Discount* is paid within the early payment period. */
	early_payment_rate?: number | null;
	/** The number of days for your *Discount* period. If your bill is paid within this time, apply your *Discount* rate to the bill. */
	early_payment_period?: number | null;
};

export type ClioDocument = ClioDocumentBase & {
	/** LinkedFolder */
	parent?: ClioLinkedFolderBase | null;
	/** Matter */
	matter?: ClioMatterBase | null;
	/** Contact */
	contact?: ClioContactBase | null;
	/** DocumentCategory */
	document_category?: ClioDocumentCategoryBase | null;
	/** ClioCreator */
	creator?: ClioClioCreatorBase | null;
	/** DocumentVersion */
	latest_document_version?: ClioDocumentVersion | null;
	/** Group */
	group?: ClioGroupBase | null;
	/** ExternalProperty */
	external_properties?: Array<ClioExternalPropertyBase> | null;
};

export type ClioDocumentArchive = ClioDocumentArchiveBase &
	Record<string, ClioJsonValue>;

export type ClioDocumentArchiveShow = {
	data?: ClioDocumentArchive | null;
};

export type ClioDocumentArchiveBase = {
	/** Unique identifier for the *DocumentArchive* */
	id?: number | null;
	/** ETag for the *DocumentArchive* */
	etag?: string | null;
	/** The time the *DocumentArchive* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *DocumentArchive* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The size of the DocumentArchive in bytes. */
	size?: number | null;
	/** The percent completion of the DocumentArchive. */
	progress?: number | null;
	/** The current state of the DocumentArchive. */
	state?: string | null;
	/** A message to indicate why the DocumentArchive didn't complete. */
	message?: string | null;
};

export type ClioDocumentAutomation = ClioDocumentAutomationBase & {
	/** Matter */
	matter?: ClioMatterBase | null;
	/** DocumentTemplate */
	document_template?: ClioDocumentTemplateBase | null;
	/** Document */
	documents?: Array<ClioDocumentBase> | null;
};

export type ClioDocumentAutomationList = {
	/** DocumentAutomation List Response */
	data?: Array<ClioDocumentAutomation> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioDocumentAutomationShow = {
	data?: ClioDocumentAutomation | null;
};

export type ClioDocumentAutomationBase = {
	/** Unique identifier for the *DocumentAutomation* */
	id?: number | null;
	/** ETag for the *DocumentAutomation* */
	etag?: string | null;
	/** A text description of what the automation is currently doing */
	state?: string | null;
	/** An array of what formats were requested */
	export_formats?: string | null;
	/** The name of the file being generated. */
	filename?: string | null;
	/** The time the *DocumentAutomation* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *DocumentAutomation* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioDocumentCategory = ClioDocumentCategoryBase &
	Record<string, ClioJsonValue>;

export type ClioDocumentCategoryList = {
	/** DocumentCategory List Response */
	data?: Array<ClioDocumentCategory> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioDocumentCategoryShow = {
	data?: ClioDocumentCategory | null;
};

export type ClioDocumentCategoryBase = {
	/** Unique identifier for the *DocumentCategory* */
	id?: number | null;
	/** ETag for the *DocumentCategory* */
	etag?: string | null;
	/** The name of the *DocumentCategory* */
	name?: string | null;
	/** The time the *DocumentCategory* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *DocumentCategory* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioDocumentTemplate = ClioDocumentTemplateBase & {
	/** DocumentCategory */
	document_category?: ClioDocumentCategoryBase | null;
	/** User */
	last_modified_by?: ClioUserBase | null;
};

export type ClioDocumentTemplateList = {
	/** DocumentTemplate List Response */
	data?: Array<ClioDocumentTemplate> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioDocumentTemplateShow = {
	data?: ClioDocumentTemplate | null;
};

export type ClioDocumentTemplateBase = {
	/** Unique identifier for the *DocumentTemplate* */
	id?: number | null;
	/** ETag for the *DocumentTemplate* */
	etag?: string | null;
	/** The size in bytes of the template */
	size?: number | null;
	/** A standard MIME type describing the format of the object data. */
	content_type?: string | null;
	/** The name of the original file that was uploaded */
	filename?: string | null;
	/** The time the *DocumentTemplate* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *DocumentTemplate* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioDocumentVersion = ClioDocumentVersionBase & {
	/** ClioCreator */
	creator?: ClioClioCreatorBase | null;
	/** MultipartHeader */
	put_headers?: Array<ClioMultipartHeaderBase> | null;
	/** Multipart */
	multiparts?: Array<ClioMultipart> | null;
};

export type ClioDocumentVersionList = {
	/** DocumentVersion List Response */
	data?: Array<ClioDocumentVersion> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioDocumentVersionBase = {
	/** Unique identifier for the *DocumentVersion* */
	id?: number | null;
	/** The ID of the parent document. */
	document_id?: number | null;
	/** ETag for the *DocumentVersion* */
	etag?: string | null;
	/** UUID associated with the DocumentVersion. UUID is required to mark a document fully uploaded. */
	uuid?: string | null;
	/** The time the *DocumentVersion* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *DocumentVersion* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The uploaded file name of the DocumentVersion. */
	filename?: string | null;
	/** The size of the DocumentVersion in bytes. */
	size?: number | null;
	/** The ordered number of when this DocumentVersion was uploaded. */
	version_number?: number | null;
	/** A standard MIME type describing the format of the object data. */
	content_type?: string | null;
	/** The time the DocumentVersion was received (as an ISO-8601 timestamp) */
	received_at?: string | null;
	/** A signed URL for uploading the file in a single operation. It expires in 10 minutes. If the document is fully uploaded, the field is empty. */
	put_url?: string | null;
	/** True if the DocumentVersion is uploaded. False if the DocumentVersion is being uploaded. */
	fully_uploaded?: boolean | null;
};

export type ClioDocumentList = {
	/** Document List Response */
	data?: Array<ClioDocument> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioDocumentShow = {
	data?: ClioDocument | null;
};

export type ClioDocumentBase = {
	/** Unique identifier for the *Document* */
	id?: number | null;
	/** ETag for the *Document* */
	etag?: string | null;
	/** The time the *Document* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Document* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The time the *Document* was deleted (as a ISO-8601 timestamp) */
	deleted_at?: string | null;
	/** The type of the *Document* */
	type?: string | null;
	/** Whether or not the Document is locked. Locked Document cannot be modified */
	locked?: boolean | null;
	/** The name of the Document */
	name?: string | null;
	/** The time the last document version was received (as an ISO-8601 timestamp) */
	received_at?: string | null;
	/** The uploaded file name of the latest document version. */
	filename?: string | null;
	/** The file size */
	size?: number | null;
	/** The uploaded file content type */
	content_type?: string | null;
};

export type ClioEmailAddress = ClioEmailAddressBase &
	Record<string, ClioJsonValue>;

export type ClioEmailAddressList = {
	/** EmailAddress List Response */
	data?: Array<ClioEmailAddress> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioEmailAddressBase = {
	/** Unique identifier for the *EmailAddress* */
	id?: number | null;
	/** ETag for the *EmailAddress* */
	etag?: string | null;
	/** The address of the *EmailAddress* */
	address?: string | null;
	/** A descriptive name for the *EmailAddress*. Common values include `Home`, `Work`, and `Other`, as these are the only selectable options within Clio Manage, but other values may be returned for this field. */
	name?: string | null;
	/** Whether it is the default for this contact */
	primary?: boolean | null;
	/** The time the *EmailAddress* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *EmailAddress* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioEventMetrics = ClioEventMetricsBase &
	Record<string, ClioJsonValue>;

export type ClioEventMetricsShow = {
	data?: ClioEventMetrics | null;
};

export type ClioEventMetricsBase = {
	/** The number of unread mobile event notifications for the current user */
	unread_mobile_events?: number | null;
	/** The number of unread web event notifications for the current user */
	unread_web_events?: number | null;
	/** The number of unread secure messages for the current user */
	unread_secure_messages?: number | null;
	/** The number of unread client portal messages for the current user */
	unread_client_portal_messages?: number | null;
	/** The number of unread text messages for the current user */
	unread_text_messages?: number | null;
};

export type ClioEventBase = {
	/** Unique identifier for the *Event* */
	id?: number | null;
	/** ETag for the *Event* */
	etag?: string | null;
	/** Concise headline message describing the event */
	message?: string | null;
	/** Font Awesome icon to display (without the fa- prefix) */
	icon?: string | null;
	/** The title or subject of the event (e.g. Matter Number, Document Title) */
	title?: string | null;
	/** Target URL that will be opened if the user clicks on the event title */
	title_url?: string | null;
	/** Description or additional information about the event (e.g. Matter Description) */
	description?: string | null;
	/** Target URL that will be opened if the user clicks on the event description */
	description_url?: string | null;
	/** Optional additional information about the event (e.g. Matter Client, Document Author) */
	primary_detail?: string | null;
	/** Target URL that will be opened if the user clicks on the primary detail */
	primary_detail_url?: string | null;
	/** Optional additional information about the event (e.g. Matter Status, Document Size) */
	secondary_detail?: string | null;
	/** Target URL that will be opened if the user clicks on the secondary detail */
	secondary_detail_url?: string | null;
	/** When the event occurred */
	occurred_at?: string | null;
	/** Icon to be displayed in the mobile app */
	mobile_icon?: string | null;
	/** The type of subject that triggered the notification (e.g. Matter, Document) */
	subject_type?: string | null;
	/** Id of the subject that triggered the notification */
	subject_id?: number | null;
};

export type ClioEvergreenRetainerBase = {
	/** Unique identifier for the *EvergreenRetainer* */
	id?: number | null;
	/** The time the *EvergreenRetainer* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *EvergreenRetainer* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** ETag for the *EvergreenRetainer* */
	etag?: string | null;
	/** The trust balance threshold for the associated Matter. When the balance falls below the threshold, the retainer's associated recipients (firm users) will receive a notification. */
	minimum_threshold?: number | null;
};

export type ClioExpenseCategory = ClioExpenseCategoryBase & {
	/** Group */
	groups?: Array<ClioGroupBase> | null;
	/** UtbmsCode */
	utbms_code?: ClioUtbmsCodeBase | null;
	/** Currency */
	currency?: ClioCurrencyBase | null;
	/** TaxSetting */
	tax_settings?: Array<ClioTaxSettingBase> | null;
	/** TaxSetting */
	input_tax_settings?: Array<ClioTaxSettingBase> | null;
};

export type ClioExpenseCategoryList = {
	/** ExpenseCategory List Response */
	data?: Array<ClioExpenseCategory> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioExpenseCategoryShow = {
	data?: ClioExpenseCategory | null;
};

export type ClioExpenseCategoryBase = {
	/** Unique identifier for the *ExpenseCategory* */
	id?: number | null;
	/** ETag for the *ExpenseCategory* */
	etag?: string | null;
	/** The name of the expense category */
	name?: string | null;
	/** A predefined description that pre-fills the note when this expense category is selected on an expense entry */
	description?: string | null;
	/** The price charged per unit cost */
	rate?: number | null;
	/** The type of expense entry the category is associated to. Can be either "hard_cost", "soft_cost" or "unassociated" */
	entry_type?: string | null;
	/** The time the *ExpenseCategory* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *ExpenseCategory* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** Custom Xero expense code for an expense category */
	xero_expense_code?: string | null;
	/** Determines if expense category is accessible to user */
	accessible_to_user?: boolean | null;
	/** The currency details for the expense category */
	currency?: Record<string, ClioJsonValue> | null;
	/** The type of tax rate applied to the expense category. */
	tax_setting?: string | null;
	/** Array of objects, with each object representing a tax setting. */
	tax_settings?: Array<Record<string, ClioJsonValue>> | null;
	/** Array of objects, with each object representing an input tax setting that can be applied to a hard cost expense category with 'tax_rate_configuration_id', 'order', and 'rule' as the object properties. */
	input_tax_settings?: Array<Record<string, ClioJsonValue>> | null;
};

export type ClioExternalPropertyBase = {
	/** Unique identifier for the *ExternalProperty* */
	id?: number | null;
	/** ETag for the *ExternalProperty* */
	etag?: string | null;
	/** The name of the *ExternalProperty* */
	name?: string | null;
	/** The value of the *ExternalProperty* */
	value?: string | null;
	/** The time the *ExternalProperty* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *ExternalProperty* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioFixedFeeCategory = ClioFixedFeeCategoryBase & {
	/** Group */
	groups?: Array<ClioGroupBase> | null;
	/** UtbmsCode */
	utbms_activity?: ClioUtbmsCodeBase | null;
	/** UtbmsCode */
	utbms_task?: ClioUtbmsCodeBase | null;
	/** Currency */
	currency?: ClioCurrencyBase | null;
};

export type ClioFixedFeeCategoryList = {
	/** FixedFeeCategory List Response */
	data?: Array<ClioFixedFeeCategory> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioFixedFeeCategoryShow = {
	data?: ClioFixedFeeCategory | null;
};

export type ClioFixedFeeCategoryBase = {
	/** Unique identifier for the *FixedFeeCategory* */
	id?: number | null;
	/** ETag for the *FixedFeeCategory* */
	etag?: string | null;
	/** The name of the fixed fee category */
	name?: string | null;
	/** A predefined description that pre-fills the note when this fixed fee category is selected on a fixed fee */
	description?: string | null;
	/** The default amount charged when this fixed fee category is selected on a fixed fee */
	amount?: number | null;
	/** Whether it is visible to a co-counsel */
	visible_to_co_counsel?: boolean | null;
	/** The UTBMS activity id if attached to the *FixedFeeCategory* */
	utbms_activity_id?: number | null;
	/** The UTBMS task id if attached to the *FixedFeeCategory* */
	utbms_task_id?: number | null;
	/** The time the *FixedFeeCategory* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *FixedFeeCategory* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** Determines if fixed fee category is accessible to user */
	accessible_to_user?: boolean | null;
	/** The currency details for the fixed fee category */
	currency?: Record<string, ClioJsonValue> | null;
};

export type ClioFolder = ClioFolderBase & {
	/** LinkedFolder */
	parent?: ClioLinkedFolderBase | null;
	/** Matter */
	matter?: ClioMatterBase | null;
	/** Contact */
	contact?: ClioContactBase | null;
	/** DocumentCategory */
	document_category?: ClioDocumentCategoryBase | null;
	/** ClioCreator */
	creator?: ClioClioCreatorBase | null;
	/** DocumentVersion */
	latest_document_version?: ClioDocumentVersionBase | null;
	/** Group */
	group?: ClioGroupBase | null;
	/** ExternalProperty */
	external_properties?: Array<ClioExternalPropertyBase> | null;
};

export type ClioFolderList = {
	/** Folder List Response */
	data?: Array<ClioFolder> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioFolderShow = {
	data?: ClioFolder | null;
};

export type ClioFolderBase = {
	/** Unique identifier for the *Folder* */
	id?: number | null;
	/** ETag for the *Folder* */
	etag?: string | null;
	/** The time the *Folder* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Folder* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The time the *Folder* was deleted (as a ISO-8601 timestamp) */
	deleted_at?: string | null;
	/** The type of the *Folder* */
	type?: string | null;
	/** Whether or not the Folder is locked. Locked Folder cannot be modified */
	locked?: boolean | null;
	/** The name of the Folder */
	name?: string | null;
	/** Whether or not the Folder is the root folder. There is only one root folder per account */
	root?: boolean | null;
};

export type ClioGrant = ClioGrantBase & {
	/** GrantFundingSource */
	grant_funding_source?: ClioGrantFundingSourceBase | null;
};

export type ClioGrantFundingSource = ClioGrantFundingSourceBase & {
	/** Grant */
	grants?: Array<ClioGrantBase> | null;
};

export type ClioGrantFundingSourceList = {
	/** GrantFundingSource List Response */
	data?: Array<ClioGrantFundingSource> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioGrantFundingSourceShow = {
	data?: ClioGrantFundingSource | null;
};

export type ClioGrantFundingSourceBase = {
	/** Unique identifier for the *GrantFundingSource* */
	id?: number | null;
	/** ETag for the *GrantFundingSource* */
	etag?: string | null;
	/** The name of the *GrantFundingSource* */
	name?: string | null;
	/** The time the *GrantFundingSource* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *GrantFundingSource* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioGrantList = {
	/** Grant List Response */
	data?: Array<ClioGrant> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioGrantShow = {
	data?: ClioGrant | null;
};

export type ClioGrantBase = {
	/** Unique identifier for the *Grant* */
	id?: number | null;
	/** ETag for the *Grant* */
	etag?: string | null;
	/** The name of the *Grant* */
	name?: string | null;
	/** Funding code of the grant */
	funding_code?: string | null;
	/** Funding code and name of the grant */
	funding_code_and_name?: string | null;
	/** Name of the funding source of the grant */
	funding_source_name?: string | null;
	/** The time the *Grant* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Grant* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** Balance of the grant */
	balance?: string | null;
	/** Start date of the grant */
	start_date?: string | null;
	/** End date of the grant */
	end_date?: string | null;
};

export type ClioGroup = ClioGroupBase & {
	/** User */
	users?: Array<ClioUserBase> | null;
};

export type ClioGroupList = {
	/** Group List Response */
	data?: Array<ClioGroup> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioGroupShow = {
	data?: ClioGroup | null;
};

export type ClioGroupBase = {
	/** Whether or not the Group is archived */
	archived?: boolean | null;
	/** Whether or not the Group is a UserGroup for a Clio Connect User */
	client_connect_user?: boolean | null;
	/** The time the *Group* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** Description or additional information about the Group */
	description?: string | null;
	/** ETag for the *Group* */
	etag?: string | null;
	/** Unique identifier for the *Group* */
	id?: number | null;
	/** The time the Group was last created, edited, archived or unarchived by a user (as a ISO-8601 timestamp). Unlike `updated_at`, it does not change on system updates */
	last_edited_at?: string | null;
	/** The name of the *Group* */
	name?: string | null;
	/** The type of the *Group* */
	type?: string | null;
	/** The time the *Group* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioInstantMessengerBase = {
	/** Unique identifier for the *InstantMessenger* */
	id?: number | null;
	/** ETag for the *InstantMessenger* */
	etag?: string | null;
	/** The address of the *InstantMessenger* */
	address?: string | null;
	/** The type of *InstantMessenger* it is */
	name?: string | null;
	/** The time the *InstantMessenger* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *InstantMessenger* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioInterestCharge = ClioInterestChargeBase & {
	/** Bill */
	bill?: ClioBillBase | null;
	/** Balance */
	balances?: Array<ClioBalanceBase> | null;
	/** Matter */
	matters?: Array<ClioMatterBase> | null;
};

export type ClioInterestChargeList = {
	/** InterestCharge List Response */
	data?: Array<ClioInterestCharge> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioInterestChargeBase = {
	/** Unique identifier for the *InterestCharge* */
	id?: number | null;
	/** ETag for the *InterestCharge* */
	etag?: string | null;
	/** The *InterestCharge* date (as a ISO-8601 date) */
	date?: string | null;
	/** The description for the *InterestCharge* */
	description?: string | null;
	/** The total amount for the *InterestCharge* */
	total?: number | null;
	/** The time the *InterestCharge* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *InterestCharge* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioInterestBase = {
	/** Interest balance for the object */
	balance?: number | null;
	/** Number of days that represent the frequency which your *Interest* will be applied */
	period?: number | null;
	/** Rate for the *Interest* */
	rate?: number | null;
	/** Interest total for the object */
	total?: number | null;
	/** Type of *Interest* being applied */
	type?: string | null;
};

export type ClioItalyContactBase = {
	/** Unique identifier for the *ItalyContact* */
	id?: number | null;
	/** The Codice Destinatario (SdI recipient code) of the ItalyContact */
	codice_destinatario?: string | null;
};

export type ClioItem = ClioItemBase & {
	/** LinkedFolder */
	parent?: ClioLinkedFolderBase | null;
	/** Matter */
	matter?: ClioMatterBase | null;
	/** Contact */
	contact?: ClioContactBase | null;
	/** DocumentCategory */
	document_category?: ClioDocumentCategoryBase | null;
	/** ClioCreator */
	creator?: ClioClioCreatorBase | null;
	/** DocumentVersion */
	latest_document_version?: ClioDocumentVersionBase | null;
	/** Group */
	group?: ClioGroupBase | null;
	/** ExternalProperty */
	external_properties?: Array<ClioExternalPropertyBase> | null;
};

export type ClioItemList = {
	/** Item List Response */
	data?: Array<ClioItem> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioItemBase = {
	/** Unique identifier for the *Item* */
	id?: number | null;
	/** ETag for the *Item* */
	etag?: string | null;
	/** The time the *Item* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Item* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The time the *Item* was deleted (as a ISO-8601 timestamp) */
	deleted_at?: string | null;
	/** The type of the *Item* */
	type?: string | null;
	/** Whether or not the Item is locked. Locked Item cannot be modified */
	locked?: boolean | null;
	/** The name of the Item */
	name?: string | null;
};

export type ClioJobTitleBase = {
	/** Unique identifier for the *JobTitle* */
	id?: number | null;
	/** ETag for the *JobTitle* */
	etag?: string | null;
	/** Name of the job title */
	name?: string | null;
	/** Initials of the job title */
	initials?: string | null;
};

export type ClioJurisdiction = ClioJurisdictionBase & {
	/** ServiceType */
	service_types?: Array<ClioServiceTypeBase> | null;
};

export type ClioJurisdictionList = {
	/** Jurisdiction List Response */
	data?: Array<ClioJurisdiction> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioJurisdictionShow = {
	data?: ClioJurisdiction | null;
};

export type ClioJurisdictionBase = {
	/** Unique identifier for the *Jurisdiction* */
	id?: number | null;
	/** ETag for the *Jurisdiction* */
	etag?: string | null;
	/** The time the *Jurisdiction* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Jurisdiction* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** Server ID */
	system_id?: number | null;
	/** Description */
	description?: string | null;
	/** Whether the *Jurisdiction* is default for the current user */
	default?: boolean | null;
	/** Formatted IANA timezone with UTC offset */
	display_timezone?: string | null;
	/** Boolean value for whether the user has the jurisdictions */
	valid_subscription?: boolean | null;
	/** Boolean value for when the timezone is in the local users timezone */
	is_local_timezone?: boolean | null;
};

export type ClioJurisdictionsToTrigger = ClioJurisdictionsToTriggerBase &
	Record<string, ClioJsonValue>;

export type ClioJurisdictionsToTriggerList = {
	/** JurisdictionsToTrigger List Response */
	data?: Array<ClioJurisdictionsToTrigger> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioJurisdictionsToTriggerShow = {
	data?: ClioJurisdictionsToTrigger | null;
};

export type ClioJurisdictionsToTriggerBase = {
	/** Unique identifier for the *JurisdictionsToTrigger* */
	id?: number | null;
	/** ETag for the *JurisdictionsToTrigger* */
	etag?: string | null;
	/** Server id */
	system_id?: number | null;
	/** A detailed description of the *JurisdictionsToTrigger* */
	description?: string | null;
	/** Whether the associated dates should not be recalculated */
	do_not_recalculate?: boolean | null;
	/** Whether the user must select a Date Offset (Service Type) */
	is_served?: boolean | null;
	/** Whether the trigger has requirements */
	is_requirements_required?: boolean | null;
	/** The time the *JurisdictionsToTrigger* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *JurisdictionsToTrigger* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioKycFieldValueBase = {
	/** Unique identifier for the *KycFieldValue* */
	id?: number | null;
	/** ETag for the *KycFieldValue* */
	etag?: string | null;
	/** The name of the KYC/KYB field. KYC/KYB fields are available for eligible accounts in Australia, Canada, Channel Islands, Ireland, Isle of Man, New Zealand, and United Kingdom. */
	field_name?: string | null;
	/** The display label of the KYC/KYB field */
	field_label?: string | null;
	/** The time the *KycFieldValue* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *KycFieldValue* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The type of the *KycFieldValue* */
	field_type?: string | null;
	/** The value of the *KycFieldValue* */
	field_value?: string | null;
	/** The possible values for the *KycFieldValue* if the field is of the type picklist */
	field_possible_values?: Array<string> | null;
	/** The group the *KycFieldValue* belongs to */
	group?: string | null;
};

export type ClioLaukCivilCertificatedRate = ClioLaukCivilCertificatedRateBase &
	Record<string, ClioJsonValue>;

export type ClioLaukCivilCertificatedRateList = {
	/** LaukCivilCertificatedRate List Response */
	data?: Array<ClioLaukCivilCertificatedRate> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioLaukCivilCertificatedRateBase = {
	/** Unique identifier for the *LaukCivilCertificatedRate* */
	id?: number | null;
	/** Activity of the *LaukCivilCertificatedRate* */
	activity?: string | null;
	/** Activity sub-category */
	activity_sub_category?: string | null;
	/** Activity type */
	activity_type?: string | null;
	/** Multiple hearings for multiple clients indicator */
	attended_several_hearings_for_multiple_clients?: boolean | null;
	/** Category of law */
	category_of_law?: string | null;
	/** The time the *LaukCivilCertificatedRate* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** Change of solicitor indicator */
	change_of_solicitor?: boolean | null;
	/** Court associated */
	court?: string | null;
	/** SQM eligibility (Legal Aid England and Wales) */
	eligible_for_sqm?: boolean | null;
	/** Fee applied for high activity count */
	exceptional?: number | null;
	/** Warning for exceptional status */
	exceptional_warning?: string | null;
	/** ETag for the *LaukCivilCertificatedRate* */
	etag?: string | null;
	/** Fee amount */
	fee?: number | null;
	/** Fee scheme */
	fee_scheme?: string | null;
	/** First conducting solicitor indicator */
	first_conducting_solicitor?: boolean | null;
	/** Unique key */
	key?: string | null;
	/** Number of clients */
	number_of_clients?: string | null;
	/** Associated party */
	party?: string | null;
	/** Post-transfer clients represented */
	post_transfer_clients_represented?: string | null;
	/** Rate type */
	rate_type?: string | null;
	/** Region */
	region?: string | null;
	/** Session type */
	session_type?: string | null;
	/** User type */
	user_type?: string | null;
	/** The time the *LaukCivilCertificatedRate* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioLaukCivilControlledRate = ClioLaukCivilControlledRateBase &
	Record<string, ClioJsonValue>;

export type ClioLaukCivilControlledRateList = {
	/** LaukCivilControlledRate List Response */
	data?: Array<ClioLaukCivilControlledRate> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioLaukCivilControlledRateBase = {
	/** Unique identifier for the *LaukCivilControlledRate* */
	id?: number | null;
	/** Activity of the *LaukCivilControlledRate* */
	activity?: string | null;
	/** Activity type */
	activity_type?: string | null;
	/** Category of law */
	category_of_law?: string | null;
	/** The time the *LaukCivilControlledRate* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** ETag for the *LaukCivilControlledRate* */
	etag?: string | null;
	/** Fee applied for high activity count */
	exceptional?: number | null;
	/** Fee amount */
	fee?: number | null;
	/** Fee scheme */
	fee_scheme?: string | null;
	/** Unique key */
	key?: string | null;
	/** Matter type 1 */
	matter_type_1?: number | null;
	/** Matter type 2 */
	matter_type_2?: number | null;
	/** Post-Dec 25 exceptional fee */
	post_dec25_exceptional?: number | null;
	/** Post-Dec 25 fee amount */
	post_dec25_fee?: number | null;
	/** Rate type */
	rate_type?: string | null;
	/** Region */
	region?: string | null;
	/** The time the *LaukCivilControlledRate* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioLaukCriminalControlledRate =
	ClioLaukCriminalControlledRateBase & Record<string, ClioJsonValue>;

export type ClioLaukCriminalControlledRateList = {
	/** LaukCriminalControlledRate List Response */
	data?: Array<ClioLaukCriminalControlledRate> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioLaukCriminalControlledRateBase = {
	/** Unique identifier for the *LaukCriminalControlledRate* */
	id?: number | null;
	/** Activity of the *LaukCriminalControlledRate* */
	activity?: string | null;
	/** Activity type */
	activity_type?: string | null;
	/** Category of law */
	category_of_law?: string | null;
	/** Associated counsel */
	counsel?: string | null;
	/** Court associated */
	court?: string | null;
	/** The time the *LaukCriminalControlledRate* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** ETag for the *LaukCriminalControlledRate* */
	etag?: string | null;
	/** Fee applied for high activity count */
	exceptional?: number | null;
	/** Fee amount */
	fee?: number | null;
	/** Fee scheme */
	fee_scheme?: string | null;
	/** Exceptional amount to be used for matters with start dates post Nov 2024 */
	post_nov_24_exceptional?: number | null;
	/** Fee amount to be used for matters with start dates post Nov 2024 */
	post_nov_24_fee?: number | null;
	/** Exceptional amount to be used for matters with start dates post Sep 2022 */
	post_sept_22_exceptional?: number | null;
	/** Fee amount to be used for matters with start dates post Sep 2022 */
	post_sept_22_fee?: number | null;
	/** Exceptional amount to be used for matters with start dates post Dec 2025 */
	post_dec25_exceptional?: number | null;
	/** Fee amount to be used for matters with start dates post Dec 2025 */
	post_dec25_fee?: number | null;
	/** Unique key */
	key?: string | null;
	/** Rate type */
	rate_type?: string | null;
	/** Region */
	region?: string | null;
	/** Solicitor type */
	solicitor_type?: string | null;
	/** The time the *LaukCriminalControlledRate* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioLaukExpenseCategory = ClioLaukExpenseCategoryBase &
	Record<string, ClioJsonValue>;

export type ClioLaukExpenseCategoryList = {
	/** LaukExpenseCategory List Response */
	data?: Array<ClioLaukExpenseCategory> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioLaukExpenseCategoryBase = {
	/** Certificated boolean identifier for expense */
	certificated?: boolean | null;
	/** Civil boolean identifier for expense */
	civil?: boolean | null;
	/** The time the *LaukExpenseCategory* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** Criminal boolean identifier for expense */
	criminal?: boolean | null;
	/** ETag for the *LaukExpenseCategory* */
	etag?: string | null;
	/** Unique identifier for the *LaukExpenseCategory* */
	id?: number | null;
	/** Unique key */
	key?: string | null;
	/** Expense name */
	name?: string | null;
	/** Determines rate based on region param */
	rate?: number | null;
	/** The time the *LaukExpenseCategory* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioLegalAidUkActivityBase = {
	/** Activity category */
	activity_category_id?: number | null;
	/** Activity sub-category */
	activity_sub_category?: string | null;
	/** Advocacy */
	advocacy?: number | null;
	/** Base rate */
	base_rate?: number | null;
	/** Bolt ons */
	bolt_ons?: string | null;
	/** Bolt ons summary */
	bolt_ons_summary?: string | null;
	/** Court */
	court?: number | null;
	/** Eligible for SQM */
	eligible_for_sqm?: boolean | null;
	/** Expert */
	expert?: number | null;
	/** Form of civil legal service */
	form_of_civil_legal_service?: number | null;
	/** Unique identifier for the *LegalAidUkActivity* */
	id?: number | null;
	/** Flag to indicate if rate was manually entered by user */
	is_custom_rate?: boolean | null;
	/** Lookup key that references JSON data */
	json_key?: string | null;
	/** Region */
	region?: number | null;
	/** Flag to indicate if tax is exclusive */
	tax_exclusive?: boolean | null;
	/** Uplift percentage applied to activity rate */
	uplift?: number | null;
	/** User type */
	user_type?: number | null;
};

export type ClioLegalAidUkBillBase = {
	/** Additional travel payment, for Legal Aid England and Wales */
	additional_travel_payment?: boolean | null;
	/** Adjourned hearing fee */
	adjourned_hearing_fee?: string | null;
	/** Advocacy costs */
	advocacy_costs?: number | null;
	/** Advice time */
	advice_time?: number | null;
	/** Bill type */
	bill_type?: number | null;
	/** Case concluded */
	case_concluded?: string | null;
	/** Case stage level */
	case_stage_level?: number | null;
	/** CLA exemption code */
	cla_exemption_code?: string | null;
	/** CLA reference */
	cla_reference?: string | null;
	/** CMRH oral */
	cmrh_oral?: number | null;
	/** CMRH telephone */
	cmrh_telephone?: number | null;
	/** Cost of counsel */
	cost_of_counsel?: string | null;
	/** Costs are those of */
	costs_are_those_of?: number | null;
	/** Court location (HPCDS matters) */
	court_location?: string | null;
	/** Date of claim */
	date_of_claim?: string | null;
	/** Designated accredited representative */
	designated_accredited_representative?: number | null;
	/** Detention travel & waiting costs ex VAT */
	detention_travel_and_waiting_costs?: string | null;
	/** Disbursements VAT */
	disbursements_vat?: number | null;
	/** Exceptional case funding reference */
	exceptional_case_funding_reference?: string | null;
	/** Exemption criteria satisfied */
	exemption_criteria_satisfied?: number | null;
	/** Fee code */
	fee_code?: string | null;
	/** Follow on work */
	follow_on_work?: number | null;
	/** HO interview */
	ho_interview?: number | null;
	/** HO UCN */
	ho_ucn?: number | null;
	/** Unique identifier for the *LegalAidUkBill* */
	id?: number | null;
	/** Independent medical reports claimed */
	independent_medical_reports_claimed?: string | null;
	/** JR/Form filling ex VAT, for Legal Aid England and Wales */
	jr_form_filling?: string | null;
	/** MAAT ID */
	maat_id?: string | null;
	/** Meetings attended */
	meetings_attended?: number | null;
	/** MHT reference number */
	mht_ref_no?: string | null;
	/** Net disbursements */
	net_disbursements?: number | null;
	/** Net profit cost */
	net_profit_costs?: number | null;
	/** NIAT disbursement prior authority number */
	niat_disbursement_prior_authority_number?: string | null;
	/** Number of attendances */
	number_of_attendances?: number | null;
	/** Outcome for the client */
	outcome_for_the_client?: number | null;
	/** Profit costs ex VAT */
	profit_costs_ex_vat?: number | null;
	/** Prior authority reference number */
	prior_authority_reference?: string | null;
	/** Representation order date */
	representation_order_date?: string | null;
	/** Stage reached */
	stage_reached?: number | null;
	/** Substantive hearing */
	substantive_hearing?: number | null;
	/** Travel & waiting costs */
	travel_and_waiting_costs?: number | null;
	/** Travel time */
	travel_time?: number | null;
	/** Value of costs */
	value_of_costs?: string | null;
	/** Waiting time */
	waiting_time?: number | null;
};

export type ClioLegalAidUkContactBase = {
	/** Unique identifier for the *LegalAidUkContact* */
	id?: number | null;
	/** The disability of the LegalAidUkContact */
	disability?: number | null;
	/** The disability code of the LegalAidUkContact */
	disability_code?: string | null;
	/** The ethnicity of the LegalAidUkContact */
	ethnicity?: number | null;
	/** The ethnicity title of the LegalAidUkContact */
	ethnicity_title?: string | null;
	/** The financial eligibility of the LegalAidUkContact */
	financially_eligible?: boolean | null;
	/** The gender of the LegalAidUkContact */
	gender?: number | null;
	/** The gender title of the LegalAidUkContact */
	gender_title?: string | null;
	/** National Insurance Number */
	national_insurance_number?: string | null;
};

export type ClioLegalAidUkMatterBase = {
	/** Access point */
	access_point?: string | null;
	/** LAA office number */
	laa_office_number?: string | null;
	/** AIT hearing centre */
	ait_hearing_centre?: number | null;
	/** Attended several hearings acting for multiple clients */
	attended_several_hearings_acting_for_multiple_clients?: boolean | null;
	/** Bill HO UCN */
	bill_ho_ucn?: string | null;
	/** Bill number of attendances */
	bill_number_of_attendances?: number | null;
	/** Bill outcome for the client code */
	bill_outcome_for_the_client_code?: number | null;
	/** Bill stage reached code */
	bill_stage_reached_code?: number | null;
	/** Case reference */
	case_reference?: string | null;
	/** Case start date */
	case_start_date?: string | null;
	/** Category */
	category?: number | null;
	/** Category as string */
	category_as_string?: string | null;
	/** Certificate effective date */
	certificate_effective_date?: string | null;
	/** Certificate expiration date */
	certificate_expiration_date?: string | null;
	/** Certificate number */
	certificate_number?: string | null;
	/** Certificate scope */
	certificate_scope?: string | null;
	/** Certification type */
	certification_type?: number | null;
	/** Change of solicitor */
	change_of_solicitor?: boolean | null;
	/** Client equal opportunity monitoring */
	client_equal_opportunity_monitoring?: string | null;
	/** Client type */
	client_type?: number | null;
	/** CLR start date */
	clr_start_date?: string | null;
	/** CLR total profit costs */
	clr_total_profit_costs?: string | null;
	/** Cost limit */
	cost_limit?: string | null;
	/** Counsel */
	counsel?: number | null;
	/** Court */
	court?: number | null;
	/** Court ID */
	court_id?: number | null;
	/** Court ID code */
	court_id_code?: string | null;
	/** The time the *LegalAidUkMatter* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** Delivery location */
	delivery_location?: string | null;
	/** DSCC number */
	dscc_number?: string | null;
	/** Duty solicitor */
	duty_solicitor?: boolean | null;
	/** ETag for the *LegalAidUkMatter* */
	etag?: string | null;
	/** Exceptional case funding reference */
	exceptional_case_funding_reference?: string | null;
	/** Expense limit */
	expense_limit?: string | null;
	/** Fee scheme */
	fee_scheme?: number | null;
	/** First conducting solicitor */
	first_conducting_solicitor?: boolean | null;
	/** Unique identifier for the *LegalAidUkMatter* */
	id?: number | null;
	/** Irc surgery */
	irc_surgery?: string | null;
	/** Legacy case */
	legacy_case?: string | null;
	/** Legal representation number */
	legal_representation_number?: string | null;
	/** LH total disbursements */
	lh_total_disbursements?: string | null;
	/** LH start date */
	lh_start_date?: string | null;
	/** LH total profit costs */
	lh_total_profit_costs?: string | null;
	/** Linked matter ID */
	linked_matter_id?: number | null;
	/** Local authority number */
	local_authority_number?: string | null;
	/** MAAT ID */
	maat_id?: string | null;
	/** Matter type */
	matter_type?: number | null;
	/** Matter type code */
	matter_type_code?: string | null;
	/** Matter type 1 */
	matter_type_1?: number | null;
	/** Matter type 1 code */
	matter_type_1_code?: string | null;
	/** Matter type 1 title */
	matter_type_1_title?: string | null;
	/** Matter type 2 */
	matter_type_2?: number | null;
	/** Matter type 2 code */
	matter_type_2_code?: string | null;
	/** Matter type 2 title */
	matter_type_2_title?: string | null;
	/** Matter types combined */
	matter_types_combined?: string | null;
	/** Number of clients seen at surgery */
	number_of_clients_seen_at_surgery?: number | null;
	/** Number of clients */
	number_of_clients?: number | null;
	/** Party */
	party?: number | null;
	/** Police station */
	police_station?: string | null;
	/** Post transfer clients represented */
	post_transfer_clients_represented?: number | null;
	/** Postal application accepted */
	postal_application_accepted?: string | null;
	/** Priory authority reference */
	prior_authority_reference?: string | null;
	/** Prison ID */
	prison_id?: number | null;
	/** Prison law prior approval number */
	prison_law_prior_approval_number?: string | null;
	/** Procurement area */
	procurement_area?: string | null;
	/** Region */
	region?: number | null;
	/** Related claims number */
	related_claims_number?: string | null;
	/** Representation order date */
	representation_order_date?: string | null;
	/** Schedule reference number */
	schedule_reference_number?: string | null;
	/** Scheme ID */
	scheme_id?: string | null;
	/** Session type */
	session_type?: number | null;
	/** Solicitor type */
	solicitor_type?: number | null;
	/** Standard fee category */
	standard_fee_category?: number | null;
	/** Surgery clients resulting in a legal help matter opened */
	surgery_clients_resulting_in_a_legal_help_matter_opened?: number | null;
	/** Surgery clients */
	surgery_clients?: number | null;
	/** Surgery date */
	surgery_date?: string | null;
	/** Transfer date */
	transfer_date?: string | null;
	/** Type of advice */
	type_of_advice?: number | null;
	/** Type of service */
	type_of_service?: string | null;
	/** UCN */
	ucn?: string | null;
	/** UFN */
	ufn?: string | null;
	/** Undesignated area court */
	undesignated_area_court?: boolean | null;
	/** The time the *LegalAidUkMatter* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** User type */
	user_type?: number | null;
	/** Youth court */
	youth_court?: boolean | null;
};

export type ClioLienBase = {
	/** Unique identifier for the *Lien* */
	id?: number | null;
	/** The amount for Lien */
	amount?: number | null;
	/** Lien description */
	description?: string | null;
	/** ETag for the *Lien* */
	etag?: string | null;
	/** Lien type */
	lien_type?: string | null;
	/** Mark item as Lien */
	mark_as_lien?: boolean | null;
	/** The time the *Lien* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Lien* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioLineItem = ClioLineItemBase & {
	/** Bill */
	bill?: ClioBillBase | null;
	/** Activity */
	activity?: ClioActivityBase | null;
	/** Matter */
	matter?: ClioMatterBase | null;
	/** User */
	user?: ClioUserBase | null;
	/** Discount */
	discount?: ClioDiscountBase | null;
	/** LineItemTotals */
	included_line_item_totals?: ClioLineItemTotalsBase | null;
	/** LineItemTax */
	tax_settings?: Array<ClioLineItemTaxBase> | null;
};

export type ClioLineItemTaxBase = {
	/** Unique identifier for the *LineItemTax* */
	id?: number | null;
	/** ETag for the *LineItemTax* */
	etag?: string | null;
	/** The unique identifier of the tax rate configuration */
	tax_rate_configuration_id?: number | null;
	/** The tax name */
	name?: string | null;
	/** The tax rate */
	rate?: number | null;
	/** The formatted tax rate as a percentage */
	formatted_rate?: string | null;
	/** The tax rule */
	rule?: string | null;
	/** The tax amount */
	amount?: number | null;
	/** The tax order */
	order?: number | null;
	/** The time the *LineItemTax* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *LineItemTax* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioLineItemTotalsBase = {
	/** Sum of quantity for included line items. */
	quantity?: number | null;
	/** Sum of price for included line items. */
	price?: number | null;
	/** Sum of discount as percentage for included line items. */
	discount_percent?: number | null;
	/** Sum of total for included line items. */
	total?: number | null;
	/** Sum of total before discount and tax is applied. */
	sub_total?: number | null;
};

export type ClioLineItemList = {
	/** LineItem List Response */
	data?: Array<ClioLineItem> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioLineItemShow = {
	data?: ClioLineItem | null;
};

export type ClioLineItemBase = {
	/** Unique identifier for the *LineItem* */
	id?: number | null;
	/** ETag for the *LineItem* */
	etag?: string | null;
	/** The type of the *LineItem* */
	type?: string | null;
	/** The description for the *LineItem* */
	description?: string | null;
	/** The *LineItem* date (as a ISO-8601 date) */
	date?: string | null;
	/** The price of the *LineItem* */
	price?: number | null;
	/** Whether the *LineItem* is taxable */
	taxable?: boolean | null;
	/** The kind of *LineItem* */
	kind?: string | null;
	/** The note attached to the *LineItem* */
	note?: string | null;
	/** Whether the *LineItem* is secondary taxable */
	secondary_taxable?: boolean | null;
	/** The total amount for the *LineItem* */
	total?: number | null;
	/** The tax amount for the *LineItem* */
	tax?: number | null;
	/** The secondary tax amount for the *LineItem* */
	secondary_tax?: number | null;
	/** The subtotal amount for the *LineItem* */
	sub_total?: number | null;
	/** The amount of hours for the *LineItem* */
	quantity?: number | null;
	/** The value to specify the ordering of the *LineItem* on a bill */
	group_ordering?: number | null;
	/** The time the *LineItem* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *LineItem* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** Array of objects, with each object representing the line item tax that is associated with the *LineItem* */
	tax_settings?: Array<Record<string, ClioJsonValue>> | null;
};

export type ClioLinkedFolderBase = {
	/** Unique identifier for the *Folder* */
	id?: number | null;
	/** ETag for the *Folder* */
	etag?: string | null;
	/** The time the *Folder* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Folder* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The time the *Folder* was deleted (as a ISO-8601 timestamp) */
	deleted_at?: string | null;
	/** The type of the *Folder* */
	type?: string | null;
	/** Whether or not the Folder is locked. Locked Folder cannot be modified */
	locked?: boolean | null;
	/** The name of the *Folder* */
	name?: string | null;
	/** Whether or not the Folder is the root folder. There is only one root folder per account */
	root?: boolean | null;
};

export type ClioLogEntry = ClioLogEntryBase & {
	/** PolymorphicObject */
	item?: ClioPolymorphicObjectBase | null;
	/** User */
	user?: ClioUserBase | null;
};

export type ClioLogEntryList = {
	/** LogEntry List Response */
	data?: Array<ClioLogEntry> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioLogEntryBase = {
	/** Unique identifier for the *LogEntry* */
	id?: number | null;
	/** ETag for the *LogEntry* */
	etag?: string | null;
	/** The type of the *LogEntry* */
	type?: string | null;
	/** The time the item was last accessed (as a ISO-8601 timestamp) */
	accessed_at?: string | null;
	/** The time the *LogEntry* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *LogEntry* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioMatter = ClioMatterBase & {
	/** Contact */
	client?: ClioContactBase | null;
	/** ContingencyFee */
	contingency_fee?: ClioContingencyFeeBase | null;
	/** MatterCustomRate */
	custom_rate?: ClioMatterCustomRate | null;
	/** EvergreenRetainer */
	evergreen_retainer?: ClioEvergreenRetainerBase | null;
	/** Folder */
	folder?: ClioFolderBase | null;
	/** Group */
	group?: ClioGroupBase | null;
	/** MatterBudget */
	matter_budget?: ClioMatterBudgetBase | null;
	/** MatterStage */
	matter_stage?: ClioMatterStageBase | null;
	/** User */
	originating_attorney?: ClioUserBase | null;
	/** PracticeArea */
	practice_area?: ClioPracticeAreaBase | null;
	/** User */
	responsible_attorney?: ClioUserBase | null;
	/** User */
	responsible_staff?: ClioUserBase | null;
	/** Task */
	statute_of_limitations?: ClioTaskBase | null;
	/** User */
	user?: ClioUserBase | null;
	/** LegalAidUkMatter */
	legal_aid_uk_matter?: ClioLegalAidUkMatterBase | null;
	/** RateTableAssignment */
	rate_table_assignment?: ClioRateTableAssignmentBase | null;
	/** AttorneyAllocation */
	attorney_allocation?: ClioAttorneyAllocationBase | null;
	/** Currency */
	currency?: ClioCurrencyBase | null;
	/** AccountBalance */
	account_balances?: Array<ClioAccountBalanceBase> | null;
	/** CustomFieldValue */
	custom_field_values?: Array<ClioCustomFieldValue> | null;
	/** CustomFieldSetAssociation */
	custom_field_set_associations?: Array<ClioCustomFieldSetAssociationBase> | null;
	/** MatterBillRecipient */
	matter_bill_recipients?: Array<ClioMatterBillRecipient> | null;
	/** Relationship */
	relationships?: Array<ClioRelationshipBase> | null;
	/** TaskTemplateListInstace */
	task_template_list_instances?: Array<ClioTaskTemplateListInstaceBase> | null;
	/** NotificationEventSubscriber */
	notification_event_subscribers?: Array<ClioNotificationEventSubscriberBase> | null;
	/** KycFieldValue */
	kyc_field_values?: Array<ClioKycFieldValueBase> | null;
	/** SplitInvoicePayer */
	split_invoice_payers?: Array<ClioSplitInvoicePayerBase> | null;
	/** MatterUserAllocation */
	user_allocations?: Array<ClioMatterUserAllocationBase> | null;
};

export type ClioMatterBalanceBase = {
	/** Unique identifier for the *MatterBalance* */
	id?: number | null;
	/** The amount of balance of a matter. */
	amount?: number | null;
};

export type ClioMatterBillRecipient = ClioMatterBillRecipientBase & {
	/** Contact */
	recipient?: ClioContactBase | null;
};

export type ClioMatterBillRecipientBase = {
	/** The time the *MatterBillRecipient* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** ETag for the *MatterBillRecipient* */
	etag?: string | null;
	/** Unique identifier for the *MatterBillRecipient* */
	id?: number | null;
	/** The time the *MatterBillRecipient* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioMatterBudgetBase = {
	/** Unique identifier for the *MatterBudget* */
	id?: number | null;
	/** ETag for the *MatterBudget* */
	etag?: string | null;
	/** The amount allocated for the matter. */
	budget?: number | null;
	/** Whether the budget includes expenses. */
	include_expenses?: boolean | null;
	/** Percentage of the budget when it starts notifying users. The number must be between 0 and 100. */
	notification_threshold?: number | null;
	/** Whether to notify users when the matter reaches the notification threshold. */
	notify_users?: boolean | null;
	/** The time the *MatterBudget* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *MatterBudget* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioMatterContacts = ClioMatterContactsBase & {
	/** Avatar */
	avatar?: ClioAvatarBase | null;
	/** Contact */
	company?: ClioContactBase | null;
	/** Address */
	primary_address?: ClioAddressBase | null;
	/** WebSite */
	primary_web_site?: ClioWebSiteBase | null;
	/** Address */
	secondary_address?: ClioAddressBase | null;
	/** WebSite */
	secondary_web_site?: ClioWebSiteBase | null;
	/** Address */
	addresses?: Array<ClioAddressBase> | null;
	/** CustomFieldValue */
	custom_field_values?: Array<ClioCustomFieldValueBase> | null;
	/** EmailAddress */
	email_addresses?: Array<ClioEmailAddressBase> | null;
	/** PhoneNumber */
	phone_numbers?: Array<ClioPhoneNumberBase> | null;
	/** WebSite */
	web_sites?: Array<ClioWebSiteBase> | null;
	/** Relationship */
	relationship?: ClioRelationshipBase | null;
};

export type ClioMatterContactsList = {
	/** MatterContacts List Response */
	data?: Array<ClioMatterContacts> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioMatterContactsBase = {
	/** Timestamp of the time the contact was created */
	contact_created_at?: string | null;
	/** Timestamp of the time the contact was last updated */
	contact_updated_at?: string | null;
	/** The time the *MatterContacts* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** Description of the matter */
	description?: string | null;
	/** ETag for the *MatterContacts* */
	etag?: string | null;
	/** First name of the Person */
	first_name?: string | null;
	/** Unique identifier for the *MatterContacts* */
	id?: number | null;
	/** The initials of the *MatterContacts* */
	initials?: string | null;
	/** Whether or not the MatterContacts is a client */
	is_client?: boolean | null;
	/** Last name of the Person */
	last_name?: string | null;
	/** ID of the matter */
	matter_id?: number | null;
	/** Number of the matter */
	matter_number?: string | null;
	/** Middle name of the Person */
	middle_name?: string | null;
	/** The full name of the *MatterContacts* */
	name?: string | null;
	/** The prefix of the *MatterContacts* (Mr, Mrs, etc) */
	prefix?: string | null;
	/** The primary email address associated with this *MatterContacts*. */
	primary_email_address?: string | null;
	/** The primary phone number associated with this *MatterContacts*. */
	primary_phone_number?: string | null;
	/** The description of the relation between the contact and the matter, or "Client" if the user is the client. */
	relationship_name?: string | null;
	/** The secondary email address of the contact */
	secondary_email_address?: string | null;
	/** The secondary phone number of the contact */
	secondary_phone_number?: string | null;
	/** The designated title of the *MatterContacts* */
	title?: string | null;
	/** The type of the *MatterContacts* */
	type?: string | null;
	/** The time the *MatterContacts* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The client connect ID of the contacts associated user */
	client_connect_user_id?: number | null;
};

export type ClioMatterCustomRate = ClioMatterCustomRateBase & {
	/** PolymorphicCustomRate */
	rates?: Array<ClioPolymorphicCustomRate> | null;
};

export type ClioMatterCustomRateBase = {
	/** The type of the *MatterCustomRate* */
	type?: string | null;
	/** Specifies if the matter's associated activity is posted or on a bill. */
	on_invoice?: boolean | null;
};

export type ClioMatterDocket = ClioMatterDocketBase & {
	/** Matter */
	matter?: ClioMatterBase | null;
	/** Jurisdiction */
	jurisdiction?: ClioJurisdictionBase | null;
	/** JurisdictionsToTrigger */
	trigger?: ClioJurisdictionsToTriggerBase | null;
	/** ServiceType */
	service_type?: ClioServiceTypeBase | null;
	/** CalendarEntry */
	calendar_entries?: Array<ClioCalendarEntryBase> | null;
};

export type ClioMatterDocketList = {
	/** MatterDocket List Response */
	data?: Array<ClioMatterDocket> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioMatterDocketShow = {
	data?: ClioMatterDocket | null;
};

export type ClioMatterDocketBase = {
	/** Unique identifier for the *MatterDocket* */
	id?: number | null;
	/** ETag for the *MatterDocket* */
	etag?: string | null;
	/** The name of the *MatterDocket* */
	name?: string | null;
	/** The date the *MatterDocket* will start (as a ISO-8601 date) */
	start_date?: string | null;
	/** The time the *MatterDocket* will start, required for specific triggers (as a ISO-8601 timestamp) */
	start_time?: string | null;
	/** The status of the *MatterDocket* creation */
	status?: string | null;
	/** The time the *MatterDocket* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *MatterDocket* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The time the *MatterDocket* was deleted (as a ISO-8601 timestamp) */
	deleted_at?: string | null;
};

export type ClioMatterProtectedFund = ClioMatterProtectedFundBase &
	Record<string, ClioJsonValue>;

export type ClioMatterProtectedFundList = {
	/** MatterProtectedFund List Response */
	data?: Array<ClioMatterProtectedFund> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioMatterProtectedFundBase = {
	/** The amount of trust funds protected by the *MatterProtectedFund* */
	amount?: number | null;
	/** The unique identifier of the trust bank account the protected funds are held in */
	bank_account_id?: number | null;
	/** The time the *MatterProtectedFund* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The unique identifier of the currency the protected funds are denominated in */
	currency_id?: number | null;
	/** The unique identifier of the matter the protected funds belong to */
	matter_id?: number | null;
	/** ETag for the *MatterProtectedFund* */
	etag?: string | null;
	/** Unique identifier for the *MatterProtectedFund* */
	id?: number | null;
	/** The reason the funds have been protected */
	reason?: string | null;
	/** The time the *MatterProtectedFund* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioMatterStage = ClioMatterStageBase &
	Record<string, ClioJsonValue>;

export type ClioMatterStageList = {
	/** MatterStage List Response */
	data?: Array<ClioMatterStage> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioMatterStageBase = {
	/** Unique identifier for the *MatterStage* */
	id?: number | null;
	/** ETag for the *MatterStage* */
	etag?: string | null;
	/** Practice Area ID */
	practice_area_id?: string | null;
	/** The name of the *MatterStage* */
	name?: string | null;
	/** The order of the matter stage within a practice area */
	order?: number | null;
	/** The time the *MatterStage* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *MatterStage* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioMatterTransfer = ClioMatterTransferBase & {
	/** Matter */
	source_matter?: ClioMatterBase | null;
	/** Matter */
	destination_matter?: ClioMatterBase | null;
	/** Contact */
	client?: ClioContactBase | null;
	/** BankAccount */
	bank_account?: ClioBankAccountBase | null;
};

export type ClioMatterTransferShow = {
	data?: ClioMatterTransfer | null;
};

export type ClioMatterTransferBase = {
	/** Unique identifier for the *MatterTransfer* */
	id?: number | null;
	/** ETag for the *MatterTransfer* */
	etag?: string | null;
	/** Transfer of funds between two matters. */
	description?: string | null;
	/** The amount of balance to be transferred between matters. */
	amount?: number | null;
	/** The type of the *MatterTransfer* */
	type?: string | null;
	/** The date the *MatterTransfer* is for (as a ISO-8601 date) */
	date?: string | null;
	/** The primary authorizer of the transfer. */
	primary_authorizer?: string | null;
	/** The secondary authorizer of the transfer. */
	secondary_authorizer?: string | null;
	/** The time the *MatterTransfer* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *MatterTransfer* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioMatterUserAllocationBase = {
	/** Unique identifier for the *MatterUserAllocation* */
	id?: number | null;
	/** ETag for the *MatterUserAllocation* */
	etag?: string | null;
	/** The unique identifier of the user the allocation is for. */
	user_id?: number | null;
	/** The matter role the allocation applies to. */
	role?: string | null;
	/** The share of matter fees allocated to this user for this role, as a decimal fraction (for example, `0.4`). Returns null when the *MatterUserAllocation* follows the firm-wide default rather than a matter-specific override. */
	allocation?: number | null;
	/** Whether the *MatterUserAllocation* follows the firm-wide default allocation. True exactly when `allocation` is null. */
	use_firm_settings?: boolean | null;
	/** Whether the *MatterUserAllocation* mirrors the matter's current holder of this role, as opposed to being an additional allocation added on top. */
	principal?: boolean | null;
	/** The time the *MatterUserAllocation* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *MatterUserAllocation* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioMatterList = {
	/** Matter List Response */
	data?: Array<ClioMatter> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioMatterShow = {
	data?: ClioMatter | null;
};

export type ClioMatterBase = {
	/** Unique identifier for the *Matter* */
	id?: number | null;
	/** ETag for the *Matter* */
	etag?: string | null;
	/** The number given to the *Matter* within an account */
	number?: number | null;
	/** The reference and label of the *Matter*. Depending on the account's manual_matter_numbering setting, this is either read only (generated) or customizable. */
	display_number?: string | null;
	/** User defined custom number of the *Matter* */
	custom_number?: string | null;
	/** Currency of the matter. From version 4.0.14, must be one of the account's billing currencies. */
	currency?: Record<string, ClioJsonValue> | null;
	/** The detailed description of the *Matter* */
	description?: string | null;
	/** The current status of the *Matter* */
	status?: string | null;
	/** The location of the *Matter* */
	location?: string | null;
	/** Client Reference string for external uses */
	client_reference?: string | null;
	/** Client ID */
	client_id?: number | null;
	/** Whether this matter is billable */
	billable?: boolean | null;
	/** When true, billable time and expense entries on this matter must include the required UTBMS/LEDES codes before they can be saved. Requires the firm to have mandatory LEDES billing enabled; otherwise the value is ignored. */
	require_utbms_codes?: boolean | null;
	/** A unique Maildrop email address for the matter */
	maildrop_address?: string | null;
	/** Billing method of this matter */
	billing_method?: string | null;
	/** The date the matter was set to open (as a ISO-8601 date) */
	open_date?: string | null;
	/** The date the matter was set to closed (as a ISO-8601 date) */
	close_date?: string | null;
	/** The date the matter was set to pending (as a ISO-8601 date) */
	pending_date?: string | null;
	/** The time the *Matter* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Matter* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** Whether the matter is currently shared with Clio Connect */
	shared?: boolean | null;
	/** Whether or not the matter has any tasks. */
	has_tasks?: boolean | null;
	/** The greatest date out of all of the activities on the matter (as a ISO-8601 date) */
	last_activity_date?: string | null;
	/** The date the matter stage was last updated (as a ISO-8601 date) */
	matter_stage_updated_at?: string | null;
};

export type ClioMedicalBill = ClioMedicalBillBase & {
	/** Matter */
	matter?: ClioMatterBase | null;
	/** Lien */
	liens?: Array<ClioLienBase> | null;
};

export type ClioMedicalBillShow = {
	data?: ClioMedicalBill | null;
};

export type ClioMedicalBillBase = {
	/** Unique identifier for the *MedicalBill* */
	id?: number | null;
	/** Adjustment for Medical Bill */
	adjustment?: number | null;
	/** Amount for Medical Bill */
	amount?: number | null;
	/** Bill date for Medical Bill (as a ISO-8601 date) */
	bill_date?: string | null;
	/** Bill received date for Medical Bill (as a ISO-8601 date) */
	bill_received_date?: string | null;
	/** Damage Type */
	damage_type?: string | null;
	/** The id of the document associated with the Medical Bill */
	document_id?: number | null;
	/** ETag for the *MedicalBill* */
	etag?: string | null;
	/** Name of the Medical Bill */
	name?: string | null;
	/** The time the *MedicalBill* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *MedicalBill* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioMedicalRecord = ClioMedicalRecordBase & {
	/** Matter */
	matter?: ClioMatterBase | null;
};

export type ClioMedicalRecordShow = {
	data?: ClioMedicalRecord | null;
};

export type ClioMedicalRecordBase = {
	/** Unique identifier for the *MedicalRecord* */
	id?: number | null;
	/** The id of the document associated with the Medical Record */
	document_id?: number | null;
	/** ETag for the *MedicalRecord* */
	etag?: string | null;
	/** End date for *MedicalRecord* (as a ISO-8601 date) */
	end_date?: string | null;
	/** Start date for *MedicalRecord* (as a ISO-8601 date) */
	start_date?: string | null;
	/** The time the *MedicalRecord* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *MedicalRecord* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioMedicalRecordsRequest = ClioMedicalRecordsRequestBase & {
	/** Matter */
	matter?: ClioMatterBase | null;
	/** Contact */
	medical_provider?: ClioContactBase | null;
	/** MedicalBill */
	medical_bills?: Array<ClioMedicalBillBase> | null;
	/** MedicalRecord */
	medical_records?: Array<ClioMedicalRecordBase> | null;
};

export type ClioMedicalRecordsRequestList = {
	/** MedicalRecordsRequest List Response */
	data?: Array<ClioMedicalRecordsRequest> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioMedicalRecordsRequestShow = {
	data?: ClioMedicalRecordsRequest | null;
};

export type ClioMedicalRecordsRequestBase = {
	/** Unique identifier for the *MedicalRecordsRequest* */
	id?: number | null;
	/** ETag for the *MedicalRecordsRequest* */
	etag?: string | null;
	/** Follow up date for Medical Bills (as a ISO-8601 date) */
	bills_follow_up_date?: string | null;
	/** Date for when the Medical Bills were requested (as a ISO-8601 date) */
	bills_request_date?: string | null;
	/** Medical Bills status */
	bills_status?: string | null;
	/** Description of the Medical Records Detail */
	description?: string | null;
	/** Treatment status for Medical Records Detail */
	in_treatment?: boolean | null;
	/** Follow up date for Medical Records (as a ISO-8601 date) */
	records_follow_up_date?: string | null;
	/** Date for when the Medical Records were requested (as a ISO-8601 date) */
	records_request_date?: string | null;
	/** Medical Records status */
	records_status?: string | null;
	/** Treatment end date for Medical Records Detail (as a ISO-8601 date) */
	treatment_end_date?: string | null;
	/** Treatment start date for Medical Records Detail (as a ISO-8601 date) */
	treatment_start_date?: string | null;
	/** The time the *MedicalRecordsRequest* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *MedicalRecordsRequest* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioMultipart = ClioMultipartBase & {
	/** MultipartHeader */
	put_headers?: Array<ClioMultipartHeaderBase> | null;
};

export type ClioMultipartHeaderBase = {
	/** Required HTTP header field name for uploading. */
	name?: string | null;
	/** Required HTTP header field value for uploading. */
	value?: string | null;
};

export type ClioMultipartBase = {
	/** Unique identifier of a part which defines its position within the document being uploaded. */
	part_number?: number | null;
	/** A signed URL for uploading the file part. It expires in 10 minutes. */
	put_url?: string | null;
};

export type ClioMyEvent = ClioMyEventBase & {
	/** Event */
	event?: ClioEventBase | null;
};

export type ClioMyEventList = {
	/** MyEvent List Response */
	data?: Array<ClioMyEvent> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioMyEventShow = {
	data?: ClioMyEvent | null;
};

export type ClioMyEventBase = Record<string, ClioJsonValue>;

export type ClioNote = ClioNoteBase & {
	/** Matter */
	matter?: ClioMatterBase | null;
	/** Contact */
	contact?: ClioContactBase | null;
	/** User */
	author?: ClioUserBase | null;
	/** Activity */
	time_entries?: Array<ClioActivityBase> | null;
	/** NotificationEventSubscriber */
	notification_event_subscribers?: Array<ClioNotificationEventSubscriberBase> | null;
};

export type ClioNoteList = {
	/** Note List Response */
	data?: Array<ClioNote> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioNoteShow = {
	data?: ClioNote | null;
};

export type ClioNoteBase = {
	/** Unique identifier for the *Note* */
	id?: number | null;
	/** ETag for the *Note* */
	etag?: string | null;
	/** The type of the *Note* */
	type?: string | null;
	/** The subject of the *Note* */
	subject?: string | null;
	/** The text body of the *Note*. This Note supports rich text when setting the field `detail_text_type` to `rich_text`. With supported tags such as `<a>`, `<b>`, `<br>`, `<div>`, `<em>`, `<i>` `<li>`, `<ol>`, `<p>`, `<s>`, `<strong>`, `<u>` and `<ul>`. This Note also supports attributes such as… */
	detail?: string | null;
	/** The text type of the *Note* */
	detail_text_type?: string | null;
	/** The date the *Note* is for (as a ISO-8601 date) */
	date?: string | null;
	/** The time the *Note* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Note* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The number of time_entries associated with the *Note* */
	time_entries_count?: number | null;
};

export type ClioNotificationEventSubscriberBase = {
	/** Unique identifier for the *NotificationEventSubscriber* */
	id?: number | null;
	/** ETag for the *NotificationEventSubscriber* */
	etag?: string | null;
	/** The unique identifier for a User added as a notification event subscriber to the NotificationEventSubscriber */
	user_id?: number | null;
	/** The User name added as a notification event subscriber to the NotificationEventSubscriber */
	name?: string | null;
	/** The time the *NotificationEventSubscriber* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *NotificationEventSubscriber* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioNotificationMethodBase = {
	/** Unique identifier for the *NotificationMethod* */
	id?: number | null;
	/** ETag for the *NotificationMethod* */
	etag?: string | null;
	/** Human readable description of the type of notification */
	type?: string | null;
	/** Email address to send the notification to (only for email type) */
	email_address?: string | null;
	/** A boolean that is returned only on notification method objects that are relevant e.g. Email notification or Alternative Email */
	is_default_email_address?: boolean | null;
	/** The time the *NotificationMethod* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *NotificationMethod* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioOutstandingClientBalance = ClioOutstandingClientBalanceBase & {
	/** Bill */
	outstanding_bills?: Array<ClioBillBase> | null;
	/** Contact */
	contact?: ClioContactBase | null;
	/** Currency */
	currency?: ClioCurrencyBase | null;
};

export type ClioOutstandingClientBalanceList = {
	/** OutstandingClientBalance List Response */
	data?: Array<ClioOutstandingClientBalance> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioOutstandingClientBalanceBase = {
	/** An array of Matter IDs associated with bills in the unpaid state */
	associated_matter_ids?: Array<number> | null;
	/** ETag for the *OutstandingClientBalance* */
	etag?: string | null;
	/** Unique identifier for the *OutstandingClientBalance* */
	id?: number | null;
	/** The date the most recent payment from the contact was received */
	last_payment_date?: string | null;
	/** The date of the most recently shared bills through the outstanding balance table */
	last_shared_date?: string | null;
	/** The due date of the contact's newest bill */
	newest_issued_bill_due_date?: string | null;
	/** The sum of all online payments in a pending state on the outstanding bills */
	pending_payments_total?: number | null;
	/** The status of automated reminders for this client */
	reminders_enabled?: boolean | null;
	/** The sum of all bills in the unpaid state */
	total_outstanding_balance?: number | null;
	/** The time the *OutstandingClientBalance* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *OutstandingClientBalance* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioParticipant = ClioParticipantBase & {
	/** Avatar */
	avatar?: ClioAvatarBase | null;
};

export type ClioParticipantBase = {
	/** Unique identifier for the *Participant* */
	id?: number | null;
	/** ETag for the *Participant* */
	etag?: string | null;
	/** The time the *Participant* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Participant* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The type of the Participant. Person and Company are subtypes of Contact */
	type?: string | null;
	/** A string to identify the *Participant* */
	identifier?: string | null;
	/** A secondary string to identify the *Participant* */
	secondary_identifier?: string | null;
	/** The enabled state of the *Participant* record. Always 'null' if *Participant* type is Contact */
	enabled?: boolean | null;
	/** The name of the *Participant* record */
	name?: string | null;
	/** A string with the participant initials */
	initials?: string | null;
	/** the job title name of the participant if they are a firm user and have one */
	job_title_name?: string | null;
};

export type ClioPaymentProfileBase = {
	/** Unique identifier for the *PaymentProfile* */
	id?: number | null;
	/** ETag for the *PaymentProfile* */
	etag?: string | null;
	/** The time the *PaymentProfile* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *PaymentProfile* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The unique identifier for the *PaymentProfile* */
	billing_setting_id?: number | null;
	/** The name of the *PaymentProfile* */
	name?: string | null;
	/** The total grace period for the *PaymentProfile* */
	terms?: number | null;
	/** The early payment discount rate for the *PaymentProfile* */
	discount_rate?: number | null;
	/** The early payment discount period for the *PaymentProfile* */
	discount_period?: number | null;
	/** The interest rate for the *PaymentProfile* */
	interest_rate?: number | null;
	/** The interest period interval for the *PaymentProfile* */
	interest_period?: number | null;
	/** The type of interest to be calculated for the *PaymentProfile* (Simple or Compound) */
	interest_type?: string | null;
};

export type ClioPhoneNumber = ClioPhoneNumberBase &
	Record<string, ClioJsonValue>;

export type ClioPhoneNumberList = {
	/** PhoneNumber List Response */
	data?: Array<ClioPhoneNumber> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioPhoneNumberBase = {
	/** Unique identifier for the *PhoneNumber* */
	id?: number | null;
	/** ETag for the *PhoneNumber* */
	etag?: string | null;
	/** Contact's Phone Number */
	number?: string | null;
	/** The type of *PhoneNumber* it is */
	name?: string | null;
	/** Whether it is default for this contact */
	primary?: boolean | null;
	/** The time the *PhoneNumber* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *PhoneNumber* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioPicklistOption = ClioPicklistOptionBase &
	Record<string, ClioJsonValue>;

export type ClioPicklistOptionBase = {
	/** Unique identifier for the *PicklistOption* */
	id?: number | null;
	/** ETag for the *PicklistOption* */
	etag?: string | null;
	/** The time the *PicklistOption* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *PicklistOption* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The value of the *PicklistOption* */
	option?: string | null;
	/** The time the *PicklistOption* was deleted (as a ISO-8601 timestamp) */
	deleted_at?: string | null;
};

export type ClioPolymorphicCustomRate = ClioPolymorphicCustomRateBase & {
	/** User */
	user?: ClioPolymorphicCustomRateUserBase | null;
	/** Group */
	group?: ClioPolymorphicCustomRateGroupBase | null;
	/** ActivityDescription */
	activity_description?: ClioPolymorphicCustomRateActivityDescriptionBase | null;
};

export type ClioPolymorphicCustomRateActivityDescriptionBase = {
	/** Unique identifier for the *ActivityDescription* */
	id?: number | null;
	/** ETag for the *ActivityDescription* */
	etag?: string | null;
	/** The name of the *ActivityDescription* */
	name?: string | null;
};

export type ClioPolymorphicCustomRateGroupBase = {
	/** ETag for the *Group* */
	etag?: string | null;
	/** Unique identifier for the *Group* */
	id?: number | null;
	/** The name of the *Group* */
	name?: string | null;
};

export type ClioPolymorphicCustomRateUserBase = {
	/** Whether the *User* is allowed to log in */
	enabled?: boolean | null;
	/** ETag for the *User* */
	etag?: string | null;
	/** Unique identifier for the *User* */
	id?: number | null;
	/** The full name of the *User* */
	name?: string | null;
};

export type ClioPolymorphicCustomRateBase = {
	/** The unique identifier for the custom rate */
	id?: number | null;
	/** ETag for the *PolymorphicCustomRate* */
	etag?: string | null;
	/** The time the *PolymorphicCustomRate* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *PolymorphicCustomRate* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** If `custom_rate.type` is `HourlyRate`, it is the dollar amount of the custom rate of the User or Group for the Matter. If `custom_rate.type` is `FlatRate`, it is the dollar amount of the custom fixed fee for the Matter. If `custom_rate.type` is `ContingencyFee`, it is the percentage of the… */
	rate?: number | null;
	/** The value of the ContingencyFee award. */
	award?: number | null;
	/** Details about the ContingencyFee award. */
	note?: string | null;
	/** The date of the ContingencyFee award. */
	date?: string | null;
};

export type ClioPolymorphicObjectBase = {
	/** Unique identifier for the *PolymorphicObject* */
	id?: number | null;
	/** The type of the *PolymorphicObject* */
	type?: string | null;
	/** A string to identify the *PolymorphicObject* */
	identifier?: string | null;
	/** A secondary string to identify the *PolymorphicObject* */
	secondary_identifier?: string | null;
	/** A tertiary string to identify the *PolymorphicObject* */
	tertiary_identifier?: string | null;
};

export type ClioPracticeArea = ClioPracticeAreaBase &
	Record<string, ClioJsonValue>;

export type ClioPracticeAreaSetting = ClioPracticeAreaSettingBase & {
	/** PracticeArea */
	practice_area?: Array<ClioPracticeAreaBase> | null;
};

export type ClioPracticeAreaSettingList = {
	/** PracticeAreaSetting List Response */
	data?: Array<ClioPracticeAreaSetting> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioPracticeAreaSettingShow = {
	data?: ClioPracticeAreaSetting | null;
};

export type ClioPracticeAreaSettingBase = {
	/** Unique identifier for the *PracticeAreaSetting* */
	id?: number | null;
	/** ETag for the *PracticeAreaSetting* */
	etag?: string | null;
	/** The time the *PracticeAreaSetting* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *PracticeAreaSetting* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The time rounding interval in minutes for the *PracticeAreaSetting*. `null` means inherit the account-level rounding setting. */
	rounding_in_minutes?: number | null;
};

export type ClioPracticeAreaList = {
	/** PracticeArea List Response */
	data?: Array<ClioPracticeArea> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioPracticeAreaShow = {
	data?: ClioPracticeArea | null;
};

export type ClioPracticeAreaBase = {
	/** Unique identifier for the *PracticeArea* */
	id?: number | null;
	/** ETag for the *PracticeArea* */
	etag?: string | null;
	/** The time the *PracticeArea* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *PracticeArea* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The name of the *PracticeArea* */
	name?: string | null;
	/** The practice area category associated with the *PracticeArea* */
	category?: string | null;
	/** The code of the *PracticeArea* */
	code?: string | null;
};

export type ClioRateTable = ClioRateTableBase & {
	/** RateTableCategory */
	categories?: Array<ClioRateTableCategoryBase> | null;
	/** Currency */
	currency?: ClioCurrencyBase | null;
};

export type ClioRateTableAssignment = ClioRateTableAssignmentBase &
	Record<string, ClioJsonValue>;

export type ClioRateTableAssignmentList = {
	/** RateTableAssignment List Response */
	data?: Array<ClioRateTableAssignment> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioRateTableAssignmentBase = {
	/** Unique identifier for the *RateTableAssignment* */
	id?: number | null;
	/** ETag for the *RateTableAssignment* */
	etag?: string | null;
	/** The unique identifier of the rate table assigned to the Matter or Contact */
	rate_table_id?: number | null;
	/** The unique identifier of the rate table category assigned to the Matter or Contact */
	rate_table_category_id?: number | null;
	/** The name of the rate table assigned to the Matter or Contact */
	rate_table_name?: string | null;
	/** The name of the rate table category assigned to the Matter or Contact */
	rate_table_category_name?: string | null;
	/** The unique identifier of the Matter or Contact the rate table assignment belongs to */
	assignable_id?: number | null;
	/** The type of record the rate table assignment belongs to. Can be either "Matter" or "Contact" */
	assignable_type?: string | null;
	/** The time the *RateTableAssignment* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *RateTableAssignment* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioRateTableCategory = ClioRateTableCategoryBase &
	Record<string, ClioJsonValue>;

export type ClioRateTableCategoryShow = {
	data?: ClioRateTableCategory | null;
};

export type ClioRateTableCategoryBase = {
	/** Unique identifier for the *RateTableCategory* */
	id?: number | null;
	/** ETag for the *RateTableCategory* */
	etag?: string | null;
	/** The name of the rate table category */
	name?: string | null;
	/** The position of the category within its rate table, used for display ordering */
	position?: number | null;
	/** The time the *RateTableCategory* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *RateTableCategory* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioRateTableRate = ClioRateTableRateBase & {
	/** RateTable */
	rate_table?: ClioRateTableBase | null;
	/** RateTableCategory */
	rate_table_category?: ClioRateTableCategoryBase | null;
	/** User */
	created_by_user?: ClioUserBase | null;
};

export type ClioRateTableRateList = {
	/** RateTableRate List Response */
	data?: Array<ClioRateTableRate> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioRateTableRateShow = {
	data?: ClioRateTableRate | null;
};

export type ClioRateTableRateBase = {
	/** Unique identifier for the *RateTableRate* */
	id?: number | null;
	/** ETag for the *RateTableRate* */
	etag?: string | null;
	/** The hourly rate, in the rate table's currency. Null when the timekeeper has no rate set on the table from this date */
	rate?: number | null;
	/** The date the rate starts */
	effective_from?: string | null;
	/** The last date the rate applies, the day before the next rate starts or the date the timekeeper leaves the table. Null when the rate has no end date */
	effective_until?: string | null;
	/** The time the *RateTableRate* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *RateTableRate* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The user or ad hoc group the rate is for: `id`, `etag`, `name`, and `type` (`User` or `Group`) */
	timekeeper?: Record<string, ClioJsonValue> | null;
	/** The unique identifier of the rate table category the rate is in */
	rate_table_category_id?: number | null;
};

export type ClioRateTableTimekeeper = ClioRateTableTimekeeperBase & {
	/** RateTable */
	rate_table?: ClioRateTableBase | null;
	/** User */
	created_by_user?: ClioUserBase | null;
};

export type ClioRateTableTimekeeperRateAdjustment =
	ClioRateTableTimekeeperRateAdjustmentBase & Record<string, ClioJsonValue>;

export type ClioRateTableTimekeeperRateAdjustmentShow = {
	data?: ClioRateTableTimekeeperRateAdjustment | null;
};

export type ClioRateTableTimekeeperRateAdjustmentBase = {
	/** The number of rates saved */
	adjusted_count?: number | null;
	/** The timekeepers whose rates were adjusted, each as `{id, type}` where `type` is `User` or `Group` */
	adjusted_timekeepers?: Array<Record<string, ClioJsonValue>> | null;
	/** The timekeepers left unchanged because a later batch failed, each as `{id, type}`. Retry only these; the adjusted timekeepers are already saved */
	remaining_timekeepers?: Array<Record<string, ClioJsonValue>> | null;
	/** The timekeepers on the rate table whose rates are all unset, so nothing was adjusted for them, each as `{id, type}` */
	skipped_timekeepers?: Array<Record<string, ClioJsonValue>> | null;
};

export type ClioRateTableTimekeeperList = {
	/** RateTableTimekeeper List Response */
	data?: Array<ClioRateTableTimekeeper> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioRateTableTimekeeperShow = {
	data?: ClioRateTableTimekeeper | null;
};

export type ClioRateTableTimekeeperBase = {
	/** ETag for the *RateTableTimekeeper* */
	etag?: string | null;
	/** The unique identifier of the rate table the timekeeper was added to */
	rate_table_id?: number | null;
	/** When adding a timekeeper, the date their blank rates start on the rate table. When listing timekeepers, the date the list is for */
	as_of_date?: string | null;
	/** Whether the timekeeper is a User or a Group, the same as `timekeeper.type` */
	type?: string | null;
	/** The user or ad hoc group: `id`, `etag`, `name`, and `type` (`User` or `Group`) */
	timekeeper?: Record<string, ClioJsonValue> | null;
};

export type ClioRateTableList = {
	/** RateTable List Response */
	data?: Array<ClioRateTable> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioRateTableShow = {
	data?: ClioRateTable | null;
};

export type ClioRateTableBase = {
	/** Unique identifier for the *RateTable* */
	id?: number | null;
	/** ETag for the *RateTable* */
	etag?: string | null;
	/** The name of the rate table */
	name?: string | null;
	/** A detailed description of the rate table */
	description?: string | null;
	/** The ID of the currency the rate table's rates are denominated in */
	currency_id?: number | null;
	/** The status of the rate table. One of "active", "archived" or "draft" */
	status?: string | null;
	/** The time the *RateTable* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *RateTable* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioRelatedContacts = ClioRelatedContactsBase & {
	/** Avatar */
	avatar?: ClioAvatarBase | null;
	/** Contact */
	company?: ClioContactBase | null;
	/** Address */
	primary_address?: ClioAddressBase | null;
	/** WebSite */
	primary_web_site?: ClioWebSiteBase | null;
	/** Address */
	secondary_address?: ClioAddressBase | null;
	/** WebSite */
	secondary_web_site?: ClioWebSiteBase | null;
	/** Address */
	addresses?: Array<ClioAddressBase> | null;
	/** CustomFieldValue */
	custom_field_values?: Array<ClioCustomFieldValueBase> | null;
	/** EmailAddress */
	email_addresses?: Array<ClioEmailAddressBase> | null;
	/** PhoneNumber */
	phone_numbers?: Array<ClioPhoneNumberBase> | null;
	/** WebSite */
	web_sites?: Array<ClioWebSiteBase> | null;
	/** Relationship */
	relationship?: ClioRelationshipBase | null;
};

export type ClioRelatedContactsList = {
	/** RelatedContacts List Response */
	data?: Array<ClioRelatedContacts> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioRelatedContactsBase = {
	/** Unique identifier for the *RelatedContacts* */
	id?: number | null;
	/** The id of the *RelatedContacts* */
	contact_id?: number | null;
	/** The full name of the *RelatedContacts* */
	name?: string | null;
	/** First name of the Person */
	first_name?: string | null;
	/** Middle name of the Person */
	middle_name?: string | null;
	/** Last name of the Person */
	last_name?: string | null;
	/** The type of the *RelatedContacts* */
	type?: string | null;
	/** The time the *RelatedContacts* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *RelatedContacts* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The prefix of the *RelatedContacts* (Mr, Mrs, etc) */
	prefix?: string | null;
	/** The designated title of the *RelatedContacts* */
	title?: string | null;
	/** The initials of the *RelatedContacts* */
	initials?: string | null;
	/** Whether or not the RelatedContacts is also the client of the matter */
	is_matter_client?: boolean | null;
	/** The primary email address of related contact */
	primary_email_address?: string | null;
	/** The primary phone number of related contact */
	primary_phone_number?: string | null;
	/** The client connect ID of the contacts associated user */
	client_connect_user_id?: number | null;
};

export type ClioRelationship = ClioRelationshipBase & {
	/** Matter */
	matter?: ClioMatterBase | null;
	/** Contact */
	contact?: ClioContactBase | null;
};

export type ClioRelationshipList = {
	/** Relationship List Response */
	data?: Array<ClioRelationship> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioRelationshipShow = {
	data?: ClioRelationship | null;
};

export type ClioRelationshipBase = {
	/** Unique identifier for the *Relationship* */
	id?: number | null;
	/** ETag for the *Relationship* */
	etag?: string | null;
	/** A detailed description of the *Relationship* */
	description?: string | null;
	/** The time the *Relationship* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Relationship* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioReminder = ClioReminderBase & {
	/** NotificationMethod */
	notification_method?: ClioNotificationMethodBase | null;
	/** PolymorphicObject */
	subject?: ClioPolymorphicObjectBase | null;
};

export type ClioReminderTemplateBase = {
	/** Unique identifier for the *ReminderTemplate* */
	id?: number | null;
	/** ETag for the *ReminderTemplate* */
	etag?: string | null;
	/** The time in minutes to remind user before the subject. */
	duration?: number | null;
	/** The type of method to be notified by */
	notification_type?: string | null;
	/** The time the *ReminderTemplate* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *ReminderTemplate* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioReminderList = {
	/** Reminder List Response */
	data?: Array<ClioReminder> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioReminderShow = {
	data?: ClioReminder | null;
};

export type ClioReminderBase = {
	/** Unique identifier for the *Reminder* */
	id?: number | null;
	/** ETag for the *Reminder* */
	etag?: string | null;
	/** Time in minutes to remind user before the subject */
	duration?: number | null;
	/** The time the *Reminder* will be delivered (as a ISO-8601 timestamp) */
	next_delivery_at?: string | null;
	/** The current state of the *Reminder* */
	state?: string | null;
	/** The time the *Reminder* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Reminder* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioReport = ClioReportBase & Record<string, ClioJsonValue>;

export type ClioReportPreset = ClioReportPresetBase & {
	/** ReportSchedule */
	report_schedule?: ClioReportScheduleBase | null;
};

export type ClioReportPresetList = {
	/** ReportPreset List Response */
	data?: Array<ClioReportPreset> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioReportPresetShow = {
	data?: ClioReportPreset | null;
};

export type ClioReportPresetBase = {
	/** Unique identifier for the *ReportPreset* */
	id?: number | null;
	/** ETag for the *ReportPreset* */
	etag?: string | null;
	/** A specified name for the report preset */
	name?: string | null;
	/** The kind of report the preset generates */
	kind?: string | null;
	/** The format of the report the preset generates */
	format?: string | null;
	/** The time of the last generated report from this preset (as a ISO-8601 timestamp) */
	last_generated_at?: string | null;
	/** The time the *ReportPreset* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *ReportPreset* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The category of the report the preset generates */
	category?: string | null;
	/** The report options parameters */
	options?: string | null;
	/** Whether the preset is currently disabled for the account (true when the preset's report kind is no longer available, e.g. after the trust compliance migration) */
	disabled?: boolean | null;
	/** A token indicating why the preset is disabled, or null when the preset is available. Possible values are "trust_compliance_enabled" (post-trust-compliance migration) and "legal_aid_account" (US legal-aid accounts). */
	disabled_reason?: string | null;
};

export type ClioReportSchedule = ClioReportScheduleBase &
	Record<string, ClioJsonValue>;

export type ClioReportScheduleList = {
	/** ReportSchedule List Response */
	data?: Array<ClioReportSchedule> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioReportScheduleShow = {
	data?: ClioReportSchedule | null;
};

export type ClioReportScheduleBase = {
	/** Unique identifier for the *ReportSchedule* */
	id?: number | null;
	/** ETag for the *ReportSchedule* */
	etag?: string | null;
	/** What time the Report Schedule is run */
	time_of_day?: string | null;
	/** How often the Report Schedule is run */
	frequency?: string | null;
	/** If the frequency is weekly, which days of the week the Report Schedule is run. Values are 0 to 6, representing Sunday to Saturday. */
	days_of_week?: Array<number> | null;
	/** If the frequency is monthly, which day of the month the Report Schedule is run. 32 is used to represent the last day of the month. */
	day_of_month?: number | null;
	/** The status of the Report Schedule */
	status?: string | null;
	/** When the status of the Report Schedule was last updated */
	status_updated_at?: string | null;
	/** The next time the Report Schedule should run */
	next_scheduled_date?: string | null;
	/** Used in conjunction with `time_of_day` to determine when the Report Schedule should run */
	time_zone?: string | null;
	/** The unique identifier of the Report Preset to use when generating the scheduled report */
	report_preset_id?: number | null;
	/** The time the *ReportSchedule* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *ReportSchedule* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** If the frequency is monthly, how many months between each run of the Report Schedule */
	every_no_of_months?: number | null;
	/** The date the Report Schedule will become enabled (a ISO-8601 date) */
	effective_from?: string | null;
};

export type ClioReportList = {
	/** Report List Response */
	data?: Array<ClioReport> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioReportShow = {
	data?: ClioReport | null;
};

export type ClioReportBase = {
	/** Unique identifier for the *Report* */
	id?: number | null;
	/** ETag for the *Report* */
	etag?: string | null;
	/** A specified name for the report */
	name?: string | null;
	/** The current state of the report */
	state?: string | null;
	/** The kind of report to generate */
	kind?: string | null;
	/** The requested format of the report */
	format?: string | null;
	/** The integer percentage of how complete the report is. */
	progress?: number | null;
	/** The time the *Report* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Report* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The category of the report */
	category?: string | null;
	/** The source of the report */
	source?: string | null;
};

export type ClioSafeCustodyPacket = ClioSafeCustodyPacketBase & {
	/** Contact */
	contact?: ClioSafeCustodyPacketContactBase | null;
	/** SafeCustodyPacketLocation */
	location?: ClioSafeCustodyPacketSafeCustodyPacketLocationBase | null;
};

export type ClioSafeCustodyPacketLocation = ClioSafeCustodyPacketLocationBase &
	Record<string, ClioJsonValue>;

export type ClioSafeCustodyPacketLocationList = {
	/** SafeCustodyPacketLocation List Response */
	data?: Array<ClioSafeCustodyPacketLocation> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioSafeCustodyPacketLocationShow = {
	data?: ClioSafeCustodyPacketLocation | null;
};

export type ClioSafeCustodyPacketLocationBase = {
	/** The time the *SafeCustodyPacketLocation* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** ETag for the *SafeCustodyPacketLocation* */
	etag?: string | null;
	/** Unique identifier for the *SafeCustodyPacketLocation* */
	id?: number | null;
	/** The name of the *SafeCustodyPacketLocation* */
	name?: string | null;
	/** The time the *SafeCustodyPacketLocation* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioSafeCustodyPacketContactBase = {
	/** Unique identifier for the *Contact* */
	id?: number | null;
	/** The full name of the *Contact* */
	name?: string | null;
};

export type ClioSafeCustodyPacketList = {
	/** SafeCustodyPacket List Response */
	data?: Array<ClioSafeCustodyPacket> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioSafeCustodyPacketSafeCustodyPacketLocationBase = {
	/** The name of the *SafeCustodyPacketLocation* */
	name?: string | null;
};

export type ClioSafeCustodyPacketShow = {
	data?: ClioSafeCustodyPacket | null;
};

export type ClioSafeCustodyPacketBase = {
	/** The time the *SafeCustodyPacket* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The date the *SafeCustodyPacket* was created (as an ISO-8601 date) */
	created_on?: string | null;
	/** An optional secondary identifier for the *SafeCustodyPacket*, shown alongside its system-assigned number */
	custom_number?: string | null;
	/** Free-text description of the *SafeCustodyPacket* */
	description?: string | null;
	/** ETag for the *SafeCustodyPacket* */
	etag?: string | null;
	/** Unique identifier for the *SafeCustodyPacket* */
	id?: number | null;
	/** The unique, system-assigned number for the *SafeCustodyPacket* within the account */
	number?: string | null;
	/** The time the *SafeCustodyPacket* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioSafeCustodyRecord = ClioSafeCustodyRecordBase & {
	/** SafeCustodyPacket */
	packet?: ClioSafeCustodyRecordSafeCustodyPacketBase | null;
};

export type ClioSafeCustodyRecordState = ClioSafeCustodyRecordStateBase &
	Record<string, ClioJsonValue>;

export type ClioSafeCustodyRecordStateShow = {
	data?: ClioSafeCustodyRecordState | null;
};

export type ClioSafeCustodyRecordStateBase = {
	/** The time the *SafeCustodyRecordState* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The date shown on the physical document itself (as an ISO-8601 date) */
	date?: string | null;
	/** ETag for the *SafeCustodyRecordState* */
	etag?: string | null;
	/** Unique identifier for the *SafeCustodyRecordState* */
	id?: number | null;
	/** The reason recorded against the custody state change */
	reason?: string | null;
	/** The current custody state of the record (held, temporarily_removed or removed) */
	state?: string | null;
	/** The time the *SafeCustodyRecordState* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioSafeCustodyRecordList = {
	/** SafeCustodyRecord List Response */
	data?: Array<ClioSafeCustodyRecord> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioSafeCustodyRecordSafeCustodyPacketBase = {
	/** Unique identifier for the *SafeCustodyPacket* */
	id?: number | null;
};

export type ClioSafeCustodyRecordShow = {
	data?: ClioSafeCustodyRecord | null;
};

export type ClioSafeCustodyRecordBase = {
	/** The time the *SafeCustodyRecord* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The date shown on the physical document itself (as an ISO-8601 date) */
	date?: string | null;
	/** Free-text description of the *SafeCustodyRecord* */
	description?: string | null;
	/** The human-readable type of the physical document */
	document_type_name?: string | null;
	/** ETag for the *SafeCustodyRecord* */
	etag?: string | null;
	/** Unique identifier for the *SafeCustodyRecord* */
	id?: number | null;
	/** The date the document was received or stored (as an ISO-8601 date) */
	stored_on?: string | null;
	/** The title of the *SafeCustodyRecord* */
	title?: string | null;
	/** The time the *SafeCustodyRecord* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioServiceType = ClioServiceTypeBase &
	Record<string, ClioJsonValue>;

export type ClioServiceTypeList = {
	/** ServiceType List Response */
	data?: Array<ClioServiceType> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioServiceTypeShow = {
	data?: ClioServiceType | null;
};

export type ClioServiceTypeBase = {
	/** Unique identifier for the *ServiceType* */
	id?: number | null;
	/** ETag for the *ServiceType* */
	etag?: string | null;
	/** The time the *ServiceType* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *ServiceType* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** Server ID */
	system_id?: number | null;
	/** A detailed description of the *ServiceType* */
	description?: string | null;
	/** Whether *ServiceType* is default for the current user */
	default?: boolean | null;
};

export type ClioSplitInvoicePayerBase = {
	/** Unique identifier for the *SplitInvoicePayer* */
	id?: number | null;
	/** The ID of the payer for the split invoice. */
	contact_id?: number | null;
	/** The ID of the Matter that has split invoicing enabled. */
	matter_id?: number | null;
	/** Boolean to indicate if the sent bills should include bill recipients by default. */
	send_to_bill_recipients?: boolean | null;
	/** The percentage of the bill that the payer is responsible for. */
	split_portion?: number | null;
	/** ETag for the *SplitInvoicePayer* */
	etag?: string | null;
	/** The time the *SplitInvoicePayer* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *SplitInvoicePayer* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioSplitInvoiceBase = {
	/** Unique identifier for the *SplitInvoice* */
	id?: number | null;
	/** The ID of the bill that was split. */
	bill_id?: number | null;
	/** Display numbers of all invoices split with this one. */
	linked_invoices_display_numbers?: Array<string> | null;
	/** IDs of all invoices split with this one. */
	linked_invoices_ids?: Array<number> | null;
	/** UUID to determine which invoices are split together. */
	split_connection_id?: string | null;
	/** The percentage of the bill that the payer is responsible for. */
	split_portion?: number | null;
	/** ETag for the *SplitInvoice* */
	etag?: string | null;
	/** The time the *SplitInvoice* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *SplitInvoice* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioTask = ClioTaskBase & {
	/** Activity */
	time_entries?: Array<ClioActivityBase> | null;
	/** TaskType */
	task_type?: ClioTaskTypeBase | null;
	/** User */
	assigner?: ClioUserBase | null;
	/** Matter */
	matter?: ClioMatterBase | null;
	/** Participant */
	assignee?: ClioParticipant | null;
	/** Participant */
	assignees?: Array<ClioParticipant> | null;
	/** Group */
	assigned_group?: ClioGroupBase | null;
	/** Reminder */
	reminders?: Array<ClioReminderBase> | null;
};

export type ClioTaskTemplate = ClioTaskTemplateBase & {
	/** CascadingTaskTemplate */
	cascading_source?: ClioCascadingTaskTemplateBase | null;
	/** User */
	assignee?: ClioUserBase | null;
	/** TaskTemplateList */
	task_template_list?: ClioTaskTemplateListBase | null;
	/** TaskType */
	task_type?: ClioTaskTypeBase | null;
	/** User */
	template_creator?: ClioUserBase | null;
	/** ReminderTemplate */
	reminder_templates?: Array<ClioReminderTemplateBase> | null;
};

export type ClioTaskTemplateList = ClioTaskTemplateListBase & {
	/** PracticeArea */
	practice_area?: ClioPracticeAreaBase | null;
	/** User */
	creator?: ClioUserBase | null;
};

export type ClioTaskTemplateListInstaceBase = {
	/** Unique identifier for the *TaskTemplateListInstace* */
	id?: number | null;
	/** ETag for the *TaskTemplateListInstace* */
	etag?: string | null;
	/** The time the *TaskTemplateListInstace* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *TaskTemplateListInstace* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioTaskTemplateListList = {
	/** TaskTemplateList List Response */
	data?: Array<ClioTaskTemplateList> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioTaskTemplateListShow = {
	data?: ClioTaskTemplateList | null;
};

export type ClioTaskTemplateListBase = {
	/** The time the *TaskTemplateList* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** A detailed description of the *TaskTemplateList* */
	description?: string | null;
	/** Unique identifier for the *TaskTemplateList* */
	id?: number | null;
	/** ETag for the *TaskTemplateList* */
	etag?: string | null;
	/** The name of the *TaskTemplateList* */
	name?: string | null;
	/** How many task templates exist as an association to the *TaskTemplateList* */
	templates_count?: number | null;
	/** The time the *TaskTemplateList* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioTaskTemplateListResponse = {
	/** TaskTemplate List Response */
	data?: Array<ClioTaskTemplate> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioTaskTemplateShow = {
	data?: ClioTaskTemplate | null;
};

export type ClioTaskTemplateBase = {
	/** Unique identifier for the *TaskTemplate* */
	id?: number | null;
	/** ETag for the *TaskTemplate* */
	etag?: string | null;
	/** The name of the *TaskTemplate* */
	name?: string | null;
	/** The text body of the *TaskTemplate*. This TaskTemplate supports rich text when setting the field `detail_text_type` to `rich_text`. With supported tags such as `<a>`, `<b>`, `<br>`, `<div>`, `<em>`, `<i>` `<li>`, `<ol>`, `<p>`, `<s>`, `<strong>`, `<u>` and `<ul>`. This TaskTemplate also supports… */
	description?: string | null;
	/** The type of text in the description field. */
	description_text_type?: string | null;
	/** *TaskTemplate* priority */
	priority?: string | null;
	/** Whether the *TaskTemplate* is private. */
	private?: boolean | null;
	/** The time the *TaskTemplate* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *TaskTemplate* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioTaskType = ClioTaskTypeBase & Record<string, ClioJsonValue>;

export type ClioTaskTypeList = {
	/** TaskType List Response */
	data?: Array<ClioTaskType> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioTaskTypeShow = {
	data?: ClioTaskType | null;
};

export type ClioTaskTypeBase = {
	/** Unique identifier for the *TaskType* */
	id?: number | null;
	/** ETag for the *TaskType* */
	etag?: string | null;
	/** The name of the *TaskType* */
	name?: string | null;
	/** The time the *TaskType* was deleted (as a ISO-8601 timestamp) */
	deleted_at?: string | null;
	/** The time the *TaskType* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *TaskType* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioTaskList = {
	/** Task List Response */
	data?: Array<ClioTask> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioTaskShow = {
	data?: ClioTask | null;
};

export type ClioTaskBase = {
	/** Unique identifier for the *Task* */
	id?: number | null;
	/** ETag for the *Task* */
	etag?: string | null;
	/** The name of the *Task* */
	name?: string | null;
	/** Status of the *Task*. (Note that users without advanced tasks can only have either complete or pending) */
	status?: string | null;
	/** A detailed description of the *Task*. This Task supports rich text when setting the field `description_text_type` to `rich_text`. With supported tags such as `<a>`, `<b>`, `<br>`, `<div>`, `<em>`, `<i>` `<li>`, `<ol>`, `<p>`, `<s>`, `<strong>`, `<u>` and `<ul>`. This Task also supports… */
	description?: string | null;
	/** The text type of the *Task* */
	description_text_type?: string | null;
	/** The priority of the *Task* */
	priority?: string | null;
	/** The date the *Task* is due (as a ISO-8601 date) */
	due_at?: string | null;
	/** The permission of the *Task* */
	permission?: string | null;
	/** The time the *Task* was completed (as a ISO-8601 timestamp) */
	completed_at?: string | null;
	/** Whether to notify the assigner of the task's completion */
	notify_completion?: boolean | null;
	/** Whether the task is a statute of limitations */
	statute_of_limitations?: boolean | null;
	/** Time the *Task* should take to complete */
	time_estimated?: number | null;
	/** The time the *Task* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Task* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The id of the group the *Task* is assigned to, if it is assigned to a group */
	assigned_group_id?: number | null;
	/** The number of time entries associated with this task */
	time_entries_count?: number | null;
};

export type ClioTaxRateConfiguration = ClioTaxRateConfigurationBase &
	Record<string, ClioJsonValue>;

export type ClioTaxRateConfigurationList = {
	/** TaxRateConfiguration List Response */
	data?: Array<ClioTaxRateConfiguration> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioTaxRateConfigurationShow = {
	data?: ClioTaxRateConfiguration | null;
};

export type ClioTaxRateConfigurationBase = {
	/** Unique identifier for the *TaxRateConfiguration* */
	id?: number | null;
	/** ETag for the *TaxRateConfiguration* */
	etag?: string | null;
	/** The human-readable name of the *TaxRateConfiguration* (e.g. HST, GST, VAT) */
	name?: string | null;
	/** The tax rate as a decimal between -1 and 1 (e.g. `0.13` for 13%) */
	rate?: number | null;
	/** The tax rate expressed as a percentage number (e.g. `13` for 13%) */
	rate_as_percentage?: number | null;
	/** The tax rate formatted for display as a percentage string (e.g. `13%`) */
	formatted_rate_as_percentage?: string | null;
	/** The country this *TaxRateConfiguration* applies to */
	country?: string | null;
	/** The region (state/province) this *TaxRateConfiguration* applies to, if any */
	region?: string | null;
	/** Whether this *TaxRateConfiguration* is a system-managed entry (e.g. `Do not apply tax`, `Tax exempt`). System entries cannot be modified or deleted. */
	is_system?: boolean | null;
	/** Whether this *TaxRateConfiguration* is active (not soft-deleted) */
	active?: boolean | null;
	/** The time the *TaxRateConfiguration* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *TaxRateConfiguration* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioTaxSettingBase = {
	/** The unique identifier of the tax rate configuration associated with the tax setting */
	tax_rate_configuration_id?: number | null;
	/** The name of the tax rate configuration */
	tax_rate_configuration_name?: string | null;
	/** The rate of the tax rate configuration */
	tax_rate_configuration_rate?: number | null;
	/** The formatted rate of the tax rate configuration as a percentage */
	tax_rate_configuration_formatted_rate?: string | null;
	/** The order in which this tax setting should be applied */
	order?: number | null;
	/** The rule that the tax setting should be applied in */
	rule?: string | null;
};

export type ClioTextSnippet = ClioTextSnippetBase &
	Record<string, ClioJsonValue>;

export type ClioTextSnippetList = {
	/** TextSnippet List Response */
	data?: Array<ClioTextSnippet> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioTextSnippetShow = {
	data?: ClioTextSnippet | null;
};

export type ClioTextSnippetBase = {
	/** Unique identifier for the *TextSnippet* */
	id?: number | null;
	/** ETag for the *TextSnippet* */
	etag?: string | null;
	/** The time the *TextSnippet* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *TextSnippet* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The abbreviation that should be expanded */
	snippet?: string | null;
	/** The phrase the abbreviation should be expanded to */
	phrase?: string | null;
	/** Whether the *TextSnippet* abbreviation requires a space after it has been entered to expand to a phrase */
	whole_word?: boolean | null;
};

export type ClioTimer = ClioTimerBase & {
	/** Activity */
	activity?: ClioActivityBase | null;
};

export type ClioTimerShow = {
	data?: ClioTimer | null;
};

export type ClioTimerBase = {
	/** Unique identifier for the *Timer* */
	id?: number | null;
	/** ETag for the *Timer* */
	etag?: string | null;
	/** The time the *Timer* was started (as ISO-8601 timestamp) */
	start_time?: string | null;
	/** How much time has elapsed, in hours, since the timer was started */
	elapsed_time?: number | null;
	/** The time the *Timer* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Timer* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioTrustLineItem = ClioTrustLineItemBase & {
	/** Bill */
	bill?: ClioBillBase | null;
	/** Matter */
	matter?: ClioMatterBase | null;
	/** Contact */
	client?: ClioContactBase | null;
};

export type ClioTrustLineItemList = {
	/** TrustLineItem List Response */
	data?: Array<ClioTrustLineItem> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioTrustLineItemShow = {
	data?: ClioTrustLineItem | null;
};

export type ClioTrustLineItemBase = {
	/** Unique identifier for the *TrustLineItem* */
	id?: number | null;
	/** ETag for the *TrustLineItem* */
	etag?: string | null;
	/** The date of the *TrustLineItem* (as a ISO-8601 date) */
	date?: string | null;
	/** The total amount for the *TrustLineItem* */
	total?: number | null;
	/** Note for the *TrustLineItem* */
	note?: string | null;
	/** The time the *TrustLineItem* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *TrustLineItem* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioTrustRequest = ClioTrustRequestBase &
	Record<string, ClioJsonValue>;

export type ClioTrustRequestShow = {
	data?: ClioTrustRequest | null;
};

export type ClioTrustRequestBase = {
	/** Unique identifier for the *TrustRequest* */
	id?: number | null;
	/** ETag for the *TrustRequest* */
	etag?: string | null;
	/** The time the *TrustRequest* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *TrustRequest* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioUnredactedParticipantBase = Record<string, ClioJsonValue>;

export type ClioUser = ClioUserBase & {
	/** ActivityDescription */
	default_activity_description?: ClioActivityDescriptionBase | null;
	/** NotificationMethod */
	notification_methods?: Array<ClioNotificationMethodBase> | null;
	/** Account */
	account?: ClioAccountBase | null;
	/** Avatar */
	avatar?: ClioAvatarBase | null;
	/** Contact */
	contact?: ClioContactBase | null;
	/** JobTitle */
	job_title?: ClioJobTitleBase | null;
	/** Group */
	groups?: Array<ClioGroupBase> | null;
};

export type ClioUserList = {
	/** User List Response */
	data?: Array<ClioUser> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioUserShow = {
	data?: ClioUser | null;
};

export type ClioUserBase = {
	/** Whether the *User* is the owner of the account */
	account_owner?: boolean | null;
	/** Whether the *User* is a Clio Connect user */
	clio_connect?: boolean | null;
	/** Whether the *User* is a default attendee for court rules events */
	court_rules_default_attendee?: boolean | null;
	/** The time the *User* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** Default calendar id for *User*. */
	default_calendar_id?: number | null;
	/** The email of the *User* */
	email?: string | null;
	/** Whether the *User* is allowed to log in */
	enabled?: boolean | null;
	/** ETag for the *User* */
	etag?: string | null;
	/** The first name of the *User* */
	first_name?: string | null;
	/** Unique identifier for the *User* */
	id?: number | null;
	/** The initials of the *User* */
	initials?: string | null;
	/** The last name of the *User* */
	last_name?: string | null;
	/** The full name of the *User* */
	name?: string | null;
	/** The primary phone number for the *User*. */
	phone_number?: string | null;
	/** Default user activity rate for *User*. */
	rate?: number | null;
	/** An array of roles assigned to this *User* */
	roles?: Array<string> | null;
	/** The subscription type of the *User* */
	subscription_type?: string | null;
	/** The selected time zone of the *User* */
	time_zone?: string | null;
	/** The time the *User* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
	/** The locale of the *User* */
	locale?: string | null;
};

export type ClioUtbmsCode = ClioUtbmsCodeBase & Record<string, ClioJsonValue>;

export type ClioUtbmsCodeList = {
	/** UtbmsCode List Response */
	data?: Array<ClioUtbmsCode> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioUtbmsCodeShow = {
	data?: ClioUtbmsCode | null;
};

export type ClioUtbmsCodeBase = {
	/** Unique identifier for the *UtbmsCode* */
	id?: number | null;
	/** ETag for the *UtbmsCode* */
	etag?: string | null;
	/** The name of the *UtbmsCode* */
	name?: string | null;
	/** The UTBMS code for the *UtbmsCode* */
	code?: string | null;
	/** The UTBMS description for the *UtbmsCode* */
	description?: string | null;
	/** The type of the *UtbmsCode* */
	type?: string | null;
	/** Set id for the *UtbmsCode* */
	utbms_set_id?: number | null;
	/** The time the *UtbmsCode* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *UtbmsCode* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioUtbmsSet = ClioUtbmsSetBase & Record<string, ClioJsonValue>;

export type ClioUtbmsSetList = {
	/** UtbmsSet List Response */
	data?: Array<ClioUtbmsSet> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioUtbmsSetBase = {
	/** Unique identifier for the *UtbmsSet* */
	id?: number | null;
	/** ETag for the *UtbmsSet* */
	etag?: string | null;
	/** The name of the *UtbmsSet* */
	name?: string | null;
	/** Whether the *UtbmsSet* is enabled for the current account. */
	enabled?: boolean | null;
	/** The time the *UtbmsSet* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *UtbmsSet* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioWebSiteBase = {
	/** Unique identifier for the *WebSite* */
	id?: number | null;
	/** ETag for the *WebSite* */
	etag?: string | null;
	/** The address of the *WebSite* */
	address?: string | null;
	/** The type of *WebSite* it is */
	name?: string | null;
	/** Whether it is the default for this contact */
	default_web_site?: boolean | null;
	/** The time the *WebSite* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *WebSite* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioWebhook = ClioWebhookBase & {
	/** User */
	user?: ClioUserBase | null;
};

export type ClioWebhookList = {
	/** Webhook List Response */
	data?: Array<ClioWebhook> | null;
	/** Paging: follow `paging.next` (or pass its `page_token`) for the next page. */
	meta?: {
		paging?: {
			/** The previous page URL, when there is one. */
			previous?: string | null;
			/** The next page URL, when there is one. */
			next?: string | null;
		} | null;
		/** The number of records the list matched. */
		records?: number | null;
	} | null;
};

export type ClioWebhookShow = {
	data?: ClioWebhook | null;
};

export type ClioWebhookBase = {
	/** Unique identifier for the *Webhook* */
	id?: number | null;
	/** ETag for the *Webhook* */
	etag?: string | null;
	/** The `https` URL to send the data to when the events are triggered */
	url?: string | null;
	/** Fields to be included in the webhook request */
	fields?: string | null;
	/** A shared secret used to create a signature for the payload */
	shared_secret?: string | null;
	/** What kind of records the webhook is for */
	model?: string | null;
	/** The current status of the webhook. */
	status?: string | null;
	/** The events your webhook is subscribed to. */
	events?: Array<string> | null;
	/** The time webhook will expire (as a ISO-8601 timestamp) */
	expires_at?: string | null;
	/** The time the *Webhook* was created (as a ISO-8601 timestamp) */
	created_at?: string | null;
	/** The time the *Webhook* was last updated (as a ISO-8601 timestamp) */
	updated_at?: string | null;
};

export type ClioOperationInputs = {
	'activities.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			activity_description?: {
				/** The unique identifier for a single ActivityDescription associated with the Activity. Optional. Omit it to leave the activity description unset on create, or unchanged on update. To attach a UTBMS activity description, send `activity_description[utbms_activity_id]` and… */
				id?: number;
				/** The unique identifier for a single UtbmsTask associated with the Activity. Must be sent together with `activity_description[utbms_activity_id]` unless `activity_description[id]` is supplied. Required on a billable TimeEntry when the matter's `require_utbms_codes` is true, unless… */
				utbms_task_id?: number;
				/** The unique identifier for a single UtbmsActivity associated with the Activity. Required on a billable TimeEntry when the matter's `require_utbms_codes` is true, unless `activity_description[id]` references an existing UTBMS activity description. */
				utbms_activity_id?: number;
			};
			calendar_entry?: {
				/** The unique identifier for a single CalendarEntry associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			client_portal?: {
				/** The unique identifier for a single ClientPortal associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			communication?: {
				/** The unique identifier for a single Communication associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			contact_note?: {
				/** The unique identifier for a single Note associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** The date the Activity was performed. (Expects an ISO-8601 date). */
			date: string;
			expense_category?: {
				/** The unique identifier for a single ExpenseCategory associated with an Activity. Use the keyword `null` to specify no association. */
				id?: number;
			};
			/** The input tax on the vendor's bill for a HardCostEntry, stored apart from its cost. Send `price` as the amount before input tax. Clio stores the value as sent and does not calculate it. Ignored unless the HardCostEntry has `input_tax_settings`. Use the keyword `null` to remove the input tax,… */
			input_tax_amount?: number;
			/** Array of objects, with each object representing an input tax setting that can be applied to a hard cost expense entry with 'tax_rate_configuration_id', 'order', and 'rule' as the object properties. */
			input_tax_settings?: Array<{
				/** The unique identifier of the tax rate configuration associated with the input tax setting. */
				tax_rate_configuration_id: number;
				/** The order in which the input tax is applied. Up to two input taxes can be configured — order 1 is applied first, order 2 second. Whether the second compounds on the first depends on its 'rule'. */
				order: number;
				/** Controls how the input tax is applied. 'Pre' calculates it on the base amount; 'Post' compounds it on top of the preceding tax. The input tax with order 1 is always 'Pre'. */
				rule?: 'Pre' | 'Post';
			}>;
			matter?: {
				/** The unique identifier for a single Matter associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			matter_note?: {
				/** The unique identifier for a single Note associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Whether the non-billable *Activity* will be shown on the bill. */
			no_charge?: boolean;
			/** Whether or not this Activity is prevented from appearing as a line item in a bill. Only valid for non-billed TimeEntries, and with the exception of the Activity having no_charge set to true. */
			non_billable?: boolean;
			/** A custom note to describe what the Activity is for. */
			note?: string;
			/** For an ExpenseEntry, HardCostEntry, and SoftCostEntry, it is the expense amount. [Support Link for ExpenseEntry](https://help.clio.com/hc/articles/9289745356571-Expenses) [Support Link for HardCostEntry and… */
			price?: number;
			/** The field is applicable to TimeEntry, ExpenseEntry, and SoftCostEntry. **Version <= 4.0.3:** The number of hours the TimeEntry took. **Latest version:** The number of seconds the TimeEntry took. */
			quantity?: number;
			/** A check reference for a HardCostEntry. */
			reference?: string;
			/** Whether or not a timer should be started for this Activity. Only valid for non-FlatRate, non-billed TimeEntries. */
			start_timer?: boolean;
			task?: {
				/** The unique identifier for a single Task associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Whether the user entered the amount of a HardCostEntry inclusive (`true`) or exclusive (`false`) of input tax. Used only to show the amount the way it was entered; `price` always excludes input tax. Ignored unless the HardCostEntry has `input_tax_settings`. Requires an `input_tax_amount`. When… */
			tax_inclusive?: boolean;
			/** The option denoting whether primary tax, secondary tax, or both is applied to an expense entry. */
			tax_setting?: 'no_tax' | 'tax_1_only' | 'tax_2_only' | 'tax_1_and_tax_2';
			/** Array of objects, with each object representing a tax setting that is applied to an expense entry with 'tax_rate_configuration_id', 'order', and 'rule' as the object properties. */
			tax_settings?: Array<{
				/** The unique identifier of the tax rate configuration. */
				tax_rate_configuration_id: number;
				/** The order in which the tax setting should be applied. */
				order: number;
				/** The rule determining when the tax setting should be applied */
				rule?: 'Pre' | 'Post';
			}>;
			text_message_conversation?: {
				/** The unique identifier for a single TextMessageConversation associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** The type of the Activity. */
			type:
				| 'TimeEntry'
				| 'ExpenseEntry'
				| 'HardCostEntry'
				| 'SoftCostEntry'
				| 'FixedFee';
			user?: {
				/** The unique identifier for a single User associated with the Activity. Use the keyword `null` to specify no association. On creation, if no user is specified, it will default to the current user. If a TimeEntry is created by a Clio Connect user, the field is not editable. */
				id?: number;
			};
			utbms_expense?: {
				/** The unique identifier for a single UtbmsExpense associated with the Activity. Use `null` to specify no association. Required on a billable ExpenseEntry, HardCostEntry, or SoftCostEntry when the matter's `require_utbms_codes` is true. */
				id?: number;
			};
			vendor?: {
				/** The unique identifier for a single Contact associated with a HardCostEntry. Use the keyword `null` to specify no association. */
				id?: number;
			};
		};
	};
	'activities.delete': {
		/** The unique identifier for the Activity. */
		id: number;
	};
	'activities.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Activity. */
		id: number;
	};
	'activities.list': {
		/** The unique identifier for a single ActivityDescription. Use the keyword `null` to match those without a Activity. The list will be filtered to include only the Activity records with the matching property. */
		activity_description_id?: number;
		/** The unique identifier for a single CalendarEntry. Use the keyword `null` to match those without a Activity. The list will be filtered to include only the Activity records with the matching property. */
		calendar_entry_id?: number;
		/** The unique identifier for a single Communication. Use the keyword `null` to match those without a Activity. The list will be filtered to include only the Activity records with the matching property. */
		communication_id?: number;
		/** The unique identifier for a single Note. Use the keyword `null` to match those without a Activity. The list will be filtered to include only the Activity records with the matching property. */
		contact_note_id?: number;
		/** Filter Activity records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Filter Activity records to those whose `date` is on or before the date provided (Expects an ISO-8601 date). */
		end_date?: string;
		/** The unique identifier for a single ExpenseCategory. Use the keyword `null` to match those without a Activity. The list will be filtered to include only the Activity records with the matching property. */
		expense_category_id?: number;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Activity TimeEntry records to those that have a fixed fee, or not. */
		flat_rate?: boolean;
		/** The unique identifier for a single Grant. Use the keyword `null` to match those without a Activity. The list will be filtered to include only the Activity records with the matching property. */
		grant_id?: number;
		/** Filter Activity records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Activity records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. Use the keyword `null` to match those without a Activity. The list will be filtered to include only the Activity records with the matching property. */
		matter_id?: number;
		/** The unique identifier for a single Note. Use the keyword `null` to match those without a Activity. The list will be filtered to include only the Activity records with the matching property. */
		matter_note_id?: number;
		/** Only unaccounted for activities. */
		only_unaccounted_for?: boolean;
		/** Orders the Activity records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'display_number(asc)'
			| 'display_number(desc)'
			| 'user.name(asc)'
			| 'user.name(desc)'
			| 'price(asc)'
			| 'price(desc)'
			| 'total(asc)'
			| 'total(desc)'
			| 'type(asc)'
			| 'type(desc)'
			| 'date(asc)'
			| 'date(desc)'
			| 'note(asc)'
			| 'note(desc)'
			| 'updated_at(asc)'
			| 'updated_at(desc)'
			| 'vendor.name(asc)'
			| 'vendor.name(desc)'
			| 'expense_category.name(asc)'
			| 'expense_category.name(desc)'
			| 'activity_description.name(asc)'
			| 'activity_description.name(desc)'
			| 'non_billable(asc)'
			| 'non_billable(desc)'
			| 'non_billable_total(asc)'
			| 'non_billable_total(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for `note` matching a given string. */
		query?: string;
		/** The unique identifier for a single User. The keyword `null` is not valid for this field. The list will be filtered to include only the Activity records with the matching property. */
		responsible_attorney_id?: number;
		/** Filter Activity records to those whose `date` is on or after the date provided (Expects an ISO-8601 date). */
		start_date?: string;
		/** Filter Activity records to those that are draft, billed, unbilled or non-billable. */
		status?:
			| 'billed'
			| 'draft'
			| 'unbilled'
			| 'non_billable'
			| 'billable'
			| 'written_off';
		/** The unique identifier for a single Task. Use the keyword `null` to match those without a Activity. The list will be filtered to include only the Activity records with the matching property. */
		task_id?: number;
		/** Filter Activity records to those of a specific type. */
		type?:
			| 'TimeEntry'
			| 'ExpenseEntry'
			| 'HardCostEntry'
			| 'SoftCostEntry'
			| 'FixedFee';
		/** Filter Activity records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
		/** The unique identifier for a single User. Use the keyword `null` to match those without a Activity. The list will be filtered to include only the Activity records with the matching property. */
		user_id?: number;
	};
	'activities.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Activity. */
		id: number;
		data: {
			activity_description?: {
				/** The unique identifier for a single ActivityDescription associated with the Activity. Optional. Omit it to leave the activity description unset on create, or unchanged on update. To attach a UTBMS activity description, send `activity_description[utbms_activity_id]` and… */
				id?: number;
				/** The unique identifier for a single UtbmsTask associated with the Activity. Must be sent together with `activity_description[utbms_activity_id]` unless `activity_description[id]` is supplied. Required on a billable TimeEntry when the matter's `require_utbms_codes` is true, unless… */
				utbms_task_id?: number;
				/** The unique identifier for a single UtbmsActivity associated with the Activity. Required on a billable TimeEntry when the matter's `require_utbms_codes` is true, unless `activity_description[id]` references an existing UTBMS activity description. */
				utbms_activity_id?: number;
			};
			calendar_entry?: {
				/** The unique identifier for a single CalendarEntry associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			client_portal?: {
				/** The unique identifier for a single ClientPortal associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			communication?: {
				/** The unique identifier for a single Communication associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			contact_note?: {
				/** The unique identifier for a single Note associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** The date the Activity was performed. (Expects an ISO-8601 date). */
			date?: string;
			expense_category?: {
				/** The unique identifier for a single ExpenseCategory associated with an Activity. Use the keyword `null` to specify no association. */
				id?: number;
			};
			/** The input tax on the vendor's bill for a HardCostEntry, stored apart from its cost. Send `price` as the amount before input tax. Clio stores the value as sent and does not calculate it. Ignored unless the HardCostEntry has `input_tax_settings`. Use the keyword `null` to remove the input tax,… */
			input_tax_amount?: number;
			/** Array of objects, with each object representing an input tax setting that can be applied to a hard cost expense entry with 'tax_rate_configuration_id', 'order', and 'rule' as the object properties. */
			input_tax_settings?: Array<{
				/** The unique identifier of the tax rate configuration associated with the input tax setting. */
				tax_rate_configuration_id?: number;
				/** The order in which the input tax is applied. Up to two input taxes can be configured — order 1 is applied first, order 2 second. Whether the second compounds on the first depends on its 'rule'. */
				order?: number;
				/** Controls how the input tax is applied. 'Pre' calculates it on the base amount; 'Post' compounds it on top of the preceding tax. The input tax with order 1 is always 'Pre'. */
				rule?: 'Pre' | 'Post';
			}>;
			matter?: {
				/** The unique identifier for a single Matter associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			matter_note?: {
				/** The unique identifier for a single Note associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Whether the non-billable *Activity* will be shown on the bill. */
			no_charge?: boolean;
			/** Whether or not this Activity is prevented from appearing as a line item in a bill. Only valid for non-billed TimeEntries, and with the exception of the Activity having no_charge set to true. */
			non_billable?: boolean;
			/** A custom note to describe what the Activity is for. */
			note?: string;
			/** For an ExpenseEntry, HardCostEntry, and SoftCostEntry, it is the expense amount. [Support Link for ExpenseEntry](https://help.clio.com/hc/articles/9289745356571-Expenses) [Support Link for HardCostEntry and… */
			price?: number;
			/** The field is applicable to TimeEntry, ExpenseEntry, and SoftCostEntry. **Version <= 4.0.3:** The number of hours the TimeEntry took. **Latest version:** The number of seconds the TimeEntry took. */
			quantity?: number;
			/** A check reference for a HardCostEntry. */
			reference?: string;
			/** Whether or not a timer should be started for this Activity. Only valid for non-FlatRate, non-billed TimeEntries. */
			start_timer?: boolean;
			task?: {
				/** The unique identifier for a single Task associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Whether the user entered the amount of a HardCostEntry inclusive (`true`) or exclusive (`false`) of input tax. Used only to show the amount the way it was entered; `price` always excludes input tax. Ignored unless the HardCostEntry has `input_tax_settings`. Requires an `input_tax_amount`. When… */
			tax_inclusive?: boolean;
			/** The option denoting whether primary tax, secondary tax, or both is applied to an expense entry. */
			tax_setting?: 'no_tax' | 'tax_1_only' | 'tax_2_only' | 'tax_1_and_tax_2';
			/** Array of objects, with each object representing a tax setting that is applied to an expense entry with 'tax_rate_configuration_id', 'order', and 'rule' as the object properties. */
			tax_settings?: Array<{
				/** The unique identifier of the tax rate configuration. */
				tax_rate_configuration_id?: number;
				/** The order in which the tax setting should be applied. */
				order?: number;
				/** The rule determining when the tax setting should be applied */
				rule?: 'Pre' | 'Post';
			}>;
			text_message_conversation?: {
				/** The unique identifier for a single TextMessageConversation associated with the Activity. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** The type of the Activity. */
			type?:
				| 'TimeEntry'
				| 'ExpenseEntry'
				| 'HardCostEntry'
				| 'SoftCostEntry'
				| 'FixedFee';
			user?: {
				/** The unique identifier for a single User associated with the Activity. Use the keyword `null` to specify no association. On creation, if no user is specified, it will default to the current user. If a TimeEntry is created by a Clio Connect user, the field is not editable. */
				id?: number;
			};
			utbms_expense?: {
				/** The unique identifier for a single UtbmsExpense associated with the Activity. Use `null` to specify no association. Required on a billable ExpenseEntry, HardCostEntry, or SoftCostEntry when the matter's `require_utbms_codes` is true. */
				id?: number;
			};
			vendor?: {
				/** The unique identifier for a single Contact associated with a HardCostEntry. Use the keyword `null` to specify no association. */
				id?: number;
			};
		};
	};
	'activityDescriptions.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Whether the ActivityDescription applies in every billing currency. Only valid for 'User' rates; when true the currency is ignored. */
			all_currencies?: boolean;
			/** Currency of the ActivityDescription. */
			currency?: Record<string, ClioJsonValue>;
			/** Whether or not this should be the API User's default ActivityDescription. */
			default?: boolean;
			/** A predefined description that pre-fills the note when this ActivityDescription is selected on a time entry. */
			description?: string;
			groups?: Array<{
				/** The unique identifier for a single Group associated with the ActivityDescription. The keyword `null` is not valid for this field. */
				id?: number;
			}>;
			/** A detailed description of the ActivityDescription. */
			name: string;
			rate?: {
				/** The rate of the ActivityDescription. This is ignored for 'User' rates. */
				amount?: number;
				/** The non billable rate of the ActivityDescription. This is ignored for 'User' rates. */
				non_billable_amount?: number;
				/** What kind of rate it will be. */
				type?: 'User' | 'FlatRate' | 'Custom';
			};
			/** Whether or not co counsels on the account can see this ActivityDescription. */
			visible_to_co_counsel?: boolean;
		};
	};
	'activityDescriptions.delete': {
		/** The unique identifier for the ActivityDescription. */
		id: number;
	};
	'activityDescriptions.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ActivityDescription. */
		id: number;
	};
	'activityDescriptions.list': {
		/** Filter ActivityDescription records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter ActivityDescription records to those that have a fixed fee, or not. */
		flat_rate?: boolean;
		/** Filter ActivityDescription records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of ActivityDescription records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Matter id for rate calculation. */
		'rate_for[matter_id]'?: number;
		/** User id for rate calculation. If not provided, the user associated to the API request is assumed. */
		'rate_for[user_id]'?: number;
		/** Filter ActivityDescription records to those of a specific type. */
		type?: 'utbms' | 'clio';
		/** Filter ActivityDescription records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
		/** The unique identifier for a single User. The keyword `null` is not valid for this field. The list will be filtered to include only the ActivityDescription records with the matching property. */
		user_id?: number;
	};
	'activityDescriptions.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ActivityDescription. */
		id: number;
		data: {
			/** Whether the ActivityDescription applies in every billing currency. Only valid for 'User' rates; when true the currency is ignored. */
			all_currencies?: boolean;
			/** Currency of the ActivityDescription. */
			currency?: Record<string, ClioJsonValue>;
			/** Whether or not this should be the API User's default ActivityDescription. */
			default?: boolean;
			/** A predefined description that pre-fills the note when this ActivityDescription is selected on a time entry. */
			description?: string;
			groups?: Array<{
				/** The unique identifier for a single Group associated with the ActivityDescription. The keyword `null` is not valid for this field. */
				id?: number;
				/** A flag to determine if this Group should lose access to this ActivityDescription. */
				_deleted?: boolean;
			}>;
			/** A detailed description of the ActivityDescription. */
			name?: string;
			rate?: {
				/** The rate of the ActivityDescription. This is ignored for 'User' rates. */
				amount?: number;
				/** The non billable rate of the ActivityDescription. This is ignored for 'User' rates. */
				non_billable_amount?: number;
				/** What kind of rate it will be. */
				type?: 'User' | 'FlatRate' | 'Custom';
			};
			/** Whether or not co counsels on the account can see this ActivityDescription. */
			visible_to_co_counsel?: boolean;
		};
	};
	'activityRates.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The unique identifier for a single Contact associated with the ActivityRate. The keyword `null` is not valid for this field. */
			co_counsel_contact_id?: number;
			/** The unique identifier for a single Contact associated with the ActivityRate. The keyword `null` is not valid for this field. */
			contact_id?: number;
			/** Whether this is a fixed fee */
			flat_rate?: boolean;
			/** Monetary value of this rate. Either hourly value or fixed fee value */
			rate?: number;
		};
	};
	'activityRates.delete': {
		/** The unique identifier for the ActivityRate. */
		id: number;
	};
	'activityRates.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ActivityRate. */
		id: number;
	};
	'activityRates.list': {
		/** The unique identifier for a single Contact. The keyword `null` is not valid for this field. The list will be filtered to include only the ActivityRate records with the matching property. */
		co_counsel_contact_id?: number;
		/** The unique identifier for a single Contact. The keyword `null` is not valid for this field. The list will be filtered to include only the ActivityRate records with the matching property. */
		contact_id?: number;
		/** Filter ActivityRate records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter ActivityRate records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of ActivityRate records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter ActivityRate records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'activityRates.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ActivityRate. */
		id: number;
		data: {
			/** The unique identifier for a single Contact associated with the ActivityRate. The keyword `null` is not valid for this field. */
			co_counsel_contact_id?: number;
			/** The unique identifier for a single Contact associated with the ActivityRate. The keyword `null` is not valid for this field. */
			contact_id?: number;
			/** Whether this is a fixed fee */
			flat_rate?: boolean;
			/** Monetary value of this rate. Either hourly value or fixed fee value */
			rate?: number;
		};
	};
	'allocations.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Allocation. */
		id: number;
	};
	'allocations.list': {
		/** The unique identifier for a single Bill. The keyword `null` is not valid for this field. The list will be filtered to include only the Allocation records with the matching property. */
		bill_id?: number;
		/** The unique identifier for a single Contact. The keyword `null` is not valid for this field. The list will be filtered to include only the Allocation records with the matching property. */
		contact_id?: number;
		/** Filter Allocation records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Allocation records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** Filter Allocation records to only those associated with a credit note (`"credit_note"`) or a write-off (`"write_off"`). */
		kind?: 'credit_note' | 'write_off';
		/** A limit on the number of Allocation records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. The keyword `null` is not valid for this field. The list will be filtered to include only the Allocation records with the matching property. */
		matter_id?: number;
		/** Orders the Allocation records by the given field. Default: `date(asc)`. */
		order?: 'id(asc)' | 'id(desc)' | 'date(asc)' | 'date(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** ID of parent (either a Payment or CreditMemo) this allocation belongs to */
		parent_id?: number;
		/** Filter Allocation records based on whether the parent is a CreditMemo or a Payment. */
		parent_type?: number;
		/** Filter Allocation records to only those that are voided (`"invalid"`) or not voided (`"valid"`). */
		status?: 'valid' | 'invalid';
		/** Filter Allocation records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'bankAccounts.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Account number for the BankAccount. When Compliant Trust Accounting is enabled, this field is required for operating accounts and controlled trust accounts. */
			account_number?: string;
			/** BankAccount balance. */
			balance?: number;
			client?: {
				/** The unique identifier for the client associated with a controlled BankAccount. When Compliant Trust Accounting is enabled and creating a controlled bank account, this field is required and cannot be updated after the account is created. */
				id?: number;
			};
			/** Whether this BankAccount is a controlled bank account (Controlled Money Account / Interest Bearing Deposit). When Compliant Trust Accounting is enabled, controlled bank accounts must be of type "Trust" and require bank name, client, and matter details. Client and matter cannot be updated after… */
			controlled_account?: boolean;
			/** Currency the BankAccount is in. */
			currency: string;
			/** Whether or not the BankAccount should be the default account. */
			default_account?: boolean;
			/** Branch where the BankAccount was opened. */
			domicile_branch?: string;
			/** General ledger number used for the Law Society of Alberta. */
			general_ledger_number?: string;
			/** BankAccount holder. */
			holder?: string;
			/** Financial institution (bank name). When Compliant Trust Accounting is enabled and the BankAccount is controlled, this field is required. */
			institution?: string;
			matter?: {
				/** The unique identifier for the matter associated with a controlled BankAccount. When Compliant Trust Accounting is enabled and creating a controlled bank account, this field is required and the matter must belong to the same client specified in `client[id]`. This association cannot be updated… */
				id?: number;
			};
			/** BankAccount name. */
			name?: string;
			/** Identification code for the financial institution. */
			swift?: string;
			/** Transit number for the BankAccount branch. When Compliant Trust Accounting is enabled, this field is required for operating accounts. */
			transit_number?: string;
			/** Type of BankAccount. */
			type: 'Operating' | 'Trust';
		};
	};
	'bankAccounts.delete': {
		/** The unique identifier for the BankAccount. */
		id: number;
	};
	'bankAccounts.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the BankAccount. */
		id: number;
	};
	'bankAccounts.list': {
		/** Filter BankAccount records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter BankAccount records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of BankAccount records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the BankAccount records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'name(asc)'
			| 'name(desc)'
			| 'institution(asc)'
			| 'institution(desc)'
			| 'account_number(asc)'
			| 'account_number(desc)'
			| 'transit_number(asc)'
			| 'transit_number(desc)'
			| 'currency(asc)'
			| 'currency(desc)'
			| 'updated_at(asc)'
			| 'updated_at(desc)'
			| 'type(asc)'
			| 'type(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter BankAccount records to those having a zero or non zero balance. */
		show_empty_accounts?: boolean;
		/** Filter BankAccount records to those having a specific status. */
		status?: 'opened' | 'closed';
		/** Filter BankAccount records to those having a specific type. */
		type?: 'OperatingAccount' | 'TrustAccount';
		/** Filter BankAccount records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
		/** The unique identifier for a single User. Use the keyword `null` to match those without a BankAccount. The list will be filtered to include only the BankAccount records with the matching property. */
		user_id?: number;
	};
	'bankAccounts.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the BankAccount. */
		id: number;
		data: {
			/** Account number for the BankAccount. When Compliant Trust Accounting is enabled, this field is required for operating accounts and controlled trust accounts. */
			account_number?: string;
			client?: {
				/** The unique identifier for the client associated with a controlled BankAccount. When Compliant Trust Accounting is enabled and creating a controlled bank account, this field is required and cannot be updated after the account is created. */
				id?: number;
			};
			/** Whether this BankAccount is a controlled bank account (Controlled Money Account / Interest Bearing Deposit). When Compliant Trust Accounting is enabled, controlled bank accounts must be of type "Trust" and require bank name, client, and matter details. Client and matter cannot be updated after… */
			controlled_account?: boolean;
			/** Currency the BankAccount is in. */
			currency?: string;
			/** Whether or not the BankAccount should be the default account. */
			default_account?: boolean;
			/** Branch where the BankAccount was opened. */
			domicile_branch?: string;
			/** General ledger number used for the Law Society of Alberta. */
			general_ledger_number?: string;
			/** BankAccount holder. */
			holder?: string;
			/** Financial institution (bank name). When Compliant Trust Accounting is enabled and the BankAccount is controlled, this field is required. */
			institution?: string;
			matter?: {
				/** The unique identifier for the matter associated with a controlled BankAccount. When Compliant Trust Accounting is enabled and creating a controlled bank account, this field is required and the matter must belong to the same client specified in `client[id]`. This association cannot be updated… */
				id?: number;
			};
			/** BankAccount name. */
			name?: string;
			/** Identification code for the financial institution. */
			swift?: string;
			/** Transit number for the BankAccount branch. When Compliant Trust Accounting is enabled, this field is required for operating accounts. */
			transit_number?: string;
		};
	};
	'bankTransactions.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The amount of the transaction. */
			amount: number;
			bank_account: {
				/** The unique identifier for a single BankAccount associated with the BankTransaction. The keyword `null` is not valid for this field. */
				id: number;
			};
			/** The type of bank account transaction (e.g., trust_interest, bank_charge). */
			bank_account_transaction_type?: string;
			client?: {
				/** The unique identifier for a single Contact associated with the BankTransaction. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** The reference code for the transaction. */
			confirmation?: string;
			/** The currency of the transaction. Required when the account is configured for strict currency handling or multi-currency billing. */
			currency?: string;
			/** The date of the BankTransaction (Expects an ISO-8601 date). */
			date: string;
			/** The description of the transaction. */
			description?: string;
			/** The exchange rate of the transaction. */
			exchange_rate?: number;
			matter?: {
				/** The unique identifier for a single Matter associated with the BankTransaction. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Where the transaction came from. */
			source?: string;
			/** What kind of transaction. */
			transaction_type?: string;
		};
	};
	'bankTransactions.delete': {
		/** The unique identifier for the BankTransaction. */
		id: number;
	};
	'bankTransactions.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the BankTransaction. */
		id: number;
	};
	'bankTransactions.list': {
		/** The unique identifier for a single BankAccount. The keyword `null` is not valid for this field. The list will be filtered to include only the BankTransaction records with the matching property. */
		bank_account_id?: number;
		/** The unique identifier for a single Contact. The keyword `null` is not valid for this field. The list will be filtered to include only the BankTransaction records with the matching property. */
		client_id?: number;
		/** Filter BankTransaction records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter BankTransaction records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of BankTransaction records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. The keyword `null` is not valid for this field. The list will be filtered to include only the BankTransaction records with the matching property. */
		matter_id?: number;
		/** Orders the BankTransaction records by the given field. Default: `id(asc)`. */
		order?: string;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter BankTransaction records to those having a specific type. */
		type?: 'asset' | 'liability';
		/** Filter BankTransaction records to only those that are unreconciled */
		unreconciled_only?: boolean;
		/** Filter BankTransaction records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'bankTransactions.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the BankTransaction. */
		id: number;
		data: {
			/** The amount of the transaction. */
			amount?: number;
			bank_account?: {
				/** The unique identifier for a single BankAccount associated with the BankTransaction. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** The type of bank account transaction (e.g., trust_interest, bank_charge). */
			bank_account_transaction_type?: string;
			client?: {
				/** The unique identifier for a single Contact associated with the BankTransaction. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** The reference code for the transaction. */
			confirmation?: string;
			/** The currency of the transaction. Required when the account is configured for strict currency handling or multi-currency billing. */
			currency?: string;
			/** The date of the BankTransaction (Expects an ISO-8601 date). */
			date?: string;
			/** The description of the transaction. */
			description?: string;
			/** The exchange rate of the transaction. */
			exchange_rate?: number;
			matter?: {
				/** The unique identifier for a single Matter associated with the BankTransaction. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Where the transaction came from. */
			source?: string;
			/** What kind of transaction. */
			transaction_type?: string;
		};
	};
	'bankTransfers.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the BankTransfer. */
		id: number;
	};
	'billThemes.list': {
		/** Filter BillTheme records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter BillTheme records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of BillTheme records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter BillTheme records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'billThemes.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the BillTheme. */
		id: number;
		data: {
			/** A string containing settings for the BillTheme. Values set in this string will apply to any bill using this BillTheme, unless overridden by the bill. Available settings within this string: - "show": Values set under this key determine how/if sections will appear on a bill. - "text": Values set… */
			config?: string;
			/** Name of the BillTheme. */
			name?: string;
		};
	};
	'billableClients.list': {
		/** The unique identifier for a single Contact. The keyword `null` is not valid for this field. The list will be filtered to include only the BillableClient records with the matching property. */
		client_id?: number;
		/** Filter records to only those with the given custom field(s) set. The value is compared using the operator provided, or, if the value type only supports one operator, the supported operator is used. In the latter case, no check for operator is performed on the input string. The key for the custom… */
		custom_field_values?: '=' | '<' | '>' | '<=' | '>=';
		/** Filter BillableClient records to those that have Matters with unbilled Activities on or before this date (Expects an ISO-8601 date). */
		end_date?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** A limit on the number of BillableClient records to be returned. Limit can range between 1 and 25. Default: `25`. */
		limit?: number;
		/** The unique identifier for a single Matter. The keyword `null` is not valid for this field. The list will be filtered to include only the BillableClient records with the matching property. */
		matter_id?: number;
		/** The unique identifier for a single User. Use the keyword `null` to match those without a BillableClient. The list will be filtered to include only the BillableClient records with the matching property. */
		originating_attorney_id?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for `display_number` or `number` or `description` matching a given string. */
		query?: string;
		/** The unique identifier for a single User. Use the keyword `null` to match those without a BillableClient. The list will be filtered to include only the BillableClient records with the matching property. */
		responsible_attorney_id?: number;
		/** Filter BillableClient records to those that have Matters with unbilled Activities on or after this date (Expects an ISO-8601 date). */
		start_date?: string;
		/** Filter BillableClient records to those having a specific status. */
		status?: 'open' | 'closed' | 'pending';
	};
	'billableMatters.list': {
		/** The unique identifier for a single Contact. The keyword `null` is not valid for this field. The list will be filtered to include only the BillableMatter records with the matching property. */
		client_id?: number;
		/** Filter records to only those with the given custom field(s) set. The value is compared using the operator provided, or, if the value type only supports one operator, the supported operator is used. In the latter case, no check for operator is performed on the input string. The key for the custom… */
		custom_field_values?: '=' | '<' | '>' | '<=' | '>=';
		/** Filter BillableMatter records to those that have matters with unbilled activities on or before this date (Expects an ISO-8601 date). */
		end_date?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** A limit on the number of BillableMatter records to be returned. Limit can range between 1 and 1000. Default: `1000`. */
		limit?: number;
		/** The unique identifier for a single Matter. The keyword `null` is not valid for this field. The list will be filtered to include only the BillableMatter records with the matching property. */
		matter_id?: number;
		/** The unique identifier for a single User. Use the keyword `null` to match those without a BillableMatter. The list will be filtered to include only the BillableMatter records with the matching property. */
		originating_attorney_id?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for `display_number` or `number` or `description` matching a given string. */
		query?: string;
		/** The unique identifier for a single User. Use the keyword `null` to match those without a BillableMatter. The list will be filtered to include only the BillableMatter records with the matching property. */
		responsible_attorney_id?: number;
		/** Filter BillableMatter records to those that have matters with unbilled activities on or after this date (Expects an ISO-8601 date). */
		start_date?: string;
		/** Filter BillableMatter records to those having a specific matter status. */
		status?: 'open' | 'closed' | 'pending';
	};
	'billableMatters.listIds': {
		/** The unique identifier for a single Contact. The keyword `null` is not valid for this field. The list will be filtered to include only the BillableMatter records with the matching property. */
		client_id?: number;
		/** Filter records to only those with the given custom field(s) set. The value is compared using the operator provided, or, if the value type only supports one operator, the supported operator is used. In the latter case, no check for operator is performed on the input string. The key for the custom… */
		custom_field_values?: '=' | '<' | '>' | '<=' | '>=';
		/** Filter BillableMatter records to those that have matters with unbilled activities on or before this date (Expects an ISO-8601 date). */
		end_date?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** A limit on the number of BillableMatter records to be returned. Limit can range between 1 and 1000. Default: `1000`. */
		limit?: number;
		/** The unique identifier for a single Matter. The keyword `null` is not valid for this field. The list will be filtered to include only the BillableMatter records with the matching property. */
		matter_id?: number;
		/** The unique identifier for a single User. Use the keyword `null` to match those without a BillableMatter. The list will be filtered to include only the BillableMatter records with the matching property. */
		originating_attorney_id?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for `display_number` or `number` or `description` matching a given string. */
		query?: string;
		/** The unique identifier for a single User. Use the keyword `null` to match those without a BillableMatter. The list will be filtered to include only the BillableMatter records with the matching property. */
		responsible_attorney_id?: number;
		/** Filter BillableMatter records to those that have matters with unbilled activities on or after this date (Expects an ISO-8601 date). */
		start_date?: string;
		/** Filter BillableMatter records to those having a specific matter status. */
		status?: 'open' | 'closed' | 'pending';
	};
	'billingSettings.get': {
		/** Duration string for time rounding, conforming to the Chronic date parser. For example: '3h' or '2:15'. */
		duration?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
	};
	'bills.delete': {
		/** The unique identifier for the Bill. */
		id: number;
	};
	'bills.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Bill. */
		id: number;
		/** The id of the next *Bill* available for viewing */
		'navigation.next'?: number;
		/** The id of the previous *Bill* available for viewing */
		'navigation.previous'?: number;
	};
	'bills.list': {
		/** Filter Bill records to those with this exact bill number */
		bill_number?: string;
		/** The unique identifier for a single Contact. The keyword `null` is not valid for this field. The list will be filtered to include only the Bill records with the matching property. */
		client_id?: number;
		/** Filter Bill records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Filter Bill records to those of a specific currency. */
		currency_id?: number;
		/** Filter records to only those with the given custom field(s) set. The value is compared using the operator provided, or, if the value type only supports one operator, the supported operator is used. In the latter case, no check for operator is performed on the input string. The key for the custom… */
		custom_field_values?: '=' | '<' | '>' | '<=' | '>=';
		/** Filter Bill records to those that have a `due_date` after the one provided (Expects an ISO-8601 date). */
		due_after?: string;
		/** Filter Bill records to those that have a specific `due_date` (Expects an ISO-8601 date). */
		due_at?: string;
		/** Filter Bill records to those that have a `due_date` before the one provided (Expects an ISO-8601 date). */
		due_before?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Bill records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** Filter Bill records to those that have an `issue_date` after the one provided (Expects an ISO-8601 date). */
		issued_after?: string;
		/** Filter Bill records to those that have an `issue_date` before the one provided (Expects an ISO-8601 date). */
		issued_before?: string;
		/** Filter Bill records for those whose bills have been sent before the specified date */
		last_sent_end_date?: string;
		/** Filter Bill records for those whose bills have been sent after the specified date */
		last_sent_start_date?: string;
		/** A limit on the number of Bill records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. Use the keyword `null` to match those without a Bill. The list will be filtered to include only the Bill records with the matching property. */
		matter_id?: number;
		/** Orders the Bill records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'due_at(asc)'
			| 'due_at(desc)'
			| 'issued_at(asc)'
			| 'issued_at(desc)'
			| 'paid_at(asc)'
			| 'paid_at(desc)'
			| 'last_sent_at(asc)'
			| 'last_sent_at(desc)'
			| 'client_name(asc)'
			| 'client_name(desc)'
			| 'matter_display_number(asc)'
			| 'matter_display_number(desc)'
			| 'balance(asc)'
			| 'balance(desc)'
			| 'number(asc)'
			| 'number(desc)';
		/** The unique identifier for a single User. Use the keyword `null` to match those without a Bill. The list will be filtered to include only the Bill records with the matching property. */
		originating_attorney_id?: number;
		/** Filter Bill records to those that are overdue. */
		overdue_only?: boolean;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Allows matching search on invoice number. */
		query?: number;
		/** The unique identifier for a single User. Use the keyword `null` to match those without a Bill. The list will be filtered to include only the Bill records with the matching property. */
		responsible_attorney_id?: number;
		/** Filter Bill records to those in a given state. */
		state?:
			| 'draft'
			| 'awaiting_approval'
			| 'awaiting_payment'
			| 'paid'
			| 'void'
			| 'deleted';
		/** Filter Bill records to those with particular payment status. */
		status?: 'all' | 'overdue';
		/** Filter Bill records to those of a specific type. */
		type?: 'revenue' | 'trust';
		/** Filter Bill records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'bills.markAsSent': {
		/** The unique identifier for the Bill. */
		id: number;
		/** How the Bill was sent. One of `ledes_ebilling`, `postal_mail`, `manual_email`, or `other`. If omitted, no send method is recorded. */
		sent_method?: string;
	};
	'bills.preview': {
		/** The unique identifier for the Bill. */
		id: number;
	};
	'bills.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Bill. */
		id: number;
		data: {
			bill_theme?: {
				/** The unique identifier of the bill theme applied to the Bill. */
				id?: number;
			};
			/** ID of the currency applied to the Bill. */
			currency_id?: number;
			discount?: {
				/** Discount amount for the Bill. This can either be a percentage or monetary value, this is determined by the `discount[type]`. */
				rate?: number;
				/** The type of discount you are applying to your Bill with the `discount[rate]`. */
				type?: 'percentage' | 'money';
				/** A note for your Bill's discount. */
				note?: string;
			};
			/** Date the Bill is due. If `use_grace_period` is true, this field is ignored. */
			due_at?: string;
			interest?: {
				/** Interest amount for the Bill as percentage. */
				rate?: number;
				/** The type of interest you are applying to your Bill with the `interest[rate]`. */
				type?: 'simple' | 'compound';
				/** The interest period for how frequently your Bill will charge interest. */
				period?: number;
			};
			/** Date the Bill was issued. */
			issued_at?: string;
			/** Memo for the Bill. */
			memo?: string;
			/** Bill's number. */
			number?: string;
			/** Purchase order information for the Bill. */
			purchase_order?: string;
			/** Secondary tax rate as percentage for the Bill. */
			secondary_tax_rate?: number;
			/** Bill's state. */
			state?:
				| 'draft'
				| 'awaiting_approval'
				| 'awaiting_payment'
				| 'paid'
				| 'void'
				| 'deleted';
			/** Subject details for the Bill. */
			subject?: string;
			/** Tax rate as percentage for the Bill */
			tax_rate?: number;
			/** When true, sets the bill's due date based on the client's grace period. This setting overrides the `due_at` parameter. */
			use_grace_period?: boolean;
		};
	};
	'calendarEntries.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Flag to delete a specific instance of a recurring event. */
			_deleted?: 'single' | 'future';
			/** Whether or not the CalendarEntry is for all day. */
			all_day?: boolean;
			attendees?: Array<{
				/** The unique identifier for a single Attendee associated with the CalendarEntry. The keyword `null` is not valid for this field. Not required for creating new Attendee, but required for updating or deleting existing ones. */
				id?: number;
				/** The type of attendee (Calendar, Contact) */
				type?: string;
				/** Flag to delete a specific attendee. */
				_destroy?: boolean;
			}>;
			calendar_entry_event_type?: {
				/** The unique identifier for a single CalendarEntryEventType associated with the CalendarEntry. Use the keyword `null` to specify no association. */
				id?: number;
			};
			calendar_owner: {
				/** The unique identifier for a single Calendar associated with the CalendarEntry. The keyword `null` is not valid for this field. */
				id: number;
			};
			conference_meeting?: {
				/** The type of conference meeting. If no conference meeting is present or the user is in an ineligible pricing tier for this feature, it will be null. */
				type?: 'zoom';
			};
			/** A detailed description of the CalendarEntry. */
			description?: string;
			/** The time the CalendarEntry ends (Expects an ISO-8601 timestamp). */
			end_at: string;
			external_properties?: Array<{
				/** The ExternalProperty name. Note: **there is a limit of 5 external_properties per CalendarEntry** */
				name?: string;
				/** The ExternalProperty value. */
				value?: string;
			}>;
			/** The geographic location of the CalendarEntry. */
			location?: string;
			matter?: {
				/** The unique identifier for a single Matter associated with the CalendarEntry. Use the keyword `null` to specify no association. */
				id?: number;
			};
			/** Recurrence rule for expanding recurring CalendarEntry. To convert an existing recurring event to a non-recurring event, `''` or `null` are valid values. */
			recurrence_rule?: string;
			/** Whether the calendar Entry should send email notifications to attendees */
			send_email_notification?: boolean;
			/** The time the CalendarEntry starts (Expects an ISO-8601 timestamp). */
			start_at: string;
			/** A short summary of the CalendarEntry. */
			summary: string;
		};
	};
	'calendarEntries.delete': {
		/** The unique identifier for the CalendarEntry. */
		id: number;
	};
	'calendarEntries.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the CalendarEntry. */
		id: number;
	};
	'calendarEntries.list': {
		/** Filter CalendarEntry records to those having the specified calendar entry event type. Use the keyword `null` to match records with no event type. Records the requesting user only has limited view permission on are excluded. */
		calendar_entry_event_type_id?: number;
		/** Filter CalendarEntry records to those having one of the specified calendar entry event types. Use the keyword `null` in the list to also match records with no event type. Records the requesting user only has limited view permission on are excluded. */
		calendar_entry_event_type_ids?: Array<number>;
		/** The unique identifier for a single Calendar. The keyword `null` is not valid for this field. The list will be filtered to include only the CalendarEntry records with the matching property. */
		calendar_id?: number;
		/** Filter CalendarEntry records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Returns a record for each occurrence of a recurring calendar event. Non-recurring calendar events are unaffected and returned as separate records regardless of the expanded setting. */
		expanded?: boolean;
		/** Filter records to only those with the given external property(s) name set. e.g. `?external_property_name=Name` */
		external_property_name?: string;
		/** Filter records to only those with the given external property(s) value set. Requires external property name as well. e.g. `?external_property_name=Name&external_property_value=Value` */
		external_property_value?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter CalendarEntry records to those that end on or after the provided time (Expects an ISO-8601 timestamp). */
		from?: string;
		/** Allows matching court rule on calendar entry. */
		has_court_rule?: boolean;
		/** Filter CalendarEntry records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** Filter CalendarEntry records to those that are marked as all day events. */
		is_all_day?: boolean;
		/** A limit on the number of CalendarEntry records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. Use the keyword `null` to match those without a CalendarEntry. The list will be filtered to include only the CalendarEntry records with the matching property. */
		matter_id?: number;
		/** Returns CalendarEntry records for all users related to a matter. Requires matter id. */
		owner_entries_across_all_users?: boolean;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Allows matching search on calendar entry. */
		query?: string;
		/** Filter CalendarEntry records to those having a specific calendar visibility source (mobile, web). */
		source?: 'web' | 'mobile';
		/** Filter CalendarEntry records to those that begin on or before the provided time (Expects an ISO-8601 timestamp). */
		to?: string;
		/** Filter CalendarEntry records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
		/** Filter CalendarEntry records to those that are visible. */
		visible?: boolean;
	};
	'calendarEntries.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the CalendarEntry. */
		id: number;
		data: {
			/** Flag to delete a specific instance of a recurring event. */
			_deleted?: 'single' | 'future';
			/** Whether or not the CalendarEntry is for all day. */
			all_day?: boolean;
			attendees?: Array<{
				/** The unique identifier for a single Attendee associated with the CalendarEntry. The keyword `null` is not valid for this field. Not required for creating new Attendee, but required for updating or deleting existing ones. */
				id?: number;
				/** The type of attendee (Calendar, Contact) */
				type?: string;
				/** Flag to delete a specific attendee. */
				_destroy?: boolean;
			}>;
			calendar_entry_event_type?: {
				/** The unique identifier for a single CalendarEntryEventType associated with the CalendarEntry. Use the keyword `null` to specify no association. */
				id?: number;
			};
			calendar_owner?: {
				/** The unique identifier for a single Calendar associated with the CalendarEntry. The keyword `null` is not valid for this field. */
				id?: number;
			};
			conference_meeting?: {
				/** The type of conference meeting. If no conference meeting is present or the user is in an ineligible pricing tier for this feature, it will be null. */
				type?: 'zoom';
			};
			/** A detailed description of the CalendarEntry. */
			description?: string;
			/** The time the CalendarEntry ends (Expects an ISO-8601 timestamp). */
			end_at?: string;
			external_properties?: Array<{
				/** The unique identifier for a single ExternalProperty associated with the CalendarEntry. The keyword `null` is not valid for this field. */
				id?: number;
				/** The ExternalProperty name. Note: **there is a limit of 5 external_properties per CalendarEntry** */
				name?: string;
				/** The ExternalProperty value. */
				value?: string;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated ExternalProperty is present, the ExternalProperty is deleted from the CalendarEntry. */
				_destroy?: boolean;
			}>;
			/** The geographic location of the CalendarEntry. */
			location?: string;
			matter?: {
				/** The unique identifier for a single Matter associated with the CalendarEntry. Use the keyword `null` to specify no association. */
				id?: number;
			};
			/** Recurrence rule for expanding recurring CalendarEntry. To convert an existing recurring event to a non-recurring event, `''` or `null` are valid values. */
			recurrence_rule?: string;
			/** Whether the calendar Entry should send email notifications to attendees */
			send_email_notification?: boolean;
			/** The time the CalendarEntry starts (Expects an ISO-8601 timestamp). */
			start_at?: string;
			/** A short summary of the CalendarEntry. */
			summary?: string;
		};
	};
	'calendarEntryEventTypes.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The color assigned to the CalendarEntryEventType */
			color:
				| '#367B9C'
				| '#FFA5A4'
				| '#83D17F'
				| '#FFAC7B'
				| '#8E3F64'
				| '#C75300'
				| '#009CEC'
				| '#62D6B1'
				| '#9EEDCB'
				| '#F9A2C4'
				| '#616161'
				| '#BBDA81'
				| '#DFD3F8'
				| '#D6C4A5'
				| '#FFD478'
				| '#6AC9DE'
				| '#EABBB0'
				| '#BFC2E1'
				| '#DADADA'
				| '#CDE2F5';
			/** The name of the CalendarEntryEventType */
			name: string;
		};
	};
	'calendarEntryEventTypes.delete': {
		/** The unique identifier for the CalendarEntryEventType. */
		id: number;
	};
	'calendarEntryEventTypes.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the CalendarEntryEventType. */
		id: number;
	};
	'calendarEntryEventTypes.list': {
		/** Filter CalendarEntryEventType records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter CalendarEntryEventType records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of CalendarEntryEventType records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter CalendarEntryEventType records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'calendarEntryEventTypes.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the CalendarEntryEventType. */
		id: number;
		data: {
			/** The color assigned to the CalendarEntryEventType */
			color?:
				| '#367B9C'
				| '#FFA5A4'
				| '#83D17F'
				| '#FFAC7B'
				| '#8E3F64'
				| '#C75300'
				| '#009CEC'
				| '#62D6B1'
				| '#9EEDCB'
				| '#F9A2C4'
				| '#616161'
				| '#BBDA81'
				| '#DFD3F8'
				| '#D6C4A5'
				| '#FFD478'
				| '#6AC9DE'
				| '#EABBB0'
				| '#BFC2E1'
				| '#DADADA'
				| '#CDE2F5';
			/** The name of the CalendarEntryEventType */
			name?: string;
		};
	};
	'calendarVisibilities.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the CalendarVisibility. */
		id: number;
	};
	'calendarVisibilities.list': {
		/** Filter CalendarVisibility records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter CalendarVisibility records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of CalendarVisibility records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter CalendarVisibility records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'calendarVisibilities.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the CalendarVisibility. */
		id: number;
		data: {
			/** Calendar color as seen in the Clio Web UI. */
			color?:
				| '#367B9C'
				| '#FFA5A4'
				| '#83D17F'
				| '#FFAC7B'
				| '#8E3F64'
				| '#C75300'
				| '#009CEC'
				| '#62D6B1'
				| '#9EEDCB'
				| '#F9A2C4'
				| '#616161'
				| '#BBDA81'
				| '#DFD3F8'
				| '#D6C4A5'
				| '#FFD478'
				| '#6AC9DE'
				| '#EABBB0'
				| '#BFC2E1'
				| '#DADADA'
				| '#CDE2F5';
			/** Whether or not the CalendarVisibility should be visible by default in the Clio Web UI. */
			visible?: string;
		};
	};
	'calendars.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Calendar color as seen in the Clio Web UI. */
			color?:
				| '#367B9C'
				| '#FFA5A4'
				| '#83D17F'
				| '#FFAC7B'
				| '#8E3F64'
				| '#C75300'
				| '#009CEC'
				| '#62D6B1'
				| '#9EEDCB'
				| '#F9A2C4'
				| '#616161'
				| '#BBDA81'
				| '#DFD3F8'
				| '#D6C4A5'
				| '#FFD478'
				| '#6AC9DE'
				| '#EABBB0'
				| '#BFC2E1'
				| '#DADADA'
				| '#CDE2F5';
			/** Calendar name. */
			name: string;
			/** The source that visible applies to, by default the Clio Web UI (Expects 'mobile' or 'web'). */
			source?: 'web' | 'mobile';
			/** Whether or not the Calendar should be visible by default in the Clio Web UI (assuming no source is provided). */
			visible?: boolean;
		};
	};
	'calendars.delete': {
		/** The unique identifier for the Calendar. */
		id: number;
	};
	'calendars.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Calendar. */
		id: number;
	};
	'calendars.list': {
		/** Filter Calendar records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter any shared UserCalendar records whose owner is inactive. */
		filter_inactive_users?: boolean;
		/** Filter Calendar records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Calendar records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the Calendar records by the given field. Default: `id(asc)`. */
		order?: 'name(asc)' | 'name(desc)' | 'id(asc)' | 'id(desc)';
		/** Filter Calendar records to those that the user owns. */
		owner?: boolean;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter Calendar records to those having a specific calendar visibility source (mobile, web). */
		source?: 'web' | 'mobile';
		/** Filter Calendar records to those of the specified type. */
		type?: 'AccountCalendar' | 'AdhocCalendar' | 'UserCalendar';
		/** Filter Calendar records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
		/** Filter Calendar records to those that are visible. */
		visible?: boolean;
		/** Filter Calendar records to those which the user can write to. */
		writeable?: boolean;
	};
	'calendars.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Calendar. */
		id: number;
		data: {
			/** Calendar color as seen in the Clio Web UI. */
			color?:
				| '#367B9C'
				| '#FFA5A4'
				| '#83D17F'
				| '#FFAC7B'
				| '#8E3F64'
				| '#C75300'
				| '#009CEC'
				| '#62D6B1'
				| '#9EEDCB'
				| '#F9A2C4'
				| '#616161'
				| '#BBDA81'
				| '#DFD3F8'
				| '#D6C4A5'
				| '#FFD478'
				| '#6AC9DE'
				| '#EABBB0'
				| '#BFC2E1'
				| '#DADADA'
				| '#CDE2F5';
			/** Calendar name. */
			name?: string;
			/** The source that visible applies to, by default the Clio Web UI (Expects 'mobile' or 'web'). */
			source?: 'web' | 'mobile';
			/** Whether or not the Calendar should be visible by default in the Clio Web UI (assuming no source is provided). */
			visible?: boolean;
		};
	};
	'clients.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filters Client data by matter. */
		matter_id: number;
	};
	'clioPaymentsLinks.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The amount to be paid. If not provided, the client will be able to specify an amount. */
			amount?: number;
			/** The currency the payment will be processed in. The supported currency depends on the account's location ('USD' for a US account). The currency must be a valid ISO 4217 currency code. */
			currency: string;
			/** Only applicable for a direct payment. A short description of the purpose of the payment. Max 255 characters. */
			description: string;
			destination_account: {
				/** The ID of the bank account that the payment will be deposited into. */
				id: number;
			};
			destination_contact?: {
				/** Only applicable for a direct payment. The contact that the payment will be associated with. If not defined, and the payment is collecting an unallocated balance, then the payment can be associated with a contact manually within Manage after it has been made. */
				id?: number;
			};
			/** The amount of time, in seconds, that the payment link will be active for. The maximum allowed value is '7776000' (90 days in seconds). */
			duration: number;
			/** Pre-fills the relevant field for the client when filling out their details in the payment link. */
			email_address?: string;
			/** Only applicable for a direct payment. If true, the payment will be allocated as revenue and cannot be later linked to a bill. If false, the payment will be collected as an unallocated balance. Payments into trust can not be allocated as revenue. Defaults to false. */
			is_allocated_as_revenue?: boolean;
			subject: {
				/** The ID of the record associated with the payment link. */
				id: number;
				/** The type of the record associated with the payment link. The type of record determines the behavior of the payment link. Type of subject object: * 'BankAccount' results in a payment link for a direct payment. * 'Bill' results in a payment link for paying an existing invoice or trust request. *… */
				type: 'BankAccount' | 'Bill' | 'Contact';
			};
		};
	};
	'clioPaymentsLinks.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ClioPaymentsLink. */
		id: number;
	};
	'clioPaymentsLinks.list': {
		/** Filter ClioPaymentsLink records based on whether or not they have expired. */
		active?: boolean;
		/** Filter ClioPaymentsLink records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter ClioPaymentsLink records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of ClioPaymentsLink records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter ClioPaymentsLink records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'clioPaymentsLinks.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ClioPaymentsLink. */
		id: number;
		data: {
			/** Setting this will update the payment link to be immediately expired. */
			expired?: boolean;
		};
	};
	'clioPaymentsPayments.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ClioPaymentsPayment. */
		id: number;
	};
	'clioPaymentsPayments.list': {
		/** Filter ClioPaymentsPayment records to those that are allocated to the specified bill. */
		bill_id?: number;
		/** Filter ClioPaymentsPayment records to those that are assigned to the specified contact. */
		contact_id?: number;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter ClioPaymentsPayment records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of ClioPaymentsPayment records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter ClioPaymentsPayment records to those in a given state. */
		state?:
			| 'pending'
			| 'authorized'
			| 'completed'
			| 'voided'
			| 'failed'
			| 'canceled'
			| 'requires_confirmation'
			| 'completed_requiring_allocation';
	};
	'comments.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			item: {
				/** The unique identifier of the Document or Folder to which the Comment is associated. */
				id: number;
			};
			/** The content of the Comment. */
			message: string;
		};
	};
	'comments.delete': {
		/** The unique identifier for the Comment. */
		id: number;
	};
	'comments.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Comment. */
		id: number;
	};
	'comments.list': {
		/** Filter Comment records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The ID of the Document or Folder this Comment belongs to */
		item_id?: number;
		/** A limit on the number of Comment records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter Comment records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'comments.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Comment. */
		id: number;
		data: {
			item?: {
				/** The unique identifier of the Document or Folder to which the Comment is associated. */
				id?: number;
			};
			/** The content of the Comment. */
			message?: string;
		};
	};
	'communications.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The body value. */
			body: string;
			external_properties?: Array<{
				/** The ExternalProperty name. Note: **there is a limit of 5 external_properties per Communication** */
				name?: string;
				/** The ExternalProperty value. */
				value?: string;
			}>;
			matter?: {
				/** The unique identifier for a single Matter associated with the Communication. The keyword `null` is not valid for this field. */
				id?: number;
			};
			notification_event_subscribers?: Array<{
				/** The unique identifier for a User to be added as a notification event subscriber to the Phone Log Communication. Note: Only applicable to Phone Log Communications, invalid for other communication types. */
				user_id: string;
			}>;
			/** The date-time for the Communication. (Expects an ISO-8601 date-time.) */
			received_at: string;
			receivers?: Array<{
				/** Whether or not the receivers should be deleted. */
				_deleted?: boolean;
				/** Unique ids for the receivers of this Communication. */
				id?: number;
				/** Types of the receivers of this Communication. */
				type?: 'User' | 'Contact';
			}>;
			senders?: Array<{
				/** Whether or not the senders should be deleted. */
				_deleted?: boolean;
				/** Unique ids for the senders of this Communication. */
				id?: number;
				/** Types of the senders of this Communication. */
				type?: 'User' | 'Contact';
			}>;
			/** The subject value. */
			subject: string;
			/** Type of the Communication. */
			type: 'PhoneCommunication' | 'EmailCommunication';
		};
	};
	'communications.delete': {
		/** The unique identifier for the Communication. */
		id: number;
	};
	'communications.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Communication. */
		id: number;
	};
	'communications.list': {
		/** The unique identifier for a single Contact. The keyword `null` is not valid for this field. The list will be filtered to include only the Communication records with the matching property. */
		contact_id?: number;
		/** Filter Communication records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Filter Communication records to those that occur on the specified date (Expects an ISO-8601 date). */
		date?: string;
		/** Filter records to only those with the given external property(s) name set. e.g. `?external_property_name=Name` */
		external_property_name?: string;
		/** Filter records to only those with the given external property(s) value set. Requires external property name as well. e.g. `?external_property_name=Name&external_property_value=Value` */
		external_property_value?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Communication records to those that do or do not have time entries. */
		having_time_entries?: boolean;
		/** Filter Communication records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Communication records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. Use the keyword `null` to match those without a Communication. The list will be filtered to include only the Communication records with the matching property. */
		matter_id?: number;
		/** Orders the Communication records by the given field. Default: `date(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'date(asc)'
			| 'date(desc)'
			| 'received_at(asc)'
			| 'received_at(desc)'
			| 'matter(asc)'
			| 'matter(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for `body` or `subject` matching a given string. */
		query?: string;
		/** Filter Communication records to those that occur on the specified date (Expects an ISO-8601 date-time). */
		received_at?: string;
		/** Filter Communication records to those whose `date` is on or before the date provided (Expects an ISO-8601 date). */
		received_before?: string;
		/** Filter Communication records to those whose `date` is on or after the date provided (Expects an ISO-8601 date). */
		received_since?: string;
		/** Filter Communication records to those of the specified type. */
		type?: 'EmailCommunication' | 'PhoneCommunication';
		/** Filter Communication records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
		/** The unique identifier for a single User. The keyword `null` is not valid for this field. The list will be filtered to include only the Communication records with the matching property. */
		user_id?: number;
	};
	'communications.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Communication. */
		id: number;
		data: {
			/** The body value. */
			body?: string;
			external_properties?: Array<{
				/** The unique identifier for a single ExternalProperty associated with the Communication. The keyword `null` is not valid for this field. */
				id?: number;
				/** The ExternalProperty name. Note: **there is a limit of 5 external_properties per Communication** */
				name?: string;
				/** The ExternalProperty value. */
				value?: string;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated ExternalProperty is present, the ExternalProperty is deleted from the Communication. */
				_destroy?: boolean;
			}>;
			matter?: {
				/** The unique identifier for a single Matter associated with the Communication. The keyword `null` is not valid for this field. */
				id?: number;
			};
			notification_event_subscribers?: Array<{
				/** The unique identifier for a User to be added as a notification event subscriber to the Phone Log Communication. Note: Only applicable to Phone Log Communications, invalid for other communication types. */
				user_id?: string;
				/** The unique identifier for this notification event subscriber. Note: Only applicable to Phone Log Communications, invalid for other communication types. */
				id?: number;
				/** Whether or not the notification event subscriber should be deleted. Note: Only applicable to Phone Log Communications, invalid for other communication types. */
				_destroy?: boolean;
			}>;
			/** The date-time for the Communication. (Expects an ISO-8601 date-time.) */
			received_at?: string;
			receivers?: Array<{
				/** Whether or not the receivers should be deleted. */
				_deleted?: boolean;
				/** Unique ids for the receivers of this Communication. */
				id?: number;
				/** Types of the receivers of this Communication. */
				type?: 'User' | 'Contact';
			}>;
			senders?: Array<{
				/** Whether or not the senders should be deleted. */
				_deleted?: boolean;
				/** Unique ids for the senders of this Communication. */
				id?: number;
				/** Types of the senders of this Communication. */
				type?: 'User' | 'Contact';
			}>;
			/** The subject value. */
			subject?: string;
			/** Type of the Communication. */
			type?: 'PhoneCommunication' | 'EmailCommunication';
		};
	};
	'contacts.create': {
		/** Filter Contact's custom_field_values to only include values for the given custom field unique identifiers. */
		custom_field_ids?: Array<number>;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			addresses?: Array<{
				/** Name of the Address. */
				name?: 'Work' | 'Home' | 'Billing' | 'Other';
				/** Street. */
				street?: string;
				/** City. */
				city?: string;
				/** Province or state. */
				province?: string;
				/** Postal code or zip code. */
				postal_code?: string;
				/** Country */
				country?: string;
			}>;
			avatar?: {
				/** The avatar image for the *Contact*, base64-encoded. Must be a valid GIF, JPG, or PNG image of less than 2 megabytes in size. */
				image?: string;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated Avatar is present, the Avatar is deleted from the Contact. */
				_destroy?: boolean;
			};
			/** Notifications will be sent to this email when a resource is shared. */
			clio_connect_email?: string;
			co_counsel_rate?: {
				/** Billing rate if the Contact is a co-counsel. Note: this value can only be provided during PATCH requests. It cannot be provided at the time a Contact is created (i.e. POST requests). */
				rate?: number;
			};
			company?: {
				/** The unique identifier for a single Company associated with the Contact. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** The Currency the contact is associated with. From version 4.0.14, must be one of the account's billing currencies. */
			currency?: Record<string, ClioJsonValue>;
			custom_field_set_associations?: Array<{
				/** The order to display the CustomFieldSet in a Contact. If not specified, it is added as the last CustomFieldSet of the Contact. */
				display_order?: number;
				custom_field_set: {
					/** The unique identifier for a single CustomFieldSet associated with the CustomFieldSetAssociation. The keyword `null` is not valid for this field. */
					id: number;
				};
			}>;
			custom_field_values?: Array<{
				/** The value of the CustomFieldValue. */
				value: string;
				custom_field: {
					/** The unique identifier for a single CustomField associated with the CustomFieldValue. The keyword `null` is not valid for this field. */
					id: number;
				};
			}>;
			/** Date of birth of the Contact. */
			date_of_birth?: string;
			email_addresses?: Array<{
				/** Name of the EmailAddress. */
				name?: 'Work' | 'Home' | 'Other';
				/** Email address. */
				address?: string;
				/** Whether or not the Contact should be the default email for the Contact. */
				default_email?: boolean;
			}>;
			/** First name of the Contact. */
			first_name?: string;
			instant_messengers?: Array<{
				/** Name of the InstantMessenger. */
				name?: 'Work' | 'Personal' | 'Other';
				/** Address of the InstantMessenger. */
				address?: string;
			}>;
			kyc_field_values?: Array<{
				/** The name of the KYC/KYB field. KYC/KYB fields are available for eligible accounts in Australia, Canada, Channel Islands, Ireland, Isle of Man, New Zealand, and United Kingdom. */
				field_name: string;
				/** The type of the KYC/KYB field. Must be one of: date, text, picklist. */
				field_type: 'date' | 'text' | 'picklist';
				/** The value of the KYC/KYB field. */
				field_value: string;
			}>;
			/** Last name of the Contact. */
			last_name?: string;
			/** LEDES client id of the Contact. */
			ledes_client_id?: string;
			/** Middle name of the Contact. */
			middle_name?: string;
			/** Full name of the Contact. For requirements, see [Contact Name](https://docs.developers.clio.com/clio-manage/api-reference/#tag/Contacts/Contact-Name). */
			name: string;
			phone_numbers?: Array<{
				/** Name of the PhoneNumber. */
				name?: 'Work' | 'Home' | 'Mobile' | 'Fax' | 'Pager' | 'Skype' | 'Other';
				/** Phone number. */
				number?: string;
				/** Whether or not the PhoneNumber should be the default number for the Contact. */
				default_number?: boolean;
			}>;
			/** Personal title of the Contact. */
			prefix?: string;
			rate_table_assignment?: {
				/** The unique identifier of the Rate Table to assign to the Contact. Use the keyword `null` to remove the Contact's assignment. Leave out `rate_table_assignment` to keep the current assignment. */
				rate_table_id: number;
				/** The unique identifier of the Rate Table category to assign to the Contact. Required with `rate_table_id`, and must belong to that Rate Table. */
				rate_table_category_id: number;
			};
			/** When true, new matters created for this Contact default to requiring UTBMS/LEDES codes on billable time and expense entries. Requires the firm to have mandatory LEDES billing enabled; otherwise the value is ignored. */
			require_utbms_codes?: boolean;
			/** A contact's sales tax number will appear on invoices generated for the Contact. */
			sales_tax_number?: string;
			/** Professional title of the Contact. */
			title?: string;
			/** Type of the Contact. */
			type: 'Person' | 'Company';
			web_sites?: Array<{
				/** Name of the WebSite. */
				name?:
					| 'Work'
					| 'Personal'
					| 'Twitter'
					| 'Facebook'
					| 'LinkedIn'
					| 'Instant Messenger'
					| 'Other';
				/** URL of the WebSite. */
				address?: string;
				/** Whether or not the Contact should be the default website for the Contact. */
				default_web_site?: boolean;
			}>;
		};
	};
	'contacts.delete': {
		/** The unique identifier for the Contact. */
		id: number;
	};
	'contacts.get': {
		/** Filter Contact's custom_field_values to only include values for the given custom field unique identifiers. */
		custom_field_ids?: Array<number>;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Contact. */
		id: number;
	};
	'contacts.list': {
		/** Filter Contact records to those that are clients. */
		client_only?: boolean;
		/** Filter Contact records to those that are Clio Connect users. */
		clio_connect_only?: boolean;
		/** Filter Contact records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Filter Contact's custom_field_values to only include values for the given custom field unique identifiers. */
		custom_field_ids?: Array<number>;
		/** Filter records to only those with the given custom field(s) set. The value is compared using the operator provided, or, if the value type only supports one operator, the supported operator is used. In the latter case, no check for operator is performed on the input string. The key for the custom… */
		custom_field_values?: '=' | '<' | '>' | '<=' | '>=';
		/** Filter Contact records to those that have email addresses. */
		email_only?: boolean;
		/** Filter Contact records to those who are not included in the given list of unique identifiers. */
		exclude_ids?: Array<number>;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Contact records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** Filter Contact records to those where the last name or company name start with the given initial. */
		initial?:
			| 'A'
			| 'B'
			| 'C'
			| 'D'
			| 'E'
			| 'F'
			| 'G'
			| 'H'
			| 'I'
			| 'J'
			| 'K'
			| 'L'
			| 'M'
			| 'N'
			| 'O'
			| 'P'
			| 'Q'
			| 'R'
			| 'S'
			| 'T'
			| 'U'
			| 'V'
			| 'W'
			| 'X'
			| 'Y'
			| 'Z';
		/** A limit on the number of Contact records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the Contact records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'name(asc)'
			| 'name(desc)'
			| 'shared_at(asc)'
			| 'shared_at(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for name, title, email address, address, phone number, web site, instant messenger address, custom fields, related matter name, or company name matching a given string. */
		query?: string;
		/** Filter Contact records to those that currently have access to a given shared resource. */
		shared_resource_id?: number;
		/** Filter Contact records to those that match the given type. */
		type?: 'Company' | 'Person';
		/** Filter Contact records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'contacts.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** Filter Contact's custom_field_values to only include values for the given custom field unique identifiers. */
		custom_field_ids?: Array<number>;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Contact. */
		id: number;
		data: {
			addresses?: Array<{
				/** Name of the Address. */
				name?: 'Work' | 'Home' | 'Billing' | 'Other';
				/** Street. */
				street?: string;
				/** City. */
				city?: string;
				/** Province or state. */
				province?: string;
				/** Postal code or zip code. */
				postal_code?: string;
				/** Country */
				country?: string;
				/** The unique identifier for a single Address associated with the Contact. The keyword `null` is not valid for this field. */
				id?: number;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated Address is present, the Address is deleted from the Contact. */
				_destroy?: boolean;
			}>;
			avatar?: {
				/** The avatar image for the *Contact*, base64-encoded. Must be a valid GIF, JPG, or PNG image of less than 2 megabytes in size. */
				image?: string;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated Avatar is present, the Avatar is deleted from the Contact. */
				_destroy?: boolean;
			};
			/** Notifications will be sent to this email when a resource is shared. */
			clio_connect_email?: string;
			co_counsel_rate?: {
				/** Billing rate if the Contact is a co-counsel. Note: this value can only be provided during PATCH requests. It cannot be provided at the time a Contact is created (i.e. POST requests). */
				rate?: number;
			};
			company?: {
				/** The unique identifier for a single Company associated with the Contact. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** The Currency the contact is associated with. From version 4.0.14, must be one of the account's billing currencies. */
			currency?: Record<string, ClioJsonValue>;
			custom_field_set_associations?: Array<{
				/** The unique identifier for a single CustomFieldSetAssociation associated with the Contact. The keyword `null` is not valid for this field. */
				id?: number;
				/** The order to display the CustomFieldSet in a Contact. If not specified, it is added as the last CustomFieldSet of the Contact. */
				display_order?: number;
				custom_field_set?: {
					/** The unique identifier for a single CustomFieldSet associated with the CustomFieldSetAssociation. The keyword `null` is not valid for this field. */
					id?: number;
				};
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated CustomFieldSetAssociation is present, the CustomFieldSetAssociation is deleted from the Contact. */
				_destroy?: boolean;
			}>;
			custom_field_values?: Array<{
				/** The value of the CustomFieldValue. */
				value?: string;
				custom_field?: {
					/** The unique identifier for a single CustomField associated with the CustomFieldValue. The keyword `null` is not valid for this field. */
					id?: number;
				};
				/** The unique identifier for a single CustomFieldValue associated with the Contact. The keyword `null` is not valid for this field. */
				id?: string;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated CustomFieldValue is present, the CustomFieldValue is deleted from the Contact. */
				_destroy?: boolean;
			}>;
			/** Date of birth of the Contact. */
			date_of_birth?: string;
			email_addresses?: Array<{
				/** The unique identifier for a single EmailAddress associated with the Contact. The keyword `null` is not valid for this field. */
				id?: number;
				/** Name of the EmailAddress. */
				name?: 'Work' | 'Home' | 'Other';
				/** Email address. */
				address?: string;
				/** Whether or not the Contact should be the default email for the Contact. */
				default_email?: boolean;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated EmailAddress is present, the EmailAddress is deleted from the Contact. */
				_destroy?: boolean;
			}>;
			/** First name of the Contact. */
			first_name?: string;
			instant_messengers?: Array<{
				/** Name of the InstantMessenger. */
				name?: 'Work' | 'Personal' | 'Other';
				/** Address of the InstantMessenger. */
				address?: string;
				/** The unique identifier for a single InstantMessenger associated with the Contact. The keyword `null` is not valid for this field. */
				id?: number;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated InstantMessenger is present, the InstantMessenger is deleted from the Contact. */
				_destroy?: boolean;
			}>;
			kyc_field_values?: Array<{
				/** The unique identifier for a single KycFieldValue associated with the Contact. The keyword `null` is not valid for this field. */
				id?: number;
				/** The name of the KYC/KYB field. KYC/KYB fields are available for eligible accounts in Australia, Canada, Channel Islands, Ireland, Isle of Man, New Zealand, and United Kingdom. */
				field_name?: string;
				/** The type of the KYC/KYB field. Must be one of: date, text, picklist. */
				field_type?: 'date' | 'text' | 'picklist';
				/** The value of the KYC/KYB field. */
				field_value?: string;
			}>;
			/** Last name of the Contact. */
			last_name?: string;
			/** LEDES client id of the Contact. */
			ledes_client_id?: string;
			/** Middle name of the Contact. */
			middle_name?: string;
			/** Full name of the Contact. For requirements, see [Contact Name](https://docs.developers.clio.com/clio-manage/api-reference/#tag/Contacts/Contact-Name). */
			name?: string;
			phone_numbers?: Array<{
				/** Name of the PhoneNumber. */
				name?: 'Work' | 'Home' | 'Mobile' | 'Fax' | 'Pager' | 'Skype' | 'Other';
				/** Phone number. */
				number?: string;
				/** Whether or not the PhoneNumber should be the default number for the Contact. */
				default_number?: boolean;
				/** The unique identifier for a single PhoneNumber associated with the Contact. The keyword `null` is not valid for this field. */
				id?: number;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated PhoneNumber is present, the PhoneNumber is deleted from the Contact. */
				_destroy?: boolean;
			}>;
			/** Personal title of the Contact. */
			prefix?: string;
			rate_table_assignment?: {
				/** The unique identifier of the Rate Table to assign to the Contact. Use the keyword `null` to remove the Contact's assignment. Leave out `rate_table_assignment` to keep the current assignment. */
				rate_table_id?: number;
				/** The unique identifier of the Rate Table category to assign to the Contact. Required with `rate_table_id`, and must belong to that Rate Table. */
				rate_table_category_id?: number;
			};
			/** When true, new matters created for this Contact default to requiring UTBMS/LEDES codes on billable time and expense entries. Requires the firm to have mandatory LEDES billing enabled; otherwise the value is ignored. */
			require_utbms_codes?: boolean;
			/** A contact's sales tax number will appear on invoices generated for the Contact. */
			sales_tax_number?: string;
			/** Professional title of the Contact. */
			title?: string;
			/** Type of the Contact. */
			type?: 'Person' | 'Company';
			web_sites?: Array<{
				/** Name of the WebSite. */
				name?:
					| 'Work'
					| 'Personal'
					| 'Twitter'
					| 'Facebook'
					| 'LinkedIn'
					| 'Instant Messenger'
					| 'Other';
				/** URL of the WebSite. */
				address?: string;
				/** The unique identifier for a single WebSite associated with the Contact. The keyword `null` is not valid for this field. */
				id?: number;
				/** Whether or not the Contact should be the default website for the Contact. */
				default_web_site?: boolean;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated WebSite is present, the WebSite is deleted from the Contact. */
				_destroy?: boolean;
			}>;
		};
	};
	'conversationMessages.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			attachment?: {
				/** The document id of the attached document. */
				document_id?: number;
				/** The document version id of the attached document. */
				document_version_id?: number;
			};
			/** The body value. */
			body: string;
			conversation?: {
				/** The unique identifier for a single Conversation associated with this ConversationMessage. */
				id?: number;
			};
			matter?: {
				/** The unique identifier for a single Matter associated with the ConversationMessage. The keyword `null` is not valid for this field. */
				id?: number;
			};
			receivers: Array<{
				/** The unique identifier for a single receiver for this ConversationMessage. */
				id: number;
				/** The type for a single receiver for this ConversationMessage, could be `Contact` or `User`. */
				type: 'Contact' | 'User';
			}>;
			/** The subject value. */
			subject: string;
		};
	};
	'conversationMessages.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ConversationMessage. */
		id: number;
	};
	'conversationMessages.list': {
		/** The unique identifier for a single Conversation. Use the keyword `null` to match those without a ConversationMessage. The list will be filtered to include only the ConversationMessage records with the matching property. */
		conversation_id: number;
		/** Filter ConversationMessage records to those having the `created_at` field on the related Conversation after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter ConversationMessage records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of ConversationMessage records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the ConversationMessage records by the given field. Default: `id(asc)`. */
		order?: 'id(asc)' | 'id(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for `body` matching a given string. */
		query?: string;
		/** Filter ConversationMessage records to those having the `updated_at` field on the related Conversation after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'conversations.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Conversation. */
		id: number;
	};
	'conversations.list': {
		/** Filter archived Conversation records. */
		archived?: boolean;
		/** Filter Conversation records for the contact. */
		contact_id?: number;
		/** Filter Conversation records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Filter Conversation records created on a given date. (Expects an ISO-8601 date). */
		date?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** If set to true, filter Conversation records accessible to any groups of the user. Note that the user may not be member of the conversations. If set to false, filter Conversation records of which the user is a member. */
		for_user?: boolean;
		/** Filter Conversation records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Conversation records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. Use the keyword `null` to match those without a Conversation. The list will be filtered to include only the Conversation records with the matching property. */
		matter_id?: number;
		/** Orders the Conversation records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'last_message_id(asc)'
			| 'last_message_id(desc)'
			| 'matter_id(asc)'
			| 'matter_id(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter Conversation records to those which have been read. */
		read_status?: boolean;
		/** Filter Conversation records to those with or without associated time entries. */
		time_entries?: boolean;
		/** Filter Conversation records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'conversations.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Conversation. */
		id: number;
		data: {
			/** Whether or not the Conversation has been archived. */
			archived?: boolean;
			matter?: {
				/** The unique identifier for a single Matter associated with the Conversation. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Whether or not the Conversation has been read. */
			read?: boolean;
		};
	};
	'creditMemos.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the CreditMemo. */
		id: number;
	};
	'creditMemos.list': {
		/** The unique identifier for a single Contact. The keyword `null` is not valid for this field. The list will be filtered to include only the CreditMemo records with the matching property. */
		contact_id?: number;
		/** Filter CreditMemo records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter CreditMemo records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of CreditMemo records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the CreditMemo records by the given field. Default: `date(asc)`. */
		order?: 'id(asc)' | 'id(desc)' | 'date(asc)' | 'date(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter CreditMemo records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'currencies.list': {
		/** Filter Currency records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Currency records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Currency records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter Currency records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'customActions.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Text label to be displayed on the custom link. */
			label: string;
			/** Target URL which will be opened in a new tab when the user clicks the custom link. */
			target_url: string;
			/** UI reference location within Clio where the link will be displayed. */
			ui_reference:
				| 'activities/show'
				| 'documents/show'
				| 'contacts/show'
				| 'matters/show'
				| 'folders/show';
		};
	};
	'customActions.delete': {
		/** The unique identifier for the CustomAction. */
		id: number;
	};
	'customActions.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the CustomAction. */
		id: number;
	};
	'customActions.list': {
		/** Filter CustomAction records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter CustomAction records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of CustomAction records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter CustomAction records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'customActions.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the CustomAction. */
		id: number;
		data: {
			/** Text label to be displayed on the custom link. */
			label?: string;
			/** Target URL which will be opened in a new tab when the user clicks the custom link. */
			target_url?: string;
			/** UI reference location within Clio where the link will be displayed. */
			ui_reference?:
				| 'activities/show'
				| 'documents/show'
				| 'contacts/show'
				| 'matters/show'
				| 'folders/show';
		};
	};
	'customFieldSets.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The unique identifiers of the custom fields associated with the CustomFieldSet. */
			custom_field_ids?: Array<number>;
			/** Whether or not the CustomFieldSet should be displayed by default. */
			displayed?: boolean;
			/** CustomFieldSet name. */
			name: string;
			/** Type of object the CustomFieldSet is for. */
			parent_type?: 'Contact' | 'Matter';
		};
	};
	'customFieldSets.delete': {
		/** The unique identifier for the CustomFieldSet. */
		id: number;
	};
	'customFieldSets.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the CustomFieldSet. */
		id: number;
	};
	'customFieldSets.list': {
		/** Filter CustomFieldSet records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Filter CustomFieldSet records to those that should be displayed by default. */
		displayed?: boolean;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter CustomFieldSet records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of CustomFieldSet records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the CustomFieldSet records by the given field. Default: `id(asc)`. */
		order?:
			| 'name(asc)'
			| 'name(desc)'
			| 'id(asc)'
			| 'id(desc)'
			| 'parent_type(asc)'
			| 'parent_type(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter CustomFieldSet records to those that have the specified `parent_type`. */
		parent_type?: 'Matter' | 'Contact';
		/** Wildcard search for `name` matching a given string. */
		query?: string;
		/** Filter CustomFieldSet records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'customFieldSets.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the CustomFieldSet. */
		id: number;
		data: {
			/** The unique identifiers of the custom fields associated with the CustomFieldSet. */
			custom_field_ids?: Array<number>;
			/** Whether or not the CustomFieldSet should be displayed by default. */
			displayed?: boolean;
			/** CustomFieldSet name. */
			name?: string;
			/** Type of object the CustomFieldSet is for. */
			parent_type?: 'Contact' | 'Matter';
		};
	};
	'customFields.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The display position of the CustomField. */
			display_order?: number;
			/** Whether or not the CustomField should be displayed by default. */
			displayed?: boolean;
			/** Field type of the CustomField. */
			field_type:
				| 'checkbox'
				| 'contact'
				| 'currency'
				| 'date'
				| 'time'
				| 'email'
				| 'matter'
				| 'numeric'
				| 'picklist'
				| 'text_area'
				| 'text_line'
				| 'url';
			/** CustomField name. */
			name: string;
			/** Type of object the CustomField is for. */
			parent_type: 'Contact' | 'Matter';
			picklist_options?: Array<{
				/** The unique identifier for a single PicklistOption associated with the CustomField. The keyword `null` is not valid for this field. Not required for creating new PicklistOptions, but required for updating or deleting existing ones. */
				id?: number;
				/** The option value. */
				option?: string;
				/** Whether or not the PicklistOption should be deleted. */
				_deleted?: boolean;
			}>;
			/** Whether or not the CustomField should require a value. */
			required?: boolean;
		};
	};
	'customFields.delete': {
		/** The unique identifier for the CustomField. */
		id: number;
	};
	'customFields.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the CustomField. */
		id: number;
	};
	'customFields.list': {
		/** Filter CustomField records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Filter CustomField records to those that have been deleted for future use. */
		deleted?: boolean;
		/** Field type of this custom field */
		field_type?:
			| 'checkbox'
			| 'contact'
			| 'currency'
			| 'date'
			| 'time'
			| 'email'
			| 'matter'
			| 'numeric'
			| 'picklist'
			| 'text_area'
			| 'text_line'
			| 'url';
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter CustomField records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of CustomField records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the CustomField records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'name(asc)'
			| 'name(desc)'
			| 'display_order(asc)'
			| 'display_order(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter CustomField records to those that have the specified `parent_type`. */
		parent_type?: 'matter' | 'contact';
		/** Wildcard search for `name` matching a given string. */
		query?: string;
		/** Filter CustomField records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
		/** Filter CustomField records to those that are visible and required. */
		visible_and_required?: boolean;
	};
	'customFields.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the CustomField. */
		id: number;
		data: {
			/** The display position of the CustomField. */
			display_order?: number;
			/** Whether or not the CustomField should be displayed by default. */
			displayed?: boolean;
			/** CustomField name. */
			name?: string;
			picklist_options?: Array<{
				/** The unique identifier for a single PicklistOption associated with the CustomField. The keyword `null` is not valid for this field. Not required for creating new PicklistOptions, but required for updating or deleting existing ones. */
				id?: number;
				/** The option value. */
				option?: string;
				/** Whether or not the PicklistOption should be deleted. */
				_deleted?: boolean;
			}>;
			/** Whether or not the CustomField should require a value. */
			required?: boolean;
		};
	};
	'damages.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Amount */
			amount: number;
			/** Damage type */
			damage_type: 'special' | 'general' | 'other';
			/** Description */
			description: string;
			/** The unique identifier of the Matter to which the Damage is associated. */
			matter_id: number;
		};
	};
	'damages.delete': {
		/** The unique identifier for the Damage. */
		id: number;
	};
	'damages.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Damage. */
		id: number;
	};
	'damages.list': {
		/** Filter Damage records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Damage records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Damage records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter Damage records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'damages.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Damage. */
		id: number;
		data: {
			/** Amount */
			amount?: number;
			/** Damage type */
			damage_type?: 'special' | 'general' | 'other';
			/** Description */
			description?: string;
		};
	};
	'documentArchives.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			items: Array<{
				/** The unique identifier for a single Document or Folder associated with the DocumentArchive. Use the keyword `null` to specify no association. */
				id: number;
				/** The type of the item to download */
				type: number;
			}>;
		};
	};
	'documentArchives.download': {
		/** The unique identifier for the DocumentArchive. */
		id: number;
	};
	'documentArchives.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the DocumentArchive. */
		id: number;
	};
	'documentAutomations.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			document_template: {
				/** The unique identifier for a single DocumentTemplate associated with the DocumentAutomation. The keyword `null` is not valid for this field. */
				id: number;
			};
			/** The filename the generated document should have. */
			filename: string;
			/** The formats the document should be generated as. It can either be generated as a PDF and/or in whatever type the document template is. */
			formats: Array<'pdf' | 'original'>;
			matter: {
				/** The unique identifier for a single Matter associated with the DocumentAutomation. The keyword `null` is not valid for this field. */
				id: number;
			};
		};
	};
	'documentAutomations.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the DocumentAutomation. */
		id: number;
	};
	'documentAutomations.list': {
		/** Filter DocumentAutomation records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter DocumentAutomation records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of DocumentAutomation records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the DocumentAutomation records by the given field. Default: `id(asc)`. */
		order?: 'id(asc)' | 'id(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter DocumentAutomation records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'documentCategories.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** What the DocumentCategory should be called. */
			name: string;
		};
	};
	'documentCategories.delete': {
		/** The unique identifier for the DocumentCategory. */
		id: number;
	};
	'documentCategories.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the DocumentCategory. */
		id: number;
	};
	'documentCategories.list': {
		/** Filter DocumentCategory records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter DocumentCategory records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of DocumentCategory records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the DocumentCategory records by the given field. Default: `id(asc)`. */
		order?: 'id(asc)' | 'id(desc)' | 'name(asc)' | 'name(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for `name` matching a given string. */
		query?: 'name';
		/** Filter DocumentCategory records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'documentCategories.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the DocumentCategory. */
		id: number;
		data: {
			/** What the DocumentCategory should be called. */
			name?: string;
		};
	};
	'documentTemplates.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			document_category?: {
				/** The unique identifier for a single DocumentCategory associated with the DocumentTemplate. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** A file that contains the DocumentTemplate. The file can be uploaded through a form as application/x-www-form-urlencoded or multipart/form-data request. Alternatively, the file can be converted to a BASE64-encoded string and serialized to JSON. */
			file: string;
			/** The name of the file. The field is required when the file is BASE64-encoded string. */
			filename?: string;
		};
	};
	'documentTemplates.delete': {
		/** The unique identifier for the DocumentTemplate. */
		id: number;
	};
	'documentTemplates.download': {
		/** The unique identifier for the DocumentTemplate. */
		id: number;
	};
	'documentTemplates.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the DocumentTemplate. */
		id: number;
	};
	'documentTemplates.list': {
		/** Filter DocumentTemplate records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter DocumentTemplate records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of DocumentTemplate records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the DocumentTemplate records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'filename(asc)'
			| 'filename(desc)'
			| 'category.name(asc)'
			| 'category.name(desc)'
			| 'last_modified(asc)'
			| 'last_modified(desc)'
			| 'last_modified_by.name(asc)'
			| 'last_modified_by.name(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter DocumentTemplate records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'documentTemplates.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the DocumentTemplate. */
		id: number;
		data: {
			document_category?: {
				/** The unique identifier for a single DocumentCategory associated with the DocumentTemplate. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** A file that contains the DocumentTemplate. The file can be uploaded through a form as application/x-www-form-urlencoded or multipart/form-data request. Alternatively, the file can be converted to a BASE64-encoded string and serialized to JSON. */
			file?: string;
			/** The name of the file. The field is required when the file is BASE64-encoded string. */
			filename?: string;
		};
	};
	'documentVersions.list': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter DocumentVersion records to those with the given `fully_uploaded` status. */
		fully_uploaded?: boolean;
		/** The unique identifier for the DocumentVersion. */
		version_id?: number;
		/** ID of the Document */
		id: number;
		/** A limit on the number of DocumentVersion records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
	};
	'documentVersions.saveAsLatestVersion': {
		/** ID of the Document Version */
		document_version_id: number;
		/** ID of the Document */
		id: number;
	};
	'documents.copy': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Document. */
		id: number;
		data: {
			/** Related communication record. */
			communication_id?: number;
			document_category?: {
				/** The unique identifier for a single DocumentCategory associated with the Document. Use the keyword `null` to specify no association. */
				id?: number;
			};
			external_properties?: Array<{
				/** The unique identifier for a single ExternalProperty associated with the Document. The keyword `null` is not valid for this field. */
				id?: number;
				/** The ExternalProperty name. Note: **there is a limit of 5 external_properties per Document** */
				name?: string;
				/** The ExternalProperty value. */
				value?: string;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated ExternalProperty is present, the ExternalProperty is deleted from the Document. */
				_destroy?: boolean;
			}>;
			/** Name of the original file. */
			filename?: string;
			/** Document name. */
			name?: string;
			parent: {
				/** The unique identifier of the parent object. */
				id: number;
				/** Type of parent object: * "Document" represents an existing Clio document. It is specified when you provide a new revision (or document version) to an existing document. * "Folder" represents a specified folder on Clio by folder id. It if specified when you add / move an item to a folder. *… */
				type: 'Document' | 'Folder' | 'Contact' | 'Matter';
			};
			/** Date and time the document was received (Expects an ISO-8601 timestamp). */
			received_at?: string;
		};
	};
	'documents.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Related communication record. */
			communication_id?: number;
			/** A standard MIME type describing the format of the object data. If the field is not specified, it is determined by the file extension. New versions cannot be added to a document whose latest version is an image, video, audio, or message type, or another non-editable format such as an executable,… */
			content_type?: string;
			document_category?: {
				/** The unique identifier for a single DocumentCategory associated with the Document. Use the keyword `null` to specify no association. */
				id?: number;
			};
			external_properties?: Array<{
				/** The ExternalProperty name. Note: **there is a limit of 5 external_properties per Document** */
				name?: string;
				/** The ExternalProperty value. */
				value?: string;
			}>;
			/** Name of the original file. */
			filename?: string;
			multiparts?: Array<{
				/** The part number of multipart upload. It must be an integer between 1 to 10,000, inclusive. Multipart upload supports upload a single file as a set of parts. Each part is a contiguous portion of the data. A `part_number` uniquely identifies a part and also defines its position within the document… */
				part_number: number;
				/** The size of the part of the upload file in bytes. */
				content_length: string;
				/** The base64-encoded 128-bit MD5 digest of the part data. This header can be used as a message integrity check to verify that the part data is the same data that was originally sent. Although it is optional, we recommend using the Content-MD5 mechanism as an end-to-end integrity check. */
				content_md5?: string;
			}>;
			/** Document name. */
			name: string;
			parent: {
				/** The unique identifier of the parent object. */
				id: number;
				/** Type of parent object: * "Document" represents an existing Clio document. It is specified when you provide a new revision (or document version) to an existing document. * "Folder" represents a specified folder on Clio by folder id. It if specified when you add / move an item to a folder. *… */
				type: 'Document' | 'Folder' | 'Contact' | 'Matter';
			};
			/** Date and time the document was received (Expects an ISO-8601 timestamp). */
			received_at?: string;
		};
	};
	'documents.delete': {
		/** The unique identifier for the Document. */
		id: number;
	};
	'documents.download': {
		/** The unique identifier for a DocumentVersion to be downloaded. Defaults to the latest. */
		document_version_id?: number;
		/** The unique identifier for the Document. */
		id: number;
	};
	'documents.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Document. */
		id: number;
	};
	'documents.list': {
		/** The unique identifier for a single Contact. Use the keyword `null` to match those without a Document. The list will be filtered to include only the Document records with the matching property. */
		contact_id?: number;
		/** Filter Document records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The unique identifier for a single DocumentCategory. Use the keyword `null` to match those without a Document. The list will be filtered to include only the Document records with the matching property. */
		document_category_id?: number;
		/** Filter records to only those with the given external property(s) name set. e.g. `?external_property_name=Name` */
		external_property_name?: string;
		/** Filter records to only those with the given external property(s) value set. Requires external property name as well. e.g. `?external_property_name=Name&external_property_value=Value` */
		external_property_value?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Document records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** Allow trashed Document record to be included. */
		include_deleted?: boolean;
		/** A limit on the number of Document records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filter Document records to those that are locked. */
		locked?: boolean;
		/** The unique identifier for a single Matter. Use the keyword `null` to match those without a Document. The list will be filtered to include only the Document records with the matching property. */
		matter_id?: number;
		/** Orders the Document records by the given field. Default: `id(asc)`. */
		order?:
			| 'document_number(asc)'
			| 'document_number(desc)'
			| 'id(asc)'
			| 'id(desc)'
			| 'name(asc)'
			| 'name(desc)'
			| 'updated_at(asc)'
			| 'updated_at(desc)'
			| 'received_at(asc)'
			| 'received_at(desc)'
			| 'created_at(asc)'
			| 'created_at(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** The unique identifier for a single Folder. Use the keyword `null` to match those without a Document. The list will be filtered to include only the Document records with the matching property. */
		parent_id?: number;
		/** Wildcard search for `name` matching the given string. */
		query?: string;
		/** Filters Document record to those being a child of the parent Folder, or a descendant of the parent Folder. Default is `children`. */
		scope?: 'descendants' | 'children';
		/** Allow Document record being uploaded to be included. */
		show_uncompleted?: boolean;
		/** Filter Document records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'documents.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Document. */
		id: number;
		data: {
			/** Related communication record. */
			communication_id?: number;
			/** Indicates whether to create a new version with the updated filename on rename. This is intended to handle cases where the document extension has been changed; if the document extension has not changed, no new version will be created. */
			copy_version?: boolean;
			document_category?: {
				/** The unique identifier for a single DocumentCategory associated with the Document. Use the keyword `null` to specify no association. */
				id?: number;
			};
			external_properties?: Array<{
				/** The unique identifier for a single ExternalProperty associated with the Document. The keyword `null` is not valid for this field. */
				id?: number;
				/** The ExternalProperty name. Note: **there is a limit of 5 external_properties per Document** */
				name?: string;
				/** The ExternalProperty value. */
				value?: string;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated ExternalProperty is present, the ExternalProperty is deleted from the Document. */
				_destroy?: boolean;
			}>;
			/** Indicates whether document is uploaded. When marking the document fully uploaded, it arises errors when: * The file is not successfully uploaded. * Not all the file parts are uploaded. * The document is already marked as fully uploaded. */
			fully_uploaded?: boolean;
			multiparts?: Array<{
				/** The part number of multipart upload. It must be an integer between 1 to 10,000, inclusive. Multipart upload supports upload a single file as a set of parts. Each part is a contiguous portion of the data. A `part_number` uniquely identifies a part and also defines its position within the document… */
				part_number?: number;
				/** The size of the part of the upload file in bytes. */
				content_length?: string;
				/** The base64-encoded 128-bit MD5 digest of the part data. This header can be used as a message integrity check to verify that the part data is the same data that was originally sent. Although it is optional, we recommend using the Content-MD5 mechanism as an end-to-end integrity check. */
				content_md5?: string;
			}>;
			/** Document name. */
			name?: string;
			parent?: {
				/** The unique identifier of the parent object. */
				id?: number;
				/** Type of parent object: * "Document" represents an existing Clio document. It is specified when you provide a new revision (or document version) to an existing document. * "Folder" represents a specified folder on Clio by folder id. It if specified when you add / move an item to a folder. *… */
				type?: 'Document' | 'Folder' | 'Contact' | 'Matter';
			};
			/** Date and time the document was received (Expects an ISO-8601 timestamp). */
			received_at?: string;
			/** Whether or not a trashed Document should be restored. */
			restore?: boolean;
			/** UUID associated with the document version. UUID is required to mark a document fully uploaded. */
			uuid?: string;
		};
	};
	'emailAddresses.list': {
		/** ID of the Contact */
		contact_id: number;
		/** Filter EmailAddress records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter EmailAddress records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of EmailAddress records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter EmailAddress records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'eventMetrics.list': {
		/** Scope counts to a specific contact */
		contact_id?: number;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Scope counts to a specific matter (takes precedence over contact_id) */
		matter_id?: number;
	};
	'expenseCategories.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Currency of the Expense Category. */
			currency?: Record<string, ClioJsonValue>;
			/** A predefined description that pre-fills the note when this Expense Category is selected on an expense entry. */
			description?: string;
			/** Defaults to unassociated. */
			entry_type?: 'hard_cost' | 'soft_cost' | 'unassociated';
			groups?: Array<{
				/** The unique identifier for a single Group associated with the ExpenseCategory. The keyword `null` is not valid for this field. */
				id?: number;
				/** A flag to determine if this Group should lose access to this ExpenseCategory. */
				_deleted?: boolean;
			}>;
			/** Array of objects, with each object representing an input tax setting that can be applied to a hard cost expense category with 'tax_rate_configuration_id', 'order', and 'rule' as the object properties. */
			input_tax_settings?: Array<{
				/** The unique identifier of the tax rate configuration associated with the input tax setting. */
				tax_rate_configuration_id: number;
				/** The order in which the input tax is applied. Up to two input taxes can be configured — order 1 is applied first, order 2 second. Whether the second compounds on the first depends on its 'rule'. */
				order: number;
				/** Controls how the input tax is applied. 'Pre' calculates it on the base amount; 'Post' compounds it on top of the preceding tax. The input tax with order 1 is always 'Pre'. */
				rule?: 'Pre' | 'Post';
			}>;
			/** Name of the Expense Category. */
			name: string;
			/** Rate of the Expense Category, default is null. */
			rate?: number;
			/** Array of objects, with each object representing a tax setting with 'tax_rate_configuration_id', 'order', and 'rule' properties. */
			tax_settings?: Array<{
				/** The unique identifier of the tax rate configuration associated with the tax setting. */
				tax_rate_configuration_id: number;
				/** The order that the tax setting should be applied in. */
				order: number;
				/** The rule that the tax setting should be applied in. */
				rule?: 'Pre' | 'Post';
			}>;
			utbms_code?: {
				/** The unique identifier for a single UtbmsCode associated with the ExpenseCategory. The keyword `null` is not valid for this field. */
				id?: number;
			};
		};
	};
	'expenseCategories.delete': {
		/** The unique identifier for the ExpenseCategory. */
		id: number;
	};
	'expenseCategories.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ExpenseCategory. */
		id: number;
	};
	'expenseCategories.list': {
		/** Filter ExpenseCategory records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Filter ExpenseCategory records to those that match the given type. */
		entry_type?: 'hard_cost' | 'soft_cost' | 'unassociated';
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** A limit on the number of ExpenseCategory records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the ExpenseCategory records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'name(asc)'
			| 'name(desc)'
			| 'rate(asc)'
			| 'rate(desc)'
			| 'entry_type(asc)'
			| 'entry_type(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Allows matching search on expense category name. */
		query?: string;
		/** Filter ExpenseCategory records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'expenseCategories.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ExpenseCategory. */
		id: number;
		data: {
			/** Currency of the Expense Category. */
			currency?: Record<string, ClioJsonValue>;
			/** A predefined description that pre-fills the note when this Expense Category is selected on an expense entry. */
			description?: string;
			/** Defaults to unassociated. */
			entry_type?: 'hard_cost' | 'soft_cost' | 'unassociated';
			groups?: Array<{
				/** The unique identifier for a single Group associated with the ExpenseCategory. The keyword `null` is not valid for this field. */
				id?: number;
				/** A flag to determine if this Group should lose access to this ExpenseCategory. */
				_deleted?: boolean;
			}>;
			/** Array of objects, with each object representing an input tax setting that can be applied to a hard cost expense category with 'tax_rate_configuration_id', 'order', and 'rule' as the object properties. */
			input_tax_settings?: Array<{
				/** The unique identifier of the tax rate configuration associated with the input tax setting. */
				tax_rate_configuration_id?: number;
				/** The order in which the input tax is applied. Up to two input taxes can be configured — order 1 is applied first, order 2 second. Whether the second compounds on the first depends on its 'rule'. */
				order?: number;
				/** Controls how the input tax is applied. 'Pre' calculates it on the base amount; 'Post' compounds it on top of the preceding tax. The input tax with order 1 is always 'Pre'. */
				rule?: 'Pre' | 'Post';
			}>;
			/** Name of the Expense Category. */
			name?: string;
			/** Rate of the Expense Category, default is null. */
			rate?: number;
			/** Array of objects, with each object representing a tax setting with 'tax_rate_configuration_id', 'order', and 'rule' properties. */
			tax_settings?: Array<{
				/** The unique identifier of the tax rate configuration associated with the tax setting. */
				tax_rate_configuration_id?: number;
				/** The order that the tax setting should be applied in. */
				order?: number;
				/** The rule that the tax setting should be applied in. */
				rule?: 'Pre' | 'Post';
			}>;
			utbms_code?: {
				/** The unique identifier for a single UtbmsCode associated with the ExpenseCategory. The keyword `null` is not valid for this field. */
				id?: number;
			};
		};
	};
	'fixedFeeCategories.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Default amount of the Fixed Fee Category. */
			amount: number;
			/** Currency of the Fixed Fee Category. */
			currency?: Record<string, ClioJsonValue>;
			/** A predefined description that pre-fills the note when this Fixed Fee Category is selected on a fixed fee. */
			description?: string;
			groups?: Array<{
				/** The unique identifier for a single Group associated with the FixedFeeCategory. The keyword `null` is not valid for this field. */
				id?: number;
			}>;
			/** Name of the Fixed Fee Category. */
			name: string;
			utbms_activity?: {
				/** The unique identifier for a single UtbmsActivity associated with the FixedFeeCategory. The keyword `null` is not valid for this field. */
				id?: number;
			};
			utbms_task?: {
				/** The unique identifier for a single UtbmsTask associated with the FixedFeeCategory. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Whether or not the FixedFeeCategory is visible to a co-counsel. */
			visible_to_co_counsel?: boolean;
		};
	};
	'fixedFeeCategories.delete': {
		/** The unique identifier for the FixedFeeCategory. */
		id: number;
	};
	'fixedFeeCategories.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the FixedFeeCategory. */
		id: number;
	};
	'fixedFeeCategories.list': {
		/** Filter FixedFeeCategory records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter FixedFeeCategory records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of FixedFeeCategory records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the FixedFeeCategory records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'name(asc)'
			| 'name(desc)'
			| 'amount(asc)'
			| 'amount(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Allows matching search on fixed fee category name. */
		query?: string;
		/** Filter FixedFeeCategory records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'fixedFeeCategories.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the FixedFeeCategory. */
		id: number;
		data: {
			/** Default amount of the Fixed Fee Category. */
			amount?: number;
			/** Currency of the Fixed Fee Category. */
			currency?: Record<string, ClioJsonValue>;
			/** A predefined description that pre-fills the note when this Fixed Fee Category is selected on a fixed fee. */
			description?: string;
			groups?: Array<{
				/** The unique identifier for a single Group associated with the FixedFeeCategory. The keyword `null` is not valid for this field. */
				id?: number;
				/** A flag to determine if this Group should lose access to this FixedFeeCategory. */
				_deleted?: boolean;
			}>;
			/** Name of the Fixed Fee Category. */
			name?: string;
			utbms_activity?: {
				/** The unique identifier for a single UtbmsActivity associated with the FixedFeeCategory. The keyword `null` is not valid for this field. */
				id?: number;
			};
			utbms_task?: {
				/** The unique identifier for a single UtbmsTask associated with the FixedFeeCategory. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Whether or not the FixedFeeCategory is visible to a co-counsel. */
			visible_to_co_counsel?: boolean;
		};
	};
	'folders.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			document_category?: {
				/** The unique identifier for a single DocumentCategory associated with the Folder. Use the keyword `null` to specify no association. */
				id?: number;
			};
			external_properties?: Array<{
				/** The ExternalProperty name. Note: **there is a limit of 5 external_properties per Folder** */
				name?: string;
				/** The ExternalProperty value. */
				value?: string;
			}>;
			/** Name of the Folder */
			name: string;
			parent: {
				/** The unique identifier of the parent object. */
				id: number;
				/** Type of parent object: * "Folder" represents a specified folder on Clio by folder id. It if specified when you add / move an item to a folder. * "Contact" represents a contact folder on Clio identified by contact id. It is specified when you add / move an item to a contact folder. A contact… */
				type: 'Folder' | 'Contact' | 'Matter';
			};
			/** Whether or not a trashed Folder should be restored. */
			restore?: boolean;
		};
	};
	'folders.delete': {
		/** The unique identifier for the Folder. */
		id: number;
	};
	'folders.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Folder. */
		id: number;
	};
	'folders.list': {
		/** The unique identifier for a single Contact. Use the keyword `null` to match those without a Folder. The list will be filtered to include only the Folder records with the matching property. */
		contact_id?: number;
		/** Filter Folder records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The unique identifier for a single DocumentCategory. Use the keyword `null` to match those without a Folder. The list will be filtered to include only the Folder records with the matching property. */
		document_category_id?: number;
		/** Filter records to only those with the given external property(s) name set. e.g. `?external_property_name=Name` */
		external_property_name?: string;
		/** Filter records to only those with the given external property(s) value set. Requires external property name as well. e.g. `?external_property_name=Name&external_property_value=Value` */
		external_property_value?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Folder records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** Allow trashed Folder record to be included. */
		include_deleted?: boolean;
		/** A limit on the number of Folder records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. Use the keyword `null` to match those without a Folder. The list will be filtered to include only the Folder records with the matching property. */
		matter_id?: number;
		/** Orders the Folder records by the given field. Default: `id(asc)`. */
		order?:
			| 'document_number(asc)'
			| 'document_number(desc)'
			| 'id(asc)'
			| 'id(desc)'
			| 'name(asc)'
			| 'name(desc)'
			| 'updated_at(asc)'
			| 'updated_at(desc)'
			| 'received_at(asc)'
			| 'received_at(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** The unique identifier for a single Folder. When returning the data of the contents of a Folder, the keyword `null` is not valid for this field. If no Folder is provided, it will default to the account's root Folder. When returning the data for all Folders, use the keyword `null` to match those… */
		parent_id?: number;
		/** Wildcard search for `name` matching the given string. */
		query?: string;
		/** Filters Folder record to those being a child of the parent Folder, or a descendant of the parent Folder. Default is `children`. */
		scope?: 'descendants' | 'children';
		/** Filter Folder records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'folders.listContents': {
		/** The unique identifier for a single Contact. Use the keyword `null` to match those without a Folder. The list will be filtered to include only the Folder records with the matching property. */
		contact_id?: number;
		/** Filter Folder records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The unique identifier for a single DocumentCategory. Use the keyword `null` to match those without a Folder. The list will be filtered to include only the Folder records with the matching property. */
		document_category_id?: number;
		/** Filter records to only those with the given external property(s) name set. e.g. `?external_property_name=Name` */
		external_property_name?: string;
		/** Filter records to only those with the given external property(s) value set. Requires external property name as well. e.g. `?external_property_name=Name&external_property_value=Value` */
		external_property_value?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Folder records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** Allow trashed Folder record to be included. */
		include_deleted?: boolean;
		/** A limit on the number of Folder records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. Use the keyword `null` to match those without a Folder. The list will be filtered to include only the Folder records with the matching property. */
		matter_id?: number;
		/** Orders the Folder records by the given field. Default: `id(asc)`. */
		order?:
			| 'document_number(asc)'
			| 'document_number(desc)'
			| 'id(asc)'
			| 'id(desc)'
			| 'name(asc)'
			| 'name(desc)'
			| 'updated_at(asc)'
			| 'updated_at(desc)'
			| 'received_at(asc)'
			| 'received_at(desc)'
			| 'created_at(asc)'
			| 'created_at(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** The unique identifier for a single Folder. When returning the data of the contents of a Folder, the keyword `null` is not valid for this field. If no Folder is provided, it will default to the account's root Folder. When returning the data for all Folders, use the keyword `null` to match those… */
		parent_id?: number;
		/** Wildcard search for `name` matching the given string. */
		query?: string;
		/** Filters Folder record to those being a child of the parent Folder, or a descendant of the parent Folder. Default is `children`. */
		scope?: 'descendants' | 'children';
		/** Allow Folder record being uploaded to be included. */
		show_uncompleted?: boolean;
		/** Filter Folder records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'folders.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Folder. */
		id: number;
		data: {
			document_category?: {
				/** The unique identifier for a single DocumentCategory associated with the Folder. Use the keyword `null` to specify no association. */
				id?: number;
			};
			external_properties?: Array<{
				/** The unique identifier for a single ExternalProperty associated with the Folder. The keyword `null` is not valid for this field. */
				id?: number;
				/** The ExternalProperty name. Note: **there is a limit of 5 external_properties per Folder** */
				name?: string;
				/** The ExternalProperty value. */
				value?: string;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated ExternalProperty is present, the ExternalProperty is deleted from the Folder. */
				_destroy?: boolean;
			}>;
			/** Name of the Folder */
			name?: string;
			parent?: {
				/** The unique identifier of the parent object. */
				id?: number;
				/** Type of parent object: * "Folder" represents a specified folder on Clio by folder id. It if specified when you add / move an item to a folder. * "Contact" represents a contact folder on Clio identified by contact id. It is specified when you add / move an item to a contact folder. A contact… */
				type?: 'Folder' | 'Contact' | 'Matter';
			};
			/** Whether or not a trashed Folder should be restored. */
			restore?: boolean;
		};
	};
	'grantFundingSources.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Name of the GrantFundingSource. */
			name?: string;
		};
	};
	'grantFundingSources.delete': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the GrantFundingSource. */
		id: number;
		data: {
			/** Name of the GrantFundingSource. */
			name?: string;
		};
	};
	'grantFundingSources.list': {
		/** Filter GrantFundingSource records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter GrantFundingSource records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of GrantFundingSource records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filter GrantFundingSource records to those that match the given name. */
		name?: string;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter GrantFundingSource records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'grantFundingSources.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the GrantFundingSource. */
		id: number;
		data: {
			/** Name of the GrantFundingSource. */
			name?: string;
		};
	};
	'grants.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Name of the Grant. */
			name?: string;
		};
	};
	'grants.delete': {
		/** The unique identifier for the Grant. */
		id: number;
	};
	'grants.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Grant. */
		id: number;
	};
	'grants.list': {
		/** Filter Grant records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Grant records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Grant records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filter Grant records to those that match the given name. */
		name?: string;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter Grant records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'grants.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Grant. */
		id: number;
		data: {
			/** Name of the Grant. */
			name?: string;
		};
	};
	'groups.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Name of the Group. */
			name?: string;
		};
	};
	'groups.delete': {
		/** The unique identifier for the Group. */
		id: number;
	};
	'groups.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Group. */
		id: number;
	};
	'groups.list': {
		/** Filter archived Group records. */
		archived?: boolean;
		/** Filter Group records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Group records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Group records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filter Group records to those that match the given name. */
		name?: string;
		/** Orders the Group records by the given field. Default: `id(asc)`. */
		order?: 'id(asc)' | 'id(desc)' | 'name(asc)' | 'name(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for `name` matching a given string. */
		query?: string;
		/** Filter Group records to those that match the given type. */
		type?: 'AccountGroup' | 'AdhocGroup' | 'UserGroup';
		/** Filter Group records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
		/** The unique identifier for a single User. The keyword `null` is not valid for this field. The list will be filtered to include only the Group records with the matching property. */
		user_id?: number;
	};
	'groups.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Group. */
		id: number;
		data: {
			/** Name of the Group. */
			name?: string;
		};
	};
	'interestCharges.delete': {
		/** The unique identifier for the InterestCharge. */
		id: number;
	};
	'interestCharges.list': {
		/** The unique identifier for a single Bill. The keyword `null` is not valid for this field. The list will be filtered to include only the InterestCharge records with the matching property. */
		bill_id?: number;
		/** Filter InterestCharge records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Array containing *InterestCharge* identifiers that should be excluded from the query. */
		exclude_ids?: Array<number>;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter InterestCharge records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of InterestCharge records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter InterestCharge records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'jurisdictions.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Jurisdiction. */
		id: number;
	};
	'jurisdictions.list': {
		/** Filter Jurisdiction records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Jurisdiction records to those set up for this account. */
		for_current_account?: boolean;
		/** Filter Jurisdiction records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Jurisdiction records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the Jurisdiction records by the given field. Default: `id(asc)`. */
		order?: 'description(asc)' | 'description(desc)' | 'id(asc)' | 'id(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for `description` matching a given string. */
		query?: string;
		/** Filter Jurisdiction records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'jurisdictionsToTriggers.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the JurisdictionsToTrigger. */
		id: number;
		/** The unique identifier for the Jurisdiction. */
		jurisdiction_id: number;
	};
	'jurisdictionsToTriggers.list': {
		/** Filter JurisdictionsToTrigger records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter JurisdictionsToTrigger records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** Filter JurisdictionsToTrigger records to those which require addition requirements to be checked (usually specifying trigger time). */
		is_requirements_required?: boolean;
		/** Filter JurisdictionsToTrigger records to those which require a service type to be selected. */
		is_served?: boolean;
		/** The unique identifier for the Jurisdiction. */
		jurisdiction_id: number;
		/** A limit on the number of JurisdictionsToTrigger records to be returned. Limit can range between 1 and 1000. Default: `1000`. */
		limit?: number;
		/** Orders the JurisdictionsToTrigger records by the given field. Default: `id(asc)`. */
		order?: 'description(asc)' | 'description(desc)' | 'id(asc)' | 'id(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for `description` matching a given string. */
		query?: string;
		/** Filter JurisdictionsToTrigger records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'laukCivilCertificatedRates.list': {
		/** Filter by activity. */
		activity?: string;
		/** Filter by activity sub-category. */
		activity_sub_category?: string;
		/** Filter by whether multiple hearings were attended for multiple clients. */
		attended_several_hearings_for_multiple_clients?: boolean;
		/** Filter by category of law. */
		category_of_law?: string;
		/** Filter by change of solicitor status. */
		change_of_solicitor?: boolean;
		/** Filter by court. */
		court?: string;
		/** Filter by SQM eligibility. */
		eligible_for_sqm?: boolean;
		/** Fee scheme */
		fee_scheme?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter by first conducting solicitor status. */
		first_conducting_solicitor?: boolean;
		/** Filter by key. */
		key?: string;
		/** A limit on the number of LaukCivilCertificatedRate records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filter by number of clients. */
		number_of_clients?: string;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter by party. */
		party?: string;
		/** Filter by post-transfer clients represented. */
		post_transfer_clients_represented?: string;
		/** Filter by rate type. */
		rate_type?: string;
		/** Filter by region. */
		region?: string;
		/** Filter by session type. */
		session_type?: string;
		/** Filter by user type. */
		user_type?: string;
	};
	'laukCivilControlledRates.list': {
		/** Filter by activity. */
		activity?: string;
		/** Filter by category of law. */
		category_of_law?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter by key. */
		key?: string;
		/** A limit on the number of LaukCivilControlledRate records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filter by matter type 1. */
		matter_type_1?: number;
		/** Filter by matter type 2. */
		matter_type_2?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter by rate type. */
		rate_type?: string;
		/** Filter by region. */
		region?: string;
	};
	'laukCriminalControlledRates.list': {
		/** Filter by activity. */
		activity?: string;
		/** Filter by category of law. */
		category_of_law?: string;
		/** Filter by counsel. */
		counsel?: string;
		/** Filter by court. */
		court?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter by key. */
		key?: string;
		/** A limit on the number of LaukCriminalControlledRate records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter by rate type. */
		rate_type?: string;
		/** Filter by region. */
		region?: string;
		/** Filter by solicitor type. */
		solicitor_type?: string;
		/** Filter by standard fee category. */
		standard_fee_category?: string;
	};
	'laukExpenseCategories.list': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter by key. */
		key?: string;
		/** A limit on the number of LaukExpenseCategory records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filter by expense name. */
		name?: string;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter by expense practice area. */
		practice_area?: string;
		/** Sets the expense rate returned based on the region. If the region is set to London, it will return the London rate; otherwise, it will return the non-London rate. */
		region: string;
	};
	'lineItems.delete': {
		/** The unique identifier for the LineItem. */
		id: number;
	};
	'lineItems.list': {
		/** The unique identifier for a single Activity. Use the keyword `null` to match those without a LineItem. The list will be filtered to include only the LineItem records with the matching property. */
		activity_id?: number;
		/** The unique identifier for a single Bill. The keyword `null` is not valid for this field. The list will be filtered to include only the LineItem records with the matching property. */
		bill_id?: number;
		/** Filter LineItem records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Set this flag to true to return only LineItems displayed on the bill. */
		display?: boolean;
		/** When true, returns the line items in their saved display order. */
		display_order?: boolean;
		/** Array containing LineItem identifiers that should be excluded from the query. */
		exclude_ids?: Array<number>;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filters LineItem records to match given group ordering. */
		group_ordering?: number;
		/** Filter LineItem records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** The kind of LineItem. */
		kind?: string;
		/** A limit on the number of LineItem records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. Use the keyword `null` to match those without a LineItem. The list will be filtered to include only the LineItem records with the matching property. */
		matter_id?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for `description` or `note` matching a given string. */
		query?: string;
		/** Filter LineItem records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'lineItems.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the LineItem. */
		id: number;
		data: {
			activity?: {
				/** The unique identifier for a single Activity associated with the LineItem. The keyword `null` is not valid for this field. */
				id?: number;
			};
			bill?: {
				/** The unique identifier for a single Bill associated with the LineItem. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** The LineItem date. */
			date?: string;
			/** Description of the LineItem. */
			description?: string;
			discount?: {
				/** Discount rate for the LineItem. */
				rate?: number;
				/** Discount type. This should be set to one of: 'percentage' or 'money'. */
				type?: boolean;
			};
			/** The LineItem group ordering. */
			group_ordering?: number;
			/** The specific type of activity which is associated with the LineItem. */
			kind?: 'Expense' | 'Service' | 'Product' | 'FixedFee';
			matter?: {
				/** The unique identifier for a single Matter associated with the LineItem. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** The note attached to the LineItem. */
			note?: string;
			/** The price of the LineItem. */
			price?: number;
			/** Quantity of the LineItem. */
			quantity?: number;
			/** Whether the LineItem is secondary taxable. */
			secondary_taxable?: boolean;
			/** Array of objects, with each object representing a tax setting with 'tax_rate_configuration_id', 'order', and 'rule' properties. */
			tax_settings?: Array<{
				/** The unique identifier of the tax rate configuration associated with the tax setting. */
				tax_rate_configuration_id?: number;
				/** The order that the tax setting should be applied in. */
				order?: number;
				/** The rule that the tax setting should be applied in. */
				rule?: 'Pre' | 'Post';
			}>;
			/** Whether the LineItem taxable. */
			taxable?: boolean;
			/** Whether the associated activity will be updated. */
			update_original_record?: boolean;
		};
	};
	'logEntries.list': {
		/** Filter LogEntry records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter LogEntry records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of LogEntry records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the LogEntry records by the given field. Default: `id(asc)`. */
		order?: 'id(asc)' | 'id(desc)' | 'accessed_at(asc)' | 'accessed_at(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter LogEntry records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'matterContacts.list': {
		/** IDs of custom fields to include in results. */
		custom_field_ids?: Array<number>;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** A limit on the number of MatterContacts records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filters contact data by matter. */
		matter_id: number;
		/** Orders the MatterContacts records by the given field. Note that `id` is ordered by the `id` of the nested Relationship record. Default: `is_client(asc)`. */
		order?: 'is_client(asc)' | 'is_client(desc)' | 'id(asc)' | 'id(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
	};
	'matterDockets.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			jurisdiction: {
				/** The unique identifier for a single Jurisdiction associated with the MatterDocket. The keyword `null` is not valid for this field. */
				id: number;
			};
			matter: {
				/** The unique identifier for a single Matter associated with the MatterDocket. The keyword `null` is not valid for this field. */
				id: number;
			};
			/** Name of the MatterDocket. */
			name: string;
			/** Start date of the MatterDocket. (Expects an ISO-8601 date). */
			start_date: string;
			/** Start time of the MatterDocket. Required for some triggers. (Expects an ISO-8601 timestamp). */
			start_time?: string;
			trigger: {
				/** The unique identifier for a single Trigger associated with the MatterDocket. The keyword `null` is not valid for this field. */
				id: number;
			};
		};
	};
	'matterDockets.delete': {
		/** The unique identifier for the MatterDocket. */
		id: number;
	};
	'matterDockets.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the MatterDocket. */
		id: number;
	};
	'matterDockets.list': {
		/** Filter MatterDocket records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter MatterDocket records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of MatterDocket records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. The keyword `null` is not valid for this field. The list will be filtered to include only the MatterDocket records with the matching property. */
		matter_id?: number;
		/** Filter MatterDocket records to those with Matters having a specific status. */
		matter_status?: 'open' | 'closed' | 'pending';
		/** Orders the MatterDocket records by the given field. Default: `id(asc)`. */
		order?: 'id(asc)' | 'id(desc)' | 'date(asc)' | 'date(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for `name` matching a given string. */
		query?: string;
		/** The unique identifier for a single ServiceType. Use the keyword `null` to match those without a MatterDocket. The list will be filtered to include only the MatterDocket records with the matching property. */
		service_type_id?: number;
		/** Filter MatterDocket records to those having a specific status. */
		status?: 'not_started,' | 'in_progress,' | 'failed,' | 'completed';
		/** Filter MatterDocket records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'matterDockets.preview': {
		/** The prefix that will be added to the beginning of all court rule event titles */
		event_prefix?: string;
		/** The unique identifier for a single Jurisdiction the account is subscribed to. */
		'jurisdiction[id]': number;
		/** The unique identifier for a single service type. Adjusts deadlines for the method of service. */
		'service_type[id]'?: number;
		/** The date of the triggering event. (Expects an ISO-8601 date). */
		start_date: string;
		/** The time of the triggering event. (Expects an ISO-8601 timestamp). Some triggers only produce events when a time is supplied. */
		start_time?: string;
		/** The unique identifier for a single Trigger within the Jurisdiction, as returned by the Jurisdictions To Triggers endpoint. */
		'trigger[id]': number;
	};
	'matterProtectedFunds.list': {
		/** Filter MatterProtectedFund records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Matter whose protected funds are being returned. */
		id: number;
		/** Filter MatterProtectedFund records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of MatterProtectedFund records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter MatterProtectedFund records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'matterProtectedFunds.listForAccount': {
		/** Filter MatterProtectedFund records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter MatterProtectedFund records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of MatterProtectedFund records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filter by the ID of the matter the protected fund belongs to. */
		matter_id?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter MatterProtectedFund records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'matterStages.list': {
		/** Filter MatterStage records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter MatterStage records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of MatterStage records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** The unique identifier for a single PracticeArea. The keyword `null` is not valid for this field. The list will be filtered to include only the MatterStage records with the matching property. */
		practice_area_id?: number;
		/** Filter MatterStage records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'matterTransfers.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The amount of money to transfer between fund holders. */
			amount: number;
			bank_account: {
				/** The unique identifier for a single BankAccount associated with the MatterTransfer. The keyword `null` is not valid for this field. */
				id: number;
			};
			client: {
				/** The unique identifier for a single Contact associated with the MatterTransfer. The keyword `null` is not valid for this field. */
				id: number;
			};
			/** The date of the MatterTransfer (Expects an ISO-8601 date). */
			date: string;
			/** A detailed description of the MatterTransfer. */
			description?: string;
			destination_matter: {
				/** The unique identifier for a single Matter associated with the MatterTransfer. The keyword `null` is not valid for this field. */
				id: number;
			};
			/** A unique identifier of the current state of the MatterTransfer. Used for optimistic concurrency control. */
			etag: string;
			/** The unique identifier of the MatterTransfer. */
			id: number;
			source_matter: {
				/** The unique identifier for a single Matter associated with the MatterTransfer. The keyword `null` is not valid for this field. */
				id: number;
			};
		};
	};
	'matterTransfers.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the MatterTransfer. */
		id: number;
	};
	'matterTransfers.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the MatterTransfer. */
		id: number;
		data: {
			/** The amount of money to transfer between fund holders. */
			amount?: number;
			bank_account?: {
				/** The unique identifier for a single BankAccount associated with the MatterTransfer. The keyword `null` is not valid for this field. */
				id?: number;
			};
			client?: {
				/** The unique identifier for a single Contact associated with the MatterTransfer. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** The date of the MatterTransfer (Expects an ISO-8601 date). */
			date?: string;
			/** A detailed description of the MatterTransfer. */
			description?: string;
			destination_matter?: {
				/** The unique identifier for a single Matter associated with the MatterTransfer. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** A unique identifier of the current state of the MatterTransfer. Used for optimistic concurrency control. */
			etag?: string;
			/** The unique identifier of the MatterTransfer. */
			id?: number;
			source_matter?: {
				/** The unique identifier for a single Matter associated with the MatterTransfer. The keyword `null` is not valid for this field. */
				id?: number;
			};
		};
	};
	'matters.create': {
		/** Filter Matter's custom_field_values to only include values for the given custom field unique identifiers. */
		custom_field_ids?: Array<number>;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Whether or not the matter is billable. */
			billable?: boolean;
			client: {
				/** The unique identifier for a single Contact associated with the Matter. The keyword `null` is not valid for this field. */
				id: number;
			};
			/** Client Reference string for external uses. */
			client_reference?: string;
			/** Date the Matter was set to closed. (Expects an ISO-8601 date). */
			close_date?: string;
			/** Currency of the matter. From version 4.0.14, must be one of the account's billing currencies. */
			currency?: Record<string, ClioJsonValue>;
			custom_field_set_associations?: Array<{
				/** The order to display the CustomFieldSet in a Matter. If not specified, it is added as the last CustomFieldSet of the Matter. */
				display_order?: number;
				custom_field_set: {
					/** The unique identifier for a single CustomFieldSet associated with the CustomFieldSetAssociation. The keyword `null` is not valid for this field. */
					id: number;
				};
			}>;
			custom_field_values?: Array<{
				/** The value of the CustomFieldValue. */
				value: string;
				custom_field: {
					/** The unique identifier for a single CustomField associated with the CustomFieldValue. The keyword `null` is not valid for this field. */
					id: number;
				};
			}>;
			custom_rate?: {
				/** The type of custom rate for the Matter. */
				type: 'FlatRate' | 'HourlyRate' | 'ContingencyFee';
				rates?: Array<{
					user: {
						/** The unique identifier for a single User associated with the Rate. The keyword `null` is not valid for this field. */
						id: number;
					};
					/** The full amount of the award given. Only valid for ContingencyFee. If given as an empty string, it will reset the ContingencyFee into the unawarded state. */
					award?: number;
					/** Detailed description of the rate. Only valid for ContingencyFee. */
					note?: string;
					/** The date the rate is for. Only valid for ContingencyFee. (Expects an ISO-8601 date). */
					date?: string;
					/** If `type` is `HourlyRate`, it is the dollar amount of the custom rate of the User or Group for the Matter. If `type` is `FlatRate`, it is the dollar amount of the custom fixed fee for the Matter. If `type` is `ContingencyFee`, it is the percentage of the contingency fee awarded to the user for… */
					rate: number;
					activity_description?: {
						/** The unique identifier for a single ActivityDescription associated with the Rate. The keyword `null` is not valid for this field. */
						id?: number;
					};
					group?: {
						/** The unique identifier for a single Group associated with the Rate. The keyword `null` is not valid for this field. */
						id?: number;
					};
				}>;
			};
			/** Detailed description of the Matter. */
			description: string;
			/** Matter reference and label. Depending on the account's manual_matter_numbering setting, this is either read only (generated), or customizable. */
			display_number?: string;
			evergreen_retainer?: {
				/** The trust balance threshold for the Matter. When the balance falls below the threshold, the retainer's associated recipients (firm users) will receive a notification. */
				minimum_threshold?: number;
				recipients?: Array<{
					/** the `id` of a User who will receive the trust balance notification. */
					id?: number;
					/** Used to remove an existing User as a recipient of the trust balance notification. */
					_destroy?: boolean;
				}>;
			};
			group?: {
				/** The unique identifier for a single Group associated with the Matter. Use the keyword `null` to specify no association. */
				id?: number;
			};
			kyc_field_values?: Array<{
				/** The name of the KYC/KYB field. KYC/KYB fields are available for eligible accounts in Australia, Canada, Channel Islands, Ireland, Isle of Man, New Zealand, and United Kingdom. */
				field_name: string;
				/** The type of the KYC/KYB field. Must be one of: date, text, picklist. */
				field_type: 'date' | 'text' | 'picklist';
				/** The value of the KYC/KYB field. */
				field_value: string;
			}>;
			/** Location of the Matter. */
			location?: string;
			matter_budget?: {
				/** Determines whether the matter budget associated with the matter should be destroyed. Only users with matter budget destroy capabilities can destroy matter budgets. */
				_destroy?: boolean;
				/** The amount allocated for the matter. */
				budget?: number;
				/** Determines whether the budget includes expenses in the calculation. */
				include_expenses?: boolean;
				/** Percentage of the budget when it starts notifying users. */
				notification_threshold?: number;
				/** Determine whether to notify users when the matter reaches the notification threshold. */
				notify_users?: boolean;
			};
			matter_stage?: {
				/** The unique identifier for a single MatterStage associated with the Matter. Use the keyword `null` to specify no association. */
				id?: number;
			};
			notification_event_subscribers?: Array<{
				/** The unique identifier for a User to be added as a notification event subscriber to the Matter. */
				user_id: string;
			}>;
			/** Date the Matter was set to open. (Expects an ISO-8601 date). */
			open_date?: string;
			originating_attorney?: {
				/** The unique identifier for a single User associated with the Matter. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Date the Matter was set to pending. (Expects an ISO-8601 date). */
			pending_date?: string;
			practice_area?: {
				/** The unique identifier for a single PracticeArea associated with the Matter. Use the keyword `null` to specify no association. */
				id?: number;
			};
			rate_table_assignment?: {
				/** The unique identifier of the Rate Table to assign to the Matter. Use the keyword `null` to remove the Matter's assignment. Leave out `rate_table_assignment` to keep the current assignment; a new Matter then takes its client's assignment, if the client has one. */
				rate_table_id: number;
				/** The unique identifier of the Rate Table category to assign to the Matter. Required with `rate_table_id`, and must belong to that Rate Table. */
				rate_table_category_id: number;
			};
			relationships?: Array<{
				/** Describe the relationship between a Contact and a Matter. */
				description: string;
				contact: {
					/** The unique identifier for a single Contact associated with the Relationship. The keyword `null` is not valid for this field. */
					id: number;
				};
			}>;
			/** When true, billable time and expense entries on this Matter must include the required UTBMS/LEDES codes before they can be saved. Requires the firm to have mandatory LEDES billing enabled; otherwise the value is ignored. */
			require_utbms_codes?: boolean;
			/** Defaults to false. Resets the matter's number based on the account's matter numbering scheme. */
			reset_matter_number?: boolean;
			responsible_attorney?: {
				/** The unique identifier for a single User associated with the Matter. The keyword `null` is not valid for this field. */
				id?: number;
			};
			responsible_staff?: {
				/** The unique identifier for a single User associated with the Matter. The keyword `null` is not valid for this field. */
				id?: number;
			};
			split_invoice_payers?: Array<{
				/** Contact id for the matter payer. */
				contact_id: number;
				/** Boolean indication to send a split invoice to all bill recipients. */
				send_to_bill_recipients?: boolean;
				/** The split portion for the payer. */
				split_portion: number;
			}>;
			/** Matter status. */
			status?: 'open' | 'closed' | 'pending';
			statute_of_limitations?: {
				/** The task status of Statue of Limitations. Users without advanced tasks are allowed to select `Complete' or `Pending` only. */
				status?: 'pending' | 'in_progress' | 'in_review' | 'complete' | 'draft';
				/** The due date of Statute of Limitations. (Expects an ISO-8601 date). */
				due_at?: string;
				reminders?: Array<{
					/** Time measured in `duration_unit` to remind user before the subject. */
					duration_value: number;
					/** Unit to measure the duration value in. */
					duration_unit: string;
					notification_method: {
						/** The unique identifier for a single NotificationMethod associated with the Reminder. The keyword `null` is not valid for this field. */
						id: number;
					};
				}>;
			};
			task_template_list_instances?: Array<{
				task_template_list: {
					/** The unique identifier for a single TaskTemplateList associated with the TaskTemplateListInstance. The keyword `null` is not valid for this field. */
					id: number;
				};
				/** The id of the user to assign the task template list to. */
				assignee_id?: number;
				/** Whether or not task list assignees should be notified when the task list is assigned to a matter. */
				notify_assignees?: boolean;
				/** Due date of the tasks. (Expects an ISO-8601 date). */
				due_at?: string;
			}>;
		};
	};
	'matters.delete': {
		/** The unique identifier for the Matter. */
		id: number;
	};
	'matters.get': {
		/** Filter Matter's custom_field_values to only include values for the given custom field unique identifiers. */
		custom_field_ids?: Array<number>;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Matter. */
		id: number;
	};
	'matters.list': {
		/** Filter Matter records to those which are billable. */
		billable?: boolean;
		/** The unique identifier for a single Contact. The keyword `null` is not valid for this field. The list will be filtered to include only the Matter records with the matching property. */
		client_id?: number;
		/** Filter Matter records by the close date. The date should be provided in the format YYYY-MM-DD. e.g. `?close_date==2020-01-01`, `?close_date=<=2021-12-31` You can provide more than one value to narrow the results of this filter. You can do so by passing several individual values and appending… */
		close_date?: Array<'>DATE' | '>=DATE' | '=DATE' | '<=DATE' | '<DATE'>;
		/** Filter Matter records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Filter Matter records to those of a specific currency. */
		currency_id?: number;
		/** Filter Matter's custom_field_values to only include values for the given custom field unique identifiers. */
		custom_field_ids?: Array<number>;
		/** Filter records to only those with the given custom field(s) set. The value is compared using the operator provided, or, if the value type only supports one operator, the supported operator is used. In the latter case, no check for operator is performed on the input string. The key for the custom… */
		custom_field_values?: '=' | '<' | '>' | '<=' | '>=';
		/** Filter Matter records by whether evergreen trust auto-generation is enabled. */
		evergreen_retainer_filter?: boolean;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for a single Grant. Use the keyword `null` to match those without a Matter. The list will be filtered to include only the Matter records with the matching property. */
		grant_id?: number;
		/** The unique identifier for a single Group. The keyword `null` is not valid for this field. The list will be filtered to include only the Matter records with the matching property. */
		group_id?: number;
		/** Filter Matter records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Matter records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single NotificationEventSubscriber. Use the keyword `null` to match those without a Matter. The list will be filtered to include only the Matter records with the matching property. */
		notification_event_subscriber_user_id?: number;
		/** Filter Matter records by the open date. The date should be provided in the format YYYY-MM-DD. e.g. `?open_date==2020-01-01`, `?open_date=<=2021-12-31` You can provide more than one value to narrow the results of this filter. You can do so by passing several individual values and appending `[]`… */
		open_date?: Array<'>DATE' | '>=DATE' | '=DATE' | '<=DATE' | '<DATE'>;
		/** Orders the Matter records by the given field. Default: `id(asc)`. */
		order?:
			| 'display_number(asc)'
			| 'display_number(desc)'
			| 'custom_number(asc)'
			| 'custom_number(desc)'
			| 'id(asc)'
			| 'id(desc)'
			| 'client.name(asc)'
			| 'client.name(desc)'
			| 'clients(asc)'
			| 'clients(desc)'
			| 'open_date(asc)'
			| 'open_date(desc)'
			| 'practice_area.name(asc)'
			| 'practice_area.name(desc)'
			| 'matter_stage.name(asc)'
			| 'matter_stage.name(desc)'
			| 'responsible_attorney.name(asc)'
			| 'responsible_attorney.name(desc)'
			| 'close_date(asc)'
			| 'close_date(desc)'
			| 'pending_date(asc)'
			| 'pending_date(desc)'
			| 'updated_at(asc)'
			| 'updated_at(desc)'
			| 'created_at(asc)'
			| 'created_at(desc)'
			| 'statute_of_limitations.due_at(asc)'
			| 'statute_of_limitations.due_at(desc)'
			| 'originating_attorney.name(asc)'
			| 'originating_attorney.name(desc)'
			| 'grants(asc)'
			| 'grants(desc)'
			| 'matter_stage_updated_at(asc)'
			| 'matter_stage_updated_at(desc)';
		/** The unique identifier for a single User. Use the keyword `null` to match those without a Matter. The list will be filtered to include only the Matter records with the matching property. */
		originating_attorney_id?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter Matter records by the pending date. The date should be provided in the format YYYY-MM-DD. e.g. `?pending_date==2020-01-01`, `?pending_date=<=2021-12-31` You can provide more than one value to narrow the results of this filter. You can do so by passing several individual values and… */
		pending_date?: Array<'>DATE' | '>=DATE' | '=DATE' | '<=DATE' | '<DATE'>;
		/** The unique identifier for a single PracticeArea. The keyword `null` is not valid for this field. The list will be filtered to include only the Matter records with the matching property. */
		practice_area_id?: number;
		/** Wildcard search for `display_number`, `number` or `description` matching a given string, as well as the `first_name`, `last_name` or `name` of the associated client. */
		query?: string;
		/** The unique identifier for a single User. Use the keyword `null` to match those without a Matter. The list will be filtered to include only the Matter records with the matching property. */
		responsible_attorney_id?: number;
		/** The unique identifier for a single User. Use the keyword `null` to match those without a Matter. The list will be filtered to include only the Matter records with the matching property. */
		responsible_staff_id?: number;
		/** Filter Matter records to those with a given status. It accepts comma-separated statuses, e.g. `open,pending`. */
		status?: 'open' | 'closed' | 'pending';
		/** The unique identifier for a single NotificationEventSubscriber. Use the keyword `null` to match those without a Matter. The list will be filtered to include only the Matter records with the matching property. */
		subscriber_user_id?: number;
		/** Filter Matter records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'matters.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** Filter Matter's custom_field_values to only include values for the given custom field unique identifiers. */
		custom_field_ids?: Array<number>;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Matter. */
		id: number;
		data: {
			/** Whether or not the matter is billable. */
			billable?: boolean;
			client?: {
				/** The unique identifier for a single Contact associated with the Matter. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Client Reference string for external uses. */
			client_reference?: string;
			/** Date the Matter was set to closed. (Expects an ISO-8601 date). */
			close_date?: string;
			/** Currency of the matter. From version 4.0.14, must be one of the account's billing currencies. */
			currency?: Record<string, ClioJsonValue>;
			custom_field_set_associations?: Array<{
				/** The unique identifier for a single CustomFieldSetAssociation associated with the Matter. The keyword `null` is not valid for this field. */
				id?: number;
				/** The order to display the CustomFieldSet in a Matter. If not specified, it is added as the last CustomFieldSet of the Matter. */
				display_order?: number;
				custom_field_set?: {
					/** The unique identifier for a single CustomFieldSet associated with the CustomFieldSetAssociation. The keyword `null` is not valid for this field. */
					id?: number;
				};
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated CustomFieldSetAssociation is present, the CustomFieldSetAssociation is deleted from the Matter. */
				_destroy?: boolean;
			}>;
			custom_field_values?: Array<{
				/** The value of the CustomFieldValue. */
				value?: string;
				custom_field?: {
					/** The unique identifier for a single CustomField associated with the CustomFieldValue. The keyword `null` is not valid for this field. */
					id?: number;
				};
				/** The unique identifier for a single CustomFieldValue associated with the Matter. The keyword `null` is not valid for this field. */
				id?: string;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated CustomFieldValue is present, the CustomFieldValue is deleted from the Matter. */
				_destroy?: boolean;
			}>;
			custom_rate?: {
				/** The type of custom rate for the Matter. */
				type?: 'FlatRate' | 'HourlyRate' | 'ContingencyFee';
				rates?: Array<{
					user?: {
						/** The unique identifier for a single User associated with the Rate. The keyword `null` is not valid for this field. */
						id?: number;
					};
					/** The full amount of the award given. Only valid for ContingencyFee. If given as an empty string, it will reset the ContingencyFee into the unawarded state. */
					award?: number;
					/** Detailed description of the rate. Only valid for ContingencyFee. */
					note?: string;
					/** The date the rate is for. Only valid for ContingencyFee. (Expects an ISO-8601 date). */
					date?: string;
					/** If `type` is `HourlyRate`, it is the dollar amount of the custom rate of the User or Group for the Matter. If `type` is `FlatRate`, it is the dollar amount of the custom fixed fee for the Matter. If `type` is `ContingencyFee`, it is the percentage of the contingency fee awarded to the user for… */
					rate?: number;
					/** The unique identifier for a single Rate associated with the Matter. The keyword `null` is not valid for this field. */
					id?: number;
					/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated Rate is present, the Rate is deleted from the Matter. */
					_destroy?: boolean;
					activity_description?: {
						/** The unique identifier for a single ActivityDescription associated with the Rate. The keyword `null` is not valid for this field. */
						id?: number;
					};
					group?: {
						/** The unique identifier for a single Group associated with the Rate. The keyword `null` is not valid for this field. */
						id?: number;
					};
				}>;
			};
			/** Detailed description of the Matter. */
			description?: string;
			/** Matter reference and label. Depending on the account's manual_matter_numbering setting, this is either read only (generated), or customizable. */
			display_number?: string;
			evergreen_retainer?: {
				/** The trust balance threshold for the Matter. When the balance falls below the threshold, the retainer's associated recipients (firm users) will receive a notification. */
				minimum_threshold?: number;
				/** If this flag is set to `true`, the trust balance notification will be deleted from the Matter. */
				_destroy?: boolean;
				recipients?: Array<{
					/** the `id` of a User who will receive the trust balance notification. */
					id?: number;
					/** Used to remove an existing User as a recipient of the trust balance notification. */
					_destroy?: boolean;
				}>;
			};
			group?: {
				/** The unique identifier for a single Group associated with the Matter. Use the keyword `null` to specify no association. */
				id?: number;
			};
			kyc_field_values?: Array<{
				/** The unique identifier for a single KycFieldValue associated with the Matter. The keyword `null` is not valid for this field. */
				id?: number;
				/** The name of the KYC/KYB field. KYC/KYB fields are available for eligible accounts in Australia, Canada, Channel Islands, Ireland, Isle of Man, New Zealand, and United Kingdom. */
				field_name?: string;
				/** The type of the KYC/KYB field. Must be one of: date, text, picklist. */
				field_type?: 'date' | 'text' | 'picklist';
				/** The value of the KYC/KYB field. */
				field_value?: string;
			}>;
			/** Location of the Matter. */
			location?: string;
			matter_budget?: {
				/** Determines whether the matter budget associated with the matter should be destroyed. Only users with matter budget destroy capabilities can destroy matter budgets. */
				_destroy?: boolean;
				/** The amount allocated for the matter. */
				budget?: number;
				/** Determines whether the budget includes expenses in the calculation. */
				include_expenses?: boolean;
				/** Percentage of the budget when it starts notifying users. */
				notification_threshold?: number;
				/** Determine whether to notify users when the matter reaches the notification threshold. */
				notify_users?: boolean;
			};
			matter_stage?: {
				/** The unique identifier for a single MatterStage associated with the Matter. Use the keyword `null` to specify no association. */
				id?: number;
			};
			notification_event_subscribers?: Array<{
				/** The unique identifier for a User to be added as a notification event subscriber to the Matter. */
				user_id?: string;
				/** The unique identifier for this notification event subscriber. */
				id?: number;
				/** Whether or not the notification event subscriber should be deleted. */
				_destroy?: boolean;
			}>;
			/** Date the Matter was set to open. (Expects an ISO-8601 date). */
			open_date?: string;
			originating_attorney?: {
				/** The unique identifier for a single User associated with the Matter. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Date the Matter was set to pending. (Expects an ISO-8601 date). */
			pending_date?: string;
			practice_area?: {
				/** The unique identifier for a single PracticeArea associated with the Matter. Use the keyword `null` to specify no association. */
				id?: number;
			};
			rate_table_assignment?: {
				/** The unique identifier of the Rate Table to assign to the Matter. Use the keyword `null` to remove the Matter's assignment. Leave out `rate_table_assignment` to keep the current assignment; a new Matter then takes its client's assignment, if the client has one. */
				rate_table_id?: number;
				/** The unique identifier of the Rate Table category to assign to the Matter. Required with `rate_table_id`, and must belong to that Rate Table. */
				rate_table_category_id?: number;
			};
			relationships?: Array<{
				/** Describe the relationship between a Contact and a Matter. */
				description?: string;
				contact?: {
					/** The unique identifier for a single Contact associated with the Relationship. The keyword `null` is not valid for this field. */
					id?: number;
				};
				/** The unique identifier for a single Relationship associated with the Matter. The keyword `null` is not valid for this field. */
				id?: number;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated Relationship is present, the Relationship is deleted from the Matter. */
				_destroy?: boolean;
			}>;
			/** When true, billable time and expense entries on this Matter must include the required UTBMS/LEDES codes before they can be saved. Requires the firm to have mandatory LEDES billing enabled; otherwise the value is ignored. */
			require_utbms_codes?: boolean;
			/** Defaults to false. Resets the matter's number based on the account's matter numbering scheme. */
			reset_matter_number?: boolean;
			responsible_attorney?: {
				/** The unique identifier for a single User associated with the Matter. The keyword `null` is not valid for this field. */
				id?: number;
			};
			responsible_staff?: {
				/** The unique identifier for a single User associated with the Matter. The keyword `null` is not valid for this field. */
				id?: number;
			};
			split_invoice_payers?: Array<{
				/** Contact id for the matter payer. */
				contact_id?: number;
				/** The id for the payer. */
				id?: number;
				/** Boolean indication to send a split invoice to all bill recipients. */
				send_to_bill_recipients?: boolean;
				/** The split portion for the payer. */
				split_portion?: number;
				/** If this flag is set to `true`, the split invoice payer will be deleted from the Matter. */
				_destroy?: boolean;
			}>;
			/** Matter status. */
			status?: 'open' | 'closed' | 'pending';
			statute_of_limitations?: {
				/** The task status of Statue of Limitations. Users without advanced tasks are allowed to select `Complete' or `Pending` only. */
				status?: 'pending' | 'in_progress' | 'in_review' | 'complete' | 'draft';
				/** The due date of Statute of Limitations. (Expects an ISO-8601 date). */
				due_at?: string;
				reminders?: Array<{
					/** Time measured in `duration_unit` to remind user before the subject. */
					duration_value?: number;
					/** Unit to measure the duration value in. */
					duration_unit?: string;
					notification_method?: {
						/** The unique identifier for a single NotificationMethod associated with the Reminder. The keyword `null` is not valid for this field. */
						id?: number;
					};
					/** The unique identifier for a single Reminder associated with the Matter. The keyword `null` is not valid for this field. */
					id?: number;
					/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated Reminder is present, the Reminder is deleted from the Matter. */
					_destroy?: boolean;
				}>;
			};
			task_template_list_instances?: Array<{
				task_template_list?: {
					/** The unique identifier for a single TaskTemplateList associated with the TaskTemplateListInstance. The keyword `null` is not valid for this field. */
					id?: number;
				};
				/** The id of the user to assign the task template list to. */
				assignee_id?: number;
				/** Whether or not task list assignees should be notified when the task list is assigned to a matter. */
				notify_assignees?: boolean;
				/** Due date of the tasks. (Expects an ISO-8601 date). */
				due_at?: string;
			}>;
		};
	};
	'medicalBills.delete': {
		/** The unique identifier for the Medical Bill. */
		id: number;
	};
	'medicalBills.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Medical Bill. */
		id: number;
		data: {
			/** Adjustment */
			adjustment?: number;
			/** Amount */
			amount?: number;
			/** Balance */
			balance?: number;
			/** Bill Date (Expects an ISO-8601 date). */
			bill_date?: string;
			/** Bill Received Date (Expects an ISO-8601 date). */
			bill_received_date?: string;
			/** Mark balance as lien, outstanding balance, or neither. If left out, blank or unknown on update, the balance keeps its current type. */
			mark_balance_type_as?: 'lien' | 'outstanding_balance' | 'neither';
			/** Name */
			name?: string;
			payers?: Array<{
				/** Lien amount. */
				amount?: number;
				/** Lien holder ID */
				holder_id?: number;
				/** Mark record as Lien. */
				mark_as_lien?: boolean;
			}>;
		};
	};
	'medicalRecords.delete': {
		/** The unique identifier for the MedicalRecord. */
		id: number;
	};
	'medicalRecords.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the MedicalRecord. */
		id: number;
		data: {
			/** End date for Medical Record. */
			end_date?: string;
			/** Start date for Medical Record. */
			start_date?: string;
		};
	};
	'medicalRecordsRequests.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Follow up date for Medical Bills. (Expects an ISO-8601 date). */
			bills_follow_up_date?: string;
			/** Requested date for Medical Bills. (Expects an ISO-8601 date). */
			bills_request_date?: string;
			/** Current status for the Medical Bills. */
			bills_status:
				| 'not_yet_requested'
				| 'requested'
				| 'received'
				| 'incomplete'
				| 'certified';
			/** Detailed description of the Medical Records Detail. */
			description?: string;
			/** True or false value to record if the treatment has been completed. */
			in_treatment: boolean;
			/** The ID of the matter that the Medical Records Detail belongs to. */
			matter_id: number;
			medical_bills?: Array<{
				/** Adjustment for Medical Bill. */
				adjustment: number;
				/** Amount for Medical Bill. */
				amount: number;
				/** Balance for Medical Bill. */
				balance: number;
				/** Bill date for Medical Bill. (Expects an ISO-8601 date). */
				bill_date?: string;
				/** Bill received date for Medical Bill. (Expects an ISO-8601 date). */
				bill_received_date?: string;
				/** The unique identifier for a single Damage associated with the MedicalRecordsRequest. The keyword `null` is not valid for this field. */
				document_id?: number;
				/** Name for Medical Bill. */
				name: string;
				/** Mark balance as lien, outstanding balance, or neither */
				mark_balance_type_as: 'lien' | 'outstanding_balance' | 'neither';
				payers?: Array<{
					/** Lien amount. */
					amount: number;
					/** The unique identifier for a single Damage associated with the MedicalRecordsRequest. The keyword `null` is not valid for this field. */
					holder_id: number;
					/** Mark record as Lien. */
					mark_as_lien: boolean;
				}>;
			}>;
			/** The unique identifier for a single Medical Provider associated with this Medical Records Detail. */
			medical_provider_id: number;
			medical_records?: Array<{
				/** The unique identifier for a single MedicalRecord associated with the MedicalRecordsRequest. The keyword `null` is not valid for this field. */
				document_id: number;
				/** End date for Medical Record. */
				end_date?: string;
				/** Start date for Medical Record. */
				start_date?: string;
			}>;
			/** Follow up date for Medical Records. (Expects an ISO-8601 date). */
			records_follow_up_date?: string;
			/** Requested date for Medical Records. (Expects an ISO-8601 date). */
			records_request_date?: string;
			/** Current status for the Medical Records. */
			records_status:
				| 'not_yet_requested'
				| 'requested'
				| 'received'
				| 'incomplete'
				| 'certified';
			/** End date for the treatment. (Expects an ISO-8601 date). */
			treatment_end_date?: string;
			/** Start date for the treatment. (Expects an ISO-8601 date). */
			treatment_start_date?: string;
		};
	};
	'medicalRecordsRequests.delete': {
		/** The unique identifier for the Medical Records Detail. */
		id: number;
	};
	'medicalRecordsRequests.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Medical Records Detail. */
		id: number;
	};
	'medicalRecordsRequests.list': {
		/** Filter Medical Records Detail records to those whose medical bills request has one of the given statuses. Give one or more statuses. The keyword `null` is not valid for this field. */
		bills_status?: Array<
			| 'not_yet_requested'
			| 'requested'
			| 'received'
			| 'incomplete'
			| 'certified'
		>;
		/** Filter MedicalRecordsRequest records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter MedicalRecordsRequest records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** Filter Medical Records Detail records by treatment status: `true` for in treatment, `false` for treatment complete. Records with no treatment status match neither value. The keyword `null` is not valid for this field. */
		in_treatment?: boolean;
		/** A limit on the number of Medical Records Detail records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter Medical Records Detail records to those whose medical records request has one of the given statuses. Give one or more statuses. The keyword `null` is not valid for this field. */
		records_status?: Array<
			| 'not_yet_requested'
			| 'requested'
			| 'received'
			| 'incomplete'
			| 'certified'
		>;
		/** Filters Medical Records data by treatment end date. */
		treatment_end_date?: string;
		/** Filters Medical Records data by treatment start date. */
		treatment_start_date?: string;
		/** Filter MedicalRecordsRequest records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'medicalRecordsRequests.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Medical Records Detail. */
		id: number;
		data: {
			/** Follow up date for Medical Bills. (Expects an ISO-8601 date). */
			bills_follow_up_date?: string;
			/** Requested date for Medical Bills. (Expects an ISO-8601 date). */
			bills_request_date?: string;
			/** Current status for the Medical Bills. */
			bills_status?:
				| 'not_yet_requested'
				| 'requested'
				| 'received'
				| 'incomplete'
				| 'certified';
			/** Detailed description of the Medical Records Detail. */
			description?: string;
			/** True or false value to record if the treatment has been completed. */
			in_treatment?: boolean;
			medical_bills?: Array<{
				/** Adjustment for Medical Bill. */
				adjustment?: number;
				/** Amount for Medical Bill. */
				amount?: number;
				/** Balance for Medical Bill. */
				balance?: number;
				/** Bill date for Medical Bill. (Expects an ISO-8601 date). */
				bill_date?: string;
				/** Bill received date for Medical Bill. (Expects an ISO-8601 date). */
				bill_received_date?: string;
				/** The unique identifier for a single Damage associated with the MedicalRecordsRequest. The keyword `null` is not valid for this field. */
				document_id?: number;
				/** Name for Medical Bill. */
				name?: string;
				/** Mark balance as lien, outstanding balance, or neither */
				mark_balance_type_as?: 'lien' | 'outstanding_balance' | 'neither';
				payers?: Array<{
					/** Lien amount. */
					amount?: number;
					/** The unique identifier for a single Damage associated with the MedicalRecordsRequest. The keyword `null` is not valid for this field. */
					holder_id?: number;
					/** Mark record as Lien. */
					mark_as_lien?: boolean;
				}>;
			}>;
			/** The unique identifier for a single Medical Provider associated with this Medical Records Detail. */
			medical_provider_id?: number;
			medical_records?: Array<{
				/** The unique identifier for a single MedicalRecord associated with the MedicalRecordsRequest. The keyword `null` is not valid for this field. */
				document_id?: number;
				/** End date for Medical Record. */
				end_date?: string;
				/** Start date for Medical Record. */
				start_date?: string;
			}>;
			/** Follow up date for Medical Records. (Expects an ISO-8601 date). */
			records_follow_up_date?: string;
			/** Requested date for Medical Records. (Expects an ISO-8601 date). */
			records_request_date?: string;
			/** Current status for the Medical Records. */
			records_status?:
				| 'not_yet_requested'
				| 'requested'
				| 'received'
				| 'incomplete'
				| 'certified';
			/** End date for the treatment. (Expects an ISO-8601 date). */
			treatment_end_date?: string;
			/** Start date for the treatment. (Expects an ISO-8601 date). */
			treatment_start_date?: string;
		};
	};
	'myEvents.delete': {
		/** The unique identifier for the MyEvent. */
		id: number;
	};
	'myEvents.list': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** A limit on the number of MyEvent records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
	};
	'myEvents.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the MyEvent. */
		id: number;
		data: {
			/** Indicates whether the event notification should be marked as read by the current user. If `false` the event status is reset to unread. */
			marked_as_read?: boolean;
		};
	};
	'notes.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			contact: {
				/** The unique identifier for a single Contact associated with the Note. The keyword null is not valid for this field. Required only if the Note type is `"Contact"`. */
				id: number;
			};
			/** Date for the Note. (Expects an ISO-8601 date). */
			date?: string;
			/** Note body in text. This Note supports rich text when setting the `detail_text_type` field to `rich_text`. With supported tags such as `<a>`, `<b>`, `<br>`, `<div>`, `<em>`, `<i>` `<li>`, `<ol>`, `<p>`, `<s>`, `<strong>`, `<u>` and `<ul>`. This Note also supports attributes such as `href`, `rel`,… */
			detail?: string;
			/** The type of text in the detail field. */
			detail_text_type?: string;
			matter: {
				/** The unique identifier for a single Matter associated with the Note. The keyword null is not valid for this field. Required only if the Note type is `"Matter"`. */
				id: number;
			};
			notification_event_subscribers?: Array<{
				/** The unique identifier for a User to be added as a notification event subscriber to the Note. */
				user_id: string;
			}>;
			/** Note subject. */
			subject?: string;
			/** Note type. */
			type: 'Matter' | 'Contact';
		};
	};
	'notes.delete': {
		/** The unique identifier for the Note. */
		id: number;
	};
	'notes.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Note. */
		id: number;
	};
	'notes.list': {
		/** The unique identifier for a single Contact. The keyword `null` is not valid for this field. The list will be filtered to include only the Note records with the matching property. */
		contact_id?: number;
		/** Filter Note records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Note records to those with or without associated time entries. */
		has_time_entries?: boolean;
		/** Filter Note records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Note records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. The keyword `null` is not valid for this field. The list will be filtered to include only the Note records with the matching property. */
		matter_id?: number;
		/** Orders the Note records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'date(asc)'
			| 'date(desc)'
			| 'author(asc)'
			| 'author(desc)'
			| 'updated_at(asc)'
			| 'updated_at(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search across note subject and detail. */
		query?: string;
		/** Filter Note records to those of the specified type. */
		type: 'Matter' | 'Contact';
		/** Filter Note records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'notes.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Note. */
		id: number;
		data: {
			/** Date for the Note. (Expects an ISO-8601 date). */
			date?: string;
			/** Note body in text. This Note supports rich text when setting the `detail_text_type` field to `rich_text`. With supported tags such as `<a>`, `<b>`, `<br>`, `<div>`, `<em>`, `<i>` `<li>`, `<ol>`, `<p>`, `<s>`, `<strong>`, `<u>` and `<ul>`. This Note also supports attributes such as `href`, `rel`,… */
			detail?: string;
			/** The type of text in the detail field. */
			detail_text_type?: string;
			notification_event_subscribers?: Array<{
				/** The unique identifier for a User to be added as a notification event subscriber to the Note. */
				user_id?: string;
				/** The unique identifier for this notification event subscriber. */
				id?: number;
				/** Whether or not the notification event subscriber should be deleted. */
				_destroy?: boolean;
			}>;
			/** Note subject. */
			subject?: string;
		};
	};
	'outstandingClientBalances.list': {
		/** The unique identifier for a single Contact. Use the keyword `null` to match those without a OutstandingClientBalance. The list will be filtered to include only the OutstandingClientBalance records with the matching property. */
		contact_id?: number;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter OutstandingClientBalance records for those whose bills have been paid before the specified date */
		last_paid_end_date?: string;
		/** Filter OutstandingClientBalance records for those whose bills have been paid after the specified date */
		last_paid_start_date?: string;
		/** A limit on the number of OutstandingClientBalance records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filter OutstandingClientBalance records for the contact's newest bill due date before the specified date */
		newest_bill_due_end_date?: string;
		/** Filter OutstandingClientBalance records for the contact's newest bill due date after the specified date */
		newest_bill_due_start_date?: string;
		/** Filters OutstandingClientBalance records to those with matters that have a matching originating attorney. */
		originating_attorney_id?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter OutstandingClientBalance records to those with matters that have a matching responsible attorney */
		responsible_attorney_id?: number;
	};
	'phoneNumbers.list': {
		/** ID of the Contact */
		contact_id: number;
		/** Filter PhoneNumber records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter PhoneNumber records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of PhoneNumber records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter PhoneNumber records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'practiceAreaSettings.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The unique identifier for a single Practice Area associated with the PracticeAreaSetting. */
			practice_area_id: number;
			/** The time rounding interval in minutes for the PracticeAreaSetting. Set to `null` to inherit the account-level rounding setting. */
			rounding_in_minutes?: number;
		};
	};
	'practiceAreaSettings.delete': {
		/** The unique identifier for the PracticeAreaSetting. */
		id: number;
	};
	'practiceAreaSettings.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the PracticeAreaSetting. */
		id: number;
	};
	'practiceAreaSettings.list': {
		/** Filter PracticeAreaSetting records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter PracticeAreaSetting records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of PracticeAreaSetting records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the PracticeAreaSetting records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'created_at(asc)'
			| 'created_at(desc)'
			| 'updated_at(asc)'
			| 'updated_at(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter by practice area ID. */
		practice_area_id?: number;
		/** Filter PracticeAreaSetting records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'practiceAreaSettings.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the PracticeAreaSetting. */
		id: number;
		data: {
			/** The unique identifier for a single Practice Area associated with the PracticeAreaSetting. */
			practice_area_id?: number;
			/** The time rounding interval in minutes for the PracticeAreaSetting. Set to `null` to inherit the account-level rounding setting. */
			rounding_in_minutes?: number;
		};
	};
	'practiceAreas.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The practice area category associated with the *PracticeArea*. The friendly display values corresponding to the enum strings: * Administrative * Admiralty / Maritime * Anti-Trust / Competition * Appellate * Banking / Finance * Bankruptcy * Business Formation / Compliance * Civil Litigation *… */
			category?:
				| 'administrative'
				| 'admiralty_and_maritime'
				| 'anti_trust_and_competition'
				| 'appellate'
				| 'banking_and_finance'
				| 'bankruptcy'
				| 'business_formation_and_compliance'
				| 'civil_litigation'
				| 'civil_rights_and_constitutional'
				| 'collections_and_debt'
				| 'commercial_and_sale_of_goods'
				| 'commercial_litigation'
				| 'construction'
				| 'consumer_protection'
				| 'contracts'
				| 'corporate_litigation'
				| 'criminal'
				| 'disability_and_social_security'
				| 'education'
				| 'elder'
				| 'employment_and_labor'
				| 'energy_and_environmental'
				| 'ethics'
				| 'family'
				| 'food_and_drug'
				| 'general_practice'
				| 'government'
				| 'healthcare'
				| 'immigration'
				| 'in_house_counsel'
				| 'insurance'
				| 'intellectual_property'
				| 'international'
				| 'juvenile'
				| 'legal_aid'
				| 'mediation_and_arbitration'
				| 'medical_malpractice'
				| 'military'
				| 'multi_practice'
				| 'non_profit_and_pro_bono'
				| 'other'
				| 'personal_injury'
				| 'privacy_and_information_security'
				| 'private_client'
				| 'product_liability'
				| 'real_estate'
				| 'science_and_technology'
				| 'securities_and_mergers_and_acquisitions'
				| 'small_claims'
				| 'sports_and_entertainment_and_gaming'
				| 'tax'
				| 'telecommunications'
				| 'traffic_offenses'
				| 'transportation'
				| 'tribal'
				| 'trusts'
				| 'wills_and_estates'
				| 'workers_compensation';
			/** The code attached to the PracticeArea. */
			code?: string;
			/** Name of the PracticeArea. */
			name: string;
		};
	};
	'practiceAreas.delete': {
		/** The unique identifier for the PracticeArea. */
		id: number;
	};
	'practiceAreas.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the PracticeArea. */
		id: number;
	};
	'practiceAreas.list': {
		/** Filter PracticeArea records to those that match the given code. */
		code?: string;
		/** Filter PracticeArea records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter PracticeArea records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of PracticeArea records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filter PracticeArea records to exclude Legal Aid UK Practice Areas when activities exist on the matter. */
		matter_id?: number;
		/** Filter PracticeArea records to those that match the given name. */
		name?: string;
		/** Orders the PracticeArea records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'name(asc)'
			| 'name(desc)'
			| 'category(asc)'
			| 'category(desc)'
			| 'code(asc)'
			| 'code(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter PracticeArea records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'practiceAreas.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the PracticeArea. */
		id: number;
		data: {
			/** The practice area category associated with the *PracticeArea*. The friendly display values corresponding to the enum strings: * Administrative * Admiralty / Maritime * Anti-Trust / Competition * Appellate * Banking / Finance * Bankruptcy * Business Formation / Compliance * Civil Litigation *… */
			category?:
				| 'administrative'
				| 'admiralty_and_maritime'
				| 'anti_trust_and_competition'
				| 'appellate'
				| 'banking_and_finance'
				| 'bankruptcy'
				| 'business_formation_and_compliance'
				| 'civil_litigation'
				| 'civil_rights_and_constitutional'
				| 'collections_and_debt'
				| 'commercial_and_sale_of_goods'
				| 'commercial_litigation'
				| 'construction'
				| 'consumer_protection'
				| 'contracts'
				| 'corporate_litigation'
				| 'criminal'
				| 'disability_and_social_security'
				| 'education'
				| 'elder'
				| 'employment_and_labor'
				| 'energy_and_environmental'
				| 'ethics'
				| 'family'
				| 'food_and_drug'
				| 'general_practice'
				| 'government'
				| 'healthcare'
				| 'immigration'
				| 'in_house_counsel'
				| 'insurance'
				| 'intellectual_property'
				| 'international'
				| 'juvenile'
				| 'legal_aid'
				| 'mediation_and_arbitration'
				| 'medical_malpractice'
				| 'military'
				| 'multi_practice'
				| 'non_profit_and_pro_bono'
				| 'other'
				| 'personal_injury'
				| 'privacy_and_information_security'
				| 'private_client'
				| 'product_liability'
				| 'real_estate'
				| 'science_and_technology'
				| 'securities_and_mergers_and_acquisitions'
				| 'small_claims'
				| 'sports_and_entertainment_and_gaming'
				| 'tax'
				| 'telecommunications'
				| 'traffic_offenses'
				| 'transportation'
				| 'tribal'
				| 'trusts'
				| 'wills_and_estates'
				| 'workers_compensation';
			/** The code attached to the PracticeArea. */
			code?: string;
			/** Name of the PracticeArea. */
			name?: string;
		};
	};
	'rateTableAssignments.list': {
		/** Filter RateTableAssignment records to those assigned to a given type of record. One of `Matter` or `Contact`. */
		assignable_type?: 'Matter' | 'Contact';
		/** Filter RateTableAssignment records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter RateTableAssignment records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of RateTableAssignment records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the RateTableAssignment records by the given field. Default: `id(desc)`. */
		order?: 'id(asc)' | 'id(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter RateTableAssignment records to those in a specific Rate Table category. */
		rate_table_category_id?: number;
		/** Filter RateTableAssignment records to those on a specific Rate Table. */
		rate_table_id?: number;
		/** Filter RateTableAssignment records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'rateTableCategories.adjustRates': {
		/** The unique identifier for the RateTableCategory. */
		id: number;
		data: {
			/** How to read `amount`: `percent` changes each rate by that percentage, `amount` by a flat amount in the Rate Table's currency. Required. */
			adjustment_type: 'percent' | 'amount';
			/** How much to change each rate by, as a percentage or a flat amount depending on `adjustment_type`. Must be greater than 0. Required. */
			amount: number;
			/** Whether to raise (`increase`) or lower (`decrease`) every set rate in the RateTableCategory. Required. */
			direction: 'increase' | 'decrease';
			/** The date the new rates start, in YYYY-MM-DD format. Can't be in the past. Default: today. */
			effective_from?: string;
		};
	};
	'rateTableCategories.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Name of the RateTableCategory. Must be unique within its Rate Table. */
			name: string;
			/** Where the RateTableCategory goes in its Rate Table's order, starting at 1. Categories at or after this position move down one. Default: the end of the list. */
			position?: number;
			rate_table: {
				/** The unique identifier for a single RateTable associated with the RateTableCategory. The keyword `null` is not valid for this field. */
				id: number;
			};
		};
	};
	'rateTableCategories.delete': {
		/** The unique identifier for the RateTableCategory. */
		id: number;
	};
	'rateTableCategories.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the RateTableCategory. */
		id: number;
		data: {
			/** Name of the RateTableCategory. Must be unique within its Rate Table. */
			name?: string;
			/** Where the RateTableCategory goes in its Rate Table's order, starting at 1. Categories at or after this position move down one. Default: the end of the list. */
			position?: number;
		};
	};
	'rateTableRates.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The date the rate starts, in YYYY-MM-DD format. Can't be in the past. If a rate already starts on this date it's replaced. Default: today. */
			effective_from?: string;
			/** The hourly rate, in the Rate Table's currency. Required. Use `null` to clear the timekeeper's rate from `effective_from`, so billing falls back to the next rate source. */
			rate: number;
			rate_table: {
				/** The unique identifier for a single RateTable associated with the RateTableRate. The keyword `null` is not valid for this field. */
				id: number;
			};
			rate_table_category: {
				/** The unique identifier for a single RateTableCategory associated with the RateTableRate. The keyword `null` is not valid for this field. */
				id: number;
			};
			timekeeper: {
				/** The unique identifier for the User or Group whose rate this is. Required. */
				id: number;
				/** Whether `timekeeper[id]` is a `User` or a `Group`. Default: `User`. A `Group` must be an ad hoc group on the Rate Table, and is only accepted when rate table groups are turned on for the account. */
				type?: 'User' | 'Group';
			};
		};
	};
	'rateTableTimekeepers.adjustRates': {
		data: {
			/** How to read `amount`: `percent` changes each rate by that percentage, `amount` by a flat amount in the Rate Table's currency. Required. */
			adjustment_type: 'percent' | 'amount';
			/** How much to change each rate by, as a percentage or a flat amount depending on `adjustment_type`. Must be greater than 0. New rates round to cents. If any new rate would be negative or reach the maximum rate, nothing changes. Required. */
			amount: number;
			/** Whether to raise (`increase`) or lower (`decrease`) the timekeepers' set rates. Required. */
			direction: 'increase' | 'decrease';
			/** The date the new rates start, in YYYY-MM-DD format. Can't be in the past. Default: today. */
			effective_from?: string;
			rate_table: {
				/** The unique identifier of the Rate Table. Required. */
				id: number;
			};
			rate_table_categories?: Array<{
				/** The unique identifier of a category on the Rate Table to adjust. Default: every category. */
				id?: number;
			}>;
			timekeepers: Array<{
				/** The unique identifier of a User or Group whose rates to adjust. Required. Up to 200 timekeepers per request, and each must be on the Rate Table on `effective_from`. A timekeeper whose rates are all unset is skipped. */
				id: number;
				/** Whether the timekeeper's `id` is a `User` or a `Group`. Default: `User`. */
				type?: 'User' | 'Group';
			}>;
		};
	};
	'rateTableTimekeepers.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The date the timekeeper joins the Rate Table, in YYYY-MM-DD format. They get a blank rate in every category from this date. Can't be in the past. Default: today. */
			as_of_date?: string;
			rate_table: {
				/** The unique identifier of the Rate Table. Required. */
				id: number;
			};
			timekeeper: {
				/** The unique identifier for the User or Group to add. Required. */
				id: number;
				/** Whether `timekeeper[id]` is a `User` or a `Group`. Default: `User`. A `Group` must be an unarchived ad hoc group, and is only accepted when rate table groups are turned on for the account. */
				type?: 'User' | 'Group';
			};
		};
	};
	'rateTableTimekeepers.delete': {
		/** The date to apply, in YYYY-MM-DD format. Default: today. When listing, returns the timekeepers with a rate on the Rate Table in effect on this date, and can be any date. When removing, the timekeeper leaves the Rate Table on this date, which can't be in the past. */
		as_of_date?: string;
		/** The unique identifier for the User or Group to remove from the Rate Table. */
		id: number;
		/** The unique identifier of the Rate Table. */
		rate_table_id: number;
		/** Whether `id` is a `User` or a `Group`. Default: `User`. A `Group` is only accepted when rate table groups are turned on for the account. */
		type?: string;
	};
	'rateTableTimekeepers.list': {
		/** The date to apply, in YYYY-MM-DD format. Default: today. When listing, returns the timekeepers with a rate on the Rate Table in effect on this date, and can be any date. When removing, the timekeeper leaves the Rate Table on this date, which can't be in the past. */
		as_of_date?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Also list the Groups on the Rate Table, mixed with the Users and ordered by name; `order` is ignored. Ignored unless rate table groups are turned on for the account. Default: false. */
		include_groups?: boolean;
		/** A limit on the number of RateTableTimekeeper records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the RateTableTimekeeper records by the given field. Default: `id(asc)`. */
		order?: 'id(asc)' | 'id(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** The unique identifier of the Rate Table. */
		rate_table_id: number;
	};
	'rateTableTimekeepers.reassign': {
		data: {
			/** The date the new timekeeper takes over the rates, in YYYY-MM-DD format. Can't be in the past. Default: today. */
			as_of_date?: string;
			new_timekeeper: {
				/** The unique identifier for the User or Group the rates move to. Required. Must be an enabled User or an unarchived ad hoc Group that isn't on the Rate Table on or after `as_of_date`. */
				id: number;
				/** Whether `new_timekeeper[id]` is a `User` or a `Group`. Default: `User`. */
				type?: 'User' | 'Group';
			};
			old_timekeeper: {
				/** The unique identifier for the User or Group whose rates move. Required. Must have rates on the Rate Table on or after `as_of_date`. */
				id: number;
				/** Whether `old_timekeeper[id]` is a `User` or a `Group`. Default: `User`. */
				type?: 'User' | 'Group';
			};
			rate_table: {
				/** The unique identifier of the Rate Table. Required. */
				id: number;
			};
		};
	};
	'rateTables.activate': {
		/** The unique identifier for the RateTable. */
		id: number;
	};
	'rateTables.archive': {
		/** The unique identifier for the RateTable. */
		id: number;
	};
	'rateTables.copy': {
		/** The unique identifier for the RateTable. */
		id: number;
		data: {
			/** A detailed description of the RateTable. */
			description?: string;
			/** Name of the RateTable. Must be unique within the account. */
			name?: string;
		};
	};
	'rateTables.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The unique identifier for the Currency the RateTable's rates are denominated in. Must be one of the account's billing currencies. */
			currency_id: number;
			/** A detailed description of the RateTable. */
			description?: string;
			/** Name of the RateTable. Must be unique within the account. */
			name: string;
		};
	};
	'rateTables.deactivate': {
		/** The unique identifier for the RateTable. */
		id: number;
	};
	'rateTables.delete': {
		/** The unique identifier for the RateTable. */
		id: number;
	};
	'rateTables.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the RateTable. */
		id: number;
	};
	'rateTables.list': {
		/** Filter RateTable records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Filter RateTable records to those of a specific currency. */
		currency_id?: number;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter RateTable records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of RateTable records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the RateTable records by the given field. Default: `name(asc)`. */
		order?: 'id(asc)' | 'id(desc)' | 'name(asc)' | 'name(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter RateTable records to those with the given status. One of `active`, `archived` or `draft`. */
		status?: 'active' | 'archived' | 'draft';
		/** Filter RateTable records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'rateTables.unarchive': {
		/** The unique identifier for the RateTable. */
		id: number;
	};
	'rateTables.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the RateTable. */
		id: number;
		data: {
			/** The unique identifier for the Currency the RateTable's rates are denominated in. Must be one of the account's billing currencies. */
			currency_id?: number;
			/** A detailed description of the RateTable. */
			description?: string;
			/** Name of the RateTable. Must be unique within the account. */
			name?: string;
		};
	};
	'relatedContacts.list': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** A limit on the number of RelatedContacts records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filters RelatedContacts data by matter. */
		matter_id: number;
		/** Orders the RelatedContacts records by the given field. Note that `id` is ordered by the `id` of the nested Relationship record. Default: `id(asc)`. */
		order?: 'id(asc)' | 'id(desc)' | 'contact.name(asc)' | 'contact.name(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
	};
	'relationships.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			contact?: {
				/** The unique identifier for a single Contact associated with the Relationship. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Describe the relationship between a Contact and a Matter. */
			description?: string;
			matter?: {
				/** The unique identifier for a single Matter associated with the Relationship. The keyword `null` is not valid for this field. */
				id?: number;
			};
		};
	};
	'relationships.delete': {
		/** The unique identifier for the Relationship. */
		id: number;
	};
	'relationships.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Relationship. */
		id: number;
	};
	'relationships.list': {
		/** The unique identifier for a single Contact. The keyword `null` is not valid for this field. The list will be filtered to include only the Relationship records with the matching property. */
		contact_id?: number;
		/** Filter Relationship records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Relationship records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Relationship records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. The keyword `null` is not valid for this field. The list will be filtered to include only the Relationship records with the matching property. */
		matter_id?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter Relationship records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'relationships.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Relationship. */
		id: number;
		data: {
			contact?: {
				/** The unique identifier for a single Contact associated with the Relationship. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Describe the relationship between a Contact and a Matter. */
			description?: string;
			matter?: {
				/** The unique identifier for a single Matter associated with the Relationship. The keyword `null` is not valid for this field. */
				id?: number;
			};
		};
	};
	'reminders.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Unit to measure the duration value in. */
			duration_unit?: 'weeks' | 'days' | 'hours' | 'minutes';
			/** Time measured in `duration_unit` to remind user before the subject. */
			duration_value?: number;
			notification_method: {
				/** The unique identifier for a single NotificationMethod associated with the Reminder. The keyword `null` is not valid for this field. */
				id: number;
			};
			subject: {
				/** The unique identifier for a single CalendarEntry and Task associated with the Reminder. The keyword `null` is not valid for this field. */
				id: number;
				/** Model type of the Subject. */
				type: 'CalendarEntry' | 'Task';
			};
		};
	};
	'reminders.delete': {
		/** The unique identifier for the Reminder. */
		id: number;
	};
	'reminders.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Reminder. */
		id: number;
	};
	'reminders.list': {
		/** Filter Reminder records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Reminder records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Reminder records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single NotificationMethod. The keyword `null` is not valid for this field. The list will be filtered to include only the Reminder records with the matching property. */
		notification_method_id?: number;
		/** Orders the Reminder records by the given field. Default: `id(asc)`. */
		order?:
			| 'next_delivery_at(asc)'
			| 'next_delivery_at(desc)'
			| 'id(asc)'
			| 'id(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter Reminder records to those with a given state. */
		state?:
			| 'initializing'
			| 'scheduling'
			| 'rescheduling'
			| 'scheduled'
			| 'attempting_delivery'
			| 'delivery_failed'
			| 'delivered'
			| 'delivery_skipped'
			| 'invalid_user';
		/** The unique identifier for a single CalendarEntry or Task. The keyword `null` is not valid for this field. The list will be filtered to include only the Reminder records with the matching property. */
		subject_id?: number;
		/** Filter Reminder records to those of a given subject type, required if using subject_id. */
		subject_type?: 'calendar_entry' | 'task';
		/** Filter Reminder records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
		/** The unique identifier for a single User. The keyword `null` is not valid for this field. The list will be filtered to include only the Reminder records with the matching property. */
		user_id?: number;
	};
	'reminders.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Reminder. */
		id: number;
		data: {
			/** Unit to measure the duration value in. */
			duration_unit?: 'weeks' | 'days' | 'hours' | 'minutes';
			/** Time measured in `duration_unit` to remind user before the subject. */
			duration_value?: number;
			notification_method?: {
				/** The unique identifier for a single NotificationMethod associated with the Reminder. The keyword `null` is not valid for this field. */
				id?: number;
			};
		};
	};
	'reportPresets.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** What format the report will be generated in. */
			format: 'csv' | 'html' | 'json' | 'pdf' | 'xlsx' | 'zip';
			/** What kind of report will be generated. */
			kind:
				| 'accounts_receivable'
				| 'accounts_receivable_aging'
				| 'bank_account_activity'
				| 'billing_history'
				| 'billing_rate'
				| 'client_activity'
				| 'client_ledger'
				| 'clio_payments_deposit'
				| 'clio_payments_ledger'
				| 'clio_payments_monthly_statement'
				| 'clio_payments_sales_tax'
				| 'clio_payments_transaction'
				| 'contact_information'
				| 'currency_conversion_gain_loss'
				| 'disbursement_payment'
				| 'fee_allocation'
				| 'general_ledger'
				| 'grant_matters'
				| 'invoice_payments_v2'
				| 'law_society_of_alberta'
				| 'law_society_of_alberta_al'
				| 'law_society_of_alberta_bar'
				| 'law_society_of_alberta_tl'
				| 'law_society_of_alberta_tt'
				| 'matter'
				| 'matter_balance_summary'
				| 'matter_ledger_full'
				| 'matter_productivity_by_user'
				| 'matters_by_responsible_attorney'
				| 'originating_attorney_revenue'
				| 'other_revenue'
				| 'potential_trust_to_office'
				| 'productivity_by_client'
				| 'productivity_by_user'
				| 'revenue'
				| 'task_productivity_by_user'
				| 'task_progress_by_user'
				| 'trust_ledger'
				| 'trust_ledger_nsw'
				| 'trust_listing'
				| 'trust_management'
				| 'work_in_progress';
			/** Name of the ReportPreset. */
			name: string;
			/** What the report generation parameters are. See [Creating a Report Preset](#section/Creating-a-Report-Preset) for a sample request. */
			options: string;
		};
	};
	'reportPresets.delete': {
		/** The unique identifier for the ReportPreset. */
		id: number;
	};
	'reportPresets.generateReport': {
		/** The unique identifier for the ReportPreset. */
		id: number;
	};
	'reportPresets.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ReportPreset. */
		id: number;
	};
	'reportPresets.list': {
		/** Filters ReportPreset data by category. */
		category?:
			| 'billing'
			| 'client'
			| 'compliance'
			| 'financial'
			| 'matter'
			| 'online_payments'
			| 'productivity'
			| 'revenue'
			| 'task';
		/** Filter ReportPreset records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filters ReportPreset records to those that have or do not have a Report Schedule. */
		has_schedule?: boolean;
		/** Filter ReportPreset records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of ReportPreset records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the ReportPreset records by the given field. Default: `id(asc)`. */
		order?:
			| 'created_at(asc)'
			| 'created_at(desc)'
			| 'last_generated_at(asc)'
			| 'last_generated_at(desc)'
			| 'last_modified_at(asc)'
			| 'last_modified_at(desc)'
			| 'name(asc)'
			| 'name(desc)'
			| 'next_scheduled_date(asc)'
			| 'next_scheduled_date(desc)';
		/** Filters ReportPreset data by format. */
		output_format?: string;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for ReportPreset name. */
		query?: string;
		/** Filters ReportPreset records to those that have a Report Schedule of the specified frequency. */
		schedule_frequency?: 'daily' | 'weekly' | 'monthly';
		/** Filter ReportPreset records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'reportPresets.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ReportPreset. */
		id: number;
		data: {
			/** What format the report will be generated in. */
			format?: 'csv' | 'html' | 'json' | 'pdf' | 'xlsx' | 'zip';
			/** What kind of report will be generated. */
			kind?:
				| 'accounts_receivable'
				| 'accounts_receivable_aging'
				| 'bank_account_activity'
				| 'billing_history'
				| 'billing_rate'
				| 'client_activity'
				| 'client_ledger'
				| 'clio_payments_deposit'
				| 'clio_payments_ledger'
				| 'clio_payments_monthly_statement'
				| 'clio_payments_sales_tax'
				| 'clio_payments_transaction'
				| 'contact_information'
				| 'currency_conversion_gain_loss'
				| 'disbursement_payment'
				| 'fee_allocation'
				| 'general_ledger'
				| 'grant_matters'
				| 'invoice_payments_v2'
				| 'law_society_of_alberta'
				| 'law_society_of_alberta_al'
				| 'law_society_of_alberta_bar'
				| 'law_society_of_alberta_tl'
				| 'law_society_of_alberta_tt'
				| 'matter'
				| 'matter_balance_summary'
				| 'matter_ledger_full'
				| 'matter_productivity_by_user'
				| 'matters_by_responsible_attorney'
				| 'originating_attorney_revenue'
				| 'other_revenue'
				| 'potential_trust_to_office'
				| 'productivity_by_client'
				| 'productivity_by_user'
				| 'revenue'
				| 'task_productivity_by_user'
				| 'task_progress_by_user'
				| 'trust_ledger'
				| 'trust_ledger_nsw'
				| 'trust_listing'
				| 'trust_management'
				| 'work_in_progress';
			/** Name of the ReportPreset. */
			name?: string;
			/** What the report generation parameters are. See [Creating a Report Preset](#section/Creating-a-Report-Preset) for a sample request. */
			options?: string;
		};
	};
	'reportSchedules.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** If the frequency is monthly, which day of the month the Report Schedule should run. 32 is used to represent the last day of the month. */
			day_of_month?: number;
			/** If the frequency is weekly, which days of the week the Report Schedule should run. Values are 0 to 6, representing Sunday to Saturday. */
			days_of_week?: Array<number>;
			/** Date the Report Schedule should be enabled. (Expects an ISO-8601 date). */
			effective_from?: string;
			/** If the frequency is monthly, how many months between each run of the Report Schedule. */
			every_no_of_months?: number;
			/** How often to run the Report Schedule. */
			frequency: 'daily' | 'weekly' | 'monthly';
			/** What Report Preset the Report Schedule should use to generate a report. */
			report_preset_id: number;
			/** What time the Report Schedule should run. Although the entire datetime is sent, only the time information is used. */
			time_of_day: string;
			/** Used in conjunction with `time_of_day` to determine when the Report Schedule should be run. */
			time_zone:
				| 'Africa/Abidjan'
				| 'Africa/Accra'
				| 'Africa/Addis_Ababa'
				| 'Africa/Algiers'
				| 'Africa/Asmara'
				| 'Africa/Asmera'
				| 'Africa/Bamako'
				| 'Africa/Bangui'
				| 'Africa/Banjul'
				| 'Africa/Bissau'
				| 'Africa/Blantyre'
				| 'Africa/Brazzaville'
				| 'Africa/Bujumbura'
				| 'Africa/Cairo'
				| 'Africa/Casablanca'
				| 'Africa/Ceuta'
				| 'Africa/Conakry'
				| 'Africa/Dakar'
				| 'Africa/Dar_es_Salaam'
				| 'Africa/Djibouti'
				| 'Africa/Douala'
				| 'Africa/El_Aaiun'
				| 'Africa/Freetown'
				| 'Africa/Gaborone'
				| 'Africa/Harare'
				| 'Africa/Johannesburg'
				| 'Africa/Juba'
				| 'Africa/Kampala'
				| 'Africa/Khartoum'
				| 'Africa/Kigali'
				| 'Africa/Kinshasa'
				| 'Africa/Lagos'
				| 'Africa/Libreville'
				| 'Africa/Lome'
				| 'Africa/Luanda'
				| 'Africa/Lubumbashi'
				| 'Africa/Lusaka'
				| 'Africa/Malabo'
				| 'Africa/Maputo'
				| 'Africa/Maseru'
				| 'Africa/Mbabane'
				| 'Africa/Mogadishu'
				| 'Africa/Monrovia'
				| 'Africa/Nairobi'
				| 'Africa/Ndjamena'
				| 'Africa/Niamey'
				| 'Africa/Nouakchott'
				| 'Africa/Ouagadougou'
				| 'Africa/Porto-Novo'
				| 'Africa/Sao_Tome'
				| 'Africa/Timbuktu'
				| 'Africa/Tripoli'
				| 'Africa/Tunis'
				| 'Africa/Windhoek'
				| 'America/Adak'
				| 'America/Anchorage'
				| 'America/Anguilla'
				| 'America/Antigua'
				| 'America/Araguaina'
				| 'America/Argentina/Buenos_Aires'
				| 'America/Argentina/Catamarca'
				| 'America/Argentina/ComodRivadavia'
				| 'America/Argentina/Cordoba'
				| 'America/Argentina/Jujuy'
				| 'America/Argentina/La_Rioja'
				| 'America/Argentina/Mendoza'
				| 'America/Argentina/Rio_Gallegos'
				| 'America/Argentina/Salta'
				| 'America/Argentina/San_Juan'
				| 'America/Argentina/San_Luis'
				| 'America/Argentina/Tucuman'
				| 'America/Argentina/Ushuaia'
				| 'America/Aruba'
				| 'America/Asuncion'
				| 'America/Atikokan'
				| 'America/Atka'
				| 'America/Bahia'
				| 'America/Bahia_Banderas'
				| 'America/Barbados'
				| 'America/Belem'
				| 'America/Belize'
				| 'America/Blanc-Sablon'
				| 'America/Boa_Vista'
				| 'America/Bogota'
				| 'America/Boise'
				| 'America/Buenos_Aires'
				| 'America/Cambridge_Bay'
				| 'America/Campo_Grande'
				| 'America/Cancun'
				| 'America/Caracas'
				| 'America/Catamarca'
				| 'America/Cayenne'
				| 'America/Cayman'
				| 'America/Chicago'
				| 'America/Chihuahua'
				| 'America/Ciudad_Juarez'
				| 'America/Coral_Harbour'
				| 'America/Cordoba'
				| 'America/Costa_Rica'
				| 'America/Coyhaique'
				| 'America/Creston'
				| 'America/Cuiaba'
				| 'America/Curacao'
				| 'America/Danmarkshavn'
				| 'America/Dawson'
				| 'America/Dawson_Creek'
				| 'America/Denver'
				| 'America/Detroit'
				| 'America/Dominica'
				| 'America/Edmonton'
				| 'America/Eirunepe'
				| 'America/El_Salvador'
				| 'America/Ensenada'
				| 'America/Fort_Nelson'
				| 'America/Fort_Wayne'
				| 'America/Fortaleza'
				| 'America/Glace_Bay'
				| 'America/Godthab'
				| 'America/Goose_Bay'
				| 'America/Grand_Turk'
				| 'America/Grenada'
				| 'America/Guadeloupe'
				| 'America/Guatemala'
				| 'America/Guayaquil'
				| 'America/Guyana'
				| 'America/Halifax'
				| 'America/Havana'
				| 'America/Hermosillo'
				| 'America/Indiana/Indianapolis'
				| 'America/Indiana/Knox'
				| 'America/Indiana/Marengo'
				| 'America/Indiana/Petersburg'
				| 'America/Indiana/Tell_City'
				| 'America/Indiana/Vevay'
				| 'America/Indiana/Vincennes'
				| 'America/Indiana/Winamac'
				| 'America/Indianapolis'
				| 'America/Inuvik'
				| 'America/Iqaluit'
				| 'America/Jamaica'
				| 'America/Jujuy'
				| 'America/Juneau'
				| 'America/Kentucky/Louisville'
				| 'America/Kentucky/Monticello'
				| 'America/Knox_IN'
				| 'America/Kralendijk'
				| 'America/La_Paz'
				| 'America/Lima'
				| 'America/Los_Angeles'
				| 'America/Louisville'
				| 'America/Lower_Princes'
				| 'America/Maceio'
				| 'America/Managua'
				| 'America/Manaus'
				| 'America/Marigot'
				| 'America/Martinique'
				| 'America/Matamoros'
				| 'America/Mazatlan'
				| 'America/Mendoza'
				| 'America/Menominee'
				| 'America/Merida'
				| 'America/Metlakatla'
				| 'America/Mexico_City'
				| 'America/Miquelon'
				| 'America/Moncton'
				| 'America/Monterrey'
				| 'America/Montevideo'
				| 'America/Montreal'
				| 'America/Montserrat'
				| 'America/Nassau'
				| 'America/New_York'
				| 'America/Nipigon'
				| 'America/Nome'
				| 'America/Noronha'
				| 'America/North_Dakota/Beulah'
				| 'America/North_Dakota/Center'
				| 'America/North_Dakota/New_Salem'
				| 'America/Nuuk'
				| 'America/Ojinaga'
				| 'America/Panama'
				| 'America/Pangnirtung'
				| 'America/Paramaribo'
				| 'America/Phoenix'
				| 'America/Port-au-Prince'
				| 'America/Port_of_Spain'
				| 'America/Porto_Acre'
				| 'America/Porto_Velho'
				| 'America/Puerto_Rico'
				| 'America/Punta_Arenas'
				| 'America/Rainy_River'
				| 'America/Rankin_Inlet'
				| 'America/Recife'
				| 'America/Regina'
				| 'America/Resolute'
				| 'America/Rio_Branco'
				| 'America/Rosario'
				| 'America/Santa_Isabel'
				| 'America/Santarem'
				| 'America/Santiago'
				| 'America/Santo_Domingo'
				| 'America/Sao_Paulo'
				| 'America/Scoresbysund'
				| 'America/Shiprock'
				| 'America/Sitka'
				| 'America/St_Barthelemy'
				| 'America/St_Johns'
				| 'America/St_Kitts'
				| 'America/St_Lucia'
				| 'America/St_Thomas'
				| 'America/St_Vincent'
				| 'America/Swift_Current'
				| 'America/Tegucigalpa'
				| 'America/Thule'
				| 'America/Thunder_Bay'
				| 'America/Tijuana'
				| 'America/Toronto'
				| 'America/Tortola'
				| 'America/Vancouver'
				| 'America/Virgin'
				| 'America/Whitehorse'
				| 'America/Winnipeg'
				| 'America/Yakutat'
				| 'America/Yellowknife'
				| 'Antarctica/Casey'
				| 'Antarctica/Davis'
				| 'Antarctica/DumontDUrville'
				| 'Antarctica/Macquarie'
				| 'Antarctica/Mawson'
				| 'Antarctica/McMurdo'
				| 'Antarctica/Palmer'
				| 'Antarctica/Rothera'
				| 'Antarctica/South_Pole'
				| 'Antarctica/Syowa'
				| 'Antarctica/Troll'
				| 'Antarctica/Vostok'
				| 'Arctic/Longyearbyen'
				| 'Asia/Aden'
				| 'Asia/Almaty'
				| 'Asia/Amman'
				| 'Asia/Anadyr'
				| 'Asia/Aqtau'
				| 'Asia/Aqtobe'
				| 'Asia/Ashgabat'
				| 'Asia/Ashkhabad'
				| 'Asia/Atyrau'
				| 'Asia/Baghdad'
				| 'Asia/Bahrain'
				| 'Asia/Baku'
				| 'Asia/Bangkok'
				| 'Asia/Barnaul'
				| 'Asia/Beirut'
				| 'Asia/Bishkek'
				| 'Asia/Brunei'
				| 'Asia/Calcutta'
				| 'Asia/Chita'
				| 'Asia/Choibalsan'
				| 'Asia/Chongqing'
				| 'Asia/Chungking'
				| 'Asia/Colombo'
				| 'Asia/Dacca'
				| 'Asia/Damascus'
				| 'Asia/Dhaka'
				| 'Asia/Dili'
				| 'Asia/Dubai'
				| 'Asia/Dushanbe'
				| 'Asia/Famagusta'
				| 'Asia/Gaza'
				| 'Asia/Harbin'
				| 'Asia/Hebron'
				| 'Asia/Ho_Chi_Minh'
				| 'Asia/Hong_Kong'
				| 'Asia/Hovd'
				| 'Asia/Irkutsk'
				| 'Asia/Istanbul'
				| 'Asia/Jakarta'
				| 'Asia/Jayapura'
				| 'Asia/Jerusalem'
				| 'Asia/Kabul'
				| 'Asia/Kamchatka'
				| 'Asia/Karachi'
				| 'Asia/Kashgar'
				| 'Asia/Kathmandu'
				| 'Asia/Katmandu'
				| 'Asia/Khandyga'
				| 'Asia/Kolkata'
				| 'Asia/Krasnoyarsk'
				| 'Asia/Kuala_Lumpur'
				| 'Asia/Kuching'
				| 'Asia/Kuwait'
				| 'Asia/Macao'
				| 'Asia/Macau'
				| 'Asia/Magadan'
				| 'Asia/Makassar'
				| 'Asia/Manila'
				| 'Asia/Muscat'
				| 'Asia/Nicosia'
				| 'Asia/Novokuznetsk'
				| 'Asia/Novosibirsk'
				| 'Asia/Omsk'
				| 'Asia/Oral'
				| 'Asia/Phnom_Penh'
				| 'Asia/Pontianak'
				| 'Asia/Pyongyang'
				| 'Asia/Qatar'
				| 'Asia/Qostanay'
				| 'Asia/Qyzylorda'
				| 'Asia/Rangoon'
				| 'Asia/Riyadh'
				| 'Asia/Saigon'
				| 'Asia/Sakhalin'
				| 'Asia/Samarkand'
				| 'Asia/Seoul'
				| 'Asia/Shanghai'
				| 'Asia/Singapore'
				| 'Asia/Srednekolymsk'
				| 'Asia/Taipei'
				| 'Asia/Tashkent'
				| 'Asia/Tbilisi'
				| 'Asia/Tehran'
				| 'Asia/Tel_Aviv'
				| 'Asia/Thimbu'
				| 'Asia/Thimphu'
				| 'Asia/Tokyo'
				| 'Asia/Tomsk'
				| 'Asia/Ujung_Pandang'
				| 'Asia/Ulaanbaatar'
				| 'Asia/Ulan_Bator'
				| 'Asia/Urumqi'
				| 'Asia/Ust-Nera'
				| 'Asia/Vientiane'
				| 'Asia/Vladivostok'
				| 'Asia/Yakutsk'
				| 'Asia/Yangon'
				| 'Asia/Yekaterinburg'
				| 'Asia/Yerevan'
				| 'Atlantic/Azores'
				| 'Atlantic/Bermuda'
				| 'Atlantic/Canary'
				| 'Atlantic/Cape_Verde'
				| 'Atlantic/Faeroe'
				| 'Atlantic/Faroe'
				| 'Atlantic/Jan_Mayen'
				| 'Atlantic/Madeira'
				| 'Atlantic/Reykjavik'
				| 'Atlantic/South_Georgia'
				| 'Atlantic/St_Helena'
				| 'Atlantic/Stanley'
				| 'Australia/ACT'
				| 'Australia/Adelaide'
				| 'Australia/Brisbane'
				| 'Australia/Broken_Hill'
				| 'Australia/Canberra'
				| 'Australia/Currie'
				| 'Australia/Darwin'
				| 'Australia/Eucla'
				| 'Australia/Hobart'
				| 'Australia/LHI'
				| 'Australia/Lindeman'
				| 'Australia/Lord_Howe'
				| 'Australia/Melbourne'
				| 'Australia/NSW'
				| 'Australia/North'
				| 'Australia/Perth'
				| 'Australia/Queensland'
				| 'Australia/South'
				| 'Australia/Sydney'
				| 'Australia/Tasmania'
				| 'Australia/Victoria'
				| 'Australia/West'
				| 'Australia/Yancowinna'
				| 'Brazil/Acre'
				| 'Brazil/DeNoronha'
				| 'Brazil/East'
				| 'Brazil/West'
				| 'CET'
				| 'CST6CDT'
				| 'Canada/Atlantic'
				| 'Canada/Central'
				| 'Canada/Eastern'
				| 'Canada/Mountain'
				| 'Canada/Newfoundland'
				| 'Canada/Pacific'
				| 'Canada/Saskatchewan'
				| 'Canada/Yukon'
				| 'Chile/Continental'
				| 'Chile/EasterIsland'
				| 'Cuba'
				| 'EET'
				| 'EST'
				| 'EST5EDT'
				| 'Egypt'
				| 'Eire'
				| 'Etc/GMT'
				| 'Etc/GMT+0'
				| 'Etc/GMT+1'
				| 'Etc/GMT+10'
				| 'Etc/GMT+11'
				| 'Etc/GMT+12'
				| 'Etc/GMT+2'
				| 'Etc/GMT+3'
				| 'Etc/GMT+4'
				| 'Etc/GMT+5'
				| 'Etc/GMT+6'
				| 'Etc/GMT+7'
				| 'Etc/GMT+8'
				| 'Etc/GMT+9'
				| 'Etc/GMT-0'
				| 'Etc/GMT-1'
				| 'Etc/GMT-10'
				| 'Etc/GMT-11'
				| 'Etc/GMT-12'
				| 'Etc/GMT-13'
				| 'Etc/GMT-14'
				| 'Etc/GMT-2'
				| 'Etc/GMT-3'
				| 'Etc/GMT-4'
				| 'Etc/GMT-5'
				| 'Etc/GMT-6'
				| 'Etc/GMT-7'
				| 'Etc/GMT-8'
				| 'Etc/GMT-9'
				| 'Etc/GMT0'
				| 'Etc/Greenwich'
				| 'Etc/UCT'
				| 'Etc/UTC'
				| 'Etc/Universal'
				| 'Etc/Zulu'
				| 'Europe/Amsterdam'
				| 'Europe/Andorra'
				| 'Europe/Astrakhan'
				| 'Europe/Athens'
				| 'Europe/Belfast'
				| 'Europe/Belgrade'
				| 'Europe/Berlin'
				| 'Europe/Bratislava'
				| 'Europe/Brussels'
				| 'Europe/Bucharest'
				| 'Europe/Budapest'
				| 'Europe/Busingen'
				| 'Europe/Chisinau'
				| 'Europe/Copenhagen'
				| 'Europe/Dublin'
				| 'Europe/Gibraltar'
				| 'Europe/Guernsey'
				| 'Europe/Helsinki'
				| 'Europe/Isle_of_Man'
				| 'Europe/Istanbul'
				| 'Europe/Jersey'
				| 'Europe/Kaliningrad'
				| 'Europe/Kiev'
				| 'Europe/Kirov'
				| 'Europe/Kyiv'
				| 'Europe/Lisbon'
				| 'Europe/Ljubljana'
				| 'Europe/London'
				| 'Europe/Luxembourg'
				| 'Europe/Madrid'
				| 'Europe/Malta'
				| 'Europe/Mariehamn'
				| 'Europe/Minsk'
				| 'Europe/Monaco'
				| 'Europe/Moscow'
				| 'Europe/Nicosia'
				| 'Europe/Oslo'
				| 'Europe/Paris'
				| 'Europe/Podgorica'
				| 'Europe/Prague'
				| 'Europe/Riga'
				| 'Europe/Rome'
				| 'Europe/Samara'
				| 'Europe/San_Marino'
				| 'Europe/Sarajevo'
				| 'Europe/Saratov'
				| 'Europe/Simferopol'
				| 'Europe/Skopje'
				| 'Europe/Sofia'
				| 'Europe/Stockholm'
				| 'Europe/Tallinn'
				| 'Europe/Tirane'
				| 'Europe/Tiraspol'
				| 'Europe/Ulyanovsk'
				| 'Europe/Uzhgorod'
				| 'Europe/Vaduz'
				| 'Europe/Vatican'
				| 'Europe/Vienna'
				| 'Europe/Vilnius'
				| 'Europe/Volgograd'
				| 'Europe/Warsaw'
				| 'Europe/Zagreb'
				| 'Europe/Zaporozhye'
				| 'Europe/Zurich'
				| 'Factory'
				| 'GB'
				| 'GB-Eire'
				| 'GMT'
				| 'GMT+0'
				| 'GMT-0'
				| 'GMT0'
				| 'Greenwich'
				| 'HST'
				| 'Hongkong'
				| 'Iceland'
				| 'Indian/Antananarivo'
				| 'Indian/Chagos'
				| 'Indian/Christmas'
				| 'Indian/Cocos'
				| 'Indian/Comoro'
				| 'Indian/Kerguelen'
				| 'Indian/Mahe'
				| 'Indian/Maldives'
				| 'Indian/Mauritius'
				| 'Indian/Mayotte'
				| 'Indian/Reunion'
				| 'Iran'
				| 'Israel'
				| 'Jamaica'
				| 'Japan'
				| 'Kwajalein'
				| 'Libya'
				| 'MET'
				| 'MST'
				| 'MST7MDT'
				| 'Mexico/BajaNorte'
				| 'Mexico/BajaSur'
				| 'Mexico/General'
				| 'NZ'
				| 'NZ-CHAT'
				| 'Navajo'
				| 'PRC'
				| 'PST8PDT'
				| 'Pacific/Apia'
				| 'Pacific/Auckland'
				| 'Pacific/Bougainville'
				| 'Pacific/Chatham'
				| 'Pacific/Chuuk'
				| 'Pacific/Easter'
				| 'Pacific/Efate'
				| 'Pacific/Enderbury'
				| 'Pacific/Fakaofo'
				| 'Pacific/Fiji'
				| 'Pacific/Funafuti'
				| 'Pacific/Galapagos'
				| 'Pacific/Gambier'
				| 'Pacific/Guadalcanal'
				| 'Pacific/Guam'
				| 'Pacific/Honolulu'
				| 'Pacific/Johnston'
				| 'Pacific/Kanton'
				| 'Pacific/Kiritimati'
				| 'Pacific/Kosrae'
				| 'Pacific/Kwajalein'
				| 'Pacific/Majuro'
				| 'Pacific/Marquesas'
				| 'Pacific/Midway'
				| 'Pacific/Nauru'
				| 'Pacific/Niue'
				| 'Pacific/Norfolk'
				| 'Pacific/Noumea'
				| 'Pacific/Pago_Pago'
				| 'Pacific/Palau'
				| 'Pacific/Pitcairn'
				| 'Pacific/Pohnpei'
				| 'Pacific/Ponape'
				| 'Pacific/Port_Moresby'
				| 'Pacific/Rarotonga'
				| 'Pacific/Saipan'
				| 'Pacific/Samoa'
				| 'Pacific/Tahiti'
				| 'Pacific/Tarawa'
				| 'Pacific/Tongatapu'
				| 'Pacific/Truk'
				| 'Pacific/Wake'
				| 'Pacific/Wallis'
				| 'Pacific/Yap'
				| 'Poland'
				| 'Portugal'
				| 'ROC'
				| 'ROK'
				| 'Singapore'
				| 'Turkey'
				| 'UCT'
				| 'US/Alaska'
				| 'US/Aleutian'
				| 'US/Arizona'
				| 'US/Central'
				| 'US/East-Indiana'
				| 'US/Eastern'
				| 'US/Hawaii'
				| 'US/Indiana-Starke'
				| 'US/Michigan'
				| 'US/Mountain'
				| 'US/Pacific'
				| 'US/Samoa'
				| 'UTC'
				| 'Universal'
				| 'W-SU'
				| 'WET'
				| 'Zulu';
		};
	};
	'reportSchedules.delete': {
		/** The unique identifier for the ReportSchedule. */
		id: number;
	};
	'reportSchedules.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ReportSchedule. */
		id: number;
	};
	'reportSchedules.list': {
		/** Filter ReportSchedule records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter ReportSchedule records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of ReportSchedule records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter ReportSchedule records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'reportSchedules.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ReportSchedule. */
		id: number;
		data: {
			/** If the frequency is monthly, which day of the month the Report Schedule should run. 32 is used to represent the last day of the month. */
			day_of_month?: number;
			/** If the frequency is weekly, which days of the week the Report Schedule should run. Values are 0 to 6, representing Sunday to Saturday. */
			days_of_week?: Array<number>;
			/** Date the Report Schedule should be enabled. (Expects an ISO-8601 date). */
			effective_from?: string;
			/** If the frequency is monthly, how many months between each run of the Report Schedule. */
			every_no_of_months?: number;
			/** How often to run the Report Schedule. */
			frequency?: 'daily' | 'weekly' | 'monthly';
			/** What Report Preset the Report Schedule should use to generate a report. */
			report_preset_id?: number;
			/** What time the Report Schedule should run. Although the entire datetime is sent, only the time information is used. */
			time_of_day?: string;
			/** Used in conjunction with `time_of_day` to determine when the Report Schedule should be run. */
			time_zone?:
				| 'Africa/Abidjan'
				| 'Africa/Accra'
				| 'Africa/Addis_Ababa'
				| 'Africa/Algiers'
				| 'Africa/Asmara'
				| 'Africa/Asmera'
				| 'Africa/Bamako'
				| 'Africa/Bangui'
				| 'Africa/Banjul'
				| 'Africa/Bissau'
				| 'Africa/Blantyre'
				| 'Africa/Brazzaville'
				| 'Africa/Bujumbura'
				| 'Africa/Cairo'
				| 'Africa/Casablanca'
				| 'Africa/Ceuta'
				| 'Africa/Conakry'
				| 'Africa/Dakar'
				| 'Africa/Dar_es_Salaam'
				| 'Africa/Djibouti'
				| 'Africa/Douala'
				| 'Africa/El_Aaiun'
				| 'Africa/Freetown'
				| 'Africa/Gaborone'
				| 'Africa/Harare'
				| 'Africa/Johannesburg'
				| 'Africa/Juba'
				| 'Africa/Kampala'
				| 'Africa/Khartoum'
				| 'Africa/Kigali'
				| 'Africa/Kinshasa'
				| 'Africa/Lagos'
				| 'Africa/Libreville'
				| 'Africa/Lome'
				| 'Africa/Luanda'
				| 'Africa/Lubumbashi'
				| 'Africa/Lusaka'
				| 'Africa/Malabo'
				| 'Africa/Maputo'
				| 'Africa/Maseru'
				| 'Africa/Mbabane'
				| 'Africa/Mogadishu'
				| 'Africa/Monrovia'
				| 'Africa/Nairobi'
				| 'Africa/Ndjamena'
				| 'Africa/Niamey'
				| 'Africa/Nouakchott'
				| 'Africa/Ouagadougou'
				| 'Africa/Porto-Novo'
				| 'Africa/Sao_Tome'
				| 'Africa/Timbuktu'
				| 'Africa/Tripoli'
				| 'Africa/Tunis'
				| 'Africa/Windhoek'
				| 'America/Adak'
				| 'America/Anchorage'
				| 'America/Anguilla'
				| 'America/Antigua'
				| 'America/Araguaina'
				| 'America/Argentina/Buenos_Aires'
				| 'America/Argentina/Catamarca'
				| 'America/Argentina/ComodRivadavia'
				| 'America/Argentina/Cordoba'
				| 'America/Argentina/Jujuy'
				| 'America/Argentina/La_Rioja'
				| 'America/Argentina/Mendoza'
				| 'America/Argentina/Rio_Gallegos'
				| 'America/Argentina/Salta'
				| 'America/Argentina/San_Juan'
				| 'America/Argentina/San_Luis'
				| 'America/Argentina/Tucuman'
				| 'America/Argentina/Ushuaia'
				| 'America/Aruba'
				| 'America/Asuncion'
				| 'America/Atikokan'
				| 'America/Atka'
				| 'America/Bahia'
				| 'America/Bahia_Banderas'
				| 'America/Barbados'
				| 'America/Belem'
				| 'America/Belize'
				| 'America/Blanc-Sablon'
				| 'America/Boa_Vista'
				| 'America/Bogota'
				| 'America/Boise'
				| 'America/Buenos_Aires'
				| 'America/Cambridge_Bay'
				| 'America/Campo_Grande'
				| 'America/Cancun'
				| 'America/Caracas'
				| 'America/Catamarca'
				| 'America/Cayenne'
				| 'America/Cayman'
				| 'America/Chicago'
				| 'America/Chihuahua'
				| 'America/Ciudad_Juarez'
				| 'America/Coral_Harbour'
				| 'America/Cordoba'
				| 'America/Costa_Rica'
				| 'America/Coyhaique'
				| 'America/Creston'
				| 'America/Cuiaba'
				| 'America/Curacao'
				| 'America/Danmarkshavn'
				| 'America/Dawson'
				| 'America/Dawson_Creek'
				| 'America/Denver'
				| 'America/Detroit'
				| 'America/Dominica'
				| 'America/Edmonton'
				| 'America/Eirunepe'
				| 'America/El_Salvador'
				| 'America/Ensenada'
				| 'America/Fort_Nelson'
				| 'America/Fort_Wayne'
				| 'America/Fortaleza'
				| 'America/Glace_Bay'
				| 'America/Godthab'
				| 'America/Goose_Bay'
				| 'America/Grand_Turk'
				| 'America/Grenada'
				| 'America/Guadeloupe'
				| 'America/Guatemala'
				| 'America/Guayaquil'
				| 'America/Guyana'
				| 'America/Halifax'
				| 'America/Havana'
				| 'America/Hermosillo'
				| 'America/Indiana/Indianapolis'
				| 'America/Indiana/Knox'
				| 'America/Indiana/Marengo'
				| 'America/Indiana/Petersburg'
				| 'America/Indiana/Tell_City'
				| 'America/Indiana/Vevay'
				| 'America/Indiana/Vincennes'
				| 'America/Indiana/Winamac'
				| 'America/Indianapolis'
				| 'America/Inuvik'
				| 'America/Iqaluit'
				| 'America/Jamaica'
				| 'America/Jujuy'
				| 'America/Juneau'
				| 'America/Kentucky/Louisville'
				| 'America/Kentucky/Monticello'
				| 'America/Knox_IN'
				| 'America/Kralendijk'
				| 'America/La_Paz'
				| 'America/Lima'
				| 'America/Los_Angeles'
				| 'America/Louisville'
				| 'America/Lower_Princes'
				| 'America/Maceio'
				| 'America/Managua'
				| 'America/Manaus'
				| 'America/Marigot'
				| 'America/Martinique'
				| 'America/Matamoros'
				| 'America/Mazatlan'
				| 'America/Mendoza'
				| 'America/Menominee'
				| 'America/Merida'
				| 'America/Metlakatla'
				| 'America/Mexico_City'
				| 'America/Miquelon'
				| 'America/Moncton'
				| 'America/Monterrey'
				| 'America/Montevideo'
				| 'America/Montreal'
				| 'America/Montserrat'
				| 'America/Nassau'
				| 'America/New_York'
				| 'America/Nipigon'
				| 'America/Nome'
				| 'America/Noronha'
				| 'America/North_Dakota/Beulah'
				| 'America/North_Dakota/Center'
				| 'America/North_Dakota/New_Salem'
				| 'America/Nuuk'
				| 'America/Ojinaga'
				| 'America/Panama'
				| 'America/Pangnirtung'
				| 'America/Paramaribo'
				| 'America/Phoenix'
				| 'America/Port-au-Prince'
				| 'America/Port_of_Spain'
				| 'America/Porto_Acre'
				| 'America/Porto_Velho'
				| 'America/Puerto_Rico'
				| 'America/Punta_Arenas'
				| 'America/Rainy_River'
				| 'America/Rankin_Inlet'
				| 'America/Recife'
				| 'America/Regina'
				| 'America/Resolute'
				| 'America/Rio_Branco'
				| 'America/Rosario'
				| 'America/Santa_Isabel'
				| 'America/Santarem'
				| 'America/Santiago'
				| 'America/Santo_Domingo'
				| 'America/Sao_Paulo'
				| 'America/Scoresbysund'
				| 'America/Shiprock'
				| 'America/Sitka'
				| 'America/St_Barthelemy'
				| 'America/St_Johns'
				| 'America/St_Kitts'
				| 'America/St_Lucia'
				| 'America/St_Thomas'
				| 'America/St_Vincent'
				| 'America/Swift_Current'
				| 'America/Tegucigalpa'
				| 'America/Thule'
				| 'America/Thunder_Bay'
				| 'America/Tijuana'
				| 'America/Toronto'
				| 'America/Tortola'
				| 'America/Vancouver'
				| 'America/Virgin'
				| 'America/Whitehorse'
				| 'America/Winnipeg'
				| 'America/Yakutat'
				| 'America/Yellowknife'
				| 'Antarctica/Casey'
				| 'Antarctica/Davis'
				| 'Antarctica/DumontDUrville'
				| 'Antarctica/Macquarie'
				| 'Antarctica/Mawson'
				| 'Antarctica/McMurdo'
				| 'Antarctica/Palmer'
				| 'Antarctica/Rothera'
				| 'Antarctica/South_Pole'
				| 'Antarctica/Syowa'
				| 'Antarctica/Troll'
				| 'Antarctica/Vostok'
				| 'Arctic/Longyearbyen'
				| 'Asia/Aden'
				| 'Asia/Almaty'
				| 'Asia/Amman'
				| 'Asia/Anadyr'
				| 'Asia/Aqtau'
				| 'Asia/Aqtobe'
				| 'Asia/Ashgabat'
				| 'Asia/Ashkhabad'
				| 'Asia/Atyrau'
				| 'Asia/Baghdad'
				| 'Asia/Bahrain'
				| 'Asia/Baku'
				| 'Asia/Bangkok'
				| 'Asia/Barnaul'
				| 'Asia/Beirut'
				| 'Asia/Bishkek'
				| 'Asia/Brunei'
				| 'Asia/Calcutta'
				| 'Asia/Chita'
				| 'Asia/Choibalsan'
				| 'Asia/Chongqing'
				| 'Asia/Chungking'
				| 'Asia/Colombo'
				| 'Asia/Dacca'
				| 'Asia/Damascus'
				| 'Asia/Dhaka'
				| 'Asia/Dili'
				| 'Asia/Dubai'
				| 'Asia/Dushanbe'
				| 'Asia/Famagusta'
				| 'Asia/Gaza'
				| 'Asia/Harbin'
				| 'Asia/Hebron'
				| 'Asia/Ho_Chi_Minh'
				| 'Asia/Hong_Kong'
				| 'Asia/Hovd'
				| 'Asia/Irkutsk'
				| 'Asia/Istanbul'
				| 'Asia/Jakarta'
				| 'Asia/Jayapura'
				| 'Asia/Jerusalem'
				| 'Asia/Kabul'
				| 'Asia/Kamchatka'
				| 'Asia/Karachi'
				| 'Asia/Kashgar'
				| 'Asia/Kathmandu'
				| 'Asia/Katmandu'
				| 'Asia/Khandyga'
				| 'Asia/Kolkata'
				| 'Asia/Krasnoyarsk'
				| 'Asia/Kuala_Lumpur'
				| 'Asia/Kuching'
				| 'Asia/Kuwait'
				| 'Asia/Macao'
				| 'Asia/Macau'
				| 'Asia/Magadan'
				| 'Asia/Makassar'
				| 'Asia/Manila'
				| 'Asia/Muscat'
				| 'Asia/Nicosia'
				| 'Asia/Novokuznetsk'
				| 'Asia/Novosibirsk'
				| 'Asia/Omsk'
				| 'Asia/Oral'
				| 'Asia/Phnom_Penh'
				| 'Asia/Pontianak'
				| 'Asia/Pyongyang'
				| 'Asia/Qatar'
				| 'Asia/Qostanay'
				| 'Asia/Qyzylorda'
				| 'Asia/Rangoon'
				| 'Asia/Riyadh'
				| 'Asia/Saigon'
				| 'Asia/Sakhalin'
				| 'Asia/Samarkand'
				| 'Asia/Seoul'
				| 'Asia/Shanghai'
				| 'Asia/Singapore'
				| 'Asia/Srednekolymsk'
				| 'Asia/Taipei'
				| 'Asia/Tashkent'
				| 'Asia/Tbilisi'
				| 'Asia/Tehran'
				| 'Asia/Tel_Aviv'
				| 'Asia/Thimbu'
				| 'Asia/Thimphu'
				| 'Asia/Tokyo'
				| 'Asia/Tomsk'
				| 'Asia/Ujung_Pandang'
				| 'Asia/Ulaanbaatar'
				| 'Asia/Ulan_Bator'
				| 'Asia/Urumqi'
				| 'Asia/Ust-Nera'
				| 'Asia/Vientiane'
				| 'Asia/Vladivostok'
				| 'Asia/Yakutsk'
				| 'Asia/Yangon'
				| 'Asia/Yekaterinburg'
				| 'Asia/Yerevan'
				| 'Atlantic/Azores'
				| 'Atlantic/Bermuda'
				| 'Atlantic/Canary'
				| 'Atlantic/Cape_Verde'
				| 'Atlantic/Faeroe'
				| 'Atlantic/Faroe'
				| 'Atlantic/Jan_Mayen'
				| 'Atlantic/Madeira'
				| 'Atlantic/Reykjavik'
				| 'Atlantic/South_Georgia'
				| 'Atlantic/St_Helena'
				| 'Atlantic/Stanley'
				| 'Australia/ACT'
				| 'Australia/Adelaide'
				| 'Australia/Brisbane'
				| 'Australia/Broken_Hill'
				| 'Australia/Canberra'
				| 'Australia/Currie'
				| 'Australia/Darwin'
				| 'Australia/Eucla'
				| 'Australia/Hobart'
				| 'Australia/LHI'
				| 'Australia/Lindeman'
				| 'Australia/Lord_Howe'
				| 'Australia/Melbourne'
				| 'Australia/NSW'
				| 'Australia/North'
				| 'Australia/Perth'
				| 'Australia/Queensland'
				| 'Australia/South'
				| 'Australia/Sydney'
				| 'Australia/Tasmania'
				| 'Australia/Victoria'
				| 'Australia/West'
				| 'Australia/Yancowinna'
				| 'Brazil/Acre'
				| 'Brazil/DeNoronha'
				| 'Brazil/East'
				| 'Brazil/West'
				| 'CET'
				| 'CST6CDT'
				| 'Canada/Atlantic'
				| 'Canada/Central'
				| 'Canada/Eastern'
				| 'Canada/Mountain'
				| 'Canada/Newfoundland'
				| 'Canada/Pacific'
				| 'Canada/Saskatchewan'
				| 'Canada/Yukon'
				| 'Chile/Continental'
				| 'Chile/EasterIsland'
				| 'Cuba'
				| 'EET'
				| 'EST'
				| 'EST5EDT'
				| 'Egypt'
				| 'Eire'
				| 'Etc/GMT'
				| 'Etc/GMT+0'
				| 'Etc/GMT+1'
				| 'Etc/GMT+10'
				| 'Etc/GMT+11'
				| 'Etc/GMT+12'
				| 'Etc/GMT+2'
				| 'Etc/GMT+3'
				| 'Etc/GMT+4'
				| 'Etc/GMT+5'
				| 'Etc/GMT+6'
				| 'Etc/GMT+7'
				| 'Etc/GMT+8'
				| 'Etc/GMT+9'
				| 'Etc/GMT-0'
				| 'Etc/GMT-1'
				| 'Etc/GMT-10'
				| 'Etc/GMT-11'
				| 'Etc/GMT-12'
				| 'Etc/GMT-13'
				| 'Etc/GMT-14'
				| 'Etc/GMT-2'
				| 'Etc/GMT-3'
				| 'Etc/GMT-4'
				| 'Etc/GMT-5'
				| 'Etc/GMT-6'
				| 'Etc/GMT-7'
				| 'Etc/GMT-8'
				| 'Etc/GMT-9'
				| 'Etc/GMT0'
				| 'Etc/Greenwich'
				| 'Etc/UCT'
				| 'Etc/UTC'
				| 'Etc/Universal'
				| 'Etc/Zulu'
				| 'Europe/Amsterdam'
				| 'Europe/Andorra'
				| 'Europe/Astrakhan'
				| 'Europe/Athens'
				| 'Europe/Belfast'
				| 'Europe/Belgrade'
				| 'Europe/Berlin'
				| 'Europe/Bratislava'
				| 'Europe/Brussels'
				| 'Europe/Bucharest'
				| 'Europe/Budapest'
				| 'Europe/Busingen'
				| 'Europe/Chisinau'
				| 'Europe/Copenhagen'
				| 'Europe/Dublin'
				| 'Europe/Gibraltar'
				| 'Europe/Guernsey'
				| 'Europe/Helsinki'
				| 'Europe/Isle_of_Man'
				| 'Europe/Istanbul'
				| 'Europe/Jersey'
				| 'Europe/Kaliningrad'
				| 'Europe/Kiev'
				| 'Europe/Kirov'
				| 'Europe/Kyiv'
				| 'Europe/Lisbon'
				| 'Europe/Ljubljana'
				| 'Europe/London'
				| 'Europe/Luxembourg'
				| 'Europe/Madrid'
				| 'Europe/Malta'
				| 'Europe/Mariehamn'
				| 'Europe/Minsk'
				| 'Europe/Monaco'
				| 'Europe/Moscow'
				| 'Europe/Nicosia'
				| 'Europe/Oslo'
				| 'Europe/Paris'
				| 'Europe/Podgorica'
				| 'Europe/Prague'
				| 'Europe/Riga'
				| 'Europe/Rome'
				| 'Europe/Samara'
				| 'Europe/San_Marino'
				| 'Europe/Sarajevo'
				| 'Europe/Saratov'
				| 'Europe/Simferopol'
				| 'Europe/Skopje'
				| 'Europe/Sofia'
				| 'Europe/Stockholm'
				| 'Europe/Tallinn'
				| 'Europe/Tirane'
				| 'Europe/Tiraspol'
				| 'Europe/Ulyanovsk'
				| 'Europe/Uzhgorod'
				| 'Europe/Vaduz'
				| 'Europe/Vatican'
				| 'Europe/Vienna'
				| 'Europe/Vilnius'
				| 'Europe/Volgograd'
				| 'Europe/Warsaw'
				| 'Europe/Zagreb'
				| 'Europe/Zaporozhye'
				| 'Europe/Zurich'
				| 'Factory'
				| 'GB'
				| 'GB-Eire'
				| 'GMT'
				| 'GMT+0'
				| 'GMT-0'
				| 'GMT0'
				| 'Greenwich'
				| 'HST'
				| 'Hongkong'
				| 'Iceland'
				| 'Indian/Antananarivo'
				| 'Indian/Chagos'
				| 'Indian/Christmas'
				| 'Indian/Cocos'
				| 'Indian/Comoro'
				| 'Indian/Kerguelen'
				| 'Indian/Mahe'
				| 'Indian/Maldives'
				| 'Indian/Mauritius'
				| 'Indian/Mayotte'
				| 'Indian/Reunion'
				| 'Iran'
				| 'Israel'
				| 'Jamaica'
				| 'Japan'
				| 'Kwajalein'
				| 'Libya'
				| 'MET'
				| 'MST'
				| 'MST7MDT'
				| 'Mexico/BajaNorte'
				| 'Mexico/BajaSur'
				| 'Mexico/General'
				| 'NZ'
				| 'NZ-CHAT'
				| 'Navajo'
				| 'PRC'
				| 'PST8PDT'
				| 'Pacific/Apia'
				| 'Pacific/Auckland'
				| 'Pacific/Bougainville'
				| 'Pacific/Chatham'
				| 'Pacific/Chuuk'
				| 'Pacific/Easter'
				| 'Pacific/Efate'
				| 'Pacific/Enderbury'
				| 'Pacific/Fakaofo'
				| 'Pacific/Fiji'
				| 'Pacific/Funafuti'
				| 'Pacific/Galapagos'
				| 'Pacific/Gambier'
				| 'Pacific/Guadalcanal'
				| 'Pacific/Guam'
				| 'Pacific/Honolulu'
				| 'Pacific/Johnston'
				| 'Pacific/Kanton'
				| 'Pacific/Kiritimati'
				| 'Pacific/Kosrae'
				| 'Pacific/Kwajalein'
				| 'Pacific/Majuro'
				| 'Pacific/Marquesas'
				| 'Pacific/Midway'
				| 'Pacific/Nauru'
				| 'Pacific/Niue'
				| 'Pacific/Norfolk'
				| 'Pacific/Noumea'
				| 'Pacific/Pago_Pago'
				| 'Pacific/Palau'
				| 'Pacific/Pitcairn'
				| 'Pacific/Pohnpei'
				| 'Pacific/Ponape'
				| 'Pacific/Port_Moresby'
				| 'Pacific/Rarotonga'
				| 'Pacific/Saipan'
				| 'Pacific/Samoa'
				| 'Pacific/Tahiti'
				| 'Pacific/Tarawa'
				| 'Pacific/Tongatapu'
				| 'Pacific/Truk'
				| 'Pacific/Wake'
				| 'Pacific/Wallis'
				| 'Pacific/Yap'
				| 'Poland'
				| 'Portugal'
				| 'ROC'
				| 'ROK'
				| 'Singapore'
				| 'Turkey'
				| 'UCT'
				| 'US/Alaska'
				| 'US/Aleutian'
				| 'US/Arizona'
				| 'US/Central'
				| 'US/East-Indiana'
				| 'US/Eastern'
				| 'US/Hawaii'
				| 'US/Indiana-Starke'
				| 'US/Michigan'
				| 'US/Mountain'
				| 'US/Pacific'
				| 'US/Samoa'
				| 'UTC'
				| 'Universal'
				| 'W-SU'
				| 'WET'
				| 'Zulu';
		};
	};
	'reports.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			client?: {
				/** The unique identifier for a single Contact associated with the Report. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Filters Report data by date. (Expects an ISO-8601 date). */
			end_date?: string;
			/** What format the Report will be generated in. */
			format: 'csv' | 'html' | 'json' | 'pdf' | 'xlsx' | 'zip';
			/** What kind of Report will be generated. */
			kind:
				| 'accounts_receivable'
				| 'accounts_receivable_aging'
				| 'bank_account_activity'
				| 'billing_history'
				| 'billing_rate'
				| 'client_activity'
				| 'client_ledger'
				| 'clio_payments_deposit'
				| 'clio_payments_ledger'
				| 'clio_payments_monthly_statement'
				| 'clio_payments_sales_tax'
				| 'clio_payments_transaction'
				| 'contact_information'
				| 'currency_conversion_gain_loss'
				| 'disbursement_payment'
				| 'fee_allocation'
				| 'general_ledger'
				| 'grant_matters'
				| 'invoice_payments_v2'
				| 'law_society_of_alberta'
				| 'law_society_of_alberta_al'
				| 'law_society_of_alberta_bar'
				| 'law_society_of_alberta_tl'
				| 'law_society_of_alberta_tt'
				| 'matter'
				| 'matter_balance_summary'
				| 'matter_ledger_full'
				| 'matter_productivity_by_user'
				| 'matters_by_responsible_attorney'
				| 'originating_attorney_revenue'
				| 'other_revenue'
				| 'potential_trust_to_office'
				| 'productivity_by_client'
				| 'productivity_by_user'
				| 'revenue'
				| 'task_productivity_by_user'
				| 'task_progress_by_user'
				| 'trust_ledger'
				| 'trust_ledger_nsw'
				| 'trust_listing'
				| 'trust_management'
				| 'work_in_progress';
			matter?: {
				/** The unique identifier for a single Matter associated with the Report. The keyword `null` is not valid for this field. */
				id?: number;
			};
			originating_attorney?: {
				/** The unique identifier for a single User associated with the Report. The keyword `null` is not valid for this field. */
				id?: number;
			};
			practice_area?: {
				/** The unique identifier for a single PracticeArea associated with the Report. The keyword `null` is not valid for this field. */
				id?: number;
			};
			responsible_attorney?: {
				/** The unique identifier for a single User associated with the Report. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Filters Report data by date. (Expects an ISO-8601 date). */
			start_date?: string;
			user?: {
				/** The unique identifier for a single User associated with the Report. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Filters Report data by year. Sets start_date and end_date. (Expects a year). */
			year?: string;
		};
	};
	'reports.download': {
		/** The unique identifier for the Report. */
		id: number;
	};
	'reports.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Report. */
		id: number;
	};
	'reports.list': {
		/** Filters Report data by category. */
		category?: string;
		/** Filters Report data by date. (Expects an ISO-8601 date). */
		created_before?: string;
		/** Filter Report records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Report records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** Filters Report data by kind. */
		kind?:
			| 'accounts_receivable'
			| 'accounts_receivable_aging'
			| 'bank_account_activity'
			| 'billing_history'
			| 'billing_rate'
			| 'client_activity'
			| 'client_ledger'
			| 'clio_payments_deposit'
			| 'clio_payments_ledger'
			| 'clio_payments_monthly_statement'
			| 'clio_payments_sales_tax'
			| 'clio_payments_transaction'
			| 'contact_information'
			| 'currency_conversion_gain_loss'
			| 'disbursement_payment'
			| 'fee_allocation'
			| 'general_ledger'
			| 'grant_matters'
			| 'invoice_payments_v2'
			| 'law_society_of_alberta'
			| 'law_society_of_alberta_al'
			| 'law_society_of_alberta_bar'
			| 'law_society_of_alberta_tl'
			| 'law_society_of_alberta_tt'
			| 'matter'
			| 'matter_balance_summary'
			| 'matter_ledger_full'
			| 'matter_productivity_by_user'
			| 'matters_by_responsible_attorney'
			| 'originating_attorney_revenue'
			| 'other_revenue'
			| 'potential_trust_to_office'
			| 'productivity_by_client'
			| 'productivity_by_user'
			| 'revenue'
			| 'task_productivity_by_user'
			| 'task_progress_by_user'
			| 'trust_ledger'
			| 'trust_ledger_nsw'
			| 'trust_listing'
			| 'trust_management'
			| 'work_in_progress';
		/** A limit on the number of Report records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filters Report data by format. */
		output_format?: string;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for Report name. */
		query?: string;
		/** Filters Report data by source. */
		source?: string;
		/** Filters Report data by state. */
		state?: string;
		/** Filter Report records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'safeCustodyPacketLocations.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The name of the safe custody location. */
			name: string;
		};
	};
	'safeCustodyPacketLocations.list': {
		/** Filter SafeCustodyPacketLocation records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter SafeCustodyPacketLocation records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of SafeCustodyPacketLocation records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter SafeCustodyPacketLocation records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'safeCustodyPackets.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The unique identifier of the contact the packet is held on behalf of. */
			contact_id: number;
			/** The date the packet was created (ISO-8601). Defaults to the current date on creation. */
			created_on?: string;
			/** An optional secondary identifier for the packet, shown alongside the system-assigned number. */
			custom_number?: string;
			/** Free-text description of the packet. */
			description?: string;
			/** The unique identifier of the location where the packet is stored. */
			safe_custody_location_id: number;
		};
	};
	'safeCustodyPackets.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the SafeCustodyPacket. */
		id: number;
	};
	'safeCustodyPackets.list': {
		/** Filter SafeCustodyPacket records to those held on behalf of the contact with the given ID. */
		contact_id?: number;
		/** Filter SafeCustodyPacket records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter SafeCustodyPacket records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of SafeCustodyPacket records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter SafeCustodyPacket records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'safeCustodyPackets.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the SafeCustodyPacket. */
		id: number;
		data: {
			/** The unique identifier of the contact the packet is held on behalf of. */
			contact_id?: number;
			/** The date the packet was created (ISO-8601). Defaults to the current date on creation. */
			created_on?: string;
			/** An optional secondary identifier for the packet, shown alongside the system-assigned number. */
			custom_number?: string;
			/** Free-text description of the packet. */
			description?: string;
			/** The unique identifier of the location where the packet is stored. */
			safe_custody_location_id?: number;
		};
	};
	'safeCustodyRecords.changeState': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the SafeCustodyRecord. */
		id: number;
		data: {
			/** The unique identifier of the actor (a user or contact) associated with the state change. */
			actor_id: number;
			/** The type of actor: 1 for a user, 2 for a contact. */
			actor_type: 1 | 2;
			/** The date of the state change (ISO-8601). Defaults to the record's stored_on date. */
			date?: string;
			/** The reason for the state change. */
			reason?: string;
			/** The custody state to transition to. */
			state: 'held' | 'temporarily_removed' | 'removed';
		};
	};
	'safeCustodyRecords.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The date shown on the physical document itself (ISO-8601). */
			date?: string;
			/** Free-text description of the record. */
			description?: string;
			/** The type of physical document (e.g. will, deed, certificate_of_title). Defaults to other. */
			document_type?:
				| 'abn_registration_confirmations'
				| 'acknowledgement'
				| 'agreement'
				| 'agreement_for_sale'
				| 'appointment_of_enduring_guardianship'
				| 'birth_death_marriage_certificate'
				| 'boe'
				| 'building_certificate'
				| 'care_registration_papers'
				| 'certificate_of_title'
				| 'client_instructions'
				| 'common_seal'
				| 'conveyance'
				| 'crop_lien'
				| 'crown_land_lease'
				| 'death_certificate'
				| 'deed'
				| 'deed_of_family_arrangement'
				| 'deep_poll'
				| 'divorce_order'
				| 'email'
				| 'file_note'
				| 'grant_of_probate'
				| 'guarantee'
				| 'guardianship_appointment'
				| 'insurance_policy'
				| 'lease'
				| 'letter_sealed_envelope'
				| 'medical_authority'
				| 'memo_articles_of_association'
				| 'minutes'
				| 'miscellaneous'
				| 'mortgage_bill_of_sale'
				| 'other'
				| 'partnership_agreement'
				| 'photographs'
				| 'power_of_attorney'
				| 'power_of_enduring_guardianship'
				| 'probate'
				| 'registration_of_business_name'
				| 'search'
				| 'share_certificate'
				| 'sharefarming_agreement'
				| 'statutory_declaration'
				| 'survey_certificate'
				| 'tenancy_agreement'
				| 'transfer'
				| 'transfer_of_legal_file_authority'
				| 'transfer_returned'
				| 'trust_deed'
				| 'valuation'
				| 'water_licence'
				| 'will'
				| 'will_codicil_poa_peg'
				| 'xref'
				| 'verification_of_identity'
				| 'certificate'
				| 'letter'
				| 'affidavit'
				| 'settlement';
			/** The reason recorded against the record's initial custody state. Only used on creation. */
			reason?: string;
			/** The unique identifier of the packet this record belongs to. Records cannot be moved between packets once created. */
			safe_custody_packet_id: number;
			/** The initial custody state of the record. Defaults to held. Only used on creation. */
			state?: 'held' | 'temporarily_removed' | 'removed';
			/** The date the document was received/stored (ISO-8601). Defaults to the current date. */
			stored_on?: string;
			/** The title of the record. */
			title: string;
		};
	};
	'safeCustodyRecords.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the SafeCustodyRecord. */
		id: number;
	};
	'safeCustodyRecords.list': {
		/** Filter SafeCustodyRecord records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter SafeCustodyRecord records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of SafeCustodyRecord records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filter SafeCustodyRecord records to those belonging to the packet with the given ID. */
		packet_id?: number;
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter SafeCustodyRecord records by custody state (`held`, `temporarily_removed` or `removed`). Use `all` to include every state. */
		state?: 'held' | 'temporarily_removed' | 'removed';
		/** Filter SafeCustodyRecord records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'safeCustodyRecords.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the SafeCustodyRecord. */
		id: number;
		data: {
			/** The date shown on the physical document itself (ISO-8601). */
			date?: string;
			/** Free-text description of the record. */
			description?: string;
			/** The type of physical document (e.g. will, deed, certificate_of_title). Defaults to other. */
			document_type?:
				| 'abn_registration_confirmations'
				| 'acknowledgement'
				| 'agreement'
				| 'agreement_for_sale'
				| 'appointment_of_enduring_guardianship'
				| 'birth_death_marriage_certificate'
				| 'boe'
				| 'building_certificate'
				| 'care_registration_papers'
				| 'certificate_of_title'
				| 'client_instructions'
				| 'common_seal'
				| 'conveyance'
				| 'crop_lien'
				| 'crown_land_lease'
				| 'death_certificate'
				| 'deed'
				| 'deed_of_family_arrangement'
				| 'deep_poll'
				| 'divorce_order'
				| 'email'
				| 'file_note'
				| 'grant_of_probate'
				| 'guarantee'
				| 'guardianship_appointment'
				| 'insurance_policy'
				| 'lease'
				| 'letter_sealed_envelope'
				| 'medical_authority'
				| 'memo_articles_of_association'
				| 'minutes'
				| 'miscellaneous'
				| 'mortgage_bill_of_sale'
				| 'other'
				| 'partnership_agreement'
				| 'photographs'
				| 'power_of_attorney'
				| 'power_of_enduring_guardianship'
				| 'probate'
				| 'registration_of_business_name'
				| 'search'
				| 'share_certificate'
				| 'sharefarming_agreement'
				| 'statutory_declaration'
				| 'survey_certificate'
				| 'tenancy_agreement'
				| 'transfer'
				| 'transfer_of_legal_file_authority'
				| 'transfer_returned'
				| 'trust_deed'
				| 'valuation'
				| 'water_licence'
				| 'will'
				| 'will_codicil_poa_peg'
				| 'xref'
				| 'verification_of_identity'
				| 'certificate'
				| 'letter'
				| 'affidavit'
				| 'settlement';
			/** The date the document was received/stored (ISO-8601). Defaults to the current date. */
			stored_on?: string;
			/** The title of the record. */
			title?: string;
		};
	};
	'serviceTypes.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the ServiceType. */
		id: number;
	};
	'serviceTypes.list': {
		/** Filter ServiceType records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter ServiceType records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of ServiceType records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the ServiceType records by the given field. Default: `id(asc)`. */
		order?: 'description(asc)' | 'description(desc)' | 'id(asc)' | 'id(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter ServiceType records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'taskTemplateLists.copy': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the TaskTemplateList. */
		id: number;
		data: {
			/** The description of the TaskTemplateList copy. */
			description?: string;
			/** The name of the TaskTemplateList copy. */
			name?: string;
			practice_area?: {
				/** The unique identifier for the practice area of the TaskTemplateList copy. */
				id?: number;
			};
		};
	};
	'taskTemplateLists.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Description of the TaskTemplateList. */
			description: string;
			/** Name of the TaskTemplateList. */
			name: string;
			practice_area?: {
				/** The unique identifier for a single PracticeArea associated with the TaskTemplateList. The keyword `null` is not valid for this field. */
				id?: number;
			};
		};
	};
	'taskTemplateLists.delete': {
		/** The unique identifier for the TaskTemplateList. */
		id: number;
	};
	'taskTemplateLists.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the TaskTemplateList. */
		id: number;
	};
	'taskTemplateLists.list': {
		/** Filter TaskTemplateList records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Filter TaskTemplateList records to those that either contain at least one task template or contain none. */
		empty?: boolean;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter TaskTemplateList records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of TaskTemplateList records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the TaskTemplateList records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'name(asc)'
			| 'name(desc)'
			| 'practice_area.name(asc)'
			| 'practice_area.name(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** The unique identifier for a single PracticeArea. Use the keyword `null` to match those without a TaskTemplateList. The list will be filtered to include only the TaskTemplateList records with the matching property. */
		practice_area_id?: number;
		/** Wildcard search for `name` matching a given string. */
		query?: string;
		/** Filter TaskTemplateList records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'taskTemplateLists.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the TaskTemplateList. */
		id: number;
		data: {
			/** Description of the TaskTemplateList. */
			description?: string;
			/** Name of the TaskTemplateList. */
			name?: string;
			practice_area?: {
				/** The unique identifier for a single PracticeArea associated with the TaskTemplateList. The keyword `null` is not valid for this field. */
				id?: number;
			};
		};
	};
	'taskTemplates.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Determines if the TaskTemplate has a due date that is derived from another TaskTemplate. (Note that if false, no other cascading information will be checked) */
			cascading?: boolean;
			/** The amount of time that will differentiate the cascaded TaskTemplate from its parent. */
			cascading_offset?: number;
			/** Determines whether or not the cascading_offset occurs before or after its parent. */
			cascading_offset_polarity?: 'Before' | 'After';
			/** Determines the quantity of the cascading offset (e.g. CalendarDays, CalendarWeeks etc.) */
			cascading_offset_type?:
				| 'CalendarDays'
				| 'CalendarWeeks'
				| 'CalendarMonths'
				| 'CalendarYears'
				| 'BusinessDays';
			cascading_source?: {
				/** The unique identifier for a single TaskTemplate associated with the TaskTemplate. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Longer description of the TaskTemplate. This TaskTemplate supports rich text when the `description_text_type` field is set to `rich_text`. With supported tags such as `<a>`, `<b>`, `<br>`, `<div>`, `<em>`, `<i>` `<li>`, `<ol>`, `<p>`, `<s>`, `<strong>`, `<u>` and `<ul>`. This TaskTemplate also… */
			description?: string;
			/** The type of text in the description field. */
			description_text_type?: 'plain_text' | 'rich_text';
			/** Short name for the TaskTemplate. */
			name: string;
			/** Priority of the task. */
			priority?: 'High' | 'Normal' | 'Low';
			/** Whether or not this TaskTemplate should be private. */
			private?: boolean;
			reminder_templates?: Array<{
				/** Time measured in `duration_unit` to remind user before the subject. */
				duration_value: number;
				/** Unit to measure the duration value in. */
				duration_unit: string;
				/** Notification method. */
				notification_type: 'Email' | 'Popup';
			}>;
			task_template_list?: {
				/** The unique identifier for a single TaskTemplateList associated with the TaskTemplate. The keyword `null` is not valid for this field. */
				id?: number;
			};
		};
	};
	'taskTemplates.delete': {
		/** The unique identifier for the TaskTemplate. */
		id: number;
	};
	'taskTemplates.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the TaskTemplate. */
		id: number;
	};
	'taskTemplates.list': {
		/** Filter TaskTemplate records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter TaskTemplate records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of TaskTemplate records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the TaskTemplate records by the given field. Default: `id(asc)`. */
		order?:
			| 'assignee.name(asc)'
			| 'assignee.name(desc)'
			| 'days_from_assignment(asc)'
			| 'days_from_assignment(desc)'
			| 'id(asc)'
			| 'id(desc)'
			| 'name(asc)'
			| 'name(desc)'
			| 'permission(asc)'
			| 'permission(desc)'
			| 'priority(asc)'
			| 'priority(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter TaskTemplate records to those with the given priority. */
		priority?: 'high' | 'normal' | 'low';
		/** Wildcard search for `name` matching a given string. */
		query?: string;
		/** The unique identifier for a single TaskTemplateList. The keyword `null` is not valid for this field. The list will be filtered to include only the TaskTemplate records with the matching property. */
		task_template_list_id?: number;
		/** Filter TaskTemplate records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'taskTemplates.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the TaskTemplate. */
		id: number;
		data: {
			/** Determines if the TaskTemplate has a due date that is derived from another TaskTemplate. (Note that if false, no other cascading information will be checked) */
			cascading?: boolean;
			/** The amount of time that will differentiate the cascaded TaskTemplate from its parent. */
			cascading_offset?: number;
			/** Determines whether or not the cascading_offset occurs before or after its parent. */
			cascading_offset_polarity?: 'Before' | 'After';
			/** Determines the quantity of the cascading offset (e.g. CalendarDays, CalendarWeeks etc.) */
			cascading_offset_type?:
				| 'CalendarDays'
				| 'CalendarWeeks'
				| 'CalendarMonths'
				| 'CalendarYears'
				| 'BusinessDays';
			cascading_source?: {
				/** The unique identifier for a single TaskTemplate associated with the TaskTemplate. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Longer description of the TaskTemplate. This TaskTemplate supports rich text when the `description_text_type` field is set to `rich_text`. With supported tags such as `<a>`, `<b>`, `<br>`, `<div>`, `<em>`, `<i>` `<li>`, `<ol>`, `<p>`, `<s>`, `<strong>`, `<u>` and `<ul>`. This TaskTemplate also… */
			description?: string;
			/** The type of text in the description field. */
			description_text_type?: 'plain_text' | 'rich_text';
			/** Short name for the TaskTemplate. */
			name?: string;
			/** Priority of the task. */
			priority?: 'High' | 'Normal' | 'Low';
			/** Whether or not this TaskTemplate should be private. */
			private?: boolean;
			reminder_templates?: Array<{
				/** Time measured in `duration_unit` to remind user before the subject. */
				duration_value?: number;
				/** Unit to measure the duration value in. */
				duration_unit?: string;
				/** Notification method. */
				notification_type?: 'Email' | 'Popup';
				/** The unique identifier for a single ReminderTemplate associated with the TaskTemplate. The keyword `null` is not valid for this field. */
				id?: number;
				/** The destroy flag. If the flag is set to `true` and the unique identifier of the associated ReminderTemplate is present, the ReminderTemplate is deleted from the TaskTemplate. */
				_destroy?: boolean;
			}>;
		};
	};
	'taskTypes.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Date the TaskType was disabled. (Expects an ISO-8601 timestamp). */
			deleted_at?: string;
			/** Name of the TaskType. */
			name: string;
		};
	};
	'taskTypes.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the TaskType. */
		id: number;
	};
	'taskTypes.list': {
		/** Filter TaskType records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Filter TaskType records to those that are enabled or disabled. */
		enabled?: boolean;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter TaskType records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of TaskType records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Filter TaskType records to those with the given name. */
		name?: string;
		/** Orders the TaskType records by the given field. Default: `id(asc)`. */
		order?: 'name(asc)' | 'name(desc)' | 'id(asc)' | 'id(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for `name` matching a given string. */
		query?: string;
		/** Filter TaskType records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'taskTypes.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the TaskType. */
		id: number;
		data: {
			/** Date the TaskType was disabled. (Expects an ISO-8601 timestamp). */
			deleted_at?: string;
			/** Name of the TaskType. */
			name?: string;
		};
	};
	'tasks.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The unique identifier for a group to assign the Task to, in place of any other assignee. The group must be an unarchived `AdhocGroup` within the member limit given in the endpoint notes. Provide only one of `assignee`, `assignees` and `assigned_group_id`. */
			assigned_group_id?: number;
			assignee?: {
				/** The unique identifier for a single User or Contact to assign the Task to. The keyword `null` is not valid for this field. Both `id` and `type` are required when sending `assignee`. Provide only one of `assignee`, `assignees` and `assigned_group_id`. Exactly one of them is required when creating… */
				id?: number;
				/** Model type of the assignee. */
				type?: 'User' | 'Contact';
			};
			assignees?: Array<{
				/** The unique identifier for a firm user to assign the Task to. Send `assignees` to assign up to 10 firm users at once; the list replaces the existing assignees rather than adding to them. Contacts are not accepted here, use `assignee` instead. Mutually exclusive with `assignee`, and an empty list… */
				id?: number;
			}>;
			/** Determines if the Task has a due date that is derived from another Task. (Note that if false, no other cascading information will be checked) */
			cascading?: boolean;
			/** The amount of time that will differentiate the cascaded Task from its parent. */
			cascading_offset?: number;
			/** Determines whether or not the cascading_offset occurs before or after its parent. */
			cascading_offset_polarity?:
				| 'CalendarDays'
				| 'CalendarWeeks'
				| 'CalendarMonths'
				| 'CalendarYears'
				| 'BusinessDays';
			/** Determines the quantity of the cascading offset (e.g. CalendarDays, CalendarWeeks etc.) */
			cascading_offset_type?: 'Before' | 'After';
			/** The parent Task that is used to determine the due_at property of the cascaded Task */
			cascading_source?: number;
			/** Longer description of the Task. This Task supports rich text when the `description_text_type` field is set to `rich_text`. With supported tags such as `<a>`, `<b>`, `<br>`, `<div>`, `<em>`, `<i>` `<li>`, `<ol>`, `<p>`, `<s>`, `<strong>`, `<u>` and `<ul>`. This Task also supports attributes such… */
			description: string;
			/** The type of text in the description field. */
			description_text_type?: 'plain_text' | 'rich_text';
			/** Date when the Task must be completed by. (Expects an ISO-8601 date). */
			due_at?: string;
			matter?: {
				/** The unique identifier for a single Matter associated with the Task. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Name of the Task. */
			name: string;
			/** Whether or not the Task should notify the assignee on creation. */
			notify_assignee?: boolean;
			/** Whether or not the Task should notify the assigner on completion. */
			notify_completion?: boolean;
			/** Permission of the Task. Defaults to `public` */
			permission?: 'private' | 'public';
			/** Priority of the Task. */
			priority?: 'High' | 'Normal' | 'Low';
			/** Task status. Users without advanced tasks are allowed to select `Complete` or `Pending` only. */
			status?: 'pending' | 'in_progress' | 'in_review' | 'complete' | 'draft';
			/** Whether or not the Task should be a statute of limitations. */
			statute_of_limitations?: boolean;
			task_type?: {
				/** The unique identifier for a single TaskType associated with the Task. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Time the Task should take to complete. */
			time_estimated?: number;
		};
	};
	'tasks.delete': {
		/** The unique identifier for the Task. */
		id: number;
	};
	'tasks.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Task. */
		id: number;
	};
	'tasks.list': {
		/** Filter Task records to those assigned to any of the given contacts. Repeat the parameter once per id. */
		assignee_contact_ids?: Array<number>;
		/** Filter Task records to those assigned to any of the given groups. Does not match the members' own tasks. Repeat the parameter once per id. */
		assignee_group_ids?: Array<number>;
		/** The unique identifier for a single User, Contact or Group. Use the keyword `null` to match those without a Task. The list will be filtered to include only the Task records with the matching property. */
		assignee_id?: number;
		/** Filter Task records to those assigned to any of the given firm users. Matches secondary assignees as well as the primary one, and the Task records assigned to the users' groups, unless `assignee_types` includes `user` or `group`. Repeat the parameter once per id. */
		assignee_ids?: Array<number>;
		/** Filter Task records to those with a specific assignee. Must be passed if filtering by assignee. With `assignee_id`, `user` also matches the Task records assigned to the user's groups, and `group` matches only that group's Task records. Without `assignee_id`, `user` matches every Task assigned to… */
		assignee_type?: 'user' | 'contact' | 'group';
		/** Filter Task records to those with any of the given assignee types. Optional: broadens an `assignee_ids` filter to include all firm users, all contacts or all groups. When `user` is present it matches all firm-user-assigned tasks regardless of specific ids, which does not include group-assigned… */
		assignee_types?: Array<'user' | 'contact' | 'group'>;
		/** The unique identifier for a single User. Use the keyword `null` to match those without a Task. The list will be filtered to include only the Task records with the matching property. */
		assigner_id?: number;
		/** Filter Task records to those with a parent task that has the specified ID. */
		cascading_source_id?: number;
		/** The unique identifier for a single Contact. Use the keyword `null` to match those without a Task. The list will be filtered to include only the Task records with the matching property. */
		client_id?: number;
		/** Filter Task records to those which are complete or not. */
		complete?: boolean;
		/** Filter Task records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Start of date range when querying by due_at in a range. (Expects an ISO-8601 date). */
		due_at_from?: string;
		/** Filter Task records to those that have a due date specified, or not. */
		due_at_present?: boolean;
		/** End of date range when querying by due_at in a range. (Expects an ISO-8601 date). */
		due_at_to?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Task records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Task records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. Use the keyword `null` to match those without a Task. The list will be filtered to include only the Task records with the matching property. */
		matter_id?: number;
		/** Orders the Task records by the given field. Default: `id(asc)`. */
		order?:
			| 'name(asc)'
			| 'name(desc)'
			| 'task_type.name(asc)'
			| 'task_type.name(desc)'
			| 'id(asc)'
			| 'id(desc)'
			| 'priority(asc)'
			| 'priority(desc)'
			| 'matter.display_number(asc)'
			| 'matter.display_number(desc)'
			| 'due_at(asc)'
			| 'due_at(desc)'
			| 'due_at_strict(asc)'
			| 'due_at_strict(desc)'
			| 'completed_at(asc)'
			| 'completed_at(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter Task records to those with the given permission. Returns all tasks by default. */
		permission?: 'private' | 'public';
		/** Filter Task records to those with any of the given priorities. Repeat the parameter once per priority. */
		priorities?: Array<'high' | 'normal' | 'low'>;
		/** Filter Task records to those with the given priority. */
		priority?: 'high' | 'normal' | 'low';
		/** Wildcard search for `name` or `description` matching a given string. */
		query?: string;
		/** Filter Task records to those that have an associated matter with a responsible attorney ID. */
		responsible_attorney_id?: number;
		/** Filter Task records to those with the given status. Users without advanced tasks enabled may only specify 'complete' or 'pending'. */
		status?: 'pending' | 'in_progress' | 'in_review' | 'complete' | 'draft';
		/** Filter Task records to those with the given statuses. Users without advanced tasks enabled may only specify 'complete' or 'pending'. */
		statuses?: Array<
			'pending' | 'in_progress' | 'in_review' | 'complete' | 'draft'
		>;
		/** Filter Task records to those which are a statute of limitations or not. */
		statute_of_limitations?: boolean;
		/** The unique identifier for a single TaskType. Use the keyword `null` to match those without a Task. The list will be filtered to include only the Task records with the matching property. */
		task_type_id?: number;
		/** Filter Task records to those that have associated time entries, or not. */
		time_entries_present?: boolean;
		/** Filter Task records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'tasks.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Task. */
		id: number;
		data: {
			/** The unique identifier for a group to assign the Task to, in place of any other assignee. The group must be an unarchived `AdhocGroup` within the member limit given in the endpoint notes. Provide only one of `assignee`, `assignees` and `assigned_group_id`. */
			assigned_group_id?: number;
			assignee?: {
				/** The unique identifier for a single User or Contact to assign the Task to. The keyword `null` is not valid for this field. Both `id` and `type` are required when sending `assignee`. Provide only one of `assignee`, `assignees` and `assigned_group_id`. Exactly one of them is required when creating… */
				id?: number;
				/** Model type of the assignee. */
				type?: 'User' | 'Contact';
			};
			assignees?: Array<{
				/** The unique identifier for a firm user to assign the Task to. Send `assignees` to assign up to 10 firm users at once; the list replaces the existing assignees rather than adding to them. Contacts are not accepted here, use `assignee` instead. Mutually exclusive with `assignee`, and an empty list… */
				id?: number;
			}>;
			/** Determines if the Task has a due date that is derived from another Task. (Note that if false, no other cascading information will be checked) */
			cascading?: boolean;
			/** The amount of time that will differentiate the cascaded Task from its parent. */
			cascading_offset?: number;
			/** Determines whether or not the cascading_offset occurs before or after its parent. */
			cascading_offset_polarity?:
				| 'CalendarDays'
				| 'CalendarWeeks'
				| 'CalendarMonths'
				| 'CalendarYears'
				| 'BusinessDays';
			/** Determines the quantity of the cascading offset (e.g. CalendarDays, CalendarWeeks etc.) */
			cascading_offset_type?: 'Before' | 'After';
			/** The parent Task that is used to determine the due_at property of the cascaded Task */
			cascading_source?: number;
			/** Longer description of the Task. This Task supports rich text when the `description_text_type` field is set to `rich_text`. With supported tags such as `<a>`, `<b>`, `<br>`, `<div>`, `<em>`, `<i>` `<li>`, `<ol>`, `<p>`, `<s>`, `<strong>`, `<u>` and `<ul>`. This Task also supports attributes such… */
			description?: string;
			/** The type of text in the description field. */
			description_text_type?: 'plain_text' | 'rich_text';
			/** Date when the Task must be completed by. (Expects an ISO-8601 date). */
			due_at?: string;
			matter?: {
				/** The unique identifier for a single Matter associated with the Task. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Name of the Task. */
			name?: string;
			/** Whether or not the Task should notify the assignee on creation. */
			notify_assignee?: boolean;
			/** Whether or not the Task should notify the assigner on completion. */
			notify_completion?: boolean;
			/** Permission of the Task. Defaults to `public` */
			permission?: 'private' | 'public';
			/** Priority of the Task. */
			priority?: 'High' | 'Normal' | 'Low';
			/** Task status. Users without advanced tasks are allowed to select `Complete` or `Pending` only. */
			status?: 'pending' | 'in_progress' | 'in_review' | 'complete' | 'draft';
			task_type?: {
				/** The unique identifier for a single TaskType associated with the Task. The keyword `null` is not valid for this field. */
				id?: number;
			};
			/** Time the Task should take to complete. */
			time_estimated?: number;
		};
	};
	'taxRateConfigurations.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The country this *TaxRateConfiguration* applies to. */
			country: string;
			/** The human-readable name of the *TaxRateConfiguration* (e.g. HST, GST, VAT). */
			name: string;
			/** The tax rate as a decimal between -1 and 1 (e.g. `0.13` for 13%). */
			rate: number;
			/** The region (state/province) this *TaxRateConfiguration* applies to, if any. */
			region?: string;
			/** The tax authority that administers this rate. Only accepted for Canadian accounts with tax-authority support enabled, where it is required. Allowed values: ```canada_revenue_agency_cra```, ```revenu_quebec```, ```british_columbia_ministry_of_finance```, ```manitoba_department_of_finance```,… */
			tax_authority?:
				| 'canada_revenue_agency_cra'
				| 'revenu_quebec'
				| 'british_columbia_ministry_of_finance'
				| 'manitoba_department_of_finance'
				| 'saskatchewan_ministry_of_finance'
				| 'none'
				| 'other';
		};
	};
	'taxRateConfigurations.delete': {
		/** The unique identifier for the TaxRateConfiguration. */
		id: number;
	};
	'taxRateConfigurations.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the TaxRateConfiguration. */
		id: number;
	};
	'taxRateConfigurations.list': {
		/** Filter TaxRateConfiguration records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter TaxRateConfiguration records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** When true (default), system tax rates ("Do not apply tax", "Tax exempt") are included in the response. Pass include_system=false to exclude them. */
		include_system?: boolean;
		/** A limit on the number of TaxRateConfiguration records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the TaxRateConfiguration records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'name(asc)'
			| 'name(desc)'
			| 'rate(asc)'
			| 'rate(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter TaxRateConfiguration records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'taxRateConfigurations.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the TaxRateConfiguration. */
		id: number;
		data: {
			/** The country this *TaxRateConfiguration* applies to. */
			country?: string;
			/** The human-readable name of the *TaxRateConfiguration* (e.g. HST, GST, VAT). */
			name?: string;
			/** The tax rate as a decimal between -1 and 1 (e.g. `0.13` for 13%). */
			rate?: number;
			/** The region (state/province) this *TaxRateConfiguration* applies to, if any. */
			region?: string;
		};
	};
	'textSnippets.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The phrase expanded to from a TextSnippet. */
			phrase: string;
			/** The abbreviation that expands to a phrase. */
			snippet: string;
			/** Whether or not the TextSnippet requires a space after to trigger the expansion. */
			whole_word?: boolean;
		};
	};
	'textSnippets.delete': {
		/** The unique identifier for the TextSnippet. */
		id: number;
	};
	'textSnippets.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the TextSnippet. */
		id: number;
	};
	'textSnippets.list': {
		/** Filter TextSnippet records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter TextSnippet records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of TextSnippet records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the TextSnippet records by the given field. Default: `id(asc)`. */
		order?:
			| 'id(asc)'
			| 'id(desc)'
			| 'snippet(asc)'
			| 'snippet(desc)'
			| 'phrase(asc)'
			| 'phrase(desc)'
			| 'whole_word(asc)'
			| 'whole_word(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Wildcard search for `snippet` or `phrase` matching a given string. */
		query?: string;
		/** Filter TextSnippet records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'textSnippets.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the TextSnippet. */
		id: number;
		data: {
			/** The phrase expanded to from a TextSnippet. */
			phrase?: string;
			/** The abbreviation that expands to a phrase. */
			snippet?: string;
			/** Whether or not the TextSnippet requires a space after to trigger the expansion. */
			whole_word?: boolean;
		};
	};
	'timers.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			activity: {
				/** The unique identifier for a single Activity associated with the Timer. The keyword `null` is not valid for this field. */
				id: number;
			};
		};
	};
	'timers.delete': Record<string, never>;
	'timers.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
	};
	'trustLineItems.list': {
		/** The unique identifier for a single Bill. The keyword `null` is not valid for this field. The list will be filtered to include only the TrustLineItem records with the matching property. */
		bill_id?: number;
		/** Filter TrustLineItem records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter TrustLineItem records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of TrustLineItem records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** The unique identifier for a single Matter. Use the keyword `null` to match those without a TrustLineItem. The list will be filtered to include only the TrustLineItem records with the matching property. */
		matter_id?: number;
		/** Orders the TrustLineItem records by the given field. Default: `id(asc)`. */
		order?: 'id(asc)' | 'id(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter TrustLineItem records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'trustLineItems.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the TrustLineItem. */
		id: number;
		data: {
			/** Date for the TrustLineItem. (Expects an ISO-8601 date). */
			date?: string;
			/** Note for the TrustLineItem. */
			note?: string;
			/** Total amount the TrustLineItem is for. */
			total?: number;
		};
	};
	'trustRequests.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** Whether or not the TrustRequest should be automatically approved. */
			approved: boolean;
			/** The client_id associated to the TrustRequest */
			client_id: number;
			/** The currency_id associated to the TrustRequest. Required when the account is configured for strict currency handling or multi-currency billing. */
			currency_id?: number;
			/** The date the TrustRequest is due (Expects an ISO-8601 date). */
			due_date: string;
			/** The date the TrustRequest is issued (Expects an ISO-8601 date). */
			issue_date: string;
			matter?: Array<{
				/** The matter id associated to the TrustRequest */
				id?: number;
				/** The matter level TrustRequest's amount */
				trust_amount?: number;
				/** The client level TrustRequest note */
				note?: string;
			}>;
			/** The client level TrustRequest note */
			note?: string;
			/** The TrustRequest's amount */
			trust_amount: number;
			/** The type of TrustRequest */
			trust_type: 'client' | 'matter';
		};
	};
	'users.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the User. */
		id: number;
	};
	'users.list': {
		/** Filter User records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** Filter User records to those that are enabled or disabled. */
		enabled?: boolean;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter User records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** Filter User to include co-counsel users */
		include_co_counsel?: boolean;
		/** A limit on the number of User records to be returned. Limit can range between 1 and 2000. Default: `2000`. */
		limit?: number;
		/** Filter User records to those with the given name. */
		name?: string;
		/** Orders the User records by the given field. Default: `id(asc)`. */
		order?:
			| 'enabled(asc)'
			| 'enabled(desc)'
			| 'id(asc)'
			| 'id(desc)'
			| 'name(asc)'
			| 'name(desc)'
			| 'first_name(asc)'
			| 'first_name(desc)'
			| 'last_name(asc)'
			| 'last_name(desc)'
			| 'initials(asc)'
			| 'initials(desc)'
			| 'subscription_type(asc)'
			| 'subscription_type(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter User records based on whether or not they are still being setup. */
		pending_setup?: boolean;
		/** Filter User records to those with a specific role. */
		role?: 'admin' | 'accounts' | 'billing' | 'reports';
		/** Filter User records to those with a specific subscription type. */
		subscription_type?: 'attorney' | 'nonattorney';
		/** Filter User records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'users.whoAmI': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
	};
	'utbmsCodes.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the UtbmsCode. */
		id: number;
	};
	'utbmsCodes.list': {
		/** Filter UtbmsCode records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter UtbmsCode records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of UtbmsCode records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the UtbmsCode records by the given field. Default: `id(asc)`. */
		order?:
			| 'name(asc)'
			| 'name(desc)'
			| 'id(asc)'
			| 'id(desc)'
			| 'set(asc)'
			| 'set(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter UtbmsCode records to those of a given type. */
		type?: 'UtbmsTask' | 'UtbmsActivity' | 'UtbmsExpense';
		/** Filter UtbmsCode records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
		/** The unique identifier for a single UtbmsSet. Use the keyword `null` to match those without a UtbmsCode. The list will be filtered to include only the UtbmsCode records with the matching property. */
		utbms_set_id?: number;
	};
	'utbmsSets.list': {
		/** Filter UtbmsSet records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter UtbmsSet records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of UtbmsSet records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the UtbmsSet records by the given field. Default: `id(asc)`. */
		order?: 'name(asc)' | 'name(desc)' | 'id(asc)' | 'id(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter UtbmsSet records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'webhooks.create': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		data: {
			/** The events your webhook is subscribed to. */
			events?: Array<
				| 'created'
				| 'updated'
				| 'deleted'
				| 'matter_opened'
				| 'matter_pended'
				| 'matter_closed'
			>;
			/** The date and time when the Webhook will expire. (Expects an ISO-8601 timestamp). */
			expires_at?: string;
			/** Fields to be included in the Webhook request. */
			fields: string;
			/** What model the Webhook is for. This field accepts either [the string identifier of the model or its ID](#section/Supported-Models) */
			model:
				| 'activity'
				| 'bill'
				| 'calendar_entry'
				| 'clio_payments_payment'
				| 'communication'
				| 'contact'
				| 'document'
				| 'folder'
				| 'matter'
				| 'task';
			/** The URL of where to POST the Webhook. Note that only URLs using the `https` protocol will be accepted. */
			url: string;
		};
	};
	'webhooks.delete': {
		/** The unique identifier for the Webhook. */
		id: number;
	};
	'webhooks.get': {
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Webhook. */
		id: number;
	};
	'webhooks.list': {
		/** Filter Webhook records to those having the `created_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		created_since?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** Filter Webhook records to those having the specified unique identifiers. */
		ids?: Array<number>;
		/** A limit on the number of Webhook records to be returned. Limit can range between 1 and 200. Default: `200`. */
		limit?: number;
		/** Orders the Webhook records by the given field. Default: `id(asc)`. */
		order?: 'id(asc)' | 'id(desc)';
		/** A token specifying which page to return. */
		page_token?: string;
		/** Filter Webhook records to those having the `updated_at` field after a specific time. (Expects an ISO-8601 timestamp). */
		updated_since?: string;
	};
	'webhooks.update': {
		/** The server will update the requested resource and send back a 200 status, but only if value in the header matches the existing resource's [ETag](#section/ETags). */
		if_match?: string;
		/** The fields to be returned. See response samples for what fields are available. For more information see the [fields section](#section/Fields). */
		fields?: string;
		/** The unique identifier for the Webhook. */
		id: number;
		data: {
			/** The events your webhook is subscribed to. */
			events?: Array<
				| 'created'
				| 'updated'
				| 'deleted'
				| 'matter_opened'
				| 'matter_pended'
				| 'matter_closed'
			>;
			/** The date and time when the Webhook will expire. (Expects an ISO-8601 timestamp). */
			expires_at?: string;
			/** Fields to be included in the Webhook request. */
			fields?: string;
			/** What model the Webhook is for. This field accepts either [the string identifier of the model or its ID](#section/Supported-Models) */
			model?:
				| 'activity'
				| 'bill'
				| 'calendar_entry'
				| 'clio_payments_payment'
				| 'communication'
				| 'contact'
				| 'document'
				| 'folder'
				| 'matter'
				| 'task';
			/** The URL of where to POST the Webhook. Note that only URLs using the `https` protocol will be accepted. */
			url?: string;
		};
	};
};

export type ClioOperationOutputs = {
	'activities.create': ClioActivityShow;
	'activities.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'activities.get': ClioActivityShow;
	'activities.list': ClioActivityList;
	'activities.update': ClioActivityShow;
	'activityDescriptions.create': ClioActivityDescriptionShow;
	'activityDescriptions.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'activityDescriptions.get': ClioActivityDescriptionShow;
	'activityDescriptions.list': ClioActivityDescriptionList;
	'activityDescriptions.update': ClioActivityDescriptionShow;
	'activityRates.create': ClioActivityRateShow;
	'activityRates.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'activityRates.get': ClioActivityRateShow;
	'activityRates.list': ClioActivityRateList;
	'activityRates.update': ClioActivityRateShow;
	'allocations.get': ClioAllocationShow;
	'allocations.list': ClioAllocationList;
	'bankAccounts.create': ClioBankAccountShow;
	'bankAccounts.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'bankAccounts.get': ClioBankAccountShow;
	'bankAccounts.list': ClioBankAccountList;
	'bankAccounts.update': ClioBankAccountShow;
	'bankTransactions.create': ClioBankTransactionShow;
	'bankTransactions.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'bankTransactions.get': ClioBankTransactionShow;
	'bankTransactions.list': ClioBankTransactionList;
	'bankTransactions.update': ClioBankTransactionShow;
	'bankTransfers.get': ClioBankTransferShow;
	'billThemes.list': ClioBillThemeList;
	'billThemes.update': ClioBillThemeShow;
	'billableClients.list': ClioBillableClientList;
	'billableMatters.list': ClioBillableMatterList;
	'billableMatters.listIds': ClioBillableMatterShow;
	'billingSettings.get': ClioBillingSettingShow;
	'bills.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'bills.get': ClioBillShow;
	'bills.list': ClioBillList;
	'bills.markAsSent': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'bills.preview': FileOutput;
	'bills.update': ClioBillShow;
	'calendarEntries.create': ClioCalendarEntryShow;
	'calendarEntries.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'calendarEntries.get': ClioCalendarEntryShow;
	'calendarEntries.list': ClioCalendarEntryList;
	'calendarEntries.update': ClioCalendarEntryShow;
	'calendarEntryEventTypes.create': ClioCalendarEntryEventType;
	'calendarEntryEventTypes.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'calendarEntryEventTypes.get': ClioCalendarEntryEventType;
	'calendarEntryEventTypes.list': ClioCalendarEntryEventType;
	'calendarEntryEventTypes.update': ClioCalendarEntryEventType;
	'calendarVisibilities.get': ClioCalendarVisibilityShow;
	'calendarVisibilities.list': ClioCalendarVisibilityList;
	'calendarVisibilities.update': ClioCalendarVisibilityShow;
	'calendars.create': ClioCalendarShow;
	'calendars.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'calendars.get': ClioCalendarShow;
	'calendars.list': ClioCalendarList;
	'calendars.update': ClioCalendarShow;
	'clients.get': ClioClientShow;
	'clioPaymentsLinks.create': ClioClioPaymentsLinkShow;
	'clioPaymentsLinks.get': ClioClioPaymentsLinkShow;
	'clioPaymentsLinks.list': ClioClioPaymentsLinkList;
	'clioPaymentsLinks.update': ClioClioPaymentsLinkShow;
	'clioPaymentsPayments.get': ClioClioPaymentsPaymentShow;
	'clioPaymentsPayments.list': ClioClioPaymentsPaymentList;
	'comments.create': ClioCommentShow;
	'comments.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'comments.get': ClioCommentShow;
	'comments.list': ClioCommentList;
	'comments.update': ClioCommentShow;
	'communications.create': ClioCommunicationShow;
	'communications.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'communications.get': ClioCommunicationShow;
	'communications.list': ClioCommunicationList;
	'communications.update': ClioCommunicationShow;
	'contacts.create': ClioContactShow;
	'contacts.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': ClioContactShow;
	'contacts.list': ClioContactList;
	'contacts.update': ClioContactShow;
	'conversationMessages.create': ClioConversationMessageShow;
	'conversationMessages.get': ClioConversationMessageShow;
	'conversationMessages.list': ClioConversationMessageList;
	'conversations.get': ClioConversationShow;
	'conversations.list': ClioConversationList;
	'conversations.update': ClioConversationShow;
	'creditMemos.get': ClioCreditMemoShow;
	'creditMemos.list': ClioCreditMemoList;
	'currencies.list': ClioCurrencyList;
	'customActions.create': ClioCustomActionShow;
	'customActions.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'customActions.get': ClioCustomActionShow;
	'customActions.list': ClioCustomActionList;
	'customActions.update': ClioCustomActionShow;
	'customFieldSets.create': ClioCustomFieldSetShow;
	'customFieldSets.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'customFieldSets.get': ClioCustomFieldSetShow;
	'customFieldSets.list': ClioCustomFieldSetList;
	'customFieldSets.update': ClioCustomFieldSetShow;
	'customFields.create': ClioCustomFieldShow;
	'customFields.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'customFields.get': ClioCustomFieldShow;
	'customFields.list': ClioCustomFieldList;
	'customFields.update': ClioCustomFieldShow;
	'damages.create': ClioDamageShow;
	'damages.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'damages.get': ClioDamageShow;
	'damages.list': ClioDamageList;
	'damages.update': ClioDamageShow;
	'documentArchives.create': ClioDocumentArchiveShow;
	'documentArchives.download': FileOutput;
	'documentArchives.get': ClioDocumentArchiveShow;
	'documentAutomations.create': ClioDocumentAutomationShow;
	'documentAutomations.get': ClioDocumentAutomationShow;
	'documentAutomations.list': ClioDocumentAutomationList;
	'documentCategories.create': ClioDocumentCategoryShow;
	'documentCategories.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'documentCategories.get': ClioDocumentCategoryShow;
	'documentCategories.list': ClioDocumentCategoryList;
	'documentCategories.update': ClioDocumentCategoryShow;
	'documentTemplates.create': ClioDocumentTemplateShow;
	'documentTemplates.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'documentTemplates.download': FileOutput;
	'documentTemplates.get': ClioDocumentTemplateShow;
	'documentTemplates.list': ClioDocumentTemplateList;
	'documentTemplates.update': ClioDocumentTemplateShow;
	'documentVersions.list': ClioDocumentVersionList;
	'documentVersions.saveAsLatestVersion': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'documents.copy': ClioDocumentShow;
	'documents.create': ClioDocumentShow;
	'documents.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'documents.download': FileOutput;
	'documents.get': ClioDocumentShow;
	'documents.list': ClioDocumentList;
	'documents.update': ClioDocumentShow;
	'emailAddresses.list': ClioEmailAddressList;
	'eventMetrics.list': ClioEventMetricsShow;
	'expenseCategories.create': ClioExpenseCategoryShow;
	'expenseCategories.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'expenseCategories.get': ClioExpenseCategoryShow;
	'expenseCategories.list': ClioExpenseCategoryList;
	'expenseCategories.update': ClioExpenseCategoryShow;
	'fixedFeeCategories.create': ClioFixedFeeCategoryShow;
	'fixedFeeCategories.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'fixedFeeCategories.get': ClioFixedFeeCategoryShow;
	'fixedFeeCategories.list': ClioFixedFeeCategoryList;
	'fixedFeeCategories.update': ClioFixedFeeCategoryShow;
	'folders.create': ClioFolderShow;
	'folders.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'folders.get': ClioFolderShow;
	'folders.list': ClioFolderList;
	'folders.listContents': ClioItemList;
	'folders.update': ClioFolderShow;
	'grantFundingSources.create': ClioGrantFundingSourceShow;
	'grantFundingSources.delete': ClioGrantFundingSourceShow;
	'grantFundingSources.list': ClioGrantFundingSourceList;
	'grantFundingSources.update': ClioGrantFundingSourceShow;
	'grants.create': ClioGrantShow;
	'grants.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'grants.get': ClioGrantShow;
	'grants.list': ClioGrantList;
	'grants.update': ClioGrantShow;
	'groups.create': ClioGroupShow;
	'groups.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get': ClioGroupShow;
	'groups.list': ClioGroupList;
	'groups.update': ClioGroupShow;
	'interestCharges.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'interestCharges.list': ClioInterestChargeList;
	'jurisdictions.get': ClioJurisdictionShow;
	'jurisdictions.list': ClioJurisdictionList;
	'jurisdictionsToTriggers.get': ClioJurisdictionsToTriggerShow;
	'jurisdictionsToTriggers.list': ClioJurisdictionsToTriggerList;
	'laukCivilCertificatedRates.list': ClioLaukCivilCertificatedRateList;
	'laukCivilControlledRates.list': ClioLaukCivilControlledRateList;
	'laukCriminalControlledRates.list': ClioLaukCriminalControlledRateList;
	'laukExpenseCategories.list': ClioLaukExpenseCategoryList;
	'lineItems.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'lineItems.list': ClioLineItemList;
	'lineItems.update': ClioLineItemShow;
	'logEntries.list': ClioLogEntryList;
	'matterContacts.list': ClioMatterContactsList;
	'matterDockets.create': ClioMatterDocketShow;
	'matterDockets.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'matterDockets.get': ClioMatterDocketShow;
	'matterDockets.list': ClioMatterDocketList;
	'matterDockets.preview': ClioMatterDocketShow;
	'matterProtectedFunds.list': ClioMatterProtectedFundList;
	'matterProtectedFunds.listForAccount': ClioMatterProtectedFundList;
	'matterStages.list': ClioMatterStageList;
	'matterTransfers.create': ClioMatterTransferShow;
	'matterTransfers.get': ClioMatterTransferShow;
	'matterTransfers.update': ClioMatterTransferShow;
	'matters.create': ClioMatterShow;
	'matters.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'matters.get': ClioMatterShow;
	'matters.list': ClioMatterList;
	'matters.update': ClioMatterShow;
	'medicalBills.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'medicalBills.update': ClioMedicalBillShow;
	'medicalRecords.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'medicalRecords.update': ClioMedicalRecordShow;
	'medicalRecordsRequests.create': ClioMedicalRecordsRequestShow;
	'medicalRecordsRequests.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'medicalRecordsRequests.get': ClioMedicalRecordsRequestShow;
	'medicalRecordsRequests.list': ClioMedicalRecordsRequestList;
	'medicalRecordsRequests.update': ClioMedicalRecordsRequestShow;
	'myEvents.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'myEvents.list': ClioMyEventList;
	'myEvents.update': ClioMyEventShow;
	'notes.create': ClioNoteShow;
	'notes.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'notes.get': ClioNoteShow;
	'notes.list': ClioNoteList;
	'notes.update': ClioNoteShow;
	'outstandingClientBalances.list': ClioOutstandingClientBalanceList;
	'phoneNumbers.list': ClioPhoneNumberList;
	'practiceAreaSettings.create': ClioPracticeAreaSettingShow;
	'practiceAreaSettings.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'practiceAreaSettings.get': ClioPracticeAreaSettingShow;
	'practiceAreaSettings.list': ClioPracticeAreaSettingList;
	'practiceAreaSettings.update': ClioPracticeAreaSettingShow;
	'practiceAreas.create': ClioPracticeAreaShow;
	'practiceAreas.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'practiceAreas.get': ClioPracticeAreaShow;
	'practiceAreas.list': ClioPracticeAreaList;
	'practiceAreas.update': ClioPracticeAreaShow;
	'rateTableAssignments.list': ClioRateTableAssignmentList;
	'rateTableCategories.adjustRates': ClioRateTableRateList;
	'rateTableCategories.create': ClioRateTableCategoryShow;
	'rateTableCategories.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'rateTableCategories.update': ClioRateTableCategoryShow;
	'rateTableRates.create': ClioRateTableRateShow;
	'rateTableTimekeepers.adjustRates': ClioRateTableTimekeeperRateAdjustmentShow;
	'rateTableTimekeepers.create': ClioRateTableTimekeeperShow;
	'rateTableTimekeepers.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'rateTableTimekeepers.list': ClioRateTableTimekeeperList;
	'rateTableTimekeepers.reassign': ClioRateTableTimekeeperShow;
	'rateTables.activate': ClioRateTableShow;
	'rateTables.archive': ClioRateTableShow;
	'rateTables.copy': ClioRateTableShow;
	'rateTables.create': ClioRateTableShow;
	'rateTables.deactivate': ClioRateTableShow;
	'rateTables.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'rateTables.get': ClioRateTableShow;
	'rateTables.list': ClioRateTableList;
	'rateTables.unarchive': ClioRateTableShow;
	'rateTables.update': ClioRateTableShow;
	'relatedContacts.list': ClioRelatedContactsList;
	'relationships.create': ClioRelationshipShow;
	'relationships.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'relationships.get': ClioRelationshipShow;
	'relationships.list': ClioRelationshipList;
	'relationships.update': ClioRelationshipShow;
	'reminders.create': ClioReminderShow;
	'reminders.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'reminders.get': ClioReminderShow;
	'reminders.list': ClioReminderList;
	'reminders.update': ClioReminderShow;
	'reportPresets.create': ClioReportPresetShow;
	'reportPresets.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'reportPresets.generateReport': ClioReportShow;
	'reportPresets.get': ClioReportPresetShow;
	'reportPresets.list': ClioReportPresetList;
	'reportPresets.update': ClioReportPresetShow;
	'reportSchedules.create': ClioReportScheduleShow;
	'reportSchedules.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'reportSchedules.get': ClioReportScheduleShow;
	'reportSchedules.list': ClioReportScheduleList;
	'reportSchedules.update': ClioReportScheduleShow;
	'reports.create': ClioReportShow;
	'reports.download': FileOutput;
	'reports.get': ClioReportShow;
	'reports.list': ClioReportList;
	'safeCustodyPacketLocations.create': ClioSafeCustodyPacketLocationShow;
	'safeCustodyPacketLocations.list': ClioSafeCustodyPacketLocationList;
	'safeCustodyPackets.create': ClioSafeCustodyPacketShow;
	'safeCustodyPackets.get': ClioSafeCustodyPacketShow;
	'safeCustodyPackets.list': ClioSafeCustodyPacketList;
	'safeCustodyPackets.update': ClioSafeCustodyPacketShow;
	'safeCustodyRecords.changeState': ClioSafeCustodyRecordStateShow;
	'safeCustodyRecords.create': ClioSafeCustodyRecordShow;
	'safeCustodyRecords.get': ClioSafeCustodyRecordShow;
	'safeCustodyRecords.list': ClioSafeCustodyRecordList;
	'safeCustodyRecords.update': ClioSafeCustodyRecordShow;
	'serviceTypes.get': ClioServiceTypeShow;
	'serviceTypes.list': ClioServiceTypeList;
	'taskTemplateLists.copy': ClioTaskTemplateListShow;
	'taskTemplateLists.create': ClioTaskTemplateListShow;
	'taskTemplateLists.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'taskTemplateLists.get': ClioTaskTemplateListShow;
	'taskTemplateLists.list': ClioTaskTemplateListList;
	'taskTemplateLists.update': ClioTaskTemplateListShow;
	'taskTemplates.create': ClioTaskTemplateShow;
	'taskTemplates.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'taskTemplates.get': ClioTaskTemplateShow;
	'taskTemplates.list': ClioTaskTemplateListResponse;
	'taskTemplates.update': ClioTaskTemplateShow;
	'taskTypes.create': ClioTaskTypeShow;
	'taskTypes.get': ClioTaskTypeShow;
	'taskTypes.list': ClioTaskTypeList;
	'taskTypes.update': ClioTaskTypeShow;
	'tasks.create': ClioTaskShow;
	'tasks.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.get': ClioTaskShow;
	'tasks.list': ClioTaskList;
	'tasks.update': ClioTaskShow;
	'taxRateConfigurations.create': ClioTaxRateConfigurationShow;
	'taxRateConfigurations.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'taxRateConfigurations.get': ClioTaxRateConfigurationShow;
	'taxRateConfigurations.list': ClioTaxRateConfigurationList;
	'taxRateConfigurations.update': ClioTaxRateConfigurationShow;
	'textSnippets.create': ClioTextSnippetShow;
	'textSnippets.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'textSnippets.get': ClioTextSnippetShow;
	'textSnippets.list': ClioTextSnippetList;
	'textSnippets.update': ClioTextSnippetShow;
	'timers.create': ClioTimerShow;
	'timers.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'timers.get': ClioTimerShow;
	'trustLineItems.list': ClioTrustLineItemList;
	'trustLineItems.update': ClioTrustLineItemShow;
	'trustRequests.create': ClioTrustRequestShow;
	'users.get': ClioUserShow;
	'users.list': ClioUserList;
	'users.whoAmI': ClioUserShow;
	'utbmsCodes.get': ClioUtbmsCodeShow;
	'utbmsCodes.list': ClioUtbmsCodeList;
	'utbmsSets.list': ClioUtbmsSetList;
	'webhooks.create': ClioWebhookShow;
	'webhooks.delete': {
		/** Clio accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': ClioWebhookShow;
	'webhooks.list': ClioWebhookList;
	'webhooks.update': ClioWebhookShow;
};
