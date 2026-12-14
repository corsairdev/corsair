// Generated from Digits's OpenAPI spec (https://developer.digits.com/openapi/openapi.yaml,
// fetched 2026-12-12); digits-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type DigitsJsonValue =
	| null
	| boolean
	| number
	| string
	| DigitsJsonValue[]
	| { [key: string]: DigitsJsonValue | undefined };

export const DIGITS_OPERATION_IDS = [
	'clientEmployees.create',
	'clientEmployees.createMany',
	'clientEmployees.delete',
	'clientEmployees.deleteMany',
	'clientEmployees.get',
	'clientEmployees.list',
	'clientEmployees.update',
	'clientEntities.create',
	'clientEntities.delete',
	'clientEntities.deleteMany',
	'clientEntities.get',
	'clientEntities.list',
	'clientEntities.update',
	'clientPaymentInstruments.create',
	'clientPaymentInstruments.delete',
	'clientPaymentInstruments.query',
	'clients.create',
	'clients.createMany',
	'clients.delete',
	'clients.deleteMany',
	'clients.get',
	'clients.list',
	'clients.update',
	'commentThreads.get',
	'commentThreads.list',
	'company.get',
	'connectionSources.list',
	'connectionSources.sync',
	'documents.associate',
	'documents.dissociate',
	'documents.download',
	'documents.list',
	'documents.upload',
	'entityPaymentInstruments.create',
	'entityPaymentInstruments.delete',
	'entityPaymentInstruments.query',
	'ledgerBills.query',
	'ledgerCategories.get',
	'ledgerCategories.list',
	'ledgerDepartments.get',
	'ledgerDepartments.list',
	'ledgerInvoices.query',
	'ledgerLocations.get',
	'ledgerLocations.list',
	'ledgerParties.get',
	'ledgerParties.list',
	'ledgerProjects.get',
	'ledgerProjects.list',
	'ledgerSummary.get',
	'ledgerTransactions.get',
	'ledgerTransactions.listEntries',
	'ledgerTransactions.queryEntries',
	'organization.get',
	'organization.update',
	'organizationEmployees.create',
	'organizationEmployees.delete',
	'organizationEmployees.deleteMany',
	'organizationEmployees.get',
	'organizationEmployees.list',
	'organizationEmployees.update',
	'organizationEntities.create',
	'organizationEntities.delete',
	'organizationEntities.get',
	'organizationEntities.list',
	'organizationEntities.update',
	'reports.get',
	'reports.list',
	'sourceDepartments.list',
	'sourceDepartments.sync',
	'sourceLocations.list',
	'sourceLocations.sync',
	'sourceMetrics.store',
	'sourceParties.list',
	'sourceParties.sync',
	'sourceProducts.list',
	'sourceProducts.sync',
	'sourceProjects.list',
	'sourceProjects.sync',
	'sourceTransactions.delete',
	'sourceTransactions.sync',
	'sourceTransactions.void',
	'ssoAudit.list',
	'ssoConfig.get',
	'ssoUsers.create',
	'ssoUsers.delete',
	'ssoUsers.deleteMany',
	'ssoUsers.get',
	'ssoUsers.list',
	'statements.getBalanceSheet',
	'statements.getCashFlow',
	'statements.getPayablesAging',
	'statements.getProfitAndLoss',
	'statements.getReceivablesAging',
	'statements.getTrialBalance',
	'workflowBills.approve',
	'workflowBills.delete',
	'workflowBills.get',
	'workflowBills.ingest',
	'workflowBills.pay',
	'workflowBills.query',
	'workflowBills.reject',
	'workflowBills.submit',
	'workflowBills.sync',
	'workflowBills.updatePaymentStatus',
	'workflowBills.void',
] as const;

export type DigitsOperationId = (typeof DIGITS_OPERATION_IDS)[number];

export type DigitsAddressInput = {
	line1?: string;
	line2?: string;
	city?: string;
	state?: string;
	postalCode?: string;
	/** ISO 3166-1 alpha-2 country code. */
	country?: string;
};

/** ApproveWorkflowBill identifies one bill to approve and the user approving it. */
export type DigitsApproveWorkflowBillInput = {
	/** Bill's Digits-assigned identifier. */
	billId: string;
	userId?: string;
	userExternalId?: string;
};

/** BankAccountRequest describes raw bank account details for a payment instrument. Provide routing details for exactly one payment rail; ach is the only rail currently supported. */
export type DigitsBankAccountRequestInput = {
	/** The type of bank account used by the payment instrument. */
	accountType: 'Unknown' | 'Checking' | 'Savings';
	/** The account holder name for the payment instrument. */
	accountHolderName: string;
	/** The bank institution name, when known. */
	institutionName?: string;
	/** ACH routing details for the bank account. */
	ach?: DigitsBankAccountRequestAchRoutingInput;
};

/** AchRouting contains write-only ACH bank routing details. */
export type DigitsBankAccountRequestAchRoutingInput = {
	/** ABA routing number for the bank account. This value is write-only and is never returned. */
	routingNumber: string;
	/** Bank account number for the payment instrument. This value is write-only and is never returned. */
	accountNumber: string;
};

/** BillRef references an existing Bill by its external identifier. */
export type DigitsBillRefInput = {
	/** The external_id the Bill was created with. */
	externalId: DigitsIdentifierInput;
};

/** CategoryRef represents a reference to a category by its label or Digits ID. (external ID category refs are not supported) */
export type DigitsCategoryRefInput = {
	/** Label as created by SourcesSync */
	label?: string;
	/** Digits ID */
	ledgerId?: DigitsIdentifierInput;
};

/** CategorySearch is a set of search criteria to allow Digits to automatically create mappings for this label. FallbackPolicy determines what happens when no existing category matches. */
export type DigitsCategorySearchInput = {
	/** Names is a priority-ordered list of Category names. CreateNew uses the first name when creating a missing category. */
	names: Array<string>;
	/** Type limits matching categories. Must be one of the label's constraint types when that list is nonempty. */
	type:
		| 'UnknownType'
		| 'Assets'
		| 'Liabilities'
		| 'Equity'
		| 'Income'
		| 'Expenses'
		| 'CostOfGoodsSold'
		| 'OtherIncome'
		| 'OtherExpenses';
	/** Subtype is required whenever a category search is used (that is, when the label is mapped by search rather than by category_id). It must be a valid subtype for the given Type, and is used to locate a matching category or to create one. For example, Assets uses BankAccounts and Expenses uses… */
	subtype:
		| 'UnknownSubtype'
		| 'Payroll'
		| 'Pending'
		| 'AccountsReceivable'
		| 'AccruedRevenue'
		| 'AssetClearing'
		| 'BankAccounts'
		| 'FixedAssets'
		| 'Goodwill'
		| 'IntangibleAssets'
		| 'Inventory'
		| 'Investments'
		| 'OtherCurrentAssets'
		| 'OtherLongTermAssets'
		| 'PrepaidExpenses'
		| 'ShareholderLoans'
		| 'UncategorizedAssets'
		| 'AccountsPayable'
		| 'AccruedExpenses'
		| 'ConvertibleNotes'
		| 'CreditCards'
		| 'DeferredRevenue'
		| 'LiabilityClearing'
		| 'LongTermDebt'
		| 'OtherCurrentLiabilities'
		| 'OtherLongTermLiabilities'
		| 'ShortTermDebt'
		| 'AdditionalPaidInCapital'
		| 'CommonStock'
		| 'OtherComprehensiveIncome'
		| 'OwnersEquity'
		| 'PreferredStock'
		| 'RetainedEarnings'
		| 'Safes'
		| 'TreasuryStock'
		| 'UncategorizedEquity'
		| 'PartnerRevenue'
		| 'RefundsAndDiscounts'
		| 'SalesRevenue'
		| 'SubscriptionRevenue'
		| 'TransactionRevenue'
		| 'UncategorizedIncome'
		| 'BusinessApplicationsAndSoftware'
		| 'Facilities'
		| 'GeneralOperations'
		| 'PayrollExpenses'
		| 'ProfessionalFees'
		| 'SalesAndMarketing'
		| 'SuppliesAndMaterials'
		| 'TravelAndEntertainment'
		| 'UncategorizedExpense'
		| 'CostOfGoods'
		| 'CostOfLabor'
		| 'HostingFees'
		| 'OtherCostOfRevenue'
		| 'PaymentProcessingFees'
		| 'CreditCardRewards'
		| 'InterestAndDividends'
		| 'OtherMiscellaneousIncome'
		| 'BadDebtExpense'
		| 'DepreciationAndAmortization'
		| 'InterestExpense'
		| 'OtherMiscellaneousExpenses'
		| 'Taxes'
		| 'Other'
		| 'None';
	/** Selects an existing parent for a category created with CreateNew. If omitted or no parent matches, creation uses the root for the specified type. Does not restrict matching of existing categories or create a parent category. */
	parent?: DigitsParentCategorySearchInput;
	/** Determines what happens when no existing category matches. If omitted or FallbackPolicyUnspecified, defaults to CreateNew. Applies only to labels without an existing mapping; does not change or remove existing mappings. */
	fallbackPolicy?:
		| 'FallbackPolicyUnspecified'
		| 'CreateNew'
		| 'Uncategorized'
		| 'Error';
};

/** Input for creating or reactivating an employee binding between a user and a client organization, used by the bulk client-employee endpoint. The referenced user must already exist, and each element targets one client organization. If the employee binding already exists and is active, use… */
export type DigitsClientEmployeeInputInput = {
	/** User's Digits-assigned ID (provide `userId` or `userExternalId`). */
	userId?: string;
	/** User's caller-assigned ID (provide `userId` or `userExternalId`). */
	userExternalId?: string;
	/** Target client organization's Digits-assigned ID (provide `clientOrganizationId` or `clientOrganizationExternalId`). */
	clientOrganizationId?: string;
	/** Target client organization's caller-assigned ID (provide `clientOrganizationId` or `clientOrganizationExternalId`). */
	clientOrganizationExternalId?: string;
	/** The employee's role within the client organization. */
	organizationRole: string;
	/** Explicit role assignments within the client entities. When `entityRole` is set, these override that default for named entities. */
	entities?: Array<DigitsEmployeeEntityRoleInputInput>;
	/** Employee-level default role for the client entities. Stored for future entities and applied to existing entities unless `entities` provides overrides. */
	entityRole?: string;
};

/** Request to create a new client organization with one or more entities. */
export type DigitsCreateClientRequestInput = {
	/** Caller-assigned ID for idempotency. */
	externalId: string;
	/** Client organization name. */
	name: string;
	/** At least one entity is required. Maximum 100 entities per client. */
	entities: Array<DigitsCreateEntityRequestInput>;
	/** Optional caller-assigned display ID (e.g., account number). */
	displayId?: string;
};

/** Request to create a new entity. The entity object is created synchronously, but data provisioning (chart of accounts, ledger setup) completes asynchronously. */
export type DigitsCreateEntityRequestInput = {
	/** Caller-assigned ID for idempotency. */
	externalId: string;
	/** Entity name. */
	name: string;
	/** Optional chart of accounts template ID owned by the caller's organization. When set, this template takes precedence. When omitted, the organization's sole active template is used; if it has zero or multiple active templates, the Digits canonical template is used. */
	coaTemplateId?: string;
	/** Fiscal year start month (JAN-DEC). */
	fiscalYearStartMonth?: string;
	/** IANA timezone. */
	timezone?: string;
	/** Mailing address. */
	address?: DigitsAddressInput;
	/** Website URL. */
	websiteUrl?: string;
	/** Phone number. */
	phoneNumber?: string;
	/** Optional caller-assigned display ID (e.g., account number). */
	displayId?: string;
};

/** Currency is a minor-unit representation of an amount in the specified currency. */
export type DigitsCurrencyInput = {
	/** Amount is expressed in minor units - $5.00 is 500¢. */
	amount: number;
	/** Code is the ISO 4217 currency code, for example "USD", "EUR", "JPY" */
	code: string;
};

/** DeleteWorkflowBill identifies one bill to delete. */
export type DigitsDeleteWorkflowBillInput = {
	billId: string;
};

/** DepartmentRef represents a reference to a department by its external identifier or Digits ID. */
export type DigitsDepartmentRefInput = {
	/** ExternalID references the original ID in the source system. */
	externalId?: DigitsIdentifierInput;
	/** Digits ID */
	ledgerId?: DigitsIdentifierInput;
};

/** Request input for assigning a role to a specific entity within a client organization. */
export type DigitsEmployeeClientEntityRoleInputInput = {
	/** Entity's Digits-assigned ID. */
	clientEntityId?: string;
	/** Entity's caller-assigned ID. */
	clientEntityExternalId?: string;
	/** Client role to assign for this entity. */
	clientRole?: string;
};

/** Request input for assigning a user's client roles within one client organization. */
export type DigitsEmployeeClientRoleInputInput = {
	/** Client organization's Digits-assigned ID. */
	clientOrganizationId?: string;
	/** Client organization's caller-assigned ID. */
	clientOrganizationExternalId?: string;
	/** Request-only role to apply to this client's existing entities when an entity-specific override is not provided. */
	clientRole?: string;
	/** Entity-specific role assignments within this client organization. These take precedence over `clientRole` for named entities. */
	entities?: Array<DigitsEmployeeClientEntityRoleInputInput>;
};

/** Assigns a role for a specific entity the organization owns. */
export type DigitsEmployeeEntityRoleInputInput = {
	/** Entity's Digits-assigned ID (provide `entityId` or `entityExternalId`). */
	entityId?: string;
	/** Entity's caller-assigned ID (provide `entityId` or `entityExternalId`). */
	entityExternalId?: string;
	/** Role to assign for this entity. */
	entityRole?: string;
};

/** Selects one entity for a financial request. Required for organization-level tokens from service accounts and organization apps. Entity-app tokens remain bound to their authorized entity. Use entity.id in GET query parameters or a top-level entity object in JSON requests. Supply only one identifier. */
export type DigitsEntitySelectorInput = {
	/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
	id?: string;
	/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
	externalId?: string;
};

/** ExternalPayment records a payment made outside of Digits-managed rails. */
export type DigitsExternalPaymentInput = {
	/** Amount paid. Defaults to the bill's amount due when omitted. */
	amount?: DigitsCurrencyInput;
	/** Date the external payment was made. */
	paidAt?: string;
	/** Payment reference number to record on the bill. */
	referenceNumber?: string;
	/** Vendor destination payment instrument to receive the payment. Digits-assigned ID. If specified will change the existing destination instrument. Must be one of the existing destinations owned by the bill's current vendor. */
	destinationPaymentInstrumentId?: string;
	/** Caller-supplied key identifying this payment record, at most 255 bytes. Reuse a key only to retry a failed or timed-out request; two requests with distinct keys can never affect each other's payment records. */
	idempotencyKey: string;
	/** Optional override for the delivery speed snapshotted on this payment. Omit (DeliverySpeedUnspecified) to record the destination instrument's current delivery speed. */
	deliverySpeed?:
		| 'DeliverySpeedUnspecified'
		| 'Regular'
		| 'Expedited'
		| 'Overnight';
};

/** Identifier represents an ID within the context of an issuer. */
export type DigitsIdentifierInput = {
	/** The issuer of this identifier, for example "digits.com", "plaid.com" */
	issuer: string;
	/** The raw ID string from the issuer */
	id: string;
};

/** InvoiceRef references an existing Invoice by its external identifier. */
export type DigitsInvoiceRefInput = {
	/** The external_id the Invoice was created with. */
	externalId: DigitsIdentifierInput;
};

/** Label is a generic identifier which maps to a single category in the Chart of Accounts */
export type DigitsLabelInput = {
	/** Label is the free-form identifier for use in App code. Limited to 32 chars. */
	label: string;
	/** Name is the descriptive name for this label shown in the Digits UI. Limited to 64 chars. */
	name: string;
	/** Constraint limits valid categories for this label by category type. This limit is applied to CategorySearch as well as in-product UI label mapping. Specified constraints should align with the intended use of the label within App code, ensuring transaction-level debits and credits are applied… */
	constraint: Array<
		| 'UnknownType'
		| 'Assets'
		| 'Liabilities'
		| 'Equity'
		| 'Income'
		| 'Expenses'
		| 'CostOfGoodsSold'
		| 'OtherIncome'
		| 'OtherExpenses'
	>;
	/** PreferAI encourages AI transaction categorization over the label's category mapping. Best used with detailed transaction descriptions. The mapped category serves as a bookkeeping hint. Does not control category selection for the label itself. */
	preferAi?: boolean;
	/** Mapping allows for search-based category identification. */
	search?: DigitsCategorySearchInput;
	/** CategoryID allows this label to be mapped to a Digits Category ID directly. Once the label is mapped, future updates to this ID are ignored. */
	categoryId?: string;
};

