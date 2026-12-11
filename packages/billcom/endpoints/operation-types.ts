// Generated from BILL's OpenAPI spec (https://developer.bill.com/llms.txt (BILL v3 API reference pages, 311 of 335 routes),
// fetched 2026-12-09); billcom-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type BillcomJsonValue =
	| null
	| boolean
	| number
	| string
	| BillcomJsonValue[]
	| { [key: string]: BillcomJsonValue | undefined };

export const BILLCOM_OPERATION_IDS = [
	'accountingClasses.archive',
	'accountingClasses.archiveMany',
	'accountingClasses.create',
	'accountingClasses.createMany',
	'accountingClasses.get',
	'accountingClasses.list',
	'accountingClasses.restore',
	'accountingClasses.restoreMany',
	'accountingClasses.update',
	'accountingClasses.updateMany',
	'apCards.list',
	'attachments.delete',
	'attachments.download',
	'attachments.get',
	'attachments.listForCustomer',
	'attachments.listForInvoice',
	'attachments.listForVendor',
	'attachments.uploadForCustomer',
	'attachments.uploadForInvoice',
	'attachments.uploadForVendor',
	'bankAccountUsers.archive',
	'bankAccountUsers.list',
	'bankAccountUsers.nominate',
	'bankAccounts.archive',
	'bankAccounts.create',
	'bankAccounts.get',
	'bankAccounts.list',
	'bankAccounts.update',
	'bankAccounts.verify',
	'billApprovalPolicies.create',
	'billApprovalPolicies.delete',
	'billApprovalPolicies.list',
	'billApprovalPolicies.update',
	'billApprovals.approveOrDeny',
	'billApprovals.listPending',
	'billingStatements.get',
	'billingStatements.list',
	'bills.archive',
	'bills.create',
	'bills.createMany',
	'bills.get',
	'bills.list',
	'bills.recordPayment',
	'bills.replace',
	'bills.restore',
	'bills.update',
	'cardAccountUsers.list',
	'cardAccounts.get',
	'cardAccounts.list',
	'cardAccounts.listFundingPurposes',
	'chartOfAccounts.archive',
	'chartOfAccounts.archiveMany',
	'chartOfAccounts.create',
	'chartOfAccounts.createMany',
	'chartOfAccounts.get',
	'chartOfAccounts.list',
	'chartOfAccounts.restore',
	'chartOfAccounts.restoreMany',
	'chartOfAccounts.update',
	'chartOfAccounts.updateMany',
	'creditMemos.archive',
	'creditMemos.archiveMany',
	'creditMemos.create',
	'creditMemos.createMany',
	'creditMemos.get',
	'creditMemos.list',
	'creditMemos.replace',
	'creditMemos.replaceMany',
	'creditMemos.restore',
	'creditMemos.restoreMany',
	'creditMemos.update',
	'creditMemos.updateMany',
	'customerBankAccounts.archive',
	'customerBankAccounts.create',
	'customerBankAccounts.get',
	'customerBankAccounts.list',
	'customerBankAccounts.update',
	'customerContacts.archive',
	'customerContacts.create',
	'customerContacts.get',
	'customerContacts.list',
	'customerContacts.restore',
	'customerContacts.update',
	'customers.archive',
	'customers.authorizeCharge',
	'customers.create',
	'customers.get',
	'customers.list',
	'customers.restore',
	'customers.update',
	'departments.archive',
	'departments.archiveMany',
	'departments.create',
	'departments.createMany',
	'departments.get',
	'departments.list',
	'departments.restore',
	'departments.restoreMany',
	'departments.update',
	'departments.updateMany',
	'documents.download',
	'documents.get',
	'documents.getUploadStatus',
	'documents.listForBill',
	'documents.uploadForBill',
	'employees.archive',
	'employees.archiveMany',
	'employees.create',
	'employees.createMany',
	'employees.get',
	'employees.list',
	'employees.restore',
	'employees.restoreMany',
	'employees.update',
	'employees.updateMany',
	'exchangeRates.get',
	'exchangeRates.getMany',
	'exports.getDownloadLink',
	'exports.list',
	'fundingAccounts.getPermissions',
	'health.check',
	'health.checkWebhooks',
	'invoices.archive',
	'invoices.create',
	'invoices.createPaymentLink',
	'invoices.get',
	'invoices.list',
	'invoices.recordPayment',
	'invoices.replace',
	'invoices.restore',
	'invoices.send',
	'invoices.update',
	'items.archive',
	'items.archiveMany',
	'items.create',
	'items.createMany',
	'items.get',
	'items.list',
	'items.restore',
	'items.restoreMany',
	'items.update',
	'items.updateMany',
	'jobs.archive',
	'jobs.archiveMany',
	'jobs.create',
	'jobs.createMany',
	'jobs.get',
	'jobs.list',
	'jobs.restore',
	'jobs.restoreMany',
	'jobs.update',
	'jobs.updateMany',
	'locations.archive',
	'locations.archiveMany',
	'locations.create',
	'locations.createMany',
	'locations.get',
	'locations.list',
	'locations.restore',
	'locations.restoreMany',
	'locations.update',
	'locations.updateMany',
	'massPayments.create',
	'massPayments.get',
	'network.search',
	'networkConnections.accept',
	'networkConnections.deleteCustomer',
	'networkConnections.deleteVendor',
	'networkConnections.getCustomer',
	'networkConnections.getVendor',
	'networkConnections.inviteCustomer',
	'networkConnections.inviteVendor',
	'networkConnections.inviteVendorByEmail',
	'organizations.get',
	'organizations.getPricePlan',
	'organizations.listIndustries',
	'organizations.update',
	'paymentTerms.create',
	'paymentTerms.get',
	'paymentTerms.list',
	'paymentTerms.update',
	'payments.cancel',
	'payments.create',
	'payments.createBulk',
	'payments.get',
	'payments.getCheckImage',
	'payments.list',
	'payments.listOptions',
	'payments.void',
	'receivablePayments.charge',
	'receivablePayments.get',
	'receivablePayments.list',
	'recurringBills.archive',
	'recurringBills.create',
	'recurringBills.get',
	'recurringBills.list',
	'recurringBills.replace',
	'recurringBills.restore',
	'recurringBills.update',
	'recurringInvoices.archive',
	'recurringInvoices.create',
	'recurringInvoices.get',
	'recurringInvoices.list',
	'recurringInvoices.replace',
	'recurringInvoices.restore',
	'recurringInvoices.update',
	'riskVerifications.addPhone',
	'riskVerifications.get',
	'riskVerifications.getPhone',
	'riskVerifications.initiate',
	'session.get',
	'session.listEnterpriseOrganizations',
	'session.listOrganizations',
	'spend.budgetMembers.delete',
	'spend.budgetMembers.get',
	'spend.budgetMembers.list',
	'spend.budgetMembers.upsert',
	'spend.budgetMembers.upsertMany',
	'spend.budgets.create',
	'spend.budgets.delete',
	'spend.budgets.get',
	'spend.budgets.list',
	'spend.budgets.update',
	'spend.cardPayments.list',
	'spend.cards.create',
	'spend.cards.delete',
	'spend.cards.freeze',
	'spend.cards.get',
	'spend.cards.getPanToken',
	'spend.cards.list',
	'spend.cards.unfreeze',
	'spend.cards.update',
	'spend.creditInfo.get',
	'spend.customFieldRules.create',
	'spend.customFieldRules.delete',
	'spend.customFieldRules.get',
	'spend.customFieldRules.list',
	'spend.customFieldRules.update',
	'spend.customFieldValues.create',
	'spend.customFieldValues.deleteMany',
	'spend.customFieldValues.get',
	'spend.customFieldValues.list',
	'spend.customFields.create',
	'spend.customFields.delete',
	'spend.customFields.get',
	'spend.customFields.list',
	'spend.customFields.update',
	'spend.reimbursements.addReceipt',
	'spend.reimbursements.approveOrDeny',
	'spend.reimbursements.create',
	'spend.reimbursements.createUploadUrl',
	'spend.reimbursements.delete',
	'spend.reimbursements.deleteReceipt',
	'spend.reimbursements.get',
	'spend.reimbursements.list',
	'spend.reimbursements.update',
	'spend.transactions.addReceipt',
	'spend.transactions.answer3dsChallenge',
	'spend.transactions.createUploadUrl',
	'spend.transactions.deleteReceipt',
	'spend.transactions.get',
	'spend.transactions.list',
	'spend.transactions.listCustomFieldValues',
	'spend.transactions.listCustomFields',
	'spend.transactions.update',
	'spend.transactions.updateCustomFields',
	'spend.users.create',
	'spend.users.delete',
	'spend.users.get',
	'spend.users.getCurrent',
	'spend.users.list',
	'spend.users.update',
	'userRoles.get',
	'userRoles.list',
	'users.archive',
	'users.create',
	'users.get',
	'users.list',
	'users.restore',
	'users.update',
	'vendorBankAccounts.create',
	'vendorBankAccounts.delete',
	'vendorBankAccounts.get',
	'vendorCredits.archive',
	'vendorCredits.archiveMany',
	'vendorCredits.create',
	'vendorCredits.createMany',
	'vendorCredits.get',
	'vendorCredits.list',
	'vendorCredits.replace',
	'vendorCredits.replaceMany',
	'vendorCredits.update',
	'vendorCredits.updateMany',
	'vendors.archive',
	'vendors.create',
	'vendors.createMany',
	'vendors.get',
	'vendors.getAuditTrail',
	'vendors.getConfiguration',
	'vendors.getInternationalPaymentsConfig',
	'vendors.list',
	'vendors.restore',
	'vendors.update',
	'webhookEvents.list',
	'webhookEvents.listTypes',
	'webhookEvents.resend',
	'webhookSubscriptions.create',
	'webhookSubscriptions.delete',
	'webhookSubscriptions.get',
	'webhookSubscriptions.list',
	'webhookSubscriptions.replace',
	'webhookSubscriptions.rotateSecurityKey',
	'webhookSubscriptions.sendTest',
	'webhookSubscriptions.update',
] as const;

export type BillcomOperationId = (typeof BILLCOM_OPERATION_IDS)[number];

/** Enum for different types of organizations in BILL network. */
export type BillcomAcceptInviteTypeInput = 'VENDOR' | 'CUSTOMER';

/** AccountRequestType. */
export type BillcomAccountTypeRequestInput = 'NONE' | 'BUSINESS' | 'PERSON';

/** Vendor additional information. */
export type BillcomAdditionalInfoInput = {
	taxId?: string;
	taxIdType?: string;
	track1099?: boolean;
	leadTimeInDays?: number;
	combinePayments?: boolean;
	companyName?: string;
	paymentTermId?: string;
};

/** The type Additional info. */
export type BillcomAdditionalInfoRequestInput = {
	/** Vendor tax ID. This value is required by the IRS for tax purposes. */
	taxId?: string;
	taxIdType?: BillcomTaxIdTypeRequestInput & BillcomJsonValue;
	/** Set as `true` if the vendor is eligible to receive an IRS form 1099 from the payer */
	track1099?: boolean;
	/** Vendor payment lead time in days */
	leadTimeInDays?: number;
	/** Set as `true` to combine a bulk payment made to the vendor with `POST /v3/payments/bulk`. The default value is `true`. */
	combinePayments?: boolean;
	/** BILL-generated ID of the payment term. Use payment terms to set the number of days that customers have to pay a vendor bill. */
	paymentTermId?: string;
	/** Vendor business name. This value is required by the IRS for tax purposes. */
	companyName?: string;
};

/** Address information. */
export type BillcomAddressInput = {
	/** Address line 1 */
	line1: string;
	/** Address line 2 */
	line2?: string;
	/** Address city */
	city: string;
	/** State or province */
	stateOrProvince?: string;
	/** Zip or postal code */
	zipOrPostalCode: string;
	country: BillcomCountryCodeInput & BillcomJsonValue;
};

/** The type Address Update dto. */
export type BillcomAddressUpdateInput = {
	/** Address line 1 */
	line1?: string;
	/** Address line 2 */
	line2?: string;
	/** Address city */
	city?: string;
	/** State or province */
	stateOrProvince?: string;
	/** Zip or postal code */
	zipOrPostalCode?: string;
	country?: BillcomCountryCodeInput & BillcomJsonValue;
};

/** Vendor auto-pay information. */
export type BillcomAutoPayInput = {
	enabled?: boolean;
};

/** The type Auto Pay dto. (CONTROLLER) */
export type BillcomAutoPayDtoInput = {
	/** Set as `true` if the vendor auto-pay is enabled */
	enabled?: boolean;
	/** BILL-generated ID of the organization bank account used to set up vendor auto-pay. The value begins with `bac`. */
	bankAccountId?: string;
	/** BILL-generated ID of the user that set up vendor auto-pay. The value begins with `006`. You can retrieve your user ID when you sign in with `/v3/login`. */
	createdBy?: string;
	/** Maximum bill amount for which vendor auto-pay is enabled */
	maxAmount?: number;
	/** Number of days before the bill payment due date. For example, if `dueBeforeDueDate` is `3`, BILL submits the vendor payment 3 days before the bill payment due date. */
	daysBeforeDueDate?: number;
};

/** Bank payment default values for BILL AP and AR operations. */
export type BillcomBankAccountDefaultsInput = {
	payables?: boolean;
	receivables?: boolean;
};

/** BankAccountOwnerType Enum. */
export type BillcomBankAccountOwnerTypeInput = 'BUSINESS' | 'PERSONAL';

/** Bank Account transformed payload. */
export type BillcomBankAccountPayloadV1Input = {
	id?: string;
	archived?: boolean;
	accountNumber?: string;
	nameOnAccount?: string;
	routingNumber?: string;
	bankName?: string;
	status?: string;
	createdBy?: string;
	type?: string;
	ownerType?: string;
	default?: BillcomBankAccountDefaultsInput;
	createdTime?: string;
	updatedTime?: string;
};

/** BankAccountType Enum. */
export type BillcomBankAccountTypeInput = 'CHECKING' | 'SAVINGS';

/** Rules for a bill approval policy. */
export type BillcomBillApprovalPolicyCreateRuleDtoInput = {
	key?: BillcomRuleKeyCreateDtoInput & BillcomJsonValue;
	op?: BillcomRuleOperatorCreateDtoInput & BillcomJsonValue;
	/** Rule values */
	values?: Array<string>;
};

export type BillcomBillApprovalStatusResponseJsonInput =
	| 'UNASSIGNED'
	| 'ASSIGNED'
	| 'APPROVED'
	| 'APPROVING'
	| 'DENIED'
	| 'UNDEFINED';

/** Bill approval and denial actions. */
export type BillcomBillApproveDenyActionInput = 'APPROVE' | 'DENY';

/** Bill approve/deny action request */
export type BillcomBillApproveDenyActionRequestDtoInput = {
	/** BILL-generated ID of the bill. The value begins with `00n`. */
	billId: string;
	action: BillcomBillApproveDenyActionInput & BillcomJsonValue;
	/** Reason of the decision */
	comment?: string;
};

/** DTO for Bill classifications. */
export type BillcomBillClassificationsDtoInput = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	chartOfAccountId?: string;
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	accountingClassId?: string;
	/** BILL-generated ID of the department. The value begins with `0de`. */
	departmentId?: string;
	/** BILL-generated ID of the location. The value begins with `loc`. */
	locationId?: string;
	/** BILL-generated ID of the item. The value begins with `0ii`. */
	itemId?: string;
};

/** Line items that define a bill's overall amount. */
export type BillcomBillCreateLineItemDtoInput = {
	/** Bill line item amount. For a bill in an international currency (not USD), this value is in the local currency. If you set `amount`, `quantity`, and `price`, BILL uses the `amount` value as the bill line item total amount. */
	amount?: number;
	/** Bill line item unit quantity */
	quantity?: number;
	/** Bill line item unit price. For a bill in an international currency (not USD), this value is in the local currency. */
	price?: number;
	/** Bill line item description */
	description?: string;
	classifications?: BillcomBillLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** Create a bill */
export type BillcomBillCreateRequestDtoInput = {
	/** BILL-generated ID of the vendor. The value begins with `009`. */
	vendorId: string;
	/** Bill description */
	description?: string;
	/** Bill due date. The value is in the `yyyy-MM-dd` format. */
	dueDate: string;
	paymentTermId?: string;
	/** Bill line items information */
	billLineItems: Array<BillcomBillCreateLineItemDtoInput>;
	invoice: BillcomInvoiceInput & BillcomJsonValue;
	/** BILL-generated ID of the chart of accounts for the bill payment. The value begins with `0ca`. */
	payFromChartOfAccountId?: string;
	classifications?: BillcomBillClassificationsDtoInput & BillcomJsonValue;
	/** Vendor credits applied to the bill */
	vendorCredits?: Array<BillcomBillVendorCreditRequestItemDtoInput>;
	/** Purchase order number linked with the bill */
	purchaseOrderNumber?: string;
	/** Set as `true` for BILL to add approvals information in the response. When you have approval policies set up for bills and a bill matches a policy, you see an additional `approvers` array of objects in the response. The array shows the list of individual users and/or user groups assigned as bill… */
	billApprovals?: boolean;
	/** Set as `false` to reject the request when the bill's `invoice.invoiceNumber` duplicates an existing invoice number for the vendor. Defaults to `true`, which allows duplicate invoice numbers. */
	allowDuplicateInvoiceNumber?: boolean;
};

/** DTO for Bill Line Item classifications. */
export type BillcomBillLineItemClassificationsDtoInput = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	chartOfAccountId?: string;
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	accountingClassId?: string;
	/** BILL-generated ID of the department. The value begins with `0de`. */
	departmentId?: string;
	/** BILL-generated ID of the employee. The value begins with `emp`. */
	employeeId?: string;
	/** BILL-generated ID of the job. The value begins with `job`. */
	jobId?: string;
	/** BILL-generated ID of the location. The value begins with `loc`. */
	locationId?: string;
	/** BILL-generated ID of the item. The value begins with `0ii`. */
	itemId?: string;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId?: string;
};

/** Bill pays details in Payments API. */
export type BillcomBillPayInput = {
	/** BILL-generated ID of the bill to be paid. The value begins with `00n`. */
	billId: string;
	/** Payment amount */
	amount: number;
	/** Vendor credits applied to the bill payment */
	vendorCredits?: Array<BillcomPaymentVendorCreditRequestDtoInput>;
};

/** Bill transformed payload. */
export type BillcomBillPayloadV1Input = {
	id?: string;
	vendorId?: string;
	vendorName?: string;
	invoice?: BillcomWebhooksInvoiceInput;
	amount?: number;
	createdBy?: string;
	createdTime?: string;
	updatedTime?: string;
	archived?: boolean;
	description?: string;
	dueDate?: string;
	payFromChartOfAccountId?: string;
	paymentStatus?: string;
	approvalStatus?: BillcomBillApprovalStatusResponseJsonInput;
	classifications?: BillcomWebhooksBillClassificationsDtoInput;
	purchaseOrderNumber?: string;
};

/** Line items that define a bill's overall amount. */
export type BillcomBillReplaceLineItemDtoInput = {
	/** BILL-generated ID of the bill line item. The value begins with `bli`. */
	id?: string;
	/** Bill line item amount. For a bill in an international currency (not USD), this value is in the local currency. If you set `amount`, `quantity`, and `price`, BILL uses the `amount` value as the bill line item total amount. */
	amount?: number;
	/** Bill line item unit quantity */
	quantity?: number;
	/** Bill line item unit price. For a bill in an international currency (not USD), this value is in the local currency. */
	price?: number;
	/** Bill line item description */
	description?: string;
	classifications?: BillcomBillLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** Invoice linked to a bill. */
export type BillcomBillUpdateInvoiceRequestDtoInput = {
	/** User-generated invoice number. This value can be your chosen number scheme or bill due date. */
	invoiceNumber?: string;
	/** Date when the invoice is sent. This value is in the `yyyy-MM-dd` format. */
	invoiceDate?: string;
};

/** Line items that define a bill's overall amount. */
export type BillcomBillUpdateLineItemDtoInput = {
	/** BILL-generated ID of the bill line item. The value begins with `bli`. */
	id: string;
	/** Bill line item amount. For a bill in an international currency (not USD), this value is in the local currency. If you set `amount`, `quantity`, and `price`, BILL uses the `amount` value as the bill line item total amount. */
	amount?: number;
	/** Bill line item unit quantity */
	quantity?: number;
	/** Bill line item unit price. For a bill in an international currency (not USD), this value is in the local currency. */
	price?: number;
	/** Bill line item description */
	description?: string;
	classifications?: BillcomBillLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** API level DTO for apply vendor credit to bill request item. */
export type BillcomBillVendorCreditRequestItemDtoInput = {
	/** BILL-generated ID of the vendor credit applied to the bill payment. The value begins with `vcr`. */
	id: string;
	/** Credit amount */
	amount: number;
};

/** Budget member bulk upsert member request dto. */
export type BillcomBudgetMemberBulkUpsertDtoInput = {
	/** BILL-generated ID or UUID of the user */
	userId: string;
	/** Funds assigned to the user in the current budget period. **Note**: This field is required when `shareBudgetFunds` is set as `false`. */
	limit?: number;
	/** Funds assigned to the user in all future budget periods. **Note**: This field is required when `shareBudgetFunds` is set as `false`. */
	recurringLimit?: number;
	role?: BillcomBudgetRoleTypeInput & BillcomJsonValue;
	/** Set as `true` to share all the budget funds with the user. **Note**: You cannot set this field as `true` when either `limit` or `recurringLimit` is set. */
	shareBudgetFunds?: boolean;
};

/** Options for setting a user's role within a budget. DELETE removes the user from the budget. */
export type BillcomBudgetRoleTypeInput = 'MEMBER' | 'OWNER' | 'OBSERVER';

/** User provided options for processing the payments request. */
export type BillcomBulkProcessingOptionsInput = {
	/** Set as `true` to use BILL Pay Faster. This field is required if `requestCheckDeliveryType` is set. See [Payments](https://developer.bill.com/docs/ap-payments) in the Guides section for information about BILL Pay Faster payments. */
	requestPayFaster?: boolean;
	requestCheckDeliveryType?: BillcomCheckDeliveryTypeRequestInput &
		BillcomJsonValue;
};

/** Business Category. */
export type BillcomBusinessCategoryRequestInput =
	| 'CORPORATION'
	| 'LLC'
	| 'NON_PROFIT'
	| 'GOVERNMENT'
	| 'SOLE_PROPRIETOR'
	| 'INDIVIDUAL'
	| 'TRUST'
	| 'UNKNOWN';

/** Card payment default values for BILL operations. */
export type BillcomCardAccountDefaultsInput = {
	payables?: boolean;
	receivables?: boolean;
	funding?: boolean;
	disbursement?: boolean;
};

/** Card Account transformed payload. */
export type BillcomCardAccountPayloadV1Input = {
	id?: string;
	archived?: boolean;
	createdTime?: string;
	createdBy?: string;
	updatedTime?: string;
	nameOnAccount?: string;
	brand?: string;
	type?: string;
	status?: string;
	last4?: string;
	expiration?: BillcomWebhooksCardAccountExpirationInput;
	default?: BillcomCardAccountDefaultsInput;
};

/** Card user status */
export type BillcomCardUserStatusInput = 'VERIFIED' | 'NOMINATED';

/** Chart of accounts type. */
export type BillcomChartOfAccountsTypeRequestInput =
	| 'UNSPECIFIED'
	| 'ACCOUNTS_PAYABLE'
	| 'ACCOUNTS_RECEIVABLE'
	| 'BANK'
	| 'COST_OF_GOODS_SOLD'
	| 'CREDIT_CARD'
	| 'EQUITY'
	| 'EXPENSE'
	| 'FIXED_ASSET'
	| 'INCOME'
	| 'LONG_TERM_LIABILITY'
	| 'OTHER_ASSET'
	| 'OTHER_CURRENT_ASSET'
	| 'OTHER_CURRENT_LIABILITY'
	| 'OTHER_EXPENSE'
	| 'OTHER_INCOME'
	| 'NON_POSTING';

/** Enum for Check delivery type. */
export type BillcomCheckDeliveryTypeRequestInput =
	| 'STANDARD'
	| 'UPS_1DAY'
	| 'UPS_2DAY'
	| 'UPS_3DAY'
	| 'RTP_DELIVERY';

/** Company owner. */
export type BillcomCompanyOwnerInput = {
	/** Company owner name */
	name?: string;
	/** Company owner date of birth. The value is in the `yyyy-MM-dd` format. */
	dateOfBirth?: string;
};

/** DTO for convenience fee in invoice requests. */
export type BillcomConvenienceFeeRequestDtoInput = {
	/** Convenience fee percentage */
	percentage?: number;
};

/** Enumeration based on the ISO2 country code specification. */
export type BillcomCountryCodeInput =
	| 'AD'
	| 'AE'
	| 'AF'
	| 'AG'
	| 'AI'
	| 'AL'
	| 'AM'
	| 'AO'
	| 'AQ'
	| 'AR'
	| 'AS'
	| 'AT'
	| 'AU'
	| 'AW'
	| 'AZ'
	| 'BA'
	| 'BB'
	| 'BD'
	| 'BE'
	| 'BF'
	| 'BG'
	| 'BH'
	| 'BI'
	| 'BJ'
	| 'BM'
	| 'BN'
	| 'BO'
	| 'BR'
	| 'BS'
	| 'BT'
	| 'BW'
	| 'BY'
	| 'BZ'
	| 'CA'
	| 'CC'
	| 'CD'
	| 'CF'
	| 'CG'
	| 'CH'
	| 'CI'
	| 'CK'
	| 'CL'
	| 'CM'
	| 'CN'
	| 'CO'
	| 'CR'
	| 'CV'
	| 'CX'
	| 'CY'
	| 'CZ'
	| 'DE'
	| 'DJ'
	| 'DK'
	| 'DM'
	| 'DO'
	| 'DZ'
	| 'EC'
	| 'EE'
	| 'EG'
	| 'EH'
	| 'ER'
	| 'ES'
	| 'ET'
	| 'FI'
	| 'FJ'
	| 'FK'
	| 'FM'
	| 'FO'
	| 'FR'
	| 'GA'
	| 'GB'
	| 'GD'
	| 'GE'
	| 'GF'
	| 'GH'
	| 'GI'
	| 'GL'
	| 'GM'
	| 'GN'
	| 'GP'
	| 'GQ'
	| 'GR'
	| 'GS'
	| 'GT'
	| 'GW'
	| 'GY'
	| 'HK'
	| 'HM'
	| 'HN'
	| 'HR'
	| 'HT'
	| 'HU'
	| 'ID'
	| 'IE'
	| 'IL'
	| 'IN'
	| 'IO'
	| 'IQ'
	| 'IS'
	| 'IT'
	| 'JM'
	| 'JO'
	| 'JP'
	| 'KE'
	| 'KG'
	| 'KH'
	| 'KI'
	| 'KM'
	| 'KN'
	| 'KR'
	| 'KW'
	| 'KY'
	| 'KZ'
	| 'LA'
	| 'LB'
	| 'LC'
	| 'LI'
	| 'LK'
	| 'LR'
	| 'LS'
	| 'LT'
	| 'LU'
	| 'LV'
	| 'LY'
	| 'MA'
	| 'MC'
	| 'MD'
	| 'ME'
	| 'MG'
	| 'MH'
	| 'MK'
	| 'ML'
	| 'MN'
	| 'MO'
	| 'MP'
	| 'MQ'
	| 'MR'
	| 'MS'
	| 'MT'
	| 'MU'
	| 'MV'
	| 'MW'
	| 'MX'
	| 'MY'
	| 'MZ'
	| 'NA'
	| 'NC'
	| 'NE'
	| 'NF'
	| 'NG'
	| 'NI'
	| 'NL'
	| 'NO'
	| 'NP'
	| 'NR'
	| 'NU'
	| 'NZ'
	| 'OM'
	| 'PA'
	| 'PE'
	| 'PF'
	| 'PG'
	| 'PH'
	| 'PK'
	| 'PL'
	| 'PM'
	| 'PN'
	| 'PS'
	| 'PT'
	| 'PW'
	| 'PY'
	| 'QA'
	| 'RE'
	| 'RO'
	| 'RS'
	| 'RU'
	| 'RW'
	| 'SA'
	| 'SB'
	| 'SC'
	| 'SE'
	| 'SG'
	| 'SH'
	| 'SI'
	| 'SJ'
	| 'SK'
	| 'SL'
	| 'SM'
	| 'SN'
	| 'SO'
	| 'SR'
	| 'ST'
	| 'SV'
	| 'SZ'
	| 'TC'
	| 'TD'
	| 'TF'
	| 'TG'
	| 'TH'
	| 'TJ'
	| 'TK'
	| 'TL'
	| 'TM'
	| 'TN'
	| 'TO'
	| 'TR'
	| 'TT'
	| 'TV'
	| 'TW'
	| 'TZ'
	| 'UA'
	| 'UG'
	| 'UM'
	| 'US'
	| 'UY'
	| 'UZ'
	| 'VA'
	| 'VC'
	| 'VE'
	| 'VG'
	| 'VN'
	| 'VU'
	| 'WF'
	| 'WS'
	| 'YE'
	| 'YT'
	| 'ZA'
	| 'ZM'
	| 'ZW';

/** Account request Dto. */
export type BillcomCreateAccountRequestInput = {
	type: BillcomChartOfAccountsTypeRequestInput & BillcomJsonValue;
	/** Number */
	number?: string;
};

/** Create an accounting class */
export type BillcomCreateClassificationAccountingClassRequestDtoInput = {
	/** Accounting class name */
	name: string;
	/** Accounting class short name */
	shortName?: string;
	/** Accounting class description */
	description?: string;
	/** BILL-generated ID of the parent accounting class. You can set this field if this accounting class is a child object. */
	parentId?: string;
};

/** Create a chart of accounts */
export type BillcomCreateClassificationChartOfAccountsRequestDtoInput = {
	/** Chart of accounts name */
	name: string;
	/** Chart of accounts description */
	description?: string;
	/** BILL-generated ID of the parent chart of accounts. You can set this field if this chart of accounts is a child object. */
	parentId?: string;
	account?: BillcomCreateAccountRequestInput & BillcomJsonValue;
};

/** Create a department */
export type BillcomCreateClassificationDepartmentRequestDtoInput = {
	/** Department name */
	name: string;
	/** Department short name */
	shortName?: string;
	/** Department description */
	description?: string;
	/** BILL-generated ID of the parent department. You can set this field if this department is a child object. */
	parentId?: string;
};

/** Create an employee */
export type BillcomCreateClassificationEmployeeRequestDtoInput = {
	/** Employee first name */
	firstName: string;
	/** Employee last name */
	lastName: string;
	/** Employee short name */
	shortName?: string;
	/** BILL-generated ID of the parent employee. You can set this field if this employee is a child object. */
	parentId?: string;
};

/** Create an item */
export type BillcomCreateClassificationItemRequestDtoInput = {
	type: BillcomItemTypeRequestInput & BillcomJsonValue;
	/** Item short name */
	shortName?: string;
	/** Item name */
	name: string;
	/** Item description */
	description?: string;
	/** BILL-generated ID of the parent item. You can set this field if this item is a child object. */
	parentId?: string;
	/** Item price */
	price?: number;
	/** BILL-generated ID of the chart of accounts for the item when it is used for bills or purchases in your accounting system. The value begins with `0ca`. */
	expenseChartOfAccountId?: string;
	/** Item description when it is used for bills or purchases in your accounting system */
	purchaseDescription?: string;
	/** Item purchase cost set in your accounting system */
	purchaseCost?: number;
	/** BILL-generated ID of the chart of accounts for the item. The value begins with `0ca`. */
	chartOfAccountId?: string;
	/** Set as `true` if the item is taxable */
	taxable?: boolean;
	/** Item tax percentage. You can set this field for a set of item `type` values. * `DISCOUNT` * `SALES_TAX` * `OTHER_CHARGE` */
	percentage?: number;
};

/** Create a job */
export type BillcomCreateClassificationJobRequestDtoInput = {
	/** Job name */
	name: string;
	/** Job short name */
	shortName?: string;
	/** Job description */
	description?: string;
	/** BILL-generated ID of the parent job. You can set this field if this job is a child object. */
	parentId?: string;
};

/** Create a location */
export type BillcomCreateClassificationLocationRequestDtoInput = {
	/** Location name */
	name: string;
	/** Location short name */
	shortName?: string;
	/** Location description */
	description?: string;
	/** BILL-generated ID of the parent location. You can set this field if this location is a child object. */
	parentId?: string;
};

/** Credit Memo Create Request Line Item. */
export type BillcomCreateCreditMemoLineItemDtoInput = {
	/** Credit memo line item description */
	description?: string;
	/** Credit memo line item unit price. For a credit memo in an international currency (not USD), this value is in the local currency. */
	price?: number;
	/** Credit memo line item unit quantity */
	quantity?: number;
	/** Credit memo line item rate percent. Use `ratePercent` to apply a discount or markup in your credit memo. BILL applies the `ratePercent` to the sum of the `amount` values of all the line items above the `ratePercent` line item. **Note**: Use a separate line item to set a `ratePercent` for the… */
	ratePercent?: number;
	/** Set as `true` if the credit memo line item is taxable */
	taxable?: boolean;
	classifications?: BillcomInvoiceLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** Create a credit memo */
export type BillcomCreateCreditMemoRequestDtoInput = {
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId: string;
	/** User-generated credit memo number. This value can be in your chosen number scheme. */
	referenceNumber: string;
	/** Credit memo issued date. This value is in the `yyyy-MM-dd` format. */
	creditDate: string;
	/** Credit memo description */
	description?: string;
	/** BILL-generated ID of the `SALES_TAX` item. The value begins with `0ii`. The tax rate is applied to all the credit memo line items set as taxable. You can set up a `SALES_TAX` percentage item with `POST /v3/classifications/items`. */
	salesTaxItemId?: string;
	/** BILL-generated ID of the chart of accounts used when the credit memo is applied to an invoice payment. The value begins with `0ca`. */
	payToChartOfAccountId?: string;
	/** BILL-generated ID of the bank account used when the credit memo is applied to an invoice payment. The value begins with `bac`. **Note**: You can set only one of `payToChartOfAccountId` or `payToBankAccountId`. */
	payToBankAccountId?: string;
	classifications?: BillcomInvoiceClassificationsDtoInput & BillcomJsonValue;
	/** Credit memo line item information */
	creditMemoLineItems: Array<BillcomCreateCreditMemoLineItemDtoInput>;
};

/** Vendor Credit Create Request Line Item. */
export type BillcomCreateVendorCreditLineItemDtoInput = {
	/** Vendor credit line item description */
	description?: string;
	/** Vendor credit line item amount. For a vendor credit in an international currency (not USD), this value is in the local currency. */
	amount: number;
	classifications?: BillcomVendorCreditLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** Create a vendor credit */
export type BillcomCreateVendorCreditRequestDtoInput = {
	/** BILL-generated ID of the vendor. The value begins with `009`. */
	vendorId: string;
	/** User-generated vendor credit number. This value can be in your chosen number scheme. */
	referenceNumber: string;
	/** Vendor credit issued date. This value is in the `yyyy-MM-dd` format. */
	creditDate: string;
	/** Vendor credit description */
	description?: string;
	/** BILL-generated ID of the chart of accounts used when the vendor credit is applied to a bill payment. The value begins with `0ca`. */
	applyToChartOfAccountId?: string;
	/** BILL-generated ID of the bank account used when the vendor credit is applied to a bill payment. The value begins with `bac`. **Note**: You can set only one of `applyToChartOfAccountId` or `applyToBankAccountId`. */
	applyToBankAccountId?: string;
	/** Vendor credit line item information */
	vendorCreditLineItems: Array<BillcomCreateVendorCreditLineItemDtoInput>;
};

/** Enumeration based on the ISO2 country code specification. */
export type BillcomCurrencyCodeInput =
	| 'AED'
	| 'AFN'
	| 'ALL'
	| 'AMD'
	| 'ANG'
	| 'AOA'
	| 'ARS'
	| 'AUD'
	| 'AWG'
	| 'AZN'
	| 'BAM'
	| 'BBD'
	| 'BDT'
	| 'BGN'
	| 'BHD'
	| 'BIF'
	| 'BMD'
	| 'BND'
	| 'BOB'
	| 'BRL'
	| 'BSD'
	| 'BTN'
	| 'BWP'
	| 'BYN'
	| 'BZD'
	| 'CAD'
	| 'CDF'
	| 'CHF'
	| 'CLP'
	| 'CNY'
	| 'COP'
	| 'CRC'
	| 'CUC'
	| 'CUP'
	| 'CVE'
	| 'CZK'
	| 'DJF'
	| 'DKK'
	| 'DOP'
	| 'DZD'
	| 'EGP'
	| 'ERN'
	| 'ETB'
	| 'EUR'
	| 'FJD'
	| 'FKP'
	| 'GBP'
	| 'GEL'
	| 'GGP'
	| 'GHS'
	| 'GIP'
	| 'GMD'
	| 'GNF'
	| 'GTQ'
	| 'GYD'
	| 'HKD'
	| 'HNL'
	| 'HRK'
	| 'HTG'
	| 'HUF'
	| 'IDR'
	| 'ILS'
	| 'IMP'
	| 'INR'
	| 'IQD'
	| 'IRR'
	| 'ISK'
	| 'JEP'
	| 'JMD'
	| 'JOD'
	| 'JPY'
	| 'KES'
	| 'KGS'
	| 'KHR'
	| 'KMF'
	| 'KPW'
	| 'KRW'
	| 'KWD'
	| 'KYD'
	| 'KZT'
	| 'LAK'
	| 'LBP'
	| 'LKR'
	| 'LRD'
	| 'LSL'
	| 'LYD'
	| 'MAD'
	| 'MDL'
	| 'MGA'
	| 'MKD'
	| 'MMK'
	| 'MNT'
	| 'MOP'
	| 'MRU'
	| 'MUR'
	| 'MVR'
	| 'MWK'
	| 'MXN'
	| 'MYR'
	| 'MZN'
	| 'NAD'
	| 'NGN'
	| 'NIO'
	| 'NOK'
	| 'NPR'
	| 'NZD'
	| 'OMR'
	| 'PAB'
	| 'PEN'
	| 'PGK'
	| 'PHP'
	| 'PKR'
	| 'PLN'
	| 'PYG'
	| 'QAR'
	| 'RON'
	| 'RSD'
	| 'RUB'
	| 'RWF'
	| 'SAR'
	| 'SBD'
	| 'SCR'
	| 'SDG'
	| 'SEK'
	| 'SGD'
	| 'SHP'
	| 'SLE'
	| 'SLL'
	| 'SOS'
	| 'SPL'
	| 'SRD'
	| 'STN'
	| 'SVC'
	| 'SYP'
	| 'SZL'
	| 'THB'
	| 'TJS'
	| 'TMT'
	| 'TND'
	| 'TOP'
	| 'TRY'
	| 'TTD'
	| 'TVD'
	| 'TWD'
	| 'TZS'
	| 'UAH'
	| 'UGX'
	| 'USD'
	| 'UYU'
	| 'UZS'
	| 'VEF'
	| 'VND'
	| 'VUV'
	| 'WST'
	| 'XAF'
	| 'XCD'
	| 'XDR'
	| 'XOF'
	| 'XPF'
	| 'YER'
	| 'ZAR'
	| 'ZMW'
	| 'ZWD';

/** Custom field object used for custom field return values. Used on Transaction and Reimbursement returns */
export type BillcomCustomFieldInput = {
	uuid: string;
	name: string;
	note: string;
	selectedValues: Array<BillcomCustomFieldValueInput>;
};

/** DTO representing one condition of a custom field rule, in a request. */
export type BillcomCustomFieldRuleConditionRequestDtoInput = {
	conditionType: BillcomCustomFieldRuleConditionTypeRequestInput &
		BillcomJsonValue;
	operator: BillcomCustomFieldRuleOperatorRequestInput & BillcomJsonValue;
	/** Values to compare against. For `TRANSACTION_AMOUNT`, a single dollar amount with at most 2 decimal places, for example `100.00`. For every other condition type, a list of IDs of the entity the condition is evaluated against. */
	values: Array<string>;
	/** Short UUID (`tty_...`), BILL-generated ID, or bare UUID of the custom field. Required when `conditionType` is `CUSTOM_FIELD` and not allowed for any other condition type. */
	customFieldId?: string;
};

/** Request-side enum representing what a custom field rule condition is evaluated against. Unlike CustomFieldRuleConditionType, it has no `UNDEFINED` value, which is a response-only fallback. */
export type BillcomCustomFieldRuleConditionTypeRequestInput =
	| 'TRANSACTION_AMOUNT'
	| 'BUDGET'
	| 'CUSTOM_FIELD'
	| 'CUSTOM_LIMIT_CARD';

/** Request-side enum representing the operator of a custom field rule condition. Unlike CustomFieldRuleOperator, it has no `UNDEFINED` value, which is a response-only fallback. */
export type BillcomCustomFieldRuleOperatorRequestInput =
	| 'IS'
	| 'IS_NOT'
	| 'IS_ONE_OF'
	| 'IS_NOT_ONE_OF'
	| 'IS_GREATER_THAN_OR_EQUAL_TO'
	| 'IS_LESS_THAN_OR_EQUAL_TO';

/** Request-side enum representing the kind of a custom field rule. Unlike CustomFieldRuleType, it has no `UNDEFINED` value, which is a response-only fallback. */
export type BillcomCustomFieldRuleTypeRequestInput = 'VISIBILITY' | 'FILTER';

/** Custom field rule visibility entry. */
export type BillcomCustomFieldRuleVisibilityEntryDtoInput = {
	/** Short UUID (`tty_...`), BILL-generated ID, or bare UUID of the custom field that the rule shows */
	customFieldId: string;
	/** Set as `true` if the custom field is required when the rule matches. The default value is `false`. */
	required?: boolean;
};

/** Custom field value object representing the custom field value return on Custom fields for transactions and reimbursements. */
export type BillcomCustomFieldValueInput = {
	uuid: string;
	value: string;
};

/** CustomerAccountType. */
export type BillcomCustomerAccountTypeRequestInput =
	| 'NONE'
	| 'BUSINESS'
	| 'PERSON';

/** Customer contact. */
export type BillcomCustomerContactInput = {
	/** First name */
	firstName?: string;
	/** Last name */
	lastName?: string;
};

/** Payment disbursement information. */
export type BillcomDisbursementInput = {
	amount?: number;
	currency?: string;
	arrivesByDate?: string;
	disbursementAccount?: BillcomDisbursementAccountInput;
};

/** Disbursement account details. */
export type BillcomDisbursementAccountInput = {
	type?: string;
	accountNumber?: string;
};

/** The subset of BudgetShareFundsType options that users are allowed to use for updates/creates. (Other options are read-only.) */
export type BillcomEditBudgetShareFundsTypeInput =
	| 'DO_NOT_SHARE'
	| 'SHARE_MANUALLY';

/** DTO for exchange rate request. */
export type BillcomExchangeRateRequestDtoInput = {
	/** BILL-generated ID of the international vendor to be paid. The value begins with `009`. */
	vendorId: string;
	/** Payment amount. The amount is in the vendor bill currency. */
	amount: number;
};

/** Payment funding information. */
export type BillcomFundingInput = {
	amount?: number;
	currency?: string;
	fundingAccount?: BillcomWebhooksFundingAccountInput;
};

/** Funding account details in Payments API. */
export type BillcomFundingAccountRequestInput = {
	type: BillcomFundingAccountTypeRequestInput & BillcomJsonValue;
	/** BILL-generated ID of the selected payment funding type. For the `WALLET` type, the `id` is not required. */
	id?: string;
};

/** Funding Account object. */
export type BillcomFundingAccountRequestDtoInput = {
	/** BILL-generated ID of the customer funding account. For a customer bank account, the value begins with `cba`. */
	id: string;
	type: BillcomReceivableFundingAccountTypeRequestDtoInput & BillcomJsonValue;
};

/** Funading account type for Payments API. */
export type BillcomFundingAccountTypeRequestInput =
	| 'BANK_ACCOUNT'
	| 'CARD_ACCOUNT'
	| 'WALLET'
	| 'AP_CARD';

/** Spend \& Expense User role type for creating and updating a user's role. */
export type BillcomInputRoleTypeInput =
	| 'ADMIN'
	| 'AUDITOR'
	| 'BOOKKEEPER'
	| 'MEMBER';

/** Invoice linked to a bill. */
export type BillcomInvoiceInput = {
	/** User-generated invoice number. This value can be your chosen number scheme or bill due date. */
	invoiceNumber: string;
	/** Date when the invoice is sent. This value is in the `yyyy-MM-dd` format. */
	invoiceDate: string;
};

/** DTO for Invoice classifications. */
export type BillcomInvoiceClassificationsDtoInput = {
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	accountingClassId?: string;
	/** BILL-generated ID of the department. The value begins with `0de`. */
	departmentId?: string;
	/** BILL-generated ID of the job. The value begins with `job`. */
	jobId?: string;
	/** BILL-generated ID of the location. The value begins with `loc`. */
	locationId?: string;
};

/** Invoice Create Request Line Item. */
export type BillcomInvoiceCreateLineItemInput = {
	/** Invoice line item description */
	description?: string;
	/** Invoice line item unit price. For an invoice in an international currency (not USD), this value is in the local currency. */
	price?: number;
	/** Invoice line item unit quantity */
	quantity: number;
	classifications?: BillcomInvoiceLineItemClassificationsDtoInput &
		BillcomJsonValue;
	/** Set as true if the invoice line item is taxable */
	taxable?: boolean;
};

/** Customer info for an invoice. */
export type BillcomInvoiceCustomerInput = {
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	id?: string;
	/** Customer name */
	name?: string;
	/** Customer email address */
	email?: string;
	invoiceCurrency?: BillcomCurrencyCodeInput & BillcomJsonValue;
};

/** DTO for Bill Line Item classifications. */
export type BillcomInvoiceLineItemClassificationsDtoInput = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	chartOfAccountId?: string;
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	accountingClassId?: string;
	/** BILL-generated ID of the department. The value begins with `0de`. */
	departmentId?: string;
	/** BILL-generated ID of the job. The value begins with `job`. */
	jobId?: string;
	/** BILL-generated ID of the location. The value begins with `loc`. */
	locationId?: string;
	/** BILL-generated ID of the item. The value begins with `0ii`. */
	itemId?: string;
};

/** Invoice Payment request. */
export type BillcomInvoicePayRequestDtoInput = {
	/** BILL-generated ID of the invoice. The value begins with `00e`. */
	invoiceId: string;
	/** Payment amount. For a payment in an international currency (not USD), this value is in the local currency. */
	amount: number;
};

/** invoice transformed payload. */
export type BillcomInvoicePayloadV1Input = {
	id?: string;
	customerId?: string;
	invoiceNumber?: string;
	archived?: boolean;
	totalAmount?: number;
	dueAmount?: number;
	scheduledAmount?: number;
	creditAmount?: number;
	invoiceDate?: string;
	dueDate?: string;
	createdBy?: string;
	createdTime?: string;
	updatedTime?: string;
	payToChartOfAccountId?: string;
	salesTaxPercentage?: number;
	salesTaxTotal?: number;
	status?: string;
};

/** Record AR payment type. */
export type BillcomInvoicePaymentTypeRequestInput =
	| 'CASH'
	| 'CHECK'
	| 'CREDIT_CARD'
	| 'ACH'
	| 'PAYPAL'
	| 'OTHER'
	| 'WALLET'
	| 'VIRTUAL_CARD';

/** User provided options for sending an email. */
export type BillcomInvoiceProcessingOptionsInput = {
	/** Set as `true` to send an email to the customer */
	sendEmail?: boolean;
};

/** Invoice Recipient object. */
export type BillcomInvoiceRecipientInput = {
	/** Recipient email addresses */
	to: Array<string>;
};

/** Invoice Replace Request Line Item. */
export type BillcomInvoiceReplaceLineItemInput = {
	/** BILL-generated ID of the invoice line item. The value begins with `00f`. */
	id?: string;
	/** Invoice line item description */
	description?: string;
	/** Invoice line item unit price. For an invoice in an international currency (not USD), this value is in the local currency. */
	price?: number;
	/** Invoice line item unit quantity */
	quantity: number;
	classifications?: BillcomInvoiceLineItemClassificationsDtoInput &
		BillcomJsonValue;
	/** Set as true if the invoice line item is taxable */
	taxable?: boolean;
};

/** Invoice replyTo object. */
export type BillcomInvoiceReplyToInput = {
	/** BILL-generated ID of the user sending the invoice. The value begins with `006`. You can retrieve your user ID when you sign in with `/v3/login`. */
	userId: string;
};

/** Schedule properties for a recurring Invoices. */
export type BillcomInvoiceScheduleRequestInput = {
	period?: BillcomPeriodRequestInput & BillcomJsonValue;
	/** Invoice frequency per time `period`. For example, if the time `period` is `MONTHLY` and `frequency` is `3`, an invoice is generated once every 3 months. */
	frequency?: number;
	/** Due date for the next invoice. This value is in the `yyyy-MM-dd` format. */
	nextDueDate?: string;
	/** End date for the recurring invoices schedule. Recurring invoices stop on the `endDate`. This value is in the `yyyy-MM-dd` format. */
	endDate?: string;
	/** Number of days before `nextDueDate` when the next invoice is generated. If the date has occurred in the past for one or more invoices, all those invoices are generated. */
	daysInAdvance?: number;
};

/** Invoice Update Request Line Item. */
export type BillcomInvoiceUpdateLineItemInput = {
	/** BILL-generated ID of the invoice line item. The value begins with `00f`. */
	id: string;
	/** Invoice line item description */
	description?: string;
	/** Invoice line item unit price. For an invoice in an international currency (not USD), this value is in the local currency. */
	price?: number;
	/** Invoice line item unit quantity */
	quantity?: number;
	classifications?: BillcomInvoiceLineItemClassificationsDtoInput &
		BillcomJsonValue;
	/** Set as true if the invoice line item is taxable */
	taxable?: boolean;
};

/** ItemType. */
export type BillcomItemTypeRequestInput =
	| 'UNKNOWN'
	| 'SERVICE'
	| 'INVENTORY'
	| 'NON_INVENTORY'
	| 'PAYMENT'
	| 'DISCOUNT'
	| 'SALES_TAX'
	| 'SUBTOTAL'
	| 'OTHER_CHARGE'
	| 'INVENTORY_ASSEMBLY'
	| 'GROUP'
	| 'SALES_TAX_GROUP'
	| 'FIXED_ASSET'
	| 'CATEGORY'
	| 'EXPENSE';

/** Class for name value pair. */
export type BillcomNameValueInput = {
	/** Name field */
	name?: string;
	/** Value field */
	value?: string;
};

/** Enum for different types of network. */
export type BillcomNetworkTypeInput = 'BILL' | 'RPPS';

/** Organization Account Type. */
export type BillcomOrganizationAccountTypeRequestInput =
	| 'BUSINESS'
	| 'CONTRACTOR'
	| 'EMPLOYEE_OR_INDIVIDUAL'
	| 'OTHER'
	| 'CONSUMER';

/** Bank account defaults. */
export type BillcomOrganizationBankAccountDefaultInput = {
	/** Set as `true` if the bank account is set as default for Accounts Payable operations */
	payables?: boolean;
	/** Set as `true` if the bank account is set as default for Accounts Receivable operations */
	receivables?: boolean;
};

/** User provided options for having the same mailing address as the physical address. */
export type BillcomOrganizationProcessingOptionsInput = {
	/** Set as `true` if the mailing address is the same as the physical address. The default value is `true`. */
	mailingAddressSameAsPhysical?: boolean;
	/** Rule for how ACH transfers are made from the organization funding bank account to vendors. * Set as `true` for an individual ACH transfer for each payment made. * Set as `false` for a single batch ACH transfer for all payments made in a day. The default value is `false`. **Note**: You can set… */
	individualTransferOut?: boolean;
	/** Rule for how ACH transfers are made from customers to the organization funding bank account. * Set as `true` for an individual ACH transfer for each payment received. * Set as `false` for a single batch ACH transfer for all payments received in a day. The default value is `false`. **Note**: You… */
	individualTransferIn?: boolean;
};

/** Payment classifications dto. */
export type BillcomPaymentClassificationsDtoInput = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	chartOfAccountId?: string;
};

/** Vendor payment information. */
export type BillcomPaymentInformationInput = {
	payByType?: string;
	virtualCard?: BillcomWebhooksVirtualCardInput;
	email?: string;
	payeeName?: string;
	lastPaymentDate?: string;
};

/** Common payment information POJO. */
export type BillcomPaymentInformationCommonInput = {
	/** Vendor name for check and electronic payments. This field is overridden when you connect with a vendor in the BILL network. */
	payeeName: string;
	/** Vendor email address for receiving payment information. BILL uses the vendor `email` value when this payment `email` value is not set. */
	email?: string;
};

/** The type Payment information. */
export type BillcomPaymentInformationRequestInput =
	BillcomPaymentInformationCommonInput & {
		bankAccount?: BillcomVendorBankAccountRequestDtoInput & BillcomJsonValue;
		paymentPurpose?: BillcomPaymentPurposeRequestInput & BillcomJsonValue;
	};

/** Common payment information POJO. */
export type BillcomPaymentInformationRequestUpdateInput = {
	/** Vendor name for check and electronic payments */
	payeeName?: string;
	/** Vendor email address for receiving payment information. BILL uses the vendor `email` value when this payment `email` value is not set. */
	email?: string;
	paymentPurpose?: BillcomPaymentPurposeRequestInput & BillcomJsonValue;
};

/** Payload for Payment. */
export type BillcomPaymentPayloadV1Input = {
	id?: string;
	billIds?: Array<string>;
	transactionNumber?: string;
	status?: string;
	createdBy?: string;
	createdTime?: string;
	updatedTime?: string;
	processDate?: string;
	funding?: BillcomFundingInput;
	disbursement?: BillcomDisbursementInput;
	vendor?: BillcomVendorInput;
	billingType?: string;
};

/** Payment purpose code request. */
export type BillcomPaymentPurposeCodeRequestInput = {
	/** Name */
	name: string;
};

/** Payment purpose request. */
export type BillcomPaymentPurposeRequestInput = {
	/** Payment purpose text. This can be any user-defined text. If you set `text`, do not set `code`. */
	text?: string;
	code?: BillcomPaymentPurposeCodeRequestInput & BillcomJsonValue;
};

/** Payment vendor credit request DTO. */
export type BillcomPaymentVendorCreditRequestDtoInput = {
	/** BILL-generated ID of the vendor credit applied to the bill payment. The value begins with `vcr`. */
	id: string;
	/** Credit amount */
	amount: number;
};

/** PeriodIntervalType. */
export type BillcomPeriodIntervalTypeInput =
	| 'NONE'
	| 'DAILY'
	| 'WEEKLY'
	| 'MONTHLY'
	| 'QUARTERLY'
	| 'YEARLY';

/** Period for scheduling a recurring bill. */
export type BillcomPeriodRequestInput =
	| 'DAILY'
	| 'WEEKLY'
	| 'MONTHLY'
	| 'YEARLY'
	| 'NONE';

/** Enum for phone type. */
export type BillcomPhoneTypeInput = 'MOBILE' | 'HOME';

/** User provided options for processing the payments request. */
export type BillcomProcessingOptionsRequestInput = {
	/** Set as `true` to use BILL Pay Faster. This field is required if `requestCheckDeliveryType` is set. See [Payments](https://developer.bill.com/docs/ap-payments) in the Guides section for information about BILL Pay Faster payments. */
	requestPayFaster?: boolean;
	/** * Set as `false` to create a vendor payment for an existing bill. * Set as `true` to create a bill for a vendor payment. If `createBill` is `true`, do not set `billId` in your payment request. */
	createBill?: boolean;
	requestCheckDeliveryType?: BillcomCheckDeliveryTypeRequestInput &
		BillcomJsonValue;
};

/** Receivable funding account type for receivable payment API. */
export type BillcomReceivableFundingAccountTypeRequestDtoInput = 'BANK_ACCOUNT';

/** Record bill pay request dto. */
export type BillcomRecordBillPayRequestDtoInput = {
	/** BILL-generated ID of the bill. The value begins with `00n`. */
	billId: string;
	/** Payment amount */
	amount: number;
	/** Vendor credits applied to the bill payment */
	vendorCredits?: Array<BillcomPaymentVendorCreditRequestDtoInput>;
};

/** Record invoice item dto. */
export type BillcomRecordInvoiceItemRequestDtoInput = {
	/** BILL-generated ID of the invoice. The value begins with `00e`. */
	id: string;
	/** Payment amount. For a payment in an international currency (not USD), this value is in the local currency. **Note**: You cannot overpay an invoice. */
	amount: number;
};

/** Line items that define a bill's overall amount. */
export type BillcomRecurringBillCreateLineItemInput = {
	/** Recurring bill line item amount. For a bill in an international currency (not USD), this value is in the local currency. */
	amount: number;
	/** Recurring bill line item description */
	description?: string;
	/** Recurring bill line item price */
	price?: number;
	/** Recurring bill line item quantity */
	quantity?: number;
	classifications?: BillcomRecurringBillLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** DTO for Bill Line Item classifications. */
export type BillcomRecurringBillLineItemClassificationsDtoInput = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	chartOfAccountId?: string;
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	accountingClassId?: string;
	/** BILL-generated ID of the department. The value begins with `0de`. */
	departmentId?: string;
	/** BILL-generated ID of the employee. The value begins with `emp`. */
	employeeId?: string;
	/** BILL-generated ID of the job. The value begins with `job`. */
	jobId?: string;
	/** BILL-generated ID of the location. The value begins with `loc`. */
	locationId?: string;
	/** BILL-generated ID of the item. The value begins with `0ii`. */
	itemId?: string;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId?: string;
};

/** Payment info for a recurring bill. */
export type BillcomRecurringBillPaymentInformationInput = {
	/** BILL-generated ID of the bank account used to pay each bill. The value begins with `bac`. */
	bankAccountId?: string;
	/** BILL-generated ID of the card account used to pay each bill. The value begins with `cat`. */
	cardAccountId?: string;
};

/** User provided options for processing the recurring payment. */
export type BillcomRecurringBillProcessingOptionsInput = {
	/** Set as `true` to enable auto-payment for each bill */
	autoPayment?: boolean;
};

/** Line items that define a bill's overall amount. */
export type BillcomRecurringBillReplaceLineItemInput = {
	/** BILL-generated ID of the recurring bill line item. The value begins with `tli`. */
	id?: string;
	/** Recurring bill line item amount. For a bill in an international currency (not USD), this value is in the local currency. */
	amount: number;
	/** Recurring bill line item description */
	description?: string;
	/** Recurring bill line item price */
	price?: number;
	/** Recurring bill line item quantity */
	quantity?: number;
	classifications?: BillcomRecurringBillLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** Line items that define a bill's overall amount. */
export type BillcomRecurringBillUpdateLineItemInput = {
	/** BILL-generated ID of the recurring bill line item. The value begins with `tli`. */
	id: string;
	/** Recurring bill line item amount. For a bill in an international currency (not USD), this value is in the local currency. */
	amount?: number;
	/** Recurring bill line item description */
	description?: string;
	/** Recurring bill line item unit price */
	price?: number;
	/** Recurring bill line item quantity */
	quantity?: number;
	classifications?: BillcomRecurringBillLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** DTO for Recurring Invoice Line Item classifications. */
export type BillcomRecurringInvoiceLineItemClassificationsDtoInput = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	chartOfAccountId?: string;
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	accountingClassId?: string;
	/** BILL-generated ID of the department. The value begins with `0de`. */
	departmentId?: string;
	/** BILL-generated ID of the job. The value begins with `job`. */
	jobId?: string;
	/** BILL-generated ID of the location. The value begins with `loc`. */
	locationId?: string;
	/** BILL-generated ID of the item. The value begins with `0ii`. */
	itemId?: string;
};

/** Recurring Invoice Create Request Line Item. */
export type BillcomRecurringInvoiceLineItemDtoInput = {
	/** Recurring invoice line item amount. For a recurring invoice in an international currency (not USD), this value is in the local currency. */
	amount?: number;
	/** Recurring invoice line item description */
	description?: string;
	/** Recurring invoice line item unit price. For a recurring invoice in an international currency (not USD), this value is in the local currency. */
	price?: number;
	/** Recurring invoice line item unit quantity */
	quantity?: number;
	classifications?: BillcomRecurringInvoiceLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** Replace RecurringInvoice line item request Dto. */
export type BillcomRecurringInvoiceReplaceLineItemInput = {
	/** BILL-generated ID of the recurring invoice line item. The value begins with `ril`. */
	id?: string;
	/** Recurring invoice line item amount. For a recurring invoice in an international currency (not USD), this value is in the local currency. */
	amount?: number;
	/** Recurring invoice line item description */
	description?: string;
	/** Recurring invoice line item unit price. For a recurring invoice in an international currency (not USD), this value is in the local currency. */
	price?: number;
	/** Recurring invoice line item unit quantity */
	quantity?: number;
	classifications?: BillcomRecurringInvoiceLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** Line items that define a recurring invoice overall amount. */
export type BillcomRecurringInvoiceUpdateLineItemDtoInput = {
	/** BILL-generated ID of the recurring invoice line item. The value begins with `ril`. */
	id: string;
	/** Recurring invoice line item amount. For a recurring invoice in an international currency (not USD), this value is in the local currency. */
	amount?: number;
	/** Recurring invoice line item description */
	description?: string;
	/** Recurring invoice line item unit price. For a recurring invoice in an international currency (not USD), this value is in the local currency. */
	price?: number;
	/** Recurring invoice line item unit quantity */
	quantity?: number;
	classifications?: BillcomRecurringInvoiceLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** Enum representing the type of action to take on a reimbursement. */
export type BillcomReimbursementActionTypeInput = 'APPROVE' | 'DENY';

/** Spend reimbursement transformed payload. */
export type BillcomReimbursementPayloadV1Input = {
	uuid?: string;
	note?: string;
	merchantName?: string;
	amount?: number;
	status?: BillcomWebhooksReimbursementStatusInput;
	fulfillmentType?: BillcomWebhooksFulfillmentTypeInput;
	budgetUuid?: string;
	companyUuid?: string;
	userUuid?: string;
	occurredTime?: string;
	updatedTime?: string;
	retiredTime?: string;
	submittedTime?: string;
};

/** Add a reimbursement receipt */
export type BillcomReimbursementReceiptRequestDtoInput = {
	/** Uploaded receipt URL */
	url: string;
	/** Receipt file name */
	filename: string;
};

/** Credit Memo Replace Request Line Item. */
export type BillcomReplaceCreditMemoLineItemDtoInput = {
	/** BILL-generated ID of the credit memo line item. The value begins with `cci`. */
	id?: string;
	/** Credit memo line item description */
	description?: string;
	/** Credit memo line item unit price. For a credit memo in an international currency (not USD), this value is in the local currency. */
	price?: number;
	/** Credit memo line item unit quantity */
	quantity?: number;
	/** Credit memo line item rate percent. Use `ratePercent` to apply a discount or markup in your credit memo. BILL applies the discount to the sum of the `amount` values of all the line items above the `ratePercent` line item. **Note**: Use a separate line item to set a `ratePercent` for the credit… */
	ratePercent?: number;
	/** Set as `true` if the credit memo line item is taxable */
	taxable?: boolean;
	classifications?: BillcomInvoiceLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** Replace CreditMemo request Dto. */
export type BillcomReplaceCreditMemoWithIdRequestDtoInput = {
	/** BILL-generated ID of the credit memo. The value begins with `ccr`. */
	id: string;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId: string;
	/** User-generated credit memo number. This value can be in your chosen number scheme. */
	referenceNumber: string;
	/** Credit memo issued date. This value is in the `yyyy-MM-dd` format. */
	creditDate: string;
	/** Credit memo description */
	description?: string;
	/** BILL-generated ID of the `SALES_TAX` item. The value begins with `0ii`. The tax rate is applied to all the credit memo line items set as taxable. You can set up a `SALES_TAX` percentage item with `POST /v3/classifications/items`. */
	salesTaxItemId?: string;
	/** BILL-generated ID of the chart of accounts used when the credit memo is applied to an invoice payment. The value begins with `0ca`. */
	payToChartOfAccountId?: string;
	/** BILL-generated ID of the bank account used when the credit memo is applied to an invoice payment. The value begins with `bac`. **Note**: You can set only one of `payToChartOfAccountId` or `payToBankAccountId`. */
	payToBankAccountId?: string;
	classifications?: BillcomInvoiceClassificationsDtoInput & BillcomJsonValue;
	/** Credit memo line item information */
	creditMemoLineItems: Array<BillcomReplaceCreditMemoLineItemDtoInput>;
};

/** Vendor Credit Replace Request Line Item. */
export type BillcomReplaceVendorCreditLineItemDtoInput = {
	/** BILL-generated ID of the vendor credit line item. The value begins with `vci`. */
	id?: string;
	/** Vendor credit line item description */
	description?: string;
	/** Vendor credit line item amount. For a vendor credit in an international currency (not USD), this value is in the local currency. */
	amount: number;
	classifications?: BillcomVendorCreditLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** Replace VendorCredit request Dto. */
export type BillcomReplaceVendorCreditWithIdRequestDtoInput = {
	/** BILL-generated ID of the vendor credit. The value begins with `vcr`. */
	id: string;
	/** BILL-generated ID of the vendor. The value begins with `009`. */
	vendorId: string;
	/** User-generated vendor credit number. This value can be in your chosen number scheme. */
	referenceNumber: string;
	/** Vendor credit issued date. This value is in the `yyyy-MM-dd` format. */
	creditDate: string;
	/** Vendor credit description */
	description?: string;
	/** BILL-generated ID of the chart of accounts used when the vendor credit is applied to a bill payment. The value begins with `0ca`. */
	applyToChartOfAccountId?: string;
	/** BILL-generated ID of the bank account used when the vendor credit is applied to a bill payment. The value begins with `bac`. **Note**: You can set only one of `applyToChartOfAccountId` or `applyToBankAccountId`. */
	applyToBankAccountId?: string;
	/** Vendor credit line item information */
	vendorCreditLineItems: Array<BillcomReplaceVendorCreditLineItemDtoInput>;
};

/** Payload for Risk Verification. */
export type BillcomRiskVerificationPayloadV1Input = {
	decision?: string;
};

/** Dto for additional information needed when sending invite to organization in Rpps network. */
export type BillcomRppsInformationInput = {
	/** Your billing statement account number with the verified national vendor organization. This value must match the vendor `accountNumber` set while creating or updating a vendor. */
	accountNumber: string;
	/** BILL-generated ID of the billing address for the verified national vendor organization. The value begins with `0ra`. Each address is identified by a unique ID. */
	addressId?: string;
};

/** Keys for approval rules. */
export type BillcomRuleKeyCreateDtoInput =
	| 'BILL_AMOUNT'
	| 'BILL_LINE_ITEM_AMOUNT'
	| 'CHART_OF_ACCOUNT_ID'
	| 'VENDOR_ID';

/** Operators for approval rules. */
export type BillcomRuleOperatorCreateDtoInput = 'lt' | 'gte' | 'in';

/** Schedule properties for a recurring bill. */
export type BillcomScheduleRequestInput = {
	period?: BillcomPeriodRequestInput & BillcomJsonValue;
	/** Bill frequency per time `period`. For example, if the time `period` is `MONTHLY` and `frequency` is `3`, a bill is generated once every 3 months. */
	frequency?: number;
	/** Due date for the next bill. This value is in the `yyyy-MM-dd` format. */
	nextDueDate?: string;
	/** End date for the recurring bills schedule. Recurring bills stop on the `endDate`. This value is in the `yyyy-MM-dd` format. */
	endDate?: string;
	/** Number of days before `nextDueDate` when the next bill is generated. If the date has occurred in the past for one or more bills, all those bills are generated. */
	daysInAdvance?: number;
};

/** Network name. You can search in one or both networks. * Select `BILL` for BILL Network * Select `RPPS` for verified national vendor network * Select `ALL` for both networks */
export type BillcomScopeTypeInput = 'BILL' | 'RPPS' | 'ALL';

/** Subscription events information. */
export type BillcomSubscriptionEventDtoInput = {
	/** Event type */
	type: string;
	/** Event type version */
	version: string;
};

/** Subscription status information. */
export type BillcomSubscriptionStatusDtoInput = {
	/** Set as `true` if the subscription is enabled. When you create a new subscription, this value is set as `true` by default. */
	enabled?: boolean;
	/** Reason for changing the subscription status. This field is used by BILL for informing you when the `enabled` field is set as `false`. */
	reason?: string;
};

/** The enum Tax id type enum. */
export type BillcomTaxIdTypeRequestInput = 'EIN' | 'SSN';

/** Enum representing the action type for 3D Secure (3DS) transactions. */
export type BillcomThreeDsActionTypeInput = 'ACCEPT' | 'REJECT';

/** 3ds challenge transformed payload. */
export type BillcomThreeDsChallengePayloadV1Input = {
	merchantName?: string;
	merchantCategoryCode?: string;
	acsTransactionId?: string;
	userUuid?: string;
	occurredTime?: string;
	amount?: number;
	cardUuid?: string;
	companyUuid?: string;
	currencyCode?: string;
};

/** Spend Transaction transformed payload. */
export type BillcomTransactionPayloadV1Input = {
	uuid?: string;
	fees?: number;
	foreignExchangeFee?: number;
	transactionType?: BillcomWebhooksTransactionTypeInput;
	parentTransactionUuid?: string;
	userUuid?: string;
	rawMerchantName?: string;
	merchantName?: string;
	budgetUuid?: string;
	originalAuthTransactionUuid?: string;
	occurredTime?: string;
	updatedTime?: string;
	authorizedTime?: string;
	complete?: boolean;
	customFields?: Array<BillcomCustomFieldInput>;
	currencyData?: BillcomWebhooksCurrencyDataInput;
	amount?: number;
	receiptStatus?: BillcomWebhooksReceiptStatusTypeInput;
	cardUuid?: string;
	companyUuid?: string;
	merchantCategoryCode?: string;
	declineReason?: string;
	declineInternalReasonCode?: string;
};

/** Update account request Dto. */
export type BillcomUpdateAccountRequestInput = {
	type?: BillcomChartOfAccountsTypeRequestInput & BillcomJsonValue;
	/** Number */
	number?: string;
};

/** Update ClassificationAccountingClass request Dto. */
export type BillcomUpdateClassificationAccountingClassWithIdRequestDtoInput = {
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	id: string;
	/** Accounting class name */
	name?: string;
	/** Accounting class short name */
	shortName?: string;
	/** Accounting class description */
	description?: string;
	/** BILL-generated ID of the parent accounting class. You can set this field if this accounting class is a child object. */
	parentId?: string;
};

/** Update ClassificationChartOfAccounts with id request Dto. */
export type BillcomUpdateClassificationChartOfAccountsWithIdRequestDtoInput = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	id: string;
	/** Chart of accounts name */
	name?: string;
	/** Chart of accounts description */
	description?: string;
	/** BILL-generated ID of the parent chart of accounts. You can set this field if this chart of accounts is a child object. */
	parentId?: string;
	account?: BillcomUpdateAccountRequestInput & BillcomJsonValue;
};

/** Update ClassificationDepartment with id request Dto. */
export type BillcomUpdateClassificationDepartmentWithIdRequestDtoInput = {
	/** BILL-generated ID of the department. The value begins with `dep`. */
	id: string;
	/** Department name */
	name?: string;
	/** Department short name */
	shortName?: string;
	/** Department description */
	description?: string;
	/** BILL-generated ID of the parent department. You can set this field if this department is a child object. */
	parentId?: string;
};

/** Update ClassificationEmployee with id request Dto. */
export type BillcomUpdateClassificationEmployeeWithIdRequestDtoInput = {
	/** BILL-generated ID of the employee. The value begins with `emp`. */
	id: string;
	/** Employee first name */
	firstName?: string;
	/** Employee last name */
	lastName?: string;
	/** Employee short name */
	shortName?: string;
	/** BILL-generated ID of the parent employee. You can set this field if this employee is a child object. */
	parentId?: string;
};

/** Update ClassificationItem request Dto. */
export type BillcomUpdateClassificationItemWithIdRequestDtoInput = {
	/** BILL-generated ID of the item. The value begins with `0ii`. */
	id: string;
	type?: BillcomItemTypeRequestInput & BillcomJsonValue;
	/** Item short name */
	shortName?: string;
	/** Item name */
	name?: string;
	/** Item description */
	description?: string;
	/** BILL-generated ID of the parent item. You can set this field if this item is a child object. */
	parentId?: string;
	/** Item price */
	price?: number;
	/** BILL-generated ID of the chart of accounts for the item when it is used for bills or purchases in your accounting system. The value begins with `0ca`. */
	expenseChartOfAccountId?: string;
	/** Item description when it is used for bills or purchases in your accounting system */
	purchaseDescription?: string;
	/** Item purchase cost set in your accounting system */
	purchaseCost?: number;
	/** BILL-generated ID of the chart of accounts for the item. The value begins with `0ca`. */
	chartOfAccountId?: string;
	/** Set as `true` if the item is taxable */
	taxable?: boolean;
	/** Item tax percentage. You can set this field for a set of item `type` values. * `DISCOUNT` * `SALES_TAX` * `OTHER_CHARGE` */
	percentage?: number;
};

/** Update ClassificationJob with id request Dto. */
export type BillcomUpdateClassificationJobWithIdRequestDtoInput = {
	/** BILL-generated ID of the job. The value begins with `job`. */
	id: string;
	/** Job name */
	name?: string;
	/** Job short name */
	shortName?: string;
	/** Job description */
	description?: string;
	/** BILL-generated ID of the parent job. You can set this field if this job is a child object. */
	parentId?: string;
};

/** Update ClassificationLocation request Dto. */
export type BillcomUpdateClassificationLocationWithIdRequestDtoInput = {
	/** BILL-generated ID of the location. The value begins with `loc`. */
	id: string;
	/** Location name */
	name?: string;
	/** Location short name */
	shortName?: string;
	/** Location description */
	description?: string;
	/** BILL-generated ID of the parent location. You can set this field if this location is a child object. */
	parentId?: string;
};

/** Credit Memo Create Request Line Item. */
export type BillcomUpdateCreditMemoLineItemDtoInput = {
	/** BILL-generated ID of the credit memo line item. The value begins with `cci`. */
	id: string;
	/** Credit memo line item description */
	description?: string;
	/** Credit Memo line item unit price. For a Credit memo in an international currency (not USD), this value is in the local currency. */
	price?: number;
	/** Credit memo line item unit quantity */
	quantity?: number;
	/** Credit memo line item rate percent. Use `ratePercent` to apply a discount or markup in your credit memo. BILL applies the discount to the sum of the `amount` values of all the line items above the `ratePercent` line item. **Note**: Use a separate line item to set a `ratePercent` for the credit… */
	ratePercent?: number;
	/** Set as `true` if the credit memo line item is taxable */
	taxable?: boolean;
	classifications?: BillcomInvoiceLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** Update CreditMemo with id request Dto. */
export type BillcomUpdateCreditMemoWithIdRequestDtoInput = {
	/** BILL-generated ID of the credit memo. The value begins with `ccr`. */
	id: string;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId?: string;
	/** User-generated credit memo number. This value can be in your chosen number scheme. */
	referenceNumber?: string;
	/** Credit memo issued date. This value is in the `yyyy-MM-dd` format. */
	creditDate?: string;
	/** Credit memo description */
	description?: string;
	/** BILL-generated ID of the `SALES_TAX` item. The value begins with `0ii`. The tax rate is applied to all the credit memo line items set as taxable. You can set up a `SALES_TAX` percentage item with `POST /v3/classifications/items`. */
	salesTaxItemId?: string;
	/** BILL-generated ID of the chart of accounts used when the credit memo is applied to an invoice payment. The value begins with `0ca`. */
	payToChartOfAccountId?: string;
	/** BILL-generated ID of the bank account used when the credit memo is applied to an invoice payment. The value begins with `bac`. **Note**: You can set only one of `payToChartOfAccountId` or `payToBankAccountId`. */
	payToBankAccountId?: string;
	classifications?: BillcomInvoiceClassificationsDtoInput & BillcomJsonValue;
	/** Credit memo line item information */
	creditMemoLineItems?: Array<BillcomUpdateCreditMemoLineItemDtoInput>;
};

/** Set custom fields in transactions \& reimbursements. */
export type BillcomUpdateCustomFieldDtoInput = {
	/** BILL-generated ID or UUID of the custom field */
	customFieldId: string;
	/** List of selected custom field values. Set the custom field value ID or UUID values. **Note**: Clear the `selectedValues` array to clear all the custom field selected values. */
	selectedValues?: Array<string>;
	/** Updated custom field note. **Note**: This field is available only for custom fields with `type` set as `NOTE`. */
	note?: string;
};

/** Vendor Credit Create Request Line Item. */
export type BillcomUpdateVendorCreditLineItemDtoInput = {
	/** BILL-generated ID of the vendor credit line item. The value begins with `vci`. */
	id: string;
	/** Vendor credit line item description */
	description?: string;
	/** Vendor credit line item amount. For a vendor credit in an international currency (not USD), this value is in the local currency. */
	amount?: number;
	classifications?: BillcomVendorCreditLineItemClassificationsDtoInput &
		BillcomJsonValue;
};

/** Update VendorCredit with id request Dto. */
export type BillcomUpdateVendorCreditWithIdRequestDtoInput = {
	/** BILL-generated ID of the vendor credit. The value begins with `vcr`. */
	id: string;
	/** BILL-generated ID of the vendor. The value begins with `009`. */
	vendorId?: string;
	/** User-generated vendor credit number. This value can be in your chosen number scheme. */
	referenceNumber?: string;
	/** Vendor credit issued date. This value is in the `yyyy-MM-dd` format. */
	creditDate?: string;
	/** Vendor credit description */
	description?: string;
	/** BILL-generated ID of the chart of accounts used when the vendor credit is applied to a bill payment. The value begins with `0ca`. */
	applyToChartOfAccountId?: string;
	/** BILL-generated ID of the bank account used when the vendor credit is applied to a bill payment. The value begins with `bac`. **Note**: You can set only one of `applyToChartOfAccountId` or `applyToBankAccountId`. */
	applyToBankAccountId?: string;
	/** Vendor credit line item information */
	vendorCreditLineItems?: Array<BillcomUpdateVendorCreditLineItemDtoInput>;
};

/** Delete card reason */
export type BillcomUserDeletedReasonTypeInput =
	| 'CANCELLED'
	| 'LOST'
	| 'STOLEN'
	| 'MISPLACED';

/** Vendor information. */
export type BillcomVendorInput = {
	id?: string;
	name?: string;
};

/** Vendor bank account details */
export type BillcomVendorBankAccountRequestDtoInput = {
	/** Vendor bank account name */
	nameOnAccount?: string;
	/** Vendor bank account number. This field is required for enabling electronic payments to vendors. See [Create an international vendor](https://developer.bill.com/docs/creating-an-international-vendor) for more information on how to set up vendor payment information for an international (not US)… */
	accountNumber: string;
	/** Vendor bank routing number. This field is required for enabling electronic payments to vendors. This field is empty for an IBAN `accountNumber`. See [Create an international vendor](https://developer.bill.com/docs/creating-an-international-vendor) for more information on how to set up vendor… */
	routingNumber?: string;
	type?: BillcomBankAccountTypeInput & BillcomJsonValue;
	ownerType?: BillcomBankAccountOwnerTypeInput & BillcomJsonValue;
	/** International bank account regulatory information. The `name` and `value` fields are required for each required bank account regulatory field. See [Create an international vendor](https://developer.bill.com/docs/creating-an-international-vendor) for more information on how to set `regulatoryFields`. */
	regulatoryFields?: Array<BillcomNameValueInput>;
	paymentCurrency?: BillcomCurrencyCodeInput & BillcomJsonValue;
};

/** DTO for Bill Line Item classifications. */
export type BillcomVendorCreditLineItemClassificationsDtoInput = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	chartOfAccountId?: string;
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	accountingClassId?: string;
	/** BILL-generated ID of the department. The value begins with `0de`. */
	departmentId?: string;
	/** BILL-generated ID of the job. The value begins with `job`. */
	jobId?: string;
	/** BILL-generated ID of the location. The value begins with `loc`. */
	locationId?: string;
	/** BILL-generated ID of the item. The value begins with `0ii`. */
	itemId?: string;
	/** BILL-generated ID of the employee. The value begins with `emp`. */
	employeeId?: string;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId?: string;
};

/** Vendor transformed payload. */
export type BillcomVendorPayloadV1Input = {
	id?: string;
	name?: string;
	shortName?: string;
	archived?: boolean;
	paymentNetworkId?: string;
	rppsId?: string;
	networkStatus?: string;
	address?: BillcomWebhooksAddressInput;
	paymentInformation?: BillcomPaymentInformationInput;
	createdTime?: string;
	updatedTime?: string;
	accountNumber?: string;
	email?: string;
	phone?: string;
	recurringPayments?: boolean;
	billCurrency?: string;
	autoPay?: BillcomAutoPayInput;
	balance?: BillcomWebhooksBalanceInput;
	additionalInfo?: BillcomAdditionalInfoInput;
};

/** Create a US vendor */
export type BillcomVendorRequestDtoInput = {
	/** Vendor name */
	name: string;
	/** Vendor short name */
	shortName?: string;
	/** User account number set by the vendor. Set this field as the billing statement account number for vendor services such as utility or credit card bills. When you pay the vendor, this value appears on the check memo or electronic payment record. */
	accountNumber?: string;
	accountType?: BillcomAccountTypeRequestInput & BillcomJsonValue;
	/** Vendor email address */
	email?: string;
	/** Vendor phone number */
	phone?: string;
	address: BillcomAddressInput & BillcomJsonValue;
	paymentInformation?: BillcomPaymentInformationRequestInput & BillcomJsonValue;
	additionalInfo?: BillcomAdditionalInfoRequestInput & BillcomJsonValue;
	billCurrency?: BillcomCurrencyCodeInput & BillcomJsonValue;
	autoPay?: BillcomAutoPayDtoInput & BillcomJsonValue;
};

/** Void type request enum. */
export type BillcomVoidTypeRequestInput =
	| 'VOID_AND_CREDIT'
	| 'VOID_AND_REISSUE';

/** Vendor address information. */
export type BillcomWebhooksAddressInput = {
	line1?: string;
	line2?: string;
	city?: string;
	stateOrProvince?: string;
	zipOrPostalCode?: string;
	country?: string;
};

/** Vendor account balance information. */
export type BillcomWebhooksBalanceInput = {
	amount?: number;
	lastUpdatedDate?: string;
};

/** General ledger classifications information for the bill. */
export type BillcomWebhooksBillClassificationsDtoInput = {
	chartOfAccountId?: string;
	accountingClassId?: string;
	departmentId?: string;
	locationId?: string;
};

/** Card expiration month and year. */
export type BillcomWebhooksCardAccountExpirationInput = {
	year?: string;
	month?: string;
};

/** CurrencyData class for Spend \& Expense Transactions. */
export type BillcomWebhooksCurrencyDataInput = {
	exchangeRate?: number;
	exponent?: number;
	originalCurrencyAmount?: string;
	originalCurrencyCode?: string;
	symbol?: string;
};

/** Enum for fulfillment type. */
export type BillcomWebhooksFulfillmentTypeInput =
	| 'PAYROLL'
	| 'ACH'
	| 'UNSPECIFIED';

/** Funding account details. */
export type BillcomWebhooksFundingAccountInput = {
	id?: string;
	type?: string;
	name?: string;
	accountNumber?: string;
	last4?: string;
};

/** Invoice information. */
export type BillcomWebhooksInvoiceInput = {
	invoiceNumber?: string;
	invoiceDate?: string;
};

/** ReceiptStatusType enum for Spend \& Expense Transactions. */
export type BillcomWebhooksReceiptStatusTypeInput =
	| 'VALIDATED'
	| 'NOT_VALIDATED'
	| 'ATTACHED'
	| 'MISSING'
	| 'NOT_REQUIRED'
	| 'NOT_ATTACHED'
	| 'UNSPECIFIED';

/** Enum for reimbursement status. */
export type BillcomWebhooksReimbursementStatusInput =
	| 'UNSPECIFIED'
	| 'CREATED'
	| 'AWAITING_APPROVAL'
	| 'APPROVAL_UNDONE'
	| 'AWAITING_TIER2_APPROVAL'
	| 'TIER2_APPROVAL_UNDONE'
	| 'APPROVED'
	| 'CANCEL_PAYMENT'
	| 'FUNDING_RECEIVED'
	| 'PAID'
	| 'PAYMENT_FAILED'
	| 'DENIED'
	| 'DENIAL_UNDONE'
	| 'DELETED';

/** TransactionType. */
export type BillcomWebhooksTransactionTypeInput =
	| 'CLEAR'
	| 'DECLINE'
	| 'AUTHORIZATION';

/** Vendor virtual card enrollment information. */
export type BillcomWebhooksVirtualCardInput = {
	status?: string;
	remitEmail?: string;
	enrollDate?: string;
	declineDate?: string;
	alternatePayByType?: string;
};

/** AP Card response DTO. */
export type BillcomAPCardResponseDto = {
	/** BILL-generated ID of the AP Card. The value begins with `dva`. */
	id?: string | null;
	status?: (BillcomAPCardStatus & BillcomJsonValue) | null;
	/** Full name on the AP Card */
	nameOnAccount?: string | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
	/** AP Card available balance */
	balance?: number | null;
	/** AP Card spending limit */
	limit?: number | null;
};

/** AP Card response status. */
export type BillcomAPCardStatus = string;

/** Account response Dto. */
export type BillcomAccountResponse = {
	type?: (BillcomChartOfAccountsTypeResponse & BillcomJsonValue) | null;
	/** Number */
	number?: string | null;
};

/** AccountType. */
export type BillcomAccountTypeResponse = string;

/** Spend \& Expense accounting integration transaction information. */
export type BillcomAccountingIntegrationTransaction = {
	/** BILL-generated ID of the transaction in your accounting system */
	id?: string | null;
	/** Set as `true` if the transaction can be billed to a client or customer */
	billable?: boolean | null;
	/** Unique transaction ID in your accounting system */
	integrationTxId?: string | null;
	/** Current sync status of the transaction with your accounting system */
	syncStatus?: string | null;
	/** Message describing the result of the previous sync attempt */
	syncMessage?: string | null;
	/** Accounting system integration type */
	integrationType?: string | null;
	/** BILL-generated ID of the accounting system integration */
	integrationId?: string | null;
	/** Unique ID of the sync request that processed the transaction */
	syncRequestId?: string | null;
};

/** ACH disbursement dto when the disbursement type is ach. */
export type BillcomAchDisbursement = {
	/** ACH payment sent date */
	sentDate?: string | null;
	/** ACH payment arrives by date */
	arrivesByDate?: string | null;
};

/** Enum representing the actor role for reimbursements in the Spend API. */
export type BillcomActorRole = string;

/** The type Additional info. */
export type BillcomAdditionalInfoResponse = {
	/** Vendor tax ID. This value is required by the IRS for tax purposes. */
	taxId?: string | null;
	taxIdType?: (BillcomTaxIdTypeResponse & BillcomJsonValue) | null;
	/** Set as `true` if the vendor is eligible to receive an IRS form 1099 from the payer */
	track1099?: boolean | null;
	/** Vendor payment lead time in days */
	leadTimeInDays?: number | null;
	/** Set as `true` to combine a bulk payment made to the vendor with `POST /v3/payments/bulk`. The default value is `true`. */
	combinePayments?: boolean | null;
	/** BILL-generated ID of the payment term. Use payment terms to set the number of days that customers have to pay a vendor bill. */
	paymentTermId?: string | null;
	/** Vendor business name. This value is required by the IRS for tax purposes. */
	companyName?: string | null;
};

/** Address information. */
export type BillcomAddressDto = {
	/** Address line 1 */
	line1?: string | null;
	/** Address line 2 */
	line2?: string | null;
	/** City */
	city?: string | null;
	/** State or province */
	stateOrProvince?: string | null;
	/** Zip or postal code */
	zipOrPostalCode?: string | null;
	/** Country */
	country?: string | null;
};

/** Address response. */
export type BillcomAddressResponse = {
	/** Address line 1 */
	line1?: string | null;
	/** Address line 2 */
	line2?: string | null;
	/** Address city */
	city?: string | null;
	/** State or province */
	stateOrProvince?: string | null;
	/** Zip or postal code */
	zipOrPostalCode?: string | null;
	country?: (BillcomCountryCode & BillcomJsonValue) | null;
	/** Country name. */
	countryName?: string | null;
};

/** Get list of organizations response. */
export type BillcomAllOrganizationsResponseDto = {
	/** List of organizations. When a console organization is available in the response, this indicates that the console organization is a parent of the listed organization. */
	organizations?: Array<BillcomOrganizationDto> | null;
	/** List of console organizations */
	consoleOrganizations?: Array<BillcomConsoleOrganization> | null;
};

/** Approver DTO. */
export type BillcomApproverDto = {
	/** BILL-generated ID of the individual user or approval group. * **Individual user**: The value begins with `006`. * **Approval group**: The value begins with `agp`. */
	userId?: string | null;
	status?: (BillcomApproverStatusDto & BillcomJsonValue) | null;
	/** Bill approval order. */
	approverOrder?: number | null;
	/** Status change date and time */
	statusChangedTime?: string | null;
};

/** Groups containing users. */
export type BillcomApproverGroupDto = {
	/** Approval group name */
	groupName?: string | null;
	/** BILL-generated ID of the approval group. The value begins with `agp`. */
	groupId?: string | null;
	/** Approval group user information */
	users?: Array<BillcomGroupUsers> | null;
};

/** Approver status DTO. */
export type BillcomApproverStatusDto = string;

/** Spend \& Expense transactions approver type. */
export type BillcomApproverType = string;

/** User Approvers for a bill approval policy. */
export type BillcomApproverUserDto = {
	/** BILL-generated ID of the user. The value begins with `006`. */
	userId?: string | null;
	/** User full name */
	fullName?: string | null;
};

/** Attachments response. */
export type BillcomAttachmentResponseDto = {
	/** BILL-generated ID of the attachment. The value begins with `att`. */
	id?: string | null;
	/** Attachment name */
	name?: string | null;
	/** Created date and time */
	createdTime?: string | null;
	/** URL for downloading the attachment. Use the URL in a GET request to download the attachment. */
	downloadLink?: string | null;
};

/** Audit trail details response. */
export type BillcomAuditTrailEntry = {
	/** Set as `API` when the create or edit operation is completed with the API */
	source?: string | null;
	/** Operation type (`CREATE` or `EDIT`) */
	type?: string | null;
	/** Created date and time of the audit trail record */
	createdTime?: string | null;
	user?: (BillcomAuditTrailUser & BillcomJsonValue) | null;
	field?: (BillcomAuditTrailField & BillcomJsonValue) | null;
};

/** Field whose change was captured in Audit Trail Entry. */
export type BillcomAuditTrailField = {
	/** Field name */
	name?: string | null;
	value?: (BillcomAuditTrailFieldValue & BillcomJsonValue) | null;
};

/** Previous and current values of the field as captured in Audit Trail Entry. */
export type BillcomAuditTrailFieldValue = {
	/** Previous value */
	previous?: string | null;
	/** Current value */
	current?: string | null;
};

/** User whose action created Audit Trail Entry. */
export type BillcomAuditTrailUser = {
	/** BILL-generated ID of the user. The value begins with `006`. */
	id?: string | null;
	/** Name of the user */
	name?: string | null;
};

/** The type Auto Pay dto. (CONTROLLER) */
export type BillcomAutoPayDto = {
	/** Set as `true` if the vendor auto-pay is enabled */
	enabled?: boolean | null;
	/** BILL-generated ID of the organization bank account used to set up vendor auto-pay. The value begins with `bac`. */
	bankAccountId?: string | null;
	/** BILL-generated ID of the user that set up vendor auto-pay. The value begins with `006`. You can retrieve your user ID when you sign in with `/v3/login`. */
	createdBy?: string | null;
	/** Maximum bill amount for which vendor auto-pay is enabled */
	maxAmount?: number | null;
	/** Number of days before the bill payment due date. For example, if `dueBeforeDueDate` is `3`, BILL submits the vendor payment 3 days before the bill payment due date. */
	daysBeforeDueDate?: number | null;
};

/** The type Balance dto. */
export type BillcomBalance = {
	/** Balance amount to be paid to the vendor */
	amount?: number | null;
	/** Balance amount last updated date and time */
	lastUpdatedDate?: string | null;
};

/** BankAccountOwnerType Enum. */
export type BillcomBankAccountOwnerType = string;

/** Bank account status. */
export type BillcomBankAccountStatus = string;

/** BankAccountType Enum. */
export type BillcomBankAccountType = string;

/** How strongly the bank account is verified. */
export type BillcomBankAccountVerificationLevel = string;

/** Verify a bank account response. */
export type BillcomBankAccountVerifyResponseDto = {
	/** Set as `true` if the bank account is verified */
	verified?: boolean | null;
};

/** Bank Funding option. */
export type BillcomBankFundingOption = BillcomFundingOption & {
	/** BILL-generated ID of the bank account. The value begins with `bac`. */
	id?: string | null;
	/** Bank name */
	name?: string | null;
	/** Estimated bank fees */
	fee?: number | null;
};

/** Bank branch info for a Bank account. */
export type BillcomBankInfo = {
	/** SWIFT code */
	swiftBIC?: string | null;
	/** Branch name */
	branchName?: string | null;
	/** Country ISO code */
	countryISO?: string | null;
	/** National bank code */
	nationalBankCode?: string | null;
	/** Bank institution name */
	institutionName?: string | null;
	/** Primary key */
	primaryKey?: string | null;
	address?: (BillcomAddressDto & BillcomJsonValue) | null;
};

/** Response DTO for bill approval policy. */
export type BillcomBillApprovalPolicyResponseDto = {
	/** BILL-generated ID of the approval policy. The value is in the `{organization_id}-{unique_id}` format. */
	id?: string | null;
	/** Bill approval policy name */
	policyName?: string | null;
	/** Bill approval policy status */
	status?: string | null;
	/** Bill approval policy rules */
	rules?: Array<BillcomBillApprovalPolicyRuleResponseDto> | null;
	approvers?: (BillcomBillApproversDto & BillcomJsonValue) | null;
};

/** Rules for a bill approval policy. */
export type BillcomBillApprovalPolicyRuleResponseDto = {
	key?: (BillcomRuleKeyResponse & BillcomJsonValue) | null;
	op?: (BillcomBillApprovalRuleOperatorResponse & BillcomJsonValue) | null;
	/** Rule values */
	values?: Array<BillcomRuleValueDto> | null;
};

/** Response enum of operators supported for bill policy approval rules. */
export type BillcomBillApprovalRuleOperatorResponse = string;

/** Approval status of a bill response. */
export type BillcomBillApprovalStatusResponse = string;

/** Approvers for a bill approval policy. */
export type BillcomBillApproversDto = {
	/** List of approver users */
	users?: Array<BillcomApproverUserDto> | null;
	/** List of approval groups */
	groups?: Array<BillcomApproverGroupDto> | null;
};

/** DTO for Bill classifications. */
export type BillcomBillClassificationsDto = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	chartOfAccountId?: string | null;
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	accountingClassId?: string | null;
	/** BILL-generated ID of the department. The value begins with `0de`. */
	departmentId?: string | null;
	/** BILL-generated ID of the location. The value begins with `loc`. */
	locationId?: string | null;
	/** BILL-generated ID of the item. The value begins with `0ii`. */
	itemId?: string | null;
};

/** DTO for Bill Line Item classifications. */
export type BillcomBillLineItemClassificationsDto = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	chartOfAccountId?: string | null;
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	accountingClassId?: string | null;
	/** BILL-generated ID of the department. The value begins with `0de`. */
	departmentId?: string | null;
	/** BILL-generated ID of the employee. The value begins with `emp`. */
	employeeId?: string | null;
	/** BILL-generated ID of the job. The value begins with `job`. */
	jobId?: string | null;
	/** BILL-generated ID of the location. The value begins with `loc`. */
	locationId?: string | null;
	/** BILL-generated ID of the item. The value begins with `0ii`. */
	itemId?: string | null;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId?: string | null;
};

/** Details of bill payment. */
export type BillcomBillPayment = {
	/** BILL-generated ID of the bill payment. The value begins with `blp`. */
	id?: string | null;
	/** BILL-generated ID of the bill to be paid. The value begins with `00n`. */
	billId?: string | null;
	/** Payment amount. For a payment in an international currency (not USD), this value is in the local currency. */
	amount?: number | null;
	/** Vendor credits applied to the bill payment */
	vendorCredits?: Array<BillcomPaymentVendorCreditResponseDto> | null;
};

/** A single payment applied to a bill. */
export type BillcomBillPaymentDto = {
	/** BILL-generated ID of the payment. The value begins with `stp`. */
	id?: string | null;
	/** Payment amount applied to the bill */
	amount?: number | null;
	/** Date the payment was processed. The value is in the `yyyy-MM-dd` format. */
	processDate?: string | null;
};

/** Payment Status of a bill. */
export type BillcomBillPaymentStatusDto = string;

/** Bills read response. */
export type BillcomBillReadResponseDto = {
	/** BILL-generated ID of the bill. The value begins with `00n`. */
	id?: string | null;
	/** Set as `true` if the bill is archived */
	archived?: boolean | null;
	recordStatus?: (BillcomBillRecordStatus & BillcomJsonValue) | null;
	/** BILL-generated ID of the vendor. The value begins with `009`. */
	vendorId?: string | null;
	/** Vendor name */
	vendorName?: string | null;
	currency?: (BillcomCurrencyCode & BillcomJsonValue) | null;
	/** Bill total amount. This value is in USD. */
	fundingAmount?: number | null;
	/** Bill total amount, in the bill `currency`. For a bill in an international currency (not USD), this value is in the local currency. */
	amount?: number | null;
	/** Bill paid amount. This value is the sum of all cleared payments and any credit amount applied to the bill. */
	paidAmount?: number | null;
	/** Bill due amount. The value is calculated by subtracting any applied credits (`creditAmount`), scheduled payment (`scheduledAmount`), and cleared payment from the bill `amount`. */
	dueAmount?: number | null;
	/** Bill scheduled amount. The value is set as the vendor payment amount that is pending clearance. */
	scheduledAmount?: number | null;
	/** Credit amount applied to the bill */
	creditAmount?: number | null;
	/** Exchange rate for the bill amount in an international currency (not USD). The BILL exchange rate changes periodically and a different rate may apply at the time of payment. */
	exchangeRate?: number | null;
	/** Bill description */
	description?: string | null;
	/** Bill due date. The value is in the `yyyy-MM-dd` format. */
	dueDate?: string | null;
	paymentTermId?: string | null;
	invoice?: (BillcomInvoice & BillcomJsonValue) | null;
	/** Bill line item information */
	billLineItems?: Array<BillcomBillResponseLineItem> | null;
	/** BILL-generated ID of the chart of accounts for the bill payment. The value begins with `0ca`. */
	payFromChartOfAccountId?: string | null;
	paymentStatus?: (BillcomBillPaymentStatusDto & BillcomJsonValue) | null;
	approvalStatus?:
		| (BillcomBillApprovalStatusResponse & BillcomJsonValue)
		| null;
	/** BILL-generated ID of the user that created the bill. The value begins with `006`. */
	createdBy?: string | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
	classifications?: (BillcomBillClassificationsDto & BillcomJsonValue) | null;
	/** Bill approvers information */
	approvers?: Array<BillcomApproverDto> | null;
	/** Purchase order number linked with the bill */
	purchaseOrderNumber?: string | null;
	/** BILL-generated ID of the recurring bill that generated this bill. The value begins with `btp`. */
	recurringBillId?: string | null;
	/** Payments applied to the bill */
	payments?: Array<BillcomBillPaymentDto> | null;
};

/** Bills read response without approvers. */
export type BillcomBillReadWithoutApproversResponseDto = {
	/** BILL-generated ID of the bill. The value begins with `00n`. */
	id?: string | null;
	recordStatus?: (BillcomBillRecordStatus & BillcomJsonValue) | null;
	/** Set as `true` if the bill is archived */
	archived?: boolean | null;
	/** BILL-generated ID of the vendor. The value begins with `009`. */
	vendorId?: string | null;
	/** Vendor name */
	vendorName?: string | null;
	currency?: (BillcomCurrencyCode & BillcomJsonValue) | null;
	/** Bill total amount. This value is in USD. */
	fundingAmount?: number | null;
	/** Bill total amount, in the bill `currency`. For a bill in an international currency (not USD), this value is in the local currency. */
	amount?: number | null;
	/** Bill paid amount. This value is the sum of all cleared payments and any credit amount applied to the bill. */
	paidAmount?: number | null;
	/** Bill due amount. The value is calculated by subtracting any applied credits (`creditAmount`), scheduled payment (`scheduledAmount`), and cleared payment from the bill `amount`. */
	dueAmount?: number | null;
	/** Bill scheduled amount. The value is set as the vendor payment amount that is pending clearance. */
	scheduledAmount?: number | null;
	/** Credit amount applied to the bill */
	creditAmount?: number | null;
	/** Exchange rate for the bill amount in an international currency (not USD). The BILL exchange rate changes periodically and a different rate may apply at the time of payment. */
	exchangeRate?: number | null;
	/** Bill description */
	description?: string | null;
	/** Bill due date. The value is in the `yyyy-MM-dd` format. */
	dueDate?: string | null;
	paymentTermId?: string | null;
	invoice?: (BillcomInvoice & BillcomJsonValue) | null;
	/** Bill line item information */
	billLineItems?: Array<BillcomBillResponseLineItem> | null;
	/** BILL-generated ID of the chart of accounts for the bill payment. The value begins with `0ca`. */
	payFromChartOfAccountId?: string | null;
	paymentStatus?: (BillcomBillPaymentStatusDto & BillcomJsonValue) | null;
	approvalStatus?:
		| (BillcomBillApprovalStatusResponse & BillcomJsonValue)
		| null;
	/** BILL-generated ID of the user that created the bill. The value begins with `006`. */
	createdBy?: string | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
	classifications?: (BillcomBillClassificationsDto & BillcomJsonValue) | null;
	/** Purchase order number linked with the bill */
	purchaseOrderNumber?: string | null;
	/** BILL-generated ID of the recurring bill that generated this bill. The value begins with `btp`. */
	recurringBillId?: string | null;
};

/** Record status enum for bills. */
export type BillcomBillRecordStatus = string;

/** Bills response. */
export type BillcomBillResponseDto = {
	/** BILL-generated ID of the bill. The value begins with `00n`. */
	id?: string | null;
	/** Set as `true` if the bill is archived */
	archived?: boolean | null;
	/** BILL-generated ID of the vendor. The value begins with `009`. */
	vendorId?: string | null;
	/** Bill total amount. This value is in USD. */
	fundingAmount?: number | null;
	/** Bill total amount. For a bill in an international currency (not USD), this value is in the local currency. */
	amount?: number | null;
	/** Bill paid amount. This value is the sum of all cleared payments and any credit amount applied to the bill. */
	paidAmount?: number | null;
	/** Bill due amount. The value is calculated by subtracting any applied credits (`creditAmount`), scheduled payment (`scheduledAmount`), and cleared payment from the bill `amount`. */
	dueAmount?: number | null;
	/** Bill scheduled amount. The value is set as the vendor payment amount that is pending clearance. */
	scheduledAmount?: number | null;
	/** Credit amount applied to the bill */
	creditAmount?: number | null;
	/** Exchange rate for the bill amount in an international currency (not USD). The BILL exchange rate changes periodically and a different rate may apply at the time of payment. */
	exchangeRate?: number | null;
	/** Bill description */
	description?: string | null;
	/** Bill due date. The value is in the `yyyy-MM-dd` format. */
	dueDate?: string | null;
	paymentTermId?: string | null;
	invoice?: (BillcomInvoice & BillcomJsonValue) | null;
	/** Bill line item information */
	billLineItems?: Array<BillcomBillResponseLineItem> | null;
	/** BILL-generated ID of the chart of accounts for the bill payment. The value begins with `0ca`. */
	payFromChartOfAccountId?: string | null;
	paymentStatus?: (BillcomBillPaymentStatusDto & BillcomJsonValue) | null;
	approvalStatus?:
		| (BillcomBillApprovalStatusResponse & BillcomJsonValue)
		| null;
	/** BILL-generated ID of the user that created the bill. The value begins with `006`. */
	createdBy?: string | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
	classifications?: (BillcomBillClassificationsDto & BillcomJsonValue) | null;
	/** Purchase order number linked with the bill */
	purchaseOrderNumber?: string | null;
	/** BILL-generated ID of the recurring bill that generated this bill. The value begins with `btp`. */
	recurringBillId?: string | null;
	/** Bill approvers information */
	approvers?: Array<BillcomApproverDto> | null;
};

/** Line items that define a bill's overall amount. */
export type BillcomBillResponseLineItem = {
	/** BILL-generated ID of the bill line item. The value begins with `bli`. */
	id?: string | null;
	/** Bill line item amount. For a bill in an international currency (not USD), this value is in the local currency. If you set `amount`, `quantity`, and `price`, BILL uses the `amount` value as the bill line item total amount. */
	amount?: number | null;
	/** Bill line item unit quantity */
	quantity?: number | null;
	/** Bill line item unit price. For a bill in an international currency (not USD), this value is in the local currency. */
	price?: number | null;
	/** Bill line item description */
	description?: string | null;
	classifications?:
		| (BillcomBillLineItemClassificationsDto & BillcomJsonValue)
		| null;
};

/** Bill User Approvals Response Dto. */
export type BillcomBillUserApprovalsResponseDto = {
	/** BILL-generated ID of the bill. The value begins with `00n`. */
	billId?: string | null;
	/** BILL-generated ID of the vendor. The value begins with `009`. */
	vendorId?: string | null;
	/** Bill amount. This value is in USD. */
	amount?: number | null;
	/** Bill due date. The value is in the `yyyy-MM-dd` format. */
	dueDate?: string | null;
};

/** Bills response without approvers. */
export type BillcomBillWithoutApproversResponseDto = {
	/** BILL-generated ID of the bill. The value begins with `00n`. */
	id?: string | null;
	/** Set as `true` if the bill is archived */
	archived?: boolean | null;
	/** BILL-generated ID of the vendor. The value begins with `009`. */
	vendorId?: string | null;
	/** Bill total amount. This value is in USD. */
	fundingAmount?: number | null;
	/** Bill total amount. For a bill in an international currency (not USD), this value is in the local currency. */
	amount?: number | null;
	/** Bill paid amount. This value is the sum of all cleared payments and any credit amount applied to the bill. */
	paidAmount?: number | null;
	/** Bill due amount. The value is calculated by subtracting any applied credits (`creditAmount`), scheduled payment (`scheduledAmount`), and cleared payment from the bill `amount`. */
	dueAmount?: number | null;
	/** Bill scheduled amount. The value is set as the vendor payment amount that is pending clearance. */
	scheduledAmount?: number | null;
	/** Credit amount applied to the bill */
	creditAmount?: number | null;
	/** Exchange rate for the bill amount in an international currency (not USD). The BILL exchange rate changes periodically and a different rate may apply at the time of payment. */
	exchangeRate?: number | null;
	/** Bill description */
	description?: string | null;
	/** Bill due date. The value is in the `yyyy-MM-dd` format. */
	dueDate?: string | null;
	paymentTermId?: string | null;
	invoice?: (BillcomInvoice & BillcomJsonValue) | null;
	/** Bill line item information */
	billLineItems?: Array<BillcomBillResponseLineItem> | null;
	/** BILL-generated ID of the chart of accounts for the bill payment. The value begins with `0ca`. */
	payFromChartOfAccountId?: string | null;
	paymentStatus?: (BillcomBillPaymentStatusDto & BillcomJsonValue) | null;
	approvalStatus?:
		| (BillcomBillApprovalStatusResponse & BillcomJsonValue)
		| null;
	/** BILL-generated ID of the user that created the bill. The value begins with `006`. */
	createdBy?: string | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
	classifications?: (BillcomBillClassificationsDto & BillcomJsonValue) | null;
	/** Purchase order number linked with the bill */
	purchaseOrderNumber?: string | null;
	/** BILL-generated ID of the recurring bill that generated this bill. The value begins with `btp`. */
	recurringBillId?: string | null;
};

/** BillingPeriod response Dto. */
export type BillcomBillingPeriodDto = {
	/** Billing period start date */
	startDate?: string | null;
	/** Billing period end date */
	endDate?: string | null;
};

/** BillingStatementDetailLineItem response Dto. */
export type BillcomBillingStatementDetailLineItemDto = {
	/** Billing invoice line item quantity */
	quantity?: number | null;
	/** Billing invoice line item description */
	description?: string | null;
	/** Billing invoice line item type */
	type?: string | null;
	/** Billing invoice line item amount */
	amount?: number | null;
};

/** BillingStatementDetail response Dto. */
export type BillcomBillingStatementDetailResponseDto = {
	/** BILL-generated ID of the billing statement. The value begins with `0S0`. */
	id?: string | null;
	/** Billing invoice number */
	invoiceNumber?: string | null;
	/** Billing invoice date */
	invoiceDate?: string | null;
	/** Billing invoice description */
	description?: string | null;
	billingPeriod?: (BillcomBillingPeriodDto & BillcomJsonValue) | null;
	paymentStatus?:
		| (BillcomBillingStatementPaymentStatus & BillcomJsonValue)
		| null;
	/** Billing invoice payment date */
	paymentDate?: string | null;
	/** Billing invoice amount */
	amount?: number | null;
	/** Statement details. This includes billing invoice line item information. */
	statementDetails?: Array<BillcomBillingStatementDetailLineItemDto> | null;
	downloadLink?: (BillcomDownloadLinkDto & BillcomJsonValue) | null;
};

/** Enum representing the payment status of a billing statement. */
export type BillcomBillingStatementPaymentStatus = string;

/** BillingStatement response Dto. */
export type BillcomBillingStatementResponseDto = {
	/** BILL-generated ID of the billing statement. The value begins with `0S0`. */
	id?: string | null;
	/** Billing invoice number */
	invoiceNumber?: string | null;
	/** Billing invoice date */
	invoiceDate?: string | null;
	/** Billing invoice description */
	description?: string | null;
	billingPeriod?: (BillcomBillingPeriodDto & BillcomJsonValue) | null;
	paymentStatus?:
		| (BillcomBillingStatementPaymentStatus & BillcomJsonValue)
		| null;
	/** Billing invoice payment date */
	paymentDate?: string | null;
	/** Billing invoice amount */
	amount?: number | null;
};

/** Budget members response. */
export type BillcomBudgetMemberResponseDto = {
	/** BILL-generated ID of the user */
	userId?: string | null;
	/** BILL-generated UUID of the user */
	userUuid?: string | null;
	/** Total amount spent by the user in the current budget period */
	spent?: number | null;
	/** Funds assigned to the user in the current budget period */
	limit?: number | null;
	/** Funds assigned to the user in all future budget periods */
	recurringLimit?: number | null;
	/** Set as `true` if the user receives the `recurringLimit` funds in all future budget periods. */
	recurring?: boolean | null;
	budgetRole?: (BillcomBudgetRoleType & BillcomJsonValue) | null;
	/** User display name */
	name?: string | null;
	/** Set as `true` if the budget member is retired */
	retired?: boolean | null;
	/** Set as `true` if all the budget funds are shared with the user */
	shareBudgetFunds?: boolean | null;
};

/** Class representing a budget's current budget period. */
export type BillcomBudgetPeriodDto = {
	/** Budget period start date */
	startDate?: string | null;
	/** Budget period end date */
	endDate?: string | null;
	/** Budget period spend limit */
	limit?: number | null;
	/** Spend amount allowed above the budget limit before transactions are declined */
	overspendBuffer?: number | null;
	/** Total amount assigned to users and vendor cards */
	assigned?: number | null;
	spent?: (BillcomBudgetPeriodSpentAmountsDto & BillcomJsonValue) | null;
};

/** Class representing spent amounts for a budget period. */
export type BillcomBudgetPeriodSpentAmountsDto = {
	/** Sum of cleared transactions */
	cleared?: number | null;
	/** Sum of pending transactions */
	pending?: number | null;
	/** Sum of all transactions (`cleared + pending`) */
	total?: number | null;
};

/** Budgets response. */
export type BillcomBudgetResponseDto = {
	/** BILL-generated ID of the budget */
	id?: string | null;
	/** BILL-generated UUID of the budget */
	uuid?: string | null;
	/** Budget name */
	name?: string | null;
	/** Budget description */
	description?: string | null;
	/** Set as `true` if the budget is retired */
	retired?: boolean | null;
	/** Budget start date */
	startDate?: string | null;
	/** Budget expiration date */
	expirationDate?: string | null;
	recurringInterval?: (BillcomPeriodIntervalType & BillcomJsonValue) | null;
	/** Timezone in which the budget funds are reset */
	timezone?: string | null;
	/** Set as `true` to automatically add all new users to this budget */
	autoAddUsers?: boolean | null;
	/** Set as `true` if a receipt is required for transactions in the budget */
	receiptRequired?: boolean | null;
	/** Maximum transaction size in the budget. Any single transaction for an amount greater than `maxTxSize` will be declined. */
	maxTxSize?: number | null;
	/** Set as `true` for any budget funds assigned to users and vendor cards to carry over from one budget period to the next. The budget period is set with `recurringInterval`. */
	carryOver?: boolean | null;
	/** Set as `true` if the current budget is set as the default budget for the company */
	default?: boolean | null;
	/** BILL-generated ID of the parent budget */
	parentBudgetId?: string | null;
	/** BILL-generated UUID of the parent budget */
	parentBudgetUuid?: string | null;
	/** Set as `true` if this budget is a budget group. A budget group can be set as a parent of other budgets. */
	budgetGroup?: boolean | null;
	shareFunds?: (BillcomBudgetShareFundsType & BillcomJsonValue) | null;
	/** Spend limit for all future budget periods */
	recurringLimit?: number | null;
	/** Set as `true` for enabling spend amounts over the budget limit */
	limitlessOverspend?: boolean | null;
	/** Spend goal for a limitless budget */
	limitlessGoal?: number | null;
	currentPeriod?: (BillcomBudgetPeriodDto & BillcomJsonValue) | null;
};

/** Options for setting a user's role within a budget. DELETE removes the user from the budget. */
export type BillcomBudgetRoleType = string;

/** BudgetShareFundsType. */
export type BillcomBudgetShareFundsType = string;

/** Bulk payments response. */
export type BillcomBulkPaymentResponseDto = {
	/** List of payments */
	payments?: Array<BillcomPaymentResponseDto> | null;
};

/** Bulk vendor response. */
export type BillcomBulkVendorResponseDto = {
	/** List of vendors */
	vendors?: Array<BillcomVendorResponseDto> | null;
};

/** Business Category. */
export type BillcomBusinessCategoryResponse = string;

/** Card Account Response Default. */
export type BillcomCardAccountDefault = {
	/** Set as `true` if the card account is set as default for Accounts Payable operations */
	payables?: boolean | null;
	/** Set as `true` if the card account is set as default for Accounts Receivable operations */
	receivables?: boolean | null;
	/** Set as `true` if the card account is set as default for funding */
	funding?: boolean | null;
	/** Set as `true` if the card account is set as default for disbursement */
	disbursement?: boolean | null;
};

/** Card Account response Expiration. */
export type BillcomCardAccountExpiration = {
	/** Card expiration year */
	year?: string | null;
	/** Card expiration month */
	month?: string | null;
};

/** Card Account response DTO. */
export type BillcomCardAccountResponseDto = {
	/** BILL-generated ID of the card account. The value begins with `cat`. */
	id?: string | null;
	/** Set as `true` if the card account is archived */
	archived?: boolean | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
	/** BILL-generated ID of the user that created the card account. The value begins with `006`. */
	createdBy?: string | null;
	/** Card issuing bank name */
	issuingBankName?: string | null;
	/** Full name on card account */
	nameOnAccount?: string | null;
	/** Card brand */
	brand?: string | null;
	type?: (BillcomCardAccountType & BillcomJsonValue) | null;
	status?: (BillcomCardAccountStatus & BillcomJsonValue) | null;
	/** Card last four digits */
	last4?: string | null;
	expiration?: (BillcomCardAccountExpiration & BillcomJsonValue) | null;
	default?: (BillcomCardAccountDefault & BillcomJsonValue) | null;
};

/** Card Account response status. */
export type BillcomCardAccountStatus = string;

/** Card Account response type. */
export type BillcomCardAccountType = string;

/** DTO representing card values relevant to the current budget period. */
export type BillcomCardCurrentPeriodDto = {
	/** Card spend limit for the current budget period */
	limit?: number | null;
	/** Amount spent with the card for the current budget period */
	spent?: number | null;
};

/** Card Funding option. */
export type BillcomCardFundingOption = BillcomFundingOption & {
	/** BILL-generated ID of the card account. The value begins with `cat`. */
	id?: string | null;
	/** Card account name */
	name?: string | null;
	/** Card brand */
	brand?: string | null;
	feeInfo?: (BillcomCardFundingOptionFeeInfo & BillcomJsonValue) | null;
};

/** Card funding option fee info. */
export type BillcomCardFundingOptionFeeInfo = {
	/** Card fees amount */
	amount?: number | null;
	/** Card fees rate */
	rate?: number | null;
};

/** Card network of a card program. */
export type BillcomCardNetworkType = string;

/** Card PAN token response. */
export type BillcomCardPanTokenResponseDto = {
	/** PAN JWT token */
	token?: string | null;
};

/** Method used to make a card payment. */
export type BillcomCardPaymentMethod = string;

/** Card payment response. */
export type BillcomCardPaymentResponseDto = {
	/** BILL-generated ID of the card payment */
	id?: string | null;
	status?: (BillcomCardPaymentStatus & BillcomJsonValue) | null;
	/** Date the card payment was submitted */
	submittedDate?: string | null;
	/** Date the card payment was posted. For a `RETURNED` payment, this is the date the payment was returned. This field is null if the payment has not been posted yet. */
	postedDate?: string | null;
	/** Card payment amount */
	amount?: number | null;
	method?: (BillcomCardPaymentMethod & BillcomJsonValue) | null;
	/** Masked number of the account the card payment was made from */
	accountNumber?: string | null;
	network?: (BillcomCardNetworkType & BillcomJsonValue) | null;
};

/** Status of a card payment. */
export type BillcomCardPaymentStatus = string;

/** Funding Account Card Permission response. */
export type BillcomCardPermission = {
	/** This field is set as `true` if you can pay by card */
	payByCard?: boolean | null;
	/** This field is set as `true` if you can add a card account as a payment method */
	fundingEnabled?: boolean | null;
	/** This field is set as `true` if you can pay with an AMEX credit card */
	amexAllowed?: boolean | null;
};

/** Cards response. */
export type BillcomCardResponseDto = {
	/** BILL-generated ID of the card */
	id?: string | null;
	/** BILL-generated UUID of the card */
	uuid?: string | null;
	/** Card name */
	name?: string | null;
	/** BILL-generated ID of the user linked with the card */
	userId?: string | null;
	/** BILL-generated UUID of the user linked with the card */
	userUuid?: string | null;
	/** BILL-generated ID of the budget linked with the card */
	budgetId?: string | null;
	/** BILL-generated UUID of the budget linked with the card */
	budgetUuid?: string | null;
	/** Last four digits of the card number */
	lastFour?: string | null;
	/** BILL-generated card expiration date. The value is in the `MM/YY` format. **Note**: Use the `validThru` value as the expiration date in a card payment. Do not use the `expirationDate` value for this operation. */
	validThru?: string | null;
	/** User-generated card expiration date. This value is in the `yyyy-MM-dd` format. BILL automatically closes the card account on this date. **Note**: Use the `validThru` value as the expiration date in a card payment. Do not use the `expirationDate` value for this operation. */
	expirationDate?: string | null;
	status?: (BillcomCardStatus & BillcomJsonValue) | null;
	deletedReason?: (BillcomDeletedReasonType & BillcomJsonValue) | null;
	type?: (BillcomCardType & BillcomJsonValue) | null;
	/** Set as `true` to share all the budget funds with the card. This option enables the card user to spend from unallocated budget funds when the allocation is empty. */
	shareBudgetFunds?: boolean | null;
	/** Set as `true` to renew the card funds in the next budget period */
	recurring?: boolean | null;
	/** Card spend limit for the all future budget periods */
	recurringLimit?: number | null;
	currentPeriod?: (BillcomCardCurrentPeriodDto & BillcomJsonValue) | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** CardStatus. */
export type BillcomCardStatus = string;

/** CardType. */
export type BillcomCardType = string;

/** The type Charge customer response dto. */
export type BillcomChargeAuthorizationResponseDto = {
	/** Set as `true` if your organization is authorized to charge the customer for invoices */
	authorizedToCharge?: boolean | null;
};

/** Chart of accounts type response. */
export type BillcomChartOfAccountsTypeResponse = string;

/** Enum for Check delivery type. */
export type BillcomCheckDeliveryTypeResponse = string;

/** Check disbursement dto when the disbursement type is check. */
export type BillcomCheckDisbursement = {
	/** Check payment sent date */
	sentDate?: string | null;
	/** Check payment arrives by date */
	arrivesByDate?: string | null;
	/** Check number */
	checkNumber?: number | null;
	/** UPS tracking number for the check. You get a tracking number only for a BILL Pay Faster check payment. */
	trackingInformation?: string | null;
};

/** Check image data response. */
export type BillcomCheckImageDataResponseDto = {
	/** URLs for the check image */
	results?: Array<BillcomDownloadLink> | null;
};

/** Response Dto for bulk classification accounting class. */
export type BillcomClassificationAccountingClassBulkResponseDto = {
	/** List of accounting classes */
	accountingClasses?: Array<BillcomClassificationAccountingClassResponseDto> | null;
};

/** ClassificationAccountingClass response Dto. */
export type BillcomClassificationAccountingClassResponseDto = {
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	id?: string | null;
	/** Accounting class name */
	name?: string | null;
	/** Accounting class short name */
	shortName?: string | null;
	/** Accounting class description */
	description?: string | null;
	/** BILL-generated ID of the parent accounting class. You can set this field if this accounting class is a child object. */
	parentId?: string | null;
	/** Set as `true` if the accounting class is archived */
	archived?: boolean | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Response Dto for bulk classification chart of accounts. */
export type BillcomClassificationChartOfAccountsBulkResponseDto = {
	/** List of chart of accounts */
	chartOfAccounts?: Array<BillcomClassificationChartOfAccountsResponseDto> | null;
};

/** ClassificationChartOfAccounts response Dto. */
export type BillcomClassificationChartOfAccountsResponseDto = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	id?: string | null;
	/** Set as `true` if the chart of accounts is archived */
	archived?: boolean | null;
	/** Chart of accounts name */
	name?: string | null;
	/** Chart of accounts description */
	description?: string | null;
	/** BILL-generated ID of the parent chart of accounts. You can set this field if this chart of accounts is a child object. */
	parentId?: string | null;
	account?: (BillcomAccountResponse & BillcomJsonValue) | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Response Dto for bulk classification department. */
export type BillcomClassificationDepartmentBulkResponseDto = {
	/** List of departments */
	departments?: Array<BillcomClassificationDepartmentResponseDto> | null;
};

/** ClassificationDepartment response Dto. */
export type BillcomClassificationDepartmentResponseDto = {
	/** BILL-generated ID of the department. The value begins with `0de`. */
	id?: string | null;
	/** Department name */
	name?: string | null;
	/** Department short name */
	shortName?: string | null;
	/** Department description */
	description?: string | null;
	/** BILL-generated ID of the parent department. You can set this field if this department is a child object. */
	parentId?: string | null;
	/** Set as `true` if the department is archived */
	archived?: boolean | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Response Dto for bulk classification employee. */
export type BillcomClassificationEmployeeBulkResponseDto = {
	/** List of employees */
	employees?: Array<BillcomClassificationEmployeeResponseDto> | null;
};

/** ClassificationEmployee response Dto. */
export type BillcomClassificationEmployeeResponseDto = {
	/** BILL-generated ID of the employee. The value begins with `emp`. */
	id?: string | null;
	/** Employee first name */
	firstName?: string | null;
	/** Employee last name */
	lastName?: string | null;
	/** Employee short name */
	shortName?: string | null;
	/** BILL-generated ID of the parent employee. You can set this field if this employee is a child object. */
	parentId?: string | null;
	/** Set as `true` if the employee is archived */
	archived?: boolean | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Response Dto for bulk classification item. */
export type BillcomClassificationItemBulkResponseDto = {
	/** List of items */
	items?: Array<BillcomClassificationItemResponseDto> | null;
};

/** CategoryItem response Dto. */
export type BillcomClassificationItemResponseDto = {
	/** BILL-generated ID of the item. The value begins with `0ii`. */
	id?: string | null;
	type?: (BillcomItemTypeResponse & BillcomJsonValue) | null;
	/** Item short name */
	shortName?: string | null;
	/** Item name */
	name?: string | null;
	/** Item description */
	description?: string | null;
	/** Set as `true` if the item is archived */
	archived?: boolean | null;
	/** BILL-generated ID of the parent item. You can set this field if this item is a child object. */
	parentId?: string | null;
	/** Item price */
	price?: number | null;
	/** BILL-generated ID of the chart of accounts for the item when it is used for bills or purchases in your accounting system. The value begins with `0ca`. */
	expenseChartOfAccountId?: string | null;
	/** Item description when it is used for bills or purchases in your accounting system */
	purchaseDescription?: string | null;
	/** Item purchase cost set in your accounting system */
	purchaseCost?: number | null;
	/** BILL-generated ID of the chart of accounts for the item. The value begins with `0ca`. */
	chartOfAccountId?: string | null;
	/** Set as `true` if the item is taxable */
	taxable?: boolean | null;
	/** Item tax percentage */
	percentage?: number | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Response Dto for bulk classification job. */
export type BillcomClassificationJobBulkResponseDto = {
	/** List of jobs */
	jobs?: Array<BillcomClassificationJobResponseDto> | null;
};

/** ClassificationJob response Dto. */
export type BillcomClassificationJobResponseDto = {
	/** BILL-generated ID of the job. The value begins with `job`. */
	id?: string | null;
	/** Job name */
	name?: string | null;
	/** Job short name */
	shortName?: string | null;
	/** Job description */
	description?: string | null;
	/** BILL-generated ID of the parent job. You can set this field if this job is a child object. */
	parentId?: string | null;
	/** Set as `true` if the job is archived */
	archived?: boolean | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Response Dto for bulk classification location. */
export type BillcomClassificationLocationBulkResponseDto = {
	/** List of locations */
	locations?: Array<BillcomClassificationLocationResponseDto> | null;
};

/** ClassificationLocation response Dto. */
export type BillcomClassificationLocationResponseDto = {
	/** BILL-generated ID of the location. The value begins with `loc`. */
	id?: string | null;
	/** Location name */
	name?: string | null;
	/** Location short name */
	shortName?: string | null;
	/** Location description */
	description?: string | null;
	/** BILL-generated ID of the parent location. You can set this field if this location is a child object. */
	parentId?: string | null;
	/** Set as `true` if the location is archived */
	archived?: boolean | null;
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Company owner. */
export type BillcomCompanyOwner = {
	/** Company owner name */
	name?: string | null;
	/** Company owner date of birth. The value is in the `yyyy-MM-dd` format. */
	dateOfBirth?: string | null;
};

/** Completed payment DTO. */
export type BillcomCompletedPaymentDto = {
	/** BILL-generated ID of the bill. The value begins with `00n`. */
	billId?: string | null;
	/** BILL-generated ID of the payment. The value begins with `stp`. */
	paymentId?: string | null;
};

/** Console organization response. */
export type BillcomConsoleOrganization = {
	/** BILL-generated ID of the organization. The value begins with `008`. */
	id?: string | null;
	/** Organization name */
	name?: string | null;
};

/** DTO for convenience fee in invoice responses. */
export type BillcomConvenienceFeeResponseDto = {
	/** Convenience fee percentage */
	percentage?: number | null;
};

export type BillcomCorsairFileOutput = {
	/** The file, base64-encoded. Missing when the file came back as text or contentOmitted is set. */
	contentBase64?: string | null;
	/** The file as text, in place of contentBase64, when it is a UTF-8 text file. */
	text?: string | null;
	/** Media type of the file, for example application/pdf. */
	contentType?: string | null;
	/** Size of the file in bytes. */
	byteLength?: number | null;
	/** The file name BILL keeps for the attachment or document. */
	filename?: string | null;
	/** Set when the content was left out because the file was over the inline limit. */
	contentOmitted?: string | null;
	/** Where the host saved a file too large to return inline (on Corsair, a Files id). */
	fileId?: string | null;
};

/** Enumeration based on the ISO2 country code specification. */
export type BillcomCountryCode = string;

/** Company's Spend \& Expense credit information. */
export type BillcomCreditInfoResponseDto = {
	/** Total credit limit of the company, in dollars. `0.00` if not set. */
	totalCreditLimit?: number | null;
	/** Credit information for each active card network program */
	creditInfo?: Array<BillcomProgramCreditInfoResponseDto> | null;
};

/** Response Dto for bulk credit memo. */
export type BillcomCreditMemoBulkResponseDto = {
	/** List of credit memos */
	creditMemos?: Array<BillcomCreditMemoResponseDto> | null;
};

/** Credit Memo Create Request Line Item. */
export type BillcomCreditMemoLineItemResponseDto = {
	/** BILL-generated ID of the credit memo line item. The value begins with `cci`. */
	id?: string | null;
	/** Credit memo line item description */
	description?: string | null;
	/** Credit memo line item unit price. For a credit memo in an international currency (not USD), this value is in the local currency. */
	price?: number | null;
	/** Credit memo line item unit quantity */
	quantity?: number | null;
	/** Credit memo line item amount */
	amount?: number | null;
	/** Credit memo line item rate percent */
	ratePercent?: number | null;
	/** Set as `true` if the credit memo line item is taxable */
	taxable?: boolean | null;
	classifications?:
		| (BillcomInvoiceLineItemClassificationsDto & BillcomJsonValue)
		| null;
};

/** CreditMemo response Dto. */
export type BillcomCreditMemoResponseDto = {
	/** BILL-generated ID of the credit memo. The value begins with `ccr`. */
	id?: string | null;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId?: string | null;
	/** User-generated credit memo number. This value can be in your chosen number scheme. */
	referenceNumber?: string | null;
	/** Credit memo issued date. This value is in the `yyyy-MM-dd` format. */
	creditDate?: string | null;
	/** Credit memo description */
	description?: string | null;
	/** Set as `true` if the credit memo is archived */
	archived?: boolean | null;
	/** BILL-generated ID of the `SALES_TAX` item. The value begins with `0ii`. The tax rate is applied to all the credit memo line items set as taxable. */
	salesTaxItemId?: string | null;
	/** BILL-generated ID of the chart of accounts used when the credit memo is applied to an invoice payment. The value begins with `0ca`. */
	payToChartOfAccountId?: string | null;
	/** BILL-generated ID of the bank account used when the credit memo is applied to an invoice payment. The value begins with `bac`. */
	payToBankAccountId?: string | null;
	/** Credit memo amount */
	amount?: number | null;
	/** Credit memo amount applied to invoices */
	appliedAmount?: number | null;
	/** Credit memo sales tax amount. The value is set based on `salesTaxItemId`. */
	salesTaxTotal?: number | null;
	/** Credit memo sales tax percentage. The value is set based on `salesTaxItemId`. */
	salesTaxPercentage?: number | null;
	status?: (BillcomCreditStatusDto & BillcomJsonValue) | null;
	/** Credit memo created time */
	createdTime?: string | null;
	/** Credit memo updated time */
	updatedTime?: string | null;
	/** Credit memo line item information */
	creditMemoLineItems?: Array<BillcomCreditMemoLineItemResponseDto> | null;
	classifications?:
		| (BillcomInvoiceClassificationsDto & BillcomJsonValue)
		| null;
};

/** CreditMemo usage Dto. */
export type BillcomCreditMemoUsageDto = {
	/** BILL-generated ID of the invoice to which the credit memo is applied */
	invoiceId?: string | null;
	/** Credit memo amount applied to the invoice */
	amount?: number | null;
};

/** CreditMemo response Dto. */
export type BillcomCreditMemoWithUsageResponseDto = {
	/** BILL-generated ID of the credit memo. The value begins with `ccr`. */
	id?: string | null;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId?: string | null;
	/** User-generated credit memo number. This value can be in your chosen number scheme. */
	referenceNumber?: string | null;
	/** Credit memo issued date. This value is in the `yyyy-MM-dd` format. */
	creditDate?: string | null;
	/** Credit memo description */
	description?: string | null;
	/** Set as `true` if the credit memo is archived */
	archived?: boolean | null;
	/** BILL-generated ID of the `SALES_TAX` item. The value begins with `0ii`. The tax rate is applied to all the credit memo line items set as taxable. */
	salesTaxItemId?: string | null;
	/** BILL-generated ID of the chart of accounts used when the credit memo is applied to an invoice payment. The value begins with `0ca`. */
	payToChartOfAccountId?: string | null;
	/** BILL-generated ID of the bank account used when the credit memo is applied to an invoice payment. The value begins with `bac`. */
	payToBankAccountId?: string | null;
	/** Credit memo amount */
	amount?: number | null;
	/** Credit memo amount applied to invoices */
	appliedAmount?: number | null;
	/** Credit memo sales tax amount. The value is set based on `salesTaxItemId`. */
	salesTaxTotal?: number | null;
	/** Credit memo sales tax percentage. The value is set based on `salesTaxItemId`. */
	salesTaxPercentage?: number | null;
	status?: (BillcomCreditStatusDto & BillcomJsonValue) | null;
	/** Credit memo created time */
	createdTime?: string | null;
	/** Credit memo updated time */
	updatedTime?: string | null;
	/** Credit memo line item information */
	creditMemoLineItems?: Array<BillcomCreditMemoLineItemResponseDto> | null;
	classifications?:
		| (BillcomInvoiceClassificationsDto & BillcomJsonValue)
		| null;
	/** Credit memo usage information */
	usage?: Array<BillcomCreditMemoUsageDto> | null;
};

/** Credit Status DTO. */
export type BillcomCreditStatusDto = string;

/** Enumeration based on the ISO2 country code specification. */
export type BillcomCurrencyCode = string;

/** CurrencyData class for Spend \& Expense Transactions. */
export type BillcomCurrencyData = {
	/** Exchange rate for currency conversion */
	exchangeRate?: number | null;
	/** Number of decimal places in the currency format */
	exponent?: number | null;
	/** Transaction amount in the original currency before conversion */
	originalCurrencyAmount?: string | null;
	/** Three-letter ISO currency code of the original currency */
	originalCurrencyCode?: string | null;
	/** Currency symbol for display purposes (e.g. $, €, £) */
	symbol?: string | null;
};

/** Transaction custom field response. */
export type BillcomCustomFieldDto = {
	/** BILL-generated ID of the custom field */
	id?: string | null;
	/** BILL-generated UUID of the custom field */
	uuid?: string | null;
	/** Custom field name */
	name?: string | null;
	/** Custom field note */
	note?: string | null;
	/** Set as `true` if the custom field is required */
	isRequired?: boolean | null;
	/** List of selected values for this custom field. **NOTE**: In the response, you get up to 20 selected values for a custom field. Use `GET /v3/spend/custom-fields/{customFieldId}/values` to get the complete list of selected values. */
	selectedValues?: Array<BillcomCustomFieldValueDto> | null;
};

/** DTO representing a custom field response. */
export type BillcomCustomFieldResponseDto = {
	/** BILL-generated ID of the custom field */
	id?: string | null;
	/** BILL-generated UUID of the custom field */
	uuid?: string | null;
	/** Custom field name */
	name?: string | null;
	/** Custom field description */
	description?: string | null;
	type?: (BillcomCustomFieldType & BillcomJsonValue) | null;
	/** Set as `true` if the custom field can have multiple selected values */
	multiSelect?: boolean | null;
	/** Set as `true` if the custom field can have custom values */
	allowCustomValues?: boolean | null;
	/** **Deprecated.** Minimum transaction amount where the custom field is required. Read the `TRANSACTION_AMOUNT` condition of the custom field rules instead (`GET /v3/spend/custom-field-rules`). */
	minimumAmountForRequirement?: number | null;
	/** **Deprecated.** Set as `true` if the custom field is required for all budgets. The default value is `false`. Read `visibilityEntries[].required` of the custom field rules instead (`GET /v3/spend/custom-field-rules`). */
	required?: boolean | null;
	/** **Deprecated.** Set as `true` if the custom field applies to all budgets. The default value is `false`. The custom field is global only if a custom field rule with an empty `conditions` list includes it (`GET /v3/spend/custom-field-rules?filters=customFieldId:eq:{customFieldId}`). */
	global?: boolean | null;
	/** Set as `true` if the custom field is retired */
	retired?: boolean | null;
	/** Created date and time */
	createdTime?: string | null;
	/** **Deprecated.** List of BILL-generated ID values of budgets where the custom field is available. Use `selectedBudgetUuids` for the UUID form, and read the `BUDGET` conditions of the custom field rules instead (`GET /v3/spend/custom-field-rules`). */
	selectedBudgetIds?: Array<string> | null;
	/** **Deprecated.** List of BILL-generated UUID values of budgets where the custom field is available. Read the `BUDGET` conditions of the custom field rules instead. */
	selectedBudgetUuids?: Array<string> | null;
	/** **Deprecated.** List of BILL-generated ID values of budgets where the custom field is required. Use `requiredBudgetUuids` for the UUID form, and read the custom field rules instead (`GET /v3/spend/custom-field-rules`). */
	requiredBudgetIds?: Array<string> | null;
	/** **Deprecated.** List of BILL-generated UUID values of budgets where the custom field is required. Read the custom field rules instead. */
	requiredBudgetUuids?: Array<string> | null;
};

/** Custom field rule condition. */
export type BillcomCustomFieldRuleConditionDto = {
	conditionType?:
		| (BillcomCustomFieldRuleConditionType & BillcomJsonValue)
		| null;
	operator?: (BillcomCustomFieldRuleOperator & BillcomJsonValue) | null;
	/** Values to compare against. For `TRANSACTION_AMOUNT`, a single dollar amount with at most 2 decimal places, for example `100.00`. For every other condition type, a list of IDs or UUIDs of the entity the condition is evaluated against. Responses return UUIDs. */
	values?: Array<string> | null;
	/** BILL-generated ID or UUID of the custom field. Required when `conditionType` is `CUSTOM_FIELD` and not allowed for any other condition type. */
	customFieldId?: string | null;
};

/** Enum representing what a custom field rule condition is evaluated against. */
export type BillcomCustomFieldRuleConditionType = string;

/** Enum representing the operator of a custom field rule condition. */
export type BillcomCustomFieldRuleOperator = string;

/** Custom field rules response. */
export type BillcomCustomFieldRuleResponseDto = {
	/** BILL-generated UUID of the custom field rule */
	uuid?: string | null;
	type?: (BillcomCustomFieldRuleType & BillcomJsonValue) | null;
	/** Conditions of the rule. The rule matches only when all conditions match. An empty list matches everything. */
	conditions?: Array<BillcomCustomFieldRuleConditionDto> | null;
	/** Custom fields that the rule shows */
	visibilityEntries?: Array<BillcomCustomFieldRuleVisibilityEntryDto> | null;
	/** Created date and time */
	createdTime?: string | null;
};

/** Enum representing the kind of a custom field rule in the Spend API. */
export type BillcomCustomFieldRuleType = string;

/** Custom field rule visibility entry. */
export type BillcomCustomFieldRuleVisibilityEntryDto = {
	/** Short UUID (`tty_...`), BILL-generated ID, or bare UUID of the custom field that the rule shows */
	customFieldId?: string | null;
	/** Set as `true` if the custom field is required when the rule matches. The default value is `false`. */
	required?: boolean | null;
};

/** Enum representing the custom field kind in the Spend API. */
export type BillcomCustomFieldType = string;

/** Custom field value DTO object representing the custom field value return on Custom fields for transactions and reimbursements. */
export type BillcomCustomFieldValueDto = {
	/** BILL-generated ID of the custom field value */
	id?: string | null;
	/** BILL-generated UUID of the custom field value */
	uuid?: string | null;
	/** Custom field value */
	value?: string | null;
};

/** DTO representing a custom field value response. */
export type BillcomCustomFieldValueResponseDto = {
	/** BILL-generated ID of the custom field value */
	id?: string | null;
	/** BILL-generated UUID of the custom field value */
	uuid?: string | null;
	/** Custom field value */
	value?: string | null;
	/** Set as `true` if the custom field value is retired */
	deleted?: boolean | null;
};

/** CustomerAccountType. */
export type BillcomCustomerAccountTypeResponse = string;

/** The type CustomerBalance dto. */
export type BillcomCustomerBalance = {
	amount?: number | null;
};

/** CustomerBankAccount response Dto. */
export type BillcomCustomerBankAccountResponseDto = {
	/** BILL-generated ID of the customer bank account. The value begins with `cba`. */
	id?: string | null;
	/** Customer bank account name */
	nameOnAccount?: string | null;
	/** Customer bank account nickname */
	nickname?: string | null;
	/** Customer bank routing number */
	routingNumber?: string | null;
	/** Customer bank account number */
	accountNumber?: string | null;
	type?: (BillcomBankAccountType & BillcomJsonValue) | null;
	ownerType?: (BillcomBankAccountOwnerType & BillcomJsonValue) | null;
	status?: (BillcomBankAccountStatus & BillcomJsonValue) | null;
	/** Set as `true` if the customer bank account is archived */
	archived?: boolean | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Customer contact. */
export type BillcomCustomerContact = {
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
};

/** CustomerContact response Dto. */
export type BillcomCustomerContactResponseDto = {
	/** BILL-generated ID of the customer contact. The value begins with `cpu`. */
	id?: string | null;
	/** Set as `true` if the customer contact is archived. */
	archived?: boolean | null;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId?: string | null;
	/** Customer first name */
	firstName?: string | null;
	/** Customer last name */
	lastName?: string | null;
	/** Customer email address */
	email?: string | null;
	/** Customer phone number */
	phone?: string | null;
	/** Customer alternate phone number */
	altPhone?: string | null;
	/** Customer alternate email address */
	alternateEmail?: string | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Customers response. */
export type BillcomCustomerResponseDto = {
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	id?: string | null;
	/** Set as `true` if the customer is archived. */
	archived?: boolean | null;
	/** Customer name */
	name?: string | null;
	/** Customer company name. This field is overridden when you connect with a customer in the BILL network. */
	companyName?: string | null;
	contact?: (BillcomCustomerContact & BillcomJsonValue) | null;
	/** Customer email address */
	email?: string | null;
	/** Customer phone number. This field is overridden when you connect with a customer in the BILL network. */
	phone?: string | null;
	/** Customer fax number */
	fax?: string | null;
	/** Customer description */
	description?: string | null;
	invoiceCurrency?: (BillcomCurrencyCode & BillcomJsonValue) | null;
	accountType?: (BillcomCustomerAccountTypeResponse & BillcomJsonValue) | null;
	/** BILL-generated ID of the payment term. Use payment terms to set the number of days the customer has to clear an invoice. */
	paymentTermId?: string | null;
	/** Customer account number. The number appears in customer invoices. */
	accountNumber?: string | null;
	billingAddress?: (BillcomAddressResponse & BillcomJsonValue) | null;
	shippingAddress?: (BillcomAddressResponse & BillcomJsonValue) | null;
	balance?: (BillcomCustomerBalance & BillcomJsonValue) | null;
	/** Set as `true` if the customer bank account is added */
	hasBankAccount?: boolean | null;
	/** Set as `true` if your organization is authorized to charge the customer for invoices */
	authorizedToCharge?: boolean | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
	/** Relevance score from the fuzzy name search that matched this customer. This field appears in the response only for customers matched by an `fz` filter on `name`. Scores are comparable only among the results of a single search. Do not compare them across searches or against a fixed threshold. */
	relevanceScore?: number | null;
};

/** DeletedReasonType. */
export type BillcomDeletedReasonType = string;

/** Disbursement info. */
export type BillcomDisbursementInfo = {
	/** Set as `true` if the payment disbursement type can be voided */
	isVoidable?: boolean | null;
	checkDisbursement?: (BillcomCheckDisbursement & BillcomJsonValue) | null;
	achDisbursement?: (BillcomAchDisbursement & BillcomJsonValue) | null;
	rppsDisbursement?: (BillcomRppsDisbursement & BillcomJsonValue) | null;
	internationalDisbursement?:
		| (BillcomInternationalDisbursement & BillcomJsonValue)
		| null;
	vcardDisbursement?: (BillcomVcardDisbursement & BillcomJsonValue) | null;
	walletDisbursement?: (BillcomWalletDisbursement & BillcomJsonValue) | null;
};

/** The enum type for disbursement status. */
export type BillcomDisbursementStatus = string;

/** PayBy. */
export type BillcomDisbursementSubType = string;

/** Enum for Disbursement type. */
export type BillcomDisbursementType = string;

/** Dispute status enum for Spend \& Expense Transactions. */
export type BillcomDisputeStatusType = string;

/** Document response. */
export type BillcomDocumentCreateResponseDto = {
	/** BILL-generated ID of the upload. This is a temporary BILL-generated ID for the document when the upload is in progress. The value begins with `0du`. When the upload is complete, a new BILL-generated ID is available for the document. The value begins with `00h`. You can get the document upload… */
	uploadId?: string | null;
};

/** Documents response. */
export type BillcomDocumentResponseDto = {
	/** BILL-generated ID of the document. * A temporary BILL-generated ID is available for the document when the upload is in progress. The value begins with `0du`. * A BILL-generated ID is available for the document when the upload is complete. The value begins with `00h`. */
	id?: string | null;
	/** Document name */
	name?: string | null;
	/** Created date and time */
	createdTime?: string | null;
	/** URL for downloading the document. Use the URL in a GET request to download the document. */
	downloadLink?: string | null;
	/** Number of pages in the document */
	numOfPages?: number | null;
	scanStatus?: (BillcomScanStatus & BillcomJsonValue) | null;
};

/** Get document upload status response. */
export type BillcomDocumentUploadStatusResponseDto = {
	/** BILL-generated ID of the document. The value begins with `00h`. */
	documentId?: string | null;
	/** BILL-generated ID of the document upload. The value begins with `0du`. */
	uploadId?: string | null;
	status?: (BillcomUploadStatus & BillcomJsonValue) | null;
	scanStatus?: (BillcomScanStatus & BillcomJsonValue) | null;
};

/** Download link for CheckImageDataResponseDto. */
export type BillcomDownloadLink = {
	/** URL for downloading the check image. Use the URL in a GET request to download the check image. */
	downloadLink?: string | null;
};

/** DownloadLink response Dto. */
export type BillcomDownloadLinkDto = {
	/** CSV format */
	csv?: string | null;
	/** PDF format */
	pdf?: string | null;
};

/** Enterprise organization the current identity is an active user of */
export type BillcomEnterpriseOrganizationDto = {
	/** BILL-generated ID of the enterprise organization */
	id?: string | null;
	/** BILL-generated ID of the Accounts Payable or Accounts Receivables or Both organization, if any */
	organizationId?: string | null;
	/** BILL-generated UUID of the Spend & Expense company, if any */
	spendCompanyUuid?: string | null;
	/** Legal name of the enterprise organization */
	legalName?: string | null;
	/** Parent enterprise organizations of the enterprise organization */
	parentEnterpriseOrganizationIds?: Array<BillcomParentEnterpriseOrganizationDto> | null;
	hierarchyType?: (BillcomEnterpriseOrganizationType & BillcomJsonValue) | null;
};

/** Hierarchy type of an enterprise organization. */
export type BillcomEnterpriseOrganizationType = string;

/** Event catalog information. */
export type BillcomEventCatalogDto = {
	/** Event type */
	type?: string | null;
	/** Available versions for the event type */
	versions?: Array<string> | null;
};

/** Event information. */
export type BillcomEventDto = {
	/** BILL-generated ID of the event */
	id?: string | null;
	/** Event type */
	type?: string | null;
	/** Event type version */
	version?: string | null;
	/** BILL-generated ID of the subscription */
	subscriptionId?: string | null;
	/** Event payload. The payload is JSON escaped and presented as a string. */
	payload?: string | null;
	/** Event created date and time */
	createdTime?: string | null;
	/** HTTP status code received from the notification URL */
	statusCode?: number | null;
};

/** Event notification retry attempts information. */
export type BillcomEventRetryDto = {
	/** Event notification retry attempt number */
	attemptNumber?: number | null;
	/** Event notification retry created date and time */
	createdTime?: string | null;
	/** HTTP status code received from the notification URL */
	statusCode?: number | null;
};

/** Event and retry attempts information. */
export type BillcomEventWithRetriesDto = {
	/** BILL-generated ID of the event */
	id?: string | null;
	/** Event type */
	type?: string | null;
	/** Event type version */
	version?: string | null;
	/** BILL-generated ID of the subscription */
	subscriptionId?: string | null;
	/** Event payload. The payload is JSON escaped and presented as a string. */
	payload?: string | null;
	/** Event created date and time */
	createdTime?: string | null;
	/** HTTP status code received from the notification URL */
	statusCode?: number | null;
	/** Event retries information */
	retries?: Array<BillcomEventRetryDto> | null;
};

/** Exchange Rate Response DTO. */
export type BillcomExchangeRateListResponseDto = {
	billCurrency?: (BillcomCurrencyCode & BillcomJsonValue) | null;
	paymentCurrency?: (BillcomCurrencyCode & BillcomJsonValue) | null;
	baseCurrency?: (BillcomCurrencyCode & BillcomJsonValue) | null;
	/** Exchange rate. This rate compares the organization's base currency and the vendor `paymentCurrency` value. For example, if the organization's base currency is USD and the vendor `paymentCurrency` is CAD, an `exchangeRate` of `1.372` tells us that `1 USD = 1.372 CAD`. */
	exchangeRate?: number | null;
	/** BILL-generated ID of the international vendor */
	vendorId?: string | null;
	amountRange?: (BillcomValidExchangeRateRangeDto & BillcomJsonValue) | null;
	/** Exchange rate batch expiration date and time */
	expirationTime?: string | null;
};

/** Exchange Rate Response DTO. */
export type BillcomExchangeRateResponseDto = {
	billCurrency?: (BillcomCurrencyCode & BillcomJsonValue) | null;
	paymentCurrency?: (BillcomCurrencyCode & BillcomJsonValue) | null;
	baseCurrency?: (BillcomCurrencyCode & BillcomJsonValue) | null;
	/** Exchange rate. This rate compares the organization's base currency and the vendor `paymentCurrency` value. For example, if the organization's base currency is USD and the vendor `paymentCurrency` is CAD, an `exchangeRate` of `1.372` tells us that `1 USD = 1.372 CAD`. */
	exchangeRate?: number | null;
	/** Exchange rate batch ID. BILL maintains all `exchangeRate` values in a batch. When a batch expires, a new batch ID is generated and all `exchangeRate` values are updated in the new batch. */
	exchangeRateBatchId?: number | null;
	/** BILL-generated ID of the international vendor */
	vendorId?: string | null;
	amountRange?: (BillcomValidExchangeRateRangeDto & BillcomJsonValue) | null;
	/** Exchange rate batch expiration date and time */
	expirationTime?: string | null;
};

/** DTO for exchange rates response. */
export type BillcomExchangeRatesResponseDto = {
	exchangeRateBatchId?: number | null;
	exchangeRates?: Array<BillcomExchangeRateListResponseDto> | null;
};

/** Response DTO for export download link. */
export type BillcomExportDownloadLinkResponseDto = {
	/** Download URL for the exported record file */
	downloadLink?: string | null;
};

/** Enumeration of entities that map from bipaas. */
export type BillcomExportEntity = string;

/** Exports response. */
export type BillcomExportResponseDto = {
	entity?: (BillcomExportEntity & BillcomJsonValue) | null;
	/** Exported record template name. In the BILL web app, if you create a template for exported records (**Settings > Import & export > Custom File Integration > Teamplates**), `name` is set as the template name. If a template is not created, `name` is set as a BILL-generated value. */
	name?: string | null;
	/** Export operation processed date and time */
	processedTime?: string | null;
	status?: (BillcomExportStatus & BillcomJsonValue) | null;
	/** Exported record file name */
	fileName?: string | null;
	/** BILL-generated ID of the exported record file. Use this value to get the download URL for the exported record file with `GET /v3/exports/{exportId}/download-link`. */
	exportId?: string | null;
};

/** Enumeration of entities that map from bipaas. */
export type BillcomExportStatus = string;

/** Failed payment DTO. */
export type BillcomFailedPaymentDto = {
	/** BILL-generated ID of the bill. The value begins with `00n`. */
	billId?: string | null;
	/** Failed payment error code */
	errorCode?: string | null;
	/** Failed payment error message */
	errorMessage?: string | null;
};

/** Properties of a validation field. */
export type BillcomField = {
	/** Regulatory field name */
	name?: string | null;
	/** Regulatory field value description */
	description?: string | null;
	/** Regular expression that BILL uses to validate the regulatory field */
	regularExpression?: string | null;
	/** Set as `true` if the regulatory field is required */
	required?: boolean | null;
};

/** Enum representing the fulfillment type for reimbursements in the Spend API. */
export type BillcomFulfillmentType = string;

/** Funding Account object. */
export type BillcomFundingAccount = {
	/** BILL-generated ID of the customer funding account */
	id?: string | null;
	type?:
		| (BillcomReceivableFundingAccountTypeResponse & BillcomJsonValue)
		| null;
	/** Name of the bank for the customer funding account */
	bankName?: string | null;
	/** Bank account number (masked, showing only last 4 digits). Full account number is never returned. */
	accountNumber?: string | null;
};

/** Funding Account Permission response DTO. */
export type BillcomFundingAccountPermissionResponseDto = {
	organization?: (BillcomOrganizationPermission & BillcomJsonValue) | null;
	user?: (BillcomUserPermission & BillcomJsonValue) | null;
};

/** Funding account details in Payments API. */
export type BillcomFundingAccountResponse = {
	type?: (BillcomFundingAccountTypeResponse & BillcomJsonValue) | null;
	/** BILL-generated ID of the selected payment funding type. For the `WALLET` type, the `id` is not required. */
	id?: string | null;
};

/** Funading account type for Payments API. */
export type BillcomFundingAccountTypeResponse = string;

/** Funding option. */
export type BillcomFundingOption = {
	/** This field is set as `true` if the funding account is available for vendor payments */
	available?: boolean | null;
	/** Vendor payment delivery date. The value is in the `yyyy-MM-dd` format. */
	deliveryDate?: string | null;
	/** Vendor payment process date. The value is in the `yyyy-MM-dd` format. On this date, BILL starts processing the payment and starts withdrawing funds from the sender's funding account. */
	processDate?: string | null;
	/** Reason why the funding account is not available for vendor payments */
	reason?: string | null;
	/** Additional information required for vendor payments with the funding account */
	conditions?: Array<string> | null;
};

/** Funding options. */
export type BillcomFundingOptions = {
	/** Bank account options */
	banks?: Array<BillcomBankFundingOption> | null;
	/** Card account options */
	cards?: Array<BillcomCardFundingOption> | null;
};

/** Funding purpose. */
export type BillcomFundingPurpose = {
	/** Purpose category */
	category?: string | null;
	/** Purpose sub-category */
	subCategories?: Array<string> | null;
};

/** Invitation status response. */
export type BillcomGetInvitationResponseDto = {
	/** BILL-generated ID of the customer or vendor record in your organization */
	id?: string | null;
	status?: (BillcomNetworkInvitationStatus & BillcomJsonValue) | null;
	/** Payment Network ID (PNI). BILL uses the PNI to send and receive electronic payments. */
	networkId?: string | null;
};

/** Get phone status response. */
export type BillcomGetPhoneStatusResponseDto = {
	/** Set as `true` if the user has an existing phone number for risk verification */
	hasPhone?: boolean | null;
};

/** Users that are part of an approval group. */
export type BillcomGroupUsers = {
	/** BILL-generated ID of the user. The value begins with `006`. */
	id?: string | null;
	/** User full name */
	fullName?: string | null;
};

/** App health response. */
export type BillcomHealthCheckDto = {
	/** Health status */
	status?: string | null;
};

/** International disbursement dto when the disbursement type is international. */
export type BillcomInternationalDisbursement = {
	/** International ePayment sent date */
	sentDate?: string | null;
	/** International ePayment arrives by date */
	arrivesByDate?: string | null;
	/** Disbursement amount */
	amount?: number | null;
	disbursementSubType?: (BillcomDisbursementSubType & BillcomJsonValue) | null;
};

/** International payments configuration response. */
export type BillcomIntlPmtsConfigurationResponseDto = {
	paymentPurpose?: (BillcomPaymentPurpose & BillcomJsonValue) | null;
	validations?: (BillcomValidations & BillcomJsonValue) | null;
};

/** Invoice linked to a bill. */
export type BillcomInvoice = {
	/** User-generated invoice number. This value can be your chosen number scheme or bill due date. */
	invoiceNumber?: string | null;
	/** Date when the invoice is sent. This value is in the `yyyy-MM-dd` format. */
	invoiceDate?: string | null;
};

/** DTO for Invoice classifications. */
export type BillcomInvoiceClassificationsDto = {
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	accountingClassId?: string | null;
	/** BILL-generated ID of the department. The value begins with `0de`. */
	departmentId?: string | null;
	/** BILL-generated ID of the job. The value begins with `job`. */
	jobId?: string | null;
	/** BILL-generated ID of the location. The value begins with `loc`. */
	locationId?: string | null;
};

/** DTO for Bill Line Item classifications. */
export type BillcomInvoiceLineItemClassificationsDto = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	chartOfAccountId?: string | null;
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	accountingClassId?: string | null;
	/** BILL-generated ID of the department. The value begins with `0de`. */
	departmentId?: string | null;
	/** BILL-generated ID of the job. The value begins with `job`. */
	jobId?: string | null;
	/** BILL-generated ID of the location. The value begins with `loc`. */
	locationId?: string | null;
	/** BILL-generated ID of the item. The value begins with `0ii`. */
	itemId?: string | null;
};

/** Invoice Payment response. */
export type BillcomInvoicePay = {
	/** BILL-generated ID of the invoice to be paid. The value begins with `00e`. */
	invoiceId?: string | null;
	/** Payment amount. For a payment in an international currency (not USD), this value is in the local currency. */
	amount?: number | null;
	/** Invoice payment date. The value is in the `yyyy-MM-dd` format. */
	paymentDate?: string | null;
	status?: (BillcomInvoicePaymentStatus & BillcomJsonValue) | null;
	/** BILL-generated ID of the received payment. The value begins with `0rp`. Links the invoice payment to its parent received payment. */
	receivedPaymentId?: string | null;
};

/** Invoice payments information. */
export type BillcomInvoicePayment = {
	/** BILL-generated ID of the invoice payment. The value begins with `0ip`. This ID is generated when a payment is applied to the listed invoice. */
	id?: string | null;
	/** Invoice amount paid */
	amount?: number | null;
	status?: (BillcomInvoicePaymentStatus & BillcomJsonValue) | null;
	/** Invoice payment date. The value is in the `yyyy-MM-dd` format. */
	date?: string | null;
};

/** Invoice Payment Link Response Dto. */
export type BillcomInvoicePaymentLinkResponseDto = {
	/** Invoice payment link */
	paymentLink?: string | null;
};

/** Invoice payment status enum. */
export type BillcomInvoicePaymentStatus = string;

/** Record AR payment type. */
export type BillcomInvoicePaymentTypeResponse = string;

/** Record status enum for invoices. */
export type BillcomInvoiceRecordStatus = string;

/** Invoices response. */
export type BillcomInvoiceResponseDto = {
	/** BILL-generated ID of the invoice. The value begins with `00e`. */
	id?: string | null;
	/** Set as `true` if the invoice is archived */
	archived?: boolean | null;
	recordStatus?: (BillcomInvoiceRecordStatus & BillcomJsonValue) | null;
	/** User-generated invoice number. This value can be your chosen number scheme. If you do not set this field, `invoiceNumber` is auto-generated. */
	invoiceNumber?: string | null;
	/** Invoice creation date. This value is in the `yyyy-MM-dd` format. If you do not set this field, `invoiceDate` is set as the date when the invoice is created. */
	invoiceDate?: string | null;
	/** Invoice due date. The value is in the `yyyy-MM-dd` format. If you do not set this field, `dueDate` is set as the date when the invoice is created. */
	dueDate?: string | null;
	paymentTermId?: string | null;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId?: string | null;
	/** Name of the customer the invoice is issued to. */
	customerName?: string | null;
	/** Invoice total amount */
	totalAmount?: number | null;
	/** Invoice due amount. The value is calculated by subtracting any applied credits (`creditAmount`), scheduled payment (`scheduledAmount`), and cleared payment from `totalAmount`. */
	dueAmount?: number | null;
	/** Invoice scheduled amount. The value is set as the customer payment amount that is pending clearance. */
	scheduledAmount?: number | null;
	/** Credit amount applied to the invoice. When a credit amount is applied to an invoice, the invoice `status` is set as `PARTIAL_PAYMENT` or `PAID_IN_FULL` depending on the invoice `totalAmount`. */
	creditAmount?: number | null;
	status?: (BillcomInvoiceStatus & BillcomJsonValue) | null;
	/** Invoice exchange rate */
	exchangeRate?: number | null;
	/** BILL-generated ID of the user that created the invoice. The value begins with `006`. */
	createdBy?: string | null;
	/** Invoice created time */
	createdTime?: string | null;
	/** Invoice updated time */
	updatedTime?: string | null;
	/** Invoice line item information */
	invoiceLineItems?: Array<BillcomInvoiceResponseLineItem> | null;
	/** BILL-generated ID of the chart of accounts for the invoice payment. The value begins with `0ca`. */
	payToChartOfAccountId?: string | null;
	/** Invoice payments information */
	payments?: Array<BillcomInvoicePayment> | null;
	classifications?:
		| (BillcomInvoiceClassificationsDto & BillcomJsonValue)
		| null;
	/** BILL-generated ID of the `SALES_TAX` item. The value begins with `0ii`. The tax rate is applied to all the invoice line items set as taxable. */
	salesTaxItemId?: string | null;
	/** Invoice sales tax amount. The value is set based on `salesTaxItemId`. */
	salesTaxTotal?: number | null;
	/** Invoice sales tax percentage. The value is set based on `salesTaxItemId`. */
	salesTaxPercentage?: number | null;
	/** Set as `true` if the card payment option is enabled for the invoice */
	enableCardPayment?: boolean | null;
	convenienceFee?: (BillcomConvenienceFeeResponseDto & BillcomJsonValue) | null;
	/** BILL-generated ID of the invoice PDF. The value begins with `att`. The invoice PDF is sent as an email attachment when you send an invoice to a customer. The invoice PDF also appears when the customer clicks the invoice payment link to complete the invoice payment. */
	invoicePdfId?: string | null;
	nonFinanceableReason?:
		| (BillcomNonFinanceableReason & BillcomJsonValue)
		| null;
};

/** Invoice Response Line Item. */
export type BillcomInvoiceResponseLineItem = {
	/** BILL-generated ID of the invoice line item. The value begins with `00f`. */
	id?: string | null;
	/** Invoice line item description */
	description?: string | null;
	/** Invoice line item unit price. For an invoice in an international currency (not USD), this value is in the local currency. */
	price?: number | null;
	/** Invoice line item unit quantity */
	quantity?: number | null;
	classifications?:
		| (BillcomInvoiceLineItemClassificationsDto & BillcomJsonValue)
		| null;
	/** Set as true if the invoice line item is taxable */
	taxable?: boolean | null;
};

/** Schedule properties for a recurring Invoices. */
export type BillcomInvoiceScheduleResponse = {
	period?: (BillcomPeriodResponse & BillcomJsonValue) | null;
	/** Invoice frequency per time `period`. For example, if the time `period` is `MONTHLY` and `frequency` is `3`, an invoice is generated once every 3 months. */
	frequency?: number | null;
	/** Due date for the next invoice. This value is in the `yyyy-MM-dd` format. */
	nextDueDate?: string | null;
	/** End date for the recurring invoices schedule. Recurring invoices stop on the `endDate`. This value is in the `yyyy-MM-dd` format. */
	endDate?: string | null;
	/** Number of days before `nextDueDate` when the next invoice is generated. If the date has occurred in the past for one or more invoices, all those invoices are generated. */
	daysInAdvance?: number | null;
};

/** Invoice status enum. */
export type BillcomInvoiceStatus = string;

/** Item type response. */
export type BillcomItemTypeResponse = string;

/** Get list of organizations response. */
export type BillcomListAllOrganizationsResponseDto =
	BillcomListAllResponseDtoAllOrganizationsResponseDto;

/** Response from a list API request with paging references. */
export type BillcomListAllResponseDtoAllOrganizationsResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: BillcomAllOrganizationsResponseDto | null;
};

/** Get list of attachments response. */
export type BillcomListAttachmentResponseDto =
	BillcomListResponseDtoAttachmentResponseDto;

/** Response from a list API request with paging references. */
export type BillcomListBillResponseDto =
	BillcomListResponseDtoBillReadWithoutApproversResponseDto & {
		/** Total number of bills matching the list request, across all pages of results. */
		count?: number | null;
		/** Sum of the balances of all bills matching the list request, across all pages of results. This value is in the organization's base currency. */
		totalDueAmount?: number | null;
	};

/** List Bill User Approvals Response Dto. */
export type BillcomListBillUserApprovalsResponseDto = {
	/** List of bills pending approval */
	bills?: Array<BillcomBillUserApprovalsResponseDto> | null;
};

/** Response DTO for listing billing statements. */
export type BillcomListBillingStatementResponseDto =
	BillcomListResponseDtoBillingStatementResponseDto;

/** Card funding purposes dto. */
export type BillcomListCardFundingPurposesResponseDto = {
	/** Last used purpose. This value was last used as the `cardFundingPurpose` value in a payment request. **Note**: This field is available only for the AMEX, VISA, and MASTERCARD card brands. */
	lastUsedPurpose?: string | null;
	/** List of card funding purpose values based on the vendor and card brand. Use a `subCategories` value for an AMEX, VISA, or MASTERCARD card brand. Use a `category` value for all other card brands. */
	results?: Array<BillcomFundingPurpose> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListClassificationAccountingClassResponseDto =
	BillcomListResponseDtoClassificationAccountingClassResponseDto;

/** Response from a list API request with paging references. */
export type BillcomListClassificationChartOfAccountsResponseDto =
	BillcomListResponseDtoClassificationChartOfAccountsResponseDto;

/** Response from a list API request with paging references. */
export type BillcomListClassificationDepartmentResponseDto =
	BillcomListResponseDtoClassificationDepartmentResponseDto;

/** Response from a list API request with paging references. */
export type BillcomListClassificationEmployeeResponseDto =
	BillcomListResponseDtoClassificationEmployeeResponseDto;

/** Response from a list API request with paging references. */
export type BillcomListClassificationItemResponseDto =
	BillcomListResponseDtoClassificationItemResponseDto;

/** Response from a list API request with paging references. */
export type BillcomListClassificationJobResponseDto =
	BillcomListResponseDtoClassificationJobResponseDto;

/** Response from a list API request with paging references. */
export type BillcomListClassificationLocationResponseDto =
	BillcomListResponseDtoClassificationLocationResponseDto;

/** Response from a list API request with paging references. */
export type BillcomListCreditMemoResponseDto =
	BillcomListResponseDtoCreditMemoWithUsageResponseDto;

/** Response from a list API request with paging references. */
export type BillcomListCustomerBankAccountResponseDto =
	BillcomListResponseDtoCustomerBankAccountResponseDto;

/** Response from a list customer contacts API request with paging references. */
export type BillcomListCustomerContactResponseDto =
	BillcomListResponseDtoCustomerContactResponseDto;

/** Get list of customers response. */
export type BillcomListCustomerResponseDto =
	BillcomListResponseDtoCustomerResponseDto;

/** Get list of documents response. */
export type BillcomListDocumentResponseDto =
	BillcomListResponseDtoDocumentResponseDto;

/** Response with the enterprise organizations the current identity is an active user of */
export type BillcomListEnterpriseOrganizationsResponseDto = {
	/** Enterprise organizations the current identity is an active user of */
	results?: Array<BillcomEnterpriseOrganizationDto> | null;
};

/** The list of event with retries dto and next page. */
export type BillcomListEventWithRetriesDto =
	BillcomPaginationDtoEventWithRetriesDto;

/** Export response list wrapper. */
export type BillcomListExportResponseDto =
	BillcomListResponseDtoExportResponseDto;

/** List type for Industries list. */
export type BillcomListIndustriesResponseDto = {
	results?: Array<string> | null;
};

/** Get list of invoices response. */
export type BillcomListInvoiceResponseDto =
	BillcomListResponseDtoInvoiceResponseDto & {
		/** Total number of invoices matching the list request filters, across all pages of results. */
		count?: number | null;
		/** Sum of the balance due of all invoices matching the list request filters, across all pages of results. This value is in the organization's base currency. For invoices issued in a foreign currency, the invoice's exchange rate is applied. */
		totalDueAmount?: number | null;
	};

/** Get list of bank accounts response. */
export type BillcomListOrganizationBankAccountResponseDto =
	BillcomListResponseDtoOrganizationBankAccountResponseDto & {
		/** Total number of bank accounts matching the list request, across all pages of results. */
		count?: number | null;
	};

/** Get list of bank account users response. */
export type BillcomListOrganizationBankAccountUserResponseDto =
	BillcomListResponseDtoOrganizationBankAccountUserResponseDto;

/** Get list of card account users response. */
export type BillcomListOrganizationCardAccountUserResponseDto =
	BillcomListResponseDtoOrganizationCardAccountUserResponseDto;

/** List Payable Card Accounts Funding Rate. */
export type BillcomListPayableCardAccountsFundingRate = {
	/** Credit card funding rate */
	creditCardRate?: number | null;
	/** Debit card funding rate */
	debitCardRate?: number | null;
};

/** List Payable Card Accounts Rate. */
export type BillcomListPayableCardAccountsRate = {
	/** ID of the default card account */
	defaultCardAccountId?: string | null;
	funding?:
		| (BillcomListPayableCardAccountsFundingRate & BillcomJsonValue)
		| null;
	activePromotion?:
		| (BillcomListPayableCardAccountsRateActivePromotion & BillcomJsonValue)
		| null;
};

/** List Payable Card Accounts Rate Active Promotion. */
export type BillcomListPayableCardAccountsRateActivePromotion = {
	/** Promotion start date */
	startDate?: string | null;
	/** Promotion end date */
	endDate?: string | null;
	/** Credit card rate */
	creditCardRate?: number | null;
	/** Debit card rate */
	debitCardRate?: number | null;
};

/** List Card Accounts response DTO. */
export type BillcomListPayableCardAccountsResponseDto = {
	rates?: (BillcomListPayableCardAccountsRate & BillcomJsonValue) | null;
	/** List of card accounts */
	cards?: Array<BillcomCardAccountResponseDto> | null;
};

/** Get list of payments response. */
export type BillcomListPaymentResponseDto =
	BillcomListResponseDtoPaymentResponseDto & {
		/** Total number of payments matching the list request, across all pages of results. */
		count?: number | null;
		/** Sum of the amounts of all payments matching the list request, across all pages of results. This value is in the organization's base currency. */
		totalAmount?: number | null;
	};

/** Response from a list payment terms API request with paging references. */
export type BillcomListPaymentTermResponseDto =
	BillcomListResponseDtoPaymentTermResponseDto;

/** Receivable payments for the current page of results, with the count and total amount of all payments matching the request. */
export type BillcomListReceivablePaymentResponseDto =
	BillcomListResponseDtoReceivablePaymentResponseDto & {
		/** Total number of receivable payments matching the list request filters, across all pages of results. */
		count?: number | null;
		/** Sum of all receivable payment amounts matching the list request filters, in the organization's base currency. */
		totalAmount?: number | null;
	};

/** Get list of recurring bills response. */
export type BillcomListRecurringBillResponseDto =
	BillcomListResponseDtoRecurringBillReadResponseDto & {
		/** Total number of recurring bills matching the list request, across all pages of results. */
		count?: number | null;
		/** Sum of the amounts of all recurring bills matching the list request, across all pages of results. */
		totalAmount?: number | null;
	};

/** Get list of recurring invoices response. */
export type BillcomListRecurringInvoiceResponseDto =
	BillcomListResponseDtoRecurringInvoiceResponseDto;

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoAttachmentResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomAttachmentResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoBillReadWithoutApproversResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomBillReadWithoutApproversResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoBillingStatementResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomBillingStatementResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoClassificationAccountingClassResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomClassificationAccountingClassResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoClassificationChartOfAccountsResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomClassificationChartOfAccountsResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoClassificationDepartmentResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomClassificationDepartmentResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoClassificationEmployeeResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomClassificationEmployeeResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoClassificationItemResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomClassificationItemResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoClassificationJobResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomClassificationJobResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoClassificationLocationResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomClassificationLocationResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoCreditMemoWithUsageResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomCreditMemoWithUsageResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoCustomerBankAccountResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomCustomerBankAccountResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoCustomerContactResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomCustomerContactResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoCustomerResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomCustomerResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoDocumentResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomDocumentResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoExportResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomExportResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoInvoiceResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomInvoiceResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoOrganizationBankAccountResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomOrganizationBankAccountResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoOrganizationBankAccountUserResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomOrganizationBankAccountUserResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoOrganizationCardAccountUserResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomOrganizationCardAccountUserResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoOrganizationUserResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomOrganizationUserResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoPaymentResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomPaymentResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoPaymentTermResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomPaymentTermResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoReceivablePaymentResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomReceivablePaymentResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoRecurringBillReadResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomRecurringBillReadResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoRecurringInvoiceResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomRecurringInvoiceResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoRoleResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomRoleResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoVendorCreditWithUsageResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomVendorCreditWithUsageResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListResponseDtoVendorResponseDto = {
	nextPage?: string | null;
	prevPage?: string | null;
	results?: Array<BillcomVendorResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomListRoleResponseDto = BillcomListResponseDtoRoleResponseDto;

/** The list of subscription response dto and next page. */
export type BillcomListSubscriptionResponseDto =
	BillcomPaginationDtoSubscriptionResponseDto;

/** Transaction custom field response list. */
export type BillcomListTransactionCustomFieldResponseDto = {
	/** Results */
	results?: Array<BillcomCustomFieldDto> | null;
};

/** Get list of vendors response. */
export type BillcomListUserResponseDto =
	BillcomListResponseDtoOrganizationUserResponseDto;

/** Response from a list API request with paging references. */
export type BillcomListVendorCreditResponseDto =
	BillcomListResponseDtoVendorCreditWithUsageResponseDto;

/** Get list of vendors response. */
export type BillcomListVendorResponseDto =
	BillcomListResponseDtoVendorResponseDto & {
		/** Total number of vendors matching the list request filters, across all pages of results. */
		count?: number | null;
	};

/** Mass payment details response DTO. */
export type BillcomMassPaymentDetailsResponseDto = {
	/** Total number of payments in the mass payment batch */
	count?: number | null;
	/** Scheduled payments. For each payment in the list, BILL has not started generating a payment `id` value and API response. */
	scheduled?: Array<BillcomScheduledPaymentDto> | null;
	/** Completed payments. For each payment in the list, BILL has successfully generated a payment `id` value and API response. In the response, if the payment `id` is the same for multiple bills, the vendor has `combinePayments` set as `true`. **Note**: From the list of `completed` payments, BILL… */
	completed?: Array<BillcomCompletedPaymentDto> | null;
	/** Failed payments. An error response is available for each failed payment. */
	failed?: Array<BillcomFailedPaymentDto> | null;
};

/** Mass payment response DTO. */
export type BillcomMassPaymentResponseDto = {
	/** BILL-generated ID of the mass payment batch. The value begins with `bbq`. */
	paymentBatchId?: string | null;
};

export type BillcomMfaStatus = string;

/** Class for name value pair. */
export type BillcomNameValue = {
	/** Name field */
	name?: string | null;
	/** Value field */
	value?: string | null;
};

/** An organization in the BILL network or verified national vendor network. */
export type BillcomNetwork = {
	/** Payment Network ID (PNI) of the organization. BILL uses the PNI to send and receive electronic payments. */
	id?: string | null;
	/** Organization name */
	name?: string | null;
	type?: (BillcomNetworkAccountType & BillcomJsonValue) | null;
	/** Organization address */
	addresses?: Array<BillcomAddressDto> | null;
	managedBy?: (BillcomNetworkManagedBy & BillcomJsonValue) | null;
};

/** Enum for different types of accounts in BILL network. */
export type BillcomNetworkAccountType = string;

/** Status of the invitation from customer/vendor to an organization. */
export type BillcomNetworkInvitationStatus = string;

/** Metadata about who manages the network for the organization. */
export type BillcomNetworkManagedBy = {
	/** Network managed by name */
	name?: string | null;
	/** Network managed by email address */
	email?: string | null;
	/** Verified email address domain */
	emailDomain?: string | null;
};

/** Network search response. */
export type BillcomNetworkSearchResponseDto = {
	/** Results that match the search criteria */
	results?: Array<BillcomNetwork> | null;
};

/** Invoice non-financeable reason enum. */
export type BillcomNonFinanceableReason = string;

/** Organization Account Type. */
export type BillcomOrganizationAccountTypeResponse = string;

/** Bank account defaults. */
export type BillcomOrganizationBankAccountDefault = {
	/** Set as `true` if the bank account is set as default for Accounts Payable operations */
	payables?: boolean | null;
	/** Set as `true` if the bank account is set as default for Accounts Receivable operations */
	receivables?: boolean | null;
};

/** Bank account response. */
export type BillcomOrganizationBankAccountResponseDto = {
	/** BILL-generated ID of the bank account. The value begins with `bac`. */
	id?: string | null;
	/** Set as `true` if the bank account is archived */
	archived?: boolean | null;
	status?: (BillcomBankAccountStatus & BillcomJsonValue) | null;
	verificationLevel?:
		| (BillcomBankAccountVerificationLevel & BillcomJsonValue)
		| null;
	/** BILL-generated ID of the user that created the bank account. The value begins with `006`. */
	createdBy?: string | null;
	/** Bank routing number */
	routingNumber?: string | null;
	/** Bank account number */
	accountNumber?: string | null;
	/** Full name on bank account */
	nameOnAccount?: string | null;
	type?: (BillcomBankAccountType & BillcomJsonValue) | null;
	ownerType?: (BillcomBankAccountOwnerType & BillcomJsonValue) | null;
	/** Bank name */
	bankName?: string | null;
	/** Set as `true` to enable access to all users with the `ADMINISTRATOR` user role */
	accessToAdmins?: boolean | null;
	default?: (BillcomOrganizationBankAccountDefault & BillcomJsonValue) | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
	/** BILL-generated ID of the chart of accounts for the bank account. The value begins with `0ca`. */
	chartOfAccountId?: string | null;
};

/** Bank account user response. */
export type BillcomOrganizationBankAccountUserResponseDto = {
	/** BILL-generated ID of the bank account user. The value begins with `bau`. */
	id?: string | null;
	/** BILL-generated ID of the bank account. The value begins with `bac`. */
	bankAccountId?: string | null;
	/** BILL-generated ID of the user. The value begins with `006`. */
	userId?: string | null;
	/** Set as `true` if the bank account user is archived */
	archived?: boolean | null;
	verificationStatus?:
		| (BillcomOrganizationBankAccountUserStatus & BillcomJsonValue)
		| null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Bank account user verification status. */
export type BillcomOrganizationBankAccountUserStatus = string;

/** Card account user response. */
export type BillcomOrganizationCardAccountUserResponseDto = {
	/** BILL-generated ID of the card account. The value begins with `cat`. */
	cardAccountId?: string | null;
	/** BILL-generated ID of the user. The value begins with `006`. */
	userId?: string | null;
	/** Set as `true` if the card account is archived */
	archived?: boolean | null;
	verificationStatus?:
		| (BillcomOrganizationCardAccountUserStatus & BillcomJsonValue)
		| null;
};

/** Card account user verification status. */
export type BillcomOrganizationCardAccountUserStatus = string;

/** Organization response. */
export type BillcomOrganizationDto = {
	/** BILL-generated ID of the organization. The value begins with `008`. */
	id?: string | null;
	/** Organization name */
	name?: string | null;
	/** BILL-generated ID of the console organization. The value begins with `008`. When a console organization is available in the response, this indicates that the console organization is a parent of the listed organization. */
	consoleOrganizationId?: string | null;
};

/** Organization level permission response DTO. */
export type BillcomOrganizationPermission = {
	card?: (BillcomCardPermission & BillcomJsonValue) | null;
	wallet?: (BillcomWalletPermission & BillcomJsonValue) | null;
};

/** User provided options for having the same mailing address as the physical address. */
export type BillcomOrganizationProcessingOptions = {
	/** Set as `true` if the mailing address is the same as the physical address. The default value is `true`. */
	mailingAddressSameAsPhysical?: boolean | null;
	/** Rule for how ACH transfers are made from the organization funding bank account to vendors. * Set as `true` for an individual ACH transfer for each payment made. * Set as `false` for a single batch ACH transfer for all payments made in a day. The default value is `false`. **Note**: You can set… */
	individualTransferOut?: boolean | null;
	/** Rule for how ACH transfers are made from customers to the organization funding bank account. * Set as `true` for an individual ACH transfer for each payment received. * Set as `false` for a single batch ACH transfer for all payments received in a day. The default value is `false`. **Note**: You… */
	individualTransferIn?: boolean | null;
};

/** Organization response. */
export type BillcomOrganizationResponseDto = {
	/** BILL-generated ID of the organization. The value begins with `008`. */
	id?: string | null;
	/** Set as `true` if the organization is archived. You cannot archive an organization with the API. */
	archived?: boolean | null;
	/** Organization name */
	name?: string | null;
	/** Organization display name (DBA trade name) */
	displayName?: string | null;
	address?: (BillcomAddressResponse & BillcomJsonValue) | null;
	mailingAddress?: (BillcomAddressResponse & BillcomJsonValue) | null;
	/** Organization phone number */
	phone?: string | null;
	companyOwner?: (BillcomCompanyOwner & BillcomJsonValue) | null;
	/** Organization tax ID. This value is required by the IRS for tax purposes. */
	taxId?: string | null;
	taxIdType?: (BillcomTaxIdTypeResponse & BillcomJsonValue) | null;
	/** Organization industry */
	industry?: string | null;
	businessCategory?:
		| (BillcomBusinessCategoryResponse & BillcomJsonValue)
		| null;
	accountType?:
		| (BillcomOrganizationAccountTypeResponse & BillcomJsonValue)
		| null;
	processingOptions?:
		| (BillcomOrganizationProcessingOptions & BillcomJsonValue)
		| null;
	/** Partner name. This field is available only when select BILL partners create an organization. Partner name is part of the information that BILL uses to identify partners. */
	partnerName?: string | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Users response. */
export type BillcomOrganizationUserResponseDto = {
	/** BILL-generated ID of the user. The value begins with `006`. */
	id?: string | null;
	/** Set as `true` if the user is archived */
	archived?: boolean | null;
	/** User first name */
	firstName?: string | null;
	/** User last name */
	lastName?: string | null;
	/** User email address */
	email?: string | null;
	role?: (BillcomUserRoleResponseDto & BillcomJsonValue) | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Enumeration of organization user roles. */
export type BillcomOrganizationUserRoleType = string;

/** List of budget members with paging references. */
export type BillcomPaginatedBudgetMemberResponseDto =
	BillcomPaginationResponseDtoBudgetMemberResponseDto;

/** List of budgets with paging references. */
export type BillcomPaginatedBudgetsResponseDto =
	BillcomPaginationResponseDtoBudgetResponseDto;

/** List of card payments with paging references. */
export type BillcomPaginatedCardPaymentsResponseDto =
	BillcomPaginationResponseDtoCardPaymentResponseDto;

/** List of cards with paging references. */
export type BillcomPaginatedCardsResponseDto =
	BillcomPaginationResponseDtoCardResponseDto;

/** List of custom fields with paging references. */
export type BillcomPaginatedCustomFieldResponseDto =
	BillcomPaginationResponseDtoCustomFieldResponseDto;

/** List of custom field rules with paging references. */
export type BillcomPaginatedCustomFieldRulesResponseDto =
	BillcomPaginationResponseDtoCustomFieldRuleResponseDto;

/** List of custom fields with paging references. */
export type BillcomPaginatedCustomFieldValuesResponseDto =
	BillcomPaginationResponseDtoCustomFieldValueResponseDto;

/** List of reimbursements with paging references. */
export type BillcomPaginatedReimbursementsResponseDto =
	BillcomPaginationResponseDtoReimbursementResponseDto;

/** List of transactions with paging references. */
export type BillcomPaginatedTransactionsResponseDto =
	BillcomPaginationResponseDtoTransactionResponseDto;

/** List of transaction custom field values with paging references. */
export type BillcomPaginatedTxCFValueResponseDto =
	BillcomPaginationResponseDtoCustomFieldValueDto;

/** List of users with paging references. */
export type BillcomPaginatedUsersResponseDto =
	BillcomPaginationResponseDtoUserResponseDto;

/** Pagination information. */
export type BillcomPaginationDtoEventWithRetriesDto = {
	nextPage?: string | null;
	results?: Array<BillcomEventWithRetriesDto> | null;
};

/** Pagination information. */
export type BillcomPaginationDtoSubscriptionResponseDto = {
	nextPage?: string | null;
	results?: Array<BillcomSubscriptionResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomPaginationResponseDtoBudgetMemberResponseDto = {
	/** Next page token */
	nextPage?: string | null;
	/** Previous page token */
	prevPage?: string | null;
	/** Results */
	results?: Array<BillcomBudgetMemberResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomPaginationResponseDtoBudgetResponseDto = {
	/** Next page token */
	nextPage?: string | null;
	/** Previous page token */
	prevPage?: string | null;
	/** Results */
	results?: Array<BillcomBudgetResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomPaginationResponseDtoCardPaymentResponseDto = {
	/** Next page token */
	nextPage?: string | null;
	/** Previous page token */
	prevPage?: string | null;
	/** Results */
	results?: Array<BillcomCardPaymentResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomPaginationResponseDtoCardResponseDto = {
	/** Next page token */
	nextPage?: string | null;
	/** Previous page token */
	prevPage?: string | null;
	/** Results */
	results?: Array<BillcomCardResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomPaginationResponseDtoCustomFieldResponseDto = {
	/** Next page token */
	nextPage?: string | null;
	/** Previous page token */
	prevPage?: string | null;
	/** Results */
	results?: Array<BillcomCustomFieldResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomPaginationResponseDtoCustomFieldRuleResponseDto = {
	/** Next page token */
	nextPage?: string | null;
	/** Previous page token */
	prevPage?: string | null;
	/** Results */
	results?: Array<BillcomCustomFieldRuleResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomPaginationResponseDtoCustomFieldValueDto = {
	/** Next page token */
	nextPage?: string | null;
	/** Previous page token */
	prevPage?: string | null;
	/** Results */
	results?: Array<BillcomCustomFieldValueDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomPaginationResponseDtoCustomFieldValueResponseDto = {
	/** Next page token */
	nextPage?: string | null;
	/** Previous page token */
	prevPage?: string | null;
	/** Results */
	results?: Array<BillcomCustomFieldValueResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomPaginationResponseDtoReimbursementResponseDto = {
	/** Next page token */
	nextPage?: string | null;
	/** Previous page token */
	prevPage?: string | null;
	/** Results */
	results?: Array<BillcomReimbursementResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomPaginationResponseDtoTransactionResponseDto = {
	/** Next page token */
	nextPage?: string | null;
	/** Previous page token */
	prevPage?: string | null;
	/** Results */
	results?: Array<BillcomTransactionResponseDto> | null;
};

/** Response from a list API request with paging references. */
export type BillcomPaginationResponseDtoUserResponseDto = {
	/** Next page token */
	nextPage?: string | null;
	/** Previous page token */
	prevPage?: string | null;
	/** Results */
	results?: Array<BillcomUserResponseDto> | null;
};

/** Parent enterprise organization of an enterprise organization */
export type BillcomParentEnterpriseOrganizationDto = {
	/** BILL-generated ID of the parent enterprise organization */
	id?: string | null;
	hierarchyType?: (BillcomEnterpriseOrganizationType & BillcomJsonValue) | null;
};

/** Enum for PayByType. */
export type BillcomPayByType = string;

/** Payment classifications dto. */
export type BillcomPaymentClassificationsDto = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	chartOfAccountId?: string | null;
};

/** Common payment information POJO. */
export type BillcomPaymentInformationCommon = {
	/** Vendor name for check and electronic payments. This field is overridden when you connect with a vendor in the BILL network. */
	payeeName?: string | null;
	/** Vendor email address for receiving payment information. BILL uses the vendor `email` value when this payment `email` value is not set. */
	email?: string | null;
};

/** The type PaymentInformationResponse. */
export type BillcomPaymentInformationResponse =
	BillcomPaymentInformationCommon & {
		/** Last payment date */
		lastPaymentDate?: string | null;
		payByType?: (BillcomPayByType & BillcomJsonValue) | null;
		payBySubType?: (BillcomDisbursementSubType & BillcomJsonValue) | null;
		transferMethod?: (BillcomTransferMethod & BillcomJsonValue) | null;
		virtualCard?: (BillcomVirtualCard & BillcomJsonValue) | null;
		bankAccount?:
			| (BillcomVendorBankAccountResponseDto & BillcomJsonValue)
			| null;
		paymentPurpose?: (BillcomPaymentPurposeResponse & BillcomJsonValue) | null;
	};

/** Payments options response dto. */
export type BillcomPaymentOptionsResponseDto = {
	/** BILL-generated ID of the vendor to be paid. The value begins with `009`. */
	vendorId?: string | null;
	/** Vendor payment amount */
	amount?: number | null;
	fundingOptions?: (BillcomFundingOptions & BillcomJsonValue) | null;
};

/** Payment purpose for vendor. */
export type BillcomPaymentPurpose = {
	/** Set as `true` if payment purpose information is required. If `required` is set as `false`, `paymentPurpose` information is not required in your create vendor or payment API request. */
	required?: boolean | null;
	type?: (BillcomPaymentPurposeType & BillcomJsonValue) | null;
	/** Available payment purpose codes */
	codes?: Array<BillcomNameValue> | null;
};

/** Payment purpose code response. */
export type BillcomPaymentPurposeCodeResponse = {
	/** Name */
	name?: string | null;
	/** Value */
	value?: string | null;
};

/** Payment purpose response. */
export type BillcomPaymentPurposeResponse = {
	/** Payment purpose text */
	text?: string | null;
	code?: (BillcomPaymentPurposeCodeResponse & BillcomJsonValue) | null;
};

/** Type of payment purpose. */
export type BillcomPaymentPurposeType = string;

/** Payments response. */
export type BillcomPaymentResponseDto = {
	/** BILL-generated ID of the payment. The value begins with `stp`. */
	id?: string | null;
	/** BILL-generated ID of the vendor to be paid. The value begins with `009`. */
	vendorId?: string | null;
	/** Vendor name */
	vendorName?: string | null;
	/** BILL-generated ID of the bill to be paid. The value begins with `00n`. */
	billId?: string | null;
	/** List of bill payments. When a payment is applied to a bill, the bill payment is identified by a bill payment `id`. The value begins with `blp`. */
	billPayments?: Array<BillcomBillPayment> | null;
	/** Bill payment description. This value is included in the check memo or in the bank descriptor for electronic payments. */
	description?: string | null;
	/** Payment process date in the `yyyy-MM-dd` format. On this date, BILL starts processing the payment and starts withdrawing funds from the sender's funding account. */
	processDate?: string | null;
	fundingAccount?: (BillcomFundingAccountResponse & BillcomJsonValue) | null;
	/** Payment amount. For a payment in an international currency (not USD), this value is in the local currency. */
	amount?: number | null;
	processingOptions?:
		| (BillcomProcessingOptionsResponse & BillcomJsonValue)
		| null;
	/** Payment transaction reference used as an external identifier. You can set this field as a unique alphanumeric value for your system to track the payment transaction. The value must be 50 characters or fewer. If you do not set `transactionNumber`, BILL sets this field as a unique alphanumeric… */
	transactionNumber?: string | null;
	/** BILL-generated bill payment confirmation value */
	confirmationNumber?: string | null;
	status?: (BillcomPaymentStatus & BillcomJsonValue) | null;
	/** Exchange rate for the payment in an international currency (not USD) */
	exchangeRate?: number | null;
	/** Payment amount in USD */
	fundingAmount?: number | null;
	/** Payment source. * `true`: Payment is made with BILL (online) * `false`: Payment is made outside BILL and then recorded in BILL (offline) */
	onlinePayment?: boolean | null;
	disbursementType?: (BillcomDisbursementType & BillcomJsonValue) | null;
	/** Remittance email address set for the vendor */
	remittanceEmail?: string | null;
	/** Payment created date and time */
	createdTime?: string | null;
	/** Payment updated date and time */
	updatedTime?: string | null;
	/** BILL-generated ID of the user that created the payment. The value begins with `006`. */
	createdBy?: string | null;
	/** Void request information */
	voidInfo?: Array<BillcomVoidInfo> | null;
	disbursementStatus?: (BillcomDisbursementStatus & BillcomJsonValue) | null;
	disbursementInfo?: (BillcomDisbursementInfo & BillcomJsonValue) | null;
	paymentPurpose?: (BillcomPaymentPurposeResponse & BillcomJsonValue) | null;
	/** Card funding purpose */
	cardFundingPurpose?: string | null;
	/** This field is set as `true` if a cancel payment request is submitted. **Note**: If the payment is cancelled, the payment `status` is set as `CANCELLED`. */
	cancelRequestSubmitted?: boolean | null;
	singleStatus?: (BillcomPaymentSingleStatus & BillcomJsonValue) | null;
};

export type BillcomPaymentSingleStatus = string;

/** The enum Payment status dto. */
export type BillcomPaymentStatus = string;

/** PaymentTerm response DTO. */
export type BillcomPaymentTermResponseDto = {
	/** BILL-generated ID of the payment term. The value begins with `00p`. */
	id?: string | null;
	/** Payment term name */
	name?: string | null;
	/** Number of days until payment is due */
	daysDue?: number | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Payment vendor credit response DTO. */
export type BillcomPaymentVendorCreditResponseDto = {
	/** BILL-generated ID of the vendor credit applied to the bill payment. The value begins with `vcr`. */
	id?: string | null;
	/** Credit amount */
	amount?: number | null;
};

/** PeriodIntervalType. */
export type BillcomPeriodIntervalType = string;

/** Period for scheduling a recurring bill. */
export type BillcomPeriodResponse = string;

/** Plan Term. */
export type BillcomPlanTerm = {
	/** Plan charge type */
	type?: string | null;
	name?: (BillcomPlanTermItemName & BillcomJsonValue) | null;
	/** Plan charge tier */
	tier?: number | null;
	/** Quantity for the plan charge */
	quantity?: number | null;
	/** Plan charge */
	price?: number | null;
};

/** The enum plan term item name. */
export type BillcomPlanTermItemName = string;

/** Organization price plan response. */
export type BillcomPricePlanResponseDto = {
	/** BILL-generated ID of the price plan. The value begins with `ppl`. */
	id?: string | null;
	/** Price plan name */
	name?: string | null;
	/** Price plan monthly subscription fee */
	monthlyPrice?: number | null;
	/** Set as `true` if the price plan allows a trial */
	allowTrial?: boolean | null;
	/** Set as `true` if the price plan has per-user pricing */
	priceVariesPerUser?: boolean | null;
	/** Terms and conditions for additional charges in the price plan. These charges are for price plan features based on a combination of charge `type`, `tier`, `quantity`, and `price`. */
	planTerms?: Array<BillcomPlanTerm> | null;
};

/** User provided options for processing the payments request. */
export type BillcomProcessingOptionsResponse = {
	/** Set as `true` to use BILL Pay Faster. This field is required if `requestCheckDeliveryType` is set. See [Payments](https://developer.bill.com/docs/ap-payments) in the Guides section for information about BILL Pay Faster payments. */
	requestPayFaster?: boolean | null;
	/** * Set as `false` to create a vendor payment for an existing bill. * Set as `true` to create a bill for a vendor payment. If `createBill` is `true`, do not set `billId` in your payment request. */
	createBill?: boolean | null;
	requestCheckDeliveryType?:
		| (BillcomCheckDeliveryTypeResponse & BillcomJsonValue)
		| null;
};

/** Credit information for a single card network program. */
export type BillcomProgramCreditInfoResponseDto = {
	network?: (BillcomCardNetworkType & BillcomJsonValue) | null;
	/** Accrued balance of the program (cleared and pending), in dollars. `0.00` if not set. */
	balance?: number | null;
	/** Credit limit of the program, in dollars. `0.00` if not set. */
	creditLimit?: number | null;
	/** Credit limit still available for the program, in dollars. `0.00` if not set. */
	availableCreditLimit?: number | null;
};

/** ProgramNetworkType enum for Spend \& Expense Transactions. */
export type BillcomProgramNetworkType = string;

/** DTO representing an image from the Spend API. */
export type BillcomReceiptImage = {
	/** Receipt file name */
	filename?: string | null;
	/** BILL-generated UUID for the receipt image */
	uuid?: string | null;
};

/** ReceiptStatusType enum for Spend \& Expense Transactions. */
export type BillcomReceiptStatusType = string;

/** ReceiptSyncStatusType enum for Spend \& Expense Transactions. */
export type BillcomReceiptSyncStatusType = string;

/** Receivable funding account type for receivable payment API. */
export type BillcomReceivableFundingAccountTypeResponse = string;

/** Receivable Payment response. */
export type BillcomReceivablePaymentResponseDto = {
	/** BILL-generated ID of the received payment. The value begins with `0rp`. */
	id?: string | null;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId?: string | null;
	/** List of invoice payments */
	invoicePayments?: Array<BillcomInvoicePay> | null;
	/** Invoice payment description. This value is included in the check memo or in the bank descriptor for electronic payments. */
	description?: string | null;
	/** Received payment date. Funds are withdrawn from the customer bank account on this date. */
	paymentDate?: string | null;
	fundingAccount?: (BillcomFundingAccount & BillcomJsonValue) | null;
	receivablesAccount?: (BillcomReceivablesAccount & BillcomJsonValue) | null;
	/** Received payment amount. For a payment in an international currency (not USD), this value is in the local currency. */
	amount?: number | null;
	/** Unapplied received payment amount. This value is available for an overpayment, double payment, or customer payment not currently linked to an invoice. */
	unappliedAmount?: number | null;
	/** Convenience fee charged to the customer */
	convenienceFeeAmount?: number | null;
	receivablesType?:
		| (BillcomInvoicePaymentTypeResponse & BillcomJsonValue)
		| null;
	status?: (BillcomRecordInvoicePaymentStatus & BillcomJsonValue) | null;
	/** Received payment reference number */
	referenceNumber?: string | null;
	/** Information about how the received payment is recorded. * `true`: The payment is received with BILL * `false`: The payment is received outside BILL, and then recorded in BILL */
	onlinePayment?: boolean | null;
	/** Received payment created date and time */
	createdTime?: string | null;
	/** Received payment updated date and time */
	updatedTime?: string | null;
};

/** Disbursement Account object. */
export type BillcomReceivablesAccount = {
	/** BILL-generated ID of the received payment funding account */
	id?: string | null;
	type?:
		| (BillcomReceivableFundingAccountTypeResponse & BillcomJsonValue)
		| null;
	/** Name of the bank for the received payment account */
	bankName?: string | null;
	/** Bank account number (masked, showing only last 4 digits). Full account number is never returned. */
	accountNumber?: string | null;
};

/** Record bill pay response dto. */
export type BillcomRecordBillPayResponseDto = {
	/** BILL-generated ID of the bill payment. The value begins with `blp`. */
	id?: string | null;
	/** BILL-generated ID of the bill. The value begins with `00n`. */
	billId?: string | null;
	/** Payment amount */
	amount?: number | null;
	/** Vendor credits applied to the bill payment */
	vendorCredits?: Array<BillcomPaymentVendorCreditResponseDto> | null;
};

/** Record invoice details response. */
export type BillcomRecordInvoiceItemResponseDto = {
	/** BILL-generated ID of the invoice. The value begins with `00e`. */
	id?: string | null;
	/** Invoice payments */
	payments?: Array<BillcomInvoicePayment> | null;
};

/** Record Invoice payment status enum. */
export type BillcomRecordInvoicePaymentStatus = string;

/** Record AR payment response. */
export type BillcomRecordInvoiceResponseDto = {
	/** BILL-generated ID of the received payment. The value begins with `0rp`. */
	id?: string | null;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId?: string | null;
	paymentType?: BillcomInvoicePaymentTypeResponse | null;
	/** Invoice payment date. The value is in the `yyyy-MM-dd` format. */
	paymentDate?: string | null;
	/** Payment amount */
	amount?: number | null;
	/** Unapplied payment amount */
	unappliedAmount?: number | null;
	status?: (BillcomRecordInvoicePaymentStatus & BillcomJsonValue) | null;
	/** Payment description */
	description?: string | null;
	/** List of invoice payments */
	invoices?: Array<BillcomRecordInvoiceItemResponseDto> | null;
};

/** Record offline payment response dto. */
export type BillcomRecordPaymentResponseDto = {
	/** BILL-generated ID of the payment. The value begins with `stp`. */
	id?: string | null;
	/** BILL-generated ID of the vendor. The value begins with `009`. */
	vendorId?: string | null;
	/** BILL-generated ID of the bill. The value begins with `00n`. */
	billId?: string | null;
	/** List of bill payments */
	billPayments?: Array<BillcomRecordBillPayResponseDto> | null;
	/** Payment description */
	description?: string | null;
	/** Payment process date. The value is in the `yyyy-MM-dd` format. */
	processDate?: string | null;
	/** Payment amount. For a payment in an international currency (not USD), this value is in the local currency. */
	amount?: number | null;
	/** BILL-generated alphanumeric payment identification value */
	transactionNumber?: string | null;
	/** BILL-generated bill payment confirmation value */
	confirmationNumber?: string | null;
	status?: (BillcomPaymentStatus & BillcomJsonValue) | null;
	/** Exchange rate for the payment in an international currency (not USD) */
	exchangeRate?: number | null;
	/** Payment amount in USD */
	fundingAmount?: number | null;
	/** Payment source. * `true`: Payment is made with BILL (online) * `false`: Payment is made outside BILL and then recorded in BILL (offline) This field is set as `false` for the Record AP payment operation. */
	onlinePayment?: boolean | null;
	disbursementType?: (BillcomDisbursementType & BillcomJsonValue) | null;
	/** Remittance email address set for the vendor */
	remittanceEmail?: string | null;
	/** Payment created date and time */
	createdTime?: string | null;
	/** Payment updated date and time */
	updatedTime?: string | null;
	/** BILL-generated ID of the user that created the payment. The value begins with `006`. */
	createdBy?: string | null;
	disbursementStatus?: (BillcomDisbursementStatus & BillcomJsonValue) | null;
	singleStatus?: (BillcomPaymentSingleStatus & BillcomJsonValue) | null;
	/** Set as `true` to set the payment check as printable in your accounting system. Use this field only for check payments. */
	toPrintCheck?: boolean | null;
	classifications?:
		| (BillcomPaymentClassificationsDto & BillcomJsonValue)
		| null;
	/** Payment reference ID in your accounting system. Set this field with payment information, such as check number. */
	syncReference?: string | null;
	/** Set as `true` to sync the bill payment with your accounting system */
	allowExport?: boolean | null;
};

/** DTO for Bill Line Item classifications. */
export type BillcomRecurringBillLineItemClassificationsDto = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	chartOfAccountId?: string | null;
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	accountingClassId?: string | null;
	/** BILL-generated ID of the department. The value begins with `0de`. */
	departmentId?: string | null;
	/** BILL-generated ID of the employee. The value begins with `emp`. */
	employeeId?: string | null;
	/** BILL-generated ID of the job. The value begins with `job`. */
	jobId?: string | null;
	/** BILL-generated ID of the location. The value begins with `loc`. */
	locationId?: string | null;
	/** BILL-generated ID of the item. The value begins with `0ii`. */
	itemId?: string | null;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId?: string | null;
};

/** Payment info for a recurring bill. */
export type BillcomRecurringBillPaymentInformation = {
	/** BILL-generated ID of the bank account used to pay each bill. The value begins with `bac`. */
	bankAccountId?: string | null;
	/** BILL-generated ID of the card account used to pay each bill. The value begins with `cat`. */
	cardAccountId?: string | null;
};

/** User provided options for processing the recurring payment. */
export type BillcomRecurringBillProcessingOptions = {
	/** Set as `true` to enable auto-payment for each bill */
	autoPayment?: boolean | null;
};

/** Recurring bills read response. */
export type BillcomRecurringBillReadResponseDto =
	BillcomRecurringBillResponseDto & {
		/** Vendor name */
		vendorName?: string | null;
	};

/** Recurring bills response. */
export type BillcomRecurringBillResponseDto = {
	/** BILL-generated ID of the recurring bill. The value begins with `btp`. */
	id?: string | null;
	/** Set as `true` if the recurring bill is archived */
	archived?: boolean | null;
	/** BILL-generated ID of the vendor. The value begins with `009`. */
	vendorId?: string | null;
	/** Recurring bill description */
	description?: string | null;
	/** Number of bills generated from this recurring bill */
	billsCount?: number | null;
	/** Recurring bill total amount */
	amount?: number | null;
	/** Set as `true` if the recurring bill is expired */
	expired?: boolean | null;
	schedule?: (BillcomScheduleResponse & BillcomJsonValue) | null;
	/** Recurring bill line item information */
	recurringBillLineItems?: Array<BillcomRecurringBillResponseLineItem> | null;
	processingOptions?:
		| (BillcomRecurringBillProcessingOptions & BillcomJsonValue)
		| null;
	paymentInformation?:
		| (BillcomRecurringBillPaymentInformation & BillcomJsonValue)
		| null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Line items that define a bill's overall amount. */
export type BillcomRecurringBillResponseLineItem = {
	/** BILL-generated ID of the recurring bill line item. The value begins with `tli`. */
	id?: string | null;
	/** Recurring bill line item amount. For a bill in an international currency (not USD), this value is in the local currency. */
	amount?: number | null;
	/** Recurring bill line item description */
	description?: string | null;
	/** Recurring bill line item price */
	price?: number | null;
	/** Recurring bill line item quantity */
	quantity?: number | null;
	classifications?:
		| (BillcomRecurringBillLineItemClassificationsDto & BillcomJsonValue)
		| null;
};

/** DTO for Recurring Invoice Line Item classifications. */
export type BillcomRecurringInvoiceLineItemClassificationsDto = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	chartOfAccountId?: string | null;
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	accountingClassId?: string | null;
	/** BILL-generated ID of the department. The value begins with `0de`. */
	departmentId?: string | null;
	/** BILL-generated ID of the job. The value begins with `job`. */
	jobId?: string | null;
	/** BILL-generated ID of the location. The value begins with `loc`. */
	locationId?: string | null;
	/** BILL-generated ID of the item. The value begins with `0ii`. */
	itemId?: string | null;
};

/** Recurring Invoice Line Item. */
export type BillcomRecurringInvoiceLineItemResponseDto = {
	/** BILL-generated ID of the recurring invoice line item. The value begins with `ril`. */
	id?: string | null;
	/** Recurring invoice line item amount. For a recurring invoice in an international currency (not USD), this value is in the local currency. */
	amount?: number | null;
	/** Recurring invoice line item description */
	description?: string | null;
	/** Recurring invoice line item unit price. For a recurring invoice in an international currency (not USD), this value is in the local currency. */
	price?: number | null;
	/** Recurring invoice line item unit quantity */
	quantity?: number | null;
	classifications?:
		| (BillcomRecurringInvoiceLineItemClassificationsDto & BillcomJsonValue)
		| null;
	/** Set as `true` if the recurring invoice line item is taxable */
	taxable?: boolean | null;
};

/** RecurringInvoice response Dto. */
export type BillcomRecurringInvoiceResponseDto = {
	/** BILL-generated ID of the recurring invoice. The value begins with `rit`. */
	id?: string | null;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId?: string | null;
	paymentTermId?: string | null;
	/** Recurring invoice line item description */
	description?: string | null;
	/** Set as `true` if the recurring invoice is archived */
	archived?: boolean | null;
	schedule?: (BillcomInvoiceScheduleResponse & BillcomJsonValue) | null;
	/** Recurring invoice line item information */
	recurringInvoiceLineItems?: Array<BillcomRecurringInvoiceLineItemResponseDto> | null;
	classifications?:
		| (BillcomInvoiceClassificationsDto & BillcomJsonValue)
		| null;
	/** Set as `true` to send an email to the customer when an invoice is created. */
	sendEmail?: boolean | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** API response for creating a reimbursement image upload URL. */
export type BillcomReimbursementImageUploadUrlResponseDto = {
	/** Pre-signed URL for uploading a receipt */
	url?: string | null;
};

/** DTO representing a reimbursement response. */
export type BillcomReimbursementResponseDto = {
	/** BILL-generated ID of the reimbursement */
	id?: string | null;
	/** BILL-generated UUID of the reimbursement */
	uuid?: string | null;
	/** Reimbursement amount */
	amount?: number | null;
	fulfillmentType?: (BillcomFulfillmentType & BillcomJsonValue) | null;
	/** Amount that must be added to the user funds for the user to have enough funds for this reimbursement */
	fundRequestAmount?: number | null;
	/** Amount that must be added to the budget for the user to have enough funds for this reimbursement */
	fundRequestBudgetAmount?: number | null;
	/** Merchant name for the expense */
	merchantName?: string | null;
	/** Reimbursement note. Use this field to describe the business purpose for the expense. */
	note?: string | null;
	/** Reimbursement request submission date and time */
	submittedTime?: string | null;
	/** Expense created date. The value is in the `yyyy-MM-dd` format. */
	occurredDate?: string | null;
	/** This field is set as `true` if the reimbursement has been deleted */
	retired?: boolean | null;
	status?: (BillcomReimbursementStatus & BillcomJsonValue) | null;
	type?: (BillcomReimbursementType & BillcomJsonValue) | null;
	/** ACH batch ID. You can use `batchId` to identify the set of reimbursements bundled together when funds are withdrawn from the company bank account. Reimbursements with the same `batchId` are withdrawn at the same time. */
	batchId?: string | null;
	/** ACH batch amount */
	batchAmount?: number | null;
	/** Reimbursement approval status history */
	statusHistory?: Array<BillcomStatusHistory> | null;
	/** BILL-generated ID of the budget to be used for the reimbursement */
	budgetId?: string | null;
	/** BILL-generated UUID of the budget to be used for the reimbursement */
	budgetUuid?: string | null;
	/** BILL-generated ID of the user to be reimbursed */
	userId?: string | null;
	/** BILL-generated UUID of the user to be reimbursed */
	userUuid?: string | null;
	/** List of reimbursement receipts */
	receipts?: Array<BillcomReceiptImage> | null;
	/** List of reimbursement custom fields and values */
	customFields?: Array<BillcomCustomFieldDto> | null;
};

/** Enum representing the status for a reimbursement in the Spend API. */
export type BillcomReimbursementStatus = string;

/** Enum representing the type for a reimbursement in the Spend API. */
export type BillcomReimbursementType = string;

/** Status of the response. */
export type BillcomResponseStatus = string;

/** Review class for Spend \& Expense Transactions. */
export type BillcomReview = {
	/** BILL-generated ID of the review */
	id?: string | null;
	/** Set as `true` if the transaction was approved */
	isApproved?: boolean | null;
	/** Review note */
	note?: string | null;
	/** Review created date and time */
	createdTime?: string | null;
	/** Review deleted date and time (if available) */
	deletedTime?: string | null;
	/** BILL-generated ID of the user who reviewed the transaction */
	reviewerId?: string | null;
	/** BILL-generated UUID of the user who reviewed the transaction */
	reviewerUuid?: string | null;
};

/** Spend \& Expense transactions reviewer information. */
export type BillcomReviewer = {
	approverType?: (BillcomApproverType & BillcomJsonValue) | null;
	/** Transaction review date and time */
	reviewedTime?: string | null;
	status?: (BillcomTransactionReviewerStatusType & BillcomJsonValue) | null;
	/** BILL-generated ID of the user assigned to review the transaction */
	userId?: string | null;
	/** BILL-generated UUID of the user assigned to review the transaction */
	userUuid?: string | null;
	/** Display name of the user assigned to review the transaction */
	userName?: string | null;
};

/** User roles response. */
export type BillcomRoleResponseDto = {
	/** BILL-generated ID of the user role. The value begins with `0po`. */
	id?: string | null;
	type?: (BillcomOrganizationUserRoleType & BillcomJsonValue) | null;
	/** User role description */
	description?: string | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
};

/** Spend \& Expense User Role type information. */
export type BillcomRoleType = string;

/** Rpps disbursement dto when the disbursement type is ACH to verified national vendor. */
export type BillcomRppsDisbursement = {
	/** ACH payment to verified national vendor sent date */
	sentDate?: string | null;
	/** ACH payment to verified national vendor arrives by date */
	arrivesByDate?: string | null;
	/** Payment trace number. This value is used to uniquely identify a payment in a batch. */
	traceNumber?: number | null;
	/** Payment batch number */
	batchNumber?: number | null;
};

/** Response enum of allowed keys for bill policy approval. */
export type BillcomRuleKeyResponse = string;

/** Rule value DTO. */
export type BillcomRuleValueDto = {
	/** Value */
	value?: string | null;
	/** Display name */
	displayName?: string | null;
};

/** Document Scan status. */
export type BillcomScanStatus = string;

/** Schedule properties for a recurring bill. */
export type BillcomScheduleResponse = {
	period?: (BillcomPeriodResponse & BillcomJsonValue) | null;
	/** Bill frequency per time `period`. For example, if the time `period` is `MONTHLY` and `frequency` is `3`, a bill is generated once every 3 months. */
	frequency?: number | null;
	/** Due date for the next bill. This value is in the `yyyy-MM-dd` format. */
	nextDueDate?: string | null;
	/** End date for the recurring bills schedule. Recurring bills stop on the `endDate`. This value is in the `yyyy-MM-dd` format. */
	endDate?: string | null;
	/** Number of days before `nextDueDate` when the next bill is generated. If the date has occurred in the past for one or more bills, all those bills are generated. */
	daysInAdvance?: number | null;
};

/** Scheduled payment DTO. */
export type BillcomScheduledPaymentDto = {
	/** BILL-generated ID of the bill. The value begins with `00n`. */
	billId?: string | null;
};

/** Whether the new security key was stored on the account. */
export type BillcomSecurityKeyDto = {
	/** True when the subscription's securityKey (BILL returns it once) was stored on the account (webhook_signature) for the webhook signature check; the key itself is never returned. False when the account could not store it: run webhookSubscriptions.rotateSecurityKey once storage works. */
	securityKeyStored?: boolean | null;
	/** The X-Idempotent-Key sent with this call (the caller's, or a UUID4 made by Corsair). Send it again as idempotencyKey to retry the same call. */
	idempotencyKey?: string | null;
};

/** Login session info. */
export type BillcomSessionInfoResponseDto = {
	/** BILL-generated ID of the current organization */
	organizationId?: string | null;
	/** BILL-generated ID of the current user */
	userId?: string | null;
	mfaStatus?: (BillcomMfaStatus & BillcomJsonValue) | null;
	/** This field is set as `true` when MFA is disabled at the developer key level. All organizations that are linked to this developer key do not require MFA. */
	mfaBypass?: boolean | null;
};

/** Simple DTO to respond to requests with a status of "success". */
export type BillcomSpendStatusDto = {
	/** Status of the request, e.g. "SUCCESS" */
	status?: string | null;
};

/** The type Delete response dto. */
export type BillcomStatusDto = {
	status?: (BillcomResponseStatus & BillcomJsonValue) | null;
};

/** DTO representing an action that happened on a reimbursement from the Spend API. */
export type BillcomStatusHistory = {
	/** BILL-generated ID of the user that approved or denied the reimbursement */
	actorId?: string | null;
	actorRole?: (BillcomActorRole & BillcomJsonValue) | null;
	/** Reimbursement action date and time */
	occurredTime?: string | null;
	/** Reimbursement action note */
	note?: string | null;
	status?: (BillcomReimbursementStatus & BillcomJsonValue) | null;
};

/** Subscription change actor information. */
export type BillcomSubscriptionActorDto = string;

/** Subscription events information. */
export type BillcomSubscriptionEventDto = {
	/** Event type */
	type?: string | null;
	/** Event type version */
	version?: string | null;
};

/** Subscription response information. */
export type BillcomSubscriptionResponseDto = {
	/** BILL-generated ID of the subscription */
	id?: string | null;
	/** Subscription name */
	name?: string | null;
	/** BILL-generated ID of the organization. BILL sends you event notifications only for the BILL organization used to set up a subscription. */
	organizationId?: string | null;
	status?: (BillcomSubscriptionStatusWithActorDto & BillcomJsonValue) | null;
	/** Subscription events information. You can retrieve event `type` and `version` with `GET /v3/events/catalog`. */
	events?: Array<BillcomSubscriptionEventDto> | null;
	/** Event notification URL. The URL must be HTTPS. BILL uses this URL to send you event notifications. */
	notificationUrl?: string | null;
	/** Subscription created date and time */
	createdTime?: string | null;
	/** Subscription updated date and time */
	updatedTime?: string | null;
};

/** Subscription status and change actor information. */
export type BillcomSubscriptionStatusWithActorDto = {
	/** Set as `true` if the subscription is enabled. When you create a new subscription, this value is set as `true` by default. */
	enabled?: boolean | null;
	/** Reason for changing the subscription status. This field is used by BILL for informing you when the `enabled` field is set as `false`. */
	reason?: string | null;
	actor?: (BillcomSubscriptionActorDto & BillcomJsonValue) | null;
};

/** Subscription and security key information. */
export type BillcomSubscriptionWithSecurityKeyResponseDto = {
	/** BILL-generated ID of the subscription */
	id?: string | null;
	/** Subscription name */
	name?: string | null;
	/** BILL-generated ID of the organization. BILL sends you event notifications only for the BILL organization used to set up a subscription. */
	organizationId?: string | null;
	status?: (BillcomSubscriptionStatusWithActorDto & BillcomJsonValue) | null;
	/** Subscription events information. You can retrieve event `type` and `version` with `GET /v3/events/catalog`. */
	events?: Array<BillcomSubscriptionEventDto> | null;
	/** Event notification URL. The URL must be HTTPS. BILL uses this URL to send you event notifications. */
	notificationUrl?: string | null;
	/** Subscription created date and time */
	createdTime?: string | null;
	/** Subscription updated date and time */
	updatedTime?: string | null;
	/** True when the subscription's securityKey (BILL returns it once) was stored on the account (webhook_signature) for the webhook signature check; the key itself is never returned. False when the account could not store it: run webhookSubscriptions.rotateSecurityKey once storage works. */
	securityKeyStored?: boolean | null;
	/** The X-Idempotent-Key sent with this call (the caller's, or a UUID4 made by Corsair). Send it again as idempotencyKey to retry the same call. */
	idempotencyKey?: string | null;
};

/** The enum Tax id type enum. */
export type BillcomTaxIdTypeResponse = string;

/** Enum representing the status of a 3D Secure (3DS) challenge. */
export type BillcomThreeDsChallengeStatus = string;

/** Response dto for three ds response. */
export type BillcomThreeDsResponseDto = {
	/** BILL-generated ID of the 3D Secure response */
	id?: string | null;
	status?: (BillcomThreeDsChallengeStatus & BillcomJsonValue) | null;
};

/** Transactions response. */
export type BillcomTransactionResponseDto = {
	/** BILL-generated ID of the transaction */
	id?: string | null;
	/** BILL-generated UUID of the transaction */
	uuid?: string | null;
	/** BILL-generated IDs of child transactions associated with the current transaction */
	childTransactionIds?: Array<string> | null;
	/** BILL-generated IDs of child transactions associated with the current transaction */
	childTransactionUuids?: Array<string> | null;
	/** Set as `true` if the transaction is locked */
	isLocked?: boolean | null;
	/** Set as `true` if the transaction is reconciled */
	isReconciled?: boolean | null;
	transactionType?: (BillcomTransactionType & BillcomJsonValue) | null;
	/** BILL-generated ID of the parent transaction. This field is set on child transactions when a parent transaction is split. */
	parentTransactionId?: string | null;
	/** BILL-generated ID of the user who created the transaction */
	userId?: string | null;
	/** BILL-generated UUID of the user who created the transaction */
	userUuid?: string | null;
	/** Display name of the user who created the transaction */
	userName?: string | null;
	/** Raw merchant name for the transaction */
	rawMerchantName?: string | null;
	/** Readable (cleaned) merchant name for the transaction */
	merchantName?: string | null;
	/** BILL-generated ID of the budget linked with the transaction */
	budgetId?: string | null;
	/** BILL-generated UUID of the budget linked with the transaction */
	budgetUuid?: string | null;
	/** Name of the budget linked with the transaction */
	budgetName?: string | null;
	/** BILL-generated UUID of the parent budget linked with the transaction */
	parentBudgetUuid?: string | null;
	/** BILL-generated ID of the originating authorization transaction */
	originalAuthTransactionId?: string | null;
	/** BILL-generated UUID of the originating authorization transaction. After a transaction is authorized, it is set as cleared when it is complete. The `originalAuthTransactionUuid` ties the cleared transaction to the authorized transaction. The value is `null` when the transaction is not authorized. */
	originalAuthTransactionUuid?: string | null;
	/** Set as `true` if the transaction is a credit */
	isCredit?: boolean | null;
	currencyData?: (BillcomCurrencyData & BillcomJsonValue) | null;
	/** Set as `true` if a receipt is required to complete the transaction */
	receiptRequired?: boolean | null;
	/** Set as `true` if a review is required to complete the transaction */
	reviewRequired?: boolean | null;
	status?: (BillcomTransactionStatusTagType & BillcomJsonValue) | null;
	/** Created date and time */
	occurredTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
	/** Transaction authorized date and time */
	authorizedTime?: string | null;
	/** Set as `true` if the transaction has all the required fields completed */
	complete?: boolean | null;
	/** Points awarded for the transaction. This value is `0` until the transaction is cleared. **Note**: Only `ADMIN` users can view any awarded points. */
	pointsAwarded?: number | null;
	/** Transaction custom fields information */
	customFields?: Array<BillcomCustomFieldDto> | null;
	/** List of receipts attached to the transaction */
	receipts?: Array<BillcomReceiptImage> | null;
	network?: (BillcomProgramNetworkType & BillcomJsonValue) | null;
	/** Set as `true` if the transaction is the parent of another transaction */
	isParent?: boolean | null;
	/** Transaction review information */
	reviews?: Array<BillcomReview> | null;
	/** Transaction amount including fees. When `amount` is negative, the transaction is a reversal or refund. * **Reversal**: For a reversal (cancel before funds are settled), `transactionType` is set as `AUTHORIZATION` and `amount` is a negative value. * **Refund**: For a refund (cancel after funds… */
	amount?: number | null;
	/** Transaction amount not including fees */
	transactedAmount?: number | null;
	/** Sum of transaction fees (including `foreignExchangeFee`) */
	fees?: number | null;
	/** Foreign exchange fee for the transaction (if any) */
	foreignExchangeFee?: number | null;
	receiptStatus?: (BillcomReceiptStatusType & BillcomJsonValue) | null;
	/** BILL-generated ID of the cleared transaction. Use this ID to identify the transaction after it is cleared. */
	matchedClearTransactionId?: string | null;
	/** BILL-generated UUID of the cleared transaction. Use this ID to identify the transaction after it is cleared. */
	matchedClearTransactionUuid?: string | null;
	/** Accounting system integration information */
	accountingIntegrationTransactions?: Array<BillcomAccountingIntegrationTransaction> | null;
	/** Transaction reviewers information */
	reviewers?: Array<BillcomReviewer> | null;
	/** BILL-generated ID of the card used to make the transaction */
	cardId?: string | null;
	/** BILL-generated UUID of the card used to make the transaction */
	cardUuid?: string | null;
	/** Last four digits of the card number used to make the transaction */
	cardLastFour?: string | null;
	cardType?: (BillcomCardType & BillcomJsonValue) | null;
	receiptSyncStatus?: (BillcomReceiptSyncStatusType & BillcomJsonValue) | null;
	/** Merchant category code */
	merchantCategoryCode?: string | null;
	/** Human-readable transaction decline reason. This field is available when `transactionType` is set as `DECLINE`. */
	declineReason?: string | null;
	/** Transaction decline reason code. This field is available when `transactionType` is set as `DECLINE`. */
	declineInternalReasonCode?: string | null;
	/** Set as `true` if a physical card was present for the transaction */
	cardPresent?: boolean | null;
	merchantLocation?: (BillcomTxMerchantLocationDto & BillcomJsonValue) | null;
	disputeStatus?: (BillcomDisputeStatusType & BillcomJsonValue) | null;
};

/** Spend \& Expense transactions reviewer status type. */
export type BillcomTransactionReviewerStatusType = string;

/** StatusTag enum for Spend \& Expense Transactions. */
export type BillcomTransactionStatusTagType = string;

/** TransactionType. */
export type BillcomTransactionType = string;

/** International Payment Transfer Method. */
export type BillcomTransferMethod = string;

/** Transaction merchant address info. */
export type BillcomTxMerchantLocationDto = {
	/** Merchant city */
	city?: string | null;
	/** Merchant state or region */
	state?: string | null;
	/** Merchant zip or postal code */
	postalCode?: string | null;
	/** Merchant country */
	country?: string | null;
};

/** Vendor Credit Create Request Line Item. */
export type BillcomUpdateVendorCreditLineItemDto = {
	/** BILL-generated ID of the vendor credit line item. The value begins with `vci`. */
	id?: string | null;
	/** Vendor credit line item description */
	description?: string | null;
	/** Vendor credit line item amount. For a vendor credit in an international currency (not USD), this value is in the local currency. */
	amount?: number | null;
	classifications?:
		| (BillcomVendorCreditLineItemClassificationsDto & BillcomJsonValue)
		| null;
};

/** Document upload status. */
export type BillcomUploadStatus = string;

/** User level permission response DTO. */
export type BillcomUserPermission = {
	/** This field is set as `true` if you can make online payments */
	payOnline?: boolean | null;
};

/** Users response. */
export type BillcomUserResponseDto = {
	/** BILL-generated ID of the user */
	id?: string | null;
	/** BILL-generated UUID of the user */
	uuid?: string | null;
	/** User first name */
	firstName?: string | null;
	/** User last name */
	lastName?: string | null;
	/** User email address */
	email?: string | null;
	/** Receipt categorization email address */
	receiptEmail?: string | null;
	/** Set as `true` if the user is deleted */
	retired?: boolean | null;
	/** Set as `true` if the company email address is set for the user */
	useCompanyMailingAddress?: boolean | null;
	/** Set as `true` if SMS notifications are enabled for the user */
	smsOptIn?: boolean | null;
	/** Set as `true` if the user date of birth is set */
	hasDateOfBirth?: boolean | null;
	role?: (BillcomRoleType & BillcomJsonValue) | null;
	/** User phone number */
	phoneNumber?: string | null;
	/** User created date and time */
	createdTime?: string | null;
};

/** User roles response. */
export type BillcomUserRoleResponseDto = {
	/** BILL-generated ID of the user role. The value begins with `0po`. */
	id?: string | null;
	type?: (BillcomOrganizationUserRoleType & BillcomJsonValue) | null;
	/** User role description */
	description?: string | null;
};

/** Valid exchange rate range information for the Exchange Rate Response DTO. */
export type BillcomValidExchangeRateRangeDto = {
	/** Amount range start */
	from?: number | null;
	/** Amount range end */
	to?: number | null;
};

/** Vendor configuration validation information. */
export type BillcomValidations = {
	fields?: Array<BillcomField> | null;
};

/** Virtual card disbursement dto when the disbursement type is virtual card. */
export type BillcomVcardDisbursement = {
	/** Virtual card payment arrives by date */
	arrivesByDate?: string | null;
	/** Date until when the card is valid */
	validUntil?: string | null;
	/** Masked number for virtual card */
	last4CardNumber?: string | null;
};

/** Vendor bank account details */
export type BillcomVendorBankAccountRequestDto = {
	/** Vendor bank account name */
	nameOnAccount?: string | null;
	/** Vendor bank account number. This field is required for enabling electronic payments to vendors. See [Create an international vendor](https://developer.bill.com/docs/creating-an-international-vendor) for more information on how to set up vendor payment information for an international (not US)… */
	accountNumber?: string | null;
	/** Vendor bank routing number. This field is required for enabling electronic payments to vendors. This field is empty for an IBAN `accountNumber`. See [Create an international vendor](https://developer.bill.com/docs/creating-an-international-vendor) for more information on how to set up vendor… */
	routingNumber?: string | null;
	type?: (BillcomBankAccountType & BillcomJsonValue) | null;
	ownerType?: (BillcomBankAccountOwnerType & BillcomJsonValue) | null;
	/** International bank account regulatory information. The `name` and `value` fields are required for each required bank account regulatory field. See [Create an international vendor](https://developer.bill.com/docs/creating-an-international-vendor) for more information on how to set `regulatoryFields`. */
	regulatoryFields?: Array<BillcomNameValue> | null;
	paymentCurrency?: (BillcomCurrencyCode & BillcomJsonValue) | null;
};

/** Bank account details for a Vendor. */
export type BillcomVendorBankAccountResponseDto =
	BillcomVendorBankAccountRequestDto & {
		bankInfo?: (BillcomBankInfo & BillcomJsonValue) | null;
		status?: (BillcomBankAccountStatus & BillcomJsonValue) | null;
	};

/** BankAccountStatus. */
export type BillcomVendorBankAccountStatusResponse = string;

/** Vendor configuration response. */
export type BillcomVendorConfigurationResponseDto = {
	internationalPayments?: BillcomIntlPmtsConfigurationResponseDto | null;
};

/** Response Dto for bulk vendor credit. */
export type BillcomVendorCreditBulkResponseDto = {
	/** List of vendor credits */
	vendorCredits?: Array<BillcomVendorCreditResponseDto> | null;
};

/** DTO for Bill Line Item classifications. */
export type BillcomVendorCreditLineItemClassificationsDto = {
	/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
	chartOfAccountId?: string | null;
	/** BILL-generated ID of the accounting class. The value begins with `cls`. */
	accountingClassId?: string | null;
	/** BILL-generated ID of the department. The value begins with `0de`. */
	departmentId?: string | null;
	/** BILL-generated ID of the job. The value begins with `job`. */
	jobId?: string | null;
	/** BILL-generated ID of the location. The value begins with `loc`. */
	locationId?: string | null;
	/** BILL-generated ID of the item. The value begins with `0ii`. */
	itemId?: string | null;
	/** BILL-generated ID of the employee. The value begins with `emp`. */
	employeeId?: string | null;
	/** BILL-generated ID of the customer. The value begins with `0cu`. */
	customerId?: string | null;
};

/** Vendor Credit Create Request Line Item. */
export type BillcomVendorCreditLineItemResponseDto = {
	/** BILL-generated ID of the vendor credit line item. The value begins with `vci`. */
	id?: string | null;
	/** Vendor credit line item description */
	description?: string | null;
	/** Vendor credit line item amount. For a vendor credit in an international currency (not USD), this value is in the local currency. */
	amount?: number | null;
	classifications?:
		| (BillcomVendorCreditLineItemClassificationsDto & BillcomJsonValue)
		| null;
};

/** VendorCredit response Dto. */
export type BillcomVendorCreditResponseDto = {
	/** BILL-generated ID of the vendor credit. The value begins with `vcr`. */
	id?: string | null;
	/** BILL-generated ID of the vendor. The value begins with `009`. */
	vendorId?: string | null;
	/** User-generated vendor credit number. This value can be in your chosen number scheme. */
	referenceNumber?: string | null;
	/** Vendor credit issued date. This value is in the `yyyy-MM-dd` format. */
	creditDate?: string | null;
	/** Vendor credit description */
	description?: string | null;
	/** Set as `true` if the vendor credit is archived */
	archived?: boolean | null;
	/** BILL-generated ID of the chart of accounts used when the vendor credit is applied to a bill payment. The value begins with `0ca`. */
	applyToChartOfAccountId?: string | null;
	/** BILL-generated ID of the bank account used when the vendor credit is applied to a bill payment. The value begins with `bac`. **Note**: You can set only one of `applyToChartOfAccountId` or `applyToBankAccountId`. */
	applyToBankAccountId?: string | null;
	/** Vendor credit amount */
	amount?: number | null;
	/** Vendor credit amount applied to invoices */
	appliedAmount?: number | null;
	status?: (BillcomCreditStatusDto & BillcomJsonValue) | null;
	/** Vendor credit created time */
	createdTime?: string | null;
	/** Vendor credit updated time */
	updatedTime?: string | null;
	/** Vendor credit line item information */
	vendorCreditLineItems?: Array<BillcomVendorCreditLineItemResponseDto> | null;
};

/** VendorCredit usage Dto. */
export type BillcomVendorCreditUsageDto = {
	/** BILL-generated ID of the bill to which the vendor credit is applied */
	billId?: string | null;
	/** BILL-generated ID of the payment to which the vendor credit is applied */
	paymentId?: string | null;
	/** Vendor credit amount applied */
	amount?: number | null;
};

/** VendorCredit response Dto with usage. */
export type BillcomVendorCreditWithUsageResponseDto = {
	/** BILL-generated ID of the vendor credit. The value begins with `vcr`. */
	id?: string | null;
	/** BILL-generated ID of the vendor. The value begins with `009`. */
	vendorId?: string | null;
	/** User-generated vendor credit number. This value can be in your chosen number scheme. */
	referenceNumber?: string | null;
	/** Vendor credit issued date. This value is in the `yyyy-MM-dd` format. */
	creditDate?: string | null;
	/** Vendor credit description */
	description?: string | null;
	/** Set as `true` if the vendor credit is archived */
	archived?: boolean | null;
	/** BILL-generated ID of the chart of accounts used when the vendor credit is applied to a bill payment. The value begins with `0ca`. */
	applyToChartOfAccountId?: string | null;
	/** BILL-generated ID of the bank account used when the vendor credit is applied to a bill payment. The value begins with `bac`. **Note**: You can set only one of `applyToChartOfAccountId` or `applyToBankAccountId`. */
	applyToBankAccountId?: string | null;
	/** Vendor credit amount */
	amount?: number | null;
	/** Vendor credit amount applied to invoices */
	appliedAmount?: number | null;
	status?: (BillcomCreditStatusDto & BillcomJsonValue) | null;
	/** Vendor credit created time */
	createdTime?: string | null;
	/** Vendor credit updated time */
	updatedTime?: string | null;
	/** Vendor credit line item information */
	vendorCreditLineItems?: Array<BillcomUpdateVendorCreditLineItemDto> | null;
	/** Vendor credit usage information */
	usage?: Array<BillcomVendorCreditUsageDto> | null;
};

/** Vendors response. */
export type BillcomVendorResponseDto = {
	/** BILL-generated ID of the vendor. The value begins with `009`. */
	id?: string | null;
	/** Set as `true` if the vendor is archived */
	archived?: boolean | null;
	/** Vendor name */
	name?: string | null;
	/** Vendor short name */
	shortName?: string | null;
	/** User account number set by the vendor. When you pay the vendor, this value appears on the check memo or electronic payment record. */
	accountNumber?: string | null;
	accountType?: (BillcomAccountTypeResponse & BillcomJsonValue) | null;
	/** Vendor email address */
	email?: string | null;
	/** Vendor phone number. This field is overridden when you connect with a vendor in the BILL network. */
	phone?: string | null;
	address?: (BillcomAddressResponse & BillcomJsonValue) | null;
	paymentInformation?:
		| (BillcomPaymentInformationResponse & BillcomJsonValue)
		| null;
	additionalInfo?: (BillcomAdditionalInfoResponse & BillcomJsonValue) | null;
	/** BILL-generated ID of the verified national vendor (if the vendor is a verified national vendor) */
	rppsId?: string | null;
	bankAccountStatus?:
		| (BillcomVendorBankAccountStatusResponse & BillcomJsonValue)
		| null;
	/** Set as `true` if the vendor has recurring payments enabled */
	recurringPayments?: boolean | null;
	billCurrency?: (BillcomCurrencyCode & BillcomJsonValue) | null;
	/** Created date and time */
	createdTime?: string | null;
	/** Updated date and time */
	updatedTime?: string | null;
	balance?: (BillcomBalance & BillcomJsonValue) | null;
	autoPay?: (BillcomAutoPayDto & BillcomJsonValue) | null;
	networkStatus?: (BillcomNetworkInvitationStatus & BillcomJsonValue) | null;
	/** Vendor Payment Network ID (PNI). Each vendor with a BILL account is assigned a unique PNI. */
	paymentNetworkId?: string | null;
	/** Relevance score from the fuzzy name search that matched this vendor. This field appears in the response only for vendors matched by an `fz` filter on `name`. Scores are comparable only among the results of a single search. Do not compare them across searches or against a fixed threshold. */
	relevanceScore?: number | null;
};

/** Enum for Risk verification decision. */
export type BillcomVerificationDecisionType = string;

/** Enum for risk verification processing status. */
export type BillcomVerificationProcessingStatus = string;

/** Risk verification response. */
export type BillcomVerificationResponseDto = {
	processingStatus?:
		| (BillcomVerificationProcessingStatus & BillcomJsonValue)
		| null;
	decision?: (BillcomVerificationDecisionType & BillcomJsonValue) | null;
	/** BILL-generated ID to uniquely identify the risk verification request for the organization */
	referenceId?: string | null;
};

/** Vendor Direct (VCARD) information. */
export type BillcomVirtualCard = {
	status?: (BillcomVirtualCardStatus & BillcomJsonValue) | null;
	/** Virtual card remittance email address set for the vendor */
	remitEmail?: string | null;
	/** Virtual card enrollment date */
	enrollDate?: string | null;
	/** Virtual card declined date */
	declineDate?: string | null;
	alternatePayByType?: (BillcomDisbursementType & BillcomJsonValue) | null;
};

/** Virtual Card Status enum. */
export type BillcomVirtualCardStatus = string;

/** Void information for the Payments DTO. */
export type BillcomVoidInfo = {
	/** BILL-generated ID of the void payment request. The value begins with `vrq`. */
	id?: string | null;
	/** BILL-generated ID of the user that requested a void payment. The value begins with `006`. */
	requestedBy?: string | null;
	type?: (BillcomVoidType & BillcomJsonValue) | null;
	status?: (BillcomVoidStatus & BillcomJsonValue) | null;
	/** Void payment request reason */
	reason?: string | null;
	/** Void payment request created date and time */
	createdTime?: string | null;
	/** Void payment request updated date and time */
	updatedTime?: string | null;
};

/** Void status enum. */
export type BillcomVoidStatus = string;

/** Void type enum. */
export type BillcomVoidType = string;

/** Wallet disbursement dto when the disbursement type is wallet. */
export type BillcomWalletDisbursement = {
	/** Instant Transfer (wallet) payment arrives by date */
	arrivesByDate?: string | null;
};

/** Funding account wallet permission response. */
export type BillcomWalletPermission = {
	/** This field is set as `true` if you have access to Wallet (BILL balance) as a payment method */
	fundingEnabled?: boolean | null;
};

/** App health response. */
export type BillcomWebhooksHealthCheckDto = {
	/** App ID */
	appId?: string | null;
	/** Environment where the app is deployed */
	appEnv?: string | null;
	/** App version */
	appVersion?: string | null;
	/** AWS region where the app is deployed */
	bdcRegion?: string | null;
};

export type BillcomOperationInputs = {
	'accountingClasses.archive': {
		/** BILL-generated ID of the accounting class. The value begins with `cls`. */
		id: string;
	};
	'accountingClasses.archiveMany': {
		/** List of BILL-generated IDs of accounting classes. Each value begins with `cls`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'accountingClasses.create': {
		/** Accounting class name */
		name: string;
		/** Accounting class short name */
		shortName?: string;
		/** Accounting class description */
		description?: string;
		/** BILL-generated ID of the parent accounting class. You can set this field if this accounting class is a child object. */
		parentId?: string;
	};
	'accountingClasses.createMany': {
		items: Array<BillcomCreateClassificationAccountingClassRequestDtoInput>;
	};
	'accountingClasses.get': {
		/** BILL-generated ID of the accounting class. The value begins with `cls`. */
		id: string;
	};
	'accountingClasses.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'accountingClasses.restore': {
		/** BILL-generated ID of the accounting class. The value begins with `cls`. */
		id: string;
	};
	'accountingClasses.restoreMany': {
		/** List of BILL-generated IDs of accounting classes. Each value begins with `cls`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'accountingClasses.update': {
		/** BILL-generated ID of the accounting class. The value begins with `cls`. */
		id: string;
		/** Accounting class name */
		name?: string;
		/** Accounting class short name */
		shortName?: string;
		/** Accounting class description */
		description?: string;
		/** BILL-generated ID of the parent accounting class. You can set this field if this accounting class is a child object. */
		parentId?: string;
	};
	'accountingClasses.updateMany': {
		items: Array<BillcomUpdateClassificationAccountingClassWithIdRequestDtoInput>;
	};
	'apCards.list': Record<string, never>;
	'attachments.delete': {
		/** BILL-generated ID of the attachment. The value begins with `att`. */
		attachmentId: string;
	};
	'attachments.download': {
		/** BILL-generated ID of the attachment. The value begins with `att`. */
		attachmentId: string;
	};
	'attachments.get': {
		/** BILL-generated ID of the attachment. The value begins with `att`. */
		attachmentId: string;
	};
	'attachments.listForCustomer': {
		/** Maximum number of results */
		max?: number | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
	};
	'attachments.listForInvoice': {
		/** Maximum number of results */
		max?: number | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
		/** BILL-generated ID of the invoice. The value begins with `00e`. */
		invoiceId: string;
	};
	'attachments.listForVendor': {
		/** Maximum number of results */
		max?: number | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
	};
	'attachments.uploadForCustomer': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** File name with extension. For example, to upload a PDF attachment titled `business_details`, set `name` as `business_details.pdf`. */
		name: string;
		/** The file to upload. */
		file: FileInput;
	};
	'attachments.uploadForInvoice': {
		/** BILL-generated ID of the invoice. The value begins with `00e`. */
		invoiceId: string;
		/** File name with extension. For example, to upload a PDF attachment titled `business_details`, set `name` as `business_details.pdf`. */
		name: string;
		/** Set as `true` to replace the existing invoice PDF with a new PDF attachment. The default value is `false`. The invoice PDF is sent as an email attachment when you send an invoice to a customer. The invoice PDF also appears when the customer clicks the invoice payment link to complete the invoice… */
		replaceInvoicePdf?: boolean | null;
		/** The file to upload. */
		file: FileInput;
	};
	'attachments.uploadForVendor': {
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
		/** File name with extension. For example, to upload a PDF attachment titled `business_details`, set `name` as `business_details.pdf`. */
		name: string;
		/** The file to upload. */
		file: FileInput;
	};
	'bankAccountUsers.archive': {
		/** BILL-generated ID of the bank account user. The value begins with `bau`. */
		bankAccountUserId: string;
	};
	'bankAccountUsers.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
		/** Set as `true` to get results for the currently signed-in user. The default value is `false`. */
		currentUser?: boolean | null;
	};
	'bankAccountUsers.nominate': {
		/** BILL-generated ID of the user. The value begins with `006`. */
		userId: string;
		/** BILL-generated ID of the bank account. The value begins with `bac`. **Note**: The bank account `status` must be set as `VERIFIED`. */
		bankAccountId: string;
	};
	'bankAccounts.archive': {
		/** BILL-generated ID of the bank account. The value begins with `bac`. */
		bankAccountId: string;
	};
	'bankAccounts.create': {
		/** Full name on bank account */
		nameOnAccount: string;
		/** Bank routing number. This field is required. */
		routingNumber?: string;
		/** Bank account number. This field is required. */
		accountNumber?: string;
		type: BillcomBankAccountTypeInput & BillcomJsonValue;
		ownerType: BillcomBankAccountOwnerTypeInput & BillcomJsonValue;
		/** Bank name. Set this field as a nickname for your bank account. */
		bankName: string;
		/** Set as `true` to enable access to all users with the `ADMINISTRATOR` user role */
		accessToAdmins?: boolean;
		/** BILL-generated ID of the chart of accounts for the bank account. The value begins with `0ca`. */
		chartOfAccountId?: string;
	};
	'bankAccounts.get': {
		/** BILL-generated ID of the bank account. The value begins with `bac`. */
		bankAccountId: string;
	};
	'bankAccounts.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'bankAccounts.update': {
		/** BILL-generated ID of the bank account. The value begins with `bac`. */
		bankAccountId: string;
		/** Full name on bank account */
		nameOnAccount?: string;
		ownerType?: BillcomBankAccountOwnerTypeInput & BillcomJsonValue;
		/** Bank name. Set this field as a nickname for your bank account. */
		bankName?: string;
		/** Set as `true` to enable access to all users with the `ADMINISTRATOR` user role */
		accessToAdmins?: boolean;
		default?: BillcomOrganizationBankAccountDefaultInput & BillcomJsonValue;
		/** BILL-generated ID of the chart of accounts for the organization bank account. The value begins with `0ca`. */
		chartOfAccountId?: string;
	};
	'bankAccounts.verify': {
		/** BILL-generated ID of the bank account. The value begins with `bac`. */
		bankAccountId: string;
		/** Verify deposit amount. Enter an amount between `0.01` and `0.99`. In the sandbox environment, set this field as `0.50` to complete bank account verification. */
		depositAmount: number;
	};
	'billApprovalPolicies.create': {
		/** Bill approval policy name */
		policyName: string;
		/** Bill approval policy rules. You can set multiple rules for a policy. **Note**: Policy rules are applied in the specified order. */
		rules: Array<BillcomBillApprovalPolicyCreateRuleDtoInput>;
		/** List of approvers. For each approver, set the BILL-generated ID of the user. The value begins with `006`. **Note**: BILL requests approvals in the specified order. */
		approvers: Array<string>;
	};
	'billApprovalPolicies.delete': {
		/** BILL-generated ID of the approval policy. The value is in the `{organization_id}-{unique_id}` format. */
		policyId: string;
	};
	'billApprovalPolicies.list': Record<string, never>;
	'billApprovalPolicies.update': {
		/** BILL-generated ID of the approval policy. The value is in the `{organization_id}-{unique_id}` format. */
		policyId: string;
		/** Bill approval policy name */
		policyName: string;
		/** Bill approval policy rules. You can set multiple rules for a policy. **Note**: Policy rules are applied in the specified order. */
		rules: Array<BillcomBillApprovalPolicyCreateRuleDtoInput>;
		/** List of approvers. For each approver, set the BILL-generated ID of the user. The value begins with `006`. **Note**: BILL requests approvals in the specified order. */
		approvers: Array<string>;
	};
	'billApprovals.approveOrDeny': {
		actions: Array<BillcomBillApproveDenyActionRequestDtoInput>;
	};
	'billApprovals.listPending': Record<string, never>;
	'billingStatements.get': {
		/** BILL-generated ID of the organization. The value begins with `008`. */
		organizationId: string;
		/** BILL-generated ID of the billing statement. The value begins with `0S0`. */
		billingStatementId: string;
	};
	'billingStatements.list': {
		/** BILL-generated ID of the organization. The value begins with `008`. */
		organizationId: string;
		/** Maximum number of results. You can set `max` only when both `invoiceDateFrom` and `invoiceDateTo` are not set. */
		max?: number | null;
		/** Billing invoice start date. The value is in the `yyyy-MM-dd` format. This field is required if `invoiceDateTo` is set. */
		invoiceDateFrom?: string | null;
		/** Billing invoice end date. The value is in the `yyyy-MM-dd` format. This field is required if `invoiceDateFrom` is set. */
		invoiceDateTo?: string | null;
		/** Next page of results. You can set `page` only when both `invoiceDateFrom` and `invoiceDateTo` are not set. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value… */
		page?: string | null;
	};
	'bills.archive': {
		/** BILL-generated ID of the bill. The value begins with `00n`. */
		billId: string;
	};
	'bills.create': {
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
		/** Bill description */
		description?: string;
		/** Bill due date. The value is in the `yyyy-MM-dd` format. */
		dueDate: string;
		paymentTermId?: string;
		/** Bill line items information */
		billLineItems: Array<BillcomBillCreateLineItemDtoInput>;
		invoice: BillcomInvoiceInput & BillcomJsonValue;
		/** BILL-generated ID of the chart of accounts for the bill payment. The value begins with `0ca`. */
		payFromChartOfAccountId?: string;
		classifications?: BillcomBillClassificationsDtoInput & BillcomJsonValue;
		/** Vendor credits applied to the bill */
		vendorCredits?: Array<BillcomBillVendorCreditRequestItemDtoInput>;
		/** Purchase order number linked with the bill */
		purchaseOrderNumber?: string;
		/** Set as `true` for BILL to add approvals information in the response. When you have approval policies set up for bills and a bill matches a policy, you see an additional `approvers` array of objects in the response. The array shows the list of individual users and/or user groups assigned as bill… */
		billApprovals?: boolean;
		/** Set as `false` to reject the request when the bill's `invoice.invoiceNumber` duplicates an existing invoice number for the vendor. Defaults to `true`, which allows duplicate invoice numbers. */
		allowDuplicateInvoiceNumber?: boolean;
	};
	'bills.createMany': {
		items: Array<BillcomBillCreateRequestDtoInput>;
	};
	'bills.get': {
		/** BILL-generated ID of the bill. The value begins with `00n`. */
		billId: string;
	};
	'bills.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'bills.recordPayment': {
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
		/** Payment process date. The value is in the `yyyy-MM-dd` format. */
		processDate: string;
		/** Set as `true` to set the payment check as printable in your accounting system. Use this field only for check payments. */
		toPrintCheck: boolean;
		classifications?: BillcomPaymentClassificationsDtoInput & BillcomJsonValue;
		/** Payment description */
		description?: string;
		/** Payment reference ID in your accounting system. Set this field with payment information, such as check number. */
		syncReference?: string;
		/** List of bill payments */
		payments: Array<BillcomRecordBillPayRequestDtoInput>;
		/** Set as `true` to sync the bill payment with your accounting system */
		allowExport?: boolean;
	};
	'bills.replace': {
		/** BILL-generated ID of the bill. The value begins with `00n`. */
		billId: string;
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
		/** Bill description */
		description?: string;
		/** Bill due date. The value is in the `yyyy-MM-dd` format. */
		dueDate: string;
		paymentTermId?: string;
		/** Bill line items information */
		billLineItems: Array<BillcomBillReplaceLineItemDtoInput>;
		invoice: BillcomInvoiceInput & BillcomJsonValue;
		/** BILL-generated ID of the chart of accounts for the bill payment. The value begins with `0ca`. */
		payFromChartOfAccountId?: string;
		classifications?: BillcomBillClassificationsDtoInput & BillcomJsonValue;
		/** Vendor credits applied to the bill */
		vendorCredits?: Array<BillcomBillVendorCreditRequestItemDtoInput>;
		/** Purchase order number linked with the bill */
		purchaseOrderNumber?: string;
		/** Set as `true` for BILL to add approvals information in the response. When you have approval policies set up for bills and a bill matches a policy, you see an additional `approvers` array of objects in the response. The array shows the list of individual users and/or user groups assigned as bill… */
		billApprovals?: boolean;
	};
	'bills.restore': {
		/** BILL-generated ID of the bill. The value begins with `00n`. */
		billId: string;
	};
	'bills.update': {
		/** BILL-generated ID of the bill. The value begins with `00n`. */
		billId: string;
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId?: string;
		/** Bill description */
		description?: string;
		/** Bill due date. The value is in the `yyyy-MM-dd` format. */
		dueDate?: string;
		paymentTermId: string;
		/** Bill line items information */
		billLineItems?: Array<BillcomBillUpdateLineItemDtoInput>;
		invoice?: BillcomBillUpdateInvoiceRequestDtoInput & BillcomJsonValue;
		/** BILL-generated ID of the chart of accounts for the bill payment. The value begins with `0ca`. */
		payFromChartOfAccountId?: string;
		classifications?: BillcomBillClassificationsDtoInput & BillcomJsonValue;
		/** Vendor credits applied to the bill */
		vendorCredits?: Array<BillcomBillVendorCreditRequestItemDtoInput>;
		/** Purchase order number linked with the bill */
		purchaseOrderNumber?: string;
		/** Set as `true` for BILL to add approvals information in the response. When you have approval policies set up for bills and a bill matches a policy, you see an additional `approvers` array of objects in the response. The array shows the list of individual users and/or user groups assigned as bill… */
		billApprovals?: boolean;
		/** Rule for whether BILL re-matches the updated bill against your approval policies. The default value is `false`. * `true`: Rematch the updated bill. BILL removes any previously assigned approvers that are no longer valid, and then assigns any new approvers that match your policy rules. * `false`:… */
		policyRematch?: boolean;
	};
	'cardAccountUsers.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
		/** Set as `true` to get results for the currently signed-in user. The default value is `false`. */
		currentUser?: boolean | null;
	};
	'cardAccounts.get': {
		/** BILL-generated ID of the card account. The value begins with `cat`. */
		cardAccountId: string;
	};
	'cardAccounts.list': {
		cardUserStatus: BillcomCardUserStatusInput & BillcomJsonValue;
	};
	'cardAccounts.listFundingPurposes': {
		/** BILL-generated ID of the vendor to be paid. The value begins with `009`. */
		vendorId: string;
		/** Card brand */
		brand: string;
	};
	'chartOfAccounts.archive': {
		/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
		id: string;
	};
	'chartOfAccounts.archiveMany': {
		/** BILL-generated IDs of the chart of accounts. Values begin with `0ca`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'chartOfAccounts.create': {
		/** Chart of accounts name */
		name: string;
		/** Chart of accounts description */
		description?: string;
		/** BILL-generated ID of the parent chart of accounts. You can set this field if this chart of accounts is a child object. */
		parentId?: string;
		account?: BillcomCreateAccountRequestInput & BillcomJsonValue;
	};
	'chartOfAccounts.createMany': {
		items: Array<BillcomCreateClassificationChartOfAccountsRequestDtoInput>;
	};
	'chartOfAccounts.get': {
		/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
		id: string;
	};
	'chartOfAccounts.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'chartOfAccounts.restore': {
		/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
		id: string;
	};
	'chartOfAccounts.restoreMany': {
		/** BILL-generated IDs of the chart of accounts. Values begin with `0ca`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'chartOfAccounts.update': {
		/** BILL-generated ID of the chart of accounts. The value begins with `0ca`. */
		id: string;
		/** Chart of accounts name */
		name?: string;
		/** Chart of accounts description */
		description?: string;
		/** BILL-generated ID of the parent chart of accounts. You can set this field if this chart of accounts is a child object. */
		parentId?: string;
		account?: BillcomUpdateAccountRequestInput & BillcomJsonValue;
	};
	'chartOfAccounts.updateMany': {
		items: Array<BillcomUpdateClassificationChartOfAccountsWithIdRequestDtoInput>;
	};
	'creditMemos.archive': {
		/** BILL-generated ID of the credit memo. The value begins with `ccr`. */
		creditMemoId: string;
	};
	'creditMemos.archiveMany': {
		/** BILL-generated IDs of the credit memos. Each value begin with `ccr`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'creditMemos.create': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** User-generated credit memo number. This value can be in your chosen number scheme. */
		referenceNumber: string;
		/** Credit memo issued date. This value is in the `yyyy-MM-dd` format. */
		creditDate: string;
		/** Credit memo description */
		description?: string;
		/** BILL-generated ID of the `SALES_TAX` item. The value begins with `0ii`. The tax rate is applied to all the credit memo line items set as taxable. You can set up a `SALES_TAX` percentage item with `POST /v3/classifications/items`. */
		salesTaxItemId?: string;
		/** BILL-generated ID of the chart of accounts used when the credit memo is applied to an invoice payment. The value begins with `0ca`. */
		payToChartOfAccountId?: string;
		/** BILL-generated ID of the bank account used when the credit memo is applied to an invoice payment. The value begins with `bac`. **Note**: You can set only one of `payToChartOfAccountId` or `payToBankAccountId`. */
		payToBankAccountId?: string;
		classifications?: BillcomInvoiceClassificationsDtoInput & BillcomJsonValue;
		/** Credit memo line item information */
		creditMemoLineItems: Array<BillcomCreateCreditMemoLineItemDtoInput>;
	};
	'creditMemos.createMany': {
		items: Array<BillcomCreateCreditMemoRequestDtoInput>;
	};
	'creditMemos.get': {
		/** BILL-generated ID of the credit memo. The value begins with `ccr`. */
		creditMemoId: string;
	};
	'creditMemos.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'creditMemos.replace': {
		/** BILL-generated ID of the credit memo. The value begins with `ccr`. */
		creditMemoId: string;
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** User-generated credit memo number. This value can be in your chosen number scheme. */
		referenceNumber: string;
		/** Credit memo issued date. This value is in the `yyyy-MM-dd` format. */
		creditDate: string;
		/** Credit memo description */
		description?: string;
		/** BILL-generated ID of the `SALES_TAX` item. The value begins with `0ii`. The tax rate is applied to all the credit memo line items set as taxable. You can set up a `SALES_TAX` percentage item with `POST /v3/classifications/items`. */
		salesTaxItemId?: string;
		/** BILL-generated ID of the chart of accounts used when the credit memo is applied to an invoice payment. The value begins with `0ca`. */
		payToChartOfAccountId?: string;
		/** BILL-generated ID of the bank account used when the credit memo is applied to an invoice payment. The value begins with `bac`. **Note**: You can set only one of `payToChartOfAccountId` or `payToBankAccountId`. */
		payToBankAccountId?: string;
		classifications?: BillcomInvoiceClassificationsDtoInput & BillcomJsonValue;
		/** Credit memo line item information */
		creditMemoLineItems: Array<BillcomReplaceCreditMemoLineItemDtoInput>;
	};
	'creditMemos.replaceMany': {
		items: Array<BillcomReplaceCreditMemoWithIdRequestDtoInput>;
	};
	'creditMemos.restore': {
		/** BILL-generated ID of the credit memo. The value begins with `ccr`. */
		creditMemoId: string;
	};
	'creditMemos.restoreMany': {
		/** BILL-generated IDs of the credit memos. Each value begin with `ccr`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'creditMemos.update': {
		/** BILL-generated ID of the credit memo. The value begins with `ccr`. */
		creditMemoId: string;
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId?: string;
		/** User-generated credit memo number. This value can be in your chosen number scheme. */
		referenceNumber?: string;
		/** Credit memo issued date. This value is in the `yyyy-MM-dd` format. */
		creditDate?: string;
		/** Credit memo description */
		description?: string;
		/** BILL-generated ID of the `SALES_TAX` item. The value begins with `0ii`. The tax rate is applied to all the credit memo line items set as taxable. You can set up a `SALES_TAX` percentage item with `POST /v3/classifications/items`. */
		salesTaxItemId?: string;
		/** BILL-generated ID of the chart of accounts used when the credit memo is applied to an invoice payment. The value begins with `0ca`. */
		payToChartOfAccountId?: string;
		/** BILL-generated ID of the bank account used when the credit memo is applied to an invoice payment. The value begins with `bac`. **Note**: You can set only one of `payToChartOfAccountId` or `payToBankAccountId`. */
		payToBankAccountId?: string;
		classifications?: BillcomInvoiceClassificationsDtoInput & BillcomJsonValue;
		/** Credit memo line item information */
		creditMemoLineItems?: Array<BillcomUpdateCreditMemoLineItemDtoInput>;
	};
	'creditMemos.updateMany': {
		items: Array<BillcomUpdateCreditMemoWithIdRequestDtoInput>;
	};
	'customerBankAccounts.archive': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** BILL-generated ID of the customer bank account. The value begins with `cba`. */
		bankAccountId: string;
	};
	'customerBankAccounts.create': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** Customer bank account name */
		nameOnAccount: string;
		/** Customer bank account nickname */
		nickname?: string;
		/** Customer bank routing number */
		routingNumber: string;
		/** Customer bank account number */
		accountNumber: string;
		type: BillcomBankAccountTypeInput & BillcomJsonValue;
		ownerType: BillcomBankAccountOwnerTypeInput & BillcomJsonValue;
	};
	'customerBankAccounts.get': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** BILL-generated ID of the customer bank account. The value begins with `cba`. */
		bankAccountId: string;
	};
	'customerBankAccounts.list': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'customerBankAccounts.update': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** BILL-generated ID of the customer bank account. The value begins with `cba`. */
		bankAccountId: string;
		/** Customer bank account nickname */
		nickname?: string;
		ownerType?: BillcomBankAccountOwnerTypeInput & BillcomJsonValue;
	};
	'customerContacts.archive': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** BILL-generated ID of the customer contact. The value begins with `cpu`. */
		contactId: string;
	};
	'customerContacts.create': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** Customer first name */
		firstName: string;
		/** Customer last name */
		lastName?: string;
		/** Customer email address. The value must be unique in the organization. */
		email: string;
		/** Customer phone number */
		phone?: string;
		/** Customer alternate phone number. Use this field to sync with your accounting system. */
		altPhone?: string;
		/** Customer alternate email address. The customer cannot use this email address to sign in to the BILL web app. */
		alternateEmail?: string;
	};
	'customerContacts.get': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** BILL-generated ID of the customer contact. The value begins with `cpu`. */
		contactId: string;
	};
	'customerContacts.list': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'customerContacts.restore': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** BILL-generated ID of the customer contact. The value begins with `cpu`. */
		contactId: string;
	};
	'customerContacts.update': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** BILL-generated ID of the customer contact. The value begins with `cpu`. */
		contactId: string;
		/** Customer first name */
		firstName?: string;
		/** Customer last name */
		lastName?: string;
		/** Customer email address. The value must be unique in the organization. */
		email?: string;
		/** Customer phone number */
		phone?: string;
		/** Customer alternate phone number. Use this field to sync with your accounting system. */
		altPhone?: string;
		/** Customer alternate email address. The customer cannot use this email address to sign in to the BILL web app. */
		alternateEmail?: string;
	};
	'customers.archive': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
	};
	'customers.authorizeCharge': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** Set as `true` if your organization is authorized to charge the customer for invoices */
		authorizedToCharge: boolean;
	};
	'customers.create': {
		/** Customer name */
		name: string;
		/** Customer company name */
		companyName?: string;
		contact?: BillcomCustomerContactInput & BillcomJsonValue;
		/** Customer email address */
		email: string;
		/** Customer phone number */
		phone?: string;
		/** Customer fax number */
		fax?: string;
		/** Customer description */
		description?: string;
		invoiceCurrency?: BillcomCurrencyCodeInput & BillcomJsonValue;
		accountType?: BillcomCustomerAccountTypeRequestInput & BillcomJsonValue;
		/** BILL-generated ID of the payment term. Use payment terms to set the number of days the customer has to clear an invoice. */
		paymentTermId?: string;
		/** Customer account number. The number appears in customer invoices. */
		accountNumber?: string;
		billingAddress?: BillcomAddressInput & BillcomJsonValue;
		shippingAddress?: BillcomAddressInput & BillcomJsonValue;
	};
	'customers.get': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
	};
	'customers.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. The `fz` operator performs a fuzzy match and is supported only on `name`, for example `filters=name:fz:acme corp`. It returns active… */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'customers.restore': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
	};
	'customers.update': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** Customer name */
		name?: string;
		/** Customer company name */
		companyName?: string;
		contact?: BillcomCustomerContactInput & BillcomJsonValue;
		/** Customer email address */
		email?: string;
		/** Customer phone number */
		phone?: string;
		/** Customer fax number */
		fax?: string;
		/** Customer description */
		description?: string;
		invoiceCurrency?: BillcomCurrencyCodeInput & BillcomJsonValue;
		accountType?: BillcomCustomerAccountTypeRequestInput & BillcomJsonValue;
		/** BILL-generated ID of the payment term. Use payment terms to set the number of days the customer has to clear an invoice. */
		paymentTermId?: string;
		/** Customer account number. The number appears in customer invoices. */
		accountNumber?: string;
		billingAddress?: BillcomAddressUpdateInput & BillcomJsonValue;
		shippingAddress?: BillcomAddressUpdateInput & BillcomJsonValue;
	};
	'departments.archive': {
		/** BILL-generated ID of the department. The value begins with `0de`. */
		id: string;
	};
	'departments.archiveMany': {
		/** List of BILL-generated IDs of departments. Each value begins with `0de`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'departments.create': {
		/** Department name */
		name: string;
		/** Department short name */
		shortName?: string;
		/** Department description */
		description?: string;
		/** BILL-generated ID of the parent department. You can set this field if this department is a child object. */
		parentId?: string;
	};
	'departments.createMany': {
		items: Array<BillcomCreateClassificationDepartmentRequestDtoInput>;
	};
	'departments.get': {
		/** BILL-generated ID of the department. The value begins with `0de`. */
		id: string;
	};
	'departments.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'departments.restore': {
		/** BILL-generated ID of the department. The value begins with `0de`. */
		id: string;
	};
	'departments.restoreMany': {
		/** List of BILL-generated IDs of departments. Each value begins with `0de`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'departments.update': {
		/** BILL-generated ID of the department. The value begins with `0de`. */
		id: string;
		/** Department name */
		name?: string;
		/** Department short name */
		shortName?: string;
		/** Department description */
		description?: string;
		/** BILL-generated ID of the parent department. You can set this field if this department is a child object. */
		parentId?: string;
	};
	'departments.updateMany': {
		items: Array<BillcomUpdateClassificationDepartmentWithIdRequestDtoInput>;
	};
	'documents.download': {
		/** BILL-generated ID of the bill document. The value begins with `0du`. */
		documentId: string;
	};
	'documents.get': {
		/** BILL-generated ID of the document. The value begins with `0du` or `00h`. */
		documentId: string;
	};
	'documents.getUploadStatus': {
		/** Document upload IDs. You can set the IDs as comma-separated values. */
		ids: string;
	};
	'documents.listForBill': {
		/** Maximum number of results */
		max?: number | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
		/** BILL-generated ID of the bill. The value begins with `00n`. */
		billId: string;
	};
	'documents.uploadForBill': {
		/** BILL-generated ID of the bill. The value begins with `00n`. */
		billId: string;
		/** File name with extension. For example, to upload a PDF document titled `business_details`, set `name` as `business_details.pdf`. */
		name: string;
		/** The file to upload. */
		file: FileInput;
	};
	'employees.archive': {
		/** BILL-generated ID of the employee. The value begins with `emp`. */
		id: string;
	};
	'employees.archiveMany': {
		/** List of BILL-generated IDs of employees. Each value begins with `emp`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'employees.create': {
		/** Employee first name */
		firstName: string;
		/** Employee last name */
		lastName: string;
		/** Employee short name */
		shortName?: string;
		/** BILL-generated ID of the parent employee. You can set this field if this employee is a child object. */
		parentId?: string;
	};
	'employees.createMany': {
		items: Array<BillcomCreateClassificationEmployeeRequestDtoInput>;
	};
	'employees.get': {
		/** BILL-generated ID of the employee. The value begins with `emp`. */
		id: string;
	};
	'employees.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'employees.restore': {
		/** BILL-generated ID of the employee. The value begins with `emp`. */
		id: string;
	};
	'employees.restoreMany': {
		/** List of BILL-generated IDs of employees. Each value begins with `emp`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'employees.update': {
		/** BILL-generated ID of the employee. The value begins with `emp`. */
		id: string;
		/** Employee first name */
		firstName?: string;
		/** Employee last name */
		lastName?: string;
		/** Employee short name */
		shortName?: string;
		/** BILL-generated ID of the parent employee. You can set this field if this employee is a child object. */
		parentId?: string;
	};
	'employees.updateMany': {
		items: Array<BillcomUpdateClassificationEmployeeWithIdRequestDtoInput>;
	};
	'exchangeRates.get': {
		/** BILL-generated ID of the international vendor to be paid. The value begins with `009`. */
		vendorId: string;
		/** Payment amount. The amount is in the vendor bill currency. */
		amount: number;
	};
	'exchangeRates.getMany': {
		requests: Array<BillcomExchangeRateRequestDtoInput>;
	};
	'exports.getDownloadLink': {
		/** BILL-generated ID of the exported record file */
		exportId: number;
	};
	'exports.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'fundingAccounts.getPermissions': Record<string, never>;
	'health.check': Record<string, never>;
	'health.checkWebhooks': Record<string, never>;
	'invoices.archive': {
		/** BILL-generated ID of the invoice. The value begins with `00e`. */
		invoiceId: string;
	};
	'invoices.create': {
		/** User-generated invoice number. This value can be your chosen number scheme. If you do not set this field, `invoiceNumber` is auto-generated. */
		invoiceNumber?: string;
		/** Invoice creation date. This value is in the `yyyy-MM-dd` format. If you do not set this field, `invoiceDate` is set as the date when the invoice is created. */
		invoiceDate?: string;
		/** Invoice due date. The value is in the `yyyy-MM-dd` format. If you do not set this field, `dueDate` is set as the date when the invoice is created. */
		dueDate?: string;
		paymentTermId?: string;
		customer: BillcomInvoiceCustomerInput & BillcomJsonValue;
		/** Invoice line item information */
		invoiceLineItems: Array<BillcomInvoiceCreateLineItemInput>;
		processingOptions?: BillcomInvoiceProcessingOptionsInput & BillcomJsonValue;
		/** BILL-generated ID of the chart of accounts for the invoice payment. The value begins with `0ca`. */
		payToChartOfAccountId?: string;
		classifications?: BillcomInvoiceClassificationsDtoInput & BillcomJsonValue;
		/** Credit amount applied to the invoice. BILL applies the credit amount from the total of all the credit memos available for the customer. */
		creditAmount?: number;
		/** BILL-generated ID of the `SALES_TAX` item. The value begins with `0ii`. The tax rate is applied to all the invoice line items set as taxable. You can set up a `SALES_TAX` percentage item with `POST /v3/classifications/items`. */
		salesTaxItemId?: string;
		/** Set as `true` if the card payment option is enabled for the invoice */
		enableCardPayment?: boolean;
		convenienceFee?: BillcomConvenienceFeeRequestDtoInput & BillcomJsonValue;
	};
	'invoices.createPaymentLink': {
		/** BILL-generated ID of the invoice. The value begins with `00e`. */
		invoiceId: string;
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		/** Recipient email address. When a customer payment is made with the invoice payment link, BILL sends a payment receipt to the provided email address. */
		email: string;
		/** Redirect URL after the customer payment is complete */
		returnUrl?: string;
	};
	'invoices.get': {
		/** BILL-generated ID of the invoice. The value begins with `00e`. */
		invoiceId: string;
	};
	'invoices.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'invoices.recordPayment': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId?: string;
		/** Invoice payment date. The value is in the `yyyy-MM-dd` format. */
		paymentDate: string;
		paymentType: BillcomInvoicePaymentTypeRequestInput & BillcomJsonValue;
		/** Payment amount */
		amount: number;
		/** Payment description */
		description?: string;
		/** List of invoice payments */
		invoices: Array<BillcomRecordInvoiceItemRequestDtoInput>;
	};
	'invoices.replace': {
		/** BILL-generated ID of the invoice. The value begins with `00e`. */
		invoiceId: string;
		/** User-generated invoice number. This value can be your chosen number scheme. If you do not set this field, `invoiceNumber` is auto-generated. */
		invoiceNumber?: string;
		/** Invoice creation date. This value is in the `yyyy-MM-dd` format. If you do not set this field, `invoiceDate` is set as the date when the invoice is created. */
		invoiceDate?: string;
		/** Invoice due date. The value is in the `yyyy-MM-dd` format. If you do not set this field, `dueDate` is set as the date when the invoice is created. */
		dueDate?: string;
		paymentTermId?: string;
		customer: BillcomInvoiceCustomerInput & BillcomJsonValue;
		/** Invoice line item information */
		invoiceLineItems: Array<BillcomInvoiceReplaceLineItemInput>;
		processingOptions?: BillcomInvoiceProcessingOptionsInput & BillcomJsonValue;
		/** BILL-generated ID of the chart of accounts for the invoice payment. The value begins with `0ca`. */
		payToChartOfAccountId?: string;
		classifications?: BillcomInvoiceClassificationsDtoInput & BillcomJsonValue;
		/** Credit amount applied to the invoice. BILL applies the credit amount from the total of all the credit memos available for the customer. */
		creditAmount?: number;
		/** BILL-generated ID of the `SALES_TAX` item. The value begins with `0ii`. The tax rate is applied to all the invoice line items set as taxable. You can set up a `SALES_TAX` percentage item with `POST /v3/classifications/items`. */
		salesTaxItemId?: string;
		/** Set as `true` if the card payment option is enabled for the invoice */
		enableCardPayment?: boolean;
		convenienceFee?: BillcomConvenienceFeeRequestDtoInput & BillcomJsonValue;
		/** BILL-generated ID of the invoice PDF. The value begins with `att`. The invoice PDF is sent as an email attachment when you send an invoice to a customer. The invoice PDF also appears when the customer clicks the invoice payment link to complete the invoice payment. **Note**: You can get the list… */
		invoicePdfId?: string;
	};
	'invoices.restore': {
		/** BILL-generated ID of the invoice. The value begins with `00e`. */
		invoiceId: string;
	};
	'invoices.send': {
		/** BILL-generated ID of the invoice. The value begins with `00e`. */
		invoiceId: string;
		replyTo: BillcomInvoiceReplyToInput & BillcomJsonValue;
		recipient: BillcomInvoiceRecipientInput & BillcomJsonValue;
	};
	'invoices.update': {
		/** BILL-generated ID of the invoice. The value begins with `00e`. */
		invoiceId: string;
		/** User-generated invoice number. This value can be your chosen number scheme. If you do not set this field, `invoiceNumber` is auto-generated. */
		invoiceNumber?: string;
		/** Invoice creation date. This value is in the `yyyy-MM-dd` format. If you do not set this field, `invoiceDate` is set as the date when the invoice is created. */
		invoiceDate?: string;
		/** Invoice due date. The value is in the `yyyy-MM-dd` format. If you do not set this field, `dueDate` is set as the date when the invoice is created. */
		dueDate?: string;
		paymentTermId?: string;
		customer?: BillcomInvoiceCustomerInput & BillcomJsonValue;
		/** Invoice line item information */
		invoiceLineItems?: Array<BillcomInvoiceUpdateLineItemInput>;
		processingOptions?: BillcomInvoiceProcessingOptionsInput & BillcomJsonValue;
		/** BILL-generated ID of the chart of accounts for the invoice payment. The value begins with `0ca`. */
		payToChartOfAccountId?: string;
		classifications?: BillcomInvoiceClassificationsDtoInput & BillcomJsonValue;
		/** Credit amount applied to the invoice. BILL applies the credit amount from the total of all the credit memos available for the customer. */
		creditAmount?: number;
		/** Set as `true` if the card payment option is enabled for the invoice */
		enableCardPayment?: boolean;
		convenienceFee?: BillcomConvenienceFeeRequestDtoInput & BillcomJsonValue;
		/** BILL-generated ID of the `SALES_TAX` item. The value begins with `0ii`. The tax rate is applied to all the invoice line items set as taxable. You can set up a `SALES_TAX` percentage item with `POST /v3/classifications/items`. */
		salesTaxItemId?: string;
		/** BILL-generated ID of the invoice PDF. The value begins with `att`. The invoice PDF is sent as an email attachment when you send an invoice to a customer. The invoice PDF also appears when the customer clicks the invoice payment link to complete the invoice payment. **Note**: You can get the list… */
		invoicePdfId?: string;
	};
	'items.archive': {
		/** BILL-generated ID of the item. The value begins with `0ii`. */
		id: string;
	};
	'items.archiveMany': {
		/** List of BILL-generated IDs of items. Each value begins with `0ii`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'items.create': {
		type: BillcomItemTypeRequestInput & BillcomJsonValue;
		/** Item short name */
		shortName?: string;
		/** Item name */
		name: string;
		/** Item description */
		description?: string;
		/** BILL-generated ID of the parent item. You can set this field if this item is a child object. */
		parentId?: string;
		/** Item price */
		price?: number;
		/** BILL-generated ID of the chart of accounts for the item when it is used for bills or purchases in your accounting system. The value begins with `0ca`. */
		expenseChartOfAccountId?: string;
		/** Item description when it is used for bills or purchases in your accounting system */
		purchaseDescription?: string;
		/** Item purchase cost set in your accounting system */
		purchaseCost?: number;
		/** BILL-generated ID of the chart of accounts for the item. The value begins with `0ca`. */
		chartOfAccountId?: string;
		/** Set as `true` if the item is taxable */
		taxable?: boolean;
		/** Item tax percentage. You can set this field for a set of item `type` values. * `DISCOUNT` * `SALES_TAX` * `OTHER_CHARGE` */
		percentage?: number;
	};
	'items.createMany': {
		items: Array<BillcomCreateClassificationItemRequestDtoInput>;
	};
	'items.get': {
		/** BILL-generated ID of the item. The value begins with `0ii`. */
		id: string;
	};
	'items.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'items.restore': {
		/** BILL-generated ID of the item. The value begins with `0ii`. */
		id: string;
	};
	'items.restoreMany': {
		/** List of BILL-generated IDs of items. Each value begins with `0ii`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'items.update': {
		/** BILL-generated ID of the item. The value begins with `0ii`. */
		id: string;
		type?: BillcomItemTypeRequestInput & BillcomJsonValue;
		/** Item short name */
		shortName?: string;
		/** Item name */
		name?: string;
		/** Item description */
		description?: string;
		/** BILL-generated ID of the parent item. You can set this field if this item is a child object. */
		parentId?: string;
		/** Item price */
		price?: number;
		/** BILL-generated ID of the chart of accounts for the item when it is used for bills or purchases in your accounting system. The value begins with `0ca`. */
		expenseChartOfAccountId?: string;
		/** Item description when it is used for bills or purchases in your accounting system */
		purchaseDescription?: string;
		/** Item purchase cost set in your accounting system */
		purchaseCost?: number;
		/** BILL-generated ID of the chart of accounts for the item. The value begins with `0ca`. */
		chartOfAccountId?: string;
		/** Set as `true` if the item is taxable */
		taxable?: boolean;
		/** Item tax percentage. You can set this field for a set of item `type` values. * `DISCOUNT` * `SALES_TAX` * `OTHER_CHARGE` */
		percentage?: number;
	};
	'items.updateMany': {
		items: Array<BillcomUpdateClassificationItemWithIdRequestDtoInput>;
	};
	'jobs.archive': {
		/** BILL-generated ID of the job. The value begins with `job`. */
		id: string;
	};
	'jobs.archiveMany': {
		/** List of BILL-generated IDs of jobs. Each value begins with `job`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'jobs.create': {
		/** Job name */
		name: string;
		/** Job short name */
		shortName?: string;
		/** Job description */
		description?: string;
		/** BILL-generated ID of the parent job. You can set this field if this job is a child object. */
		parentId?: string;
	};
	'jobs.createMany': {
		items: Array<BillcomCreateClassificationJobRequestDtoInput>;
	};
	'jobs.get': {
		/** BILL-generated ID of the job. The value begins with `job`. */
		id: string;
	};
	'jobs.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'jobs.restore': {
		/** BILL-generated ID of the job. The value begins with `job`. */
		id: string;
	};
	'jobs.restoreMany': {
		/** List of BILL-generated IDs of jobs. Each value begins with `job`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'jobs.update': {
		/** BILL-generated ID of the job. The value begins with `job`. */
		id: string;
		/** Job name */
		name?: string;
		/** Job short name */
		shortName?: string;
		/** Job description */
		description?: string;
		/** BILL-generated ID of the parent job. You can set this field if this job is a child object. */
		parentId?: string;
	};
	'jobs.updateMany': {
		items: Array<BillcomUpdateClassificationJobWithIdRequestDtoInput>;
	};
	'locations.archive': {
		/** BILL-generated ID of the location. The value begins with `loc`. */
		id: string;
	};
	'locations.archiveMany': {
		/** List of BILL-generated IDs of locations. Each value begins with `loc`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'locations.create': {
		/** Location name */
		name: string;
		/** Location short name */
		shortName?: string;
		/** Location description */
		description?: string;
		/** BILL-generated ID of the parent location. You can set this field if this location is a child object. */
		parentId?: string;
	};
	'locations.createMany': {
		items: Array<BillcomCreateClassificationLocationRequestDtoInput>;
	};
	'locations.get': {
		/** BILL-generated ID of the location. The value begins with `loc`. */
		id: string;
	};
	'locations.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'locations.restore': {
		/** BILL-generated ID of the location. The value begins with `loc`. */
		id: string;
	};
	'locations.restoreMany': {
		/** List of BILL-generated IDs of locations. Each value begins with `loc`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'locations.update': {
		/** BILL-generated ID of the location. The value begins with `loc`. */
		id: string;
		/** Location name */
		name?: string;
		/** Location short name */
		shortName?: string;
		/** Location description */
		description?: string;
		/** BILL-generated ID of the parent location. You can set this field if this location is a child object. */
		parentId?: string;
	};
	'locations.updateMany': {
		items: Array<BillcomUpdateClassificationLocationWithIdRequestDtoInput>;
	};
	'massPayments.create': {
		/** BILL-generated ID of the vendor to be paid. The value begins with `009`. * If `vendorId` is set, it must match each bill’s vendor ID. * Do not set `vendorId` when you are paying multiple vendors with one request. */
		vendorId?: string;
		/** Bill payment description. This value is included in the check memo or in the bank descriptor for electronic payments. */
		description?: string;
		/** Payment process date in the `yyyy-MM-dd` format. On this date, BILL starts processing the payment and starts withdrawing funds from the sender's funding account. When the vendor bill currency is not `USD` (For example, `EUR`), the payment `processDate` for this vendor must be the next US… */
		processDate?: string;
		/** Exchange rate batch ID. This field is required for paying international vendors when the vendor bill currency is not `USD`. Get the current BILL exchange rate and exchange rate batch ID with `GET /v3/payments/exchange-rate` or `POST /v3/payments/exchange-rate` (for multiple international vendors). */
		exchangeRateBatchId?: number;
		fundingAccount: BillcomFundingAccountRequestInput & BillcomJsonValue;
		payments?: Array<BillcomBillPayInput>;
		processingOptions?: BillcomBulkProcessingOptionsInput & BillcomJsonValue;
		/** Payment transaction reference used as an external identifier. You can set this field as a unique alphanumeric value for your system to track the payment transaction. The value must be 50 characters or fewer. If you do not set `transactionNumber`, BILL sets this field as a unique alphanumeric… */
		transactionNumber?: string;
		/** Card funding purpose. This field is required for the `CARD_ACCOUNT` funding account `type` if BILL cannot identify the vendor industry. See [Get card funding purpose](https://developer.bill.com/reference/listcardfundingpurposes) for more information. */
		cardFundingPurpose?: string;
	};
	'massPayments.get': {
		/** BILL-generated ID of the mass payment batch. The value begins with `bbq`. */
		paymentBatchId: string;
	};
	'network.search': {
		/** Organization name */
		name: string;
		scope?: (BillcomScopeTypeInput & BillcomJsonValue) | null;
		/** Organization zip or postal code. When you set this field, BILL searches with `zipOrPostalCode` for all organizations. */
		zipOrPostalCode?: string | null;
		/** Your billing statement account number with the verified national vendor (`RPPS`) organization */
		accountNumber?: string | null;
	};
	'networkConnections.accept': {
		/** Payment Network ID (PNI) of the customer or vendor that sent the invitation. BILL uses the PNI to send and receive electronic payments. */
		networkId: string;
		type: BillcomAcceptInviteTypeInput & BillcomJsonValue;
		/** BILL-generated ID of the existing vendor or customer record in your organization that you want to connect with. The value begins with `009` (vendor) or `0cu` (customer). When you set this field, you cannot set `name` in your request. */
		id?: string | null;
		/** Name of the new vendor or customer record that you want to add in your organization. BILL creates a new record with this name. When you set this field, you cannot set `id` in your request. */
		name?: string | null;
	};
	'networkConnections.deleteCustomer': {
		/** BILL-generated ID of the customer record in your organization. The value begins with `0cu`. */
		customerId: string;
	};
	'networkConnections.deleteVendor': {
		/** BILL-generated ID of the vendor record in your organization. The value begins with `009`. */
		vendorId: string;
	};
	'networkConnections.getCustomer': {
		/** BILL-generated ID of the customer record in your organization. The value begins with `0cu`. */
		customerId: string;
	};
	'networkConnections.getVendor': {
		/** BILL-generated ID of the vendor record in your organization. The value begins with `009`. */
		vendorId: string;
	};
	'networkConnections.inviteCustomer': {
		/** BILL-generated ID of the customer record in your organization. The value begins with `0cu`. */
		customerId: string;
		/** Payment Network ID (PNI) of the organization you want to connect with. For a verified national vendor, the value begins with `0rv`. BILL uses the PNI to send and receive electronic payments. You can retrieve `networkId` from your `GET /v3/network` search result. */
		networkId: string;
		networkType: BillcomNetworkTypeInput & BillcomJsonValue;
		rppsInformation?: (BillcomRppsInformationInput & BillcomJsonValue) | null;
	};
	'networkConnections.inviteVendor': {
		/** BILL-generated ID of the vendor record in your organization. The value begins with `009`. */
		vendorId: string;
		/** Payment Network ID (PNI) of the organization you want to connect with. For a verified national vendor, the value begins with `0rv`. BILL uses the PNI to send and receive electronic payments. You can retrieve `networkId` from your `GET /v3/network` search result. */
		networkId: string;
		networkType: BillcomNetworkTypeInput & BillcomJsonValue;
		rppsInformation?: (BillcomRppsInformationInput & BillcomJsonValue) | null;
	};
	'networkConnections.inviteVendorByEmail': {
		/** BILL-generated ID of the vendor record in your organization. The value begins with `009`. */
		vendorId: string;
		/** Vendor email address */
		email: string;
	};
	'organizations.get': {
		/** BILL-generated ID of the organization. The value begins with `008`. */
		organizationId: string;
	};
	'organizations.getPricePlan': {
		/** BILL-generated ID of the organization. The value begins with `008`. */
		organizationId: string;
	};
	'organizations.listIndustries': Record<string, never>;
	'organizations.update': {
		/** BILL-generated ID of the organization. The value begins with `008`. */
		organizationId: string;
		/** Organization name */
		name?: string;
		/** Organization display name (DBA trade name) */
		displayName?: string;
		address?: BillcomAddressUpdateInput & BillcomJsonValue;
		mailingAddress?: BillcomAddressUpdateInput & BillcomJsonValue;
		/** Organization phone number */
		phone?: string;
		companyOwner?: BillcomCompanyOwnerInput & BillcomJsonValue;
		/** Organization tax ID. This value is required by the IRS for tax purposes. */
		taxId?: string;
		taxIdType?: BillcomTaxIdTypeRequestInput & BillcomJsonValue;
		/** Organization industry */
		industry?: string;
		businessCategory?: BillcomBusinessCategoryRequestInput & BillcomJsonValue;
		accountType?: BillcomOrganizationAccountTypeRequestInput & BillcomJsonValue;
		processingOptions?: BillcomOrganizationProcessingOptionsInput &
			BillcomJsonValue;
	};
	'paymentTerms.create': {
		/** BILL-generated ID of the organization. The value begins with `008`. */
		organizationId: string;
		/** Payment term name. Examples include `Net 30` and `Due upon receipt`. */
		name: string;
		/** Number of days until payment is due */
		daysDue: number;
	};
	'paymentTerms.get': {
		/** BILL-generated ID of the organization. The value begins with `008`. */
		organizationId: string;
		/** BILL-generated ID of the payment term. The value begins with `00p`. */
		paymentTermId: string;
	};
	'paymentTerms.list': {
		/** BILL-generated ID of the organization. The value begins with `008`. */
		organizationId: string;
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
	};
	'paymentTerms.update': {
		/** BILL-generated ID of the organization. The value begins with `008`. */
		organizationId: string;
		/** BILL-generated ID of the payment term. The value begins with `00p`. */
		paymentTermId: string;
		/** Payment term name. Examples include `Net 30` and `Due upon receipt`. */
		name?: string;
		/** Number of days until payment is due */
		daysDue?: number;
	};
	'payments.cancel': {
		/** BILL-generated ID of the payment. The value begins with `stp`. */
		paymentId: string;
	};
	'payments.create': {
		/** BILL-generated ID of the vendor to be paid. The value begins with `009`. * If `vendorId` is set, it must match your bill’s vendor ID. * If `vendorId` is not set, the bill’s `vendorId` is automatically set. */
		vendorId?: string;
		/** BILL-generated ID of the bill to be paid. The value begins with `00n`. If `createBill` is `true`, do not set `billId` in your payment request. */
		billId?: string;
		/** Bill payment description. This value is included in the check memo or in the bank descriptor for electronic payments. */
		description?: string;
		/** Payment process date in the `yyyy-MM-dd` format. On this date, BILL starts processing the payment and starts withdrawing funds from the sender's funding account. If the funding account `type` is set as `WALLET` or `AP_CARD`, `processDate` is required. For other funding account types, if… */
		processDate?: string;
		/** Exchange rate batch ID. This field is required for paying international vendors when the vendor bill currency is not `USD`. Get the current BILL exchange rate and exchange rate batch ID with `GET /v3/payments/exchange-rate`. */
		exchangeRateBatchId?: number;
		fundingAccount: BillcomFundingAccountRequestInput & BillcomJsonValue;
		/** Payment amount. For a payment in an international currency (not USD), this value is in the local currency. **Note**: You cannot overpay a bill. */
		amount: number;
		processingOptions: BillcomProcessingOptionsRequestInput & BillcomJsonValue;
		paymentPurpose?: BillcomPaymentPurposeRequestInput & BillcomJsonValue;
		/** Payment transaction reference used as an external identifier. You can set this field as a unique alphanumeric value for your system to track the payment transaction. The value must be 50 characters or fewer. If you do not set `transactionNumber`, BILL sets this field as a unique alphanumeric… */
		transactionNumber?: string;
		/** Card funding purpose. This field is required for the `CARD_ACCOUNT` funding account `type` if BILL cannot identify the vendor industry. See [Get card funding purpose](https://developer.bill.com/reference/listcardfundingpurposes) for more information. */
		cardFundingPurpose?: string;
		/** Vendor credits applied to the bill payment. To edit the vendor credit amount applied to the bill, set the same vendor credit `id` in your payment request. To apply an additional vendor credit to the bill, set the new vendor credit `id` in your payment request. */
		vendorCredits?: Array<BillcomPaymentVendorCreditRequestDtoInput>;
	};
	'payments.createBulk': {
		/** BILL-generated ID of the vendor to be paid. The value begins with `009`. * If `vendorId` is set, it must match each bill’s vendor ID. * Do not set `vendorId` when you are paying multiple vendors with one request. */
		vendorId?: string;
		/** Bill payment description. This value is included in the check memo or in the bank descriptor for electronic payments. */
		description?: string;
		/** Payment process date in the `yyyy-MM-dd` format. On this date, BILL starts processing the payment and starts withdrawing funds from the sender's funding account. When the vendor bill currency is not `USD` (For example, `EUR`), the payment `processDate` for this vendor must be the next US… */
		processDate?: string;
		/** Exchange rate batch ID. This field is required for paying international vendors when the vendor bill currency is not `USD`. Get the current BILL exchange rate and exchange rate batch ID with `GET /v3/payments/exchange-rate` or `POST /v3/payments/exchange-rate` (for multiple international vendors). */
		exchangeRateBatchId?: number;
		fundingAccount: BillcomFundingAccountRequestInput & BillcomJsonValue;
		payments?: Array<BillcomBillPayInput>;
		processingOptions?: BillcomBulkProcessingOptionsInput & BillcomJsonValue;
		/** Payment transaction reference used as an external identifier. You can set this field as a unique alphanumeric value for your system to track the payment transaction. The value must be 50 characters or fewer. If you do not set `transactionNumber`, BILL sets this field as a unique alphanumeric… */
		transactionNumber?: string;
		/** Card funding purpose. This field is required for the `CARD_ACCOUNT` funding account `type` if BILL cannot identify the vendor industry. See [Get card funding purpose](https://developer.bill.com/reference/listcardfundingpurposes) for more information. */
		cardFundingPurpose?: string;
	};
	'payments.get': {
		/** BILL-generated ID of the payment. The value begins with `stp`. */
		paymentId: string;
	};
	'payments.getCheckImage': {
		/** BILL-generated ID of the payment. The value begins with `stp`. */
		paymentId: string;
	};
	'payments.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'payments.listOptions': {
		/** BILL-generated ID of the vendor to be paid. The value begins with `009`. */
		vendorId: string;
		/** Vendor payment amount */
		amount: number;
	};
	'payments.void': {
		/** BILL-generated ID of the payment. The value begins with `stp`. */
		paymentId: string;
		type: BillcomVoidTypeRequestInput & BillcomJsonValue;
		/** Void payment request reason */
		reason: string;
	};
	'receivablePayments.charge': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		fundingAccount: BillcomFundingAccountRequestDtoInput & BillcomJsonValue;
		/** Invoice payment description. This value is included in the check memo or in the bank descriptor for electronic payments. */
		description?: string;
		/** Received payment date. Funds are withdrawn from the customer bank account on this date.This value is in the `yyyy-MM-dd` format. */
		paymentDate?: string;
		/** List of invoices to be paid */
		invoicePayments: Array<BillcomInvoicePayRequestDtoInput>;
	};
	'receivablePayments.get': {
		/** BILL-generated ID of the received payment. The value begins with `0rp`. */
		receivedPaymentId: string;
	};
	'receivablePayments.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'recurringBills.archive': {
		/** BILL-generated ID of the recurring bill. The value begins with `btp`. */
		recurringBillId: string;
	};
	'recurringBills.create': {
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
		/** User-generated invoice number. This value can be your chosen number scheme or bill due date. */
		description?: string;
		schedule: BillcomScheduleRequestInput & BillcomJsonValue;
		/** Recurring bill line item information */
		recurringBillLineItems: Array<BillcomRecurringBillCreateLineItemInput>;
		processingOptions?: BillcomRecurringBillProcessingOptionsInput &
			BillcomJsonValue;
		paymentInformation?: BillcomRecurringBillPaymentInformationInput &
			BillcomJsonValue;
	};
	'recurringBills.get': {
		/** BILL-generated ID of the recurring bill. The value begins with `btp`. */
		recurringBillId: string;
	};
	'recurringBills.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'recurringBills.replace': {
		/** BILL-generated ID of the recurring bill. The value begins with `btp`. */
		recurringBillId: string;
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
		/** User-generated invoice number. This value can be your chosen number scheme or bill due date. */
		description?: string;
		schedule: BillcomScheduleRequestInput & BillcomJsonValue;
		/** Recurring bill line item information */
		recurringBillLineItems: Array<BillcomRecurringBillReplaceLineItemInput>;
		processingOptions?: BillcomRecurringBillProcessingOptionsInput &
			BillcomJsonValue;
		paymentInformation?: BillcomRecurringBillPaymentInformationInput &
			BillcomJsonValue;
	};
	'recurringBills.restore': {
		/** BILL-generated ID of the recurring bill. The value begins with `btp`. */
		recurringBillId: string;
	};
	'recurringBills.update': {
		/** BILL-generated ID of the recurring bill. The value begins with `btp`. */
		recurringBillId: string;
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId?: string;
		/** User-generated invoice number. This value can be your chosen number scheme or bill due date. */
		description?: string;
		schedule?: BillcomScheduleRequestInput & BillcomJsonValue;
		/** Recurring bill line item information */
		recurringBillLineItems?: Array<BillcomRecurringBillUpdateLineItemInput>;
		processingOptions?: BillcomRecurringBillProcessingOptionsInput &
			BillcomJsonValue;
		paymentInformation?: BillcomRecurringBillPaymentInformationInput &
			BillcomJsonValue;
	};
	'recurringInvoices.archive': {
		/** BILL-generated ID of the recurring invoice. The value begins with `rit`. */
		recurringInvoiceId: string;
	};
	'recurringInvoices.create': {
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		paymentTermId?: string;
		/** User-generated invoice number. This value can be your chosen number scheme or invoice due date. */
		description?: string;
		schedule: BillcomInvoiceScheduleRequestInput & BillcomJsonValue;
		/** Recurring invoice line item information */
		recurringInvoiceLineItems: Array<BillcomRecurringInvoiceLineItemDtoInput>;
		/** Set as `true` to send an email to the customer when an invoice is created. */
		sendEmail?: boolean;
	};
	'recurringInvoices.get': {
		/** BILL-generated ID of the recurring invoice. The value begins with `rit`. */
		recurringInvoiceId: string;
	};
	'recurringInvoices.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'recurringInvoices.replace': {
		/** BILL-generated ID of the recurring invoice. The value begins with `rit`. */
		recurringInvoiceId: string;
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId: string;
		paymentTermId?: string;
		/** User-generated invoice number. This value can be your chosen number scheme or invoice due date. */
		description?: string;
		schedule: BillcomInvoiceScheduleRequestInput & BillcomJsonValue;
		/** Recurring invoice line item information */
		recurringInvoiceLineItems: Array<BillcomRecurringInvoiceReplaceLineItemInput>;
		/** Set as `true` to send an email to the customer when an invoice is created. */
		sendEmail?: boolean;
	};
	'recurringInvoices.restore': {
		/** BILL-generated ID of the recurring invoice. The value begins with `rit`. */
		recurringInvoiceId: string;
	};
	'recurringInvoices.update': {
		/** BILL-generated ID of the recurring invoice. The value begins with `rit`. */
		recurringInvoiceId: string;
		/** BILL-generated ID of the customer. The value begins with `0cu`. */
		customerId?: string;
		paymentTermId?: string;
		/** User-generated invoice number. This value can be your chosen number scheme or invoice due date. */
		description?: string;
		schedule?: BillcomInvoiceScheduleRequestInput & BillcomJsonValue;
		/** Recurring invoice line item information */
		recurringInvoiceLineItems?: Array<BillcomRecurringInvoiceUpdateLineItemDtoInput>;
		/** Set as `true` to send an email to the customer when an invoice is created. */
		sendEmail?: boolean;
	};
	'riskVerifications.addPhone': {
		/** Phone number */
		phoneNumber: string;
		phoneType: BillcomPhoneTypeInput & BillcomJsonValue;
	};
	'riskVerifications.get': Record<string, never>;
	'riskVerifications.getPhone': Record<string, never>;
	'riskVerifications.initiate': Record<string, never>;
	'session.get': Record<string, never>;
	'session.listEnterpriseOrganizations': Record<string, never>;
	'session.listOrganizations': {
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'spend.budgetMembers.delete': {
		/** BILL-generated ID or UUID of the budget */
		budgetId: string;
		/** BILL-generated ID or UUID of the user */
		userId: string;
	};
	'spend.budgetMembers.get': {
		/** BILL-generated ID or UUID of the budget */
		budgetId: string;
		/** BILL-generated ID or UUID of the user */
		userId: string;
	};
	'spend.budgetMembers.list': {
		/** BILL-generated ID or UUID of the budget */
		budgetId: string;
		/** Maximum number of results */
		max?: number | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set this field as the `nextPage` value for navigation. */
		nextPage?: string | null;
		/** Previous page of results. Set this field as the `prevPage` value for navigation. */
		prevPage?: string | null;
		/** Field name and sort order. You can set only one sort field. The format is `sort={field}:{sort_order}`. The sortable fields are: - `name` - `spent` */
		sort?: string | null;
		/** Field name, operator, and value. You can set multiple filters. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. Example: `filters=retired:eq:true` The filterable fields are: - `retired` - `true` or `false`. Operators: `eq`. */
		filters?: string | null;
	};
	'spend.budgetMembers.upsert': {
		/** BILL-generated ID or UUID of the budget */
		budgetId: string;
		/** BILL-generated ID or UUID of the user */
		userId: string;
		/** Funds assigned to the user in the current budget period. **Note**: This field is required with `shareBudgetFunds` is set as `false`. */
		limit?: number;
		/** Funds assigned to the user in all future budget periods. **Note**: This field is required when `shareBudgetFunds` is set as `false`. */
		recurringLimit?: number;
		role?: BillcomBudgetRoleTypeInput & BillcomJsonValue;
		/** Set as `true` to share all the budget funds with the user. **Note**: You cannot set this field as `true` when either `limit` or `recurringLimit` is set. */
		shareBudgetFunds?: boolean;
	};
	'spend.budgetMembers.upsertMany': {
		/** BILL-generated ID or UUID of the budget */
		budgetId: string;
		/** List of budget member updates */
		members: Array<BillcomBudgetMemberBulkUpsertDtoInput>;
	};
	'spend.budgets.create': {
		/** Budget name */
		name: string;
		/** Budget description */
		description?: string;
		/** List of BILL-generated user IDs or UUIDs of budget owners. You must specify at least one budget owner. */
		owners: Array<string>;
		/** List of BILL-generated user IDs or UUIDs of budget members */
		members?: Array<string>;
		/** List of BILL-generated user IDs or UUIDs of budget observers */
		observers?: Array<string>;
		/** Budget expiration date. This value is in the `yyyy-MM-dd` format. */
		expirationDate?: string | null;
		recurringInterval: BillcomPeriodIntervalTypeInput & BillcomJsonValue;
		/** The month in which the budget will recur. Set this field only when `recurringInterval` is set as `QUARTERLY` or `YEARLY`. The default value is the current month. */
		recurMonth?: number;
		/** Timezone in which the budget funds are reset. The default value is the timezone of the company's billing address. Set this field in the `US/{time_zone}` format. For example, `US/Pacific` or `US/Mountain`. */
		timezone?: string;
		/** Set as `true` to automatically add all new users to this budget */
		autoAddUsers?: boolean;
		/** Maximum transaction size in the budget. Any single transaction for an amount greater than `maxTxSize` will be declined. */
		maxTxSize?: number;
		/** Set as `true` for any budget funds assigned to users and vendor cards to carry over from one budget period to the next. The budget period is set with `recurringInterval`. */
		carryOver?: boolean;
		/** BILL-generated ID or UUID of the parent budget. Set this field if this budget is a child budget. */
		parentBudgetId?: string;
		/** Set as `true` if this budget is a budget group. A budget group can be set as a parent of other budgets. */
		budgetGroup?: boolean;
		/** Set as `true` for enabling spend amounts over the budget limit. **Note**: You cannot set this field as `true` for budgets with `recurringInterval` set as `DAILY` or `WEEKLY`. */
		limitlessOverspend?: boolean;
		/** Spend limit for the initial budget period. **Note**: This field is required unless `limitlessOverspend` is set as `true`. */
		limit?: number;
		/** Spend goal for a limitless budget. **Note**: You can set this field when `limitlessOverspend` is set as `true`. */
		limitlessGoal?: number;
		/** Spend limit for all future budget periods. **Note**: This field is required when `recurringInterval` is set as any value other than `NONE`. */
		recurringLimit?: number;
		/** Spend amount allowed above the budget limit before transactions are declined. **Note**: You cannot set this field when `limitlessOverspend` is set as `true` or for budgets with `recurringInterval` as `DAILY` or `WEEKLY`. */
		overspendBuffer?: number;
		shareFunds?: BillcomEditBudgetShareFundsTypeInput & BillcomJsonValue;
	};
	'spend.budgets.delete': {
		/** BILL-generated ID or UUID of the budget */
		budgetId: string;
	};
	'spend.budgets.get': {
		/** BILL-generated ID or UUID of the budget */
		budgetId: string;
	};
	'spend.budgets.list': {
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set this field as the `nextPage` value for navigation. */
		nextPage?: string | null;
		/** Previous page of results. Set this field as the `prevPage` value for navigation. */
		prevPage?: string | null;
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. You can set only one sort field. The format is `sort={field}:{sort_order}`. The sortable fields are: - `name` - `assigned` - `limit` - `spent` */
		sort?: string | null;
		/** Field name, operator, and value. You can set multiple filters. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. Example: `filters=isBudgetGroup:eq:false,budgetIds:in:"abc,def"` The filterable fields are: - `isBudgetGroup` - `true` or `false`. Operators: `eq`. -… */
		filters?: string | null;
	};
	'spend.budgets.update': {
		/** BILL-generated ID or UUID of the budget */
		budgetId: string;
		/** Budget name */
		name?: string;
		/** Budget description */
		description?: string;
		/** Budget expiration date. This value is in the `yyyy-MM-dd` format. */
		expirationDate?: string | null;
		recurringInterval?: BillcomPeriodIntervalTypeInput & BillcomJsonValue;
		/** The month in which the budget will recur. Set this field only when `recurringInterval` is set as `QUARTERLY` or `YEARLY`. The default value is the current month. */
		recurMonth?: number;
		/** Timezone in which the budget funds are reset. The default value is the timezone of the company's billing address. Set this field in the `US/{time_zone}` format. For example, `US/Pacific` or `US/Mountain`. */
		timezone?: string;
		/** Set as `true` to automatically add all new users to this budget */
		autoAddUsers?: boolean;
		/** Maximum transaction size in the budget. Any single transaction for an amount greater than `maxTxSize` will be declined. */
		maxTxSize?: number;
		/** Set as `true` for any budget funds assigned to users and vendor cards to carry over from one budget period to the next. The budget period is set with `recurringInterval`. */
		carryOver?: boolean;
		/** Set as `true` for enabling spend amounts over the budget limit. **Note**: You cannot set this field as `true` for budgets with `recurringInterval` set as `DAILY` or `WEEKLY`. */
		limitlessOverspend?: boolean;
		/** Spend limit for the initial budget period. **Note**: This field is required unless `limitlessOverspend` is set as `true`. */
		limit?: number;
		/** Spend goal for a limitless budget. **Note**: You can set this field when `limitlessOverspend` is set as `true`. */
		limitlessGoal?: number;
		/** Spend limit for all future budget periods. **Note**: This field is required when `recurringInterval` is set as any value other than `NONE`. */
		recurringLimit?: number;
		/** Spend amount allowed above the budget limit before transactions are declined. **Note**: You cannot set this field when `limitlessOverspend` is set as `true` or for budgets with `recurringInterval` as `DAILY` or `WEEKLY`. */
		overspendBuffer?: number;
		shareFunds?: BillcomEditBudgetShareFundsTypeInput & BillcomJsonValue;
	};
	'spend.cardPayments.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set this field as the `nextPage` value for navigation. */
		nextPage?: string | null;
		/** Previous page of results. Set this field as the `prevPage` value for navigation. */
		prevPage?: string | null;
		/** Field name, operator, and value. You can set multiple filters. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. Example: `filters=status:eq:POSTED,submittedDate:gte:2025-01-31` The filterable fields are: - `status` - `PENDING`, `POSTED`, `RETURNED`. Operators: `eq`. -… */
		filters?: string | null;
	};
	'spend.cards.create': {
		/** Card name */
		name: string;
		/** BILL-generated ID or UUID of the user linked with the card */
		userId: string;
		/** BILL-generated ID or UUID of the budget linked with the card */
		budgetId: string;
		/** Card spend limit for the current budget period */
		limit?: number | null;
		/** Card spend limit for all future budget periods */
		recurringLimit?: number | null;
		/** User-generated expiration date. The value is in the `yyyy-MM-dd` format. BILL automatically closes the card account on this date. **Note**: Use the `validThru` value in the response as the expiration date in a card payment. Do not use the `expirationDate` value for this operation. */
		expirationDate?: string | null;
		/** Set as `true` to share all the budget funds with the card. This option enables the card user to spend from unallocated budget funds when the allocation is empty. */
		shareBudgetFunds?: boolean | null;
	};
	'spend.cards.delete': {
		/** BILL-generated ID or UUID of the card */
		cardId: string;
		reason?: (BillcomUserDeletedReasonTypeInput & BillcomJsonValue) | null;
	};
	'spend.cards.freeze': {
		/** BILL-generated ID or UUID of the card */
		cardId: string;
	};
	'spend.cards.get': {
		/** BILL-generated ID or UUID of the card */
		cardId: string;
	};
	'spend.cards.getPanToken': {
		/** BILL-generated ID or UUID of the card */
		cardId: string;
	};
	'spend.cards.list': {
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set this field as the `nextPage` value for navigation. */
		nextPage?: string | null;
		/** Previous page of results. Set this field as the `prevPage` value for navigation. */
		prevPage?: string | null;
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. You can set only one sort field. The format is `sort={field}:{sort_order}`. The sortable fields are: - `name` - `lastFour` - `status` */
		sort?: string | null;
		/** Field name, operator, and value. You can set multiple filters. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. Example: `filters=status:eq:ACTIVATED,budgetIds:in:"abc,def"` The filterable fields are: - `status` - `ACTIVATED`, `NOT_ACTIVATED`, `FROZEN`, `DELETED`.… */
		filters?: string | null;
	};
	'spend.cards.unfreeze': {
		/** BILL-generated ID or UUID of the card */
		cardId: string;
	};
	'spend.cards.update': {
		/** BILL-generated ID or UUID of the card */
		cardId: string;
		/** Card name */
		name?: string | null;
		/** BILL-generated ID or UUID of the budget linked with the card */
		budgetId?: string | null;
		/** Card spend limit for the current budget period */
		availableFunds?: number | null;
		/** Card spend limit for all future budget periods */
		recurringLimit?: number | null;
		/** User-generated expiration date. The value is in the `yyyy-MM-dd` format. BILL automatically closes the card account on this date. To remove the card expiration date, set this field as `null`. **Note**: Use the `validThru` value in the response as the expiration date in a card payment. Do not use… */
		expirationDate?: string | null;
		/** Set as `true` to share all the budget funds with the card. This option enables the card user to spend from unallocated budget funds when the allocation is empty. */
		shareBudgetFunds?: boolean | null;
		/** Card policy for recurring budget periods. * `true`: Renew the card funds in the next budget period * `false`: Card is available only for the current budget period If you do not set this field, the card will retain its current policy. */
		recurring?: boolean | null;
	};
	'spend.creditInfo.get': Record<string, never>;
	'spend.customFieldRules.create': {
		type: BillcomCustomFieldRuleTypeRequestInput & BillcomJsonValue;
		/** Conditions of the rule. The rule matches only when all conditions match. An empty list matches everything. */
		conditions: Array<BillcomCustomFieldRuleConditionRequestDtoInput>;
		/** Custom fields that the rule shows. Required, and must have at least one entry, for `VISIBILITY` rules. */
		visibilityEntries?: Array<BillcomCustomFieldRuleVisibilityEntryDtoInput>;
	};
	'spend.customFieldRules.delete': {
		/** Short UUID (`ttr_...`), BILL-generated ID, or bare UUID of the custom field rule */
		ruleId: string;
	};
	'spend.customFieldRules.get': {
		/** BILL-generated UUID of the custom field rule */
		ruleId: string;
	};
	'spend.customFieldRules.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set this field as the `nextPage` value for navigation. */
		nextPage?: string | null;
		/** Previous page of results. Set this field as the `prevPage` value for navigation. */
		prevPage?: string | null;
		/** Field name, operator, and value. You can set multiple filters. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. Example: `filters=type:eq:VISIBILITY` The filterable fields are: - `type` - `VISIBILITY`. Operators: `eq`. Only `VISIBILITY` rules are supported. -… */
		filters?: string | null;
	};
	'spend.customFieldRules.update': {
		/** Short UUID (`ttr_...`), BILL-generated ID, or bare UUID of the custom field rule */
		ruleId: string;
		/** Conditions of the rule. When set, the list replaces all current conditions of the rule. An empty list matches everything. */
		conditions?: Array<BillcomCustomFieldRuleConditionRequestDtoInput>;
		/** Custom fields that the rule shows. When set, the list replaces all current entries of the rule and must have at least one entry. */
		visibilityEntries?: Array<BillcomCustomFieldRuleVisibilityEntryDtoInput>;
	};
	'spend.customFieldValues.create': {
		/** BILL-generated ID or UUID of the custom field */
		customFieldId: string;
		/** List of custom field values */
		values: Array<string>;
	};
	'spend.customFieldValues.deleteMany': {
		/** BILL-generated ID or UUID of the custom field */
		customFieldId: string;
		/** List of custom field value IDs or UUIDs */
		customFieldValueIds: Array<string>;
	};
	'spend.customFieldValues.get': {
		/** BILL-generated ID or UUID of the custom field */
		customFieldId: string;
		/** BILL-generated ID or UUID of the custom field value */
		customFieldValueId: string;
	};
	'spend.customFieldValues.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set this field as the `nextPage` value for navigation. */
		nextPage?: string | null;
		/** Previous page of results. Set this field as the `prevPage` value for navigation. */
		prevPage?: string | null;
		/** Field name, operator, and value. You can set multiple filters. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. Example: `filters=name:sw:Ad` The filterable fields are: - `name` - String. Operators: `eq`, `sw`. - `retired` - `true` or `false`. Operators: `eq`. The default… */
		filters?: string | null;
		/** BILL-generated ID or UUID of the custom field */
		customFieldId: string;
	};
	'spend.customFields.create': {
		/** Custom field name */
		name: string;
		/** Custom field description */
		description?: string;
		/** Set as `true` if the custom field can have multiple selected values */
		multiSelect?: boolean;
		/** Set as `true` if the custom field can have custom values */
		allowCustomValues: boolean;
		/** **Deprecated.** Minimum transaction amount where the custom field is required. Use a custom field rule with a `TRANSACTION_AMOUNT` condition and the `IS_GREATER_THAN_OR_EQUAL_TO` operator instead (`POST /v3/spend/custom-field-rules`). */
		minimumAmountForRequirement?: number;
		/** **Deprecated.** Set as `true` if the custom field is required for all budgets. The default value is `false`. Set `required: true` on the `visibilityEntries` entry of a custom field rule instead (`POST /v3/spend/custom-field-rules`). */
		required?: boolean;
		/** **Deprecated.** Set as `true` if the custom field applies to all budgets. The default value is `false`. Create a custom field rule with `type` set as `VISIBILITY` and an empty `conditions` list instead (`POST /v3/spend/custom-field-rules`). */
		global?: boolean;
		/** List of custom field values */
		values?: Array<string>;
		/** **Deprecated.** List of budgets where the custom field is available. Set the budget ID or UUID values. Create a custom field rule with a `BUDGET` condition and the `IS_ONE_OF` operator instead (`POST /v3/spend/custom-field-rules`). */
		selectedBudgetIds?: Array<string>;
		/** **Deprecated.** List of budgets where the custom field is required. Set the budget ID or UUID values. Create a custom field rule with a `BUDGET` condition and set `required: true` on its `visibilityEntries` entry instead (`POST /v3/spend/custom-field-rules`). */
		requiredBudgetIds?: Array<string>;
	};
	'spend.customFields.delete': {
		/** BILL-generated ID or UUID of the custom field */
		customFieldId: string;
	};
	'spend.customFields.get': {
		/** BILL-generated ID or UUID of the custom field */
		customFieldId: string;
	};
	'spend.customFields.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set this field as the `nextPage` value for navigation. */
		nextPage?: string | null;
		/** Previous page of results. Set this field as the `prevPage` value for navigation. */
		prevPage?: string | null;
		/** Field name and sort order. You can set only one sort field. The format is `sort={field}:{sort_order}`. The sortable fields are: - `name` - `createdTime` */
		sort?: string | null;
		/** Field name, operator, and value. You can set multiple filters. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. Example: `filters=name:sw:Ad,retired:eq:false` The filterable fields are: - `name` - String. Operators: `eq`, `sw`. - `retired` - `true` or `false`. Operators:… */
		filters?: string | null;
	};
	'spend.customFields.update': {
		/** BILL-generated ID or UUID of the custom field */
		customFieldId: string;
		/** **Deprecated.** Minimum transaction amount where the custom field is required. Use a custom field rule with a `TRANSACTION_AMOUNT` condition and the `IS_GREATER_THAN_OR_EQUAL_TO` operator instead (`PATCH /v3/spend/custom-field-rules/{ruleId}`). */
		minimumAmountForRequirement?: number | null;
		/** Custom field name */
		name?: string | null;
		/** Custom field description */
		description?: string | null;
		/** Set as `true` if the custom field can have custom values */
		allowCustomValues?: boolean | null;
		/** **Deprecated.** Set as `true` if the custom field is required for all budgets. The default value is `false`. Set `required: true` on the `visibilityEntries` entry of a custom field rule instead (`PATCH /v3/spend/custom-field-rules/{ruleId}`). */
		required?: boolean | null;
		/** **Deprecated.** Set as `true` if the custom field applies to all budgets. The default value is `false`. Setting it to `false` without `selectedBudgetIds` and `requiredBudgetIds` removes all budgets from the custom field. Leave it out to keep the current budgets. Use a custom field rule with… */
		global?: boolean | null;
		/** **Deprecated.** List of budgets where the custom field is available. Set the budget ID or UUID values. Use a custom field rule with a `BUDGET` condition and the `IS_ONE_OF` operator instead (`PATCH /v3/spend/custom-field-rules/{ruleId}`). */
		selectedBudgetIds?: Array<string>;
		/** **Deprecated.** List of budgets where the custom field is required. Set the budget ID or UUID values. Use a custom field rule with a `BUDGET` condition and set `required: true` on its `visibilityEntries` entry instead (`PATCH /v3/spend/custom-field-rules/{ruleId}`). */
		requiredBudgetIds?: Array<string>;
	};
	'spend.reimbursements.addReceipt': {
		/** BILL-generated ID or UUID of the reimbursement */
		reimbursementId: string;
		/** Uploaded receipt URL */
		url: string;
		/** Receipt file name */
		filename: string;
	};
	'spend.reimbursements.approveOrDeny': {
		/** BILL-generated ID or UUID of the reimbursement */
		reimbursementId: string;
		action: BillcomReimbursementActionTypeInput & BillcomJsonValue;
		/** Reimbursement action note */
		note?: string;
	};
	'spend.reimbursements.create': {
		/** BILL-generated ID of the user to be reimbursed */
		userId: string;
		/** BILL-generated ID of the budget to be used for the reimbursement */
		budgetId: string;
		/** Reimbursement amount */
		amount: number;
		/** Reimbursement note. Use this field to describe the business purpose for the expense. */
		note: string;
		/** Merchant name for the expense */
		merchantName: string;
		/** Expense created date. The value is in the `yyyy-MM-dd` format. */
		occurredDate: string;
		/** List of reimbursement receipts */
		receipts: Array<BillcomReimbursementReceiptRequestDtoInput>;
		/** List of reimbursement custom fields and values */
		customFields?: Array<BillcomUpdateCustomFieldDtoInput>;
	};
	'spend.reimbursements.createUploadUrl': Record<string, never>;
	'spend.reimbursements.delete': {
		/** BILL-generated ID or UUID of the reimbursement */
		reimbursementId: string;
	};
	'spend.reimbursements.deleteReceipt': {
		/** BILL-generated ID or UUID of the reimbursement */
		reimbursementId: string;
		/** BILL-generated ID or UUID of the reimbursement receipt */
		receiptId: string;
	};
	'spend.reimbursements.get': {
		/** BILL-generated ID or UUID of the reimbursement */
		reimbursementId: string;
	};
	'spend.reimbursements.list': {
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set this field as the `nextPage` value for navigation. */
		nextPage?: string | null;
		/** Previous page of results. Set this field as the `prevPage` value for navigation. */
		prevPage?: string | null;
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. You can set only one sort field. The format is `sort={field}:{sort_order}`. The sortable fields are: - `submittedTime` - `status` - `amount` - `receiptAddedTime` - `fulfillmentType` - `batchId` - `batchAmount` */
		sort?: string | null;
		/** Field name, operator, and value. You can set multiple filters. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. Example: `budgetIds:in:"abc,def",submittedTime:gte:"2024-10-17T19:36:32.628Z"` The filterable fields are: - `reimbursementIds` - List of string IDs. Operators:… */
		filters?: string | null;
	};
	'spend.reimbursements.update': {
		/** BILL-generated ID or UUID of the reimbursement */
		reimbursementId: string;
		/** BILL-generated ID of the user to be reimbursed */
		userId?: string;
		/** BILL-generated ID of the budget to be used for the reimbursement */
		budgetId?: string;
		/** Reimbursement amount */
		amount?: number;
		/** Reimbursement note. Use this field to describe the business purpose for the expense. */
		note?: string;
		/** Merchant name for the expense */
		merchantName?: string;
		/** Expense created date. The value is in the `yyyy-MM-dd` format. */
		occurredDate?: string;
		/** List of reimbursement custom fields and values */
		customFields?: Array<BillcomUpdateCustomFieldDtoInput>;
	};
	'spend.transactions.addReceipt': {
		/** BILL-generated ID or UUID of the transaction */
		transactionId: string;
		/** Uploaded receipt URL */
		url: string;
	};
	'spend.transactions.answer3dsChallenge': {
		/** BILL-generated ID or UUID of the transaction. You receive this transaction ID in the `spend.three-ds-challenge.created` webhook notification. */
		acsTransactionId: string;
		action: BillcomThreeDsActionTypeInput & BillcomJsonValue;
	};
	'spend.transactions.createUploadUrl': Record<string, never>;
	'spend.transactions.deleteReceipt': {
		/** BILL-generated ID or UUID of the transaction */
		transactionId: string;
		/** BILL-generated UUID of the transaction receipt */
		receiptId: string;
	};
	'spend.transactions.get': {
		/** BILL-generated ID or UUID of the transaction */
		transactionId: string;
		/** List of BILL-generated IDs or UUIDs of custom fields. Set the IDs or UUIDs as comma-separated values. */
		showCustomFieldIds?: string | null;
	};
	'spend.transactions.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set this field as the `nextPage` value for navigation. */
		nextPage?: string | null;
		/** Previous page of results. Set this field as the `prevPage` value for navigation. */
		prevPage?: string | null;
		/** Field name and sort order. You can set only one sort field. The format is `sort={field}:{sort_order}`. The sortable fields are: - `amount` - `merchantName` - `occurredTime` */
		sort?: string | null;
		/** Field name, operator, and value. You can set multiple filters. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. Example: `filters=cardId:eq:MyCardID,userId:in:"123,456"` The filterable fields are: - `cardId` - List of string IDs or UUIDs. Operators: `eq`, `in`. -… */
		filters?: string | null;
		/** List of BILL-generated IDs of custom fields to be displayed for each transaction. Set the IDs as comma-separated values. By default, all the custom fields are displayed for all transactions. **NOTE**: Use `customFieldIds` and `customFieldValueIds` to filter transactions based on custom fields. */
		showCustomFieldIds?: string | null;
		/** Set as `true` to include transaction receipts in the response. By default, receipts are not included in the response. */
		includeReceipts?: boolean | null;
	};
	'spend.transactions.listCustomFieldValues': {
		/** BILL-generated ID or UUID of the transaction */
		transactionId: string;
		/** BILL-generated ID or UUID of the custom field */
		customFieldId: string;
		/** Maximum number of results */
		max?: number | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set this field as the `nextPage` value for navigation. */
		nextPage?: string | null;
		/** Previous page of results. Set this field as the `prevPage` value for navigation. */
		prevPage?: string | null;
	};
	'spend.transactions.listCustomFields': {
		/** BILL-generated ID or UUID of the transaction */
		transactionId: string;
		/** Field name, operator, and value. You can set multiple filters. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. Example: `filters=customFieldIds:in:"abc,def"` The filterable fields are: - `customFieldIds` - List of string IDs or UUIDs. Operators: `eq`, `in`. */
		filters?: string | null;
	};
	'spend.transactions.update': {
		/** BILL-generated ID or UUID of the transaction */
		transactionId: string;
		/** BILL-generated ID or UUID of the budget linked with the transaction */
		budgetId: string;
	};
	'spend.transactions.updateCustomFields': {
		/** BILL-generated ID or UUID of the transaction */
		transactionId: string;
		/** List of custom field and value updates */
		customFields: Array<BillcomUpdateCustomFieldDtoInput>;
	};
	'spend.users.create': {
		/** User first name */
		firstName: string;
		/** User last name */
		lastName: string;
		/** User email address */
		email: string;
		role: BillcomInputRoleTypeInput & BillcomJsonValue;
		/** User date of birth. The value is in the `yyyy-MM-dd` format. */
		dateOfBirth?: string;
		/** User phone number */
		phoneNumber?: string;
	};
	'spend.users.delete': {
		/** BILL-generated ID or UUID of the user */
		userId: string;
	};
	'spend.users.get': {
		/** BILL-generated ID or UUID of the user */
		userId: string;
	};
	'spend.users.getCurrent': Record<string, never>;
	'spend.users.list': {
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set this field as the `nextPage` value for navigation. */
		nextPage?: string | null;
		/** Previous page of results. Set this field as the `prevPage` value for navigation. */
		prevPage?: string | null;
		/** Maximum number of results */
		max?: number | null;
		/** Field name, operator, and value. You can set multiple filters. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. Example: `filters=retired:eq:true` The filterable fields are: - `retired` - `true` or `false`. Operators: `eq`. */
		filters?: string | null;
	};
	'spend.users.update': {
		/** BILL-generated ID or UUID of the user */
		userId: string;
		/** User first name */
		firstName?: string;
		/** User last name */
		lastName?: string;
		/** User email address */
		email?: string;
		role?: BillcomInputRoleTypeInput & BillcomJsonValue;
		/** User date of birth. The value is in the `yyyy-MM-dd` format. */
		dateOfBirth?: string;
		/** User phone number */
		phoneNumber?: string;
	};
	'userRoles.get': {
		/** BILL-generated ID of the user role. The value begins with `0po`. */
		roleId: string;
	};
	'userRoles.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'users.archive': {
		/** BILL-generated ID of the user. The value begins with `006`. */
		userId: string;
	};
	'users.create': {
		/** User first name */
		firstName: string;
		/** User last name */
		lastName: string;
		/** User email address */
		email: string;
		/** BILL-generated ID of the user role. The value begins with `0po`. If you do not set `roleId`, the default `ADMINISTRATOR` user role is assigned to the created user. You can get the list of available user roles with `GET /v3/roles`. */
		roleId: string;
		/** Set as `true` if the user accepts the BILL terms of service */
		acceptTermsOfService: boolean;
	};
	'users.get': {
		/** BILL-generated ID of the user. The value begins with `006`. */
		userId: string;
	};
	'users.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'users.restore': {
		/** BILL-generated ID of the user. The value begins with `006`. */
		userId: string;
	};
	'users.update': {
		/** BILL-generated ID of the user. The value begins with `006`. */
		userId: string;
		/** User first name */
		firstName?: string;
		/** User last name */
		lastName?: string;
		/** BILL-generated ID of the user role. The value begins with `0po`. If you do not set `roleId`, the default `ADMINISTRATOR` user role is assigned to the created user. You can get the list of available user roles with `GET /v3/roles`. */
		roleId?: string;
	};
	'vendorBankAccounts.create': {
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
		/** Vendor bank account name */
		nameOnAccount?: string;
		/** Vendor bank account number. This field is required for enabling electronic payments to vendors. See [Create an international vendor](https://developer.bill.com/docs/creating-an-international-vendor) for more information on how to set up vendor payment information for an international (not US)… */
		accountNumber: string;
		/** Vendor bank routing number. This field is required for enabling electronic payments to vendors. This field is empty for an IBAN `accountNumber`. See [Create an international vendor](https://developer.bill.com/docs/creating-an-international-vendor) for more information on how to set up vendor… */
		routingNumber?: string;
		type?: BillcomBankAccountTypeInput & BillcomJsonValue;
		ownerType?: BillcomBankAccountOwnerTypeInput & BillcomJsonValue;
		/** International bank account regulatory information. The `name` and `value` fields are required for each required bank account regulatory field. See [Create an international vendor](https://developer.bill.com/docs/creating-an-international-vendor) for more information on how to set `regulatoryFields`. */
		regulatoryFields?: Array<BillcomNameValueInput>;
		paymentCurrency?: BillcomCurrencyCodeInput & BillcomJsonValue;
	};
	'vendorBankAccounts.delete': {
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
	};
	'vendorBankAccounts.get': {
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
	};
	'vendorCredits.archive': {
		/** BILL-generated ID of the vendor credit. The value begins with `vcr`. */
		vendorCreditId: string;
	};
	'vendorCredits.archiveMany': {
		/** BILL-generated IDs of the vendor credits. Each value begin with `vcr`. Set the IDs as comma-separated values. */
		ids: string;
	};
	'vendorCredits.create': {
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
		/** User-generated vendor credit number. This value can be in your chosen number scheme. */
		referenceNumber: string;
		/** Vendor credit issued date. This value is in the `yyyy-MM-dd` format. */
		creditDate: string;
		/** Vendor credit description */
		description?: string;
		/** BILL-generated ID of the chart of accounts used when the vendor credit is applied to a bill payment. The value begins with `0ca`. */
		applyToChartOfAccountId?: string;
		/** BILL-generated ID of the bank account used when the vendor credit is applied to a bill payment. The value begins with `bac`. **Note**: You can set only one of `applyToChartOfAccountId` or `applyToBankAccountId`. */
		applyToBankAccountId?: string;
		/** Vendor credit line item information */
		vendorCreditLineItems: Array<BillcomCreateVendorCreditLineItemDtoInput>;
	};
	'vendorCredits.createMany': {
		items: Array<BillcomCreateVendorCreditRequestDtoInput>;
	};
	'vendorCredits.get': {
		/** BILL-generated ID of the vendor credit. The value begins with `vcr`. */
		vendorCreditId: string;
	};
	'vendorCredits.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'vendorCredits.replace': {
		/** BILL-generated ID of the vendor credit. The value begins with `vcr`. */
		vendorCreditId: string;
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
		/** User-generated vendor credit number. This value can be in your chosen number scheme. */
		referenceNumber: string;
		/** Vendor credit issued date. This value is in the `yyyy-MM-dd` format. */
		creditDate: string;
		/** Vendor credit description */
		description?: string;
		/** BILL-generated ID of the chart of accounts used when the vendor credit is applied to a bill payment. The value begins with `0ca`. */
		applyToChartOfAccountId?: string;
		/** BILL-generated ID of the bank account used when the vendor credit is applied to a bill payment. The value begins with `bac`. **Note**: You can set only one of `applyToChartOfAccountId` or `applyToBankAccountId`. */
		applyToBankAccountId?: string;
		/** Vendor credit line item information */
		vendorCreditLineItems: Array<BillcomReplaceVendorCreditLineItemDtoInput>;
	};
	'vendorCredits.replaceMany': {
		items: Array<BillcomReplaceVendorCreditWithIdRequestDtoInput>;
	};
	'vendorCredits.update': {
		/** BILL-generated ID of the vendor credit. The value begins with `vcr`. */
		vendorCreditId: string;
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId?: string;
		/** User-generated vendor credit number. This value can be in your chosen number scheme. */
		referenceNumber?: string;
		/** Vendor credit issued date. This value is in the `yyyy-MM-dd` format. */
		creditDate?: string;
		/** Vendor credit description */
		description?: string;
		/** BILL-generated ID of the chart of accounts used when the vendor credit is applied to a bill payment. The value begins with `0ca`. */
		applyToChartOfAccountId?: string;
		/** BILL-generated ID of the bank account used when the vendor credit is applied to a bill payment. The value begins with `bac`. **Note**: You can set only one of `applyToChartOfAccountId` or `applyToBankAccountId`. */
		applyToBankAccountId?: string;
		/** Vendor credit line item information */
		vendorCreditLineItems?: Array<BillcomUpdateVendorCreditLineItemDtoInput>;
	};
	'vendorCredits.updateMany': {
		items: Array<BillcomUpdateVendorCreditWithIdRequestDtoInput>;
	};
	'vendors.archive': {
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
	};
	'vendors.create': {
		/** Vendor name */
		name: string;
		/** Vendor short name */
		shortName?: string;
		/** User account number set by the vendor. Set this field as the billing statement account number for vendor services such as utility or credit card bills. When you pay the vendor, this value appears on the check memo or electronic payment record. */
		accountNumber?: string;
		accountType?: BillcomAccountTypeRequestInput & BillcomJsonValue;
		/** Vendor email address */
		email?: string;
		/** Vendor phone number */
		phone?: string;
		address: BillcomAddressInput & BillcomJsonValue;
		paymentInformation?: BillcomPaymentInformationRequestInput &
			BillcomJsonValue;
		additionalInfo?: BillcomAdditionalInfoRequestInput & BillcomJsonValue;
		billCurrency?: BillcomCurrencyCodeInput & BillcomJsonValue;
		autoPay?: BillcomAutoPayDtoInput & BillcomJsonValue;
	};
	'vendors.createMany': {
		items: Array<BillcomVendorRequestDtoInput>;
	};
	'vendors.get': {
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
	};
	'vendors.getAuditTrail': {
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
		/** Set as `true` to include all archived audit trail records in the response */
		includeArchived?: boolean | null;
		/** Index of the first result */
		start?: number | null;
		/** Maximum number of results */
		max?: number | null;
	};
	'vendors.getConfiguration': {
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
	};
	'vendors.getInternationalPaymentsConfig': {
		country: BillcomCountryCodeInput & BillcomJsonValue;
		billCurrency: BillcomCurrencyCodeInput & BillcomJsonValue;
		accountType: BillcomAccountTypeRequestInput & BillcomJsonValue;
	};
	'vendors.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Field name and sort order. Both simple and compound sorting is available. The format is `sort={field_01}:{sort_order},{field_02}:{sort_order}`. **NOTE**: Sorting occurs in the specified order. */
		sort?: string | null;
		/** Field name, operator, and value. Both simple and compound filtering is available. The format is `filters={field_01}:{op}:{value},{field_02}:{op}:{value}`. The `fz` operator performs a fuzzy match and is supported only on `name`, for example `filters=name:fz:acme corp`. It returns vendors whose… */
		filters?: string | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` and `prevPage` values in the response enable you to navigate between the pages of results. Set `page` as the `nextPage` or `prevPage` value for navigation. */
		page?: string | null;
	};
	'vendors.restore': {
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
	};
	'vendors.update': {
		/** BILL-generated ID of the vendor. The value begins with `009`. */
		vendorId: string;
		/** Vendor name */
		name?: string;
		/** Vendor short name */
		shortName?: string;
		/** User account number set by the vendor. Set this field as the billing statement account number for vendor services such as utility or credit card bills. When you pay the vendor, this value appears on the check memo or electronic payment record. */
		accountNumber?: string;
		accountType?: BillcomAccountTypeRequestInput & BillcomJsonValue;
		/** Vendor email address */
		email?: string;
		/** Vendor phone number */
		phone?: string;
		address?: BillcomAddressUpdateInput & BillcomJsonValue;
		paymentInformation?: BillcomPaymentInformationRequestUpdateInput &
			BillcomJsonValue;
		additionalInfo?: BillcomAdditionalInfoRequestInput & BillcomJsonValue;
		billCurrency?: BillcomCurrencyCodeInput & BillcomJsonValue;
		autoPay?: BillcomAutoPayDtoInput & BillcomJsonValue;
	};
	'webhookEvents.list': {
		/** BILL-generated ID of the subscription */
		subscriptionId: string;
		/** BILL-generated ID of the entity, such as bill or vendor. For example, to filter notifications by a specific bill, set this value as the ID of the bill. */
		entityId?: string | null;
		/** Maximum number of results */
		max?: number | null;
		/** Event notification created start date and time. The value is in the ISO 8601 DateTime (UTC) format. For example, `2026-12-30T00:00:00Z`. */
		createdTimeFrom?: string | null;
		/** Event notification created end date and time. The value is in the ISO 8601 DateTime (UTC) format. For example, `2026-12-31T00:00:00Z`. If you do not set `createdTimeTo`, the current date and time is used. */
		createdTimeTo?: string | null;
		/** Set as `true` to sort event notifications in the ascending order. By default, filtered notifications are sorted in the descending order. **Note**: You must set `createdTimeFrom` for the notifications in the response to be sorted. If you do not set `createdTimeFrom`, the notifications in the… */
		ascending?: boolean | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` value in the response enables you to navigate to the next page of results. Set `page` as the `nextPage` value for navigation. */
		page?: string | null;
		/** Corsair only, not sent to BILL: which events this call is for. `ap_ar` (AP/AR events) signs in with the developer key; `spend` (Spend & Expense events) sends the Spend & Expense API token. Left out: taken from the event types in the body, else the sign-in when one is stored, else the token. */
		product?: 'ap_ar' | 'spend';
	};
	'webhookEvents.listTypes': {
		/** Corsair only, not sent to BILL: which events this call is for. `ap_ar` (AP/AR events) signs in with the developer key; `spend` (Spend & Expense events) sends the Spend & Expense API token. Left out: taken from the event types in the body, else the sign-in when one is stored, else the token. */
		product?: 'ap_ar' | 'spend';
	};
	'webhookEvents.resend': {
		/** BILL-generated ID of the subscription */
		subscriptionId: string;
		/** BILL-generated ID of the event */
		eventId: string;
		/** Corsair only, not sent to BILL: which events this call is for. `ap_ar` (AP/AR events) signs in with the developer key; `spend` (Spend & Expense events) sends the Spend & Expense API token. Left out: taken from the event types in the body, else the sign-in when one is stored, else the token. */
		product?: 'ap_ar' | 'spend';
	};
	'webhookSubscriptions.create': {
		/** Idempotency key. The key must be in the UUID4 format (Corsair makes one when left out). */
		idempotencyKey?: string;
		/** Corsair only, not sent to BILL: which events this call is for. `ap_ar` (AP/AR events) signs in with the developer key; `spend` (Spend & Expense events) sends the Spend & Expense API token. Left out: taken from the event types in the body, else the sign-in when one is stored, else the token. */
		product?: 'ap_ar' | 'spend';
		/** Subscription name */
		name: string;
		status: BillcomSubscriptionStatusDtoInput & BillcomJsonValue;
		/** Subscription events information. You can retrieve event `type` and `version` with `GET /v3/events/catalog`. */
		events: Array<BillcomSubscriptionEventDtoInput>;
		/** Event notification URL. The URL must be HTTPS. BILL uses this URL to send you event notifications. */
		notificationUrl: string;
	};
	'webhookSubscriptions.delete': {
		/** BILL-generated ID of the subscription */
		subscriptionId: string;
		/** Corsair only, not sent to BILL: which events this call is for. `ap_ar` (AP/AR events) signs in with the developer key; `spend` (Spend & Expense events) sends the Spend & Expense API token. Left out: taken from the event types in the body, else the sign-in when one is stored, else the token. */
		product?: 'ap_ar' | 'spend';
	};
	'webhookSubscriptions.get': {
		/** BILL-generated ID of the subscription */
		subscriptionId: string;
		/** Corsair only, not sent to BILL: which events this call is for. `ap_ar` (AP/AR events) signs in with the developer key; `spend` (Spend & Expense events) sends the Spend & Expense API token. Left out: taken from the event types in the body, else the sign-in when one is stored, else the token. */
		product?: 'ap_ar' | 'spend';
	};
	'webhookSubscriptions.list': {
		/** Maximum number of results */
		max?: number | null;
		/** Next page of results. When a list has multiple pages, the `nextPage` value in the response enables you to navigate to the next page of results. Set `page` as the `nextPage` value for navigation. */
		page?: string | null;
		/** Corsair only, not sent to BILL: which events this call is for. `ap_ar` (AP/AR events) signs in with the developer key; `spend` (Spend & Expense events) sends the Spend & Expense API token. Left out: taken from the event types in the body, else the sign-in when one is stored, else the token. */
		product?: 'ap_ar' | 'spend';
	};
	'webhookSubscriptions.replace': {
		/** BILL-generated ID of the subscription */
		subscriptionId: string;
		/** Corsair only, not sent to BILL: which events this call is for. `ap_ar` (AP/AR events) signs in with the developer key; `spend` (Spend & Expense events) sends the Spend & Expense API token. Left out: taken from the event types in the body, else the sign-in when one is stored, else the token. */
		product?: 'ap_ar' | 'spend';
		/** Subscription name */
		name: string;
		status: BillcomSubscriptionStatusDtoInput & BillcomJsonValue;
		/** Subscription events information. You can retrieve event `type` and `version` with `GET /v3/events/catalog`. */
		events: Array<BillcomSubscriptionEventDtoInput>;
		/** Event notification URL. The URL must be HTTPS. BILL uses this URL to send you event notifications. */
		notificationUrl: string;
	};
	'webhookSubscriptions.rotateSecurityKey': {
		/** Idempotency key. The key must be in the UUID4 format (Corsair makes one when left out). */
		idempotencyKey?: string;
		/** BILL-generated ID of the subscription */
		subscriptionId: string;
		/** Corsair only, not sent to BILL: which events this call is for. `ap_ar` (AP/AR events) signs in with the developer key; `spend` (Spend & Expense events) sends the Spend & Expense API token. Left out: taken from the event types in the body, else the sign-in when one is stored, else the token. */
		product?: 'ap_ar' | 'spend';
	};
	'webhookSubscriptions.sendTest': {
		/** BILL-generated ID of the subscription */
		subscriptionId: string;
		/** Corsair only, not sent to BILL: which events this call is for. `ap_ar` (AP/AR events) signs in with the developer key; `spend` (Spend & Expense events) sends the Spend & Expense API token. Left out: taken from the event types in the body, else the sign-in when one is stored, else the token. */
		product?: 'ap_ar' | 'spend';
		/** Event type. You can get the BILL events catalog with `GET /v3/events/catalog`. */
		eventType?: string;
		/** Event type version */
		version?: string;
		vendor?: BillcomVendorPayloadV1Input & BillcomJsonValue;
		bill?: BillcomBillPayloadV1Input & BillcomJsonValue;
		'bank-account'?: BillcomBankAccountPayloadV1Input & BillcomJsonValue;
		'card-account'?: BillcomCardAccountPayloadV1Input & BillcomJsonValue;
		payment?: BillcomPaymentPayloadV1Input & BillcomJsonValue;
		'risk-verification'?: BillcomRiskVerificationPayloadV1Input &
			BillcomJsonValue;
		invoice?: BillcomInvoicePayloadV1Input & BillcomJsonValue;
		transaction?: BillcomTransactionPayloadV1Input & BillcomJsonValue;
		threeDsChallenge?: BillcomThreeDsChallengePayloadV1Input & BillcomJsonValue;
		reimbursement?: BillcomReimbursementPayloadV1Input & BillcomJsonValue;
	};
	'webhookSubscriptions.update': {
		/** BILL-generated ID of the subscription */
		subscriptionId: string;
		/** Corsair only, not sent to BILL: which events this call is for. `ap_ar` (AP/AR events) signs in with the developer key; `spend` (Spend & Expense events) sends the Spend & Expense API token. Left out: taken from the event types in the body, else the sign-in when one is stored, else the token. */
		product?: 'ap_ar' | 'spend';
		/** Subscription name */
		name?: string;
		status?: BillcomSubscriptionStatusDtoInput & BillcomJsonValue;
		/** Subscription events information. You can retrieve event `type` and `version` with `GET /v3/events/catalog`. */
		events?: Array<BillcomSubscriptionEventDtoInput>;
		/** Event notification URL. The URL must be HTTPS. BILL uses this URL to send you event notifications. */
		notificationUrl?: string;
	};
};

export type BillcomOperationOutputs = {
	'accountingClasses.archive': BillcomClassificationAccountingClassResponseDto;
	'accountingClasses.archiveMany': BillcomClassificationAccountingClassBulkResponseDto;
	'accountingClasses.create': BillcomClassificationAccountingClassResponseDto;
	'accountingClasses.createMany': BillcomClassificationAccountingClassBulkResponseDto;
	'accountingClasses.get': BillcomClassificationAccountingClassResponseDto;
	'accountingClasses.list': BillcomListClassificationAccountingClassResponseDto;
	'accountingClasses.restore': BillcomClassificationAccountingClassResponseDto;
	'accountingClasses.restoreMany': BillcomClassificationAccountingClassBulkResponseDto;
	'accountingClasses.update': BillcomClassificationAccountingClassResponseDto;
	'accountingClasses.updateMany': BillcomClassificationAccountingClassBulkResponseDto;
	'apCards.list': Array<BillcomAPCardResponseDto>;
	'attachments.delete': BillcomStatusDto;
	'attachments.download': BillcomCorsairFileOutput;
	'attachments.get': BillcomAttachmentResponseDto;
	'attachments.listForCustomer': BillcomListAttachmentResponseDto;
	'attachments.listForInvoice': BillcomListAttachmentResponseDto;
	'attachments.listForVendor': BillcomListAttachmentResponseDto;
	'attachments.uploadForCustomer': BillcomAttachmentResponseDto;
	'attachments.uploadForInvoice': BillcomAttachmentResponseDto;
	'attachments.uploadForVendor': BillcomAttachmentResponseDto;
	'bankAccountUsers.archive': BillcomOrganizationBankAccountUserResponseDto;
	'bankAccountUsers.list': BillcomListOrganizationBankAccountUserResponseDto;
	'bankAccountUsers.nominate': BillcomStatusDto;
	'bankAccounts.archive': BillcomOrganizationBankAccountResponseDto;
	'bankAccounts.create': BillcomOrganizationBankAccountResponseDto;
	'bankAccounts.get': BillcomOrganizationBankAccountResponseDto;
	'bankAccounts.list': BillcomListOrganizationBankAccountResponseDto;
	'bankAccounts.update': BillcomOrganizationBankAccountResponseDto;
	'bankAccounts.verify': BillcomBankAccountVerifyResponseDto;
	'billApprovalPolicies.create': BillcomBillApprovalPolicyResponseDto;
	'billApprovalPolicies.delete': BillcomStatusDto;
	'billApprovalPolicies.list': Array<BillcomBillApprovalPolicyResponseDto>;
	'billApprovalPolicies.update': BillcomBillApprovalPolicyResponseDto;
	'billApprovals.approveOrDeny': BillcomStatusDto;
	'billApprovals.listPending': BillcomListBillUserApprovalsResponseDto;
	'billingStatements.get': BillcomBillingStatementDetailResponseDto;
	'billingStatements.list': BillcomListBillingStatementResponseDto;
	'bills.archive': BillcomBillWithoutApproversResponseDto;
	'bills.create': BillcomBillResponseDto;
	'bills.createMany': Array<BillcomBillWithoutApproversResponseDto>;
	'bills.get': BillcomBillReadResponseDto;
	'bills.list': BillcomListBillResponseDto;
	'bills.recordPayment': BillcomRecordPaymentResponseDto;
	'bills.replace': BillcomBillResponseDto;
	'bills.restore': BillcomBillWithoutApproversResponseDto;
	'bills.update': BillcomBillResponseDto;
	'cardAccountUsers.list': BillcomListOrganizationCardAccountUserResponseDto;
	'cardAccounts.get': BillcomCardAccountResponseDto;
	'cardAccounts.list': BillcomListPayableCardAccountsResponseDto;
	'cardAccounts.listFundingPurposes': BillcomListCardFundingPurposesResponseDto;
	'chartOfAccounts.archive': BillcomClassificationChartOfAccountsResponseDto;
	'chartOfAccounts.archiveMany': BillcomClassificationChartOfAccountsBulkResponseDto;
	'chartOfAccounts.create': BillcomClassificationChartOfAccountsResponseDto;
	'chartOfAccounts.createMany': BillcomClassificationChartOfAccountsBulkResponseDto;
	'chartOfAccounts.get': BillcomClassificationChartOfAccountsResponseDto;
	'chartOfAccounts.list': BillcomListClassificationChartOfAccountsResponseDto;
	'chartOfAccounts.restore': BillcomClassificationChartOfAccountsResponseDto;
	'chartOfAccounts.restoreMany': BillcomClassificationChartOfAccountsBulkResponseDto;
	'chartOfAccounts.update': BillcomClassificationChartOfAccountsResponseDto;
	'chartOfAccounts.updateMany': BillcomClassificationChartOfAccountsBulkResponseDto;
	'creditMemos.archive': BillcomCreditMemoResponseDto;
	'creditMemos.archiveMany': BillcomCreditMemoBulkResponseDto;
	'creditMemos.create': BillcomCreditMemoResponseDto;
	'creditMemos.createMany': BillcomCreditMemoBulkResponseDto;
	'creditMemos.get': BillcomCreditMemoWithUsageResponseDto;
	'creditMemos.list': BillcomListCreditMemoResponseDto;
	'creditMemos.replace': BillcomCreditMemoResponseDto;
	'creditMemos.replaceMany': BillcomCreditMemoBulkResponseDto;
	'creditMemos.restore': BillcomCreditMemoResponseDto;
	'creditMemos.restoreMany': BillcomCreditMemoBulkResponseDto;
	'creditMemos.update': BillcomCreditMemoResponseDto;
	'creditMemos.updateMany': BillcomCreditMemoBulkResponseDto;
	'customerBankAccounts.archive': BillcomCustomerBankAccountResponseDto;
	'customerBankAccounts.create': BillcomCustomerBankAccountResponseDto;
	'customerBankAccounts.get': BillcomCustomerBankAccountResponseDto;
	'customerBankAccounts.list': BillcomListCustomerBankAccountResponseDto;
	'customerBankAccounts.update': BillcomCustomerBankAccountResponseDto;
	'customerContacts.archive': BillcomCustomerContactResponseDto;
	'customerContacts.create': BillcomCustomerContactResponseDto;
	'customerContacts.get': BillcomCustomerContactResponseDto;
	'customerContacts.list': BillcomListCustomerContactResponseDto;
	'customerContacts.restore': BillcomCustomerContactResponseDto;
	'customerContacts.update': BillcomCustomerContactResponseDto;
	'customers.archive': BillcomCustomerResponseDto;
	'customers.authorizeCharge': BillcomChargeAuthorizationResponseDto;
	'customers.create': BillcomCustomerResponseDto;
	'customers.get': BillcomCustomerResponseDto;
	'customers.list': BillcomListCustomerResponseDto;
	'customers.restore': BillcomCustomerResponseDto;
	'customers.update': BillcomCustomerResponseDto;
	'departments.archive': BillcomClassificationDepartmentResponseDto;
	'departments.archiveMany': BillcomClassificationDepartmentBulkResponseDto;
	'departments.create': BillcomClassificationDepartmentResponseDto;
	'departments.createMany': BillcomClassificationDepartmentBulkResponseDto;
	'departments.get': BillcomClassificationDepartmentResponseDto;
	'departments.list': BillcomListClassificationDepartmentResponseDto;
	'departments.restore': BillcomClassificationDepartmentResponseDto;
	'departments.restoreMany': BillcomClassificationDepartmentBulkResponseDto;
	'departments.update': BillcomClassificationDepartmentResponseDto;
	'departments.updateMany': BillcomClassificationDepartmentBulkResponseDto;
	'documents.download': BillcomCorsairFileOutput;
	'documents.get': BillcomDocumentResponseDto;
	'documents.getUploadStatus': Array<BillcomDocumentUploadStatusResponseDto>;
	'documents.listForBill': BillcomListDocumentResponseDto;
	'documents.uploadForBill': BillcomDocumentCreateResponseDto;
	'employees.archive': BillcomClassificationEmployeeResponseDto;
	'employees.archiveMany': BillcomClassificationEmployeeBulkResponseDto;
	'employees.create': BillcomClassificationEmployeeResponseDto;
	'employees.createMany': BillcomClassificationEmployeeBulkResponseDto;
	'employees.get': BillcomClassificationEmployeeResponseDto;
	'employees.list': BillcomListClassificationEmployeeResponseDto;
	'employees.restore': BillcomClassificationEmployeeResponseDto;
	'employees.restoreMany': BillcomClassificationEmployeeBulkResponseDto;
	'employees.update': BillcomClassificationEmployeeResponseDto;
	'employees.updateMany': BillcomClassificationEmployeeBulkResponseDto;
	'exchangeRates.get': BillcomExchangeRateResponseDto;
	'exchangeRates.getMany': BillcomExchangeRatesResponseDto;
	'exports.getDownloadLink': BillcomExportDownloadLinkResponseDto;
	'exports.list': BillcomListExportResponseDto;
	'fundingAccounts.getPermissions': BillcomFundingAccountPermissionResponseDto;
	'health.check': BillcomHealthCheckDto;
	'health.checkWebhooks': BillcomWebhooksHealthCheckDto;
	'invoices.archive': BillcomInvoiceResponseDto;
	'invoices.create': BillcomInvoiceResponseDto;
	'invoices.createPaymentLink': BillcomInvoicePaymentLinkResponseDto;
	'invoices.get': BillcomInvoiceResponseDto;
	'invoices.list': BillcomListInvoiceResponseDto;
	'invoices.recordPayment': BillcomRecordInvoiceResponseDto;
	'invoices.replace': BillcomInvoiceResponseDto;
	'invoices.restore': BillcomInvoiceResponseDto;
	'invoices.send': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.update': BillcomInvoiceResponseDto;
	'items.archive': BillcomClassificationItemResponseDto;
	'items.archiveMany': BillcomClassificationItemBulkResponseDto;
	'items.create': BillcomClassificationItemResponseDto;
	'items.createMany': BillcomClassificationItemBulkResponseDto;
	'items.get': BillcomClassificationItemResponseDto;
	'items.list': BillcomListClassificationItemResponseDto;
	'items.restore': BillcomClassificationItemResponseDto;
	'items.restoreMany': BillcomClassificationItemBulkResponseDto;
	'items.update': BillcomClassificationItemResponseDto;
	'items.updateMany': BillcomClassificationItemBulkResponseDto;
	'jobs.archive': BillcomClassificationJobResponseDto;
	'jobs.archiveMany': BillcomClassificationJobBulkResponseDto;
	'jobs.create': BillcomClassificationJobResponseDto;
	'jobs.createMany': BillcomClassificationJobBulkResponseDto;
	'jobs.get': BillcomClassificationJobResponseDto;
	'jobs.list': BillcomListClassificationJobResponseDto;
	'jobs.restore': BillcomClassificationJobResponseDto;
	'jobs.restoreMany': BillcomClassificationJobBulkResponseDto;
	'jobs.update': BillcomClassificationJobResponseDto;
	'jobs.updateMany': BillcomClassificationJobBulkResponseDto;
	'locations.archive': BillcomClassificationLocationResponseDto;
	'locations.archiveMany': BillcomClassificationLocationBulkResponseDto;
	'locations.create': BillcomClassificationLocationResponseDto;
	'locations.createMany': BillcomClassificationLocationBulkResponseDto;
	'locations.get': BillcomClassificationLocationResponseDto;
	'locations.list': BillcomListClassificationLocationResponseDto;
	'locations.restore': BillcomClassificationLocationResponseDto;
	'locations.restoreMany': BillcomClassificationLocationBulkResponseDto;
	'locations.update': BillcomClassificationLocationResponseDto;
	'locations.updateMany': BillcomClassificationLocationBulkResponseDto;
	'massPayments.create': BillcomMassPaymentResponseDto;
	'massPayments.get': BillcomMassPaymentDetailsResponseDto;
	'network.search': BillcomNetworkSearchResponseDto;
	'networkConnections.accept': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'networkConnections.deleteCustomer': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'networkConnections.deleteVendor': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'networkConnections.getCustomer': BillcomGetInvitationResponseDto;
	'networkConnections.getVendor': BillcomGetInvitationResponseDto;
	'networkConnections.inviteCustomer': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'networkConnections.inviteVendor': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'networkConnections.inviteVendorByEmail': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.get': BillcomOrganizationResponseDto;
	'organizations.getPricePlan': BillcomPricePlanResponseDto;
	'organizations.listIndustries': BillcomListIndustriesResponseDto;
	'organizations.update': BillcomOrganizationResponseDto;
	'paymentTerms.create': BillcomPaymentTermResponseDto;
	'paymentTerms.get': BillcomPaymentTermResponseDto;
	'paymentTerms.list': BillcomListPaymentTermResponseDto;
	'paymentTerms.update': BillcomPaymentTermResponseDto;
	'payments.cancel': BillcomPaymentResponseDto;
	'payments.create': BillcomPaymentResponseDto;
	'payments.createBulk': BillcomBulkPaymentResponseDto;
	'payments.get': BillcomPaymentResponseDto;
	'payments.getCheckImage': BillcomCheckImageDataResponseDto;
	'payments.list': BillcomListPaymentResponseDto;
	'payments.listOptions': BillcomPaymentOptionsResponseDto;
	'payments.void': BillcomPaymentResponseDto;
	'receivablePayments.charge': BillcomReceivablePaymentResponseDto;
	'receivablePayments.get': BillcomReceivablePaymentResponseDto;
	'receivablePayments.list': BillcomListReceivablePaymentResponseDto;
	'recurringBills.archive': BillcomRecurringBillResponseDto;
	'recurringBills.create': BillcomRecurringBillResponseDto;
	'recurringBills.get': BillcomRecurringBillReadResponseDto;
	'recurringBills.list': BillcomListRecurringBillResponseDto;
	'recurringBills.replace': BillcomRecurringBillResponseDto;
	'recurringBills.restore': BillcomRecurringBillResponseDto;
	'recurringBills.update': BillcomRecurringBillResponseDto;
	'recurringInvoices.archive': BillcomRecurringInvoiceResponseDto;
	'recurringInvoices.create': BillcomRecurringInvoiceResponseDto;
	'recurringInvoices.get': BillcomRecurringInvoiceResponseDto;
	'recurringInvoices.list': BillcomListRecurringInvoiceResponseDto;
	'recurringInvoices.replace': BillcomRecurringInvoiceResponseDto;
	'recurringInvoices.restore': BillcomRecurringInvoiceResponseDto;
	'recurringInvoices.update': BillcomRecurringInvoiceResponseDto;
	'riskVerifications.addPhone': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'riskVerifications.get': BillcomVerificationResponseDto;
	'riskVerifications.getPhone': BillcomGetPhoneStatusResponseDto;
	'riskVerifications.initiate': BillcomVerificationResponseDto;
	'session.get': BillcomSessionInfoResponseDto;
	'session.listEnterpriseOrganizations': BillcomListEnterpriseOrganizationsResponseDto;
	'session.listOrganizations': BillcomListAllOrganizationsResponseDto;
	'spend.budgetMembers.delete': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'spend.budgetMembers.get': BillcomBudgetMemberResponseDto;
	'spend.budgetMembers.list': BillcomPaginatedBudgetMemberResponseDto;
	'spend.budgetMembers.upsert': BillcomBudgetMemberResponseDto;
	'spend.budgetMembers.upsertMany': BillcomSpendStatusDto;
	'spend.budgets.create': BillcomBudgetResponseDto;
	'spend.budgets.delete': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'spend.budgets.get': BillcomBudgetResponseDto;
	'spend.budgets.list': BillcomPaginatedBudgetsResponseDto;
	'spend.budgets.update': BillcomBudgetResponseDto;
	'spend.cardPayments.list': BillcomPaginatedCardPaymentsResponseDto;
	'spend.cards.create': BillcomCardResponseDto;
	'spend.cards.delete': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'spend.cards.freeze': BillcomCardResponseDto;
	'spend.cards.get': BillcomCardResponseDto;
	'spend.cards.getPanToken': BillcomCardPanTokenResponseDto;
	'spend.cards.list': BillcomPaginatedCardsResponseDto;
	'spend.cards.unfreeze': BillcomCardResponseDto;
	'spend.cards.update': BillcomCardResponseDto;
	'spend.creditInfo.get': BillcomCreditInfoResponseDto;
	'spend.customFieldRules.create': BillcomCustomFieldRuleResponseDto;
	'spend.customFieldRules.delete': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'spend.customFieldRules.get': BillcomCustomFieldRuleResponseDto;
	'spend.customFieldRules.list': BillcomPaginatedCustomFieldRulesResponseDto;
	'spend.customFieldRules.update': BillcomCustomFieldRuleResponseDto;
	'spend.customFieldValues.create': Array<BillcomCustomFieldValueResponseDto>;
	'spend.customFieldValues.deleteMany': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'spend.customFieldValues.get': BillcomCustomFieldValueResponseDto;
	'spend.customFieldValues.list': BillcomPaginatedCustomFieldValuesResponseDto;
	'spend.customFields.create': BillcomCustomFieldResponseDto;
	'spend.customFields.delete': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'spend.customFields.get': BillcomCustomFieldResponseDto;
	'spend.customFields.list': BillcomPaginatedCustomFieldResponseDto;
	'spend.customFields.update': BillcomCustomFieldResponseDto;
	'spend.reimbursements.addReceipt': Array<BillcomReceiptImage>;
	'spend.reimbursements.approveOrDeny': BillcomReimbursementResponseDto;
	'spend.reimbursements.create': BillcomReimbursementResponseDto;
	'spend.reimbursements.createUploadUrl': BillcomReimbursementImageUploadUrlResponseDto;
	'spend.reimbursements.delete': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'spend.reimbursements.deleteReceipt': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'spend.reimbursements.get': BillcomReimbursementResponseDto;
	'spend.reimbursements.list': BillcomPaginatedReimbursementsResponseDto;
	'spend.reimbursements.update': BillcomReimbursementResponseDto;
	'spend.transactions.addReceipt': Array<BillcomReceiptImage>;
	'spend.transactions.answer3dsChallenge': BillcomThreeDsResponseDto;
	'spend.transactions.createUploadUrl': BillcomReimbursementImageUploadUrlResponseDto;
	'spend.transactions.deleteReceipt': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'spend.transactions.get': BillcomTransactionResponseDto;
	'spend.transactions.list': BillcomPaginatedTransactionsResponseDto;
	'spend.transactions.listCustomFieldValues': BillcomPaginatedTxCFValueResponseDto;
	'spend.transactions.listCustomFields': BillcomListTransactionCustomFieldResponseDto;
	'spend.transactions.update': BillcomTransactionResponseDto;
	'spend.transactions.updateCustomFields': BillcomSpendStatusDto;
	'spend.users.create': BillcomUserResponseDto;
	'spend.users.delete': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'spend.users.get': BillcomUserResponseDto;
	'spend.users.getCurrent': BillcomUserResponseDto;
	'spend.users.list': BillcomPaginatedUsersResponseDto;
	'spend.users.update': BillcomUserResponseDto;
	'userRoles.get': BillcomRoleResponseDto;
	'userRoles.list': BillcomListRoleResponseDto;
	'users.archive': BillcomOrganizationUserResponseDto;
	'users.create': BillcomOrganizationUserResponseDto;
	'users.get': BillcomOrganizationUserResponseDto;
	'users.list': BillcomListUserResponseDto;
	'users.restore': BillcomOrganizationUserResponseDto;
	'users.update': BillcomOrganizationUserResponseDto;
	'vendorBankAccounts.create': BillcomVendorBankAccountResponseDto;
	'vendorBankAccounts.delete': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'vendorBankAccounts.get': BillcomVendorBankAccountResponseDto;
	'vendorCredits.archive': BillcomVendorCreditResponseDto;
	'vendorCredits.archiveMany': BillcomVendorCreditBulkResponseDto;
	'vendorCredits.create': BillcomVendorCreditResponseDto;
	'vendorCredits.createMany': BillcomVendorCreditBulkResponseDto;
	'vendorCredits.get': BillcomVendorCreditWithUsageResponseDto;
	'vendorCredits.list': BillcomListVendorCreditResponseDto;
	'vendorCredits.replace': BillcomVendorCreditResponseDto;
	'vendorCredits.replaceMany': BillcomVendorCreditBulkResponseDto;
	'vendorCredits.update': BillcomVendorCreditResponseDto;
	'vendorCredits.updateMany': BillcomVendorCreditBulkResponseDto;
	'vendors.archive': BillcomVendorResponseDto;
	'vendors.create': BillcomVendorResponseDto;
	'vendors.createMany': BillcomBulkVendorResponseDto;
	'vendors.get': BillcomVendorResponseDto;
	'vendors.getAuditTrail': Array<BillcomAuditTrailEntry>;
	'vendors.getConfiguration': BillcomVendorConfigurationResponseDto;
	'vendors.getInternationalPaymentsConfig': BillcomIntlPmtsConfigurationResponseDto;
	'vendors.list': BillcomListVendorResponseDto;
	'vendors.restore': BillcomVendorResponseDto;
	'vendors.update': BillcomVendorResponseDto;
	'webhookEvents.list': BillcomListEventWithRetriesDto;
	'webhookEvents.listTypes': Array<BillcomEventCatalogDto>;
	'webhookEvents.resend': BillcomEventDto;
	'webhookSubscriptions.create': BillcomSubscriptionWithSecurityKeyResponseDto;
	'webhookSubscriptions.delete': {
		/** BILL accepted the call; it answered with no body. */
		success: true;
	};
	'webhookSubscriptions.get': BillcomSubscriptionResponseDto;
	'webhookSubscriptions.list': BillcomListSubscriptionResponseDto;
	'webhookSubscriptions.replace': BillcomSubscriptionResponseDto;
	'webhookSubscriptions.rotateSecurityKey': BillcomSecurityKeyDto;
	'webhookSubscriptions.sendTest': BillcomEventDto;
	'webhookSubscriptions.update': BillcomSubscriptionResponseDto;
};