export type DigitsLedgerEntriesQueryRequestFiltersInput = {
	/** OccurredBefore filters entries to those that occurred before this timestamp */
	occurredBefore?: string;
	/** OccurredAfter filters entries to those that occurred after this timestamp */
	occurredAfter?: string;
	/** Filters entries to those that exceed the specified minimum amount Double formatted for compatibility, only the integer component is used. */
	minimumAmount?: number;
	/** Filters entries to those that are below the specified maximum amount Double formatted for compatibility, only the integer component is used. */
	maximumAmount?: number;
	/** Currency code. USD-only. */
	currencyCode?: string;
	/** FilterTerm searches for transactions with this string across multiple fields */
	filterTerm?: string;
	/** FieldSearchTerm searches for transactions with specific field/term pairs */
	fieldSearchTerm?: DigitsTransactionFieldSearchTermInput;
	/** UserIDs to filter entries by */
	userIds?: Array<string>;
	/** LocationIDs to filter entries by */
	locationIds?: Array<string>;
	/** DepartmentIDs to filter entries by */
	departmentIds?: Array<string>;
	/** CategoryIDs to filter entries by */
	categoryIds?: Array<string>;
	/** PartyIDs to filter entries by */
	partyIds?: Array<string>;
	/** InstitutionIDs to filter entries by */
	institutionIds?: Array<string>;
	/** CategoryTypes to filter entries by */
	categoryTypes?: Array<
		| 'UnknownType'
		| 'Assets'
		| 'Liabilities'
		| 'Equity'
		| 'Income'
		| 'Expenses'
		| 'CostOfGoodsSold'
		| 'OtherIncome'
		| 'OtherExpenses'
	>;
	/** The type to filter by (e.g. Credit or Debit) */
	type?: 'Unknown' | 'Credit' | 'Debit';
	/** LinkedObjectType to filter entries by */
	linkedObjectType?: 'Unknown' | 'Bill' | 'Invoice';
	/** Match any supplied type; empty means unrestricted. Combines with other filters using AND. Supports PayIn, PayOut, JournalEntry, BankTransfer, Bill, and Invoice; Unknown is invalid. */
	transactionTypes?: Array<
		| 'Unknown'
		| 'JournalEntry'
		| 'PayIn'
		| 'PayOut'
		| 'BankTransfer'
		| 'Bill'
		| 'Invoice'
	>;
	/** Filter to entries created before this timestamp */
	createdBefore?: string;
	/** Filter to entries created after this timestamp */
	createdAfter?: string;
	/** Filter to entries updated before this timestamp */
	updatedBefore?: string;
	/** Filter to entries updated after this timestamp */
	updatedAfter?: string;
};

/** Values within each ID list use OR; different fields use AND. Balances include all activity in the published view. */
export type DigitsLedgerObjectFiltersInput = {
	/** Digits-assigned bill IDs (summaries.bill.id) or invoice IDs (summaries.invoice.id), depending on the route. */
	digitsObjectIds?: Array<string>;
	/** Source-assigned bill or invoice IDs (summaries.external_id), without issuer. Collisions across sources return every matching object. */
	externalObjectIds?: Array<string>;
	/** Digits-assigned ledger transaction IDs linked to the bill or invoice, including originating entries, payments and adjustments. Matched transaction aliases are accepted; source-assigned transaction IDs are not. */
	digitsTransactionIds?: Array<string>;
	/** True selects positive original obligations with zero or negative remaining balance and no detected reversal. Includes overpayments; excludes originally zero-dollar documents, voids, and write-offs. False selects the complement, not just outstanding obligations. */
	paid?: boolean;
	/** Whether a reversing entry has been detected. */
	reversed?: boolean;
};

export type DigitsMetricSampleInput = {
	/** The source ID this metric sample is associated with. Must be created by the Source Sync endpoint prior to sending metrics. */
	sourceId: DigitsIdentifierInput;
	/** The key identifying the type of metric being recorded. */
	key:
		| 'UnknownKey'
		| 'AccountLimit'
		| 'AvailableBalance'
		| 'CurrentBalance'
		| 'Headcount';
	/** The value of the metric sample. Double formatted for compatibility, only the integer component is used. */
	value: number;
	/** The timestamp when the metric sample was recorded. */
	time: string;
};

/** Identifies the Digits object a thread or document is attached to. */
export type DigitsObjectReferenceInput = {
	/** The kind of object. */
	kind?:
		| 'UnknownKind'
		| 'Transaction'
		| 'Report'
		| 'Bill'
		| 'Invoice'
		| 'Party'
		| 'Category';
	/** Object's Digits-assigned ID. */
	id?: string;
};

export type DigitsParentCategorySearchInput = {
	/** Category names to try in priority order when selecting an existing parent. If none matches, the new category is created under the root for the specified type. This search does not create a parent category. */
	names: Array<string>;
	/** Type is a search constraint to limit matching categories. */
	type:
		| 'UnknownType'
		| 'Assets'
		| 'Liabilities'
		| 'Equity'
		| 'Income'
		| 'Expenses'
		| 'CostOfGoodsSold'
		| 'OtherIncome'
		| 'OtherExpenses';
	/** Subtype is required and must be a valid subtype for the given Type. */
	subtype:
		| 'UnknownSubtype'
		| 'Payroll'
		| 'Pending'
		| 'AccountsReceivable'
		| 'AccruedRevenue'
		| 'AssetClearing'
		| 'BankAccounts'
		| 'FixedAssets'
		| 'Goodwill'
		| 'IntangibleAssets'
		| 'Inventory'
		| 'Investments'
		| 'OtherCurrentAssets'
		| 'OtherLongTermAssets'
		| 'PrepaidExpenses'
		| 'ShareholderLoans'
		| 'UncategorizedAssets'
		| 'AccountsPayable'
		| 'AccruedExpenses'
		| 'ConvertibleNotes'
		| 'CreditCards'
		| 'DeferredRevenue'
		| 'LiabilityClearing'
		| 'LongTermDebt'
		| 'OtherCurrentLiabilities'
		| 'OtherLongTermLiabilities'
		| 'ShortTermDebt'
		| 'AdditionalPaidInCapital'
		| 'CommonStock'
		| 'OtherComprehensiveIncome'
		| 'OwnersEquity'
		| 'PreferredStock'
		| 'RetainedEarnings'
		| 'Safes'
		| 'TreasuryStock'
		| 'UncategorizedEquity'
		| 'PartnerRevenue'
		| 'RefundsAndDiscounts'
		| 'SalesRevenue'
		| 'SubscriptionRevenue'
		| 'TransactionRevenue'
		| 'UncategorizedIncome'
		| 'BusinessApplicationsAndSoftware'
		| 'Facilities'
		| 'GeneralOperations'
		| 'PayrollExpenses'
		| 'ProfessionalFees'
		| 'SalesAndMarketing'
		| 'SuppliesAndMaterials'
		| 'TravelAndEntertainment'
		| 'UncategorizedExpense'
		| 'CostOfGoods'
		| 'CostOfLabor'
		| 'HostingFees'
		| 'OtherCostOfRevenue'
		| 'PaymentProcessingFees'
		| 'CreditCardRewards'
		| 'InterestAndDividends'
		| 'OtherMiscellaneousIncome'
		| 'BadDebtExpense'
		| 'DepreciationAndAmortization'
		| 'InterestExpense'
		| 'OtherMiscellaneousExpenses'
		| 'Taxes'
		| 'Other'
		| 'None';
};

/** PartyRef represents a reference to a party by its external identifier. */
export type DigitsPartyRefInput = {
	/** ExternalID references the original ID in the source system. */
	externalId?: DigitsIdentifierInput;
	/** Indicates the party to the entry is the same as the source of the transaction */
	isSource?: boolean;
};

/** PayWorkflowBill identifies one bill to pay and how it should be funded. */
export type DigitsPayWorkflowBillInput = {
	/** Bill's Digits-assigned identifier. */
	billId: string;
	/** Record a payment made outside of Digits. Provide exactly one of `digitsManaged` or `external`. */
	external?: DigitsExternalPaymentInput;
	/** Provider-specified payment instructions for Digits-managed payment rails. Provide exactly one of digitsManaged or external. */
	digitsManaged?: Record<string, DigitsJsonValue>;
};

/** ProductDetails describes the product and pricing represented by a transaction entry. */
export type DigitsProductDetailsInput = {
	/** The product associated with this entry. */
	product: DigitsProductRefInput;
	/** The number of product units represented by this entry, as a decimal string, for example "1.5". */
	quantity: string;
	/** The price of one product unit. */
	unitPrice: DigitsCurrencyInput;
};

/** ProductRef represents a reference to a product by its external identifier or Digits ID. */
export type DigitsProductRefInput = {
	/** ExternalID references the original ID in the source system. */
	externalId?: DigitsIdentifierInput;
	/** Digits ID */
	ledgerId?: DigitsIdentifierInput;
};

export type DigitsQuantityValueInput = {
	quantity?: number;
	quantityMultiplier?: number;
};

/** RejectWorkflowBill identifies one bill to reject. */
export type DigitsRejectWorkflowBillInput = {
	/** Bill's Digits-assigned identifier. */
	billId: string;
	/** Rejection comment to record on the bill. */
	comment: string;
};

/** Source represents a single source account for this Connection */
export type DigitsSourceInput = {
	/** ExternalID is the ID for this account in the source system. Required, must be unique per Connection. Referenced when writing Transactions. */
	externalId: DigitsIdentifierInput;
	/** Name is the name for this account in the source system */
	name: string;
	/** Type is the source-system account classification, such as "bank" or "credit_card". */
	type: string;
	/** Subtype is the source-system account subclassification, such as "checking" or "savings". */
	subtype?: string;
	/** Description is a free-form account description. Limited to 64 chars. */
	description?: string;
	/** Mask is a numerical account ID, typically the last 4 digits. Preferred over Description. */
	mask?: string;
	/** Labels are generic identifiers used to simplify the accounting entries in App code. When syncing, each label must specify exactly one of search or category_id. Label identifiers must be unique within this source. Omitting an existing label does not remove its mapping. Label mappings cannot be… */
	labels?: Array<DigitsLabelInput>;
};

/** SourceTransaction represents a transaction as provided by an external source system to be ingested into the digits ledger. The shape of this object is the "input" format for creating or updating transactions in the ledger. */
export type DigitsSourceTransactionInput = {
	/** Required. The transaction's ID in the source system; used for idempotence. */
	externalId: DigitsIdentifierInput;
	/** Required. The connection source that the transaction belongs to */
	sourceId: DigitsIdentifierInput;
	/** Optional display id for the transaction. */
	displayId?: DigitsIdentifierInput;
	/** Optional reference number for the transaction. */
	referenceNumber?: DigitsIdentifierInput;
	/** Date the transaction should be posted in the ledger */
	date: string;
	/** Optional date the transaction was created in the source system */
	created?: string;
	/** If the transaction is marked pending, all entries are considered pending. */
	pending?: boolean;
	/** The top level memo */
	memo?: string;
	/** Top level party. Applies to all entries. Entry-level parties take precedence. */
	counterparty?: DigitsPartyRefInput;
	/** Individual entries / lines that comprise the transaction. The sums of debits and credits must balance: SUM(debits) == SUM(credits). */
	entries: Array<DigitsSourceTransactionEntryInput>;
	/** Additional properties specific to a bill to be associated with this transaction (creates a new Bill object) */
	bill?: DigitsSourceTransactionBillInput;
	/** Associate an existing Bill with this transaction by the Bill's external_id. */
	billRef?: DigitsBillRefInput;
	/** Additional properties specific to an invoice to be associated with this transaction (creates a new Invoice object) */
	invoice?: DigitsSourceTransactionInvoiceInput;
	/** Associate an existing Invoice with this transaction by the Invoice's external_id. */
	invoiceRef?: DigitsInvoiceRefInput;
};

/** Bill represents inline information about a bill associated with this transaction. The external_id becomes the Bill's identifier; subsequent transactions should link to it using BillRef. */
export type DigitsSourceTransactionBillInput = {
	/** ExternalID references the bill's original ID in the source system. Use this ID for subsequent BillRefs to this Bill. */
	externalId: DigitsIdentifierInput;
	/** The invoice number associated with this bill */
	invoiceNumber?: string;
	/** The date the bill was issued */
	billDate: string;
	/** The due date for the bill */
	dueDate: string;
};

/** Entry is a single line for a SourceTransaction */
export type DigitsSourceTransactionEntryInput = {
	/** ExternalID references the entry's original ID in the source system. */
	externalId?: DigitsIdentifierInput;
	/** The amount of this entry. Always absolute value; use type to indicate credit/debit. */
	amount: DigitsCurrencyInput;
	/** The type of this entry (e.g. Credit or Debit) */
	type: 'Unknown' | 'Credit' | 'Debit';
	/** The description of this entry. Raw descriptions from the source system are preferred. */
	description?: string;
	/** The category for this entry */
	category: DigitsCategoryRefInput;
	/** The counterparty for this entry */
	counterparty?: DigitsPartyRefInput;
	/** Department for this entry */
	department?: DigitsDepartmentRefInput;
	/** Optional product and pricing details for this entry. */
	productDetails?: DigitsProductDetailsInput;
	/** Associate an existing Bill with this entry by the Bill's external_id. */
	billRef?: DigitsBillRefInput;
	/** Associate an existing Invoice with this entry by the Invoice's external_id. */
	invoiceRef?: DigitsInvoiceRefInput;
};

/** Invoice represents inline information about an invoice associated with this transaction. The external_id becomes the Invoice's identifier; subsequent transactions should link to it using InvoiceRef. */
export type DigitsSourceTransactionInvoiceInput = {
	/** ExternalID references the invoice's original ID in the source system. Use this ID for subsequent InvoiceRefs to this Invoice. */
	externalId: DigitsIdentifierInput;
	/** The invoice number associated with this invoice */
	invoiceNumber?: string;
	/** The date the invoice was issued */
	invoiceDate: string;
	/** The due date for the invoice */
	dueDate: string;
};

/** SubmitWorkflowBill identifies one bill to submit for approval. */
export type DigitsSubmitWorkflowBillInput = {
	/** Bill's Digits-assigned identifier. */
	billId: string;
};

export type DigitsSyncDepartmentInput = {
	externalId: string;
	/** The name of the department. Must be unique within the same level of the hierarchy. */
	name: string;
	/** The description of the department. */
	description?: string;
	/** Optional external ID of the parent department. The parent must be included in this request. */
	parentId?: string;
};

export type DigitsSyncLocationInput = {
	/** The external id of the location */
	externalId: string;
	/** The parent id of the parent of the location */
	parentId?: string;
	/** The name of the location */
	name: string;
};

/** Represents a party entity to be synchronized to Digits. */
export type DigitsSyncPartyInput = {
	/** The external identifier for the party from the external system. */
	externalId: string;
	/** The name of the party. */
	name: string;
	/** The email address associated with the party. */
	email?: string;
	/** A description providing additional details about the party. */
	description?: string;
	/** The kind or type of party (e.g., individual, organization). */
	kind?: 'UnknownKind' | 'Person' | 'Business';
};

/** SyncProduct represents a product to be synced from an external source. */
export type DigitsSyncProductInput = {
	/** The external identifier for the product. Used for idempotency and deduplication. */
	externalId: string;
	/** The name of the product. */
	name: string;
	/** The unit price of the product. */
	unitPrice?: DigitsCurrencyInput;
	/** A description of the product. */
	description?: string;
	/** Whether the product is taxable. */
	taxable?: boolean;
	/** The SKU for the product in the source system. */
	sku?: string;
	/** Whether the product is active in the source system. */
	active?: boolean;
	/** Variants are purchasable or sellable variations of the product, each carrying its own prices. This is always the full set of variants for the product: previously synced variants absent from the list are removed, so syncing a product without variants removes all of its previously synced variants.… */
	variants?: Array<DigitsSyncProductVariantInput>;
};

/** SyncProductVariant is a purchasable or sellable variation of a product, synced from an external source. */
export type DigitsSyncProductVariantInput = {
	/** The external identifier for the variant. Used for idempotency and deduplication within the product. */
	externalId: string;
	/** The name of the variant. */
	name?: string;
	/** The SKU for the variant in the source system. */
	sku?: string;
	/** A description of the variant. */
	description?: string;
	/** Prices for this variant. This is always the full set of prices for the variant: previously synced prices absent from the list are removed, so syncing a variant without prices removes all of its previously synced prices. Prices created in the Digits product UI are unaffected. A removed price that… */
	prices?: Array<DigitsSyncProductVariantPriceInput>;
};

/** SyncProductVariantPrice is one price for a product variant. */
export type DigitsSyncProductVariantPriceInput = {
	/** The external identifier for the price. Used for idempotency and deduplication within the variant. */
	externalId: string;
	/** Which side of a transaction the price applies to. Omit when the source does not distinguish buy and sell prices. */
	type?: 'UnknownType' | 'Buy' | 'Sell';
	/** The unit price. */
	unitPrice: DigitsCurrencyInput;
};

export type DigitsSyncProjectInput = {
	/** The external id of the project */
	externalId: string;
};

/** SyncWorkflowBill is one complete caller-authored bill snapshot. */
export type DigitsSyncWorkflowBillInput = {
	/** Caller-assigned bill ID. Replays and material updates retain the same Digits-assigned bill ID. */
	externalId: string;
	/** Existing vendor selector or vendor definition. An unseen external vendor ID creates the vendor. When the vendor already exists, stored name, email, phone, and address remain authoritative and only destinations reconcile. Digits-managed Payments accepts ACH and Check destinations; externally… */
	vendor: DigitsWorkflowBillIngestVendorInput;
	/** Invoice number on the complete bill snapshot. */
	invoiceNumber?: string;
	/** Bill issue date on the complete bill snapshot. */
	billDate?: string;
	/** Bill due date on the complete bill snapshot. */
	dueDate?: string;
	/** Free-form memo on the complete bill snapshot. */
	memo?: string;
	/** Digits-assigned approver user ID. The user must be a Connect-visible member of the selected entity. Omit to clear or leave the snapshot without an approver. */
	approverUserId?: string;
	/** Complete ordered line items. Omitting a prior line removes it from the material snapshot; duplicate external IDs are rejected. */
	lineItems: Array<DigitsSyncWorkflowBillLineItemInput>;
	/** Caller-assigned reference number. Omit to preserve the stored value, set a non-empty value to replace it, or set an empty value to clear it. */
	referenceNumber?: string;
};

/** SyncWorkflowBillLineItem is one complete ordered accounting line snapshot. */
export type DigitsSyncWorkflowBillLineItemInput = {
	/** Caller-assigned line ID. Non-empty values must be unique within the bill. */
	externalId?: string;
	name?: string;
	description?: string;
	/** Signed whole-cent USD line amount. */
	amount: DigitsCurrencyInput;
	/** Exact quantity representation. Omit quantity_value and unit_price together when the line has no quantity/price breakdown. */
	quantityValue?: DigitsQuantityValueInput;
	/** Signed USD unit price. When supplied with quantity_value, their product must equal amount. */
	unitPrice?: DigitsCurrencyInput;
	/** Digits-assigned or data-source-visible accounting references. */
	categoryId?: string;
	departmentId?: string;
	locationId?: string;
	productId?: string;
};

export type DigitsTransactionFieldSearchTermInput = {
	/** The field to search within */
	field?:
		| 'Unknown'
		| 'Name'
		| 'Description'
		| 'ProductName'
		| 'PartyName'
		| 'InstitutionName'
		| 'CategoryName'
		| 'AmountTerm';
	/** The search term to apply to the field */
	term?: string;
};

/** One transaction to void. It must link to a non-deleted bill or invoice. Digits books a reversing transaction with external ID <external_id>-void at void_date, linked to the original. Repeating the request returns the existing void and writes nothing. Other transactions linked to the same object… */
export type DigitsTransactionVoidInput = {
	/** External ID of the transaction representing the bill or invoice. */
	externalId: string;
	/** When the void takes effect, including time of day. */
	voidDate: string;
};

/** VoidWorkflowBill identifies one bill to void. */
export type DigitsVoidWorkflowBillInput = {
	/** Bill's Digits-assigned identifier. */
	billId: string;
	/** Optional reason to record for voiding the bill. */
	reason?: string;
};

export type DigitsWorkflowBillIngestACHDestinationInput = {
	accountNumber: string;
	routingNumber: string;
	/** Optional caller-provided name. Payments falls back to a best-effort Plaid lookup. */
	institutionName?: string;
};

export type DigitsWorkflowBillIngestCheckDestinationInput = {
	recipientName: string;
	address: DigitsAddressInput;
	deliverySpeed?:
		| 'DeliverySpeedUnspecified'
		| 'Regular'
		| 'Expedited'
		| 'Overnight';
};

/** WorkflowBillIngestDocument is the single document accepted by an ingest. */
export type DigitsWorkflowBillIngestDocumentInput = {
	/** Original file name. */
	fileName: string;
	/** MIME content type, for example application/pdf. */
	contentType: string;
	/** Raw document bytes. JSON clients encode this field as base64. */
	contents: string;
};

/** WorkflowBillIngestExternalVendor contains authoritative vendor details. */
export type DigitsWorkflowBillIngestExternalVendorInput = {
	externalId: string;
	name: string;
	email: string;
	destinations?: Array<DigitsWorkflowBillIngestVendorDestinationInput>;
	phoneNumber?: string;
	address?: DigitsAddressInput;
};

/** WorkflowBillIngestVendor selects an existing vendor by external ID or supplies the definition used to create a vendor with a new external ID. */
export type DigitsWorkflowBillIngestVendorInput = {
	/** Select an existing vendor by its caller-assigned ID. */
	externalId?: string;
	/** Create a vendor by external ID. If it already exists, name, email, phone number, and address are ignored while payment destinations may still be added. */
	externalVendor?: DigitsWorkflowBillIngestExternalVendorInput;
};

/** WorkflowBillIngestVendorDestination contains one vendor payment destination. */
export type DigitsWorkflowBillIngestVendorDestinationInput = {
	/** Exactly one supplied destination must be the default when destinations are present. */
	isDefault?: boolean;
	ach?: DigitsWorkflowBillIngestACHDestinationInput;
	wire?: DigitsWorkflowBillIngestWireDestinationInput;
	check?: DigitsWorkflowBillIngestCheckDestinationInput;
};

export type DigitsWorkflowBillIngestWireDestinationInput = {
	accountNumber: string;
	routingNumber: string;
	institutionName: string;
	beneficiaryName: string;
	beneficiaryAddress: DigitsAddressInput;
	accountType: 'Unknown' | 'Checking' | 'Savings';
};

/** WorkflowBillPaymentStatusUpdate reports one externally managed payment lifecycle update. */
export type DigitsWorkflowBillPaymentStatusUpdateInput = {
	/** Bill's Digits-assigned identifier. */
	billId: string;
	/** New workflow status for the bill after the externally managed payment update. */
	status:
		| 'Unknown'
		| 'Ingesting'
		| 'Draft'
		| 'AwaitingApproval'
		| 'Approved'
		| 'ProcessingPayment'
		| 'Paid'
		| 'Deleted'
		| 'Rejected'
		| 'Voided'
		| 'Failed'
		| 'Refunded'
		| 'MarkAsPaid'
		| 'ScheduledToBeSentForApproval'
		| 'IngestionFailed';
	/** Payment reference number for the external payment, when available. */
	referenceNumber?: string;
	/** Time the status change took effect. */
	effectiveAt?: string;
	/** Free-form note to record with the status change. */
	note?: string;
};

/** WorkflowEntitySelector identifies the client organization and entity a workflow bill request operates on, by Digits-assigned or caller-assigned ID. Required on all workflow bill requests so a single organization-level credential can address any entity it has access to. */
export type DigitsWorkflowEntitySelectorInput = {
	/** Client organization's caller-assigned ID. */
	clientOrganizationExternalId?: string;
	/** Client organization's Digits-assigned ID. */
	clientOrganizationId?: string;
	/** Client entity's caller-assigned ID. */
	clientEntityExternalId?: string;
	/** Client entity's Digits-assigned ID. */
	clientEntityId?: string;
};

export type DigitsAddress = {
	line1?: string | null;
	line2?: string | null;
	city?: string | null;
	state?: string | null;
	postalCode?: string | null;
	/** ISO 3166-1 alpha-2 country code. */
	country?: string | null;
};

export type DigitsAgingSummary = {
	current?: DigitsCurrency | null;
	oneToThirty?: DigitsCurrency | null;
	thirtyOneToSixty?: DigitsCurrency | null;
	sixtyOneToNinety?: DigitsCurrency | null;
	older?: DigitsCurrency | null;
};

/** ApproveWorkflowBillsResponse returns the approved bills and their updated workflow statuses. */
export type DigitsApproveWorkflowBillsResponse = {
	/** One result per requested bill, in the same order as the request. */
	results?: Array<DigitsBillWorkflowActionResult> | null;
};

export type DigitsAuditSSOUsersResponse = {
	users?: Array<DigitsSSOAuditUser> | null;
	next?: DigitsPage | null;
};

/** BankAccount describes masked bank account details for a payment instrument. */
export type DigitsBankAccount = {
	/** The type of bank account used by the payment instrument. */
	accountType?: string | null;
	/** The account holder name for the payment instrument. */
	accountHolderName?: string | null;
	/** The bank institution name, when known. */
	institutionName?: string | null;
	/** Wire transfer routing details for the bank account, when wire payments are supported. */
	wire?: DigitsBankAccountRouting | null;
	/** ACH routing details for the bank account, when ACH payments are supported. */
	ach?: DigitsBankAccountRouting | null;
};

/** BankAccountRoutingMask contains masked bank routing details for a payment rail. */
export type DigitsBankAccountRouting = {
	/** ABA routing mask for the bank account. */
	routingMask?: string | null;
	/** Bank account mask for the payment instrument. */
	accountMask?: string | null;
};

export type DigitsBill = {
	/** The ID of the bill */
	id?: string | null;
	/** The invoice number associated with this bill */
	invoiceNumber?: string | null;
	/** The date the bill was issued */
	billDate?: string | null;
	/** The due date for the bill */
	dueDate?: string | null;
};

/** BillApprover identifies the user assigned to approve a workflow bill. */
export type DigitsBillApprover = {
	/** Approver's Digits-assigned user ID. */
	userId?: string | null;
	/** Approver's display name. */
	name?: string | null;
	/** Approver's caller-assigned external ID, when the caller's organization has registered one for this user via user sync. */
	userExternalId?: string | null;
};

/** BillExternalPayment summarizes the external payment recorded against a workflow bill. A bill carrying an external payment presents its instrument details here instead of the read-time selected_*_payment_instrument preselections. */
export type DigitsBillExternalPayment = {
	/** Payment record's Digits-assigned ID. */
	id?: string | null;
	/** Amount recorded for the payment. */
	amount?: DigitsCurrency | null;
	/** Date the bill was paid. */
	paidAt?: string | null;
	/** Caller-supplied payment reference number, when set. */
	referenceNumber?: string | null;
	/** Vendor destination payment instrument that received the payment. */
	destinationPaymentInstrument?: DigitsDestinationPaymentInstrument | null;
	/** Externally managed source payment instrument the payment was funded from, when known. */
	sourcePaymentInstrument?: DigitsPaymentInstrument | null;
};

/** BillLineItem describes one accounting line item on a workflow bill. */
export type DigitsBillLineItem = {
	/** Line item's Digits-assigned ID. */
	id?: string | null;
	/** Line item's caller- or source-assigned ID, when the bill came from an external source. */
	externalId?: DigitsIdentifier | null;
	/** One-based display position for this line item within the bill. */
	position?: number | null;
	/** Short line item name. */
	name?: string | null;
	/** Longer line item description. */
	description?: string | null;
	/** Line item amount. */
	amount?: DigitsCurrency | null;
	/** Quantity for this line item. */
	quantity?: number | null;
	/** Unit price for this line item. */
	unitPrice?: DigitsCurrency | null;
	/** Ledger category ID applied to this line item. */
	categoryId?: string | null;
	/** Ledger department ID applied to this line item. */
	departmentId?: string | null;
	/** Ledger location ID applied to this line item. */
	locationId?: string | null;
	/** Product ID applied to this line item. */
	productId?: string | null;
	/** Ledger category display name, when available. */
	categoryName?: string | null;
};

/** Accounting summary of a bill from the published accounting view. Unposted drafts are excluded. */
export type DigitsBillSummary = {
	bill?: DigitsBill | null;
	externalId?: string | null;
	createdAt?: string | null;
	vendor?: DigitsParty | null;
	/** Original amount from originating ledger entries, excluding detected reversing entries. USD only. */
	originalAmount?: DigitsCurrency | null;
	/** Remaining balance: positive when outstanding, zero when cleared, negative for overpayment or credit. USD only. */
	amountDue?: DigitsCurrency | null;
	/** When the positive original obligation became fully covered (including overpayment), using ledger posting timestamps. Later excess payments do not change this date. If the balance reopens, this is the subsequent settlement date. For prepayments, this is when the covered obligation was posted.… */
	paidAt?: string | null;
	/** Latest known posting timestamp of a detected reversing entry, including a void or write-off. */
	reversedAt?: string | null;
};

/** BillVendor describes the vendor or payee for a workflow bill. */
export type DigitsBillVendor = {
	/** Vendor's Digits-assigned party ID, when matched to a ledger party. */
	partyId?: string | null;
	/** Vendor's caller- or source-assigned ID, when available. */
	externalId?: DigitsIdentifier | null;
	/** Vendor display name. */
	name?: string | null;
	/** Vendor email address used for bill payment workflows. */
	email?: string | null;
	/** Vendor mailing address, when known. */
	address?: DigitsAddress | null;
	/** Destination payment instruments available for sending payments to this vendor. */
	paymentInstruments?: Array<DigitsDestinationPaymentInstrument> | null;
};

/** BillWorkflowActionResult describes the post-action state of a bill. */
export type DigitsBillWorkflowActionResult = {
	/** Bill's Digits-assigned identifier. */
	billId?: string | null;
	/** Bill's public workflow status after the requested action completed. */
	status?: string | null;
};

export type DigitsBulkCreateClientEmployeesResponse = {
	employees?: Array<DigitsEmployee> | null;
};

export type DigitsBulkCreateClientsResponse = {
	clients?: Array<DigitsBusiness> | null;
};

export type DigitsBulkDeleteClientEmployeesResponse = {
	/** Number of unique client organization employee bindings deleted. */
	deletedCount?: number | null;
	/** Digits-assigned user IDs of the employees whose bindings were deleted. */
	ids?: Array<string> | null;
	/** The subset of the request's external_ids that resolved to a deleted employee. Employees targeted by Digits-assigned id are not represented here. */
	externalIds?: Array<string> | null;
};

export type DigitsBulkDeleteClientEntitiesResponse = {
	/** Number of entities removed. */
	deletedCount?: number | null;
	/** Digits-assigned IDs of the entities that were deleted. */
	ids?: Array<string> | null;
	/** Caller-assigned IDs of those deleted entities, where known. */
	externalIds?: Array<string> | null;
};

export type DigitsBulkDeleteClientsResponse = {
	/** Number of client organizations deleted. */
	deletedCount?: number | null;
	/** Digits-assigned IDs of the client organizations that were deleted. */
	ids?: Array<string> | null;
	/** Caller-assigned IDs of those deleted client organizations, where known. */
	externalIds?: Array<string> | null;
};

export type DigitsBulkDeleteEmployeesResponse = {
	/** Number of employee bindings deleted. */
	deletedCount?: number | null;
	/** Digits-assigned user IDs of the employees whose bindings were deleted. */
	ids?: Array<string> | null;
	/** The subset of the request's external_ids that resolved to a deleted employee. Employees targeted by Digits-assigned id are not represented here. */
	externalIds?: Array<string> | null;
};

export type DigitsBulkDeleteSSOUsersResponse = {
	/** Number of SSO users removed. */
	deletedCount?: number | null;
	/** Digits-assigned IDs of the SSO users that were deleted. */
	ids?: Array<string> | null;
	/** Caller-assigned IDs of the deleted SSO users, where known. */
	externalIds?: Array<string> | null;
};

/** A client organization and its entities. */
export type DigitsBusiness = {
	/** The client organization. */
	organization?: DigitsOrganization | null;
	/** Legal entities within the client. */
	entities?: Array<DigitsEntity> | null;
};

export type DigitsCategory = {
	id?: string | null;
	name?: string | null;
	parentId?: string | null;
	displayNumber?: string | null;
	active?: boolean | null;
	type?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** Fine-grained classification within the coarse type (e.g. BankAccounts, AccountsReceivable, CreditCards). Consumers that map to external chart-of-accounts taxonomies rely on this to distinguish account kinds that share a top-level type. */
	subtype?: string | null;
};

/** CategorySearch is a set of search criteria to allow Digits to automatically create mappings for this label. FallbackPolicy determines what happens when no existing category matches. */
export type DigitsCategorySearch = {
	/** Names is a priority-ordered list of Category names. CreateNew uses the first name when creating a missing category. */
	names?: Array<string> | null;
	/** Type limits matching categories. Must be one of the label's constraint types when that list is nonempty. */
	type?: string | null;
	/** Subtype is required whenever a category search is used (that is, when the label is mapped by search rather than by category_id). It must be a valid subtype for the given Type, and is used to locate a matching category or to create one. For example, Assets uses BankAccounts and Expenses uses… */
	subtype?: string | null;
	/** Selects an existing parent for a category created with CreateNew. If omitted or no parent matches, creation uses the root for the specified type. Does not restrict matching of existing categories or create a parent category. */
	parent?: DigitsParentCategorySearch | null;
	/** Determines what happens when no existing category matches. If omitted or FallbackPolicyUnspecified, defaults to CreateNew. Applies only to labels without an existing mapping; does not change or remove existing mappings. */
	fallbackPolicy?: string | null;
};

/** Category summary within a section (e.g., "Current Assets", "Long-term Liabilities") */
export type DigitsCategorySummary = {
	/** Unique identifier for the category */
	id?: string | null;
	/** Optional account number associated with the category */
	accountNumber?: string | null;
};

export type DigitsComment = {
	/** Comment's Digits-assigned ID. */
	id?: string | null;
	/** User ID of the comment's author. */
	authorId?: string | null;
	/** Comment text, formatted like a Slack message. Text is escaped with exactly three entities: `&amp;` for `&`, `&lt;` for `<` and `&gt;` for `>`; nothing else is escaped. Markdown is left as written, except that Ask Digits object links (`[label](digits-entity://…)`) are rewritten as references… */
	text?: string | null;
	createdAt?: string | null;
	/** When the comment was last edited. Unset if never edited. */
	editedAt?: string | null;
	/** IDs of documents attached to the comment. */
	attachmentDocumentIds?: Array<string> | null;
};

export type DigitsCompany = {
	/** The Digits identifier for the company. */
	id?: string | null;
	/** The name of the company. */
	name?: string | null;
	/** The month the company's fiscal year starts JAN-DEC. */
	fiscalYearStartMonth?: string | null;
	/** The date of the earliest transaction recorded for the company in their ledger. */
	earliestTransaction?: string | null;
	/** The currency code used by the company, in ISO 4217 format. */
	currency?: string | null;
	/** The legal entity's current URL slug, without the @ prefix (for example, acme in https://my.digits.com/@acme/home). Slugs can change; use id as the durable identifier. */
	slug?: string | null;
};

/** Currency is a minor-unit representation of an amount in the specified currency. */
export type DigitsCurrency = {
	/** Amount is expressed in minor units - $5.00 is 500¢. */
	amount?: number | null;
	/** Code is the ISO 4217 currency code, for example "USD", "EUR", "JPY" */
	code?: string | null;
};

export type DigitsDeleteClientEmployeeResponse = Record<
	string,
	DigitsJsonValue
>;

export type DigitsDeleteClientEntityResponse = Record<string, DigitsJsonValue>;

export type DigitsDeleteClientResponse = Record<string, DigitsJsonValue>;

export type DigitsDeleteEmployeeResponse = Record<string, DigitsJsonValue>;

export type DigitsDeleteEntityResponse = Record<string, DigitsJsonValue>;

/** DeletePaymentInstrumentsResponse returns the result of a payment instrument delete. */
export type DigitsDeletePaymentInstrumentsResponse = {
	/** Number of payment instruments removed. Unknown IDs are skipped. */
	deletedCount?: number | null;
};

export type DigitsDeleteSSOUserResponse = Record<string, DigitsJsonValue>;

/** DeleteWorkflowBillsResponse returns the deleted bills and their updated status. */
export type DigitsDeleteWorkflowBillsResponse = {
	results?: Array<DigitsBillWorkflowActionResult> | null;
};

export type DigitsDepartment = {
	/** The digits id of the department */
	id?: DigitsIdentifier | null;
	/** The digits id of the parent of the department */
	parentId?: string | null;
	/** The name of the department. Must be unique within the same level of the hierarchy. */
	name?: string | null;
	/** The description of the department */
	description?: string | null;
	/** Whether the department is active. */
	active?: boolean | null;
};

/** DestinationBankAccount describes bank account details for delivering a bill payment to a vendor. */
export type DigitsDestinationBankAccount = {
	/** The bank institution name, when known. */
	institutionName?: string | null;
	/** ACH routing details for the destination bank account, when ACH payments are supported. */
	ach?: DigitsDestinationBankAccountRouting | null;
	/** Wire transfer routing details for the destination bank account, when wire payments are supported. */
	wire?: DigitsDestinationBankAccountRouting | null;
	/** Beneficiary name for wire transfers, when wire payments are supported. */
	beneficiaryName?: string | null;
	/** Beneficiary address for wire transfers, when wire payments are supported. */
	beneficiaryAddress?: DigitsAddress | null;
	/** The type of bank account used by the destination bank account, when known. */
	accountType?: string | null;
};

/** Routing contains full bank routing details for a destination payment rail. */
export type DigitsDestinationBankAccountRouting = {
	/** ABA routing number for the destination bank account. */
	routingNumber?: string | null;
	/** Bank account number for the destination bank account. */
	accountNumber?: string | null;
};

/** DestinationCheck describes mailing details for delivering a bill payment to a vendor by check. */
export type DigitsDestinationCheck = {
	/** Mailing address for the check. */
	address?: DigitsAddress | null;
	/** Recipient name to print on the check. */
	recipientName?: string | null;
	/** Delivery speed for this destination, when set. */
	deliverySpeed?: string | null;
};

/** DestinationPaymentInstrument describes a vendor destination for bill payment workflows. */
export type DigitsDestinationPaymentInstrument = {
	/** The Digits-assigned identifier. */
	id?: string | null;
	/** The ISO 4217 currency code for the instrument. */
	currencyCode?: string | null;
	/** User-provided nickname for the instrument. */
	nickname?: string | null;
	/** Creation timestamp. */
	createdAt?: string | null;
	/** Whether this is the default destination for the vendor. */
	isDefault?: boolean | null;
	/** Bank account details for ACH payment delivery. */
	bankAccount?: DigitsDestinationBankAccount | null;
	/** Mailing details for check payment delivery. */
	check?: DigitsDestinationCheck | null;
};

export type DigitsDocument = {
	/** Document's Digits-assigned ID. */
	id?: string | null;
	/** Document's caller-assigned ID. */
	externalId?: string | null;
	fileName?: string | null;
	mimeType?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** The objects the document is attached to. */
	associations?: Array<DigitsDocumentAssociation> | null;
	/** Signed link to download the file. Populated on single-document reads only. */
	downloadUrl?: string | null;
};

export type DigitsDocumentAssociation = {
	object?: DigitsObjectReference | null;
};

/** An employee binding between a user and an organization. Every employee has an organization role, and may have entity roles on the organization's own entities, client roles on its clients' entities, or both. Deleting an employee removes these bindings but does not delete the underlying user. */
export type DigitsEmployee = {
	/** User's Digits-assigned ID. */
	userId?: string | null;
	/** User's caller-assigned ID. */
	userExternalId?: string | null;
	/** Parent organization's Digits-assigned ID. */
	organizationId?: string | null;
	/** Parent organization's caller-assigned ID. */
	organizationExternalId?: string | null;
	/** The employee's role within the organization. */
	organizationRole?: string | null;
	/** The user's per-entity roles on the organization's own entities. Populated only for organizations that directly own their entities. */
	entities?: Array<DigitsEmployeeEntityRole> | null;
	/** The user's per-client roles on client entities. Populated only for organizations that manage clients. */
	clients?: Array<DigitsEmployeeClientRole> | null;
	/** A single entity role applied across all of the organization's own entities. */
	entityRole?: string | null;
	/** A single client role applied across all client entities. */
	clientRole?: string | null;
	/** The user's full name. Organization employee list and get return it only for tokens with the `organization:sync` scope. */
	name?: string | null;
	/** The user's email address. Organization employee list and get return it only for tokens with the `organization:sync` scope. */
	email?: string | null;
};

/** A client role the user holds on a specific entity within a client organization. */
export type DigitsEmployeeClientEntityRole = {
	/** Entity's Digits-assigned ID. */
	clientEntityId?: string | null;
	/** Entity's caller-assigned ID. */
	clientEntityExternalId?: string | null;
	/** The user's client role on this entity. */
	clientRole?: string | null;
};

/** The user's client roles within one client organization. */
export type DigitsEmployeeClientRole = {
	/** Client organization's Digits-assigned ID. */
	clientOrganizationId?: string | null;
	/** Client organization's caller-assigned ID. */
	clientOrganizationExternalId?: string | null;
	/** The user's client roles on specific entities within this client organization. */
	entities?: Array<DigitsEmployeeClientEntityRole> | null;
};

/** A role the user holds on a specific entity the organization owns. */
export type DigitsEmployeeEntityRole = {
	/** Entity's Digits-assigned ID. */
	entityId?: string | null;
	/** Entity's caller-assigned ID. */
	entityExternalId?: string | null;
	/** The user's role on this entity. */
	entityRole?: string | null;
};

/** A legal entity within an organization. Entities represent individual businesses or accounting units that contain their own financial data. */
export type DigitsEntity = {
	/** Entity's Digits-assigned ID. */
	id?: string | null;
	/** Entity's caller-assigned ID. */
	externalId?: string | null;
	/** Entity name. */
	name?: string | null;
	/** Parent organization's Digits-assigned ID. */
	organizationId?: string | null;
	/** Parent organization's caller-assigned ID. */
	organizationExternalId?: string | null;
	/** Fiscal year start month (JAN-DEC). */
	fiscalYearStartMonth?: string | null;
	/** IANA timezone. */
	timezone?: string | null;
	/** Mailing address. */
	address?: DigitsAddress | null;
	/** Website URL. */
	websiteUrl?: string | null;
	/** Phone number. */
	phoneNumber?: string | null;
	/** Optional caller-assigned display ID (e.g., account number). */
	displayId?: string | null;
	/** Digits-generated address for forwarding vendor bills and invoices to this entity. Documents emailed here are ingested as bills. Read-only. */
	emailAddress?: string | null;
};

/** A single entry in a transaction */
export type DigitsEntry = {
	/** The digits transaction entry id */
	id?: string | null;
	/** The amount of this entry */
	amount?: DigitsCurrency | null;
	/** The type of this entry (e.g. Credit or Debit) */
	type?: string | null;
	/** The description of this entry */
	description?: string | null;
	/** The category for this entry */
	category?: DigitsCategory | null;
	/** The counterparty for this entry */
	counterparty?: DigitsParty | null;
	/** The department for this entry */
	department?: DigitsDepartment | null;
	/** The location for this entry */
	location?: DigitsLocation | null;
};

/** The details of a single entry from a transaction */
export type DigitsEntryDetail = {
	/** ledger transaction id */
	transactionId?: string | null;
	/** The overall transaction type */
	transactionType?: string | null;
	/** The date which the transaction occurred at */
	date?: string | null;
	/** The entry data for this transaction */
	entry?: DigitsEntry | null;
	/** When the transaction first appeared in Digits */
	createdAt?: string | null;
	/** The latest time any relevant data changed */
	updatedAt?: string | null;
	bill?: DigitsBill | null;
	invoice?: DigitsInvoice | null;
};

/** Response message for generating financial statements */
export type DigitsGenerateStatementResponse = {
	/** The rows that make up the statement */
	rows?: Array<DigitsStatementRow> | null;
};

export type DigitsGetLedgerDepartmentResponse = {
	department?: DigitsDepartment | null;
};

export type DigitsGetLedgerLocationResponse = {
	location?: DigitsLocation | null;
};

export type DigitsGetLedgerPartyResponse = {
	party?: DigitsParty | null;
};

export type DigitsGetLedgerProjectResponse = {
	project?: DigitsProject | null;
};

export type DigitsGetLedgerTransactionResponse = {
	/** The full transaction for this ID, with all lines */
	transaction?: DigitsTransaction | null;
};

/** Identifier represents an ID within the context of an issuer. */
export type DigitsIdentifier = {
	/** The issuer of this identifier, for example "digits.com", "plaid.com" */
	issuer?: string | null;
	/** The raw ID string from the issuer */
	id?: string | null;
};

/** IngestWorkflowBillResponse returns the durable identities reserved for the accepted ingest. Processing continues asynchronously. */
export type DigitsIngestWorkflowBillResponse = {
	/** Stable Digits-assigned bill ID, preserved across failed-attempt retries. */
	billId?: string | null;
	/** Ingestion attempt ID. This is also the durable acceptance-operation ID and changes only when retrying an attempt that reached IngestionFailed. */
	ingestionAttemptId?: string | null;
};

export type DigitsInstitution = {
	id?: string | null;
	name?: string | null;
};

export type DigitsInvoice = {
	/** The ID of the invoice */
	id?: string | null;
	/** The invoice number associated with this invoice */
	invoiceNumber?: string | null;
	/** The date the invoice was issued */
	invoiceDate?: string | null;
	/** The due date for the invoice */
	dueDate?: string | null;
};

export type DigitsInvoiceAgingSummary = {
	invoiceDate?: string | null;
	dueDate?: string | null;
	invoiceNumber?: string | null;
	summary?: DigitsAgingSummary | null;
};

/** Accounting summary of an invoice from the published accounting view. Unposted drafts are excluded. */
export type DigitsInvoiceSummary = {
	invoice?: DigitsInvoice | null;
	externalId?: string | null;
	createdAt?: string | null;
	customer?: DigitsParty | null;
	/** Original amount from originating ledger entries, excluding detected reversing entries. USD only. */
	originalAmount?: DigitsCurrency | null;
	/** Remaining balance: positive when outstanding, zero when cleared, negative for overpayment or credit. USD only. */
	amountDue?: DigitsCurrency | null;
	/** When the positive original obligation became fully covered (including overpayment), using ledger posting timestamps. Later excess payments do not change this date. If the balance reopens, this is the subsequent settlement date. For prepayments, this is when the covered obligation was posted.… */
	paidAt?: string | null;
	/** Latest known posting timestamp of a detected reversing entry, including a void or write-off. */
	reversedAt?: string | null;
};

/** Label is a generic identifier which maps to a single category in the Chart of Accounts */
export type DigitsLabel = {
	/** Label is the free-form identifier for use in App code. Limited to 32 chars. */
	label?: string | null;
	/** Name is the descriptive name for this label shown in the Digits UI. Limited to 64 chars. */
	name?: string | null;
	/** Constraint limits valid categories for this label by category type. This limit is applied to CategorySearch as well as in-product UI label mapping. Specified constraints should align with the intended use of the label within App code, ensuring transaction-level debits and credits are applied… */
	constraint?: Array<string> | null;
	/** PreferAI encourages AI transaction categorization over the label's category mapping. Best used with detailed transaction descriptions. The mapped category serves as a bookkeeping hint. Does not control category selection for the label itself. */
	preferAi?: boolean | null;
	/** Mapping allows for search-based category identification. */
	search?: DigitsCategorySearch | null;
	/** CategoryID allows this label to be mapped to a Digits Category ID directly. Once the label is mapped, future updates to this ID are ignored. */
	categoryId?: string | null;
};

export type DigitsLedgerEntriesResponse = {
	/** EntryDetails is a list of entries which match the request. An entry is a single line item within a transaction; EntryDetail wraps with transaction info. */
	entryDetails?: Array<DigitsEntryDetail> | null;
	next?: DigitsPage | null;
};

/** TODO */
export type DigitsLedgerSummaryResponse = {
	comingSoon?: string | null;
};

export type DigitsListCategoriesResponse = {
	categories?: Array<DigitsCategory> | null;
};

export type DigitsListClientsResponse = {
	clients?: Array<DigitsBusiness> | null;
	next?: DigitsPage | null;
};

export type DigitsListDocumentsResponse = {
	documents?: Array<DigitsDocument> | null;
	next?: DigitsPage | null;
};

export type DigitsListEmployeesResponse = {
	employees?: Array<DigitsEmployee> | null;
	next?: DigitsPage | null;
};

export type DigitsListEntitiesResponse = {
	entities?: Array<DigitsEntity> | null;
	next?: DigitsPage | null;
};

export type DigitsListLedgerDepartmentsResponse = {
	departments?: Array<DigitsDepartment> | null;
};

export type DigitsListLedgerLocationsResponse = {
	locations?: Array<DigitsLocation> | null;
};

export type DigitsListLedgerPartiesResponse = {
	parties?: Array<DigitsParty> | null;
	next?: DigitsPage | null;
};

export type DigitsListLedgerProjectsResponse = {
	projects?: Array<DigitsProject> | null;
};

export type DigitsListReportsResponse = {
	reports?: Array<DigitsReport> | null;
	next?: DigitsPage | null;
};

export type DigitsListSSOUsersResponse = {
	users?: Array<DigitsSSOUser> | null;
	next?: DigitsPage | null;
};

export type DigitsListSourceDepartmentsResponse = {
	/** Active departments saved for this source, including updates that may not yet appear in the ledger. */
	departments?: Array<DigitsSourceDepartment> | null;
};

export type DigitsListSourceLocationsResponse = {
	locations?: Array<DigitsSourceLocation> | null;
};

export type DigitsListSourcePartiesResponse = {
	parties?: Array<DigitsSourceParty> | null;
	next?: DigitsPage | null;
};

export type DigitsListSourceProductsResponse = {
	products?: Array<DigitsSourceProduct> | null;
	next?: DigitsPage | null;
};

export type DigitsListSourceProjectsResponse = {
	projects?: Array<DigitsSourceProject> | null;
};

export type DigitsListSourcesResponse = {
	/** List of sources for this connection */
	sources?: Array<DigitsSource> | null;
};

export type DigitsListThreadsResponse = {
	threads?: Array<DigitsThread> | null;
	next?: DigitsPage | null;
};

/** ListWorkflowBillsResponse returns workflow bills visible to the caller. */
export type DigitsListWorkflowBillsResponse = {
	/** Workflow bills visible to the caller. */
	bills?: Array<DigitsWorkflowBill> | null;
	/** Pagination information for the next page of results. */
	next?: DigitsPage | null;
};

export type DigitsLocation = {
	/** The ledger id of the location */
	id?: DigitsIdentifier | null;
	/** The parent id of the parent of the location */
	parentId?: string | null;
	/** The name of the location */
	name?: string | null;
};

export type DigitsMetricsBatchResponse = {
	success?: boolean | null;
};

/** Identifies the Digits object a thread or document is attached to. */
export type DigitsObjectReference = {
	/** The kind of object. */
	kind?: string | null;
	/** Object's Digits-assigned ID. */
	id?: string | null;
};

/** An organization in Digits. Organizations manage their own entities or manage client entities. Users are employed by an organization and can be granted access to organization-owned entities or client entities. */
export type DigitsOrganization = {
	/** Organization's Digits-assigned ID. */
	id?: string | null;
	/** Organization's caller-assigned ID. */
	externalId?: string | null;
	/** Display name. */
	name?: string | null;
	/** Optional caller-assigned display ID (e.g., account number). */
	displayId?: string | null;
};

export type DigitsPage = {
	/** A marker to track pagination progress */
	cursor?: string | null;
	/** True if there is more data to fetch */
	more?: boolean | null;
};

export type DigitsParentCategorySearch = {
	/** Category names to try in priority order when selecting an existing parent. If none matches, the new category is created under the root for the specified type. This search does not create a parent category. */
	names?: Array<string> | null;
	/** Type is a search constraint to limit matching categories. */
	type?: string | null;
	/** Subtype is required and must be a valid subtype for the given Type. */
	subtype?: string | null;
};

export type DigitsParty = {
	id?: DigitsIdentifier | null;
	name?: string | null;
	email?: string | null;
	kind?: string | null;
	description?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** Accounting roles derived from the party's ledger activity, sorted by numeric enum value. Includes all roles regardless of the requested filter, with duplicates and UnknownRole excluded. Empty when no roles can be determined from ledger activity. Changes to roles may take time to appear and do… */
	roles?: Array<string> | null;
};

export type DigitsPartyAgingSummary = {
	partyId?: string | null;
	partyName?: string | null;
	summary?: DigitsAgingSummary | null;
};

/** PayWorkflowBillsResponse returns the paid or scheduled bills. */
export type DigitsPayWorkflowBillsResponse = {
	/** The full workflow bill for each paid or scheduled bill, in the same order as the request. Includes server-selected details such as the payment record, scheduled payment date, and destination instrument. */
	bills?: Array<DigitsWorkflowBill> | null;
};

/** PaymentInstrument describes a payment instrument returned by Digits. */
export type DigitsPaymentInstrument = {
	/** The Digits-assigned identifier. */
	id?: string | null;
	/** The caller-assigned identifier. */
	externalId?: DigitsIdentifier | null;
	/** The ISO 4217 currency code for the instrument. */
	currencyCode?: string | null;
	/** User-provided nickname for the instrument. */
	nickname?: string | null;
	/** Creation timestamp. */
	createdAt?: string | null;
	/** Whether payments using this instrument are Digits-managed or managed externally by the source. */
	fundsFlow?: string | null;
	/** Bank account details for a funding instrument. */
	bankAccount?: DigitsBankAccount | null;
};

export type DigitsProject = {
	/** The ledger id of the project */
	id?: DigitsIdentifier | null;
};

export type DigitsQueryLedgerBillsResponse = {
	summaries?: Array<DigitsBillSummary> | null;
	next?: DigitsPage | null;
};

export type DigitsQueryLedgerInvoicesResponse = {
	summaries?: Array<DigitsInvoiceSummary> | null;
	next?: DigitsPage | null;
};

/** QueryPaymentInstrumentsResponse returns payment instruments matching a query. */
export type DigitsQueryPaymentInstrumentsResponse = {
	/** Payment instruments matching the query. */
	paymentInstruments?: Array<DigitsPaymentInstrument> | null;
	/** Pagination information for the next page of results. */
	next?: DigitsPage | null;
};

/** RejectWorkflowBillsResponse returns the rejected bills and their updated workflow statuses. */
export type DigitsRejectWorkflowBillsResponse = {
	/** One result per requested bill, in the same order as the request. */
	results?: Array<DigitsBillWorkflowActionResult> | null;
};

export type DigitsReport = {
	/** Report's Digits-assigned ID. */
	id?: string | null;
	title?: string | null;
	/** The first day of the report's period (inclusive) */
	periodStart?: string | null;
	/** The last day of the report's period (inclusive) */
	periodEnd?: string | null;
	status?: string | null;
	/** User ID of the report's author. */
	authorId?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** A client organization and the user's access within it. */
export type DigitsSSOAuditClientOrganization = {
	/** Client organization's Digits-assigned ID. */
	organizationId?: string | null;
	/** Client organization's caller-assigned ID. */
	organizationExternalId?: string | null;
	/** The user's role in this client organization, when the user is an employee of the client organization. */
	organizationRole?: string | null;
	/** A single entity role applied across all entities in this client organization, when the user is an employee of the client organization. */
	entityRole?: string | null;
	/** Per-entity role bindings within this client organization, when the user is an employee of the client organization. */
	entities?: Array<DigitsEmployeeEntityRole> | null;
	/** A single client role applied across all entities in this client organization, when the user is an employee of the caller organization. */
	clientRole?: string | null;
	/** Per-entity client role bindings within this client organization, when the user is an employee of the caller organization. */
	clientEntities?: Array<DigitsEmployeeClientEntityRole> | null;
};

/** An SSO-provisioned user with access grouped by client organization. */
export type DigitsSSOAuditUser = {
	/** User's Digits-assigned ID. */
	id?: string | null;
	/** Given name. */
	givenName?: string | null;
	/** Family name. */
	familyName?: string | null;
	/** Email address. */
	emailAddress?: string | null;
	/** User's caller-assigned ID — their SSO identity provider ID. */
	externalId?: string | null;
	/** Client organizations where this user has access. */
	clientOrganizations?: Array<DigitsSSOAuditClientOrganization> | null;
};

/** SSO configuration for the organization. The organization must have SSO configured before SSO user management endpoints can be used. */
export type DigitsSSOConfig = {
	/** OIDC issuer URL. */
	iss?: string | null;
	/** Whether SSO is mandatory. */
	requireSso?: boolean | null;
	/** Session lifetime in seconds (OpenID Connect convention). */
	loginLifetimeSeconds?: number | null;
};

/** An SSO-provisioned user. SSO users are managed externally through your identity provider and do not receive standard provisioning notifications. */
export type DigitsSSOUser = {
	/** User's Digits-assigned ID. */
	id?: string | null;
	/** Given name. */
	givenName?: string | null;
	/** Family name. */
	familyName?: string | null;
	/** Email address. */
	emailAddress?: string | null;
	/** User's caller-assigned ID — their SSO identity provider ID. */
	externalId?: string | null;
};

/** Mapping between a user's Digits-assigned ID and that same user's ID in the caller's SSO identity provider. Returned after SSO user creation. */
export type DigitsSSOUserMapping = {
	/** User's Digits-assigned ID. */
	digitsId?: string | null;
	/** User's caller-assigned ID — their SSO identity provider ID. */
	externalId?: string | null;
};

/** Section summary (e.g., "Assets", "Liabilities and Equity") */
export type DigitsSectionSummary = {
	/** Unique identifier for the section */
	kind?: string | null;
};

/** Source represents a single source account for this Connection */
export type DigitsSource = {
	/** ExternalID is the ID for this account in the source system. Required, must be unique per Connection. Referenced when writing Transactions. */
	externalId?: DigitsIdentifier | null;
	/** Name is the name for this account in the source system */
	name?: string | null;
	/** Type is the source-system account classification, such as "bank" or "credit_card". */
	type?: string | null;
	/** Subtype is the source-system account subclassification, such as "checking" or "savings". */
	subtype?: string | null;
	/** Description is a free-form account description. Limited to 64 chars. */
	description?: string | null;
	/** Mask is a numerical account ID, typically the last 4 digits. Preferred over Description. */
	mask?: string | null;
	/** Labels are generic identifiers used to simplify the accounting entries in App code. When syncing, each label must specify exactly one of search or category_id. Label identifiers must be unique within this source. Omitting an existing label does not remove its mapping. Label mappings cannot be… */
	labels?: Array<DigitsLabel> | null;
};

export type DigitsSourceDepartment = {
	/** The external identifier for the department */
	externalId?: string | null;
	/** The digits identifier for the department */
	digitsId?: string | null;
	/** The name of the department */
	name?: string | null;
	/** The description of the department */
	description?: string | null;
	/** Optional, the parent department's external id to represent the hierarchy of departments. */
	parentId?: string | null;
};

export type DigitsSourceLocation = {
	/** The external identifier for the location */
	externalId?: string | null;
	/** The digits identifier for the location */
	digitsId?: string | null;
	/** The parent id of the parent of the location */
	parentId?: string | null;
	/** The name of the location */
	name?: string | null;
};

export type DigitsSourceParty = {
	/** The external identifier for the party */
	externalId?: string | null;
	/** The digits identifier for the party */
	digitsId?: string | null;
	/** The name of the party */
	name?: string | null;
	/** The email address associated with the party */
	email?: string | null;
	/** A description providing additional details about the party */
	description?: string | null;
	/** The kind or type of party (e.g., individual, organization) */
	kind?: string | null;
};

/** SourceProduct is the representation of a product as stored by Digits. */
export type DigitsSourceProduct = {
	/** The external identifier for the product. */
	externalId?: string | null;
	/** The Digits identifier for the product. */
	digitsId?: string | null;
	/** The name of the product. */
	name?: string | null;
	/** The unit price of the product. */
	unitPrice?: DigitsCurrency | null;
	/** A description of the product. */
	description?: string | null;
	/** Whether the product is taxable. */
	taxable?: boolean | null;
	/** The SKU for the product. */
	sku?: string | null;
	/** Whether the product is active. */
	active?: boolean | null;
	/** Variants of this product. */
	variants?: Array<DigitsSourceProductVariant> | null;
};

/** SourceProductVariant is the representation of a product variant as stored by Digits. */
export type DigitsSourceProductVariant = {
	/** The external identifier for the variant. */
	externalId?: string | null;
	/** The Digits identifier for the variant. */
	digitsId?: string | null;
	/** The name of the variant. */
	name?: string | null;
	/** The SKU for the variant. */
	sku?: string | null;
	/** A description of the variant. */
	description?: string | null;
	/** Prices for this variant. */
	prices?: Array<DigitsSourceProductVariantPrice> | null;
};

/** SourceProductVariantPrice is the representation of one product variant price as stored by Digits. */
export type DigitsSourceProductVariantPrice = {
	/** The external identifier for the price. */
	externalId?: string | null;
	/** The Digits identifier for the price. */
	digitsId?: string | null;
	/** Which side of a transaction the price applies to. Omitted when the price applies to both sides or the side is unknown. */
	type?: string | null;
	/** The unit price. */
	unitPrice?: DigitsCurrency | null;
};

export type DigitsSourceProject = {
	/** The external identifier for the project */
	externalId?: string | null;
	/** The digits identifier for the project */
	digitsId?: string | null;
};

export type DigitsSourcesSyncResponse = {
	success?: boolean | null;
};

/** Represents a single row in a financial statement */
export type DigitsStatementRow = {
	label?: string | null;
	total?: DigitsCurrency | null;
	summary?: DigitsSectionSummary | null;
	category?: DigitsCategorySummary | null;
	agingSummary?: DigitsAgingSummary | null;
	partyAgingSummary?: DigitsPartyAgingSummary | null;
	invoiceAgingSummary?: DigitsInvoiceAgingSummary | null;
	trialBalanceSummary?: DigitsTrialBalanceSummary | null;
	/** Statements are hierarchical */
	children?: Array<DigitsStatementRowRef> | null;
};

export type DigitsStatementRowRef = {
	label?: string | null;
	total?: DigitsCurrency | null;
	summary?: DigitsSectionSummary | null;
	category?: DigitsCategorySummary | null;
	agingSummary?: DigitsAgingSummary | null;
	partyAgingSummary?: DigitsPartyAgingSummary | null;
	invoiceAgingSummary?: DigitsInvoiceAgingSummary | null;
	trialBalanceSummary?: DigitsTrialBalanceSummary | null;
	/** Statements are hierarchical */
	children?: Array<Record<string, DigitsJsonValue>> | null;
};

/** SubmitWorkflowBillsResponse returns the submitted bills and their updated workflow statuses. */
export type DigitsSubmitWorkflowBillsResponse = {
	/** One result per requested bill, in the same order as the request. */
	results?: Array<DigitsBillWorkflowActionResult> | null;
};

export type DigitsSyncDepartmentsResponse = {
	/** Whether the departments were successfully saved for this source. Changes may take time to appear in the ledger. */
	success?: boolean | null;
};

export type DigitsSyncLocationsResponse = {
	success?: boolean | null;
};

export type DigitsSyncPartiesResponse = {
	parties?: Array<DigitsSourceParty> | null;
};

export type DigitsSyncProductsResponse = {
	products?: Array<DigitsSourceProduct> | null;
};

export type DigitsSyncProjectsResponse = {
	success?: boolean | null;
};

/** SyncWorkflowBillResult reports the stable identity and mutation outcome for one input bill. */
export type DigitsSyncWorkflowBillResult = {
	/** Stable Digits-assigned bill ID. */
	billId?: string | null;
	/** Caller-assigned bill ID from the corresponding input. */
	externalId?: string | null;
	/** True only when this request created the bill. */
	created?: boolean | null;
	/** Persisted mutation time for a create or material update. Exact no-op replays omit this field. */
	mutatedAt?: string | null;
};

/** SyncWorkflowBillsResponse returns exactly one result per input bill in the same order as the request. */
export type DigitsSyncWorkflowBillsResponse = {
	results?: Array<DigitsSyncWorkflowBillResult> | null;
};

/** A comment thread attached to a Digits object. */
export type DigitsThread = {
	/** Thread's Digits-assigned ID. */
	id?: string | null;
	/** The object the thread is attached to. */
	object?: DigitsObjectReference | null;
	/** User ID of the thread's author. */
	authorId?: string | null;
	/** When the thread was resolved. Unset while the thread is open. */
	resolvedAt?: string | null;
	/** When the thread's first comment was created. */
	createdAt?: string | null;
	/** When the thread's latest comment was created. */
	lastCommentAt?: string | null;
	/** The thread's comments. Populated on single-thread reads only. */
	comments?: Array<DigitsComment> | null;
};

/** The details of a transaction along with the entries that comprise it */
export type DigitsTransaction = {
	/** The digits ledger transaction id */
	transactionId?: string | null;
	/** The transaction classification, including Unknown when unclassified. */
	transactionType?: string | null;
	/** The memo for the transaction */
	memo?: string | null;
	/** The reference number associated with the transaction */
	referenceNumber?: string | null;
	/** The amount of the transaction */
	amount?: DigitsCurrency | null;
	/** The date the transaction was occurred at */
	date?: string | null;
	/** The sources that this transaction was created from */
	sources?: Array<DigitsTransactionSource> | null;
	/** Individual entries / lines that comprise the transaction. */
	entries?: Array<DigitsEntry> | null;
	/** Additional properties specific to a bill associated with this transaction */
	bill?: DigitsBill | null;
	/** Additional properties specific to an invoice associated with this transaction */
	invoice?: DigitsInvoice | null;
};

export type DigitsTransactionDeleteResponse = Record<string, DigitsJsonValue>;

export type DigitsTransactionSource = {
	institution?: DigitsInstitution | null;
	user?: DigitsUser | null;
};

export type DigitsTransactionSyncResponse = {
	/** A message indicating the result of the sync operation */
	message?: string | null;
	/** One result per distinct external ID that was upserted, in no guaranteed order */
	upserted?: Array<DigitsTransactionSyncResponseTransactionIdentifier> | null;
};

export type DigitsTransactionSyncResponseTransactionIdentifier = {
	/** The unique ID assigned by Digits to this transaction. This ID remains the same when you sync the transaction again using the same external ID and source. */
	digitsId?: string | null;
	/** The caller-provided transaction external ID. */
	externalId?: string | null;
};

/** External IDs of the original transactions now voided, in request order. */
export type DigitsTransactionVoidResponse = {
	externalIds?: Array<string> | null;
};

/** Represents the closing balance of an account as of the statement end date. The balance is placed entirely on the account's debit or credit side, so only one of debits or credits will be non-zero. */
export type DigitsTrialBalanceSummary = {
	/** The account's closing balance if the account holds a debit balance; zero otherwise. */
	debits?: DigitsCurrency | null;
	/** The account's closing balance if the account holds a credit balance; zero otherwise. */
	credits?: DigitsCurrency | null;
	/** Optional account number */
	accountNumber?: string | null;
	/** Unique identifier for this category in the ledger */
	categoryId?: string | null;
};

/** UpdateWorkflowBillPaymentStatusResponse returns bills after externally managed payment status updates. */
export type DigitsUpdateWorkflowBillPaymentStatusResponse = {
	/** One result per requested update, in the same order as the request. */
	results?: Array<DigitsBillWorkflowActionResult> | null;
};

export type DigitsUser = {
	id?: string | null;
};

/** VoidWorkflowBillsResponse returns the voided bills and their updated workflow statuses. */
export type DigitsVoidWorkflowBillsResponse = {
	/** One result per requested bill, in the same order as the request. */
	results?: Array<DigitsBillWorkflowActionResult> | null;
};

/** WorkflowBill is the public workflow view of a payable bill. */
export type DigitsWorkflowBill = {
	/** Bill's Digits-assigned ID. */
	id?: string | null;
	/** Bill's caller- or source-assigned ID, when the bill came from an external source. */
	externalId?: DigitsIdentifier | null;
	/** Digits-assigned ID of the legal entity that owns this bill. */
	entityId?: string | null;
	/** Caller-assigned ID of the legal entity that owns this bill, when set. */
	entityExternalId?: string | null;
	/** Public workflow status for this bill. */
	status?: string | null;
	/** Public source label for where this bill originated, for example API, UI, or EMAIL. */
	source?: string | null;
	/** Computed content hash of the bill document, when available. */
	documentHash?: string | null;
	/** URL for accessing the bill document, when available. */
	documentUrl?: string | null;
	/** URL for accessing a thumbnail image of the bill document, when available. */
	thumbnailUrl?: string | null;
	/** Invoice number shown on the vendor bill. */
	invoiceNumber?: string | null;
	/** Date the vendor bill was issued. */
	billDate?: string | null;
	/** Date the vendor bill is due. */
	dueDate?: string | null;
	/** Date this bill is scheduled for payment. */
	scheduledPaymentDate?: string | null;
	/** Date this bill is scheduled to be sent for approval. Present only when status is ScheduledToBeSentForApproval. */
	scheduledSendForApprovalDate?: string | null;
	/** Current total amount due on the bill, before Digits payment fees. */
	amount?: DigitsCurrency | null;
	/** Vendor or payee associated with the bill. */
	vendor?: DigitsBillVendor | null;
	/** Accounting line items for the bill. */
	lineItems?: Array<DigitsBillLineItem> | null;
	/** Free-form memo associated with the bill. */
	memo?: string | null;
	/** Payment reference number for externally managed or manually recorded payments. */
	referenceNumber?: string | null;
	/** Current payment record for this bill, when one has been created. */
	billPaymentId?: string | null;
	/** Time this bill entered its current status. */
	statusAt?: string | null;
	/** Time this bill was created in Digits. */
	createdAt?: string | null;
	/** Time this bill was last updated in Digits. */
	updatedAt?: string | null;
	/** Selected vendor destination payment instrument for this bill, when one has been selected. */
	selectedDestinationPaymentInstrument?: DigitsDestinationPaymentInstrument | null;
	/** Selected source payment instrument used to fund this bill payment, when one has been selected. */
	selectedSourcePaymentInstrument?: DigitsPaymentInstrument | null;
	/** External payment recorded against this bill, when an externally managed payment has been recorded. */
	externalPayment?: DigitsBillExternalPayment | null;
	/** Users assigned to approve this bill. */
	approvers?: Array<DigitsBillApprover> | null;
};

export type DigitsOperationInputs = {
	'clientEmployees.create': {
		/** Client organization's Digits-assigned ID. */
		id: string;
		/** User's Digits-assigned ID (provide `userId` or `userExternalId`). */
		userId?: string;
		/** User's caller-assigned ID (provide `userId` or `userExternalId`). */
		userExternalId?: string;
		/** Role within the organization. */
		organizationRole: string;
		/** Explicit role assignments within this client's entities. When `entityRole` is set, these override that default for named entities. */
		entities?: Array<DigitsEmployeeEntityRoleInputInput>;
		/** Employee-level default role for this client's entities. Stored for future entities and applied to existing entities unless `entities` provides overrides. */
		entityRole?: string;
	};
	'clientEmployees.createMany': {
		/** Employee relationships to create or reactivate across clients. */
		employees: Array<DigitsClientEmployeeInputInput>;
	};
	'clientEmployees.delete': {
		/** Client organization's Digits-assigned ID. */
		id: string;
		/** User's Digits-assigned ID. */
		userId: string;
	};
	'clientEmployees.deleteMany': {
		/** Users' Digits-assigned IDs. */
		ids?: Array<string>;
		/** Users' caller-assigned IDs. */
		externalIds?: Array<string>;
	};
	'clientEmployees.get': {
		/** Client organization's Digits-assigned ID. */
		id: string;
		/** User's Digits-assigned ID. */
		userId: string;
	};
	'clientEmployees.list': {
		/** Client organization's Digits-assigned ID. */
		id: string;
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination. */
		cursor?: string;
	};
	'clientEmployees.update': {
		/** Target client organization's Digits-assigned ID (provide `clientOrganizationId` or `clientOrganizationExternalId`). */
		clientOrganizationId?: string;
		/** Target client organization's caller-assigned ID (provide `clientOrganizationId` or `clientOrganizationExternalId`). */
		clientOrganizationExternalId?: string;
		/** User's Digits-assigned ID (provide `userId` or `userExternalId`). */
		userId?: string;
		/** User's caller-assigned ID (provide `userId` or `userExternalId`). */
		userExternalId?: string;
		/** The user's role within the client organization. */
		organizationRole: string;
		/** Explicit role assignments within this client organization's entities. When `entityRole` is set, these override that default for named entities. */
		entities?: Array<DigitsEmployeeEntityRoleInputInput>;
		/** Employee-level default role for this client organization's entities. Stored for future entities and applied to existing entities unless `entities` provides overrides. */
		entityRole?: string;
	};
	'clientEntities.create': {
		/** Client organization's Digits-assigned ID. */
		id: string;
		/** Caller-assigned ID for idempotency. */
		externalId: string;
		/** Entity name. */
		name: string;
		/** Optional chart of accounts template ID owned by the caller's organization. When set, this template takes precedence. When omitted, the organization's sole active template is used; if it has zero or multiple active templates, the Digits canonical template is used. */
		coaTemplateId?: string;
		/** Fiscal year start month (JAN-DEC). */
		fiscalYearStartMonth?: string;
		/** IANA timezone. */
		timezone?: string;
		/** Mailing address. */
		address?: DigitsAddressInput;
		/** Website URL. */
		websiteUrl?: string;
		/** Phone number. */
		phoneNumber?: string;
		/** Optional caller-assigned display ID (e.g., account number). */
		displayId?: string;
	};
	'clientEntities.delete': {
		/** Client organization's Digits-assigned ID. */
		id: string;
		/** Entity's Digits-assigned ID. */
		entityId: string;
	};
	'clientEntities.deleteMany': {
		/** Client entities' Digits-assigned IDs. */
		ids?: Array<string>;
		/** Client entities' caller-assigned IDs. */
		externalIds?: Array<string>;
	};
	'clientEntities.get': {
		/** Client organization's Digits-assigned ID. */
		id: string;
		/** Entity's Digits-assigned ID. */
		entityId: string;
	};
	'clientEntities.list': {
		/** Client organization's Digits-assigned ID. */
		id: string;
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination. */
		cursor?: string;
	};
	'clientEntities.update': {
		/** Client organization's Digits-assigned ID. */
		id: string;
		/** Entity's Digits-assigned ID. */
		entityId: string;
		/** New display name. Omit to leave the name unchanged. Cannot be empty. Names longer than 70 characters are shortened. A name that violates the naming policy is rejected. */
		name?: string;
		/** New caller-assigned display ID (e.g., account number). Omit to leave it unchanged; send an empty string to clear it. */
		displayId?: string;
	};
	'clientPaymentInstruments.create': {
		/** Client organization's caller-assigned ID. */
		clientOrganizationExternalId?: string;
		/** Client organization's Digits-assigned ID. */
		clientOrganizationId?: string;
		/** Client entity's caller-assigned ID. */
		clientEntityExternalId?: string;
		/** Client entity's Digits-assigned ID. */
		clientEntityId?: string;
		/** Caller-assigned identifier for idempotent upsert of the payment instrument. */
		externalId: string;
		/** The ISO 4217 currency code for the instrument. */
		currencyCode?: string;
		/** User-provided nickname for the instrument. */
		nickname?: string;
		/** User's Digits-assigned ID. */
		userId?: string;
		/** User's caller-assigned ID, resolved on the backend. */
		userExternalId?: string;
		/** Whether payments using this instrument are Digits-managed or managed externally by the source. Only ExternallyManaged is currently supported. */
		fundsFlow: 'UnknownFundsFlow' | 'DigitsManaged' | 'ExternallyManaged';
		/** Bank account details for a funding instrument. */
		bankAccount?: DigitsBankAccountRequestInput;
	};
	'clientPaymentInstruments.delete': {
		/** Client organization's caller-assigned ID. */
		clientOrganizationExternalId?: string;
		/** Client organization's Digits-assigned ID. */
		clientOrganizationId?: string;
		/** Client entity's caller-assigned ID. */
		clientEntityExternalId?: string;
		/** Client entity's Digits-assigned ID. */
		clientEntityId?: string;
		/** Payment instruments' Digits-assigned IDs to delete. Provide EITHER ids or external_ids, not both. */
		ids?: Array<string>;
		/** Payment instruments' caller-assigned IDs to delete. Provide EITHER ids or external_ids, not both. */
		externalIds?: Array<string>;
	};
	'clientPaymentInstruments.query': {
		/** Client organization's caller-assigned ID. */
		clientOrganizationExternalId?: string;
		/** Client organization's Digits-assigned ID. */
		clientOrganizationId?: string;
		/** Client entity's caller-assigned ID. */
		clientEntityExternalId?: string;
		/** Client entity's Digits-assigned ID. */
		clientEntityId?: string;
		/** Payment instruments' Digits-assigned IDs to match. Provide EITHER ids or external_ids, not both. */
		ids?: Array<string>;
		/** Payment instruments' caller-assigned IDs to match. Provide EITHER ids or external_ids, not both. */
		externalIds?: Array<string>;
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination. */
		cursor?: string;
	};
	'clients.create': {
		/** Caller-assigned ID for idempotency. */
		externalId: string;
		/** Client organization name. */
		name: string;
		/** At least one entity is required. Maximum 100 entities per client. */
		entities: Array<DigitsCreateEntityRequestInput>;
		/** Optional caller-assigned display ID (e.g., account number). */
		displayId?: string;
	};
	'clients.createMany': {
		/** Batch of clients to create. */
		clients: Array<DigitsCreateClientRequestInput>;
	};
	'clients.delete': {
		/** Client organization's Digits-assigned ID. */
		id: string;
	};
	'clients.deleteMany': {
		/** Client organizations' Digits-assigned IDs. */
		ids?: Array<string>;
		/** Client organizations' caller-assigned IDs. */
		externalIds?: Array<string>;
	};
	'clients.get': {
		/** Client organization's Digits-assigned ID. */
		id: string;
	};
	'clients.list': {
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination. */
		cursor?: string;
	};
	'clients.update': {
		/** Client organization's Digits-assigned ID. */
		id: string;
		/** New display name. Omit to leave the name unchanged. Cannot be empty. Names longer than 70 characters are shortened. A name that violates the naming policy is rejected. */
		name?: string;
		/** New caller-assigned display ID (e.g., account number). Omit to leave it unchanged; send an empty string to clear it. */
		displayId?: string;
	};
	'commentThreads.get': {
		/** Thread's Digits-assigned ID. */
		id: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'commentThreads.list': {
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination. Page through one listing with the cursor, not by moving the time filters. */
		cursor?: string;
		/** The kind of object. */
		objectKind?:
			| 'UnknownKind'
			| 'Transaction'
			| 'Report'
			| 'Bill'
			| 'Invoice'
			| 'Party'
			| 'Category';
		/** Object's Digits-assigned ID. */
		objectId?: string;
		/** Filter to threads whose latest comment was created at or before this timestamp. The bound is inclusive. */
		lastCommentBefore?: string;
		/** Filter to threads whose latest comment was created at or after this timestamp. The bound is inclusive, so a caller that polls by passing the latest `last_comment_at` it has seen receives that thread again and should de-duplicate by thread ID. */
		lastCommentAfter?: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'company.get': {
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'connectionSources.list': {
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'connectionSources.sync': {
		/** The complete set of Sources for this connection. Connections which write data must have at least one source. When omitted from a subsequent sync, existing sources become archived and their data remains in the ledger. Archived sources are excluded from List Sources. Syncing the same external_id… */
		sources: Array<DigitsSourceInput>;
		/** Entity to scope the request to. Required for service-account and organization-app tokens. Sync sources for each entity before other source writes; each entity has its own connection. */
		entity?: DigitsEntitySelectorInput;
	};
	'documents.associate': {
		/** Document's Digits-assigned ID. */
		id: string;
		/** The object to attach the document to. */
		object: DigitsObjectReferenceInput;
		/** entity to scope the request to. Optional unless using an organization-level token. */
		entity?: DigitsEntitySelectorInput;
	};
	'documents.dissociate': {
		/** Document's Digits-assigned ID. */
		id: string;
		/** The kind of object. */
		objectKind?:
			| 'UnknownKind'
			| 'Transaction'
			| 'Report'
			| 'Bill'
			| 'Invoice'
			| 'Party'
			| 'Category';
		/** Object's Digits-assigned ID. */
		objectId?: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'documents.download': {
		/** Document's Digits-assigned ID. */
		id: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'documents.list': {
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination. */
		cursor?: string;
		/** Filter to documents with this caller-assigned ID. */
		externalId?: string;
		/** The kind of object. */
		objectKind?:
			| 'UnknownKind'
			| 'Transaction'
			| 'Report'
			| 'Bill'
			| 'Invoice'
			| 'Party'
			| 'Category';
		/** Object's Digits-assigned ID. */
		objectId?: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'documents.upload': {
		/** Your ID for the document, returned as `externalId`. */
		externalId?: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
		/** The file's hex SHA-256 hash, quoted or not. If the entity already has a document with this content, it is returned instead of uploading again. */
		ifNoneMatch?: string;
		/** The file, with a filename. At most 50 MiB. */
		file: FileInput;
	};
	'entityPaymentInstruments.create': {
		/** Legal entity's caller-assigned ID. */
		entityExternalId?: string;
		/** Legal entity's Digits-assigned ID. */
		entityId?: string;
		/** Caller-assigned identifier for idempotent upsert of the payment instrument. */
		externalId: string;
		/** The ISO 4217 currency code for the instrument. */
		currencyCode?: string;
		/** User-provided nickname for the instrument. */
		nickname?: string;
		/** User's Digits-assigned ID. */
		userId?: string;
		/** User's caller-assigned ID, resolved on the backend. */
		userExternalId?: string;
		/** Whether payments using this instrument are Digits-managed or managed externally by the source. Only ExternallyManaged is currently supported. */
		fundsFlow: 'UnknownFundsFlow' | 'DigitsManaged' | 'ExternallyManaged';
		/** Bank account details for a funding instrument. */
		bankAccount?: DigitsBankAccountRequestInput;
	};
	'entityPaymentInstruments.delete': {
		/** Legal entity's caller-assigned ID. */
		entityExternalId?: string;
		/** Legal entity's Digits-assigned ID. */
		entityId?: string;
		/** Payment instruments' Digits-assigned IDs to delete. Provide EITHER ids or external_ids, not both. */
		ids?: Array<string>;
		/** Payment instruments' caller-assigned IDs to delete. Provide EITHER ids or external_ids, not both. */
		externalIds?: Array<string>;
	};
	'entityPaymentInstruments.query': {
		/** Legal entity's caller-assigned ID. */
		entityExternalId?: string;
		/** Legal entity's Digits-assigned ID. */
		entityId?: string;
		/** Payment instruments' Digits-assigned IDs to match. Provide EITHER ids or external_ids, not both. */
		ids?: Array<string>;
		/** Payment instruments' caller-assigned IDs to match. Provide EITHER ids or external_ids, not both. */
		externalIds?: Array<string>;
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination. */
		cursor?: string;
	};
	'ledgerBills.query': {
		filters?: DigitsLedgerObjectFiltersInput;
		/** Default and maximum page size is 100. */
		limit?: number;
		/** Continuations retain the published view and require unchanged filters. */
		cursor?: string;
		entity?: DigitsEntitySelectorInput;
	};
	'ledgerCategories.get': {
		id: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'ledgerCategories.list': {
		/** Filter to categories created before this timestamp */
		createdBefore?: string;
		/** Filter to categories created after this timestamp */
		createdAfter?: string;
		/** Filter to categories updated before this timestamp */
		updatedBefore?: string;
		/** Filter to categories updated after this timestamp */
		updatedAfter?: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'ledgerDepartments.get': {
		id: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'ledgerDepartments.list': {
		/** Filter by activity. Omitted returns all departments. */
		active?: boolean;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'ledgerInvoices.query': {
		filters?: DigitsLedgerObjectFiltersInput;
		/** Default and maximum page size is 100. */
		limit?: number;
		/** Continuations retain the published view and require unchanged filters. */
		cursor?: string;
		entity?: DigitsEntitySelectorInput;
	};
	'ledgerLocations.get': {
		id: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'ledgerLocations.list': {
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'ledgerParties.get': {
		id: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'ledgerParties.list': {
		/** Optional, case-insensitive name filter */
		name?: string;
		/** Party kinds to include, empty returns all kinds */
		kinds?: Array<'UnknownKind' | 'Person' | 'Business'>;
		/** Filter by accounting role. Parties must match at least one requested role and all other supplied filters. Omit to include parties regardless of role. UnknownRole and unrecognized values are not accepted. Vendors span multiple accounting roles; include all vendor-related roles to retrieve the… */
		roles?: Array<
			| 'UnknownRole'
			| 'EntityVendorRole'
			| 'EntityCustomerRole'
			| 'EntitySupplierRole'
			| 'EntityUnspecifiedRole'
			| 'InstitutionDebitRole'
			| 'InstitutionCreditRole'
			| 'PaymentProcessorRole'
			| 'FacilitatorRole'
			| 'OwnerRole'
			| 'EntityShareholderRole'
			| 'EntityLiabilitiesRole'
			| 'EntityOwedVendorRole'
			| 'EntityLenderRole'
			| 'EntityAssetRole'
			| 'EntityPrepaidVendorRole'
			| 'EntityUnpaidCustomerRole'
			| 'EntityAssetVendorRole'
			| 'EntityOtherIncomeRole'
			| 'EntityOtherExpensesRole'
			| 'EntityAssetSupplierRole'
			| 'EntityProcessorRole'
			| 'EntityDebtorRole'
			| 'EntityInvesteeRole'
			| 'EntityBanksRole'
			| 'EntityOtherLiabilitiesRole'
			| 'EntityCreditCardsRole'
			| 'EntityRevenuePartnerRole'
		>;
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination */
		cursor?: string;
		/** Filter to parties created before this timestamp */
		createdBefore?: string;
		/** Filter to parties created after this timestamp */
		createdAfter?: string;
		/** Filter to parties updated before this timestamp */
		updatedBefore?: string;
		/** Filter to parties updated after this timestamp */
		updatedAfter?: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'ledgerProjects.get': {
		id: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'ledgerProjects.list': {
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'ledgerSummary.get': {
		comingSoon?: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'ledgerTransactions.get': {
		/** The digits ledger transaction id */
		id: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'ledgerTransactions.listEntries': {
		/** OccurredBefore filters entries to those that occurred before this timestamp */
		occurredBefore?: string;
		/** OccurredAfter filters entries to those that occurred after this timestamp */
		occurredAfter?: string;
		/** Filters entries to those that exceed the specified minimum amount Double formatted for compatibility, only the integer component is used. */
		minimumAmount?: number;
		/** Filters entries to those that are below the specified maximum amount Double formatted for compatibility, only the integer component is used. */
		maximumAmount?: number;
		/** Currency code. USD-only. */
		currencyCode?: string;
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination */
		cursor?: string;
		/** Filter to entries created before this timestamp */
		createdBefore?: string;
		/** Filter to entries created after this timestamp */
		createdAfter?: string;
		/** Filter to entries updated before this timestamp */
		updatedBefore?: string;
		/** Filter to entries updated after this timestamp */
		updatedAfter?: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'ledgerTransactions.queryEntries': {
		/** Filters to apply to the query. Each filter field is `AND` by default. */
		filters?: DigitsLedgerEntriesQueryRequestFiltersInput;
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination */
		cursor?: string;
		/** entity to scope the request to. Optional unless using an organization-level token. */
		entity?: DigitsEntitySelectorInput;
	};
	'organization.get': Record<string, never>;
	'organization.update': {
		/** New display name. Omit to leave the name unchanged. Cannot be empty. Names longer than 70 characters are shortened. A name that violates the naming policy is rejected. */
		name?: string;
		/** New caller-assigned display ID (e.g., account number). Omit to leave it unchanged; send an empty string to clear it. */
		displayId?: string;
	};
	'organizationEmployees.create': {
		/** User's Digits-assigned ID (provide `userId` or `userExternalId`). */
		userId?: string;
		/** User's caller-assigned ID (provide `userId` or `userExternalId`). */
		userExternalId?: string;
		/** The employee's role within the organization. */
		organizationRole: string;
		/** Explicit role assignments on the organization's own entities. When `entityRole` is set, these override that default for named entities. */
		entities?: Array<DigitsEmployeeEntityRoleInputInput>;
		/** Explicit role assignments on client entities. When `clientRole` is set, these override that default for named clients or entities. */
		clients?: Array<DigitsEmployeeClientRoleInputInput>;
		/** Employee-level default role for the organization's own entities. Stored for future entities and applied to existing entities unless `entities` provides overrides. */
		entityRole?: string;
		/** Employee-level default role for client entities. Stored for future client entities and applied to current client access unless `clients` provides overrides. */
		clientRole?: string;
	};
	'organizationEmployees.delete': {
		/** User's Digits-assigned ID. */
		id: string;
	};
	'organizationEmployees.deleteMany': {
		/** Users' Digits-assigned IDs. */
		ids?: Array<string>;
		/** Users' caller-assigned IDs. */
		externalIds?: Array<string>;
	};
	'organizationEmployees.get': {
		/** User's Digits-assigned ID. */
		id: string;
	};
	'organizationEmployees.list': {
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination. */
		cursor?: string;
	};
	'organizationEmployees.update': {
		/** User's Digits-assigned ID (provide `userId` or `userExternalId`). */
		userId?: string;
		/** User's caller-assigned ID (provide `userId` or `userExternalId`). */
		userExternalId?: string;
		/** The employee's role within the organization. */
		organizationRole: string;
		/** Explicit role assignments on the organization's own entities. When `entityRole` is set, these override that default for named entities. */
		entities?: Array<DigitsEmployeeEntityRoleInputInput>;
		/** Explicit role assignments on client entities. When `clientRole` is set, these override that default for named clients or entities. */
		clients?: Array<DigitsEmployeeClientRoleInputInput>;
		/** Employee-level default role for the organization's own entities. Stored for future entities and applied to existing entities unless `entities` provides overrides. */
		entityRole?: string;
		/** Employee-level default role for client entities. Stored for future client entities and applied to current client access unless `clients` provides overrides. */
		clientRole?: string;
	};
	'organizationEntities.create': {
		/** Caller-assigned ID for idempotency. */
		externalId: string;
		/** Entity name. */
		name: string;
		/** Optional chart of accounts template ID owned by the caller's organization. When set, this template takes precedence. When omitted, the organization's sole active template is used; if it has zero or multiple active templates, the Digits canonical template is used. */
		coaTemplateId?: string;
		/** Fiscal year start month (JAN-DEC). */
		fiscalYearStartMonth?: string;
		/** IANA timezone. */
		timezone?: string;
		/** Mailing address. */
		address?: DigitsAddressInput;
		/** Website URL. */
		websiteUrl?: string;
		/** Phone number. */
		phoneNumber?: string;
		/** Optional caller-assigned display ID (e.g., account number). */
		displayId?: string;
	};
	'organizationEntities.delete': {
		/** Entity's Digits-assigned ID. */
		id: string;
	};
	'organizationEntities.get': {
		/** Entity's Digits-assigned ID. */
		id: string;
	};
	'organizationEntities.list': {
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination. */
		cursor?: string;
	};
	'organizationEntities.update': {
		/** Entity's Digits-assigned ID. */
		id: string;
		/** New display name. Omit to leave the name unchanged. Cannot be empty. Names longer than 70 characters are shortened. A name that violates the naming policy is rejected. */
		name?: string;
		/** New caller-assigned display ID (e.g., account number). Omit to leave it unchanged; send an empty string to clear it. */
		displayId?: string;
	};
	'reports.get': {
		/** Report's Digits-assigned ID. */
		id: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'reports.list': {
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination. */
		cursor?: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'sourceDepartments.list': {
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'sourceDepartments.sync': {
		/** Complete list of departments for this source. Omitted departments become inactive; an empty list deactivates all departments for this source. Reference departments on transactions using their external IDs. */
		departments: Array<DigitsSyncDepartmentInput>;
		/** Entity whose connection scopes the request. Optional unless using an organization-level token. */
		entity?: DigitsEntitySelectorInput;
	};
	'sourceLocations.list': {
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'sourceLocations.sync': {
		locations: Array<DigitsSyncLocationInput>;
		/** Entity whose connection scopes the request. Optional unless using an organization-level token. */
		entity?: DigitsEntitySelectorInput;
	};
	'sourceMetrics.store': {
		/** Metrics is a batch of metric samples to record. Metric samples are point in time values for sampleable values, such as a bank account balance or headcount. */
		metrics: Array<DigitsMetricSampleInput>;
		/** Entity whose connection scopes the request. Optional unless using an organization-level token. */
		entity?: DigitsEntitySelectorInput;
	};
	'sourceParties.list': {
		/** Optional filter by external IDs */
		externalIds?: Array<string>;
		/** The number of items to return per request */
		limit?: number;
		/** Cursor for pagination */
		cursor?: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'sourceParties.sync': {
		/** Parties is a batch of parties to sync into the ledger. Parties are stored for this particular source and can be associated with Transactions via their external IDs using PartyRefs. Within the Ledger, parties may be merged across sources when Digits identifies that they match. */
		parties: Array<DigitsSyncPartyInput>;
		/** Entity whose connection scopes the request. Optional unless using an organization-level token. */
		entity?: DigitsEntitySelectorInput;
	};
	'sourceProducts.list': {
		/** Optional filter by external IDs. */
		externalIds?: Array<string>;
		/** The number of items to return per request. */
		limit?: number;
		/** Cursor for pagination. */
		cursor?: string;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'sourceProducts.sync': {
		/** Products is a batch of products to sync. Products are stored for this particular source and can be referenced by their external IDs. */
		products: Array<DigitsSyncProductInput>;
		/** Entity whose connection scopes the request. Optional unless using an organization-level token. */
		entity?: DigitsEntitySelectorInput;
	};
	'sourceProjects.list': {
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'sourceProjects.sync': {
		projects: Array<DigitsSyncProjectInput>;
		/** Entity whose connection scopes the request. Optional unless using an organization-level token. */
		entity?: DigitsEntitySelectorInput;
	};
	'sourceTransactions.delete': {
		/** The connection account that the transactions belong to */
		sourceId?: string;
		/** The transactions to be deleted by external ID */
		externalId?: Array<string>;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'sourceTransactions.sync': {
		/** Transactions allows a batch (limit 100) to be upserted for a source. Upserted transactions will create or update existing transactions based on the external_id. Transactions added to this source's data will be merged into the Ledger with other sources. */
		transactions: Array<DigitsSourceTransactionInput>;
		/** Entity whose connection scopes the request. Optional unless using an organization-level token. */
		entity?: DigitsEntitySelectorInput;
	};
	'sourceTransactions.void': {
		voids: Array<DigitsTransactionVoidInput>;
		/** Entity whose connection scopes the request. Optional unless using an organization-level token. */
		entity?: DigitsEntitySelectorInput;
	};
	'ssoAudit.list': {
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination. */
		cursor?: string;
	};
	'ssoConfig.get': Record<string, never>;
	'ssoUsers.create': {
		/** Given name. */
		givenName: string;
		/** Family name. */
		familyName: string;
		/** Email address. */
		emailAddress: string;
		/** User's caller-assigned ID — their SSO identity provider ID. */
		externalId: string;
	};
	'ssoUsers.delete': {
		/** User's Digits-assigned ID. */
		id: string;
	};
	'ssoUsers.deleteMany': {
		/** SSO users' Digits-assigned IDs. */
		ids?: Array<string>;
		/** SSO users' caller-assigned IDs — their SSO identity provider IDs. */
		externalIds?: Array<string>;
	};
	'ssoUsers.get': {
		/** User's Digits-assigned ID. */
		id: string;
	};
	'ssoUsers.list': {
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination. */
		cursor?: string;
	};
	'statements.getBalanceSheet': {
		/** The start date of the statement period (inclusive) */
		startDate?: string;
		/** The end date of the statement period (inclusive) */
		endDate?: string;
		/** The interval for the statement (e.g., Month, Quarter, Year) */
		interval?: 'Month' | 'Year' | 'Quarter';
		/** Optional the fiscal year start month (1 = January, 12 = December) defaults to January if not provided */
		fiscalYearStartMonth?: number;
		/** Optional department identifiers to filter statement totals. */
		departmentIds?: Array<string>;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'statements.getCashFlow': {
		/** The start date of the statement period (inclusive) */
		startDate?: string;
		/** The end date of the statement period (inclusive) */
		endDate?: string;
		/** The interval for the statement (e.g., Month, Quarter, Year) */
		interval?: 'Month' | 'Year' | 'Quarter';
		/** Optional the fiscal year start month (1 = January, 12 = December) defaults to January if not provided */
		fiscalYearStartMonth?: number;
		/** Optional department identifiers to filter statement totals. */
		departmentIds?: Array<string>;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'statements.getPayablesAging': {
		/** The start date of the statement period (inclusive) */
		startDate?: string;
		/** The end date of the statement period (inclusive) */
		endDate?: string;
		/** The interval for the statement (e.g., Month, Quarter, Year) */
		interval?: 'Month' | 'Year' | 'Quarter';
		/** Optional the fiscal year start month (1 = January, 12 = December) defaults to January if not provided */
		fiscalYearStartMonth?: number;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'statements.getProfitAndLoss': {
		/** The start date of the statement period (inclusive) */
		startDate?: string;
		/** The end date of the statement period (inclusive) */
		endDate?: string;
		/** The interval for the statement (e.g., Month, Quarter, Year) */
		interval?: 'Month' | 'Year' | 'Quarter';
		/** Optional the fiscal year start month (1 = January, 12 = December) defaults to January if not provided */
		fiscalYearStartMonth?: number;
		/** Optional department identifiers to filter statement totals. */
		departmentIds?: Array<string>;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'statements.getReceivablesAging': {
		/** The start date of the statement period (inclusive) */
		startDate?: string;
		/** The end date of the statement period (inclusive) */
		endDate?: string;
		/** The interval for the statement (e.g., Month, Quarter, Year) */
		interval?: 'Month' | 'Year' | 'Quarter';
		/** Optional the fiscal year start month (1 = January, 12 = December) defaults to January if not provided */
		fiscalYearStartMonth?: number;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'statements.getTrialBalance': {
		/** The start date of the statement period (inclusive) */
		startDate?: string;
		/** The end date of the statement period (inclusive) */
		endDate?: string;
		/** The interval for the statement (e.g., Month, Quarter, Year) */
		interval?: 'Month' | 'Year' | 'Quarter';
		/** Optional the fiscal year start month (1 = January, 12 = December) defaults to January if not provided */
		fiscalYearStartMonth?: number;
		/** Entity's Digits-assigned ID, obtained from entity discovery. Required unless external_id is supplied or the token already identifies the entity. */
		entityId?: string;
		/** Entity's caller-assigned ID in the authorizing organization's namespace. Alternative to id for organization-level tokens; not a source or transaction ID. */
		entityExternalId?: string;
	};
	'workflowBills.approve': {
		/** Client organization and entity that owns the bills. */
		entity: DigitsWorkflowEntitySelectorInput;
		/** Bills to approve. If any bill cannot be approved, the request fails and no bills are approved. */
		bills: Array<DigitsApproveWorkflowBillInput>;
	};
	'workflowBills.delete': {
		/** Client organization and entity that owns the bills. */
		entity: DigitsWorkflowEntitySelectorInput;
		/** Bills to delete. */
		bills: Array<DigitsDeleteWorkflowBillInput>;
		userId?: string;
		userExternalId?: string;
	};
	'workflowBills.get': {
		/** Client organization and entity that owns the bill. */
		entity: DigitsWorkflowEntitySelectorInput;
		/** Bill's Digits-assigned identifier. */
		id: string;
	};
	'workflowBills.ingest': {
		/** Client organization and entity that owns the bill. */
		entity: DigitsWorkflowEntitySelectorInput;
		/** User's Digits-assigned ID. */
		userId?: string;
		/** User's caller-assigned ID, resolved on the backend. */
		userExternalId?: string;
		/** Caller-assigned bill ID. Together with the resolved application data source, this is the stable replay and conflict boundary. */
		externalId: string;
		/** Existing vendor selector or vendor definition. A new external ID creates the vendor. For an existing external ID, stored profile fields remain authoritative while new payment destinations may still be added. Omit to use the vendor extracted from the document and best-effort data-source matching. */
		vendor?: DigitsWorkflowBillIngestVendorInput;
		/** The single document to ingest. */
		document: DigitsWorkflowBillIngestDocumentInput;
		/** Authoritative invoice number. Omit to use the extracted value. */
		invoiceNumber?: string;
		/** Authoritative reference number. Omit when the bill has no caller-assigned reference. */
		referenceNumber?: string;
		/** Authoritative bill date. Omit to use the extracted value. */
		billDate?: string;
		/** Authoritative due date. Omit to use the extracted value. */
		dueDate?: string;
		/** Authoritative memo. Omit to use the extracted value. */
		memo?: string;
		/** Authoritative Digits-assigned approver user ID. Omit to use workflow defaults. */
		approverUserId?: string;
	};
	'workflowBills.pay': {
		/** Client organization and entity that owns the bills. */
		entity: DigitsWorkflowEntitySelectorInput;
		/** Bills to pay; each must be in Approved status. Bills that are already paid are skipped as no-ops, so repeating a request is safe. The request is validated as a whole; if any bill is in any other status, no payments are initiated. At most 1000 bills per call; larger batches are rejected with… */
		bills: Array<DigitsPayWorkflowBillInput>;
		/** User's Digits-assigned ID. */
		userId?: string;
		/** User's caller-assigned ID, resolved on the backend. */
		userExternalId?: string;
	};
	'workflowBills.query': {
		/** Client organization and entity to scope the list to. */
		entity: DigitsWorkflowEntitySelectorInput;
		/** Status values to include. Empty returns bills in any status. */
		status?: Array<
			| 'Unknown'
			| 'Ingesting'
			| 'Draft'
			| 'AwaitingApproval'
			| 'Approved'
			| 'ProcessingPayment'
			| 'Paid'
			| 'Deleted'
			| 'Rejected'
			| 'Voided'
			| 'Failed'
			| 'Refunded'
			| 'MarkAsPaid'
			| 'ScheduledToBeSentForApproval'
			| 'IngestionFailed'
		>;
		/** Public source labels to include, for example API, UI, or EMAIL. Empty returns bills from any source. */
		source?: Array<string>;
		/** Vendor name prefix to match. */
		vendorName?: string;
		/** Filter to bills due on or after this date. */
		dueDateFrom?: string;
		/** Filter to bills due on or before this date. */
		dueDateTo?: string;
		/** Filter to bills scheduled for payment on or after this timestamp. */
		scheduledPaymentDateFrom?: string;
		/** Filter to bills scheduled for payment on or before this timestamp. */
		scheduledPaymentDateTo?: string;
		/** Filter to bills created after this timestamp. */
		createdAfter?: string;
		/** Filter to bills created before this timestamp. */
		createdBefore?: string;
		/** Filter to bills updated after this timestamp. */
		updatedAfter?: string;
		/** Filter to bills updated before this timestamp. */
		updatedBefore?: string;
		/** The number of items to return per request. Default and max size is 100. */
		limit?: number;
		/** Cursor for pagination. */
		cursor?: string;
		/** Field to sort by. Defaults to CreatedAt. */
		sort?: 'UnknownSort' | 'CreatedAt' | 'DueDate' | 'Amount';
		/** Sort order. Defaults to Desc. */
		order?: 'UnknownOrder' | 'Desc' | 'Asc';
	};
	'workflowBills.reject': {
		/** Client organization and entity that owns the bills. */
		entity: DigitsWorkflowEntitySelectorInput;
		/** Bills to reject. If any bill cannot be rejected, the request fails and no bills are rejected. */
		bills: Array<DigitsRejectWorkflowBillInput>;
		/** User's Digits-assigned ID. */
		userId?: string;
		/** User's caller-assigned ID, resolved on the backend. */
		userExternalId?: string;
	};
	'workflowBills.submit': {
		/** Client organization and entity that owns the bills. */
		entity: DigitsWorkflowEntitySelectorInput;
		/** Bills to submit. If any bill cannot be submitted, the request fails and no bills are submitted. */
		bills: Array<DigitsSubmitWorkflowBillInput>;
		/** User's Digits-assigned ID. */
		userId?: string;
		/** User's caller-assigned ID, resolved on the backend. */
		userExternalId?: string;
	};
	'workflowBills.sync': {
		/** Client organization and entity that owns every bill in this batch. */
		entity: DigitsWorkflowEntitySelectorInput;
		/** User's Digits-assigned ID. */
		userId?: string;
		/** User's caller-assigned ID, resolved on the backend. */
		userExternalId?: string;
		/** Complete bills in caller order. External bill IDs must be unique within the request and are scoped to the authenticated installed application. */
		bills: Array<DigitsSyncWorkflowBillInput>;
	};
	'workflowBills.updatePaymentStatus': {
		/** Client organization and entity that owns the bills. */
		entity: DigitsWorkflowEntitySelectorInput;
		/** Payment status updates to apply. If any update cannot be applied, the request fails and no updates are applied. */
		updates: Array<DigitsWorkflowBillPaymentStatusUpdateInput>;
		/** User's Digits-assigned ID. */
		userId?: string;
		/** User's caller-assigned ID, resolved on the backend. */
		userExternalId?: string;
	};
	'workflowBills.void': {
		/** Client organization and entity that owns the bills. */
		entity: DigitsWorkflowEntitySelectorInput;
		/** Bills to void. If any bill cannot be voided, the request fails and no bills are voided. */
		bills: Array<DigitsVoidWorkflowBillInput>;
		/** User's Digits-assigned ID. */
		userId?: string;
		/** User's caller-assigned ID, resolved on the backend. */
		userExternalId?: string;
	};
};

export type DigitsOperationOutputs = {
	'clientEmployees.create': DigitsEmployee;
	'clientEmployees.createMany': DigitsBulkCreateClientEmployeesResponse;
	'clientEmployees.delete': DigitsDeleteClientEmployeeResponse;
	'clientEmployees.deleteMany': DigitsBulkDeleteClientEmployeesResponse;
	'clientEmployees.get': DigitsEmployee;
	'clientEmployees.list': DigitsListEmployeesResponse;
	'clientEmployees.update': DigitsEmployee;
	'clientEntities.create': DigitsEntity;
	'clientEntities.delete': DigitsDeleteClientEntityResponse;
	'clientEntities.deleteMany': DigitsBulkDeleteClientEntitiesResponse;
	'clientEntities.get': DigitsEntity;
	'clientEntities.list': DigitsListEntitiesResponse;
	'clientEntities.update': DigitsEntity;
	'clientPaymentInstruments.create': DigitsPaymentInstrument;
	'clientPaymentInstruments.delete': DigitsDeletePaymentInstrumentsResponse;
	'clientPaymentInstruments.query': DigitsQueryPaymentInstrumentsResponse;
	'clients.create': DigitsBusiness;
	'clients.createMany': DigitsBulkCreateClientsResponse;
	'clients.delete': DigitsDeleteClientResponse;
	'clients.deleteMany': DigitsBulkDeleteClientsResponse;
	'clients.get': DigitsBusiness;
	'clients.list': DigitsListClientsResponse;
	'clients.update': DigitsBusiness;
	'commentThreads.get': DigitsThread;
	'commentThreads.list': DigitsListThreadsResponse;
	'company.get': DigitsCompany;
	'connectionSources.list': DigitsListSourcesResponse;
	'connectionSources.sync': DigitsSourcesSyncResponse;
	'documents.associate': DigitsDocument;
	'documents.dissociate': DigitsDocument;
	'documents.download': FileOutput;
	'documents.list': DigitsListDocumentsResponse;
	'documents.upload': DigitsDocument;
	'entityPaymentInstruments.create': DigitsPaymentInstrument;
	'entityPaymentInstruments.delete': DigitsDeletePaymentInstrumentsResponse;
	'entityPaymentInstruments.query': DigitsQueryPaymentInstrumentsResponse;
	'ledgerBills.query': DigitsQueryLedgerBillsResponse;
	'ledgerCategories.get': DigitsCategory;
	'ledgerCategories.list': DigitsListCategoriesResponse;
	'ledgerDepartments.get': DigitsGetLedgerDepartmentResponse;
	'ledgerDepartments.list': DigitsListLedgerDepartmentsResponse;
	'ledgerInvoices.query': DigitsQueryLedgerInvoicesResponse;
	'ledgerLocations.get': DigitsGetLedgerLocationResponse;
	'ledgerLocations.list': DigitsListLedgerLocationsResponse;
	'ledgerParties.get': DigitsGetLedgerPartyResponse;
	'ledgerParties.list': DigitsListLedgerPartiesResponse;
	'ledgerProjects.get': DigitsGetLedgerProjectResponse;
	'ledgerProjects.list': DigitsListLedgerProjectsResponse;
	'ledgerSummary.get': DigitsLedgerSummaryResponse;
	'ledgerTransactions.get': DigitsGetLedgerTransactionResponse;
	'ledgerTransactions.listEntries': DigitsLedgerEntriesResponse;
	'ledgerTransactions.queryEntries': DigitsLedgerEntriesResponse;
	'organization.get': DigitsOrganization;
	'organization.update': DigitsOrganization;
	'organizationEmployees.create': DigitsEmployee;
	'organizationEmployees.delete': DigitsDeleteEmployeeResponse;
	'organizationEmployees.deleteMany': DigitsBulkDeleteEmployeesResponse;
	'organizationEmployees.get': DigitsEmployee;
	'organizationEmployees.list': DigitsListEmployeesResponse;
	'organizationEmployees.update': DigitsEmployee;
	'organizationEntities.create': DigitsEntity;
	'organizationEntities.delete': DigitsDeleteEntityResponse;
	'organizationEntities.get': DigitsEntity;
	'organizationEntities.list': DigitsListEntitiesResponse;
	'organizationEntities.update': DigitsEntity;
	'reports.get': DigitsReport;
	'reports.list': DigitsListReportsResponse;
	'sourceDepartments.list': DigitsListSourceDepartmentsResponse;
	'sourceDepartments.sync': DigitsSyncDepartmentsResponse;
	'sourceLocations.list': DigitsListSourceLocationsResponse;
	'sourceLocations.sync': DigitsSyncLocationsResponse;
	'sourceMetrics.store': DigitsMetricsBatchResponse;
	'sourceParties.list': DigitsListSourcePartiesResponse;
	'sourceParties.sync': DigitsSyncPartiesResponse;
	'sourceProducts.list': DigitsListSourceProductsResponse;
	'sourceProducts.sync': DigitsSyncProductsResponse;
	'sourceProjects.list': DigitsListSourceProjectsResponse;
	'sourceProjects.sync': DigitsSyncProjectsResponse;
	'sourceTransactions.delete': DigitsTransactionDeleteResponse;
	'sourceTransactions.sync': DigitsTransactionSyncResponse;
	'sourceTransactions.void': DigitsTransactionVoidResponse;
	'ssoAudit.list': DigitsAuditSSOUsersResponse;
	'ssoConfig.get': DigitsSSOConfig;
	'ssoUsers.create': DigitsSSOUserMapping;
	'ssoUsers.delete': DigitsDeleteSSOUserResponse;
	'ssoUsers.deleteMany': DigitsBulkDeleteSSOUsersResponse;
	'ssoUsers.get': DigitsSSOUser;
	'ssoUsers.list': DigitsListSSOUsersResponse;
	'statements.getBalanceSheet': DigitsGenerateStatementResponse;
	'statements.getCashFlow': DigitsGenerateStatementResponse;
	'statements.getPayablesAging': DigitsGenerateStatementResponse;
	'statements.getProfitAndLoss': DigitsGenerateStatementResponse;
	'statements.getReceivablesAging': DigitsGenerateStatementResponse;
	'statements.getTrialBalance': DigitsGenerateStatementResponse;
	'workflowBills.approve': DigitsApproveWorkflowBillsResponse;
	'workflowBills.delete': DigitsDeleteWorkflowBillsResponse;
	'workflowBills.get': DigitsWorkflowBill;
	'workflowBills.ingest': DigitsIngestWorkflowBillResponse;
	'workflowBills.pay': DigitsPayWorkflowBillsResponse;
	'workflowBills.query': DigitsListWorkflowBillsResponse;
	'workflowBills.reject': DigitsRejectWorkflowBillsResponse;
	'workflowBills.submit': DigitsSubmitWorkflowBillsResponse;
	'workflowBills.sync': DigitsSyncWorkflowBillsResponse;
	'workflowBills.updatePaymentStatus': DigitsUpdateWorkflowBillPaymentStatusResponse;
	'workflowBills.void': DigitsVoidWorkflowBillsResponse;
};
