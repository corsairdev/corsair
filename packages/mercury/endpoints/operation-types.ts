// Generated from Mercury's OpenAPI spec (https://docs.mercury.com/reference/getaccounts,
// fetched 2026-12-08); mercury-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type MercuryJsonValue =
	| null
	| boolean
	| number
	| string
	| MercuryJsonValue[]
	| { [key: string]: MercuryJsonValue | undefined };

export const MERCURY_OPERATION_IDS = [
	'account.getTransaction',
	'account.listCards',
	'account.listStatements',
	'account.listTransactions',
	'accounts.list',
	'ar.getAttachments',
	'ar.getCustomers',
	'ar.getInvoices',
	'ar.listCustomers',
	'ar.listInvoices',
	'ar.listInvoicesAttachments',
	'ar.listInvoicesPayments',
	'ar.listInvoicesPdf',
	'ar.listProducts',
	'autoTransferRules.list',
	'books.createBills',
	'books.createCloses',
	'books.createInvoices',
	'books.createJournalEntries',
	'books.createLedgers',
	'books.createLineEntryPaymentApplications',
	'books.createPayrollRunsPayments',
	'books.createRules',
	'books.createTransactionsCategorize',
	'books.deleteManyJournalEntries',
	'books.deleteManyLedgers',
	'books.deleteManyLineEntryPaymentApplications',
	'books.deleteRule',
	'books.getBill',
	'books.getInvoice',
	'books.getJournalEntry',
	'books.getLedger',
	'books.getPayrollRun',
	'books.getTransaction',
	'books.listBills',
	'books.listCloses',
	'books.listInstances',
	'books.listIntegrations',
	'books.listInvoices',
	'books.listJournalEntries',
	'books.listLedgerBalances',
	'books.listLedgers',
	'books.listLineEntries',
	'books.listPayrollRuns',
	'books.listReportsBalanceSheet',
	'books.listReportsCashFlow',
	'books.listReportsProfitAndLoss',
	'books.listRules',
	'books.listSourceAccounts',
	'books.listTagGroups',
	'books.listTags',
	'books.listTransactions',
	'books.listVendors',
	'books.updateBill',
	'books.updateInvoice',
	'books.updateJournalEntries',
	'books.updateLedgers',
	'books.updateLedgersOpeningBalances',
	'budgets.archive',
	'budgets.assignTransaction',
	'budgets.create',
	'budgets.update',
	'cards.cancel',
	'cards.create',
	'cards.freeze',
	'cards.get',
	'cards.list',
	'cards.listReveal',
	'cards.unfreeze',
	'cards.update',
	'categories.create',
	'categories.delete',
	'categories.list',
	'categories.update',
	'credit.list',
	'credit.listStatements',
	'customers.create',
	'customers.delete',
	'customers.update',
	'events.get',
	'events.list',
	'invoices.cancel',
	'invoices.create',
	'invoices.update',
	'merchants.list',
	'organization.list',
	'paymentRequests.create',
	'products.create',
	'products.delete',
	'recipient.get',
	'recipientInvites.create',
	'recipientInvites.delete',
	'recipients.create',
	'recipients.delete',
	'recipients.getInvites',
	'recipients.list',
	'recipients.listAttachments',
	'recipients.listInvites',
	'recipients.update',
	'recipients.uploadAttachment',
	'reimbursements.approve',
	'reimbursements.cancel',
	'reimbursements.create',
	'reimbursements.deny',
	'reimbursements.markPaid',
	'reimbursements.unmarkPaid',
	'reimbursements.update',
	'requestSendMoney.get',
	'requestSendMoney.list',
	'requestTransfer.get',
	'requestTransfer.list',
	'safes.get',
	'safes.list',
	'safes.listDocument',
	'spend.createReceipts',
	'spend.createReceiptsMatch',
	'spend.getBudgets',
	'spend.getReceipts',
	'spend.getReimbursements',
	'spend.listBudgets',
	'spend.listBudgetsExpenditures',
	'spend.listBudgetsMembers',
	'spend.listReceipts',
	'spend.listReimbursements',
	'statements.listPdf',
	'tasks.get',
	'tasks.list',
	'transaction.get',
	'transactions.list',
	'transactions.send',
	'transactions.update',
	'transactions.uploadAttachment',
	'transferRequests.create',
	'transfers.create',
	'treasury.list',
	'treasury.listStatements',
	'treasury.listTransactions',
	'users.get',
	'users.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
	'webhooks.verify',
] as const;

export type MercuryOperationId = (typeof MERCURY_OPERATION_IDS)[number];

/** ID for this transaction */
export type MercuryAssigntransactiontobudgetTransactionMetadataIdInput = string;

/** A line entry within a journal entry creation request. */
export type MercuryBulkcreatebooksjournalentriesBooksAPICreateJournalEntryLineEntryInput =
	{
		/** The amount for this line entry */
		amount: MercuryBulkcreatebooksjournalentriesDollarInput;
		/** Whether this line entry is a debit or credit */
		debitCredit: MercuryBulkcreatebooksjournalentriesBooksDebitCreditInput;
		/** Description of the line entry */
		description: string;
		/** The ledger this line entry is posted to */
		ledgerId: string;
		/** Optional tags to associate with this line entry */
		tagIds?: Array<string> | null;
	};

export type MercuryBulkcreatebooksjournalentriesBooksDebitCreditInput =
	| 'debit'
	| 'credit';

/** Request to create a single journal entry. */
export type MercuryBulkcreatebooksjournalentriesCreateBooksAPIJournalEntryRequestInput =
	{
		/** The date and time of the journal entry */
		datetime: MercuryBulkcreatebooksjournalentriesUTCTimeInput;
		/** Description of the journal entry */
		description: string;
		/** The line entries that compose this journal entry */
		lineEntries: Array<MercuryBulkcreatebooksjournalentriesBooksAPICreateJournalEntryLineEntryInput>;
	};

/** A dollar amount */
export type MercuryBulkcreatebooksjournalentriesDollarInput = number;

export type MercuryBulkcreatebooksjournalentriesUTCTimeInput = string;

/** Line entry changes to apply to a journal entry: create, update, or delete. */
export type MercuryBulkupdatebooksjournalentriesBooksAPIUpdateJournalEntryChangesInput =
	{
		/** New line entries to add */
		create?: Array<MercuryBulkupdatebooksjournalentriesBooksAPIUpdateJournalEntryLECreateInput> | null;
		/** IDs of line entries to remove */
		delete?: Array<string> | null;
		/** Existing line entries to modify */
		update?: Array<MercuryBulkupdatebooksjournalentriesBooksAPIUpdateJournalEntryLEUpdateInput> | null;
	};

/** A new line entry to create within an existing journal entry. */
export type MercuryBulkupdatebooksjournalentriesBooksAPIUpdateJournalEntryLECreateInput =
	{
		/** The amount for this line entry */
		amount: MercuryBulkupdatebooksjournalentriesDollarInput;
		/** Whether this line entry is a debit or credit */
		debitCredit: MercuryBulkupdatebooksjournalentriesBooksDebitCreditInput;
		/** Description of the line entry */
		description: string;
		/** The ledger this line entry is posted to */
		ledgerId: string;
		/** Optional position within the journal entry. Omit to append at MAX(sort_order) + 1. */
		sortOrder?: number | null;
		/** Optional tags to associate with this line entry */
		tagIds?: Array<string> | null;
	};

/** Updates to apply to an existing line entry. */
export type MercuryBulkupdatebooksjournalentriesBooksAPIUpdateJournalEntryLEUpdateInput =
	{
		/** Updated amount */
		amount?: MercuryBulkupdatebooksjournalentriesDollarInput | null;
		/** Updated debit/credit designation */
		debitCredit?: MercuryBulkupdatebooksjournalentriesBooksDebitCreditInput | null;
		/** Updated description */
		description?: string | null;
		/** The ID of the line entry to update */
		id: string;
		/** Updated ledger */
		ledgerId?: string | null;
		/** Updated position within the journal entry. Omit to leave unchanged. */
		sortOrder?: number | null;
		/** Updated tags */
		tagIds?: Array<string> | null;
	};

export type MercuryBulkupdatebooksjournalentriesBooksDebitCreditInput =
	| 'debit'
	| 'credit';

export type MercuryBulkupdatebooksjournalentriesBooksJournalEntryReviewStatusInput =
	| 'unreviewed'
	| 'reviewed';

/** A dollar amount */
export type MercuryBulkupdatebooksjournalentriesDollarInput = number;

export type MercuryBulkupdatebooksjournalentriesUTCTimeInput = string;

/** Request to update a single journal entry. */
export type MercuryBulkupdatebooksjournalentriesUpdateBooksAPIJournalEntryRequestInput =
	{
		/** Updated date and time */
		datetime?: MercuryBulkupdatebooksjournalentriesUTCTimeInput | null;
		/** Updated description */
		description?: string | null;
		/** The ID of the journal entry to update */
		journalEntryId: string;
		/** Changes to apply to line entries */
		lineEntryChanges?: MercuryBulkupdatebooksjournalentriesBooksAPIUpdateJournalEntryChangesInput | null;
		/** New review status for the journal entry. Omit to leave the existing review status unchanged. */
		reviewStatus?: MercuryBulkupdatebooksjournalentriesBooksJournalEntryReviewStatusInput | null;
	};

/** One category of a transaction and the part of its amount that goes to it. */
export type MercuryCategorizebookstransactionsBooksAPICategorizationSplitInput =
	{
		/** The signed, nonzero part of the transaction's amount: a number of dollars with at most two decimal places, with the same sign convention as the transaction's `amount`. The splits of a transaction must add up to exactly its `amount`. A split with the opposite sign to the transaction, such as a… */
		amount: MercuryCategorizebookstransactionsDollarInput;
		/** The description of the categorization line. Omit to keep the description of the line it replaces, or for a new line, to use the transaction's description. */
		description?: string | null;
		/** The ledger (general ledger account) to categorize this part of the transaction to, such as an expense or revenue account. It must be editable, and must not be an uncategorized ledger or a source account's ledger. */
		ledgerId: string;
		/** The tags of the categorization line. Omit to keep the tags of the line it replaces; a new line then has no tags. */
		tagIds?: Array<string> | null;
	};

/** The new categorization of one transaction. */
export type MercuryCategorizebookstransactionsBooksAPICategorizeTransactionItemInput =
	{
		/** The `journalEntryId` of the transaction to categorize. */
		journalEntryId: string;
		/** The new categorization: one split per category. The splits replace every current categorization line. */
		splits: Array<MercuryCategorizebookstransactionsBooksAPICategorizationSplitInput>;
	};

/** A dollar amount */
export type MercuryCategorizebookstransactionsDollarInput = number;

/** ID for this books counterparty */
export type MercuryCreatebooksbillBooksCounterpartyIdInput = string;

/** A bill line item to create. */
export type MercuryCreatebooksbillCreateBooksAPIBillLineInput = {
	/** Amount for this line item. May be negative (e.g. a discount line). Zero-amount lines are ignored; at least one line must be non-zero, and the combined total of all lines must be greater than zero (enforced by Teal). */
	amount: MercuryCreatebooksbillDollarInput;
	/** Description of the line item. Required and non-empty; leading and trailing whitespace is stripped. */
	description: string;
	/** The ledger account (expense account) to book this line against. */
	ledgerId: string;
};

export type MercuryCreatebooksbillCreateBooksAPIBillVendorInput =
	| {
			contents: MercuryCreatebooksbillBooksCounterpartyIdInput;
			tag: 'counterpartyId';
	  }
	| {
			contents: MercuryCreatebooksbillRecipientIdInput;
			tag: 'recipientId';
	  };

export type MercuryCreatebooksbillDayInput = string;

/** A dollar amount */
export type MercuryCreatebooksbillDollarInput = number;

/** ID for the recipient */
export type MercuryCreatebooksbillRecipientIdInput = string;

/** Matches transactions whose amount compares to a threshold (`tag`: `amount`). The amount is signed: money in (credits) is positive and money out (debits) is negative, and the threshold is compared against it as is, so `lessThan` `-50` matches outflows of more than $50. A range is two amount… */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleAmountConditionInput =
	{
		/** The threshold, in dollars. Signed like the transaction amount: positive for money in, negative for money out. */
		amount: MercuryCreatebookscategorizationruleDollarInput;
		/** How to compare the transaction amount to `amount`. */
		operator: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleAmountOperatorInput;
	};

export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleAmountOperatorInput =
	| 'lessThan'
	| 'lessThanOrEqualTo'
	| 'greaterThan'
	| 'greaterThanOrEqualTo'
	| 'equalTo';

/** A condition a transaction must match for a categorization rule to apply. `tag` says which condition it is (`amount`, `description`, `counterparty`, `debitCard`, `creditCard`, `user`, or `customCategory`) and `contents` holds its fields. A rule's conditions must all match; there is no OR, so an… */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleConditionInput =
	| {
			contents: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleAmountConditionInput;
			tag: 'amount';
	  }
	| {
			contents: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleDescriptionConditionInput;
			tag: 'description';
	  }
	| {
			contents: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleCounterpartyConditionInput;
			tag: 'counterparty';
	  }
	| {
			contents: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleDebitCardConditionInput;
			tag: 'debitCard';
	  }
	| {
			contents: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleCreditCardConditionInput;
			tag: 'creditCard';
	  }
	| {
			contents: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleUserConditionInput;
			tag: 'user';
	  }
	| {
			contents: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleCustomCategoryConditionInput;
			tag: 'customCategory';
	  };

/** Matches transactions whose counterparty name is exactly a name (`tag`: `counterparty`). Only Mercury transactions carry a counterparty. */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleCounterpartyConditionInput =
	{
		/** The counterparty name the transaction must have, matched exactly. */
		name: string;
	};

/** Matches transactions made with a Mercury credit card (`tag`: `creditCard`). */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleCreditCardConditionInput =
	{
		/** The ID of the credit card. */
		creditCardId: MercuryCreatebookscategorizationruleCreditCardIdInput;
	};

/** Matches transactions whose current Mercury custom (expense) category is a category (`tag`: `customCategory`). */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleCustomCategoryConditionInput =
	{
		/** The ID of the custom category. */
		customCategoryId: MercuryCreatebookscategorizationruleCategoryIdInput;
	};

/** Matches transactions made with a Mercury debit card (`tag`: `debitCard`). */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleDebitCardConditionInput =
	{
		/** The ID of the debit card. */
		debitCardId: MercuryCreatebookscategorizationruleDebitCardIdInput;
	};

/** Matches transactions whose raw bank description contains a text, ignoring case (`tag`: `description`). */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleDescriptionConditionInput =
	{
		/** The text the bank description must contain, ignoring case. */
		contains: string;
	};

/** What a categorization rule does to a transaction it matches. `tag` says which output it is and `contents` holds its fields; today the only output is `setLedger`, which categorizes the transaction to the ledger `contents.ledgerId`. */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleOutputInput =
	{
		contents: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleSetLedgerOutputInput;
		tag: 'setLedger';
	};

/** Sets the transaction's categorization to a ledger, i.e. a general ledger (GL) account (`tag`: `setLedger`). */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleSetLedgerOutputInput =
	{
		/** The ID of the ledger matching transactions are categorized to. */
		ledgerId: string;
	};

/** Matches transactions made by a team member (`tag`: `user`). */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleUserConditionInput =
	{
		/** The ID of the user who made the transaction. */
		userId: MercuryCreatebookscategorizationruleUserIdInput;
	};

/** ID for the category */
export type MercuryCreatebookscategorizationruleCategoryIdInput = string;

export type MercuryCreatebookscategorizationruleCreditCardIdInput = string;

export type MercuryCreatebookscategorizationruleDebitCardIdInput = string;

/** A dollar amount */
export type MercuryCreatebookscategorizationruleDollarInput = number;

/** ID for the user */
export type MercuryCreatebookscategorizationruleUserIdInput = string;

export type MercuryCreatebookscloseDayInput = string;

/** A line item of the invoice to create. */
export type MercuryCreatebooksinvoiceCreateBooksAPIInvoiceLineInput = {
	/** The line item's amount, in dollars (the Amount column of the form). May be negative (e.g. a discount line). Zero-amount lines are ignored; at least one line must be non-zero, and the combined total of all lines must be greater than zero. */
	amount: MercuryCreatebooksinvoiceDollarInput;
	/** The line item's description (the Description column of the form). Required and non-empty; leading and trailing whitespace is stripped. */
	description: string;
	/** The ledger account to book this line against, such as a revenue ledger (the Ledger account column of the form). Use an ID from getBooksLedgers; it must be in this Books instance and not a Mercury bank-feed ledger. */
	ledgerId: string;
};

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryCreatebooksinvoiceCustomerIdInput = string;

export type MercuryCreatebooksinvoiceDayInput = string;

/** A dollar amount */
export type MercuryCreatebooksinvoiceDollarInput = number;

export type MercuryCreatebooksledgersBooksDebitCreditInput = 'debit' | 'credit';

export type MercuryCreatebooksledgersBooksLedgerSubTypeInput =
	| 'currentAssets'
	| 'nonCurrentAssets'
	| 'transfersBetweenAccounts'
	| 'uncategorizedAssets'
	| 'currentLiabilities'
	| 'nonCurrentLiabilities'
	| 'equity'
	| 'operatingRevenues'
	| 'otherIncome'
	| 'costOfGoodsSold'
	| 'operatingExpenses'
	| 'otherExpenses'
	| 'retainedEarnings';

export type MercuryCreatebooksledgersBooksLedgerTypeInput =
	| 'asset'
	| 'liability'
	| 'equity'
	| 'revenue'
	| 'expense';

/** A general ledger to create. */
export type MercuryCreatebooksledgersCreateBooksAPILedgerInput = {
	/** Whether the ledger has a debit or credit nature */
	debitCredit: MercuryCreatebooksledgersBooksDebitCreditInput;
	/** The ledger name */
	name: string;
	/** Optional parent ledger, to create this ledger as a child ledger */
	parentId?: string | null;
	/** Numeric sort code used to order the ledger in the chart of accounts */
	sortCode: string;
	/** The ledger sub-type */
	subType: MercuryCreatebooksledgersBooksLedgerSubTypeInput;
	/** The ledger type */
	type: MercuryCreatebooksledgersBooksLedgerTypeInput;
};

/** The part of the line entry's amount applied to one bill or invoice. */
export type MercuryCreatebookspaymentapplicationsBooksAPIPaymentApplicationInput =
	{
		/** Adjustments booked against this bill or invoice, at most 100. */
		adjustments?: Array<MercuryCreatebookspaymentapplicationsBooksAPIPaymentApplicationAdjustmentInput> | null;
		/** The positive amount applied to the bill or invoice: a number of dollars with at most two decimal places. */
		amount: MercuryCreatebookspaymentapplicationsDollarInput;
		/** The bill to pay. Give exactly one of `billId` and `invoiceId`, and the same one in every application. */
		billId?: string | null;
		/** The invoice paid. Give exactly one of `billId` and `invoiceId`, and the same one in every application. */
		invoiceId?: string | null;
	};

/** An adjustment booked with a payment application, such as a bank fee or a discount that closes the rest of a bill or invoice, or an overpayment left on the line entry. */
export type MercuryCreatebookspaymentapplicationsBooksAPIPaymentApplicationAdjustmentInput =
	{
		/** The positive amount of the adjustment: a number of dollars with at most two decimal places. */
		amount: MercuryCreatebookspaymentapplicationsDollarInput;
		/** The ledger (general ledger account) the adjustment posts to. It must be in the Books instance and editable. */
		ledgerId: string;
	};

/** A dollar amount */
export type MercuryCreatebookspaymentapplicationsDollarInput = number;

export type MercuryCreatebudgetApiV1BudgetFrequencyInput =
	| 'oneTime'
	| 'daily'
	| 'weekly'
	| 'monthly'
	| 'yearly';

export type MercuryCreatebudgetDayInput = string;

/** A non-negative dollar amount */
export type MercuryCreatebudgetNonNegativeDollarInput = number;

/** The configuration of a card. Used both as the read-side response alongside @cardConfiguration@ and as an alternative input at issuance time. */
export type MercuryCreatecardCardConfigurationInput = {
	/** Whether this card auto-cancels itself on the first approved non-zero authorization. Must be 'False' for physical cards. */
	singleUse: boolean;
};

export type MercuryCreatecardCardKindInput = 'debit' | 'credit';

export type MercuryCreatecardCreateCardTypeInput = 'virtual';

export type MercuryCreatecardCreateSpendLimitInput = {
	/** Maximum total spend allowed per interval, in cents. */
	amountCents: number;
	/** Rolling window the limit applies to. Has no effect on single-use cards, which close after their first approved purchase. */
	interval: MercuryCreatecardSpendLimitIntervalInput;
};

export type MercuryCreatecardSpendLimitIntervalInput =
	| 'daily'
	| 'weekly'
	| 'monthly'
	| 'yearly';

/** ID for a Mercury account. */
export type MercuryCreatecardTransactionPartyIdInput = string;

/** ID for the user */
export type MercuryCreatecardUserIdInput = string;

export type MercuryCreatecategoryCategoryNameInput = string;

/** Address input for creating or updating customers */
export type MercuryCreatecustomerApiV1ArCustomerAddressInputInput = {
	/** Primary street address line. */
	address1: string;
	/** Secondary street address line (optional). */
	address2?: string | null;
	/** City name. */
	city: string;
	/** Two-letter country code (ISO 3166-1 alpha-2). */
	country: MercuryCreatecustomerISO3166Alpha2Input;
	/** The mailing name of the address. */
	name: string;
	/** Postal or ZIP code. */
	postalCode: string;
	/** Either a two-letter US state code i.e. "CA" for California or a free-form identification of a particular region worldwide. */
	region: MercuryCreatecustomerRegionInput;
};

export type MercuryCreatecustomerEmailInput = string;

export type MercuryCreatecustomerISO3166Alpha2Input = string;

export type MercuryCreatecustomerRegionInput = string;

/** A positive dollar amount with at least 1 cent. */
export type MercuryCreateinternaltransferPositiveDollarInput = number;

/** ID for a Mercury account. */
export type MercuryCreateinternaltransferTransactionPartyIdInput = string;

export type MercuryCreateinvoiceApiSendEmailOptionInput =
	| 'DontSend'
	| 'SendNow';

/** Data for an invoice line item */
export type MercuryCreateinvoiceApiV1ArLineItemDataInput = {
	/** the name of the line item */
	name: string;
	/** the id of the catalog product this line item is linked to, if any. Omit or set to null for a standalone line item. */
	productId?: MercuryCreateinvoiceProductIdInput | null;
	/** the quantity of this item */
	quantity: number;
	/** the sales tax applied to this item */
	salesTaxRate?: number | null;
	/** the price of one unit of the item before sales tax */
	unitPrice: number;
};

export type MercuryCreateinvoiceCurrencyCodeInput = string;

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryCreateinvoiceCustomerIdInput = string;

export type MercuryCreateinvoiceDayInput = string;

export type MercuryCreateinvoiceEmailInput = string;

/** The ID of an invoicing product. Use the /api/v1/ar/products endpoint to list your products. */
export type MercuryCreateinvoiceProductIdInput = string;

/** ID for a Mercury account. */
export type MercuryCreateinvoiceTransactionPartyIdInput = string;

/** A dollar amount */
export type MercuryCreateproductDollarInput = number;

export type MercuryCreaterecipientAddressDataInput = {
	address1: string;
	address2?: string | null;
	city: string;
	postalCode: string;
	state?: MercuryCreaterecipientUSStateInput | null;
};

export type MercuryCreaterecipientAddressWithoutNameInput = {
	address1: string;
	address2?: string | null;
	city: string;
	country: MercuryCreaterecipientISO3166Alpha2Input;
	postalCode: string;
	region: MercuryCreaterecipientRegionInput;
};

export type MercuryCreaterecipientCheckInfoRawInput = {
	/** Mailing address for sending a physical check. */
	address: MercuryCreaterecipientAddressWithoutNameInput;
};

export type MercuryCreaterecipientDomesticWireRoutingInfoRawInput = {
	/** The account number of the bank account to use for domestic wire payments. */
	accountNumber: string;
	/** The address of the bank account to use for domestic wire payments. This has to be the recipient's legal address. */
	address: MercuryCreaterecipientAddressWithoutNameInput;
	/** The routing number of the bank account to use for domestic wire payments. */
	routingNumber: string;
};

export type MercuryCreaterecipientElectronicAccountTypeInput =
	| 'businessChecking'
	| 'businessSavings'
	| 'personalChecking'
	| 'personalSavings'
	| 'businessGeneralLedger'
	| 'personalGeneralLedger'
	| 'businessLoan'
	| 'personalLoan';

export type MercuryCreaterecipientElectronicRoutingInfoRawInput = {
	/** The account number of the bank account to use for ACH payments. */
	accountNumber: string;
	/** The address of the bank account to use for ACH payments. This has to be the recipient's legal address. */
	address: MercuryCreaterecipientAddressWithoutNameInput;
	/** The type of bank account to use for ACH payments. */
	electronicAccountType: MercuryCreaterecipientElectronicAccountTypeInput;
	/** The routing number of the bank account to use for ACH payments. */
	routingNumber: string;
};

export type MercuryCreaterecipientEmailInput = string;

export type MercuryCreaterecipientISO3166Alpha2Input = string;

/** Routing information for real-time payments. */
export type MercuryCreaterecipientRealTimePaymentRoutingInfoRawInput = {
	/** The account number of the bank account to use for real-time payments. */
	accountNumber: string;
	/** The address of the bank account to use for real-time payments. */
	address: MercuryCreaterecipientAddressWithoutNameInput;
	/** The routing number of the bank account to use for real-time payments. */
	routingNumber: string;
};

export type MercuryCreaterecipientRegionInput = string;

export type MercuryCreaterecipientUSStateInput =
	| 'AL'
	| 'AK'
	| 'AZ'
	| 'AR'
	| 'CA'
	| 'CO'
	| 'CT'
	| 'DE'
	| 'DC'
	| 'FL'
	| 'GA'
	| 'HI'
	| 'ID'
	| 'IL'
	| 'IN'
	| 'IA'
	| 'KS'
	| 'KY'
	| 'LA'
	| 'ME'
	| 'MD'
	| 'MA'
	| 'MI'
	| 'MN'
	| 'MS'
	| 'MO'
	| 'MT'
	| 'NE'
	| 'NV'
	| 'NH'
	| 'NJ'
	| 'NM'
	| 'NY'
	| 'NC'
	| 'ND'
	| 'OH'
	| 'OK'
	| 'OR'
	| 'PA'
	| 'RI'
	| 'SC'
	| 'SD'
	| 'TN'
	| 'TX'
	| 'UT'
	| 'VT'
	| 'VA'
	| 'WA'
	| 'WV'
	| 'WI'
	| 'WY';

export type MercuryCreaterecipientinviteEmailInput = string;

export type MercuryCreaterecipientinvitePaymentMethodInput =
	| 'ach'
	| 'check'
	| 'domesticWire'
	| 'internationalWire'
	| 'realTimePayment';

/** ID for a Mercury account. */
export type MercuryCreaterecipientinviteTransactionPartyIdInput = string;

/** ID for the category */
export type MercuryCreatereimbursementCategoryIdInput = string;

export type MercuryCreatereimbursementCurrencyCodeInput = string;

export type MercuryCreatereimbursementDayInput = string;

/** A positive dollar amount with at least 1 cent. */
export type MercuryCreatetransactionPositiveDollarInput = number;

export type MercuryCreatetransactionPostTransactionPaymentMethodInput =
	| 'ach'
	| 'check'
	| 'domesticWire'
	| 'realTimePayment';

/** External API representation of SendMoneyPurpose. Only exposes the 'simple' field to decouple internal implementation from external API. */
export type MercuryCreatetransactionPostTransactionSendMoneyPurposeInput = {
	simple?: MercuryCreatetransactionSimplePurposeInput | null;
};

export type MercuryCreatetransactionSimplePurposeInput = {
	/** Additional information. Required for: Vendor (vendor name), Contractor (contractor name), Other (payment description). Optional for Subsidiary (subsidiary name). Not accepted for any other categories. */
	additionalInfo?: string;
	/** Payment category. */
	category:
		| 'employee'
		| 'landlord'
		| 'vendor'
		| 'contractor'
		| 'subsidiary'
		| 'transferToMyExternalAccount'
		| 'familyMemberOrFriend'
		| 'forGoodsOrServices'
		| 'angelInvestment'
		| 'savingsOrInvestments'
		| 'expenses'
		| 'travel'
		| 'other';
};

/** ID for a Mercury account. */
export type MercuryCreatetransactionTransactionPartyIdInput = string;

export type MercuryCreatewebhookResourceFieldInput =
	| 'transaction.amount'
	| 'transaction.bankDescription'
	| 'transaction.categoryData'
	| 'transaction.customCategory'
	| 'transaction.customCategory.id'
	| 'transaction.customCategory.name'
	| 'transaction.mercuryCategory'
	| 'transaction.estimatedDeliveryDate'
	| 'transaction.externalMemo'
	| 'transaction.failedAt'
	| 'transaction.note'
	| 'transaction.postedAt'
	| 'transaction.reasonForFailure'
	| 'transaction.status'
	| 'checkingAccount.availableBalance'
	| 'checkingAccount.currentBalance'
	| 'checkingAccount.inFlightBalance'
	| 'savingsAccount.availableBalance'
	| 'savingsAccount.currentBalance'
	| 'savingsAccount.inFlightBalance'
	| 'treasuryAccount.availableBalance'
	| 'treasuryAccount.currentBalance'
	| 'treasuryAccount.inFlightBalance'
	| 'investmentAccount.availableBalance'
	| 'investmentAccount.currentBalance'
	| 'investmentAccount.inFlightBalance'
	| 'creditAccount.availableBalance'
	| 'creditAccount.currentBalance'
	| 'creditAccount.inFlightBalance';

export type MercuryCreatewebhookWebhookEventTypeInput =
	| 'transaction.created'
	| 'transaction.updated'
	| 'checkingAccount.balance.updated'
	| 'savingsAccount.balance.updated'
	| 'treasuryAccount.balance.updated'
	| 'investmentAccount.balance.updated'
	| 'creditAccount.balance.updated'
	| 'approvalRequest.created'
	| 'approvalRequest.updated';

export type MercuryEditcategoryCategoryNameInput = string;

/** An adjustment booked with a payment application, such as a bank fee or a discount that closes the rest of a bill or invoice, or an overpayment left on the line entry. */
export type MercuryMatchbookspayrollpaymentBooksAPIPaymentApplicationAdjustmentInput =
	{
		/** The positive amount of the adjustment: a number of dollars with at most two decimal places. */
		amount: MercuryMatchbookspayrollpaymentDollarInput;
		/** The ledger (general ledger account) the adjustment posts to. It must be in the Books instance and editable. */
		ledgerId: string;
	};

/** The part of the line entry's amount applied to one payroll run. */
export type MercuryMatchbookspayrollpaymentBooksAPIPayrollPaymentApplicationInput =
	{
		/** Adjustments booked against this payroll run, writing off part of its remaining balance, at most 100. */
		adjustments?: Array<MercuryMatchbookspayrollpaymentBooksAPIPaymentApplicationAdjustmentInput> | null;
		/** The positive amount applied to the payroll run: a number of dollars with at most two decimal places. It may be less than the run's `amountOutstanding`, but not more. */
		amount: MercuryMatchbookspayrollpaymentDollarInput;
		/** The payroll run paid, as `getBooksPayrollRuns` returns its `id`. */
		payrollRunId: string;
	};

/** A dollar amount */
export type MercuryMatchbookspayrollpaymentDollarInput = number;

/** A positive dollar amount with at least 1 cent. */
export type MercuryRequestsendmoneyPositiveDollarInput = number;

/** External API representation of SendMoneyPurpose. Only exposes the 'simple' field to decouple internal implementation from external API. */
export type MercuryRequestsendmoneyPostTransactionSendMoneyPurposeInput = {
	simple?: MercuryRequestsendmoneySimplePurposeInput | null;
};

export type MercuryRequestsendmoneyRequestSendMoneyPaymentMethodInput =
	| 'ach'
	| 'check'
	| 'domesticWire'
	| 'internationalWire'
	| 'realTimePayment';

export type MercuryRequestsendmoneySimplePurposeInput = {
	/** Additional information. Required for: Vendor (vendor name), Contractor (contractor name), Other (payment description). Optional for Subsidiary (subsidiary name). Not accepted for any other categories. */
	additionalInfo?: string;
	/** Payment category. */
	category:
		| 'employee'
		| 'landlord'
		| 'vendor'
		| 'contractor'
		| 'subsidiary'
		| 'transferToMyExternalAccount'
		| 'familyMemberOrFriend'
		| 'forGoodsOrServices'
		| 'angelInvestment'
		| 'savingsOrInvestments'
		| 'expenses'
		| 'travel'
		| 'other';
};

/** ID for a Mercury account. */
export type MercuryRequestsendmoneyTransactionPartyIdInput = string;

/** A positive dollar amount with at least 1 cent. */
export type MercuryRequesttransfermoneyPositiveDollarInput = number;

/** ID for a Mercury account. */
export type MercuryRequesttransfermoneyTransactionPartyIdInput = string;

/** A dollar amount */
export type MercurySetbooksledgeropeningbalancesDollarInput = number;

/** The opening balance to set on one ledger. */
export type MercurySetbooksledgeropeningbalancesSetBooksAPILedgerOpeningBalanceInput =
	{
		/** The ledger's opening balance in its natural direction: positive increases the ledger on its natural side (debit for debit-natural ledgers, credit for credit-natural ledgers), negative puts it on the opposite side. `0` clears the opening balance. */
		balance: MercurySetbooksledgeropeningbalancesDollarInput;
		/** The ID of the ledger whose opening balance to set. */
		ledgerId: string;
	};

/** ID for this books counterparty */
export type MercuryUpdatebooksbillBooksCounterpartyIdInput = string;

/** A bill line item to create. */
export type MercuryUpdatebooksbillCreateBooksAPIBillLineInput = {
	/** Amount for this line item. May be negative (e.g. a discount line). Zero-amount lines are ignored; at least one line must be non-zero, and the combined total of all lines must be greater than zero (enforced by Teal). */
	amount: MercuryUpdatebooksbillDollarInput;
	/** Description of the line item. Required and non-empty; leading and trailing whitespace is stripped. */
	description: string;
	/** The ledger account (expense account) to book this line against. */
	ledgerId: string;
};

export type MercuryUpdatebooksbillDayInput = string;

/** A dollar amount */
export type MercuryUpdatebooksbillDollarInput = number;

/** An edit to an existing bill line item. Every field but the @id@ is optional; an omitted field is left unchanged. */
export type MercuryUpdatebooksbillUpdateBooksAPIBillLineInput = {
	/** Amount for this line item. May be negative (e.g. a discount line) but must be non-zero; the combined total of all lines must be greater than zero (enforced by Teal). */
	amount?: MercuryUpdatebooksbillDollarInput | null;
	/** Description of the line item. Non-empty; leading and trailing whitespace is stripped. */
	description?: string | null;
	/** The ID of the line item to update. */
	id: string;
	/** The ledger account (expense account) to book this line against. */
	ledgerId?: string | null;
};

/** Changes to a bill's line items: new lines to create, existing lines to update, and existing line IDs to delete. Each list is optional. */
export type MercuryUpdatebooksbillUpdateBooksAPIBillLineChangesInput = {
	/** New line items to add to the bill. */
	create?: Array<MercuryUpdatebooksbillCreateBooksAPIBillLineInput> | null;
	/** IDs of existing line items to delete. */
	delete?: Array<string> | null;
	/** Existing line items to edit. */
	update?: Array<MercuryUpdatebooksbillUpdateBooksAPIBillLineInput> | null;
};

/** A line item of the invoice to create. */
export type MercuryUpdatebooksinvoiceCreateBooksAPIInvoiceLineInput = {
	/** The line item's amount, in dollars (the Amount column of the form). May be negative (e.g. a discount line). Zero-amount lines are ignored; at least one line must be non-zero, and the combined total of all lines must be greater than zero. */
	amount: MercuryUpdatebooksinvoiceDollarInput;
	/** The line item's description (the Description column of the form). Required and non-empty; leading and trailing whitespace is stripped. */
	description: string;
	/** The ledger account to book this line against, such as a revenue ledger (the Ledger account column of the form). Use an ID from getBooksLedgers; it must be in this Books instance and not a Mercury bank-feed ledger. */
	ledgerId: string;
};

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryUpdatebooksinvoiceCustomerIdInput = string;

export type MercuryUpdatebooksinvoiceDayInput = string;

/** A dollar amount */
export type MercuryUpdatebooksinvoiceDollarInput = number;

/** An edit to an existing invoice line item. Every field but the `id` is optional; an omitted field is left unchanged. */
export type MercuryUpdatebooksinvoiceUpdateBooksAPIInvoiceLineInput = {
	/** The line item's amount, in dollars. May be negative (e.g. a discount line); the combined total of all lines must be greater than zero. */
	amount?: MercuryUpdatebooksinvoiceDollarInput | null;
	/** The line item's description. Non-empty; leading and trailing whitespace is stripped. */
	description?: string | null;
	/** The ID of the invoice line item to update. */
	id: string;
	/** The ledger account to book this line against, such as a revenue ledger. Use an ID from getBooksLedgers; it must be in this Books instance and not a Mercury bank-feed ledger. */
	ledgerId?: string | null;
};

/** Changes to an invoice's line items: new lines to create, existing lines to update, and existing line IDs to delete. Each list is optional. */
export type MercuryUpdatebooksinvoiceUpdateBooksAPIInvoiceLineChangesInput = {
	/** New line items to add to the invoice. */
	create?: Array<MercuryUpdatebooksinvoiceCreateBooksAPIInvoiceLineInput> | null;
	/** IDs of existing invoice line items to delete. */
	delete?: Array<string> | null;
	/** Existing invoice line items to edit. */
	update?: Array<MercuryUpdatebooksinvoiceUpdateBooksAPIInvoiceLineInput> | null;
};

export type MercuryUpdatebooksledgersBooksDebitCreditInput = 'debit' | 'credit';

export type MercuryUpdatebooksledgersBooksLedgerClearFieldInput = 'parentId';

export type MercuryUpdatebooksledgersBooksLedgerSubTypeInput =
	| 'currentAssets'
	| 'nonCurrentAssets'
	| 'transfersBetweenAccounts'
	| 'uncategorizedAssets'
	| 'currentLiabilities'
	| 'nonCurrentLiabilities'
	| 'equity'
	| 'operatingRevenues'
	| 'otherIncome'
	| 'costOfGoodsSold'
	| 'operatingExpenses'
	| 'otherExpenses'
	| 'retainedEarnings';

export type MercuryUpdatebooksledgersBooksLedgerTypeInput =
	| 'asset'
	| 'liability'
	| 'equity'
	| 'revenue'
	| 'expense';

/** Updates to apply to an existing general ledger. Omitted fields are left unchanged. */
export type MercuryUpdatebooksledgersUpdateBooksAPILedgerInput = {
	/** Fields to clear, such as the parent ledger */
	clearFields?: Array<MercuryUpdatebooksledgersBooksLedgerClearFieldInput> | null;
	/** Updated debit or credit nature */
	debitCredit?: MercuryUpdatebooksledgersBooksDebitCreditInput | null;
	/** The ID of the ledger to update */
	ledgerId: string;
	/** Updated ledger name */
	name?: string | null;
	/** Updated parent ledger */
	parentId?: string | null;
	/** Updated numeric sort code */
	sortCode?: string | null;
	/** Updated ledger sub-type */
	subType?: MercuryUpdatebooksledgersBooksLedgerSubTypeInput | null;
	/** Updated ledger type */
	type?: MercuryUpdatebooksledgersBooksLedgerTypeInput | null;
};

export type MercuryUpdatebudgetApiV1BudgetFrequencyInput =
	| 'oneTime'
	| 'daily'
	| 'weekly'
	| 'monthly'
	| 'yearly';

export type MercuryUpdatebudgetDayInput = string;

/** A non-negative dollar amount */
export type MercuryUpdatebudgetNonNegativeDollarInput = number;

/** Nickname update action. Omit the field to keep the current nickname, send null or an empty/whitespace-only string to clear it, or send a string to set it. */
export type MercuryUpdatecardNicknameUpdateInput = string | null;

/** Spending controls applied to a card */
export type MercuryUpdatecardSpendLimitInput = {
	/** Maximum total spend allowed per interval, in cents. */
	amountCents: number;
	/** Maximum ATM withdrawal allowed per interval, in cents. Null for virtual cards and credit cards. */
	atmAmountCents?: number | null;
	/** Rolling window the limit applies to. Has no effect on single-use cards, which close after their first approved purchase. */
	interval: MercuryUpdatecardSpendLimitIntervalInput;
};

export type MercuryUpdatecardSpendLimitIntervalInput =
	| 'daily'
	| 'weekly'
	| 'monthly'
	| 'yearly';

/** Address input for creating or updating customers */
export type MercuryUpdatecustomerApiV1ArCustomerAddressInputInput = {
	/** Primary street address line. */
	address1: string;
	/** Secondary street address line (optional). */
	address2?: string | null;
	/** City name. */
	city: string;
	/** Two-letter country code (ISO 3166-1 alpha-2). */
	country: MercuryUpdatecustomerISO3166Alpha2Input;
	/** The mailing name of the address. */
	name: string;
	/** Postal or ZIP code. */
	postalCode: string;
	/** Either a two-letter US state code i.e. "CA" for California or a free-form identification of a particular region worldwide. */
	region: MercuryUpdatecustomerRegionInput;
};

export type MercuryUpdatecustomerEmailInput = string;

export type MercuryUpdatecustomerISO3166Alpha2Input = string;

export type MercuryUpdatecustomerRegionInput = string;

/** Data for an invoice line item */
export type MercuryUpdateinvoiceApiV1ArLineItemDataInput = {
	/** the name of the line item */
	name: string;
	/** the id of the catalog product this line item is linked to, if any. Omit or set to null for a standalone line item. */
	productId?: MercuryUpdateinvoiceProductIdInput | null;
	/** the quantity of this item */
	quantity: number;
	/** the sales tax applied to this item */
	salesTaxRate?: number | null;
	/** the price of one unit of the item before sales tax */
	unitPrice: number;
};

export type MercuryUpdateinvoiceDayInput = string;

export type MercuryUpdateinvoiceEmailInput = string;

/** The ID of an invoicing product. Use the /api/v1/ar/products endpoint to list your products. */
export type MercuryUpdateinvoiceProductIdInput = string;

export type MercuryUpdaterecipientAddressDataInput = {
	address1: string;
	address2?: string | null;
	city: string;
	postalCode: string;
	state?: MercuryUpdaterecipientUSStateInput | null;
};

export type MercuryUpdaterecipientAddressWithoutNameInput = {
	address1: string;
	address2?: string | null;
	city: string;
	country: MercuryUpdaterecipientISO3166Alpha2Input;
	postalCode: string;
	region: MercuryUpdaterecipientRegionInput;
};

export type MercuryUpdaterecipientCheckInfoRawInput = {
	/** Mailing address for sending a physical check. */
	address: MercuryUpdaterecipientAddressWithoutNameInput;
};

export type MercuryUpdaterecipientDomesticWireRoutingInfoRawInput = {
	/** The account number of the bank account to use for domestic wire payments. */
	accountNumber: string;
	/** The address of the bank account to use for domestic wire payments. This has to be the recipient's legal address. */
	address: MercuryUpdaterecipientAddressWithoutNameInput;
	/** The routing number of the bank account to use for domestic wire payments. */
	routingNumber: string;
};

export type MercuryUpdaterecipientElectronicAccountTypeInput =
	| 'businessChecking'
	| 'businessSavings'
	| 'personalChecking'
	| 'personalSavings'
	| 'businessGeneralLedger'
	| 'personalGeneralLedger'
	| 'businessLoan'
	| 'personalLoan';

export type MercuryUpdaterecipientElectronicRoutingInfoRawInput = {
	/** The account number of the bank account to use for ACH payments. */
	accountNumber: string;
	/** The address of the bank account to use for ACH payments. This has to be the recipient's legal address. */
	address: MercuryUpdaterecipientAddressWithoutNameInput;
	/** The type of bank account to use for ACH payments. */
	electronicAccountType: MercuryUpdaterecipientElectronicAccountTypeInput;
	/** The routing number of the bank account to use for ACH payments. */
	routingNumber: string;
};

export type MercuryUpdaterecipientEmailInput = string;

export type MercuryUpdaterecipientISO3166Alpha2Input = string;

/** Routing information for real-time payments. */
export type MercuryUpdaterecipientRealTimePaymentRoutingInfoRawInput = {
	/** The account number of the bank account to use for real-time payments. */
	accountNumber: string;
	/** The address of the bank account to use for real-time payments. */
	address: MercuryUpdaterecipientAddressWithoutNameInput;
	/** The routing number of the bank account to use for real-time payments. */
	routingNumber: string;
};

export type MercuryUpdaterecipientRegionInput = string;

export type MercuryUpdaterecipientUSStateInput =
	| 'AL'
	| 'AK'
	| 'AZ'
	| 'AR'
	| 'CA'
	| 'CO'
	| 'CT'
	| 'DE'
	| 'DC'
	| 'FL'
	| 'GA'
	| 'HI'
	| 'ID'
	| 'IL'
	| 'IN'
	| 'IA'
	| 'KS'
	| 'KY'
	| 'LA'
	| 'ME'
	| 'MD'
	| 'MA'
	| 'MI'
	| 'MN'
	| 'MS'
	| 'MO'
	| 'MT'
	| 'NE'
	| 'NV'
	| 'NH'
	| 'NJ'
	| 'NM'
	| 'NY'
	| 'NC'
	| 'ND'
	| 'OH'
	| 'OK'
	| 'OR'
	| 'PA'
	| 'RI'
	| 'SC'
	| 'SD'
	| 'TN'
	| 'TX'
	| 'UT'
	| 'VT'
	| 'VA'
	| 'WA'
	| 'WV'
	| 'WI'
	| 'WY';

/** ID for the category */
export type MercuryUpdatereimbursementCategoryIdInput = string;

export type MercuryUpdatereimbursementCurrencyCodeInput = string;

export type MercuryUpdatereimbursementDayInput = string;

/** Category update action. Omit field to keep current category, send null to clear category, send an ID to set category. */
export type MercuryUpdatetransactionCategoryUpdateInput = string | null;

/** Note update action. Omit field to keep current note, send null or empty string to clear note, send text to set note. */
export type MercuryUpdatetransactionNoteUpdateInput = string | null;

export type MercuryUpdatewebhookResourceFieldInput =
	| 'transaction.amount'
	| 'transaction.bankDescription'
	| 'transaction.categoryData'
	| 'transaction.customCategory'
	| 'transaction.customCategory.id'
	| 'transaction.customCategory.name'
	| 'transaction.mercuryCategory'
	| 'transaction.estimatedDeliveryDate'
	| 'transaction.externalMemo'
	| 'transaction.failedAt'
	| 'transaction.note'
	| 'transaction.postedAt'
	| 'transaction.reasonForFailure'
	| 'transaction.status'
	| 'checkingAccount.availableBalance'
	| 'checkingAccount.currentBalance'
	| 'checkingAccount.inFlightBalance'
	| 'savingsAccount.availableBalance'
	| 'savingsAccount.currentBalance'
	| 'savingsAccount.inFlightBalance'
	| 'treasuryAccount.availableBalance'
	| 'treasuryAccount.currentBalance'
	| 'treasuryAccount.inFlightBalance'
	| 'investmentAccount.availableBalance'
	| 'investmentAccount.currentBalance'
	| 'investmentAccount.inFlightBalance'
	| 'creditAccount.availableBalance'
	| 'creditAccount.currentBalance'
	| 'creditAccount.inFlightBalance';

export type MercuryUpdatewebhookWebhookEventTypeInput =
	| 'transaction.created'
	| 'transaction.updated'
	| 'checkingAccount.balance.updated'
	| 'savingsAccount.balance.updated'
	| 'treasuryAccount.balance.updated'
	| 'investmentAccount.balance.updated'
	| 'creditAccount.balance.updated'
	| 'approvalRequest.created'
	| 'approvalRequest.updated';

export type MercuryUpdatewebhookWebhookUpdateStatusInput = 'active' | 'paused';

export type MercuryVerifywebhookWebhookEventTypeInput =
	| 'transaction.created'
	| 'transaction.updated'
	| 'checkingAccount.balance.updated'
	| 'savingsAccount.balance.updated'
	| 'treasuryAccount.balance.updated'
	| 'investmentAccount.balance.updated'
	| 'creditAccount.balance.updated'
	| 'approvalRequest.created'
	| 'approvalRequest.updated';

/** The action an approval request runs once approved, such as createRecipient. Mercury can add new values. Clients must accept unknown values. */
export type MercuryApprovereimbursementApprovalActionType = string;

/** Why an approved request's action failed. */
export type MercuryApprovereimbursementApprovalRequestFailure = {
	/** What kind of failure stopped the action. */
	code?: MercuryApprovereimbursementApprovalRequestFailureCode | null;
	/** Why the action failed, in words. Present only for actions that share their failure reasons. */
	message?: string | null;
};

export type MercuryApprovereimbursementApprovalRequestFailureCode = string;

/** ID for the approval request */
export type MercuryApprovereimbursementApprovalRequestId = string;

/** The action's input as submitted, in the shape of the action's own create request body. */
export type MercuryApprovereimbursementApprovalRequestInput = Record<
	string,
	MercuryJsonValue
>;

/** An action that waits for a person's approval before Mercury runs it. */
export type MercuryApprovereimbursementApprovalRequestResponse = {
	/** The action Mercury runs once the request is approved, such as @createRecipient@. */
	actionType?: MercuryApprovereimbursementApprovalActionType | null;
	/** A link to the page in the Mercury app where the request can be approved or rejected. */
	dashboardLink?: string | null;
	/** Why the action failed. Present only when the status is @failed@. */
	failure?: MercuryApprovereimbursementApprovalRequestFailure | null;
	/** The approval request's id. */
	id?: MercuryApprovereimbursementApprovalRequestId | null;
	/** The action's input as submitted. Present only while the request is pending and your token can read the action's resource, such as with @recipients:read@ for @createRecipient@. */
	input?: MercuryApprovereimbursementApprovalRequestInput | null;
	/** Who must approve the request, as decided when it was submitted. */
	requirement?: MercuryApprovereimbursementApprovalRequirement | null;
	/** The kind of resource the action creates, such as @recipient@. */
	resourceType?: MercuryApprovereimbursementApprovalResourceType | null;
	/** What the action produced. Present only when the status is @completed@. */
	result?: MercuryApprovereimbursementApprovalRequestResult | null;
	/** Where the request stands. */
	status?: MercuryApprovereimbursementApprovalRequestStatus | null;
};

/** What an approved request's action produced once it completed. */
export type MercuryApprovereimbursementApprovalRequestResult = {
	/** The id of the resource the action created, of the request's @resourceType@. */
	resourceId?: MercuryApprovereimbursementUUID | null;
};

export type MercuryApprovereimbursementApprovalRequestStatus = string;

export type MercuryApprovereimbursementApprovalRequirement = string;

/** The kind of resource an approval request's action creates or acts on, such as recipient. Mercury can add new values. Clients must accept unknown values. */
export type MercuryApprovereimbursementApprovalResourceType = string;

export type MercuryApprovereimbursementUUID = string;

/** An accrual source is a record of a financial transaction that has been recorded (e.g. invoice or bill) It used to generate journal entries in books and tracking payments against it. */
export type MercuryBulkcreatebooksjournalentriesBooksAccrualSourceBaseResponse =
	{
		/** The amount outstanding */
		amountOutstanding?: MercuryBulkcreatebooksjournalentriesDollar | null;
		/** The amount of payments made against the accrual source. */
		amountPaid?: MercuryBulkcreatebooksjournalentriesDollar | null;
		/** The display status of the accrual source */
		displayStatus?: MercuryBulkcreatebooksjournalentriesBooksAccrualSourceDisplayStatus | null;
		/** The due date of the accrual source (e.g invoice/bill due date) */
		dueDate?: MercuryBulkcreatebooksjournalentriesDay | null;
		/** The effective date of the accrual source (e.g invoice/bill date) */
		effectiveDate?: MercuryBulkcreatebooksjournalentriesDay | null;
		/** The external ID of the accrual source, if applicable */
		externalId?: string | null;
		/** The external party ID of the accrual source */
		externalPartyId?: MercuryBulkcreatebooksjournalentriesBooksExternalPartyId | null;
		/** The gross amount of the accrual source. Total of all lines. */
		grossAmount?: MercuryBulkcreatebooksjournalentriesDollar | null;
		/** The ID of the accrual source */
		id?: string | null;
		/** The lines that make up the accrual source. At least one line is required. */
		lines?: Array<MercuryBulkcreatebooksjournalentriesBooksAccrualSourceLine> | null;
		/** Internal note, not shown to customers or vendors */
		notes?: string | null;
		/** The reference number of the accrual source */
		referenceNumber?: string | null;
		/** The status of the accrual source */
		status?: MercuryBulkcreatebooksjournalentriesBooksAccrualSourceStatus | null;
		/** The type of the accrual source */
		type?: string | null;
	};

export type MercuryBulkcreatebooksjournalentriesBooksAccrualSourceDisplayStatus =
	string;

/** A file associated with an accrual source */
export type MercuryBulkcreatebooksjournalentriesBooksAccrualSourceFile = {
	/** The name of the file */
	fileName?: string | null;
	/** The ID of the accrual source file */
	id?: string | null;
};

/** A line item in an accrual source */
export type MercuryBulkcreatebooksjournalentriesBooksAccrualSourceLine = {
	/** The ID of the ledger */
	accountId?: string | null;
	/** The ID of the accrual source */
	accrualSourceId?: string | null;
	/** The amount of the accrual source line */
	amount?: MercuryBulkcreatebooksjournalentriesDollar | null;
	/** The description of the accrual source line */
	description?: string | null;
	/** The external ID of the accrual source line. This is the ID of the accrual source line in an external system. */
	externalId?: string | null;
	/** The ID of the accrual source line */
	id?: string | null;
	/** The line number. Used for maintaining a consistent order of lines within an accrual source. */
	lineNumber?: number | null;
};

/** Payment application for an accrual source */
export type MercuryBulkcreatebooksjournalentriesBooksAccrualSourcePaymentApplication =
	{
		/** Applicable adjustments */
		adjustments?: Array<MercuryBulkcreatebooksjournalentriesBooksPaymentApplicationAccrualAdjustment> | null;
		/** Metadata for the line entry for this payment application */
		lineEntry?: MercuryBulkcreatebooksjournalentriesBooksAccrualSourcePaymentApplicationLineEntry | null;
		/** What amount of the line entry is applied as a payment to the accrual source */
		matchedAmount?: MercuryBulkcreatebooksjournalentriesDollar | null;
		/** The ID of the payment application */
		paymentApplicationId?: string | null;
		/** The source type of the payment application */
		sourceType?: string | null;
		/** The status of the payment application */
		status?: string | null;
	};

/** Line entry metadata for an accrual source payment application */
export type MercuryBulkcreatebooksjournalentriesBooksAccrualSourcePaymentApplicationLineEntry =
	{
		/** The description of the journal entry */
		journalEntryDescription?: string | null;
		/** The ID of the line entry's journal entry */
		journalEntryId?: string | null;
		/** The amount of the line entry */
		lineEntryAmount?: MercuryBulkcreatebooksjournalentriesDollar | null;
		/** The description of the line entry */
		lineEntryDescription?: string | null;
		/** The ID of the line entry */
		lineEntryId?: string | null;
	};

/** An accrual source is a record of a financial transaction that has been recorded (e.g. invoice or bill) It used to generate journal entries in books and tracking payments against it. */
export type MercuryBulkcreatebooksjournalentriesBooksAccrualSourceResponse = {
	/** The amount outstanding */
	amountOutstanding?: MercuryBulkcreatebooksjournalentriesDollar | null;
	/** The amount of payments made against the accrual source. */
	amountPaid?: MercuryBulkcreatebooksjournalentriesDollar | null;
	/** For bills synced from Bill Pay: the invoice file the bill was created from, served by MWB with a presigned download URL. Read-only in Books. Populated only on the GetBooksAccrualSources and UpdateBooksAccrualSource endpoint responses; other surfaces that embed accrual sources (journal entries,… */
	billPayInvoiceAttachment?: MercuryBulkcreatebooksjournalentriesBooksBillPayInvoiceAttachment | null;
	/** The display status of the accrual source */
	displayStatus?: MercuryBulkcreatebooksjournalentriesBooksAccrualSourceDisplayStatus | null;
	/** The due date of the accrual source (e.g invoice/bill due date) */
	dueDate?: MercuryBulkcreatebooksjournalentriesDay | null;
	/** The effective date of the accrual source (e.g invoice/bill date) */
	effectiveDate?: MercuryBulkcreatebooksjournalentriesDay | null;
	/** The external ID of the accrual source, if applicable */
	externalId?: string | null;
	/** The external party ID of the accrual source */
	externalPartyId?: MercuryBulkcreatebooksjournalentriesBooksExternalPartyId | null;
	/** The files associated with the accrual source, if any */
	files?: Array<MercuryBulkcreatebooksjournalentriesBooksAccrualSourceFile> | null;
	/** The gross amount of the accrual source. Total of all lines. */
	grossAmount?: MercuryBulkcreatebooksjournalentriesDollar | null;
	/** The ID of the accrual source. Missing when the accrual source has not yet been created in Teal — i.e. when the synchronous Teal sync failed and was deferred to an async workflow. Signal that the accrual source is pending sync. */
	id?: string | null;
	/** The journal entry IDs generated from the accrual source. */
	journalEntryIds?: Array<string> | null;
	/** The lines that make up the accrual source. At least one line is required. */
	lines?: Array<MercuryBulkcreatebooksjournalentriesBooksAccrualSourceLine> | null;
	/** Present when the invoice is paid but the payment can't sync to Books without user intervention. Deprecated in favour of unappliedPayments, which reports a reason per payment along with how much each leaves unaccounted for, rather than one reason for the whole accrual source. Derived from that… */
	needsActionReason?: MercuryBulkcreatebooksjournalentriesBooksNeedsActionReason | null;
	/** Internal note, not shown to customers or vendors */
	notes?: string | null;
	/** Payments applied to the accrual source */
	paymentApplications?: Array<MercuryBulkcreatebooksjournalentriesBooksAccrualSourcePaymentApplication> | null;
	/** The reference number of the accrual source */
	referenceNumber?: string | null;
	/** The status of the accrual source */
	status?: MercuryBulkcreatebooksjournalentriesBooksAccrualSourceStatus | null;
	/** The type of the accrual source */
	type?: string | null;
	/** Payments Mercury recorded against this accrual source that have not reached Books, each with the reason it hasn't. */
	unappliedPayments?: Array<MercuryBulkcreatebooksjournalentriesBooksAccrualSourceUnappliedPayment> | null;
};

export type MercuryBulkcreatebooksjournalentriesBooksAccrualSourceStatus =
	string;

/** A payment recorded against the accrual source in Mercury that has not reached Books, and what is standing in the way. */
export type MercuryBulkcreatebooksjournalentriesBooksAccrualSourceUnappliedPayment =
	{
		/** The payment's amount as Mercury recorded it against this accrual source. Unlike amountPaid and amountOutstanding, which are Books' figures, this is Mercury's: money received that Books has not been able to record. It is this payment's share of its transaction, so a transaction split across… */
		amount?: MercuryBulkcreatebooksjournalentriesDollar | null;
		/** Why the payment has not reached Books. Always present: an entry exists only because something is blocking it. */
		needsActionReason?: MercuryBulkcreatebooksjournalentriesBooksNeedsActionReason | null;
	};

export type MercuryBulkcreatebooksjournalentriesBooksAutocatMethod = string;

/** The auto-categorization decision recorded for the transaction underlying a journal entry: how its category ledger was assigned. Mirrors AutocatResult from teal-api:teal_api/transaction/schemas.py. */
export type MercuryBulkcreatebooksjournalentriesBooksAutocatResult = {
	/** The autocat model's confidence in the assignment, 0.0 to 1.0. */
	confidence?: number | null;
	/** When the autocat result was recorded, in UTC. */
	createdAt?: MercuryBulkcreatebooksjournalentriesUTCTime | null;
	/** The unique identifier of the autocat result. */
	id?: string | null;
	/** The category ledger autocat assigned to the transaction. */
	ledgerId?: string | null;
	/** How the category was assigned (rule/transactionKindDefaults/similarity/embedding/llmClassifier/transfersBetweenAccounts). */
	method?: MercuryBulkcreatebooksjournalentriesBooksAutocatMethod | null;
	/** If method is `rule`, the id of the rule that matched; otherwise null. An opaque identifier supplied by the external categorizer. */
	ruleId?: string | null;
};

/** The invoice file a Bill Pay bill was created from, for bills synced into Books. The file lives in MWB's S3 (uploaded or emailed to Bill Pay) rather than in Teal, so it is served with a presigned URL instead of an accrual source file id. */
export type MercuryBulkcreatebooksjournalentriesBooksBillPayInvoiceAttachment =
	{
		/** A presigned URL for downloading the attachment (valid for 1 hour). */
		downloadUrl?: string | null;
		/** The filename of the attachment. */
		fileName?: string | null;
		/** Opaque display-only identifier (e.g. for React keys). Depending on the invoice's origin it comes from one of two different id namespaces, so it must not be fed back to any attachment endpoint. */
		id?: string | null;
	};

export type MercuryBulkcreatebooksjournalentriesBooksCategorizerType = string;

/** ID for this books counterparty */
export type MercuryBulkcreatebooksjournalentriesBooksCounterpartyId = string;

export type MercuryBulkcreatebooksjournalentriesBooksDebitCredit = string;

export type MercuryBulkcreatebooksjournalentriesBooksExternalPartyId =
	| {
			contents?: MercuryBulkcreatebooksjournalentriesBooksCounterpartyId | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryBulkcreatebooksjournalentriesCustomerId | null;
			tag?: string | null;
	  };

export type MercuryBulkcreatebooksjournalentriesBooksJournalEntry = {
	/** The accrual source for the journal entry, if applicable. Included in expanded responses. */
	accrualSource?: MercuryBulkcreatebooksjournalentriesBooksAccrualSourceResponse | null;
	/** How the transaction underlying this journal entry was auto-categorized (method, confidence, and rule), if any. Null for manual journal entries, entries not categorized by the autocat pipeline, and entries a user has since manually recategorized. Included in expanded responses. */
	autocatResult?: MercuryBulkcreatebooksjournalentriesBooksAutocatResult | null;
	/** The categorization lifecycle status of the journal entry. - `pending`: Uncategorized JE posted at sync, auto-categorization not yet resolved. - `delayed`: Auto-categorization fell back to uncategorized; can still transition to `completed`. - `completed`: Categorization settled (a real category… */
	categorizationStatus?: MercuryBulkcreatebooksjournalentriesBooksJournalEntryCategorizationStatus | null;
	/** The date and time the journal entry was created */
	creationDate?: MercuryBulkcreatebooksjournalentriesUTCTime | null;
	/** The source that created a journal entry. - `manual`: Created manually by the user via the UI. - `transaction`: Created automatically from a transaction categorization (e.g., Plaid sync). - `accrual`: Created automatically as part of an accrual workflow. - `paymentApplication`: Created… */
	creationSource?: MercuryBulkcreatebooksjournalentriesBooksJournalEntryCreationSource | null;
	/** The datetime the Journal Entry was created in UTC time */
	datetime?: MercuryBulkcreatebooksjournalentriesUTCTime | null;
	/** An arbitrary string on the object, useful for displaying to the user. */
	description?: string | null;
	/** The unique ID of the object. */
	id?: string | null;
	/** Whether the Journal Entry represents an opening balance. */
	isOpeningBalance?: boolean | null;
	/** List of Line Entries. Included in expanded responses. */
	lineEntries?: Array<MercuryBulkcreatebooksjournalentriesBooksLineEntry> | null;
	/** The ids of the Line Entries detailing the Journal Entry's movement of value. */
	lineEntryIds?: Array<string> | null;
	/** Whether the user has reviewed the journal entry. New journal entries default to `unreviewed`. */
	reviewStatus?: MercuryBulkcreatebooksjournalentriesBooksJournalEntryReviewStatus | null;
	/** When the review status was last set. Null if the journal entry has never been reviewed. */
	reviewStatusSetAt?: MercuryBulkcreatebooksjournalentriesUTCTime | null;
	/** The transfer linking this journal entry to the journal entry on the other side of a transfer between accounts (e.g. Stripe Payouts), if any. Included in expanded responses. */
	transfer?: MercuryBulkcreatebooksjournalentriesBooksTransfer | null;
};

export type MercuryBulkcreatebooksjournalentriesBooksJournalEntryCategorizationStatus =
	string;

export type MercuryBulkcreatebooksjournalentriesBooksJournalEntryCreationSource =
	string;

export type MercuryBulkcreatebooksjournalentriesBooksJournalEntryReviewStatus =
	string;

export type MercuryBulkcreatebooksjournalentriesBooksLineEntry = {
	/** Expandable. The accrual source for the line entry, if any. */
	accrualSource?: MercuryBulkcreatebooksjournalentriesBooksAccrualSourceBaseResponse | null;
	/** The value of the line entry in decimal dollar cents. */
	amount?: MercuryBulkcreatebooksjournalentriesDollar | null;
	/** Whether the associated journal entry is still awaiting an auto-categorization result: 'pending' (awaiting), 'delayed' (timed out, a late result may still resolve it), 'completed' (settled, whether by a result or by being manually created), or 'notAttempted' (auto-categorization is disabled for… */
	categorizationStatus?: MercuryBulkcreatebooksjournalentriesBooksJournalEntryCategorizationStatus | null;
	/** The datetime the Line Entry was created in UTC time. */
	datetime?: MercuryBulkcreatebooksjournalentriesUTCTime | null;
	/** Indicates if the amount is a credit or debit. */
	debitCredit?: MercuryBulkcreatebooksjournalentriesBooksDebitCredit | null;
	/** An arbitrary string on the object, useful for displaying to the user or for categorization. */
	description?: string | null;
	/** Indicates if the Line Entry can be manually added or removed from a Ledger, as dictated by the `editable` property on the Ledger. */
	editable?: boolean | null;
	/** The unique ID of the object. */
	id?: string | null;
	/** An arbitrary string on the object, useful for displaying to the user. */
	journalEntryDescription?: string | null;
	/** The ID of the associated Journal Entry. */
	journalEntryId?: string | null;
	/** The ID of the Line Entry's Ledger. */
	ledgerId?: string | null;
	/** The name of the Line Entry's Ledger. */
	ledgerName?: string | null;
	/** Expandable. IDs of the ledgers on the other side(s) of the line entry with opposite debit/credit. */
	opposingLedgerIds?: Array<string> | null;
	/** Expandable. Payments applied using the Line Entry, to a bill, invoice or payroll run, or as a closing adjustment, each tagged `type: paymentApplication`. */
	paymentApplications?: Array<MercuryBulkcreatebooksjournalentriesBooksLineEntryPaymentApplication> | null;
	/** If the Line Entry is identified as a transfer between accounts, the ID of the Line Entry in the opposing Ledger. Related guide: [Auto-categorization](https://docs.teal.dev/guides/platform/categorization/pipeline#transfers-between-accounts) */
	relatedLineEntryId?: string | null;
	/** The position of the line entry within its journal entry, used to determine display order. May be null for rows created before sort_order was introduced. */
	sortOrder?: number | null;
	/** The tags associated with the line entry, if any. */
	tags?: Array<MercuryBulkcreatebooksjournalentriesBooksTag> | null;
	/** Expandable. The associated Transaction object, if one exists. */
	transaction?: MercuryBulkcreatebooksjournalentriesBooksTransaction | null;
	/** The ID of the associated Transaction, if one exists. */
	transactionId?: string | null;
};

export type MercuryBulkcreatebooksjournalentriesBooksLineEntryPaymentApplication =
	MercuryBulkcreatebooksjournalentriesBooksLineEntryPaymentApplicationSource;

/** Accrual source metadata for a source-level payment application: an invoice, a bill, or a payroll run matched as a whole. */
export type MercuryBulkcreatebooksjournalentriesBooksLineEntryPaymentApplicationAccrualSource =
	{
		/** The ID of the accrual source */
		accrualSourceId?: string | null;
		/** The effective date of the accrual source */
		effectiveDate?: MercuryBulkcreatebooksjournalentriesDay | null;
		/** The external ID of the accrual source */
		externalId?: string | null;
		/** The external party ID of the accrual source */
		externalPartyId?: MercuryBulkcreatebooksjournalentriesBooksExternalPartyId | null;
		/** The gross amount of the accrual source */
		grossAmount?: MercuryBulkcreatebooksjournalentriesDollar | null;
		/** The reference number of the accrual source */
		referenceNumber?: string | null;
		/** The type of the accrual source */
		type?: string | null;
	};

/** Source-level payment application (invoice, bill, or closing adjustment). The @paymentApplication@ variant of 'BooksLineEntryPaymentApplication'. */
export type MercuryBulkcreatebooksjournalentriesBooksLineEntryPaymentApplicationSource =
	{
		/** Metadata for the accrual source for this payment application. Absent for a closing adjustment or the unapplied payment. */
		accrualSource?: MercuryBulkcreatebooksjournalentriesBooksLineEntryPaymentApplicationAccrualSource | null;
		/** Applicable adjustments */
		adjustments?: Array<MercuryBulkcreatebooksjournalentriesBooksPaymentApplicationAccrualAdjustment> | null;
		/** What amount of the line entry is applied as a payment to the accrual source */
		matchedAmount?: MercuryBulkcreatebooksjournalentriesDollar | null;
		/** The ID of the payment application */
		paymentApplicationId?: string | null;
		/** The source type of the payment application */
		sourceType?: string | null;
		/** The status of the payment application */
		status?: string | null;
		/** Present when this row is the line entry's unapplied payment, the part of the deposit the match leaves unapplied; its amount is @matchedAmount@. Absent for an accrual source's payment or a closing adjustment. */
		unappliedPayment?: MercuryBulkcreatebooksjournalentriesBooksLineEntryUnappliedPayment | null;
	};

/** Marks a source-level payment application as the line entry's unapplied payment. Not 'BooksAccrualSourceUnappliedPayment', which is Mercury money Books hasn't recorded. */
export type MercuryBulkcreatebooksjournalentriesBooksLineEntryUnappliedPayment =
	{
		/** The line on the same journal entry that holds the unapplied amount, on the unapplied payments ledger */
		lineEntryId?: string | null;
	};

export type MercuryBulkcreatebooksjournalentriesBooksNeedsActionReason = string;

/** Adjustment for an accrual source */
export type MercuryBulkcreatebooksjournalentriesBooksPaymentApplicationAccrualAdjustment =
	{
		/** ID of the adjustment */
		accrualAdjustmentId?: string | null;
		/** Value of the adjustment against the accrual source */
		amount?: MercuryBulkcreatebooksjournalentriesDollar | null;
		/** ID of the applicable credit ledger */
		creditAccountId?: string | null;
		/** ID of the applicable debit ledger */
		debitAccountId?: string | null;
	};

/** A tag used for categorizing transactions in Books. */
export type MercuryBulkcreatebooksjournalentriesBooksTag = {
	/** Unique identifier for the tag. */
	id?: string | null;
	/** Display name of the tag. */
	name?: string | null;
	/** unique id for a tag group; emitted as base-58, but a base-16 UUID is also accepted */
	tagGroupId?: string | null;
};

export type MercuryBulkcreatebooksjournalentriesBooksTransaction = {
	/** the value of the transaction in decimal dollar cents. */
	amount?: MercuryBulkcreatebooksjournalentriesDollar | null;
	/** Attachments associated with the transaction from Mercury Banking, if any. Only included if enrichment is requested. */
	attachments?: Array<MercuryBulkcreatebooksjournalentriesBooksTransactionAttachment> | null;
	/** The last four digits of the card used for the transaction, if applicable. Only included if enrichment is requested. */
	cardLastFourDigits?: string | null;
	/** how the transaction was assigned its category */
	categorizationMethod?: MercuryBulkcreatebooksjournalentriesBooksCategorizerType | null;
	/** The name of the transaction counterparty (To/From), if available. Only included if enrichment is requested. */
	counterpartyName?: string | null;
	/** The unique id of the Banking custom category assigned to this transaction, if any. Only included if enrichment is requested. */
	customCategoryId?: string | null;
	/** The display name of the Banking custom category assigned to this transaction, if any. Only included if enrichment is requested. */
	customCategoryName?: string | null;
	/** the UTC datetime that the Transaction was created. */
	datetime?: MercuryBulkcreatebooksjournalentriesUTCTime | null;
	/** an arbitrary string on the object, useful for displaying information to the user. Descriptions over 512 characters will be truncated. */
	description?: string | null;
	/** the TransactionMetadataId banking identifier for this transaction */
	externalMetadataId?: string | null;
	/** the unique identifier for this transaction */
	id?: string | null;
	/** the ID of the journal entry that the transaction's line entry is associated with. */
	journalEntryId?: string | null;
	/** the ID of the financial account ledger associated with the transaction. */
	ledgerId?: string | null;
	/** the ID of the line entry associated with the transaction */
	lineEntryId?: string | null;
	/** The merchant type (Mercury category) automatically assigned to the transaction, along with its display name and icon, if any. Only included if enrichment is requested. */
	merchantType?: MercuryBulkcreatebooksjournalentriesMercuryCategoryWithDisplay | null;
	/** A note on the transaction set in Mercury Banking, if any. Only included if enrichment is requested. */
	note?: string | null;
	/** a list of IDs of all the line entries objects in the journal entry with the opposite debit/credit status. For example if the transaction's line entry is a debit this opposing line entries will be credit line entries. */
	opposingLineEntryIds?: Array<string> | null;
	/** whether the transaction is a non-business personal transaction. */
	personal?: boolean | null;
	/** indicates if the corresponding journal entry and line entries for the transaction have been created. */
	postedStatus?: MercuryBulkcreatebooksjournalentriesBooksTransactionPostedStatus | null;
	/** indicates if the transaction has been reviewed. */
	reviewStatus?: MercuryBulkcreatebooksjournalentriesBooksTransactionReviewStatus | null;
	/** the ID of the source account where the transaction is stored. */
	sourceAccountId?: string | null;
	/** The unique id of the team member associated with this transaction, if any. Only included if enrichment is requested. */
	teamMemberId?: string | null;
	/** The full name of the team member associated with this transaction, if any. Only included if enrichment is requested. */
	teamMemberName?: string | null;
	/** The kind of the Mercury Banking transaction, if available. Only included if enrichment is requested. */
	transactionMethodKind?: MercuryBulkcreatebooksjournalentriesTransactionMethodKind | null;
};

/** An attachment on a Mercury transaction, including its ID, filename, and a signed download URL. */
export type MercuryBulkcreatebooksjournalentriesBooksTransactionAttachment = {
	/** A presigned URL for downloading the attachment (valid for 1 hour). */
	downloadUrl?: string | null;
	/** The filename of the attachment. */
	fileName?: string | null;
	/** The unique identifier of the attachment. */
	id?: string | null;
};

export type MercuryBulkcreatebooksjournalentriesBooksTransactionPostedStatus =
	string;

export type MercuryBulkcreatebooksjournalentriesBooksTransactionReviewStatus =
	string;

/** Links a journal entry to the journal entry on the other side of a transfer between accounts (e.g. Stripe Payouts). Mercury automatically links these so the UI can surface the opposing journal entry. */
export type MercuryBulkcreatebooksjournalentriesBooksTransfer = {
	/** The 'from' side of the transfer. */
	fromEntry?: MercuryBulkcreatebooksjournalentriesBooksTransferEntry | null;
	/** The 'to' side of the transfer. */
	toEntry?: MercuryBulkcreatebooksjournalentriesBooksTransferEntry | null;
};

/** One side of a transfer between accounts: a journal entry summary with its line entries, enough to render a linked-transfer row (amount, account, description, date) without a second request. */
export type MercuryBulkcreatebooksjournalentriesBooksTransferEntry = {
	/** This side's Journal Entry datetime. */
	datetime?: MercuryBulkcreatebooksjournalentriesUTCTime | null;
	/** This side's Journal Entry description. */
	description?: string | null;
	/** The id of this side's Journal Entry. */
	journalEntryId?: string | null;
	/** This side's Line Entries (used to derive the amount and source account). */
	lineEntries?: Array<MercuryBulkcreatebooksjournalentriesBooksLineEntry> | null;
};

/** Response for a bulk journal entry creation request. */
export type MercuryBulkcreatebooksjournalentriesCreateBooksAPIJournalEntriesBulkResponse =
	{
		/** The created journal entries */
		journalEntries?: Array<MercuryBulkcreatebooksjournalentriesBooksJournalEntry> | null;
	};

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryBulkcreatebooksjournalentriesCustomerId = string;

export type MercuryBulkcreatebooksjournalentriesDay = string;

/** A dollar amount */
export type MercuryBulkcreatebooksjournalentriesDollar = number;

export type MercuryBulkcreatebooksjournalentriesMercuryCategory = string;

/** Bundles a mercury category with a prettified display name and icon for clients. This type is intended to be used in API responses, to avoid needing clients to hardcode information like how categories' names and icons should be displayed. */
export type MercuryBulkcreatebooksjournalentriesMercuryCategoryWithDisplay = {
	/** the canonical mercury category */
	category?: MercuryBulkcreatebooksjournalentriesMercuryCategory | null;
	/** prettified display name for category */
	display?: string | null;
	/** corresponding icon type */
	icon?: MercuryBulkcreatebooksjournalentriesStandardIcon | null;
};

export type MercuryBulkcreatebooksjournalentriesStandardIcon = string;

export type MercuryBulkcreatebooksjournalentriesTransactionMethodKind = string;

export type MercuryBulkcreatebooksjournalentriesUTCTime = string;

export type MercuryCancelcardCard = {
	/** The Mercury account this card is associated with. */
	accountId?: string | null;
	/** One entry per active budget linked to this card and cardholder. Empty under cardLimit, or when this response has no active budget for the cardholder. */
	budgets?: Array<MercuryCancelcardCardBudget> | null;
	/** Mercury spend-category locks applied to this card, in no particular order. Empty when the card has no category restrictions. */
	categoryLocks?: Array<MercuryCancelcardMercuryCategory> | null;
	/** Timestamp when the card was issued. */
	createdAt?: MercuryCancelcardUTCTime | null;
	/** Month and year the card expires. */
	expiration?: MercuryCancelcardCardExpiration | null;
	/** Unique identifier for the card. */
	id?: string | null;
	/** Whether the card is managed by the agentic spend-management agent. Only agent cards can have their full details revealed. */
	isAgentCard?: boolean | null;
	/** Whether the card closes automatically after its first approved purchase. A used single-use card reports a @singleUseConsumed@ status. */
	isSingleUse?: boolean | null;
	/** Whether the card is a debit or credit card. */
	kind?: MercuryCancelcardCardKind | null;
	/** Last four digits of the card's primary account number (PAN). */
	lastFour?: string | null;
	/** Merchant lock applied to this card. Present only when the card is locked to a single merchant; otherwise omitted. */
	merchantLock?: MercuryCancelcardMerchantInfo | null;
	/** Cardholder name printed on the card. */
	nameOnCard?: string | null;
	/** Optional user-assigned label for the card. */
	nickname?: string | null;
	/** Activation state of a physical card. Null for virtual cards. */
	physicalCardStatus?: MercuryCancelcardPhysicalCardStatus | null;
	/** Card-level spending controls. This is null when card-level limits are unavailable, including for credit cards governed by budgets. For debit cards, this includes the underlying card limits even when budgets govern purchase spending. In budget mode, the transaction limit does not gate purchases,… */
	spendLimit?: MercuryCancelcardSpendLimit | null;
	/** Whether card-level limits or budgets govern purchase spending. */
	spendLimitType?: MercuryCancelcardSpendLimitType | null;
	/** Current lifecycle state of the card. */
	status?: MercuryCancelcardCardStatus | null;
	/** Whether the card is virtual (digital-only) or physical (printed, supports ATM). */
	type?: MercuryCancelcardCardType | null;
	/** Timestamp of the last modification to the card or its settings. */
	updatedAt?: MercuryCancelcardUTCTime | null;
	/** Mercury User who owns the card. */
	userId?: string | null;
};

/** Current-cycle limits for one budget linked to this card and cardholder. */
export type MercuryCancelcardCardBudget = {
	/** The cardholder's spend limit for the current budget cycle, in cents. */
	amountCents?: number | null;
	/** Unique identifier for a budget */
	id?: string | null;
	/** Display name of the budget. */
	name?: string | null;
	/** Current-cycle limit minus recorded spend, clamped at zero, in cents. Authorization also uses cached allocations and in-flight holds, so its available amount may differ. */
	remainingAmountCents?: number | null;
};

/** Month and year the card expires. */
export type MercuryCancelcardCardExpiration = {
	/** Calendar month. */
	month?: number | null;
	/** Four-digit calendar year. */
	year?: number | null;
};

export type MercuryCancelcardCardKind = string;

export type MercuryCancelcardCardStatus = string;

export type MercuryCancelcardCardType = string;

export type MercuryCancelcardMerchantId = string;

/** Information about a merchant that can be used for spend controls like merchant locking. */
export type MercuryCancelcardMerchantInfo = {
	id?: MercuryCancelcardMerchantId | null;
	name?: string | null;
};

export type MercuryCancelcardMercuryCategory = string;

export type MercuryCancelcardPhysicalCardStatus = string;

/** Spending controls applied to a card */
export type MercuryCancelcardSpendLimit = {
	/** Maximum total spend allowed per interval, in cents. */
	amountCents?: number | null;
	/** Maximum ATM withdrawal allowed per interval, in cents. Null for virtual cards and credit cards. */
	atmAmountCents?: number | null;
	/** Rolling window the limit applies to. Has no effect on single-use cards, which close after their first approved purchase. */
	interval?: MercuryCancelcardSpendLimitInterval | null;
};

export type MercuryCancelcardSpendLimitInterval = string;

export type MercuryCancelcardSpendLimitType = string;

export type MercuryCancelcardUTCTime = string;

/** A transaction's categorization after the request. */
export type MercuryCategorizebookstransactionsBooksAPICategorizedTransaction = {
	/** The transaction's categorization lines, as the transaction's `categorizationLines` now list them. */
	categorizationLines?: Array<MercuryCategorizebookstransactionsBooksAPITransactionCategorizationLine> | null;
	/** The `journalEntryId` of the transaction. */
	journalEntryId?: string | null;
};

/** A line of a transaction's journal entry other than its own line on the source account's ledger. Its ledger is the transaction's category; a split transaction has one line per category. */
export type MercuryCategorizebookstransactionsBooksAPITransactionCategorizationLine =
	{
		/** The unsigned amount of the line, in dollars; `debitCredit` gives its direction. */
		amount?: MercuryCategorizebookstransactionsDollar | null;
		/** Whether the amount is a debit or a credit to the ledger. */
		debitCredit?: MercuryCategorizebookstransactionsBooksDebitCredit | null;
		/** The identifier of the ledger (general ledger account) the line posts to, i.e. the category. */
		ledgerId?: string | null;
		/** The display name of the ledger the line posts to. */
		ledgerName?: string | null;
		/** The identifier of the categorization line entry. */
		lineEntryId?: string | null;
	};

export type MercuryCategorizebookstransactionsBooksDebitCredit = string;

/** The categorized transactions, in request order. */
export type MercuryCategorizebookstransactionsCategorizeBooksAPITransactionsResponse =
	{
		/** One per request item, in request order. */
		items?: Array<MercuryCategorizebookstransactionsBooksAPICategorizedTransaction> | null;
	};

/** A dollar amount */
export type MercuryCategorizebookstransactionsDollar = number;

/** A bill (accounts payable) recorded in Books, with its lines and the payments applied to it. */
export type MercuryCreatebooksbillBooksAPIBill = {
	/** The amount still owed after applied payments, in dollars. */
	amountRemaining?: MercuryCreatebooksbillDollar | null;
	/** The status as shown to users, derived from `status`, the due date, and payments: also `overdue` (open and past due) and `partiallyPaid` (open with some payment applied). */
	displayStatus?: MercuryCreatebooksbillBooksAccrualSourceDisplayStatus | null;
	/** The due date. Omitted when none is set. */
	dueDate?: MercuryCreatebooksbillDay | null;
	/** The bill date. */
	effectiveDate?: MercuryCreatebooksbillDay | null;
	/** The total of all lines, in dollars. */
	grossAmount?: MercuryCreatebooksbillDollar | null;
	/** The identifier of the bill. */
	id?: string | null;
	/** The line items. */
	lines?: Array<MercuryCreatebooksbillBooksAPIBillLine> | null;
	/** The bill's notes or memo. Omitted when it has none. */
	notes?: string | null;
	/** The payments applied. Empty when none. */
	paymentApplications?: Array<MercuryCreatebooksbillBooksAPIBillPaymentApplication> | null;
	/** The bill number. Omitted when it has none. */
	referenceNumber?: string | null;
	/** The stored lifecycle status: `draft`, `open`, `processing`, `paid`, or `cancelled`. */
	status?: MercuryCreatebooksbillBooksAccrualSourceStatus | null;
	/** The vendor the bill is owed to. Omitted when the bill has no vendor. */
	vendor?: MercuryCreatebooksbillBooksAPIBillVendor | null;
};

/** A line item of a bill. */
export type MercuryCreatebooksbillBooksAPIBillLine = {
	/** The line's amount, in dollars. */
	amount?: MercuryCreatebooksbillDollar | null;
	/** The line's description. */
	description?: string | null;
	/** The identifier of the line. */
	id?: string | null;
	/** The identifier of the ledger (general ledger account) the line posts to, such as an expense ledger. */
	ledgerId?: string | null;
};

/** A payment applied to a bill: part or all of a journal entry line entry, such as a bank transaction's, matched against it. */
export type MercuryCreatebooksbillBooksAPIBillPaymentApplication = {
	/** The amount of the line entry applied to this bill, in dollars. */
	amount?: MercuryCreatebooksbillDollar | null;
	/** The identifier of the line entry applied as payment. */
	lineEntryId?: string | null;
};

/** The vendor a bill is owed to. The id is the Books counterparty id (never a Bill Pay recipient id); the name is inlined because there is no public counterparties endpoint yet, so a bare id would be unusable. */
export type MercuryCreatebooksbillBooksAPIBillVendor = {
	/** The Books counterparty ID of the vendor. This is not a recipient ID. */
	id?: MercuryCreatebooksbillBooksCounterpartyId | null;
	/** The vendor's name. When the counterparty is linked to a Bill Pay recipient, this is the recipient's current name; otherwise it falls back to the name snapshotted on the Books counterparty. */
	name?: string | null;
};

export type MercuryCreatebooksbillBooksAccrualSourceDisplayStatus = string;

export type MercuryCreatebooksbillBooksAccrualSourceStatus = string;

/** ID for this books counterparty */
export type MercuryCreatebooksbillBooksCounterpartyId = string;

export type MercuryCreatebooksbillDay = string;

/** A dollar amount */
export type MercuryCreatebooksbillDollar = number;

/** A categorization rule: when a transaction matches all its `conditions`, Books applies its `outputs`, such as categorizing the transaction to a ledger. Only rules that Books can represent are listed: a rule with a condition or output outside this vocabulary (for example, an accounting-integration… */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRule = {
	/** The conditions a transaction must match. At least one; every condition must match (logical AND). There is no OR: an "any of" rule is written as separate rules. */
	conditions?: Array<MercuryCreatebookscategorizationruleBooksAPICategorizationRuleCondition> | null;
	/** The display name of the general ledger (GL) account the rule categorizes to. Absent when the rule sets none. */
	glCodeName?: string | null;
	/** The rule's stable identifier. */
	id?: string | null;
	/** The last time the rule matched a transaction. Absent if it never has. */
	lastApplied?: MercuryCreatebookscategorizationruleUTCTime | null;
	/** What the rule applies to a matching transaction. At least one. */
	outputs?: Array<MercuryCreatebookscategorizationruleBooksAPICategorizationRuleOutput> | null;
	/** Whether the rule currently categorizes transactions. */
	status?: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleStatus | null;
};

/** Matches transactions whose amount compares to a threshold (`tag`: `amount`). The amount is signed: money in (credits) is positive and money out (debits) is negative, and the threshold is compared against it as is, so `lessThan` `-50` matches outflows of more than $50. A range is two amount… */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleAmountCondition =
	{
		/** The threshold, in dollars. Signed like the transaction amount: positive for money in, negative for money out. */
		amount?: MercuryCreatebookscategorizationruleDollar | null;
		/** How to compare the transaction amount to `amount`. */
		operator?: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleAmountOperator | null;
	};

export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleAmountOperator =
	string;

/** A condition a transaction must match for a categorization rule to apply. `tag` says which condition it is (`amount`, `description`, `counterparty`, `debitCard`, `creditCard`, `user`, or `customCategory`) and `contents` holds its fields. A rule's conditions must all match; there is no OR, so an… */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleCondition =
	| {
			contents?: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleAmountCondition | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleDescriptionCondition | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleCounterpartyCondition | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleDebitCardCondition | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleCreditCardCondition | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleUserCondition | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleCustomCategoryCondition | null;
			tag?: string | null;
	  };

/** Matches transactions whose counterparty name is exactly a name (`tag`: `counterparty`). Only Mercury transactions carry a counterparty. */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleCounterpartyCondition =
	{
		/** The counterparty name the transaction must have, matched exactly. */
		name?: string | null;
	};

/** Matches transactions made with a Mercury credit card (`tag`: `creditCard`). */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleCreditCardCondition =
	{
		/** The ID of the credit card. */
		creditCardId?: MercuryCreatebookscategorizationruleCreditCardId | null;
	};

/** Matches transactions whose current Mercury custom (expense) category is a category (`tag`: `customCategory`). */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleCustomCategoryCondition =
	{
		/** The ID of the custom category. */
		customCategoryId?: MercuryCreatebookscategorizationruleCategoryId | null;
	};

/** Matches transactions made with a Mercury debit card (`tag`: `debitCard`). */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleDebitCardCondition =
	{
		/** The ID of the debit card. */
		debitCardId?: MercuryCreatebookscategorizationruleDebitCardId | null;
	};

/** Matches transactions whose raw bank description contains a text, ignoring case (`tag`: `description`). */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleDescriptionCondition =
	{
		/** The text the bank description must contain, ignoring case. */
		contains?: string | null;
	};

/** What a categorization rule does to a transaction it matches. `tag` says which output it is and `contents` holds its fields; today the only output is `setLedger`, which categorizes the transaction to the ledger `contents.ledgerId`. */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleOutput =
	{
		contents?: MercuryCreatebookscategorizationruleBooksAPICategorizationRuleSetLedgerOutput | null;
		tag?: string | null;
	};

/** Sets the transaction's categorization to a ledger, i.e. a general ledger (GL) account (`tag`: `setLedger`). */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleSetLedgerOutput =
	{
		/** The ID of the ledger matching transactions are categorized to. */
		ledgerId?: string | null;
	};

export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleStatus =
	string;

/** Matches transactions made by a team member (`tag`: `user`). */
export type MercuryCreatebookscategorizationruleBooksAPICategorizationRuleUserCondition =
	{
		/** The ID of the user who made the transaction. */
		userId?: MercuryCreatebookscategorizationruleUserId | null;
	};

/** ID for the category */
export type MercuryCreatebookscategorizationruleCategoryId = string;

/** The created categorization rule. */
export type MercuryCreatebookscategorizationruleCreateBooksAPICategorizationRuleResponse =
	{
		/** The created rule, as the list endpoint returns it. */
		rule?: MercuryCreatebookscategorizationruleBooksAPICategorizationRule | null;
	};

export type MercuryCreatebookscategorizationruleCreditCardId = string;

export type MercuryCreatebookscategorizationruleDebitCardId = string;

/** A dollar amount */
export type MercuryCreatebookscategorizationruleDollar = number;

export type MercuryCreatebookscategorizationruleUTCTime = string;

/** ID for the user */
export type MercuryCreatebookscategorizationruleUserId = string;

/** The close that was recorded. */
export type MercuryCreatebookscloseCreateBooksAPICloseResponse = {
	/** The last day the books are now closed through, as `YYYY-MM-DD`: the request's `closeDate`. */
	closeDate?: MercuryCreatebookscloseDay | null;
};

export type MercuryCreatebookscloseDay = string;

/** An invoice (accounts receivable) recorded in Books, with its lines and the payments applied to it. */
export type MercuryCreatebooksinvoiceBooksAPIInvoice = {
	/** The amount still owed after applied payments, in dollars. */
	amountRemaining?: MercuryCreatebooksinvoiceDollar | null;
	/** The customer the invoice is billed to. Omitted when the invoice has no customer. */
	customer?: MercuryCreatebooksinvoiceBooksAPIInvoiceCustomer | null;
	/** The status as shown to users, derived from `status`, the due date, and payments: also `overdue` (open and past due) and `partiallyPaid` (open with some payment applied). */
	displayStatus?: MercuryCreatebooksinvoiceBooksAccrualSourceDisplayStatus | null;
	/** The due date. Omitted when none is set. */
	dueDate?: MercuryCreatebooksinvoiceDay | null;
	/** The invoice date. */
	effectiveDate?: MercuryCreatebooksinvoiceDay | null;
	/** The total of all lines, in dollars. */
	grossAmount?: MercuryCreatebooksinvoiceDollar | null;
	/** The identifier of the invoice. */
	id?: string | null;
	/** The line items. */
	lines?: Array<MercuryCreatebooksinvoiceBooksAPIInvoiceLine> | null;
	/** The invoice's internal note, not shown to the customer. Omitted when it has none. */
	notes?: string | null;
	/** The payments applied. Empty when none. */
	paymentApplications?: Array<MercuryCreatebooksinvoiceBooksAPIInvoicePaymentApplication> | null;
	/** The invoice number, as shown in the Invoice number field of the Books invoice in Mercury (for example `INV-1042`). Omitted when it has none. */
	referenceNumber?: string | null;
	/** The stored lifecycle status: `draft`, `open`, `processing`, `paid`, or `cancelled`. */
	status?: MercuryCreatebooksinvoiceBooksAccrualSourceStatus | null;
};

/** The customer an invoice is billed to. The id is a Mercury Invoicing customer id, the one the Invoicing customers API (`/ar/customers`) returns; the name is inlined so a caller needs no second lookup. */
export type MercuryCreatebooksinvoiceBooksAPIInvoiceCustomer = {
	/** The Mercury Invoicing customer ID of the customer. */
	id?: MercuryCreatebooksinvoiceCustomerId | null;
	/** The customer's current name in Mercury Invoicing, also for a customer that has since been deleted there. */
	name?: string | null;
};

/** A line item of an invoice. */
export type MercuryCreatebooksinvoiceBooksAPIInvoiceLine = {
	/** The line's amount, in dollars. */
	amount?: MercuryCreatebooksinvoiceDollar | null;
	/** The line's description. */
	description?: string | null;
	/** The identifier of the line. */
	id?: string | null;
	/** The identifier of the ledger account (general ledger, or GL, account) the line posts to, such as a revenue ledger. */
	ledgerId?: string | null;
};

/** A payment applied to an invoice: part or all of a journal entry line entry, such as a bank transaction's, matched against it. */
export type MercuryCreatebooksinvoiceBooksAPIInvoicePaymentApplication = {
	/** The amount of the line entry applied to this invoice, in dollars. */
	amount?: MercuryCreatebooksinvoiceDollar | null;
	/** The identifier of the line entry applied as payment. */
	lineEntryId?: string | null;
};

export type MercuryCreatebooksinvoiceBooksAPIInvoiceSyncStatus = string;

/** An invoice that was created in Mercury Invoicing but has not synced to Books yet, so it has no Books ID. Returned with HTTP 202. */
export type MercuryCreatebooksinvoiceBooksAPIPendingInvoice = {
	/** The customer the invoice is billed to. */
	customer?: MercuryCreatebooksinvoiceBooksAPIInvoiceCustomer | null;
	/** The due date. */
	dueDate?: MercuryCreatebooksinvoiceDay | null;
	/** The date Books records the invoice on: the earlier of the invoice date and the due date. */
	effectiveDate?: MercuryCreatebooksinvoiceDay | null;
	/** The total of all line items, in dollars. */
	grossAmount?: MercuryCreatebooksinvoiceDollar | null;
	/** What happened and how to find the invoice once it has synced. */
	message?: string | null;
	/** The invoice number, unique among the organization's Mercury invoices. Once the invoice has synced, filter the invoice list by it to find the invoice. */
	referenceNumber?: string | null;
	/** Always `pending`. A created invoice has an `id` instead. */
	syncStatus?: MercuryCreatebooksinvoiceBooksAPIInvoiceSyncStatus | null;
};

export type MercuryCreatebooksinvoiceBooksAccrualSourceDisplayStatus = string;

export type MercuryCreatebooksinvoiceBooksAccrualSourceStatus = string;

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryCreatebooksinvoiceCustomerId = string;

export type MercuryCreatebooksinvoiceDay = string;

/** A dollar amount */
export type MercuryCreatebooksinvoiceDollar = number;

/** The outcome of creating one requested ledger: exactly one of `ledger` and `error` is set. */
export type MercuryCreatebooksledgersBooksAPICreateLedgerResult = {
	/** Why the ledger was not created, when it wasn't. */
	error?: MercuryCreatebooksledgersBooksAPILedgerWriteError | null;
	/** The created ledger, when it was created. */
	ledger?: MercuryCreatebooksledgersBooksAPILedger | null;
};

/** A general ledger in an organization's live chart of accounts. */
export type MercuryCreatebooksledgersBooksAPILedger = {
	/** Whether the ledger has a natural debit or credit balance. */
	debitCredit?: MercuryCreatebooksledgersBooksDebitCredit | null;
	/** Whether the ledger can be deleted now. A ledger can't be deleted if it is required, has line entries, is linked to a bank or card account, or has an integration (invoicing, commerce, or a linked Plaid account) mapped to it. `deleteBlockedReason` says which. */
	deletable?: boolean | null;
	/** Why the ledger can't be deleted. Absent when `deletable` is true. When several reasons apply, only one is given: `required` first, then `linkedSource` for a ledger fed by a Mercury account, since neither can be fixed. Fixing any other reason may reveal another. */
	deleteBlockedReason?: MercuryCreatebooksledgersBooksAPILedgerDeleteBlockedReason | null;
	/** Whether line entries can be manually added to or removed from the ledger, for example by categorizing a transaction to it. False for ledgers whose activity a system controls, such as Mercury bank and card account ledgers and the accounts receivable and accounts payable required ledgers. */
	editable?: boolean | null;
	/** The real-world financial account represented by this ledger, if any. */
	financialAccountType?: MercuryCreatebooksledgersBooksFinancialAccountType | null;
	/** The stable identifier for the ledger. */
	id?: string | null;
	/** Whether the ledger is a required ledger, which the accounting system needs to operate. Required ledgers can't be deleted, and only their `name`, `sortCode`, and `parentId` can be changed. */
	isRequired?: boolean | null;
	/** The ledger's display name. */
	name?: string | null;
	/** The ledger's opening balance in its natural direction (`debitCredit`): positive is a balance on the ledger's natural side, negative on the opposite side. Absent when the ledger has no opening balance. Returned by getBooksLedgers and getBooksLedger only; absent from the ledgers in create and… */
	openingBalance?: MercuryCreatebooksledgersDollar | null;
	/** The identifier of the ledger's parent, if it is nested. */
	parentId?: string | null;
	/** The system function a required ledger fulfills, such as holding uncategorized inflows. Absent for ledgers that aren't required. */
	requiredLedgerPurpose?: MercuryCreatebooksledgersBooksRequiredLedgerPurpose | null;
	/** The ledger/account number used for chart ordering and template mapping. */
	sortCode?: string | null;
	/** The ledger's more specific accounting classification. It must belong to the ledger's `type`: `asset`: `currentAssets`, `nonCurrentAssets`, `transfersBetweenAccounts`, `uncategorizedAssets`; `liability`: `currentLiabilities`, `nonCurrentLiabilities`; `equity`: `equity`, `retainedEarnings`;… */
	subType?: MercuryCreatebooksledgersBooksLedgerSubType | null;
	/** The ledger's top-level accounting classification. A sub-ledger has the same type as the root of its hierarchy. */
	type?: MercuryCreatebooksledgersBooksLedgerType | null;
};

export type MercuryCreatebooksledgersBooksAPILedgerDeleteBlockedReason = string;

/** Why one ledger in a bulk create, update, or delete failed. A failed item never fails the whole request; the other items still succeed or fail on their own. */
export type MercuryCreatebooksledgersBooksAPILedgerWriteError = {
	/** Stable code for the failure. */
	code?: MercuryCreatebooksledgersBooksAPILedgerWriteErrorCode | null;
	/** What went wrong and how to fix it, suitable to show to a user. */
	message?: string | null;
};

export type MercuryCreatebooksledgersBooksAPILedgerWriteErrorCode = string;

export type MercuryCreatebooksledgersBooksDebitCredit = string;

export type MercuryCreatebooksledgersBooksFinancialAccountType = string;

export type MercuryCreatebooksledgersBooksLedgerSubType = string;

export type MercuryCreatebooksledgersBooksLedgerType = string;

export type MercuryCreatebooksledgersBooksRequiredLedgerPurpose = string;

/** One result per requested ledger, in request order. */
export type MercuryCreatebooksledgersCreateBooksAPILedgersResponse = {
	/** How many items in `results` failed, each with an `error`. Zero exactly when every item succeeded. `succeededCount` plus `failedCount` always equals the number of `results`. */
	failedCount?: number | null;
	/** One result per requested ledger, in request order. A failed item does not fail the others. */
	results?: Array<MercuryCreatebooksledgersBooksAPICreateLedgerResult> | null;
	/** How many items in `results` succeeded. */
	succeededCount?: number | null;
};

/** A dollar amount */
export type MercuryCreatebooksledgersDollar = number;

/** A bill, invoice, or payroll run after the match or unmatch. A payroll run's amounts are signed, negative for a reversal run, as `getBooksPayrollRun` reports them. */
export type MercuryCreatebookspaymentapplicationsBooksAPIPaymentApplicationAccrualSource =
	{
		/** The total of the adjustments booked against it, in dollars. */
		amountAdjusted?: MercuryCreatebookspaymentapplicationsDollar | null;
		/** The amount still owed, in dollars. */
		amountOutstanding?: MercuryCreatebookspaymentapplicationsDollar | null;
		/** The total of the payments applied to it, in dollars. */
		amountPaid?: MercuryCreatebookspaymentapplicationsDollar | null;
		/** The status shown in Mercury, which also tells overdue and partially paid ones apart. */
		displayStatus?: MercuryCreatebookspaymentapplicationsBooksAccrualSourceDisplayStatus | null;
		/** The ID of the bill, invoice, or payroll run. */
		id?: string | null;
		/** The status of the bill, invoice, or payroll run. */
		status?: MercuryCreatebookspaymentapplicationsBooksAccrualSourceStatus | null;
	};

/** The line entry after the match or unmatch. */
export type MercuryCreatebookspaymentapplicationsBooksAPIPaymentApplicationLineEntry =
	{
		/** The unsigned amount of the line entry, in dollars. */
		amount?: MercuryCreatebookspaymentapplicationsDollar | null;
		/** How much of the line entry is booked as line-level adjustments. 0 after an unmatch. */
		amountAdjusted?: MercuryCreatebookspaymentapplicationsDollar | null;
		/** How much of the line entry is applied to bills or invoices. 0 after an unmatch. */
		amountApplied?: MercuryCreatebookspaymentapplicationsDollar | null;
		/** The ID of the line entry, the one in the request path. */
		id?: string | null;
		/** The ID of the line entry's journal entry. */
		journalEntryId?: string | null;
		/** The ID of the transaction the line entry belongs to, as `getBooksTransaction` takes it. Omitted when the line entry isn't a transaction's. */
		transactionId?: string | null;
	};

/** The result of matching a line entry to bills or invoices, or of unmatching it from its bills, invoices, and payroll runs. Both operations return this shape. */
export type MercuryCreatebookspaymentapplicationsBooksAPIPaymentApplicationsResponse =
	{
		/** The bills the request matched or unmatched. Empty when the request matched invoices or the unmatch removed no bill. */
		bills?: Array<MercuryCreatebookspaymentapplicationsBooksAPIPaymentApplicationAccrualSource> | null;
		/** The invoices the request matched or unmatched. Empty when the request matched bills or the unmatch removed no invoice. */
		invoices?: Array<MercuryCreatebookspaymentapplicationsBooksAPIPaymentApplicationAccrualSource> | null;
		/** The line entry. */
		lineEntry?: MercuryCreatebookspaymentapplicationsBooksAPIPaymentApplicationLineEntry | null;
		/** The payroll runs the unmatch removed, one per run, whether the line entry was matched to the whole run or to its lines. Always empty for a match. */
		payrollRuns?: Array<MercuryCreatebookspaymentapplicationsBooksAPIPaymentApplicationAccrualSource> | null;
	};

export type MercuryCreatebookspaymentapplicationsBooksAccrualSourceDisplayStatus =
	string;

export type MercuryCreatebookspaymentapplicationsBooksAccrualSourceStatus =
	string;

/** A dollar amount */
export type MercuryCreatebookspaymentapplicationsDollar = number;

export type MercuryCreatebudgetApiV1BudgetIdResponse = {
	id?: MercuryCreatebudgetBudgetId | null;
};

/** ID for the budget */
export type MercuryCreatebudgetBudgetId = string;

export type MercuryCreatecardCard = {
	/** The Mercury account this card is associated with. */
	accountId?: string | null;
	/** One entry per active budget linked to this card and cardholder. Empty under cardLimit, or when this response has no active budget for the cardholder. */
	budgets?: Array<MercuryCreatecardCardBudget> | null;
	/** Mercury spend-category locks applied to this card, in no particular order. Empty when the card has no category restrictions. */
	categoryLocks?: Array<MercuryCreatecardMercuryCategory> | null;
	/** Timestamp when the card was issued. */
	createdAt?: MercuryCreatecardUTCTime | null;
	/** Month and year the card expires. */
	expiration?: MercuryCreatecardCardExpiration | null;
	/** Unique identifier for the card. */
	id?: string | null;
	/** Whether the card is managed by the agentic spend-management agent. Only agent cards can have their full details revealed. */
	isAgentCard?: boolean | null;
	/** Whether the card closes automatically after its first approved purchase. A used single-use card reports a @singleUseConsumed@ status. */
	isSingleUse?: boolean | null;
	/** Whether the card is a debit or credit card. */
	kind?: MercuryCreatecardCardKind | null;
	/** Last four digits of the card's primary account number (PAN). */
	lastFour?: string | null;
	/** Merchant lock applied to this card. Present only when the card is locked to a single merchant; otherwise omitted. */
	merchantLock?: MercuryCreatecardMerchantInfo | null;
	/** Cardholder name printed on the card. */
	nameOnCard?: string | null;
	/** Optional user-assigned label for the card. */
	nickname?: string | null;
	/** Activation state of a physical card. Null for virtual cards. */
	physicalCardStatus?: MercuryCreatecardPhysicalCardStatus | null;
	/** Card-level spending controls. This is null when card-level limits are unavailable, including for credit cards governed by budgets. For debit cards, this includes the underlying card limits even when budgets govern purchase spending. In budget mode, the transaction limit does not gate purchases,… */
	spendLimit?: MercuryCreatecardSpendLimit | null;
	/** Whether card-level limits or budgets govern purchase spending. */
	spendLimitType?: MercuryCreatecardSpendLimitType | null;
	/** Current lifecycle state of the card. */
	status?: MercuryCreatecardCardStatus | null;
	/** Whether the card is virtual (digital-only) or physical (printed, supports ATM). */
	type?: MercuryCreatecardCardType | null;
	/** Timestamp of the last modification to the card or its settings. */
	updatedAt?: MercuryCreatecardUTCTime | null;
	/** Mercury User who owns the card. */
	userId?: string | null;
};

/** Current-cycle limits for one budget linked to this card and cardholder. */
export type MercuryCreatecardCardBudget = {
	/** The cardholder's spend limit for the current budget cycle, in cents. */
	amountCents?: number | null;
	/** Unique identifier for a budget */
	id?: string | null;
	/** Display name of the budget. */
	name?: string | null;
	/** Current-cycle limit minus recorded spend, clamped at zero, in cents. Authorization also uses cached allocations and in-flight holds, so its available amount may differ. */
	remainingAmountCents?: number | null;
};

/** Month and year the card expires. */
export type MercuryCreatecardCardExpiration = {
	/** Calendar month. */
	month?: number | null;
	/** Four-digit calendar year. */
	year?: number | null;
};

export type MercuryCreatecardCardKind = string;

export type MercuryCreatecardCardStatus = string;

export type MercuryCreatecardCardType = string;

export type MercuryCreatecardMerchantId = string;

/** Information about a merchant that can be used for spend controls like merchant locking. */
export type MercuryCreatecardMerchantInfo = {
	id?: MercuryCreatecardMerchantId | null;
	name?: string | null;
};

export type MercuryCreatecardMercuryCategory = string;

export type MercuryCreatecardPhysicalCardStatus = string;

/** Spending controls applied to a card */
export type MercuryCreatecardSpendLimit = {
	/** Maximum total spend allowed per interval, in cents. */
	amountCents?: number | null;
	/** Maximum ATM withdrawal allowed per interval, in cents. Null for virtual cards and credit cards. */
	atmAmountCents?: number | null;
	/** Rolling window the limit applies to. Has no effect on single-use cards, which close after their first approved purchase. */
	interval?: MercuryCreatecardSpendLimitInterval | null;
};

export type MercuryCreatecardSpendLimitInterval = string;

export type MercuryCreatecardSpendLimitType = string;

export type MercuryCreatecardUTCTime = string;

/** Represents an expense category for transaction classification. */
export type MercuryCreatecategoryCategoryData = {
	/** The ID of the category */
	id?: MercuryCreatecategoryCategoryId | null;
	/** The name of the category */
	name?: string | null;
	/** Whether this category is applicable to card transactions */
	visibleForCardSpend?: boolean | null;
	/** Whether this category is applicable to all other transaction kinds */
	visibleForOther?: boolean | null;
	/** Whether this category is applicable to expense reimbursement transactions */
	visibleForReimbursements?: boolean | null;
};

/** ID for the category */
export type MercuryCreatecategoryCategoryId = string;

/** Customer address information for Accounts Receivable API */
export type MercuryCreatecustomerApiV1ArCustomerAddress = {
	/** Primary street address line. */
	address1?: string | null;
	/** Secondary street address line (optional). */
	address2?: string | null;
	/** City name. */
	city?: string | null;
	/** Two-letter country code (ISO 3166-1 alpha-2). */
	country?: MercuryCreatecustomerISO3166Alpha2 | null;
	/** Postal or ZIP code */
	postalCode?: string | null;
	/** State, province, or region. */
	region?: MercuryCreatecustomerRegion | null;
};

/** Response data for Accounts Receivable customer API endpoints */
export type MercuryCreatecustomerApiV1ArCustomerResponseData = {
	/** Address of customer. */
	address?: MercuryCreatecustomerApiV1ArCustomerAddress | null;
	/** The time the customer was deleted, if it was deleted. */
	deletedAt?: MercuryCreatecustomerUTCTime | null;
	/** Email of customer. */
	email?: MercuryCreatecustomerEmail | null;
	/** ArCustomerId */
	id?: MercuryCreatecustomerCustomerId | null;
	/** Name of customer. */
	name?: string | null;
};

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryCreatecustomerCustomerId = string;

export type MercuryCreatecustomerEmail = string;

export type MercuryCreatecustomerISO3166Alpha2 = string;

export type MercuryCreatecustomerRegion = string;

export type MercuryCreatecustomerUTCTime = string;

export type MercuryCreateinternaltransferAccountingSyncStatus = string;

export type MercuryCreateinternaltransferAddressData = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	postalCode?: string | null;
	state?: MercuryCreateinternaltransferUSState | null;
};

export type MercuryCreateinternaltransferAddressWithoutName = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryCreateinternaltransferISO3166Alpha2 | null;
	postalCode?: string | null;
	region?: MercuryCreateinternaltransferRegion | null;
};

/** ID for the attachment. */
export type MercuryCreateinternaltransferAttachmentId = string;

/** Represents an expense category for transaction classification. */
export type MercuryCreateinternaltransferCategoryData = {
	/** The ID of the category */
	id?: MercuryCreateinternaltransferCategoryId | null;
	/** The name of the category */
	name?: string | null;
	/** Whether this category is applicable to card transactions */
	visibleForCardSpend?: boolean | null;
	/** Whether this category is applicable to all other transaction kinds */
	visibleForOther?: boolean | null;
	/** Whether this category is applicable to expense reimbursement transactions */
	visibleForReimbursements?: boolean | null;
};

/** ID for the category */
export type MercuryCreateinternaltransferCategoryId = string;

export type MercuryCreateinternaltransferCreditCardId = string;

export type MercuryCreateinternaltransferCreditCardInfo = {
	email?: string | null;
	/** Superseded by the flat `transaction.cardId`, which identifies the card on any card payment or refund without branching on debit vs credit. Retained for backwards compatibility; a formal (OpenAPI-level) deprecation will follow in a separate change. */
	id?: MercuryCreateinternaltransferCreditCardId | null;
	paymentMethod?: string | null;
};

export type MercuryCreateinternaltransferCurrencyCode = string;

export type MercuryCreateinternaltransferCurrencyExchangeInfo = {
	convertedFromAmount?: number | null;
	convertedFromCurrency?: MercuryCreateinternaltransferCurrencyCode | null;
	convertedToAmount?: number | null;
	convertedToCurrency?: MercuryCreateinternaltransferCurrencyCode | null;
	/** Exchange rate goes from "from currency" to "to currency" (ie from currency * exchange rate = to currency) */
	exchangeRate?: number | null;
	feeAmount?: number | null;
	feePercentage?: number | null;
	feeTransactionId?: MercuryCreateinternaltransferTransactionMetadataId | null;
};

export type MercuryCreateinternaltransferDebitCardId = string;

export type MercuryCreateinternaltransferDebitCardInfo = {
	/** Superseded by the flat `transaction.cardId`, which identifies the card on any card payment or refund without branching on debit vs credit. Retained for backwards compatibility; a formal (OpenAPI-level) deprecation will follow in a separate change. */
	id?: MercuryCreateinternaltransferDebitCardId | null;
};

export type MercuryCreateinternaltransferDomesticWireRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryCreateinternaltransferAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryCreateinternaltransferElectronicAccountType = string;

export type MercuryCreateinternaltransferElectronicRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryCreateinternaltransferAddressWithoutName | null;
	bankName?: string | null;
	electronicAccountType?: MercuryCreateinternaltransferElectronicAccountType | null;
	routingNumber?: string | null;
};

/** A GL code allocation on a transaction — a GL code name paired with the amount allocated to it. When a transaction is fully categorized, the amounts across all allocations sum to the transaction total. */
export type MercuryCreateinternaltransferGlAllocation = {
	/** The amount allocated to this GL code */
	amount?: number | null;
	/** The name of the class from the connected accounting integration, if assigned */
	className?: string | null;
	/** The name of the department from the connected accounting integration, if assigned */
	departmentName?: string | null;
	/** Optional user-provided description for this allocation */
	description?: string | null;
	/** The name of the GL code from the connected accounting integration */
	glCodeName?: string | null;
};

export type MercuryCreateinternaltransferISO3166Alpha2 = string;

/** Response for POST /api/v1/transfer endpoint. Returns both the credit and debit transactions for the transfer (depository, treasury, or investment). */
export type MercuryCreateinternaltransferInternalTransferAPIResponse = {
	creditTransaction?: MercuryCreateinternaltransferTransaction | null;
	debitTransaction?: MercuryCreateinternaltransferTransaction | null;
};

/** Extra data for Argentine recipients of international wires. Column requires it for ARS transfers to banks in Argentina. */
export type MercuryCreateinternaltransferInternationalWireArgentinaSpecificData =
	{
		/** The 11-digit CUIL of an individual recipient, or CUIT of a business recipient. */
		legalId?: string | null;
	};

export type MercuryCreateinternaltransferInternationalWireAustraliaSpecificData =
	{
		bsbCode?: string | null;
	};

export type MercuryCreateinternaltransferInternationalWireBrazilSpecificData = {
	legalId?: string | null;
};

export type MercuryCreateinternaltransferInternationalWireCanadaSpecificData = {
	bankCode?: string | null;
	transitNumber?: string | null;
};

export type MercuryCreateinternaltransferInternationalWireChileSpecificData = {
	legalId?: string | null;
};

export type MercuryCreateinternaltransferInternationalWireColombiaSpecificData =
	{
		legalId?: string | null;
	};

export type MercuryCreateinternaltransferInternationalWireCorrespondentInfo = {
	bankName?: string | null;
	routingNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryCreateinternaltransferInternationalWireCountrySpecificData =
	{
		/** The recipient's legal ID, which Column requires for ARS wires to Argentine banks. */
		argentina?: MercuryCreateinternaltransferInternationalWireArgentinaSpecificData | null;
		australia?: MercuryCreateinternaltransferInternationalWireAustraliaSpecificData | null;
		brazil?: MercuryCreateinternaltransferInternationalWireBrazilSpecificData | null;
		canada?: MercuryCreateinternaltransferInternationalWireCanadaSpecificData | null;
		chile?: MercuryCreateinternaltransferInternationalWireChileSpecificData | null;
		colombia?: MercuryCreateinternaltransferInternationalWireColombiaSpecificData | null;
		dominicanRepublic?: MercuryCreateinternaltransferInternationalWireDominicanRepublicSpecificData | null;
		honduras?: MercuryCreateinternaltransferInternationalWireHondurasSpecificData | null;
		india?: MercuryCreateinternaltransferInternationalWireIndiaSpecificData | null;
		/** The recipient bank's bank and branch code, which Column requires for IDR wires to Indonesian banks. */
		indonesia?: MercuryCreateinternaltransferInternationalWireIndonesiaSpecificData | null;
		kazakhstan?: MercuryCreateinternaltransferInternationalWireKazakhstanSpecificData | null;
		pakistan?: MercuryCreateinternaltransferInternationalWirePakistanSpecificData | null;
		paraguay?: MercuryCreateinternaltransferInternationalWireParaguaySpecificData | null;
		philippines?: MercuryCreateinternaltransferInternationalWirePhilippinesSpecificData | null;
		russia?: MercuryCreateinternaltransferInternationalWireRussiaSpecificData | null;
		southAfrica?: MercuryCreateinternaltransferInternationalWireSouthAfricaSpecificData | null;
	};

export type MercuryCreateinternaltransferInternationalWireDominicanRepublicSpecificData =
	{
		accountType?: MercuryCreateinternaltransferSwiftBankAccountType | null;
		legalId?: string | null;
	};

export type MercuryCreateinternaltransferInternationalWireHondurasSpecificData =
	{
		accountType?: MercuryCreateinternaltransferSwiftBankAccountType | null;
		legalId?: string | null;
	};

export type MercuryCreateinternaltransferInternationalWireIndiaSpecificData = {
	ifscCode?: string | null;
};

/** Extra data for Indonesian recipients of international wires. Column requires it for IDR transfers to banks in Indonesia. */
export type MercuryCreateinternaltransferInternationalWireIndonesiaSpecificData =
	{
		/** The recipient bank's 3-digit bank code followed by its 4-digit branch code. */
		bankCode?: string | null;
	};

export type MercuryCreateinternaltransferInternationalWireKazakhstanSpecificData =
	{
		legalId?: string | null;
	};

export type MercuryCreateinternaltransferInternationalWirePakistanSpecificData =
	{
		legalId?: string | null;
		legalIdType?: MercuryCreateinternaltransferPakistaniLegalIdType | null;
	};

export type MercuryCreateinternaltransferInternationalWireParaguaySpecificData =
	{
		legalId?: string | null;
	};

export type MercuryCreateinternaltransferInternationalWirePhilippinesSpecificData =
	{
		routingNumber?: string | null;
	};

export type MercuryCreateinternaltransferInternationalWireRoutingInfo = {
	address?: MercuryCreateinternaltransferAddressWithoutName | null;
	bankDetails?: MercuryCreateinternaltransferSwiftCodeData | null;
	correspondentInfo?: MercuryCreateinternaltransferInternationalWireCorrespondentInfo | null;
	countrySpecific?: MercuryCreateinternaltransferInternationalWireCountrySpecificData | null;
	emailAddress?: string | null;
	iban?: string | null;
	phoneNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryCreateinternaltransferInternationalWireRussiaSpecificData = {
	inn?: string | null;
};

export type MercuryCreateinternaltransferInternationalWireSouthAfricaSpecificData =
	{
		branchCode?: string | null;
	};

/** Merchant information for card transactions */
export type MercuryCreateinternaltransferMerchantData = {
	/** The transaction amount in the smallest unit of the merchant's currency (e.g., cents for USD/EUR, yen for JPY, fils for BHD). For debits this is negative, for credits positive. Use 'merchantCurrency' to determine the appropriate decimal scaling: most currencies use 2 decimal places (divide by… */
	amount?: number | null;
	/** Mercury category for the merchant (e.g., "Restaurants", "Software") */
	category?: MercuryCreateinternaltransferMercuryCategory | null;
	/** 4-digit merchant category code (MCC) for card transactions */
	categoryCode?: string | null;
	/** ISO 4217 currency code of the merchant's currency (e.g., "EUR", "GBP", "JPY"). Nothing if not available. */
	currency?: MercuryCreateinternaltransferCurrencyCode | null;
	/** Merchant ID for card transactions */
	id?: string | null;
};

export type MercuryCreateinternaltransferMercuryCategory = string;

/** ID for the credit statement period */
export type MercuryCreateinternaltransferMercuryCreditAccountStatementPeriodId =
	string;

export type MercuryCreateinternaltransferPakistaniLegalIdType = string;

export type MercuryCreateinternaltransferRegion = string;

/** A Public API version of RelatedTransactionData. */
export type MercuryCreateinternaltransferRelatedTransactionData = {
	accountId?: MercuryCreateinternaltransferTransactionPartyId | null;
	amount?: number | null;
	id?: MercuryCreateinternaltransferTransactionMetadataId | null;
	relationKind?: MercuryCreateinternaltransferTransactionRelationKind | null;
};

export type MercuryCreateinternaltransferSwiftBankAccountType = string;

export type MercuryCreateinternaltransferSwiftCodeData = {
	bankCityState?: string | null;
	bankCountry?: MercuryCreateinternaltransferISO3166Alpha2 | null;
	bankName?: string | null;
};

export type MercuryCreateinternaltransferTransaction = {
	/** The external-facing account identifier for the Mercury account that owns this transaction */
	accountId?: MercuryCreateinternaltransferTransactionPartyId | null;
	/** Review and sync status of this transaction for the connected accounting integration (e.g. QuickBooks, Xero, NetSuite). A transaction with no accounting activity is pending with no timestamps. Null if the caller is not authorized to read accounting status, if the organization has no active… */
	accountingStatus?: MercuryCreateinternaltransferTransactionAccountingStatus | null;
	amount?: number | null;
	attachments?: Array<MercuryCreateinternaltransferTransactionAttachment> | null;
	bankDescription?: string | null;
	/** Id of the card behind this transaction, present on card payments and refunds (debit or credit); null otherwise, including for card-related fee transactions. Fetch the card's details (kind, cardholder, last four, etc.) via the Cards API (`GET /cards/{cardId}`). Supersedes the kind-specific… */
	cardId?: string | null;
	categoryData?: MercuryCreateinternaltransferCategoryData | null;
	/** Present for check deposits and mailed checks; Nothing otherwise. */
	checkNumber?: string | null;
	compliantWithReceiptPolicy?: boolean | null;
	counterpartyId?: MercuryCreateinternaltransferTransactionPartyId | null;
	counterpartyName?: string | null;
	counterpartyNickname?: string | null;
	createdAt?: MercuryCreateinternaltransferUTCTime | null;
	creditAccountPeriodId?: MercuryCreateinternaltransferMercuryCreditAccountStatementPeriodId | null;
	currencyExchangeInfo?: MercuryCreateinternaltransferCurrencyExchangeInfo | null;
	dashboardLink?: string | null;
	details?: MercuryCreateinternaltransferTransactionMethodData | null;
	estimatedDeliveryDate?: MercuryCreateinternaltransferUTCTime | null;
	externalMemo?: string | null;
	failedAt?: MercuryCreateinternaltransferUTCTime | null;
	feeId?: MercuryCreateinternaltransferTransactionMetadataId | null;
	/** Deprecated: use transactionGlAllocations instead. This field does not reflect GL codes assigned via Mercury auto-categorization rules. Preserved for backwards compatibility. */
	generalLedgerCodeName?: string | null;
	/** GL code allocations assigned to this transaction via a connected accounting software integration (e.g. QuickBooks, Xero, NetSuite). Each allocation has a GL code name and the amount allocated to it; amounts sum to the transaction total when the transaction is fully categorized. Empty if no GL… */
	glAllocations?: Array<MercuryCreateinternaltransferGlAllocation> | null;
	hasGeneratedReceipt?: boolean | null;
	id?: MercuryCreateinternaltransferTransactionMetadataId | null;
	kind?: MercuryCreateinternaltransferTransactionKind | null;
	/** Merchant information for card transactions, including the merchant category code (MCC), merchant ID, Mercury category, and for international transactions, the amount and currency in the merchant's local currency. Nothing for non-card transactions. */
	merchant?: MercuryCreateinternaltransferMerchantData | null;
	mercuryCategory?: MercuryCreateinternaltransferMercuryCategory | null;
	note?: string | null;
	postedAt?: MercuryCreateinternaltransferUTCTime | null;
	reasonForFailure?: string | null;
	relatedTransactions?: Array<MercuryCreateinternaltransferRelatedTransactionData> | null;
	requestId?: string | null;
	status?: MercuryCreateinternaltransferTransactionStatus | null;
	/** Present for transactions that have tracking numbers (e.g., RTP, ACH, wires); Nothing otherwise. */
	trackingNumber?: string | null;
};

/** A transaction's accounting review and sync status, for the accounting integration connected to the organization (e.g. QuickBooks, Xero, NetSuite). */
export type MercuryCreateinternaltransferTransactionAccountingStatus = {
	/** When the sync of the transaction to the accounting integration failed. Null if it has not failed. */
	erroredAt?: MercuryCreateinternaltransferUTCTime | null;
	/** When the transaction was excluded from accounting sync. Null if it is not excluded. */
	excludedAt?: MercuryCreateinternaltransferUTCTime | null;
	/** When the transaction was last marked as reviewed. Null if it has not been reviewed. */
	reviewedAt?: MercuryCreateinternaltransferUTCTime | null;
	/** Current review and sync status of the transaction. pending: not reviewed or synced yet, including transactions with no accounting activity. reviewed: marked as reviewed and ready to sync. syncing: a sync has started but not finished. synced: synced successfully. errored: the sync failed.… */
	status?: MercuryCreateinternaltransferAccountingSyncStatus | null;
	/** When a sync of the transaction to the accounting integration was started. This is the start of the sync, not its completion (see syncedAt). Null if no sync has been started. */
	syncStartedAt?: MercuryCreateinternaltransferUTCTime | null;
	/** When the transaction finished syncing to the accounting integration successfully. Null if it has not finished syncing. */
	syncedAt?: MercuryCreateinternaltransferUTCTime | null;
};

export type MercuryCreateinternaltransferTransactionAttachment = {
	attachmentType?: MercuryCreateinternaltransferTransactionAttachmentType | null;
	fileName?: string | null;
	/** The attachment's ID, the same `attachmentId` the upload endpoint returns. Null for `checkImage` attachments. */
	id?: MercuryCreateinternaltransferAttachmentId | null;
	url?: string | null;
};

export type MercuryCreateinternaltransferTransactionAttachmentType = string;

export type MercuryCreateinternaltransferTransactionKind = string;

/** ID for this transaction */
export type MercuryCreateinternaltransferTransactionMetadataId = string;

export type MercuryCreateinternaltransferTransactionMethodData = {
	address?: MercuryCreateinternaltransferAddressData | null;
	creditCardInfo?: MercuryCreateinternaltransferCreditCardInfo | null;
	debitCardInfo?: MercuryCreateinternaltransferDebitCardInfo | null;
	domesticWireRoutingInfo?: MercuryCreateinternaltransferDomesticWireRoutingInfo | null;
	electronicRoutingInfo?: MercuryCreateinternaltransferElectronicRoutingInfo | null;
	internationalWireRoutingInfo?: MercuryCreateinternaltransferInternationalWireRoutingInfo | null;
};

/** ID for a Mercury account. */
export type MercuryCreateinternaltransferTransactionPartyId = string;

export type MercuryCreateinternaltransferTransactionRelationKind = string;

export type MercuryCreateinternaltransferTransactionStatus = string;

export type MercuryCreateinternaltransferUSState = string;

export type MercuryCreateinternaltransferUTCTime = string;

/** The response type for an invoice in the api. */
export type MercuryCreateinvoiceApiV1ArInvoiceResponse = {
	/** Whether or not the invoice can be paid via ach debit. */
	achDebitEnabled?: boolean | null;
	/** The total amount of the invoice line items plus taxes. */
	amount?: number | null;
	/** The time when the invoice was canceled. */
	canceledAt?: MercuryCreateinvoiceUTCTime | null;
	/** Emails to be CCed on invoice notifications/reminders. */
	ccEmails?: Array<MercuryCreateinvoiceEmail> | null;
	/** The timestamp when the invoice was created. */
	createdAt?: MercuryCreateinvoiceUTCTime | null;
	/** Whether or not the invoice can be paid via credit card. Requires stripe to be setup for the Mercury account. */
	creditCardEnabled?: boolean | null;
	/** ISO 4217 currency code for the invoice (e.g. "USD", "EUR"). */
	currencyCode?: MercuryCreateinvoiceCurrencyCode | null;
	/** Id of the customer the invoice was sent to. */
	customerId?: MercuryCreateinvoiceCustomerId | null;
	/** The Mercury account where invoice payments will be deposited. Use the /api/v1/accounts endpoint to list your accounts and find the corresponding id. Only checking and savings accounts are supported. */
	destinationAccountId?: MercuryCreateinvoiceTransactionPartyId | null;
	/** The due date the invoice should be paid by. */
	dueDate?: MercuryCreateinvoiceDay | null;
	/** The ID of the invoice. */
	id?: MercuryCreateinvoiceInvoiceId | null;
	/** Internal note for the invoice, visible by users in the mercury organization but not visible to payers. */
	internalNote?: string | null;
	/** The date of the invoice, set by the invoice creator and likely to be context specific to the type of transaction. i.e. it could be a date a service was performed, it does not need to be the date the invoice was created. */
	invoiceDate?: MercuryCreateinvoiceDay | null;
	/** The payer facing invoice number/identifier. */
	invoiceNumber?: string | null;
	/** The line items for the invoice. */
	lineItems?: Array<MercuryCreateinvoiceApiV1ArLineItemData> | null;
	/** Memo for the payer of the invoice. */
	payerMemo?: string | null;
	/** Purchase order number for the invoice if applicable. */
	poNumber?: string | null;
	/** The end date for the service period this invoice covers, if applicable. YYYY-MM-DD */
	servicePeriodEndDate?: MercuryCreateinvoiceDay | null;
	/** The start date for the service period this invoice covers, if applicable. YYYY-MM-DD */
	servicePeriodStartDate?: MercuryCreateinvoiceDay | null;
	/** Public slug for an invoice. Used to construct the pay page URL as well as the URL to retrieve the PDF of the invoice. */
	slug?: string | null;
	/** The status of the invoice. */
	status?: MercuryCreateinvoicePaymentLinkStatus | null;
	/** The timestamp when the invoice was updated. */
	updatedAt?: MercuryCreateinvoiceUTCTime | null;
	/** Whether or not the invoice payment instructions will show the real account and routing number for the destination account or use virtual account numbers instead. */
	useRealAccountNumber?: boolean | null;
};

/** Data for an invoice line item */
export type MercuryCreateinvoiceApiV1ArLineItemData = {
	/** the name of the line item */
	name?: string | null;
	/** the id of the catalog product this line item is linked to, if any. Omit or set to null for a standalone line item. */
	productId?: MercuryCreateinvoiceProductId | null;
	/** the quantity of this item */
	quantity?: number | null;
	/** the sales tax applied to this item */
	salesTaxRate?: number | null;
	/** the price of one unit of the item before sales tax */
	unitPrice?: number | null;
};

export type MercuryCreateinvoiceCurrencyCode = string;

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryCreateinvoiceCustomerId = string;

export type MercuryCreateinvoiceDay = string;

export type MercuryCreateinvoiceEmail = string;

/** ID for the invoice. */
export type MercuryCreateinvoiceInvoiceId = string;

export type MercuryCreateinvoicePaymentLinkStatus = string;

/** The ID of an invoicing product. Use the /api/v1/ar/products endpoint to list your products. */
export type MercuryCreateinvoiceProductId = string;

/** ID for a Mercury account. */
export type MercuryCreateinvoiceTransactionPartyId = string;

export type MercuryCreateinvoiceUTCTime = string;

/** A product catalog item for Accounts Receivable API endpoints */
export type MercuryCreateproductApiV1ArProductResponseData = {
	/** Description of the product, if any. */
	description?: string | null;
	/** ID of the product. */
	id?: MercuryCreateproductProductId | null;
	/** Name of the product. */
	name?: string | null;
	/** Unit price of the product, in dollars. */
	unitPrice?: MercuryCreateproductDollar | null;
	/** The time the product's current details were last set. */
	updatedAt?: MercuryCreateproductUTCTime | null;
};

/** A dollar amount */
export type MercuryCreateproductDollar = number;

/** The ID of an invoicing product. Use the /api/v1/ar/products endpoint to list your products. */
export type MercuryCreateproductProductId = string;

export type MercuryCreateproductUTCTime = string;

/** The presigned upload URL plus the id of the receipt now being tracked. Upload the file to @upload@, then start matching via the match endpoint. */
export type MercuryCreatereceiptuploadurlApiV1ReceiptUploadUrlResponse = {
	id?: MercuryCreatereceiptuploadurlReceiptId | null;
	/** The presigned URL to upload the receipt file to. */
	upload?: string | null;
};

/** ID for the receipt */
export type MercuryCreatereceiptuploadurlReceiptId = string;

export type MercuryCreaterecipientAddress = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryCreaterecipientISO3166Alpha2 | null;
	name?: string | null;
	postalCode?: string | null;
	region?: MercuryCreaterecipientRegion | null;
};

export type MercuryCreaterecipientAddressWithoutName = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryCreaterecipientISO3166Alpha2 | null;
	postalCode?: string | null;
	region?: MercuryCreaterecipientRegion | null;
};

/** The action an approval request runs once approved, such as createRecipient. Mercury can add new values. Clients must accept unknown values. */
export type MercuryCreaterecipientApprovalActionType = string;

/** Why an approved request's action failed. */
export type MercuryCreaterecipientApprovalRequestFailure = {
	/** What kind of failure stopped the action. */
	code?: MercuryCreaterecipientApprovalRequestFailureCode | null;
	/** Why the action failed, in words. Present only for actions that share their failure reasons. */
	message?: string | null;
};

export type MercuryCreaterecipientApprovalRequestFailureCode = string;

/** ID for the approval request */
export type MercuryCreaterecipientApprovalRequestId = string;

/** The action's input as submitted, in the shape of the action's own create request body. */
export type MercuryCreaterecipientApprovalRequestInput = Record<
	string,
	MercuryJsonValue
>;

/** An action that waits for a person's approval before Mercury runs it. */
export type MercuryCreaterecipientApprovalRequestResponse = {
	/** The action Mercury runs once the request is approved, such as @createRecipient@. */
	actionType?: MercuryCreaterecipientApprovalActionType | null;
	/** A link to the page in the Mercury app where the request can be approved or rejected. */
	dashboardLink?: string | null;
	/** Why the action failed. Present only when the status is @failed@. */
	failure?: MercuryCreaterecipientApprovalRequestFailure | null;
	/** The approval request's id. */
	id?: MercuryCreaterecipientApprovalRequestId | null;
	/** The action's input as submitted. Present only while the request is pending and your token can read the action's resource, such as with @recipients:read@ for @createRecipient@. */
	input?: MercuryCreaterecipientApprovalRequestInput | null;
	/** Who must approve the request, as decided when it was submitted. */
	requirement?: MercuryCreaterecipientApprovalRequirement | null;
	/** The kind of resource the action creates, such as @recipient@. */
	resourceType?: MercuryCreaterecipientApprovalResourceType | null;
	/** What the action produced. Present only when the status is @completed@. */
	result?: MercuryCreaterecipientApprovalRequestResult | null;
	/** Where the request stands. */
	status?: MercuryCreaterecipientApprovalRequestStatus | null;
};

/** What an approved request's action produced once it completed. */
export type MercuryCreaterecipientApprovalRequestResult = {
	/** The id of the resource the action created, of the request's @resourceType@. */
	resourceId?: MercuryCreaterecipientUUID | null;
};

export type MercuryCreaterecipientApprovalRequestStatus = string;

export type MercuryCreaterecipientApprovalRequirement = string;

/** The kind of resource an approval request's action creates or acts on, such as recipient. Mercury can add new values. Clients must accept unknown values. */
export type MercuryCreaterecipientApprovalResourceType = string;

export type MercuryCreaterecipientCheckInfo = {
	address?: MercuryCreaterecipientAddressWithoutName | null;
};

export type MercuryCreaterecipientDomesticWireRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryCreaterecipientAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryCreaterecipientElectronicAccountType = string;

export type MercuryCreaterecipientElectronicRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryCreaterecipientAddressWithoutName | null;
	bankName?: string | null;
	electronicAccountType?: MercuryCreaterecipientElectronicAccountType | null;
	routingNumber?: string | null;
};

export type MercuryCreaterecipientEmail = string;

export type MercuryCreaterecipientISO3166Alpha2 = string;

/** Extra data for Argentine recipients of international wires. Column requires it for ARS transfers to banks in Argentina. */
export type MercuryCreaterecipientInternationalWireArgentinaSpecificData = {
	/** The 11-digit CUIL of an individual recipient, or CUIT of a business recipient. */
	legalId?: string | null;
};

export type MercuryCreaterecipientInternationalWireAustraliaSpecificData = {
	bsbCode?: string | null;
};

export type MercuryCreaterecipientInternationalWireBrazilSpecificData = {
	legalId?: string | null;
};

export type MercuryCreaterecipientInternationalWireCanadaSpecificData = {
	bankCode?: string | null;
	transitNumber?: string | null;
};

export type MercuryCreaterecipientInternationalWireChileSpecificData = {
	legalId?: string | null;
};

export type MercuryCreaterecipientInternationalWireColombiaSpecificData = {
	legalId?: string | null;
};

export type MercuryCreaterecipientInternationalWireCorrespondentInfo = {
	bankName?: string | null;
	routingNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryCreaterecipientInternationalWireCountrySpecificData = {
	/** The recipient's legal ID, which Column requires for ARS wires to Argentine banks. */
	argentina?: MercuryCreaterecipientInternationalWireArgentinaSpecificData | null;
	australia?: MercuryCreaterecipientInternationalWireAustraliaSpecificData | null;
	brazil?: MercuryCreaterecipientInternationalWireBrazilSpecificData | null;
	canada?: MercuryCreaterecipientInternationalWireCanadaSpecificData | null;
	chile?: MercuryCreaterecipientInternationalWireChileSpecificData | null;
	colombia?: MercuryCreaterecipientInternationalWireColombiaSpecificData | null;
	dominicanRepublic?: MercuryCreaterecipientInternationalWireDominicanRepublicSpecificData | null;
	honduras?: MercuryCreaterecipientInternationalWireHondurasSpecificData | null;
	india?: MercuryCreaterecipientInternationalWireIndiaSpecificData | null;
	/** The recipient bank's bank and branch code, which Column requires for IDR wires to Indonesian banks. */
	indonesia?: MercuryCreaterecipientInternationalWireIndonesiaSpecificData | null;
	kazakhstan?: MercuryCreaterecipientInternationalWireKazakhstanSpecificData | null;
	pakistan?: MercuryCreaterecipientInternationalWirePakistanSpecificData | null;
	paraguay?: MercuryCreaterecipientInternationalWireParaguaySpecificData | null;
	philippines?: MercuryCreaterecipientInternationalWirePhilippinesSpecificData | null;
	russia?: MercuryCreaterecipientInternationalWireRussiaSpecificData | null;
	southAfrica?: MercuryCreaterecipientInternationalWireSouthAfricaSpecificData | null;
};

export type MercuryCreaterecipientInternationalWireDominicanRepublicSpecificData =
	{
		accountType?: MercuryCreaterecipientSwiftBankAccountType | null;
		legalId?: string | null;
	};

export type MercuryCreaterecipientInternationalWireHondurasSpecificData = {
	accountType?: MercuryCreaterecipientSwiftBankAccountType | null;
	legalId?: string | null;
};

export type MercuryCreaterecipientInternationalWireIndiaSpecificData = {
	ifscCode?: string | null;
};

/** Extra data for Indonesian recipients of international wires. Column requires it for IDR transfers to banks in Indonesia. */
export type MercuryCreaterecipientInternationalWireIndonesiaSpecificData = {
	/** The recipient bank's 3-digit bank code followed by its 4-digit branch code. */
	bankCode?: string | null;
};

export type MercuryCreaterecipientInternationalWireKazakhstanSpecificData = {
	legalId?: string | null;
};

export type MercuryCreaterecipientInternationalWirePakistanSpecificData = {
	legalId?: string | null;
	legalIdType?: MercuryCreaterecipientPakistaniLegalIdType | null;
};

export type MercuryCreaterecipientInternationalWireParaguaySpecificData = {
	legalId?: string | null;
};

export type MercuryCreaterecipientInternationalWirePhilippinesSpecificData = {
	routingNumber?: string | null;
};

export type MercuryCreaterecipientInternationalWireRoutingInfo = {
	address?: MercuryCreaterecipientAddressWithoutName | null;
	bankDetails?: MercuryCreaterecipientSwiftCodeData | null;
	correspondentInfo?: MercuryCreaterecipientInternationalWireCorrespondentInfo | null;
	countrySpecific?: MercuryCreaterecipientInternationalWireCountrySpecificData | null;
	emailAddress?: string | null;
	iban?: string | null;
	phoneNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryCreaterecipientInternationalWireRussiaSpecificData = {
	inn?: string | null;
};

export type MercuryCreaterecipientInternationalWireSouthAfricaSpecificData = {
	branchCode?: string | null;
};

export type MercuryCreaterecipientPakistaniLegalIdType = string;

export type MercuryCreaterecipientPaymentMethod = string;

export type MercuryCreaterecipientRealTimePaymentRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryCreaterecipientAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryCreaterecipientRecipientAttachment = {
	/** Name of the uploaded file */
	fileName?: string | null;
	/** The tax form type (W-9 for US persons, W-8BEN for foreign individuals, W-8BEN-E for foreign entities) */
	formType?: MercuryCreaterecipientTaxFormType | null;
	/** Timestamp when the attachment was uploaded */
	uploadedAt?: MercuryCreaterecipientUTCTime | null;
	/** Presigned URL to download the attachment (valid for 12 hours) */
	url?: string | null;
};

export type MercuryCreaterecipientRecipientInfo = {
	address?: MercuryCreaterecipientAddress | null;
	attachments?: Array<MercuryCreaterecipientRecipientAttachment> | null;
	checkInfo?: MercuryCreaterecipientCheckInfo | null;
	contactEmail?: MercuryCreaterecipientEmail | null;
	dateLastPaid?: MercuryCreaterecipientUTCTime | null;
	defaultAddress?: MercuryCreaterecipientAddressWithoutName | null;
	defaultPaymentMethod?: MercuryCreaterecipientPaymentMethod | null;
	domesticWireRoutingInfo?: MercuryCreaterecipientDomesticWireRoutingInfo | null;
	electronicRoutingInfo?: MercuryCreaterecipientElectronicRoutingInfo | null;
	emails?: Array<MercuryCreaterecipientEmail> | null;
	id?: MercuryCreaterecipientTransactionPartyId | null;
	internationalWireRoutingInfo?: MercuryCreaterecipientInternationalWireRoutingInfo | null;
	inviteId?: MercuryCreaterecipientSlug | null;
	isBusiness?: boolean | null;
	name?: string | null;
	nickname?: string | null;
	realTimePaymentRoutingInfo?: MercuryCreaterecipientRealTimePaymentRoutingInfo | null;
	status?: MercuryCreaterecipientRecipientStatus | null;
};

export type MercuryCreaterecipientRecipientStatus = string;

export type MercuryCreaterecipientRegion = string;

export type MercuryCreaterecipientSlug = string;

export type MercuryCreaterecipientSwiftBankAccountType = string;

export type MercuryCreaterecipientSwiftCodeData = {
	bankCityState?: string | null;
	bankCountry?: MercuryCreaterecipientISO3166Alpha2 | null;
	bankName?: string | null;
};

export type MercuryCreaterecipientTaxFormType = string;

/** ID for a Mercury account. */
export type MercuryCreaterecipientTransactionPartyId = string;

export type MercuryCreaterecipientUTCTime = string;

export type MercuryCreaterecipientUUID = string;

export type MercuryCreaterecipientinviteEmail = string;

export type MercuryCreaterecipientinvitePaymentMethod = string;

export type MercuryCreaterecipientinviteRecipientInviteApiResponse = {
	/** Recipient contact email the invite was created for. */
	contactEmail?: MercuryCreaterecipientinviteEmail | null;
	/** When the invite was created. */
	createdAt?: MercuryCreaterecipientinviteUTCTime | null;
	/** When the invite expires, if it has an expiry. */
	expiresAt?: MercuryCreaterecipientinviteUTCTime | null;
	/** The invite's id, also embedded in 'onboardingUrl'. */
	id?: MercuryCreaterecipientinviteRecipientInviteId | null;
	/** Recipient name the invite was created for. */
	name?: string | null;
	/** Notes shown to the recipient, if any. */
	notes?: string | null;
	/** URL where the recipient submits their payment details. */
	onboardingUrl?: string | null;
	/** Payment methods the recipient may submit details for. */
	paymentMethods?: Array<MercuryCreaterecipientinvitePaymentMethod> | null;
	/** The existing recipient this invite is for, if any. */
	recipientId?: MercuryCreaterecipientinviteTransactionPartyId | null;
	/** Whether the recipient must upload a tax document. */
	requireTaxDocument?: boolean | null;
	/** Status of the invite. */
	status?: MercuryCreaterecipientinviteRecipientInviteStatus | null;
};

/** ID for the invite */
export type MercuryCreaterecipientinviteRecipientInviteId = string;

export type MercuryCreaterecipientinviteRecipientInviteStatus = string;

/** ID for a Mercury account. */
export type MercuryCreaterecipientinviteTransactionPartyId = string;

export type MercuryCreaterecipientinviteUTCTime = string;

/** The stable id of a freshly created reimbursement; GET it for the full view. */
export type MercuryCreatereimbursementApiV1CreateReimbursementResponse = {
	id?: MercuryCreatereimbursementExpenseId | null;
};

/** ID for the expense */
export type MercuryCreatereimbursementExpenseId = string;

export type MercuryCreatetransactionAccountingSyncStatus = string;

export type MercuryCreatetransactionAddressData = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	postalCode?: string | null;
	state?: MercuryCreatetransactionUSState | null;
};

export type MercuryCreatetransactionAddressWithoutName = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryCreatetransactionISO3166Alpha2 | null;
	postalCode?: string | null;
	region?: MercuryCreatetransactionRegion | null;
};

/** ID for the attachment. */
export type MercuryCreatetransactionAttachmentId = string;

/** Represents an expense category for transaction classification. */
export type MercuryCreatetransactionCategoryData = {
	/** The ID of the category */
	id?: MercuryCreatetransactionCategoryId | null;
	/** The name of the category */
	name?: string | null;
	/** Whether this category is applicable to card transactions */
	visibleForCardSpend?: boolean | null;
	/** Whether this category is applicable to all other transaction kinds */
	visibleForOther?: boolean | null;
	/** Whether this category is applicable to expense reimbursement transactions */
	visibleForReimbursements?: boolean | null;
};

/** ID for the category */
export type MercuryCreatetransactionCategoryId = string;

export type MercuryCreatetransactionCreditCardId = string;

export type MercuryCreatetransactionCreditCardInfo = {
	email?: string | null;
	/** Superseded by the flat `transaction.cardId`, which identifies the card on any card payment or refund without branching on debit vs credit. Retained for backwards compatibility; a formal (OpenAPI-level) deprecation will follow in a separate change. */
	id?: MercuryCreatetransactionCreditCardId | null;
	paymentMethod?: string | null;
};

export type MercuryCreatetransactionCurrencyCode = string;

export type MercuryCreatetransactionCurrencyExchangeInfo = {
	convertedFromAmount?: number | null;
	convertedFromCurrency?: MercuryCreatetransactionCurrencyCode | null;
	convertedToAmount?: number | null;
	convertedToCurrency?: MercuryCreatetransactionCurrencyCode | null;
	/** Exchange rate goes from "from currency" to "to currency" (ie from currency * exchange rate = to currency) */
	exchangeRate?: number | null;
	feeAmount?: number | null;
	feePercentage?: number | null;
	feeTransactionId?: MercuryCreatetransactionTransactionMetadataId | null;
};

export type MercuryCreatetransactionDebitCardId = string;

export type MercuryCreatetransactionDebitCardInfo = {
	/** Superseded by the flat `transaction.cardId`, which identifies the card on any card payment or refund without branching on debit vs credit. Retained for backwards compatibility; a formal (OpenAPI-level) deprecation will follow in a separate change. */
	id?: MercuryCreatetransactionDebitCardId | null;
};

export type MercuryCreatetransactionDomesticWireRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryCreatetransactionAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryCreatetransactionElectronicAccountType = string;

export type MercuryCreatetransactionElectronicRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryCreatetransactionAddressWithoutName | null;
	bankName?: string | null;
	electronicAccountType?: MercuryCreatetransactionElectronicAccountType | null;
	routingNumber?: string | null;
};

/** A GL code allocation on a transaction — a GL code name paired with the amount allocated to it. When a transaction is fully categorized, the amounts across all allocations sum to the transaction total. */
export type MercuryCreatetransactionGlAllocation = {
	/** The amount allocated to this GL code */
	amount?: number | null;
	/** The name of the class from the connected accounting integration, if assigned */
	className?: string | null;
	/** The name of the department from the connected accounting integration, if assigned */
	departmentName?: string | null;
	/** Optional user-provided description for this allocation */
	description?: string | null;
	/** The name of the GL code from the connected accounting integration */
	glCodeName?: string | null;
};

export type MercuryCreatetransactionISO3166Alpha2 = string;

/** Extra data for Argentine recipients of international wires. Column requires it for ARS transfers to banks in Argentina. */
export type MercuryCreatetransactionInternationalWireArgentinaSpecificData = {
	/** The 11-digit CUIL of an individual recipient, or CUIT of a business recipient. */
	legalId?: string | null;
};

export type MercuryCreatetransactionInternationalWireAustraliaSpecificData = {
	bsbCode?: string | null;
};

export type MercuryCreatetransactionInternationalWireBrazilSpecificData = {
	legalId?: string | null;
};

export type MercuryCreatetransactionInternationalWireCanadaSpecificData = {
	bankCode?: string | null;
	transitNumber?: string | null;
};

export type MercuryCreatetransactionInternationalWireChileSpecificData = {
	legalId?: string | null;
};

export type MercuryCreatetransactionInternationalWireColombiaSpecificData = {
	legalId?: string | null;
};

export type MercuryCreatetransactionInternationalWireCorrespondentInfo = {
	bankName?: string | null;
	routingNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryCreatetransactionInternationalWireCountrySpecificData = {
	/** The recipient's legal ID, which Column requires for ARS wires to Argentine banks. */
	argentina?: MercuryCreatetransactionInternationalWireArgentinaSpecificData | null;
	australia?: MercuryCreatetransactionInternationalWireAustraliaSpecificData | null;
	brazil?: MercuryCreatetransactionInternationalWireBrazilSpecificData | null;
	canada?: MercuryCreatetransactionInternationalWireCanadaSpecificData | null;
	chile?: MercuryCreatetransactionInternationalWireChileSpecificData | null;
	colombia?: MercuryCreatetransactionInternationalWireColombiaSpecificData | null;
	dominicanRepublic?: MercuryCreatetransactionInternationalWireDominicanRepublicSpecificData | null;
	honduras?: MercuryCreatetransactionInternationalWireHondurasSpecificData | null;
	india?: MercuryCreatetransactionInternationalWireIndiaSpecificData | null;
	/** The recipient bank's bank and branch code, which Column requires for IDR wires to Indonesian banks. */
	indonesia?: MercuryCreatetransactionInternationalWireIndonesiaSpecificData | null;
	kazakhstan?: MercuryCreatetransactionInternationalWireKazakhstanSpecificData | null;
	pakistan?: MercuryCreatetransactionInternationalWirePakistanSpecificData | null;
	paraguay?: MercuryCreatetransactionInternationalWireParaguaySpecificData | null;
	philippines?: MercuryCreatetransactionInternationalWirePhilippinesSpecificData | null;
	russia?: MercuryCreatetransactionInternationalWireRussiaSpecificData | null;
	southAfrica?: MercuryCreatetransactionInternationalWireSouthAfricaSpecificData | null;
};

export type MercuryCreatetransactionInternationalWireDominicanRepublicSpecificData =
	{
		accountType?: MercuryCreatetransactionSwiftBankAccountType | null;
		legalId?: string | null;
	};

export type MercuryCreatetransactionInternationalWireHondurasSpecificData = {
	accountType?: MercuryCreatetransactionSwiftBankAccountType | null;
	legalId?: string | null;
};

export type MercuryCreatetransactionInternationalWireIndiaSpecificData = {
	ifscCode?: string | null;
};

/** Extra data for Indonesian recipients of international wires. Column requires it for IDR transfers to banks in Indonesia. */
export type MercuryCreatetransactionInternationalWireIndonesiaSpecificData = {
	/** The recipient bank's 3-digit bank code followed by its 4-digit branch code. */
	bankCode?: string | null;
};

export type MercuryCreatetransactionInternationalWireKazakhstanSpecificData = {
	legalId?: string | null;
};

export type MercuryCreatetransactionInternationalWirePakistanSpecificData = {
	legalId?: string | null;
	legalIdType?: MercuryCreatetransactionPakistaniLegalIdType | null;
};

export type MercuryCreatetransactionInternationalWireParaguaySpecificData = {
	legalId?: string | null;
};

export type MercuryCreatetransactionInternationalWirePhilippinesSpecificData = {
	routingNumber?: string | null;
};

export type MercuryCreatetransactionInternationalWireRoutingInfo = {
	address?: MercuryCreatetransactionAddressWithoutName | null;
	bankDetails?: MercuryCreatetransactionSwiftCodeData | null;
	correspondentInfo?: MercuryCreatetransactionInternationalWireCorrespondentInfo | null;
	countrySpecific?: MercuryCreatetransactionInternationalWireCountrySpecificData | null;
	emailAddress?: string | null;
	iban?: string | null;
	phoneNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryCreatetransactionInternationalWireRussiaSpecificData = {
	inn?: string | null;
};

export type MercuryCreatetransactionInternationalWireSouthAfricaSpecificData = {
	branchCode?: string | null;
};

/** Merchant information for card transactions */
export type MercuryCreatetransactionMerchantData = {
	/** The transaction amount in the smallest unit of the merchant's currency (e.g., cents for USD/EUR, yen for JPY, fils for BHD). For debits this is negative, for credits positive. Use 'merchantCurrency' to determine the appropriate decimal scaling: most currencies use 2 decimal places (divide by… */
	amount?: number | null;
	/** Mercury category for the merchant (e.g., "Restaurants", "Software") */
	category?: MercuryCreatetransactionMercuryCategory | null;
	/** 4-digit merchant category code (MCC) for card transactions */
	categoryCode?: string | null;
	/** ISO 4217 currency code of the merchant's currency (e.g., "EUR", "GBP", "JPY"). Nothing if not available. */
	currency?: MercuryCreatetransactionCurrencyCode | null;
	/** Merchant ID for card transactions */
	id?: string | null;
};

export type MercuryCreatetransactionMercuryCategory = string;

/** ID for the credit statement period */
export type MercuryCreatetransactionMercuryCreditAccountStatementPeriodId =
	string;

export type MercuryCreatetransactionPakistaniLegalIdType = string;

export type MercuryCreatetransactionRegion = string;

/** A Public API version of RelatedTransactionData. */
export type MercuryCreatetransactionRelatedTransactionData = {
	accountId?: MercuryCreatetransactionTransactionPartyId | null;
	amount?: number | null;
	id?: MercuryCreatetransactionTransactionMetadataId | null;
	relationKind?: MercuryCreatetransactionTransactionRelationKind | null;
};

export type MercuryCreatetransactionSwiftBankAccountType = string;

export type MercuryCreatetransactionSwiftCodeData = {
	bankCityState?: string | null;
	bankCountry?: MercuryCreatetransactionISO3166Alpha2 | null;
	bankName?: string | null;
};

export type MercuryCreatetransactionTransaction = {
	/** The external-facing account identifier for the Mercury account that owns this transaction */
	accountId?: MercuryCreatetransactionTransactionPartyId | null;
	/** Review and sync status of this transaction for the connected accounting integration (e.g. QuickBooks, Xero, NetSuite). A transaction with no accounting activity is pending with no timestamps. Null if the caller is not authorized to read accounting status, if the organization has no active… */
	accountingStatus?: MercuryCreatetransactionTransactionAccountingStatus | null;
	amount?: number | null;
	attachments?: Array<MercuryCreatetransactionTransactionAttachment> | null;
	bankDescription?: string | null;
	/** Id of the card behind this transaction, present on card payments and refunds (debit or credit); null otherwise, including for card-related fee transactions. Fetch the card's details (kind, cardholder, last four, etc.) via the Cards API (`GET /cards/{cardId}`). Supersedes the kind-specific… */
	cardId?: string | null;
	categoryData?: MercuryCreatetransactionCategoryData | null;
	/** Present for check deposits and mailed checks; Nothing otherwise. */
	checkNumber?: string | null;
	compliantWithReceiptPolicy?: boolean | null;
	counterpartyId?: MercuryCreatetransactionTransactionPartyId | null;
	counterpartyName?: string | null;
	counterpartyNickname?: string | null;
	createdAt?: MercuryCreatetransactionUTCTime | null;
	creditAccountPeriodId?: MercuryCreatetransactionMercuryCreditAccountStatementPeriodId | null;
	currencyExchangeInfo?: MercuryCreatetransactionCurrencyExchangeInfo | null;
	dashboardLink?: string | null;
	details?: MercuryCreatetransactionTransactionMethodData | null;
	estimatedDeliveryDate?: MercuryCreatetransactionUTCTime | null;
	externalMemo?: string | null;
	failedAt?: MercuryCreatetransactionUTCTime | null;
	feeId?: MercuryCreatetransactionTransactionMetadataId | null;
	/** Deprecated: use transactionGlAllocations instead. This field does not reflect GL codes assigned via Mercury auto-categorization rules. Preserved for backwards compatibility. */
	generalLedgerCodeName?: string | null;
	/** GL code allocations assigned to this transaction via a connected accounting software integration (e.g. QuickBooks, Xero, NetSuite). Each allocation has a GL code name and the amount allocated to it; amounts sum to the transaction total when the transaction is fully categorized. Empty if no GL… */
	glAllocations?: Array<MercuryCreatetransactionGlAllocation> | null;
	hasGeneratedReceipt?: boolean | null;
	id?: MercuryCreatetransactionTransactionMetadataId | null;
	kind?: MercuryCreatetransactionTransactionKind | null;
	/** Merchant information for card transactions, including the merchant category code (MCC), merchant ID, Mercury category, and for international transactions, the amount and currency in the merchant's local currency. Nothing for non-card transactions. */
	merchant?: MercuryCreatetransactionMerchantData | null;
	mercuryCategory?: MercuryCreatetransactionMercuryCategory | null;
	note?: string | null;
	postedAt?: MercuryCreatetransactionUTCTime | null;
	reasonForFailure?: string | null;
	relatedTransactions?: Array<MercuryCreatetransactionRelatedTransactionData> | null;
	requestId?: string | null;
	status?: MercuryCreatetransactionTransactionStatus | null;
	/** Present for transactions that have tracking numbers (e.g., RTP, ACH, wires); Nothing otherwise. */
	trackingNumber?: string | null;
};

/** A transaction's accounting review and sync status, for the accounting integration connected to the organization (e.g. QuickBooks, Xero, NetSuite). */
export type MercuryCreatetransactionTransactionAccountingStatus = {
	/** When the sync of the transaction to the accounting integration failed. Null if it has not failed. */
	erroredAt?: MercuryCreatetransactionUTCTime | null;
	/** When the transaction was excluded from accounting sync. Null if it is not excluded. */
	excludedAt?: MercuryCreatetransactionUTCTime | null;
	/** When the transaction was last marked as reviewed. Null if it has not been reviewed. */
	reviewedAt?: MercuryCreatetransactionUTCTime | null;
	/** Current review and sync status of the transaction. pending: not reviewed or synced yet, including transactions with no accounting activity. reviewed: marked as reviewed and ready to sync. syncing: a sync has started but not finished. synced: synced successfully. errored: the sync failed.… */
	status?: MercuryCreatetransactionAccountingSyncStatus | null;
	/** When a sync of the transaction to the accounting integration was started. This is the start of the sync, not its completion (see syncedAt). Null if no sync has been started. */
	syncStartedAt?: MercuryCreatetransactionUTCTime | null;
	/** When the transaction finished syncing to the accounting integration successfully. Null if it has not finished syncing. */
	syncedAt?: MercuryCreatetransactionUTCTime | null;
};

export type MercuryCreatetransactionTransactionAttachment = {
	attachmentType?: MercuryCreatetransactionTransactionAttachmentType | null;
	fileName?: string | null;
	/** The attachment's ID, the same `attachmentId` the upload endpoint returns. Null for `checkImage` attachments. */
	id?: MercuryCreatetransactionAttachmentId | null;
	url?: string | null;
};

export type MercuryCreatetransactionTransactionAttachmentType = string;

export type MercuryCreatetransactionTransactionKind = string;

/** ID for this transaction */
export type MercuryCreatetransactionTransactionMetadataId = string;

export type MercuryCreatetransactionTransactionMethodData = {
	address?: MercuryCreatetransactionAddressData | null;
	creditCardInfo?: MercuryCreatetransactionCreditCardInfo | null;
	debitCardInfo?: MercuryCreatetransactionDebitCardInfo | null;
	domesticWireRoutingInfo?: MercuryCreatetransactionDomesticWireRoutingInfo | null;
	electronicRoutingInfo?: MercuryCreatetransactionElectronicRoutingInfo | null;
	internationalWireRoutingInfo?: MercuryCreatetransactionInternationalWireRoutingInfo | null;
};

/** ID for a Mercury account. */
export type MercuryCreatetransactionTransactionPartyId = string;

export type MercuryCreatetransactionTransactionRelationKind = string;

export type MercuryCreatetransactionTransactionStatus = string;

export type MercuryCreatetransactionUSState = string;

export type MercuryCreatetransactionUTCTime = string;

/** ID for the webhook */
export type MercuryCreatewebhookApiWebhookEndpointId = string;

/** Webhook configuration details */
export type MercuryCreatewebhookApiWebhookResponse = {
	/** When the webhook was created */
	createdAt?: MercuryCreatewebhookUTCTime | null;
	/** Optional array of event types this webhook is subscribed to. Nothing means all events. */
	eventTypes?: Array<MercuryCreatewebhookWebhookEventType> | null;
	/** Optional array of resource field paths to filter events by. Nothing means no filtering. */
	filterPaths?: Array<MercuryCreatewebhookResourceField> | null;
	/** Unique identifier for the webhook endpoint */
	id?: MercuryCreatewebhookApiWebhookEndpointId | null;
	/** Webhook signing secret. Only returned on creation (POST), not on GET or UPDATE operations. */
	secret?: string | null;
	/** Current status of the webhook (active, paused, or disabled) */
	status?: MercuryCreatewebhookApiWebhookStatus | null;
	/** When the webhook was last updated */
	updatedAt?: MercuryCreatewebhookUTCTime | null;
	/** The URL that will receive webhook POST requests */
	url?: string | null;
};

/** The status of the webhook endpoint. 'active': delivering events normally. 'paused': paused by the user. 'disabled': automatically disabled by the system due to consecutive delivery failures. A disabled webhook can be reactivated by updating its status to 'active'. */
export type MercuryCreatewebhookApiWebhookStatus = string;

export type MercuryCreatewebhookResourceField = string;

export type MercuryCreatewebhookUTCTime = string;

export type MercuryCreatewebhookWebhookEventType = string;

/** The outcome of deleting one requested ledger: `deleted` is true, or `error` says why the ledger was not deleted. */
export type MercuryDeletebooksledgersBooksAPIDeleteLedgerResult = {
	/** Whether the ledger was deleted. */
	deleted?: boolean | null;
	/** Why the ledger was not deleted, when it wasn't. */
	error?: MercuryDeletebooksledgersBooksAPILedgerWriteError | null;
	/** The requested ledger ID. */
	ledgerId?: string | null;
};

/** Why one ledger in a bulk create, update, or delete failed. A failed item never fails the whole request; the other items still succeed or fail on their own. */
export type MercuryDeletebooksledgersBooksAPILedgerWriteError = {
	/** Stable code for the failure. */
	code?: MercuryDeletebooksledgersBooksAPILedgerWriteErrorCode | null;
	/** What went wrong and how to fix it, suitable to show to a user. */
	message?: string | null;
};

export type MercuryDeletebooksledgersBooksAPILedgerWriteErrorCode = string;

/** One result per distinct requested ledger ID, in request order. */
export type MercuryDeletebooksledgersDeleteBooksAPILedgersResponse = {
	/** How many items in `results` failed, each with an `error`. Zero exactly when every item succeeded. `succeededCount` plus `failedCount` always equals the number of `results`. */
	failedCount?: number | null;
	/** One result per distinct requested ledger ID, in request order. A failed item does not fail the others. */
	results?: Array<MercuryDeletebooksledgersBooksAPIDeleteLedgerResult> | null;
	/** How many items in `results` succeeded. */
	succeededCount?: number | null;
};

/** A bill, invoice, or payroll run after the match or unmatch. A payroll run's amounts are signed, negative for a reversal run, as `getBooksPayrollRun` reports them. */
export type MercuryDeletebookspaymentapplicationsBooksAPIPaymentApplicationAccrualSource =
	{
		/** The total of the adjustments booked against it, in dollars. */
		amountAdjusted?: MercuryDeletebookspaymentapplicationsDollar | null;
		/** The amount still owed, in dollars. */
		amountOutstanding?: MercuryDeletebookspaymentapplicationsDollar | null;
		/** The total of the payments applied to it, in dollars. */
		amountPaid?: MercuryDeletebookspaymentapplicationsDollar | null;
		/** The status shown in Mercury, which also tells overdue and partially paid ones apart. */
		displayStatus?: MercuryDeletebookspaymentapplicationsBooksAccrualSourceDisplayStatus | null;
		/** The ID of the bill, invoice, or payroll run. */
		id?: string | null;
		/** The status of the bill, invoice, or payroll run. */
		status?: MercuryDeletebookspaymentapplicationsBooksAccrualSourceStatus | null;
	};

/** The line entry after the match or unmatch. */
export type MercuryDeletebookspaymentapplicationsBooksAPIPaymentApplicationLineEntry =
	{
		/** The unsigned amount of the line entry, in dollars. */
		amount?: MercuryDeletebookspaymentapplicationsDollar | null;
		/** How much of the line entry is booked as line-level adjustments. 0 after an unmatch. */
		amountAdjusted?: MercuryDeletebookspaymentapplicationsDollar | null;
		/** How much of the line entry is applied to bills or invoices. 0 after an unmatch. */
		amountApplied?: MercuryDeletebookspaymentapplicationsDollar | null;
		/** The ID of the line entry, the one in the request path. */
		id?: string | null;
		/** The ID of the line entry's journal entry. */
		journalEntryId?: string | null;
		/** The ID of the transaction the line entry belongs to, as `getBooksTransaction` takes it. Omitted when the line entry isn't a transaction's. */
		transactionId?: string | null;
	};

/** The result of matching a line entry to bills or invoices, or of unmatching it from its bills, invoices, and payroll runs. Both operations return this shape. */
export type MercuryDeletebookspaymentapplicationsBooksAPIPaymentApplicationsResponse =
	{
		/** The bills the request matched or unmatched. Empty when the request matched invoices or the unmatch removed no bill. */
		bills?: Array<MercuryDeletebookspaymentapplicationsBooksAPIPaymentApplicationAccrualSource> | null;
		/** The invoices the request matched or unmatched. Empty when the request matched bills or the unmatch removed no invoice. */
		invoices?: Array<MercuryDeletebookspaymentapplicationsBooksAPIPaymentApplicationAccrualSource> | null;
		/** The line entry. */
		lineEntry?: MercuryDeletebookspaymentapplicationsBooksAPIPaymentApplicationLineEntry | null;
		/** The payroll runs the unmatch removed, one per run, whether the line entry was matched to the whole run or to its lines. Always empty for a match. */
		payrollRuns?: Array<MercuryDeletebookspaymentapplicationsBooksAPIPaymentApplicationAccrualSource> | null;
	};

export type MercuryDeletebookspaymentapplicationsBooksAccrualSourceDisplayStatus =
	string;

export type MercuryDeletebookspaymentapplicationsBooksAccrualSourceStatus =
	string;

/** A dollar amount */
export type MercuryDeletebookspaymentapplicationsDollar = number;

/** Represents an expense category for transaction classification. */
export type MercuryEditcategoryCategoryData = {
	/** The ID of the category */
	id?: MercuryEditcategoryCategoryId | null;
	/** The name of the category */
	name?: string | null;
	/** Whether this category is applicable to card transactions */
	visibleForCardSpend?: boolean | null;
	/** Whether this category is applicable to all other transaction kinds */
	visibleForOther?: boolean | null;
	/** Whether this category is applicable to expense reimbursement transactions */
	visibleForReimbursements?: boolean | null;
};

/** ID for the category */
export type MercuryEditcategoryCategoryId = string;

export type MercuryFreezecardCard = {
	/** The Mercury account this card is associated with. */
	accountId?: string | null;
	/** One entry per active budget linked to this card and cardholder. Empty under cardLimit, or when this response has no active budget for the cardholder. */
	budgets?: Array<MercuryFreezecardCardBudget> | null;
	/** Mercury spend-category locks applied to this card, in no particular order. Empty when the card has no category restrictions. */
	categoryLocks?: Array<MercuryFreezecardMercuryCategory> | null;
	/** Timestamp when the card was issued. */
	createdAt?: MercuryFreezecardUTCTime | null;
	/** Month and year the card expires. */
	expiration?: MercuryFreezecardCardExpiration | null;
	/** Unique identifier for the card. */
	id?: string | null;
	/** Whether the card is managed by the agentic spend-management agent. Only agent cards can have their full details revealed. */
	isAgentCard?: boolean | null;
	/** Whether the card closes automatically after its first approved purchase. A used single-use card reports a @singleUseConsumed@ status. */
	isSingleUse?: boolean | null;
	/** Whether the card is a debit or credit card. */
	kind?: MercuryFreezecardCardKind | null;
	/** Last four digits of the card's primary account number (PAN). */
	lastFour?: string | null;
	/** Merchant lock applied to this card. Present only when the card is locked to a single merchant; otherwise omitted. */
	merchantLock?: MercuryFreezecardMerchantInfo | null;
	/** Cardholder name printed on the card. */
	nameOnCard?: string | null;
	/** Optional user-assigned label for the card. */
	nickname?: string | null;
	/** Activation state of a physical card. Null for virtual cards. */
	physicalCardStatus?: MercuryFreezecardPhysicalCardStatus | null;
	/** Card-level spending controls. This is null when card-level limits are unavailable, including for credit cards governed by budgets. For debit cards, this includes the underlying card limits even when budgets govern purchase spending. In budget mode, the transaction limit does not gate purchases,… */
	spendLimit?: MercuryFreezecardSpendLimit | null;
	/** Whether card-level limits or budgets govern purchase spending. */
	spendLimitType?: MercuryFreezecardSpendLimitType | null;
	/** Current lifecycle state of the card. */
	status?: MercuryFreezecardCardStatus | null;
	/** Whether the card is virtual (digital-only) or physical (printed, supports ATM). */
	type?: MercuryFreezecardCardType | null;
	/** Timestamp of the last modification to the card or its settings. */
	updatedAt?: MercuryFreezecardUTCTime | null;
	/** Mercury User who owns the card. */
	userId?: string | null;
};

/** Current-cycle limits for one budget linked to this card and cardholder. */
export type MercuryFreezecardCardBudget = {
	/** The cardholder's spend limit for the current budget cycle, in cents. */
	amountCents?: number | null;
	/** Unique identifier for a budget */
	id?: string | null;
	/** Display name of the budget. */
	name?: string | null;
	/** Current-cycle limit minus recorded spend, clamped at zero, in cents. Authorization also uses cached allocations and in-flight holds, so its available amount may differ. */
	remainingAmountCents?: number | null;
};

/** Month and year the card expires. */
export type MercuryFreezecardCardExpiration = {
	/** Calendar month. */
	month?: number | null;
	/** Four-digit calendar year. */
	year?: number | null;
};

export type MercuryFreezecardCardKind = string;

export type MercuryFreezecardCardStatus = string;

export type MercuryFreezecardCardType = string;

export type MercuryFreezecardMerchantId = string;

/** Information about a merchant that can be used for spend controls like merchant locking. */
export type MercuryFreezecardMerchantInfo = {
	id?: MercuryFreezecardMerchantId | null;
	name?: string | null;
};

export type MercuryFreezecardMercuryCategory = string;

export type MercuryFreezecardPhysicalCardStatus = string;

/** Spending controls applied to a card */
export type MercuryFreezecardSpendLimit = {
	/** Maximum total spend allowed per interval, in cents. */
	amountCents?: number | null;
	/** Maximum ATM withdrawal allowed per interval, in cents. Null for virtual cards and credit cards. */
	atmAmountCents?: number | null;
	/** Rolling window the limit applies to. Has no effect on single-use cards, which close after their first approved purchase. */
	interval?: MercuryFreezecardSpendLimitInterval | null;
};

export type MercuryFreezecardSpendLimitInterval = string;

export type MercuryFreezecardSpendLimitType = string;

export type MercuryFreezecardUTCTime = string;

/** Deprecated account card representation, used by the @/v1/account\/:id\/cards@ endpoint. */
export type MercuryGetaccountcardsAccountCard = {
	cardId?: string | null;
	createdAt?: MercuryGetaccountcardsUTCTime | null;
	lastFourDigits?: string | null;
	nameOnCard?: string | null;
	network?: MercuryGetaccountcardsCardNetwork | null;
	physicalCardStatus?: MercuryGetaccountcardsPhysicalCardStatus | null;
	spendLimit?: MercuryGetaccountcardsSpendLimit | null;
	status?: MercuryGetaccountcardsCardStatus | null;
	type?: MercuryGetaccountcardsCardType | null;
	updatedAt?: MercuryGetaccountcardsUTCTime | null;
	userId?: string | null;
};

export type MercuryGetaccountcardsAccountCardsResponse = {
	cards?: Array<MercuryGetaccountcardsAccountCard> | null;
};

export type MercuryGetaccountcardsCardNetwork = string;

export type MercuryGetaccountcardsCardStatus = string;

export type MercuryGetaccountcardsCardType = string;

export type MercuryGetaccountcardsPhysicalCardStatus = string;

/** Spending controls applied to a card */
export type MercuryGetaccountcardsSpendLimit = {
	/** Maximum total spend allowed per interval, in cents. */
	amountCents?: number | null;
	/** Maximum ATM withdrawal allowed per interval, in cents. Null for virtual cards and credit cards. */
	atmAmountCents?: number | null;
	/** Rolling window the limit applies to. Has no effect on single-use cards, which close after their first approved purchase. */
	interval?: MercuryGetaccountcardsSpendLimitInterval | null;
};

export type MercuryGetaccountcardsSpendLimitInterval = string;

export type MercuryGetaccountcardsUTCTime = string;

export type MercuryGetaccountsAccount = {
	accountNumber?: string | null;
	availableBalance?: number | null;
	canReceiveTransactions?: boolean | null;
	/** Whether this account's partner bank supports sending real-time payments. Sending one also requires the recipient's routing number to be RTP-eligible. */
	canSendRealTimePayments?: boolean | null;
	createdAt?: MercuryGetaccountsUTCTime | null;
	currentBalance?: number | null;
	dashboardLink?: string | null;
	id?: MercuryGetaccountsTransactionPartyId | null;
	kind?: string | null;
	legalBusinessName?: string | null;
	name?: string | null;
	nickname?: string | null;
	routingNumber?: string | null;
	status?: MercuryGetaccountsAccountStatus | null;
	type?: MercuryGetaccountsAccountType | null;
};

export type MercuryGetaccountsAccountStatus = string;

export type MercuryGetaccountsAccountType = string;

/** Paginated response containing a list of accounts. | Use the page cursor information to fetch additional pages of accounts. */
export type MercuryGetaccountsAccountsPaginatedResponse = {
	/** List of accounts in the current page */
	accounts?: Array<MercuryGetaccountsAccount> | null;
	/** Pagination information including cursors for navigating to next/previous pages */
	page?: {
		nextPage?: MercuryGetaccountsTransactionPartyId | null;
		previousPage?: MercuryGetaccountsTransactionPartyId | null;
	} | null;
};

/** ID for a Mercury account. */
export type MercuryGetaccountsTransactionPartyId = string;

export type MercuryGetaccountsUTCTime = string;

/** ID for the account statement */
export type MercuryGetaccountstatementsAccountStatementId = string;

export type MercuryGetaccountstatementsAccountStatementTransaction = {
	createdAt?: MercuryGetaccountstatementsUTCTime | null;
	id?: MercuryGetaccountstatementsTransactionMetadataId | null;
	postedAt?: MercuryGetaccountstatementsUTCTime | null;
};

export type MercuryGetaccountstatementsAddress = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryGetaccountstatementsISO3166Alpha2 | null;
	name?: string | null;
	postalCode?: string | null;
	region?: MercuryGetaccountstatementsRegion | null;
};

export type MercuryGetaccountstatementsDepositoryAccountStatement = {
	accountNumber?: string | null;
	companyLegalAddress?: MercuryGetaccountstatementsAddress | null;
	companyLegalName?: string | null;
	downloadUrl?: string | null;
	ein?: string | null;
	endDate?: MercuryGetaccountstatementsUTCTime | null;
	endingBalance?: MercuryGetaccountstatementsDollar | null;
	id?: MercuryGetaccountstatementsAccountStatementId | null;
	routingNumber?: string | null;
	startDate?: MercuryGetaccountstatementsUTCTime | null;
	transactions?: Array<MercuryGetaccountstatementsAccountStatementTransaction> | null;
};

/** Paginated response for depository account statements (v1 API) */
export type MercuryGetaccountstatementsDepositoryAccountStatementsPaginatedResponse =
	{
		page?: {
			nextPage?: MercuryGetaccountstatementsAccountStatementId | null;
			previousPage?: MercuryGetaccountstatementsAccountStatementId | null;
		} | null;
		statements?: Array<MercuryGetaccountstatementsDepositoryAccountStatement> | null;
	};

/** A dollar amount */
export type MercuryGetaccountstatementsDollar = number;

export type MercuryGetaccountstatementsISO3166Alpha2 = string;

export type MercuryGetaccountstatementsRegion = string;

/** ID for this transaction */
export type MercuryGetaccountstatementsTransactionMetadataId = string;

export type MercuryGetaccountstatementsUTCTime = string;

/** An active auto-transfer rule. */
export type MercuryGetautotransferrulesAutoTransferRule = {
	/** The account whose balance the rule manages. */
	controlledAccountId?: MercuryGetautotransferrulesTransactionPartyId | null;
	/** A sentence describing what the rule does. */
	description?: string | null;
	/** The rule's kind and its kind-specific details. */
	details?: MercuryGetautotransferrulesAutoTransferRuleKind | null;
	/** How often the rule runs, e.g. "Every business day". */
	frequency?: string | null;
	/** The rule's ID. Editing a rule replaces it with a new version that has a new ID. */
	id?: MercuryGetautotransferrulesUUID | null;
	/** Whether the rule is paused. */
	isPaused?: boolean | null;
	/** The rule's name, as shown in the Mercury dashboard. */
	name?: string | null;
	/** When the rule next runs, if scheduled. */
	nextTransferAt?: MercuryGetautotransferrulesUTCTime | null;
	/** A nickname the user gave the rule, if any. */
	nickname?: string | null;
};

/** Distributes fixed amounts from the controlled account to one or more reservoir accounts. */
export type MercuryGetautotransferrulesAutoTransferRuleDistributeAmount = {
	/** The reservoir accounts and the amount each receives. */
	reservoirAccounts?: Array<MercuryGetautotransferrulesAutoTransferRuleReservoirAmount> | null;
};

/** Distributes a percentage of the controlled account's balance to one or more reservoir accounts. */
export type MercuryGetautotransferrulesAutoTransferRuleDistributePercentage = {
	/** The reservoir accounts and the percentage each receives. */
	reservoirAccounts?: Array<MercuryGetautotransferrulesAutoTransferRuleReservoirPercentage> | null;
};

export type MercuryGetautotransferrulesAutoTransferRuleKind =
	| {
			contents?: MercuryGetautotransferrulesAutoTransferRuleDistributeAmount | null;
			kind?: string | null;
	  }
	| {
			contents?: MercuryGetautotransferrulesAutoTransferRuleDistributePercentage | null;
			kind?: string | null;
	  }
	| {
			contents?: MercuryGetautotransferrulesAutoTransferRuleMaintainTargetBalance | null;
			kind?: string | null;
	  };

/** Keeps the controlled account's balance near a target by moving money between it and a reservoir account. When the balance moves outside the bounds, the rule moves exactly enough money to bring it back to targetBalance. A rule with both bounds equal to targetBalance moves money whenever the… */
export type MercuryGetautotransferrulesAutoTransferRuleMaintainTargetBalance = {
	/** When the controlled account's balance falls below this, money moves in from the reservoir account. Omitted when the rule never moves money in. */
	lowerBound?: MercuryGetautotransferrulesDollar | null;
	/** The reservoir account money is moved to or from. */
	reservoirAccountId?: MercuryGetautotransferrulesTransactionPartyId | null;
	/** The balance the rule brings the controlled account back to. Never below lowerBound or above upperBound. */
	targetBalance?: MercuryGetautotransferrulesDollar | null;
	/** When the controlled account's balance rises above this, money moves out to the reservoir account. Omitted when the rule never moves money out. */
	upperBound?: MercuryGetautotransferrulesDollar | null;
};

/** A reservoir account and the fixed amount a distribute rule moves to it. */
export type MercuryGetautotransferrulesAutoTransferRuleReservoirAmount = {
	/** The reservoir account. */
	accountId?: MercuryGetautotransferrulesTransactionPartyId | null;
	/** The amount moved to this account each time the rule runs. */
	amount?: MercuryGetautotransferrulesDollar | null;
};

/** A reservoir account and the share of the controlled account's balance a distribute rule moves to it. */
export type MercuryGetautotransferrulesAutoTransferRuleReservoirPercentage = {
	/** The reservoir account. */
	accountId?: MercuryGetautotransferrulesTransactionPartyId | null;
	/** The percentage, 0 through 100, of the controlled account's balance moved to this account. */
	percentage?: number | null;
};

/** A page of the organization's active auto-transfer rules. */
export type MercuryGetautotransferrulesAutoTransferRulesResponse = {
	/** Cursors for navigating to the next and previous pages. */
	page?: {
		nextPage?: MercuryGetautotransferrulesUUID | null;
		previousPage?: MercuryGetautotransferrulesUUID | null;
	} | null;
	/** Rules in the current page. */
	rules?: Array<MercuryGetautotransferrulesAutoTransferRule> | null;
};

/** A dollar amount */
export type MercuryGetautotransferrulesDollar = number;

/** ID for a Mercury account. */
export type MercuryGetautotransferrulesTransactionPartyId = string;

export type MercuryGetautotransferrulesUTCTime = string;

export type MercuryGetautotransferrulesUUID = string;

/** An income statement or balance sheet broken down into columns. */
export type MercuryGetbooksbalancesheetBooksAPIReport = {
	/** The report's columns, in chronological order. */
	columns?: Array<MercuryGetbooksbalancesheetBooksAPIReportColumn> | null;
	/** System-calculated equity amounts. Present on balance sheets; omitted on income statements. */
	retainedEarnings?: MercuryGetbooksbalancesheetBooksAPIRetainedEarnings | null;
	/** The report's top-level rows. */
	rows?: Array<MercuryGetbooksbalancesheetBooksAPIReportRow> | null;
};

/** A report column. The amount lists on each row are ordered to match the report's columns. */
export type MercuryGetbooksbalancesheetBooksAPIReportColumn = {
	/** The last day (inclusive) of the column that falls between the Books entries start date and today. Omitted, along with @startDate@, when no day of the column falls in that window. */
	endDate?: MercuryGetbooksbalancesheetDay | null;
	/** Whether @startDate@ and @endDate@ cover fewer days than the column's label, because the label extends before the Books entries start date or after today. Always true when @startDate@ and @endDate@ are omitted. */
	isPartial?: boolean | null;
	/** The column's name: @yyyy@ (yearly), @yyyy-Qn@ (quarterly), @yyyy-MM@ (monthly), @yyyy-MM-dd@ (daily), or @yyyy-MM-dd - yyyy-MM-dd@ when the report is not broken down by period. */
	label?: string | null;
	/** The first day (inclusive) of the column that falls between the Books entries start date and today. Omitted, along with @endDate@, when no day of the column falls in that window. */
	startDate?: MercuryGetbooksbalancesheetDay | null;
};

/** A row in an income statement or balance sheet. */
export type MercuryGetbooksbalancesheetBooksAPIReportRow = {
	/** The row's own amount for each column, excluding its children. Not signed for display: positive on the row's @debitCredit@ side and negative on the opposite side. Zero on summary rows. */
	amounts?: Array<MercuryGetbooksbalancesheetDollar> | null;
	/** The rows nested under this row. */
	children?: Array<MercuryGetbooksbalancesheetBooksAPIReportRow> | null;
	/** The side on which the row's @amounts@ and @totalAmounts@ are positive. On a ledger row, it is the ledger's own side. On a summary row, it is the normal side of its type: debit for asset and expense, and credit for liability, equity, and revenue. On a computed row of a profit and loss statement,… */
	debitCredit?: MercuryGetbooksbalancesheetBooksDebitCredit | null;
	/** The ledger this row represents. Omitted unless @rowKind@ is @ledger@. */
	ledgerId?: string | null;
	/** The ledger name, the summary heading, or the name of the calculated metric. */
	name?: string | null;
	/** The parent ledger of this row's ledger, if it is nested. */
	parentId?: string | null;
	/** What the row represents. */
	rowKind?: MercuryGetbooksbalancesheetBooksAPIReportRowKind | null;
	/** The ledger/account number used for chart ordering. Omitted unless @rowKind@ is @ledger@. */
	sortCode?: string | null;
	/** The ledger's more specific accounting classification. Omitted unless @rowKind@ is @ledger@. */
	subType?: MercuryGetbooksbalancesheetBooksLedgerSubType | null;
	/** The row's amount for each column, including all of its children, positive on the row's @debitCredit@ side. A child, or on a summary row a ledger in its group, whose @debitCredit@ is opposite to this row's is subtracted. */
	totalAmounts?: Array<MercuryGetbooksbalancesheetDollar> | null;
	/** The top-level accounting classification of the row's ledger or summary grouping. Omitted on @computed@ rows. */
	type?: MercuryGetbooksbalancesheetBooksLedgerType | null;
};

export type MercuryGetbooksbalancesheetBooksAPIReportRowKind = string;

/** System-calculated equity amounts that are added to the Retained Earnings and Current Year Earnings ledger rows. */
export type MercuryGetbooksbalancesheetBooksAPIRetainedEarnings = {
	/** For each column, current-year revenues minus current-year expenses, before journal entries posted to the Current Year Earnings ledger. */
	calculatedCurrentYearEarnings?: Array<MercuryGetbooksbalancesheetDollar> | null;
	/** For each column, prior-year revenues minus prior-year expenses, before journal entries posted to the Retained Earnings ledger. */
	calculatedRetainedEarnings?: Array<MercuryGetbooksbalancesheetDollar> | null;
};

export type MercuryGetbooksbalancesheetBooksDebitCredit = string;

export type MercuryGetbooksbalancesheetBooksLedgerSubType = string;

export type MercuryGetbooksbalancesheetBooksLedgerType = string;

export type MercuryGetbooksbalancesheetDay = string;

/** A dollar amount */
export type MercuryGetbooksbalancesheetDollar = number;

/** A bill (accounts payable) recorded in Books, with its lines and the payments applied to it. */
export type MercuryGetbooksbillBooksAPIBill = {
	/** The amount still owed after applied payments, in dollars. */
	amountRemaining?: MercuryGetbooksbillDollar | null;
	/** The status as shown to users, derived from `status`, the due date, and payments: also `overdue` (open and past due) and `partiallyPaid` (open with some payment applied). */
	displayStatus?: MercuryGetbooksbillBooksAccrualSourceDisplayStatus | null;
	/** The due date. Omitted when none is set. */
	dueDate?: MercuryGetbooksbillDay | null;
	/** The bill date. */
	effectiveDate?: MercuryGetbooksbillDay | null;
	/** The total of all lines, in dollars. */
	grossAmount?: MercuryGetbooksbillDollar | null;
	/** The identifier of the bill. */
	id?: string | null;
	/** The line items. */
	lines?: Array<MercuryGetbooksbillBooksAPIBillLine> | null;
	/** The bill's notes or memo. Omitted when it has none. */
	notes?: string | null;
	/** The payments applied. Empty when none. */
	paymentApplications?: Array<MercuryGetbooksbillBooksAPIBillPaymentApplication> | null;
	/** The bill number. Omitted when it has none. */
	referenceNumber?: string | null;
	/** The stored lifecycle status: `draft`, `open`, `processing`, `paid`, or `cancelled`. */
	status?: MercuryGetbooksbillBooksAccrualSourceStatus | null;
	/** The vendor the bill is owed to. Omitted when the bill has no vendor. */
	vendor?: MercuryGetbooksbillBooksAPIBillVendor | null;
};

/** A line item of a bill. */
export type MercuryGetbooksbillBooksAPIBillLine = {
	/** The line's amount, in dollars. */
	amount?: MercuryGetbooksbillDollar | null;
	/** The line's description. */
	description?: string | null;
	/** The identifier of the line. */
	id?: string | null;
	/** The identifier of the ledger (general ledger account) the line posts to, such as an expense ledger. */
	ledgerId?: string | null;
};

/** A payment applied to a bill: part or all of a journal entry line entry, such as a bank transaction's, matched against it. */
export type MercuryGetbooksbillBooksAPIBillPaymentApplication = {
	/** The amount of the line entry applied to this bill, in dollars. */
	amount?: MercuryGetbooksbillDollar | null;
	/** The identifier of the line entry applied as payment. */
	lineEntryId?: string | null;
};

/** The vendor a bill is owed to. The id is the Books counterparty id (never a Bill Pay recipient id); the name is inlined because there is no public counterparties endpoint yet, so a bare id would be unusable. */
export type MercuryGetbooksbillBooksAPIBillVendor = {
	/** The Books counterparty ID of the vendor. This is not a recipient ID. */
	id?: MercuryGetbooksbillBooksCounterpartyId | null;
	/** The vendor's name. When the counterparty is linked to a Bill Pay recipient, this is the recipient's current name; otherwise it falls back to the name snapshotted on the Books counterparty. */
	name?: string | null;
};

export type MercuryGetbooksbillBooksAccrualSourceDisplayStatus = string;

export type MercuryGetbooksbillBooksAccrualSourceStatus = string;

/** ID for this books counterparty */
export type MercuryGetbooksbillBooksCounterpartyId = string;

export type MercuryGetbooksbillDay = string;

/** A dollar amount */
export type MercuryGetbooksbillDollar = number;

/** A single bill (accounts payable), as returned by the retrieve-one endpoint. The @bill@ is the same item shape as an element of @GET /bills@. */
export type MercuryGetbooksbillGetBooksAPIBillResponse = {
	/** The requested bill. */
	bill?: MercuryGetbooksbillBooksAPIBill | null;
};

/** A bill (accounts payable) recorded in Books, with its lines and the payments applied to it. */
export type MercuryGetbooksbillsBooksAPIBill = {
	/** The amount still owed after applied payments, in dollars. */
	amountRemaining?: MercuryGetbooksbillsDollar | null;
	/** The status as shown to users, derived from `status`, the due date, and payments: also `overdue` (open and past due) and `partiallyPaid` (open with some payment applied). */
	displayStatus?: MercuryGetbooksbillsBooksAccrualSourceDisplayStatus | null;
	/** The due date. Omitted when none is set. */
	dueDate?: MercuryGetbooksbillsDay | null;
	/** The bill date. */
	effectiveDate?: MercuryGetbooksbillsDay | null;
	/** The total of all lines, in dollars. */
	grossAmount?: MercuryGetbooksbillsDollar | null;
	/** The identifier of the bill. */
	id?: string | null;
	/** The line items. */
	lines?: Array<MercuryGetbooksbillsBooksAPIBillLine> | null;
	/** The bill's notes or memo. Omitted when it has none. */
	notes?: string | null;
	/** The payments applied. Empty when none. */
	paymentApplications?: Array<MercuryGetbooksbillsBooksAPIBillPaymentApplication> | null;
	/** The bill number. Omitted when it has none. */
	referenceNumber?: string | null;
	/** The stored lifecycle status: `draft`, `open`, `processing`, `paid`, or `cancelled`. */
	status?: MercuryGetbooksbillsBooksAccrualSourceStatus | null;
	/** The vendor the bill is owed to. Omitted when the bill has no vendor. */
	vendor?: MercuryGetbooksbillsBooksAPIBillVendor | null;
};

/** A line item of a bill. */
export type MercuryGetbooksbillsBooksAPIBillLine = {
	/** The line's amount, in dollars. */
	amount?: MercuryGetbooksbillsDollar | null;
	/** The line's description. */
	description?: string | null;
	/** The identifier of the line. */
	id?: string | null;
	/** The identifier of the ledger (general ledger account) the line posts to, such as an expense ledger. */
	ledgerId?: string | null;
};

/** A payment applied to a bill: part or all of a journal entry line entry, such as a bank transaction's, matched against it. */
export type MercuryGetbooksbillsBooksAPIBillPaymentApplication = {
	/** The amount of the line entry applied to this bill, in dollars. */
	amount?: MercuryGetbooksbillsDollar | null;
	/** The identifier of the line entry applied as payment. */
	lineEntryId?: string | null;
};

/** The vendor a bill is owed to. The id is the Books counterparty id (never a Bill Pay recipient id); the name is inlined because there is no public counterparties endpoint yet, so a bare id would be unusable. */
export type MercuryGetbooksbillsBooksAPIBillVendor = {
	/** The Books counterparty ID of the vendor. This is not a recipient ID. */
	id?: MercuryGetbooksbillsBooksCounterpartyId | null;
	/** The vendor's name. When the counterparty is linked to a Bill Pay recipient, this is the recipient's current name; otherwise it falls back to the name snapshotted on the Books counterparty. */
	name?: string | null;
};

export type MercuryGetbooksbillsBooksAccrualSourceDisplayStatus = string;

export type MercuryGetbooksbillsBooksAccrualSourceStatus = string;

/** ID for this books counterparty */
export type MercuryGetbooksbillsBooksCounterpartyId = string;

export type MercuryGetbooksbillsDay = string;

/** A dollar amount */
export type MercuryGetbooksbillsDollar = number;

/** One page of a Books instance's bills. */
export type MercuryGetbooksbillsGetBooksAPIBillsResponse = {
	/** The bills on this page. */
	bills?: Array<MercuryGetbooksbillsBooksAPIBill> | null;
	/** Present when more results match the request. Pass it back as `pageToken`, with the same other parameters, to fetch the next page, and keep doing so until a response has no `nextPageToken`. */
	nextPageToken?: string | null;
	/** Present when there is an earlier page. Pass it back as `pageToken`, with the same other parameters, to fetch the previous page. */
	prevPageToken?: string | null;
};

/** The cash balance of a cash ledger at the start or end of each column of a cash flow report. */
export type MercuryGetbookscashflowBooksAPICashBalanceRow = {
	/** For each column, the ledger's own debit balance, excluding its children. */
	balances?: Array<MercuryGetbookscashflowDollar> | null;
	/** The ledgers nested under this ledger. */
	children?: Array<MercuryGetbookscashflowBooksAPICashBalanceRow> | null;
	/** The cash ledger this row represents. */
	ledgerId?: string | null;
	/** The ledger's display name. */
	name?: string | null;
	/** The parent ledger, if this ledger is nested. */
	parentId?: string | null;
	/** The ledger/account number used for chart ordering. */
	sortCode?: string | null;
	/** For each column, the debit balance of the ledger and all of its children. */
	totalBalances?: Array<MercuryGetbookscashflowDollar> | null;
};

/** Net cash movement through a ledger in each column of a cash flow report. */
export type MercuryGetbookscashflowBooksAPICashFlowLedgerRow = {
	/** The ledgers nested under this ledger. */
	children?: Array<MercuryGetbookscashflowBooksAPICashFlowLedgerRow> | null;
	/** The ledger this row represents. */
	ledgerId?: string | null;
	/** The ledger's display name. */
	name?: string | null;
	/** For each column, the sum of the ledger's own cash line entries, excluding its children. */
	netCashFlows?: Array<MercuryGetbookscashflowDollar> | null;
	/** The parent ledger, if this ledger is nested. */
	parentId?: string | null;
	/** For each column, the sum of the cash line entries in the ledger and all of its children. */
	totalNetCashFlows?: Array<MercuryGetbookscashflowDollar> | null;
};

/** A cash flow report broken down into columns. */
export type MercuryGetbookscashflowBooksAPICashFlowReport = {
	/** The report's columns, in chronological order. */
	columns?: Array<MercuryGetbookscashflowBooksAPIReportColumn> | null;
	/** The top-level cash ledgers' balances at the end of each column. */
	endingBalances?: Array<MercuryGetbookscashflowBooksAPICashBalanceRow> | null;
	/** For each column, the total debit balance of all cash ledgers at the end of the column. */
	endingCashBalances?: Array<MercuryGetbookscashflowDollar> | null;
	/** The top-level ledgers that cash moved through. */
	ledgers?: Array<MercuryGetbookscashflowBooksAPICashFlowLedgerRow> | null;
	/** The top-level cash ledgers' balances at the start of each column. */
	startingBalances?: Array<MercuryGetbookscashflowBooksAPICashBalanceRow> | null;
	/** For each column, the total debit balance of all cash ledgers at the start of the column. */
	startingCashBalances?: Array<MercuryGetbookscashflowDollar> | null;
};

/** A report column. The amount lists on each row are ordered to match the report's columns. */
export type MercuryGetbookscashflowBooksAPIReportColumn = {
	/** The last day (inclusive) of the column that falls between the Books entries start date and today. Omitted, along with @startDate@, when no day of the column falls in that window. */
	endDate?: MercuryGetbookscashflowDay | null;
	/** Whether @startDate@ and @endDate@ cover fewer days than the column's label, because the label extends before the Books entries start date or after today. Always true when @startDate@ and @endDate@ are omitted. */
	isPartial?: boolean | null;
	/** The column's name: @yyyy@ (yearly), @yyyy-Qn@ (quarterly), @yyyy-MM@ (monthly), @yyyy-MM-dd@ (daily), or @yyyy-MM-dd - yyyy-MM-dd@ when the report is not broken down by period. */
	label?: string | null;
	/** The first day (inclusive) of the column that falls between the Books entries start date and today. Omitted, along with @endDate@, when no day of the column falls in that window. */
	startDate?: MercuryGetbookscashflowDay | null;
};

export type MercuryGetbookscashflowDay = string;

/** A dollar amount */
export type MercuryGetbookscashflowDollar = number;

/** A categorization rule: when a transaction matches all its `conditions`, Books applies its `outputs`, such as categorizing the transaction to a ledger. Only rules that Books can represent are listed: a rule with a condition or output outside this vocabulary (for example, an accounting-integration… */
export type MercuryGetbookscategorizationrulesBooksAPICategorizationRule = {
	/** The conditions a transaction must match. At least one; every condition must match (logical AND). There is no OR: an "any of" rule is written as separate rules. */
	conditions?: Array<MercuryGetbookscategorizationrulesBooksAPICategorizationRuleCondition> | null;
	/** The display name of the general ledger (GL) account the rule categorizes to. Absent when the rule sets none. */
	glCodeName?: string | null;
	/** The rule's stable identifier. */
	id?: string | null;
	/** The last time the rule matched a transaction. Absent if it never has. */
	lastApplied?: MercuryGetbookscategorizationrulesUTCTime | null;
	/** What the rule applies to a matching transaction. At least one. */
	outputs?: Array<MercuryGetbookscategorizationrulesBooksAPICategorizationRuleOutput> | null;
	/** Whether the rule currently categorizes transactions. */
	status?: MercuryGetbookscategorizationrulesBooksAPICategorizationRuleStatus | null;
};

/** Matches transactions whose amount compares to a threshold (`tag`: `amount`). The amount is signed: money in (credits) is positive and money out (debits) is negative, and the threshold is compared against it as is, so `lessThan` `-50` matches outflows of more than $50. A range is two amount… */
export type MercuryGetbookscategorizationrulesBooksAPICategorizationRuleAmountCondition =
	{
		/** The threshold, in dollars. Signed like the transaction amount: positive for money in, negative for money out. */
		amount?: MercuryGetbookscategorizationrulesDollar | null;
		/** How to compare the transaction amount to `amount`. */
		operator?: MercuryGetbookscategorizationrulesBooksAPICategorizationRuleAmountOperator | null;
	};

export type MercuryGetbookscategorizationrulesBooksAPICategorizationRuleAmountOperator =
	string;

/** A condition a transaction must match for a categorization rule to apply. `tag` says which condition it is (`amount`, `description`, `counterparty`, `debitCard`, `creditCard`, `user`, or `customCategory`) and `contents` holds its fields. A rule's conditions must all match; there is no OR, so an… */
export type MercuryGetbookscategorizationrulesBooksAPICategorizationRuleCondition =
	| {
			contents?: MercuryGetbookscategorizationrulesBooksAPICategorizationRuleAmountCondition | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryGetbookscategorizationrulesBooksAPICategorizationRuleDescriptionCondition | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryGetbookscategorizationrulesBooksAPICategorizationRuleCounterpartyCondition | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryGetbookscategorizationrulesBooksAPICategorizationRuleDebitCardCondition | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryGetbookscategorizationrulesBooksAPICategorizationRuleCreditCardCondition | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryGetbookscategorizationrulesBooksAPICategorizationRuleUserCondition | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryGetbookscategorizationrulesBooksAPICategorizationRuleCustomCategoryCondition | null;
			tag?: string | null;
	  };

/** Matches transactions whose counterparty name is exactly a name (`tag`: `counterparty`). Only Mercury transactions carry a counterparty. */
export type MercuryGetbookscategorizationrulesBooksAPICategorizationRuleCounterpartyCondition =
	{
		/** The counterparty name the transaction must have, matched exactly. */
		name?: string | null;
	};

/** Matches transactions made with a Mercury credit card (`tag`: `creditCard`). */
export type MercuryGetbookscategorizationrulesBooksAPICategorizationRuleCreditCardCondition =
	{
		/** The ID of the credit card. */
		creditCardId?: MercuryGetbookscategorizationrulesCreditCardId | null;
	};

/** Matches transactions whose current Mercury custom (expense) category is a category (`tag`: `customCategory`). */
export type MercuryGetbookscategorizationrulesBooksAPICategorizationRuleCustomCategoryCondition =
	{
		/** The ID of the custom category. */
		customCategoryId?: MercuryGetbookscategorizationrulesCategoryId | null;
	};

/** Matches transactions made with a Mercury debit card (`tag`: `debitCard`). */
export type MercuryGetbookscategorizationrulesBooksAPICategorizationRuleDebitCardCondition =
	{
		/** The ID of the debit card. */
		debitCardId?: MercuryGetbookscategorizationrulesDebitCardId | null;
	};

/** Matches transactions whose raw bank description contains a text, ignoring case (`tag`: `description`). */
export type MercuryGetbookscategorizationrulesBooksAPICategorizationRuleDescriptionCondition =
	{
		/** The text the bank description must contain, ignoring case. */
		contains?: string | null;
	};

/** What a categorization rule does to a transaction it matches. `tag` says which output it is and `contents` holds its fields; today the only output is `setLedger`, which categorizes the transaction to the ledger `contents.ledgerId`. */
export type MercuryGetbookscategorizationrulesBooksAPICategorizationRuleOutput =
	{
		contents?: MercuryGetbookscategorizationrulesBooksAPICategorizationRuleSetLedgerOutput | null;
		tag?: string | null;
	};

/** Sets the transaction's categorization to a ledger, i.e. a general ledger (GL) account (`tag`: `setLedger`). */
export type MercuryGetbookscategorizationrulesBooksAPICategorizationRuleSetLedgerOutput =
	{
		/** The ID of the ledger matching transactions are categorized to. */
		ledgerId?: string | null;
	};

export type MercuryGetbookscategorizationrulesBooksAPICategorizationRuleStatus =
	string;

/** Matches transactions made by a team member (`tag`: `user`). */
export type MercuryGetbookscategorizationrulesBooksAPICategorizationRuleUserCondition =
	{
		/** The ID of the user who made the transaction. */
		userId?: MercuryGetbookscategorizationrulesUserId | null;
	};

/** ID for the category */
export type MercuryGetbookscategorizationrulesCategoryId = string;

export type MercuryGetbookscategorizationrulesCreditCardId = string;

export type MercuryGetbookscategorizationrulesDebitCardId = string;

/** A dollar amount */
export type MercuryGetbookscategorizationrulesDollar = number;

/** A page of a Books instance's categorization rules, in priority order. */
export type MercuryGetbookscategorizationrulesGetBooksAPICategorizationRulesResponse =
	{
		/** Pass as `pageToken` to fetch the next page, or null on the last page. */
		nextPageToken?: string | null;
		/** The rules on this page, highest priority first. When several rules match a transaction, the first one applies. Rules Books can't represent are omitted. */
		rules?: Array<MercuryGetbookscategorizationrulesBooksAPICategorizationRule> | null;
	};

export type MercuryGetbookscategorizationrulesUTCTime = string;

/** ID for the user */
export type MercuryGetbookscategorizationrulesUserId = string;

/** A close of the Books instance: the books are closed through `closeDate`. Closes are soft: journal entries dated on or before `closeDate` can still be created and edited. */
export type MercuryGetbooksclosesBooksAPIClose = {
	/** The last day the books are closed through, as `YYYY-MM-DD`. */
	closeDate?: MercuryGetbooksclosesDay | null;
	/** The unique identifier of the close. */
	closeId?: string | null;
};

export type MercuryGetbooksclosesDay = string;

/** Every close recorded for a Books instance, sorted by `closeDate`, latest first. */
export type MercuryGetbooksclosesGetBooksAPIClosesResponse = {
	/** The closes, sorted by `closeDate`, latest first. The first item is the current close date; the list is empty when the books have never been closed. */
	closes?: Array<MercuryGetbooksclosesBooksAPIClose> | null;
};

/** A Books instance, i.e. one organization's books, that the token can act on. */
export type MercuryGetbooksinstancesBooksAPIInstance = {
	/** The Books instance's ID. Pass it as `booksId` to the other Books operations to act on this instance. */
	booksId?: MercuryGetbooksinstancesUUID | null;
	/** The callsign, a short unique handle, of the organization the Books instance belongs to. */
	callsign?: string | null;
	/** The name of the organization the Books instance belongs to. */
	companyName?: string | null;
	/** The ID of the organization the Books instance belongs to. */
	organizationId?: MercuryGetbooksinstancesUUID | null;
	/** Whether the instance belongs to the token's own organization (`self`) or to one of its clients (`client`). */
	relationship?: MercuryGetbooksinstancesBooksAPIInstanceRelationship | null;
};

export type MercuryGetbooksinstancesBooksAPIInstanceRelationship = string;

/** Response listing a page of the Books instances the token can act on. */
export type MercuryGetbooksinstancesGetBooksAPIInstancesResponse = {
	/** The Books instances on this page, sorted by company name. */
	instances?: Array<MercuryGetbooksinstancesBooksAPIInstance> | null;
	/** Pass as `pageToken` to fetch the next page, or null on the last page. */
	nextPageToken?: string | null;
};

export type MercuryGetbooksinstancesUUID = string;

/** One existing connection the Books instance syncs data from: an external bank or credit card account, a Stripe or PayPal account, or a Gusto payroll account. */
export type MercuryGetbooksintegrationsBooksAPIIntegration = {
	/** The integration's connection health. */
	connectionStatus?: MercuryGetbooksintegrationsBooksAPIIntegrationConnectionStatus | null;
	/** The identifier of the integration, as a UUID string. It is unique only among integrations with the same `provider`. */
	integrationId?: string | null;
	/** The integration's last successful sync, when known. Its meaning depends on `provider`: for `stripe`, `payPal`, and `gusto` it is the last successful pull from the vendor into Mercury; for `plaid` it is the last successful push from Mercury into Books, since no account-level time of the last pull… */
	lastSyncedAt?: MercuryGetbooksintegrationsUTCTime | null;
	/** The integration's display name, such as `Chase Credit (...1234)`, `Stripe Store 1`, or `Gusto`. */
	name?: string | null;
	/** The vendor the integration connects to. */
	provider?: MercuryGetbooksintegrationsBooksAPIIntegrationProvider | null;
	/** What the user must do to fix the integration. The user does it in the Mercury app; the API cannot perform it. */
	requiredAction?: MercuryGetbooksintegrationsBooksAPIRequiredAction | null;
	/** The source account the integration feeds in Books, when it is mapped to one: the `sourceAccountId` to pass when listing its transactions. */
	sourceAccountId?: string | null;
};

export type MercuryGetbooksintegrationsBooksAPIIntegrationCheck = string;

export type MercuryGetbooksintegrationsBooksAPIIntegrationConnectionStatus =
	string;

export type MercuryGetbooksintegrationsBooksAPIIntegrationProvider = string;

export type MercuryGetbooksintegrationsBooksAPIRequiredAction = string;

/** The connection health of every integration the Books instance syncs data from. */
export type MercuryGetbooksintegrationsGetBooksAPIIntegrationsResponse = {
	/** Areas whose health could not be checked. For a listed area, health is unknown, not broken: don't treat its missing providers as never connected, and don't tell the user to reconnect them. Other areas' integrations are still returned. When empty, a missing provider was never connected. */
	failedChecks?: Array<MercuryGetbooksintegrationsBooksAPIIntegrationCheck> | null;
	/** One entry per existing integration. A provider the organization never connected has no entry, and neither has a removed Plaid connection, so a missing bank entry doesn't tell a never-connected account from a removed one. A disabled connection that still exists is returned as `inactive`. Mercury… */
	integrations?: Array<MercuryGetbooksintegrationsBooksAPIIntegration> | null;
};

export type MercuryGetbooksintegrationsUTCTime = string;

/** An invoice (accounts receivable) recorded in Books, with its lines and the payments applied to it. */
export type MercuryGetbooksinvoiceBooksAPIInvoice = {
	/** The amount still owed after applied payments, in dollars. */
	amountRemaining?: MercuryGetbooksinvoiceDollar | null;
	/** The customer the invoice is billed to. Omitted when the invoice has no customer. */
	customer?: MercuryGetbooksinvoiceBooksAPIInvoiceCustomer | null;
	/** The status as shown to users, derived from `status`, the due date, and payments: also `overdue` (open and past due) and `partiallyPaid` (open with some payment applied). */
	displayStatus?: MercuryGetbooksinvoiceBooksAccrualSourceDisplayStatus | null;
	/** The due date. Omitted when none is set. */
	dueDate?: MercuryGetbooksinvoiceDay | null;
	/** The invoice date. */
	effectiveDate?: MercuryGetbooksinvoiceDay | null;
	/** The total of all lines, in dollars. */
	grossAmount?: MercuryGetbooksinvoiceDollar | null;
	/** The identifier of the invoice. */
	id?: string | null;
	/** The line items. */
	lines?: Array<MercuryGetbooksinvoiceBooksAPIInvoiceLine> | null;
	/** The invoice's internal note, not shown to the customer. Omitted when it has none. */
	notes?: string | null;
	/** The payments applied. Empty when none. */
	paymentApplications?: Array<MercuryGetbooksinvoiceBooksAPIInvoicePaymentApplication> | null;
	/** The invoice number, as shown in the Invoice number field of the Books invoice in Mercury (for example `INV-1042`). Omitted when it has none. */
	referenceNumber?: string | null;
	/** The stored lifecycle status: `draft`, `open`, `processing`, `paid`, or `cancelled`. */
	status?: MercuryGetbooksinvoiceBooksAccrualSourceStatus | null;
};

/** The customer an invoice is billed to. The id is a Mercury Invoicing customer id, the one the Invoicing customers API (`/ar/customers`) returns; the name is inlined so a caller needs no second lookup. */
export type MercuryGetbooksinvoiceBooksAPIInvoiceCustomer = {
	/** The Mercury Invoicing customer ID of the customer. */
	id?: MercuryGetbooksinvoiceCustomerId | null;
	/** The customer's current name in Mercury Invoicing, also for a customer that has since been deleted there. */
	name?: string | null;
};

/** A line item of an invoice. */
export type MercuryGetbooksinvoiceBooksAPIInvoiceLine = {
	/** The line's amount, in dollars. */
	amount?: MercuryGetbooksinvoiceDollar | null;
	/** The line's description. */
	description?: string | null;
	/** The identifier of the line. */
	id?: string | null;
	/** The identifier of the ledger account (general ledger, or GL, account) the line posts to, such as a revenue ledger. */
	ledgerId?: string | null;
};

/** A payment applied to an invoice: part or all of a journal entry line entry, such as a bank transaction's, matched against it. */
export type MercuryGetbooksinvoiceBooksAPIInvoicePaymentApplication = {
	/** The amount of the line entry applied to this invoice, in dollars. */
	amount?: MercuryGetbooksinvoiceDollar | null;
	/** The identifier of the line entry applied as payment. */
	lineEntryId?: string | null;
};

export type MercuryGetbooksinvoiceBooksAccrualSourceDisplayStatus = string;

export type MercuryGetbooksinvoiceBooksAccrualSourceStatus = string;

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryGetbooksinvoiceCustomerId = string;

export type MercuryGetbooksinvoiceDay = string;

/** A dollar amount */
export type MercuryGetbooksinvoiceDollar = number;

/** A single invoice (accounts receivable), as returned by the retrieve-one endpoint. The @invoice@ is the same item shape as an element of @GET /invoices@. */
export type MercuryGetbooksinvoiceGetBooksAPIInvoiceResponse = {
	/** The requested invoice. */
	invoice?: MercuryGetbooksinvoiceBooksAPIInvoice | null;
};

/** An invoice (accounts receivable) recorded in Books, with its lines and the payments applied to it. */
export type MercuryGetbooksinvoicesBooksAPIInvoice = {
	/** The amount still owed after applied payments, in dollars. */
	amountRemaining?: MercuryGetbooksinvoicesDollar | null;
	/** The customer the invoice is billed to. Omitted when the invoice has no customer. */
	customer?: MercuryGetbooksinvoicesBooksAPIInvoiceCustomer | null;
	/** The status as shown to users, derived from `status`, the due date, and payments: also `overdue` (open and past due) and `partiallyPaid` (open with some payment applied). */
	displayStatus?: MercuryGetbooksinvoicesBooksAccrualSourceDisplayStatus | null;
	/** The due date. Omitted when none is set. */
	dueDate?: MercuryGetbooksinvoicesDay | null;
	/** The invoice date. */
	effectiveDate?: MercuryGetbooksinvoicesDay | null;
	/** The total of all lines, in dollars. */
	grossAmount?: MercuryGetbooksinvoicesDollar | null;
	/** The identifier of the invoice. */
	id?: string | null;
	/** The line items. */
	lines?: Array<MercuryGetbooksinvoicesBooksAPIInvoiceLine> | null;
	/** The invoice's internal note, not shown to the customer. Omitted when it has none. */
	notes?: string | null;
	/** The payments applied. Empty when none. */
	paymentApplications?: Array<MercuryGetbooksinvoicesBooksAPIInvoicePaymentApplication> | null;
	/** The invoice number, as shown in the Invoice number field of the Books invoice in Mercury (for example `INV-1042`). Omitted when it has none. */
	referenceNumber?: string | null;
	/** The stored lifecycle status: `draft`, `open`, `processing`, `paid`, or `cancelled`. */
	status?: MercuryGetbooksinvoicesBooksAccrualSourceStatus | null;
};

/** The customer an invoice is billed to. The id is a Mercury Invoicing customer id, the one the Invoicing customers API (`/ar/customers`) returns; the name is inlined so a caller needs no second lookup. */
export type MercuryGetbooksinvoicesBooksAPIInvoiceCustomer = {
	/** The Mercury Invoicing customer ID of the customer. */
	id?: MercuryGetbooksinvoicesCustomerId | null;
	/** The customer's current name in Mercury Invoicing, also for a customer that has since been deleted there. */
	name?: string | null;
};

/** A line item of an invoice. */
export type MercuryGetbooksinvoicesBooksAPIInvoiceLine = {
	/** The line's amount, in dollars. */
	amount?: MercuryGetbooksinvoicesDollar | null;
	/** The line's description. */
	description?: string | null;
	/** The identifier of the line. */
	id?: string | null;
	/** The identifier of the ledger account (general ledger, or GL, account) the line posts to, such as a revenue ledger. */
	ledgerId?: string | null;
};

/** A payment applied to an invoice: part or all of a journal entry line entry, such as a bank transaction's, matched against it. */
export type MercuryGetbooksinvoicesBooksAPIInvoicePaymentApplication = {
	/** The amount of the line entry applied to this invoice, in dollars. */
	amount?: MercuryGetbooksinvoicesDollar | null;
	/** The identifier of the line entry applied as payment. */
	lineEntryId?: string | null;
};

export type MercuryGetbooksinvoicesBooksAccrualSourceDisplayStatus = string;

export type MercuryGetbooksinvoicesBooksAccrualSourceStatus = string;

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryGetbooksinvoicesCustomerId = string;

export type MercuryGetbooksinvoicesDay = string;

/** A dollar amount */
export type MercuryGetbooksinvoicesDollar = number;

/** One page of a Books instance's invoices. */
export type MercuryGetbooksinvoicesGetBooksAPIInvoicesResponse = {
	/** The invoices on this page. */
	invoices?: Array<MercuryGetbooksinvoicesBooksAPIInvoice> | null;
	/** Present when more results match the request. Pass it back as `pageToken`, with the same other parameters, to fetch the next page, and keep doing so until a response has no `nextPageToken`. */
	nextPageToken?: string | null;
	/** Present when there is an earlier page. Pass it back as `pageToken`, with the same other parameters, to fetch the previous page. */
	prevPageToken?: string | null;
};

/** A general ledger in an organization's live chart of accounts. */
export type MercuryGetbooksledgerBooksAPILedger = {
	/** Whether the ledger has a natural debit or credit balance. */
	debitCredit?: MercuryGetbooksledgerBooksDebitCredit | null;
	/** Whether the ledger can be deleted now. A ledger can't be deleted if it is required, has line entries, is linked to a bank or card account, or has an integration (invoicing, commerce, or a linked Plaid account) mapped to it. `deleteBlockedReason` says which. */
	deletable?: boolean | null;
	/** Why the ledger can't be deleted. Absent when `deletable` is true. When several reasons apply, only one is given: `required` first, then `linkedSource` for a ledger fed by a Mercury account, since neither can be fixed. Fixing any other reason may reveal another. */
	deleteBlockedReason?: MercuryGetbooksledgerBooksAPILedgerDeleteBlockedReason | null;
	/** Whether line entries can be manually added to or removed from the ledger, for example by categorizing a transaction to it. False for ledgers whose activity a system controls, such as Mercury bank and card account ledgers and the accounts receivable and accounts payable required ledgers. */
	editable?: boolean | null;
	/** The real-world financial account represented by this ledger, if any. */
	financialAccountType?: MercuryGetbooksledgerBooksFinancialAccountType | null;
	/** The stable identifier for the ledger. */
	id?: string | null;
	/** Whether the ledger is a required ledger, which the accounting system needs to operate. Required ledgers can't be deleted, and only their `name`, `sortCode`, and `parentId` can be changed. */
	isRequired?: boolean | null;
	/** The ledger's display name. */
	name?: string | null;
	/** The ledger's opening balance in its natural direction (`debitCredit`): positive is a balance on the ledger's natural side, negative on the opposite side. Absent when the ledger has no opening balance. Returned by getBooksLedgers and getBooksLedger only; absent from the ledgers in create and… */
	openingBalance?: MercuryGetbooksledgerDollar | null;
	/** The identifier of the ledger's parent, if it is nested. */
	parentId?: string | null;
	/** The system function a required ledger fulfills, such as holding uncategorized inflows. Absent for ledgers that aren't required. */
	requiredLedgerPurpose?: MercuryGetbooksledgerBooksRequiredLedgerPurpose | null;
	/** The ledger/account number used for chart ordering and template mapping. */
	sortCode?: string | null;
	/** The ledger's more specific accounting classification. It must belong to the ledger's `type`: `asset`: `currentAssets`, `nonCurrentAssets`, `transfersBetweenAccounts`, `uncategorizedAssets`; `liability`: `currentLiabilities`, `nonCurrentLiabilities`; `equity`: `equity`, `retainedEarnings`;… */
	subType?: MercuryGetbooksledgerBooksLedgerSubType | null;
	/** The ledger's top-level accounting classification. A sub-ledger has the same type as the root of its hierarchy. */
	type?: MercuryGetbooksledgerBooksLedgerType | null;
};

export type MercuryGetbooksledgerBooksAPILedgerDeleteBlockedReason = string;

export type MercuryGetbooksledgerBooksDebitCredit = string;

export type MercuryGetbooksledgerBooksFinancialAccountType = string;

export type MercuryGetbooksledgerBooksLedgerSubType = string;

export type MercuryGetbooksledgerBooksLedgerType = string;

export type MercuryGetbooksledgerBooksRequiredLedgerPurpose = string;

/** A dollar amount */
export type MercuryGetbooksledgerDollar = number;

/** Response containing a single ledger. */
export type MercuryGetbooksledgerGetBooksAPILedgerResponse = {
	/** The requested ledger */
	ledger?: MercuryGetbooksledgerBooksAPILedger | null;
};

/** One ledger's balances over the requested date range. Amounts are signed by the ledger's natural side: a positive amount is an increase on the side named by `debitCredit` (a debit ledger such as an asset grows with debits, a credit ledger such as a liability grows with credits), and a negative… */
export type MercuryGetbooksledgerbalancesBooksAPILedgerBalance = {
	/** The balance at the end of `endDate`. */
	closingBalance?: MercuryGetbooksledgerbalancesDollar | null;
	/** Whether the ledger has a natural debit or credit balance, which is the side that positive amounts increase. */
	debitCredit?: MercuryGetbooksledgerbalancesBooksDebitCredit | null;
	/** The ledger these balances belong to. */
	ledgerId?: string | null;
	/** The ledger's display name. */
	name?: string | null;
	/** The net change over the range: all of the ledger's line entries from `startDate` through `endDate`. */
	netActivity?: MercuryGetbooksledgerbalancesDollar | null;
	/** The balance at the end of the day before `startDate`. */
	openingBalance?: MercuryGetbooksledgerbalancesDollar | null;
	/** The system function of a required ledger, such as `retained_earnings`, if it has one. */
	specialType?: MercuryGetbooksledgerbalancesBooksRequiredLedgerPurpose | null;
	/** The ledger's more specific accounting classification. */
	subType?: MercuryGetbooksledgerbalancesBooksLedgerSubType | null;
	/** The ledger's top-level accounting classification. */
	type?: MercuryGetbooksledgerbalancesBooksLedgerType | null;
};

export type MercuryGetbooksledgerbalancesBooksDebitCredit = string;

export type MercuryGetbooksledgerbalancesBooksLedgerSubType = string;

export type MercuryGetbooksledgerbalancesBooksLedgerType = string;

export type MercuryGetbooksledgerbalancesBooksRequiredLedgerPurpose = string;

/** A dollar amount */
export type MercuryGetbooksledgerbalancesDollar = number;

/** Response containing the balances of the requested ledgers. */
export type MercuryGetbooksledgerbalancesGetBooksAPILedgerBalancesResponse = {
	/** One entry per distinct requested ledger, in the order the ledgers were requested. */
	ledgerBalances?: Array<MercuryGetbooksledgerbalancesBooksAPILedgerBalance> | null;
};

/** A general ledger in an organization's live chart of accounts. */
export type MercuryGetbooksledgersBooksAPILedger = {
	/** Whether the ledger has a natural debit or credit balance. */
	debitCredit?: MercuryGetbooksledgersBooksDebitCredit | null;
	/** Whether the ledger can be deleted now. A ledger can't be deleted if it is required, has line entries, is linked to a bank or card account, or has an integration (invoicing, commerce, or a linked Plaid account) mapped to it. `deleteBlockedReason` says which. */
	deletable?: boolean | null;
	/** Why the ledger can't be deleted. Absent when `deletable` is true. When several reasons apply, only one is given: `required` first, then `linkedSource` for a ledger fed by a Mercury account, since neither can be fixed. Fixing any other reason may reveal another. */
	deleteBlockedReason?: MercuryGetbooksledgersBooksAPILedgerDeleteBlockedReason | null;
	/** Whether line entries can be manually added to or removed from the ledger, for example by categorizing a transaction to it. False for ledgers whose activity a system controls, such as Mercury bank and card account ledgers and the accounts receivable and accounts payable required ledgers. */
	editable?: boolean | null;
	/** The real-world financial account represented by this ledger, if any. */
	financialAccountType?: MercuryGetbooksledgersBooksFinancialAccountType | null;
	/** The stable identifier for the ledger. */
	id?: string | null;
	/** Whether the ledger is a required ledger, which the accounting system needs to operate. Required ledgers can't be deleted, and only their `name`, `sortCode`, and `parentId` can be changed. */
	isRequired?: boolean | null;
	/** The ledger's display name. */
	name?: string | null;
	/** The ledger's opening balance in its natural direction (`debitCredit`): positive is a balance on the ledger's natural side, negative on the opposite side. Absent when the ledger has no opening balance. Returned by getBooksLedgers and getBooksLedger only; absent from the ledgers in create and… */
	openingBalance?: MercuryGetbooksledgersDollar | null;
	/** The identifier of the ledger's parent, if it is nested. */
	parentId?: string | null;
	/** The system function a required ledger fulfills, such as holding uncategorized inflows. Absent for ledgers that aren't required. */
	requiredLedgerPurpose?: MercuryGetbooksledgersBooksRequiredLedgerPurpose | null;
	/** The ledger/account number used for chart ordering and template mapping. */
	sortCode?: string | null;
	/** The ledger's more specific accounting classification. It must belong to the ledger's `type`: `asset`: `currentAssets`, `nonCurrentAssets`, `transfersBetweenAccounts`, `uncategorizedAssets`; `liability`: `currentLiabilities`, `nonCurrentLiabilities`; `equity`: `equity`, `retainedEarnings`;… */
	subType?: MercuryGetbooksledgersBooksLedgerSubType | null;
	/** The ledger's top-level accounting classification. A sub-ledger has the same type as the root of its hierarchy. */
	type?: MercuryGetbooksledgersBooksLedgerType | null;
};

export type MercuryGetbooksledgersBooksAPILedgerDeleteBlockedReason = string;

export type MercuryGetbooksledgersBooksDebitCredit = string;

export type MercuryGetbooksledgersBooksFinancialAccountType = string;

export type MercuryGetbooksledgersBooksLedgerSubType = string;

export type MercuryGetbooksledgersBooksLedgerType = string;

export type MercuryGetbooksledgersBooksRequiredLedgerPurpose = string;

/** A dollar amount */
export type MercuryGetbooksledgersDollar = number;

/** Response containing a paginated list of ledgers in the organization's live chart of accounts. */
export type MercuryGetbooksledgersGetBooksAPILedgersResponse = {
	/** The ledgers on this page. Use each ledger's @parentId@ to reconstruct hierarchy. */
	ledgers?: Array<MercuryGetbooksledgersBooksAPILedger> | null;
	/** Token to fetch the next page of results */
	nextPageToken?: string | null;
	/** Token to fetch the previous page of results */
	prevPageToken?: string | null;
};

/** A single line of general ledger (GL) activity: one debit or credit posted to one ledger by a journal entry. */
export type MercuryGetbookslineentriesBooksAPILineEntry = {
	/** The unsigned amount of the line entry, in dollars. */
	amount?: MercuryGetbookslineentriesDollar | null;
	/** When the line entry was posted, in UTC. */
	datetime?: MercuryGetbookslineentriesUTCTime | null;
	/** Whether the amount is a debit or a credit to the ledger. */
	debitCredit?: MercuryGetbookslineentriesBooksDebitCredit | null;
	/** The line entry's own description, if any. */
	description?: string | null;
	/** The unique identifier for the line entry. */
	id?: string | null;
	/** The description of the journal entry the line entry belongs to. */
	journalEntryDescription?: string | null;
	/** The identifier of the journal entry the line entry belongs to. */
	journalEntryId?: string | null;
	/** The identifier of the ledger (general ledger account) the line entry is posted to. */
	ledgerId?: string | null;
	/** The display name of the ledger the line entry is posted to. */
	ledgerName?: string | null;
	/** The identifiers of the ledgers on the other side of the journal entry, i.e. its lines with the opposite debit or credit. */
	opposingLedgerIds?: Array<string> | null;
	/** The tags applied to the line entry. */
	tags?: Array<MercuryGetbookslineentriesBooksTag> | null;
};

export type MercuryGetbookslineentriesBooksDebitCredit = string;

/** A tag used for categorizing transactions in Books. */
export type MercuryGetbookslineentriesBooksTag = {
	/** Unique identifier for the tag. */
	id?: string | null;
	/** Display name of the tag. */
	name?: string | null;
	/** unique id for a tag group; emitted as base-58, but a base-16 UUID is also accepted */
	tagGroupId?: string | null;
};

/** A dollar amount */
export type MercuryGetbookslineentriesDollar = number;

/** Response containing a paginated list of line entries. */
export type MercuryGetbookslineentriesGetBooksAPILineEntriesResponse = {
	/** The line entries on this page */
	lineEntries?: Array<MercuryGetbookslineentriesBooksAPILineEntry> | null;
	/** Token to fetch the next page of results */
	nextPageToken?: string | null;
	/** Token to fetch the previous page of results */
	prevPageToken?: string | null;
};

export type MercuryGetbookslineentriesUTCTime = string;

/** A payroll run synced from the organization's connected payroll provider, with how much of it is still awaiting payment and its lines. */
export type MercuryGetbookspayrollrunBooksAPIPayrollRunDetail = {
	/** The amount in dollars a payment can still be matched to: `totalPayroll` net of payments and adjustments. */
	amountOutstanding?: MercuryGetbookspayrollrunDollar | null;
	/** The amount in dollars already matched to payments. */
	amountPaid?: MercuryGetbookspayrollrunDollar | null;
	/** What the run cost the company in dollars: earnings, employer taxes, and employer contributions. */
	employerCost?: MercuryGetbookspayrollrunDollar | null;
	/** The unique identifier of the payroll run. */
	id?: string | null;
	/** The journal entry that recorded the run when it was synced. Omitted when the run has none. */
	initialAccrualJournalEntryId?: string | null;
	/** The run's lines. */
	lines?: Array<MercuryGetbookspayrollrunBooksAPIPayrollRunLine> | null;
	/** How much of the run has been matched to payments: `unmatched`, `partiallyMatched`, or `fullyMatched`. */
	matchingStatus?: MercuryGetbookspayrollrunBooksPayrollRunMatchingStatus | null;
	/** The last day of the pay period the run covers. */
	payPeriodEnd?: MercuryGetbookspayrollrunDay | null;
	/** The first day of the pay period the run covers. */
	payPeriodStart?: MercuryGetbookspayrollrunDay | null;
	/** The date the run is posted to the ledger. */
	postingDate?: MercuryGetbookspayrollrunDay | null;
	/** Every journal entry touching the run: the initial accrual and the entries of the payments matched to it. */
	relatedJournalEntryIds?: Array<string> | null;
	/** Whether the run is `regular`, `offCycle`, or `oneTime`. */
	runType?: MercuryGetbookspayrollrunBooksPayrollRunType | null;
	/** The run's cash requirement in dollars: net pay plus employee and employer taxes. */
	totalPayroll?: MercuryGetbookspayrollrunDollar | null;
};

/** One line of a payroll run, such as net pay or a tax. A line's `amount` is negative for an offset or reversal, which makes its `amountOutstanding` negative too. */
export type MercuryGetbookspayrollrunBooksAPIPayrollRunLine = {
	/** The line's amount in dollars. Negative for an offset or reversal. */
	amount?: MercuryGetbookspayrollrunDollar | null;
	/** The amount in dollars a payment can still be matched to: `amount` less `amountPaid`. */
	amountOutstanding?: MercuryGetbookspayrollrunDollar | null;
	/** The amount in dollars already matched to payments. */
	amountPaid?: MercuryGetbookspayrollrunDollar | null;
	/** What the line is for, as the payroll provider describes it. */
	description?: string | null;
	/** Whether a payment can be matched to this line. Only matchable lines can be matched to a payment. */
	matchable?: boolean | null;
	/** How much of the line has been matched to payments: `unmatched`, `partiallyMatched`, or `fullyMatched`. */
	matchingStatus?: MercuryGetbookspayrollrunBooksPayrollRunMatchingStatus | null;
	/** The unique identifier of the line. */
	sourceLineId?: string | null;
};

export type MercuryGetbookspayrollrunBooksPayrollRunMatchingStatus = string;

export type MercuryGetbookspayrollrunBooksPayrollRunType = string;

export type MercuryGetbookspayrollrunDay = string;

/** A dollar amount */
export type MercuryGetbookspayrollrunDollar = number;

/** A single payroll run. */
export type MercuryGetbookspayrollrunGetBooksAPIPayrollRunResponse = {
	/** The payroll run. */
	payrollRun?: MercuryGetbookspayrollrunBooksAPIPayrollRunDetail | null;
};

/** A payroll run synced from the organization's connected payroll provider: one pay period's payroll, which Books records as an accrual to be matched against the payments that settle it. */
export type MercuryGetbookspayrollrunsBooksAPIPayrollRun = {
	/** What the run cost the company in dollars: earnings, employer taxes, and employer contributions. */
	employerCost?: MercuryGetbookspayrollrunsDollar | null;
	/** The unique identifier of the payroll run. Pass it to getBooksPayrollRun. */
	id?: string | null;
	/** How much of the run has been matched to payments: `unmatched`, `partiallyMatched`, or `fullyMatched`. */
	matchingStatus?: MercuryGetbookspayrollrunsBooksPayrollRunMatchingStatus | null;
	/** The last day of the pay period the run covers. */
	payPeriodEnd?: MercuryGetbookspayrollrunsDay | null;
	/** The first day of the pay period the run covers. */
	payPeriodStart?: MercuryGetbookspayrollrunsDay | null;
	/** The date the run is posted to the ledger. */
	postingDate?: MercuryGetbookspayrollrunsDay | null;
	/** Whether the run is `regular`, `offCycle`, or `oneTime`. */
	runType?: MercuryGetbookspayrollrunsBooksPayrollRunType | null;
	/** The run's cash requirement in dollars: net pay plus employee and employer taxes. */
	totalPayroll?: MercuryGetbookspayrollrunsDollar | null;
};

export type MercuryGetbookspayrollrunsBooksPayrollRunMatchingStatus = string;

export type MercuryGetbookspayrollrunsBooksPayrollRunType = string;

export type MercuryGetbookspayrollrunsDay = string;

/** A dollar amount */
export type MercuryGetbookspayrollrunsDollar = number;

/** One page of a Books instance's payroll runs. */
export type MercuryGetbookspayrollrunsGetBooksAPIPayrollRunsResponse = {
	/** Token to fetch the next page of results */
	nextPageToken?: string | null;
	/** The payroll runs on this page. */
	payrollRuns?: Array<MercuryGetbookspayrollrunsBooksAPIPayrollRun> | null;
	/** Token to fetch the previous page of results */
	prevPageToken?: string | null;
};

/** An income statement or balance sheet broken down into columns. */
export type MercuryGetbooksprofitandlossBooksAPIReport = {
	/** The report's columns, in chronological order. */
	columns?: Array<MercuryGetbooksprofitandlossBooksAPIReportColumn> | null;
	/** System-calculated equity amounts. Present on balance sheets; omitted on income statements. */
	retainedEarnings?: MercuryGetbooksprofitandlossBooksAPIRetainedEarnings | null;
	/** The report's top-level rows. */
	rows?: Array<MercuryGetbooksprofitandlossBooksAPIReportRow> | null;
};

/** A report column. The amount lists on each row are ordered to match the report's columns. */
export type MercuryGetbooksprofitandlossBooksAPIReportColumn = {
	/** The last day (inclusive) of the column that falls between the Books entries start date and today. Omitted, along with @startDate@, when no day of the column falls in that window. */
	endDate?: MercuryGetbooksprofitandlossDay | null;
	/** Whether @startDate@ and @endDate@ cover fewer days than the column's label, because the label extends before the Books entries start date or after today. Always true when @startDate@ and @endDate@ are omitted. */
	isPartial?: boolean | null;
	/** The column's name: @yyyy@ (yearly), @yyyy-Qn@ (quarterly), @yyyy-MM@ (monthly), @yyyy-MM-dd@ (daily), or @yyyy-MM-dd - yyyy-MM-dd@ when the report is not broken down by period. */
	label?: string | null;
	/** The first day (inclusive) of the column that falls between the Books entries start date and today. Omitted, along with @endDate@, when no day of the column falls in that window. */
	startDate?: MercuryGetbooksprofitandlossDay | null;
};

/** A row in an income statement or balance sheet. */
export type MercuryGetbooksprofitandlossBooksAPIReportRow = {
	/** The row's own amount for each column, excluding its children. Not signed for display: positive on the row's @debitCredit@ side and negative on the opposite side. Zero on summary rows. */
	amounts?: Array<MercuryGetbooksprofitandlossDollar> | null;
	/** The rows nested under this row. */
	children?: Array<MercuryGetbooksprofitandlossBooksAPIReportRow> | null;
	/** The side on which the row's @amounts@ and @totalAmounts@ are positive. On a ledger row, it is the ledger's own side. On a summary row, it is the normal side of its type: debit for asset and expense, and credit for liability, equity, and revenue. On a computed row of a profit and loss statement,… */
	debitCredit?: MercuryGetbooksprofitandlossBooksDebitCredit | null;
	/** The ledger this row represents. Omitted unless @rowKind@ is @ledger@. */
	ledgerId?: string | null;
	/** The ledger name, the summary heading, or the name of the calculated metric. */
	name?: string | null;
	/** The parent ledger of this row's ledger, if it is nested. */
	parentId?: string | null;
	/** What the row represents. */
	rowKind?: MercuryGetbooksprofitandlossBooksAPIReportRowKind | null;
	/** The ledger/account number used for chart ordering. Omitted unless @rowKind@ is @ledger@. */
	sortCode?: string | null;
	/** The ledger's more specific accounting classification. Omitted unless @rowKind@ is @ledger@. */
	subType?: MercuryGetbooksprofitandlossBooksLedgerSubType | null;
	/** The row's amount for each column, including all of its children, positive on the row's @debitCredit@ side. A child, or on a summary row a ledger in its group, whose @debitCredit@ is opposite to this row's is subtracted. */
	totalAmounts?: Array<MercuryGetbooksprofitandlossDollar> | null;
	/** The top-level accounting classification of the row's ledger or summary grouping. Omitted on @computed@ rows. */
	type?: MercuryGetbooksprofitandlossBooksLedgerType | null;
};

export type MercuryGetbooksprofitandlossBooksAPIReportRowKind = string;

/** System-calculated equity amounts that are added to the Retained Earnings and Current Year Earnings ledger rows. */
export type MercuryGetbooksprofitandlossBooksAPIRetainedEarnings = {
	/** For each column, current-year revenues minus current-year expenses, before journal entries posted to the Current Year Earnings ledger. */
	calculatedCurrentYearEarnings?: Array<MercuryGetbooksprofitandlossDollar> | null;
	/** For each column, prior-year revenues minus prior-year expenses, before journal entries posted to the Retained Earnings ledger. */
	calculatedRetainedEarnings?: Array<MercuryGetbooksprofitandlossDollar> | null;
};

export type MercuryGetbooksprofitandlossBooksDebitCredit = string;

export type MercuryGetbooksprofitandlossBooksLedgerSubType = string;

export type MercuryGetbooksprofitandlossBooksLedgerType = string;

export type MercuryGetbooksprofitandlossDay = string;

/** A dollar amount */
export type MercuryGetbooksprofitandlossDollar = number;

/** A source account: a bank account, card, or other feed whose transactions Books imports and posts to the source account's ledger. */
export type MercuryGetbookssourceaccountsBooksAPISourceAccount = {
	/** Whether the source account holds business or personal transactions. */
	businessPersonal?: MercuryGetbookssourceaccountsBooksAPISourceAccountUsage | null;
	/** The source account's natural side: `debit` for an asset such as a bank account, `credit` for a liability such as a credit card. A positive transaction amount is posted on this side, increasing the source account's ledger balance. */
	debitCredit?: MercuryGetbookssourceaccountsBooksDebitCredit | null;
	/** The unique identifier of the source account: the `sourceAccountId` to pass when listing or fetching its transactions. It is not a ledger ID. */
	id?: string | null;
	/** The identifier of the ledger (general ledger account) the source account's transactions post to. */
	ledgerId?: string | null;
	/** The display name of the source account. */
	name?: string | null;
	/** How the source account came to exist in Books. */
	origin?: MercuryGetbookssourceaccountsBooksAPISourceAccountOrigin | null;
};

export type MercuryGetbookssourceaccountsBooksAPISourceAccountOrigin = string;

export type MercuryGetbookssourceaccountsBooksAPISourceAccountUsage = string;

export type MercuryGetbookssourceaccountsBooksDebitCredit = string;

/** Response containing every source account of a Books instance. */
export type MercuryGetbookssourceaccountsGetBooksAPISourceAccountsResponse = {
	/** The Books instance's source accounts */
	sourceAccounts?: Array<MercuryGetbookssourceaccountsBooksAPISourceAccount> | null;
};

/** A tag group: a named set of tags, such as "Clients" or "Contractors". A line entry can carry at most one tag from each group. */
export type MercuryGetbookstaggroupsBooksAPITagGroup = {
	/** When the tag group was created. */
	createdAt?: MercuryGetbookstaggroupsUTCTime | null;
	/** The unique identifier of the tag group. Pass it as `tagGroupId` to getBooksTags to list the group's tags. */
	id?: string | null;
	/** The tag group's display name. */
	name?: string | null;
	/** `platform` for a default group shared by every Books instance, which can't be renamed; `instance` for a group that belongs to this Books instance. */
	ownership?: MercuryGetbookstaggroupsBooksAPITagGroupOwnership | null;
};

export type MercuryGetbookstaggroupsBooksAPITagGroupOwnership = string;

/** One page of the tag groups available to a Books instance, newest first. */
export type MercuryGetbookstaggroupsGetBooksAPITagGroupsResponse = {
	/** Token to fetch the next page of results */
	nextPageToken?: string | null;
	/** Token to fetch the previous page of results */
	prevPageToken?: string | null;
	/** The tag groups on this page. */
	tagGroups?: Array<MercuryGetbookstaggroupsBooksAPITagGroup> | null;
};

export type MercuryGetbookstaggroupsUTCTime = string;

/** A tag: a label in a tag group, such as one client in a "Clients" group. Apply it to a line entry by passing its `id` in the line entry's `tagIds`; a line entry can carry at most one tag from each group. */
export type MercuryGetbookstagsBooksAPITag = {
	/** Whether the tag is enabled. Disabled tags are hidden from lists unless `includeDisabled` is true. */
	enabled?: boolean | null;
	/** The unique identifier of the tag, to pass in `tagIds`. */
	id?: string | null;
	/** The tag's display name. */
	name?: string | null;
	/** The identifier of the tag group the tag belongs to. */
	tagGroupId?: string | null;
	/** The display name of the tag group the tag belongs to. */
	tagGroupName?: string | null;
};

/** One page of a Books instance's tags, newest first. */
export type MercuryGetbookstagsGetBooksAPITagsResponse = {
	/** Token to fetch the next page of results */
	nextPageToken?: string | null;
	/** Token to fetch the previous page of results */
	prevPageToken?: string | null;
	/** The tags on this page. */
	tags?: Array<MercuryGetbookstagsBooksAPITag> | null;
};

/** A transaction imported into Books from a source account (a bank, card, or other feed). Once posted, it has a journal entry with one line on the source account's ledger (`lineEntryId`) and one or more `categorizationLines`. To recategorize it, pass its `journalEntryId` and its current… */
export type MercuryGetbookstransactionBooksAPITransaction = {
	/** The signed amount, in dollars. A positive amount posts on the source account's `debitCredit` side, increasing its ledger balance; a negative amount posts on the opposite side. Positive is money in for a Mercury bank account and a charge for a Mercury credit card; other source accounts follow… */
	amount?: MercuryGetbookstransactionDollar | null;
	/** Files attached to the Mercury transaction, such as receipts. Only included with `enrich=true`. */
	attachments?: Array<MercuryGetbookstransactionBooksAPITransactionAttachment> | null;
	/** The last four digits of the card used for the transaction. Only included with `enrich=true`. */
	cardLastFourDigits?: string | null;
	/** The line entries that categorize the transaction: every other line of its journal entry. Empty when the transaction has no journal entry. */
	categorizationLines?: Array<MercuryGetbookstransactionBooksAPITransactionCategorizationLine> | null;
	/** How the transaction got its current category: `uncategorized` when no categorizer matched it, `user` when a person categorized it, and otherwise the automatic categorizer. Omitted when the transaction has not been categorized. */
	categorizationMethod?: MercuryGetbookstransactionBooksAPITransactionCategorizationMethod | null;
	/** The name of the transaction's counterparty (who the money went to or came from). Only included with `enrich=true`. */
	counterpartyName?: string | null;
	/** The identifier of the Mercury custom category assigned to the transaction. Only included with `enrich=true`. */
	customCategoryId?: string | null;
	/** The name of the Mercury custom category assigned to the transaction. Only included with `enrich=true`. */
	customCategoryName?: string | null;
	/** When the transaction happened, in UTC. */
	datetime?: MercuryGetbookstransactionUTCTime | null;
	/** The transaction's description, as imported from its source. */
	description?: string | null;
	/** The unique identifier of the transaction. */
	id?: string | null;
	/** The identifier of the transaction's journal entry. Omitted when the transaction has no journal entry, because it is not posted or its posting was deleted. */
	journalEntryId?: string | null;
	/** The identifier of the source account's ledger, which the transaction's own line entry posts to. */
	ledgerId?: string | null;
	/** The identifier of the transaction's own line entry, on the source account's ledger. Omitted when the transaction has no journal entry. */
	lineEntryId?: string | null;
	/** The display name of the merchant type (Mercury category) automatically assigned to the transaction, such as `Software`. Only included with `enrich=true`. */
	merchantType?: string | null;
	/** The note on the Mercury transaction. Only included with `enrich=true`. */
	note?: string | null;
	/** Whether the transaction is a personal (non-business) transaction. */
	personal?: boolean | null;
	/** Whether the transaction has been posted to the general ledger as a journal entry (`posted`), not yet (`notPosted`), or was posted and then deleted (`deleted`). */
	postedStatus?: MercuryGetbookstransactionBooksTransactionPostedStatus | null;
	/** Whether the transaction's categorization has been reviewed. */
	reviewStatus?: MercuryGetbookstransactionBooksTransactionReviewStatus | null;
	/** The identifier of the source account the transaction belongs to. */
	sourceAccountId?: string | null;
	/** The identifier of the team member associated with the transaction, such as the cardholder. Only included with `enrich=true`. */
	teamMemberId?: string | null;
	/** The full name of the team member associated with the transaction. Only included with `enrich=true`. */
	teamMemberName?: string | null;
	/** The kind of Mercury transaction, such as a card payment or a wire. Only included with `enrich=true`. */
	transactionMethodKind?: MercuryGetbookstransactionTransactionMethodKind | null;
};

/** A file attached to the Mercury banking transaction behind a Books transaction. */
export type MercuryGetbookstransactionBooksAPITransactionAttachment = {
	/** A presigned URL for downloading the attachment, valid for 1 hour. */
	downloadUrl?: string | null;
	/** The file name of the attachment. */
	fileName?: string | null;
	/** The unique identifier of the attachment. */
	id?: string | null;
};

/** A line of a transaction's journal entry other than its own line on the source account's ledger. Its ledger is the transaction's category; a split transaction has one line per category. */
export type MercuryGetbookstransactionBooksAPITransactionCategorizationLine = {
	/** The unsigned amount of the line, in dollars; `debitCredit` gives its direction. */
	amount?: MercuryGetbookstransactionDollar | null;
	/** Whether the amount is a debit or a credit to the ledger. */
	debitCredit?: MercuryGetbookstransactionBooksDebitCredit | null;
	/** The identifier of the ledger (general ledger account) the line posts to, i.e. the category. */
	ledgerId?: string | null;
	/** The display name of the ledger the line posts to. */
	ledgerName?: string | null;
	/** The identifier of the categorization line entry. */
	lineEntryId?: string | null;
};

export type MercuryGetbookstransactionBooksAPITransactionCategorizationMethod =
	string;

export type MercuryGetbookstransactionBooksDebitCredit = string;

export type MercuryGetbookstransactionBooksTransactionPostedStatus = string;

export type MercuryGetbookstransactionBooksTransactionReviewStatus = string;

/** A dollar amount */
export type MercuryGetbookstransactionDollar = number;

/** Response containing a single transaction. */
export type MercuryGetbookstransactionGetBooksAPITransactionResponse = {
	/** The requested transaction */
	transaction?: MercuryGetbookstransactionBooksAPITransaction | null;
};

export type MercuryGetbookstransactionTransactionMethodKind = string;

export type MercuryGetbookstransactionUTCTime = string;

/** A transaction imported into Books from a source account (a bank, card, or other feed). Once posted, it has a journal entry with one line on the source account's ledger (`lineEntryId`) and one or more `categorizationLines`. To recategorize it, pass its `journalEntryId` and its current… */
export type MercuryGetbookstransactionsBooksAPITransaction = {
	/** The signed amount, in dollars. A positive amount posts on the source account's `debitCredit` side, increasing its ledger balance; a negative amount posts on the opposite side. Positive is money in for a Mercury bank account and a charge for a Mercury credit card; other source accounts follow… */
	amount?: MercuryGetbookstransactionsDollar | null;
	/** Files attached to the Mercury transaction, such as receipts. Only included with `enrich=true`. */
	attachments?: Array<MercuryGetbookstransactionsBooksAPITransactionAttachment> | null;
	/** The last four digits of the card used for the transaction. Only included with `enrich=true`. */
	cardLastFourDigits?: string | null;
	/** The line entries that categorize the transaction: every other line of its journal entry. Empty when the transaction has no journal entry. */
	categorizationLines?: Array<MercuryGetbookstransactionsBooksAPITransactionCategorizationLine> | null;
	/** How the transaction got its current category: `uncategorized` when no categorizer matched it, `user` when a person categorized it, and otherwise the automatic categorizer. Omitted when the transaction has not been categorized. */
	categorizationMethod?: MercuryGetbookstransactionsBooksAPITransactionCategorizationMethod | null;
	/** The name of the transaction's counterparty (who the money went to or came from). Only included with `enrich=true`. */
	counterpartyName?: string | null;
	/** The identifier of the Mercury custom category assigned to the transaction. Only included with `enrich=true`. */
	customCategoryId?: string | null;
	/** The name of the Mercury custom category assigned to the transaction. Only included with `enrich=true`. */
	customCategoryName?: string | null;
	/** When the transaction happened, in UTC. */
	datetime?: MercuryGetbookstransactionsUTCTime | null;
	/** The transaction's description, as imported from its source. */
	description?: string | null;
	/** The unique identifier of the transaction. */
	id?: string | null;
	/** The identifier of the transaction's journal entry. Omitted when the transaction has no journal entry, because it is not posted or its posting was deleted. */
	journalEntryId?: string | null;
	/** The identifier of the source account's ledger, which the transaction's own line entry posts to. */
	ledgerId?: string | null;
	/** The identifier of the transaction's own line entry, on the source account's ledger. Omitted when the transaction has no journal entry. */
	lineEntryId?: string | null;
	/** The display name of the merchant type (Mercury category) automatically assigned to the transaction, such as `Software`. Only included with `enrich=true`. */
	merchantType?: string | null;
	/** The note on the Mercury transaction. Only included with `enrich=true`. */
	note?: string | null;
	/** Whether the transaction is a personal (non-business) transaction. */
	personal?: boolean | null;
	/** Whether the transaction has been posted to the general ledger as a journal entry (`posted`), not yet (`notPosted`), or was posted and then deleted (`deleted`). */
	postedStatus?: MercuryGetbookstransactionsBooksTransactionPostedStatus | null;
	/** Whether the transaction's categorization has been reviewed. */
	reviewStatus?: MercuryGetbookstransactionsBooksTransactionReviewStatus | null;
	/** The identifier of the source account the transaction belongs to. */
	sourceAccountId?: string | null;
	/** The identifier of the team member associated with the transaction, such as the cardholder. Only included with `enrich=true`. */
	teamMemberId?: string | null;
	/** The full name of the team member associated with the transaction. Only included with `enrich=true`. */
	teamMemberName?: string | null;
	/** The kind of Mercury transaction, such as a card payment or a wire. Only included with `enrich=true`. */
	transactionMethodKind?: MercuryGetbookstransactionsTransactionMethodKind | null;
};

/** A file attached to the Mercury banking transaction behind a Books transaction. */
export type MercuryGetbookstransactionsBooksAPITransactionAttachment = {
	/** A presigned URL for downloading the attachment, valid for 1 hour. */
	downloadUrl?: string | null;
	/** The file name of the attachment. */
	fileName?: string | null;
	/** The unique identifier of the attachment. */
	id?: string | null;
};

/** A line of a transaction's journal entry other than its own line on the source account's ledger. Its ledger is the transaction's category; a split transaction has one line per category. */
export type MercuryGetbookstransactionsBooksAPITransactionCategorizationLine = {
	/** The unsigned amount of the line, in dollars; `debitCredit` gives its direction. */
	amount?: MercuryGetbookstransactionsDollar | null;
	/** Whether the amount is a debit or a credit to the ledger. */
	debitCredit?: MercuryGetbookstransactionsBooksDebitCredit | null;
	/** The identifier of the ledger (general ledger account) the line posts to, i.e. the category. */
	ledgerId?: string | null;
	/** The display name of the ledger the line posts to. */
	ledgerName?: string | null;
	/** The identifier of the categorization line entry. */
	lineEntryId?: string | null;
};

export type MercuryGetbookstransactionsBooksAPITransactionCategorizationMethod =
	string;

export type MercuryGetbookstransactionsBooksDebitCredit = string;

export type MercuryGetbookstransactionsBooksTransactionPostedStatus = string;

export type MercuryGetbookstransactionsBooksTransactionReviewStatus = string;

/** A dollar amount */
export type MercuryGetbookstransactionsDollar = number;

/** One page of a source account's transactions. */
export type MercuryGetbookstransactionsGetBooksAPITransactionsResponse = {
	/** Present when more transactions match the request. Pass it back as `pageToken`, with the same other parameters, to fetch the next page, and keep doing so until a response has no `nextPageToken`; only then have you seen every transaction in the range. */
	nextPageToken?: string | null;
	/** Present when there is an earlier page. Pass it back as `pageToken`, with the same other parameters, to fetch the previous page. */
	prevPageToken?: string | null;
	/** The transactions on this page: at most one page, whose size Books decides, so not necessarily every transaction in the date range. */
	transactions?: Array<MercuryGetbookstransactionsBooksAPITransaction> | null;
};

export type MercuryGetbookstransactionsTransactionMethodKind = string;

export type MercuryGetbookstransactionsUTCTime = string;

/** A Books vendor: a banking recipient of the organization, with every ID it goes by. A recipient is linked to a Books counterparty the first time it is used in Books, such as on a bill. */
export type MercuryGetbooksvendorsBooksAPIVendor = {
	/** The vendor's Books counterparty ID, which is also the vendor's `id` on bills (`vendor.id`). Pass it to createBooksBill as `{"tag": "counterpartyId", "contents": ...}`, and to updateBooksBill as `vendor`. Omitted until the recipient is first used in Books. */
	counterpartyId?: MercuryGetbooksvendorsBooksCounterpartyId | null;
	/** The vendor's name: the recipient's name, which is also the `vendor.name` bills show. */
	name?: string | null;
	/** The vendor's Books recipient ID, which is also the `vendorId` in the URL of the vendor's page in Books. Pass it to createBooksBill as `{"tag": "recipientId", "contents": ...}` when `counterpartyId` is absent. The `id` from getRecipients is a different ID and is rejected. */
	recipientId?: MercuryGetbooksvendorsRecipientId | null;
};

/** ID for this books counterparty */
export type MercuryGetbooksvendorsBooksCounterpartyId = string;

/** One page of a Books instance's vendors. */
export type MercuryGetbooksvendorsGetBooksAPIVendorsResponse = {
	/** Present when more vendors remain: pass it as `pageToken`, with the same other parameters, to fetch the next page. Omitted on the last page. */
	nextPageToken?: string | null;
	/** The Books instance's vendors on this page, sorted by name, ignoring case. */
	vendors?: Array<MercuryGetbooksvendorsBooksAPIVendor> | null;
};

/** ID for the recipient */
export type MercuryGetbooksvendorsRecipientId = string;

export type MercuryGetbudgetApiV1BudgetFrequency = string;

export type MercuryGetbudgetApiV1BudgetPublishStatus = string;

export type MercuryGetbudgetApiV1SpendBudgetResponse = {
	amountPerUserPerPeriod?: MercuryGetbudgetNonNegativeDollar | null;
	description?: string | null;
	endDate?: MercuryGetbudgetDay | null;
	frequency?: MercuryGetbudgetApiV1BudgetFrequency | null;
	id?: MercuryGetbudgetBudgetId | null;
	name?: string | null;
	startDate?: MercuryGetbudgetDay | null;
	status?: MercuryGetbudgetApiV1BudgetPublishStatus | null;
};

/** ID for the budget */
export type MercuryGetbudgetBudgetId = string;

export type MercuryGetbudgetDay = string;

/** A non-negative dollar amount */
export type MercuryGetbudgetNonNegativeDollar = number;

export type MercuryGetbudgetexpendituresApiV1BudgetExpenditure = {
	/** Absent when the full underlying spend is assigned. */
	assignedAmount?: MercuryGetbudgetexpendituresDollar | null;
	expenseId?: MercuryGetbudgetexpendituresExpenseId | null;
	id?: MercuryGetbudgetexpendituresBudgetExpenditureId | null;
	transactionId?: MercuryGetbudgetexpendituresTransactionMetadataId | null;
};

export type MercuryGetbudgetexpendituresApiV1BudgetExpendituresResponse = {
	expenditures?: Array<MercuryGetbudgetexpendituresApiV1BudgetExpenditure> | null;
	page?: {
		nextPage?: MercuryGetbudgetexpendituresBudgetExpenditureId | null;
		previousPage?: MercuryGetbudgetexpendituresBudgetExpenditureId | null;
	} | null;
};

/** ID for the budget expenditure */
export type MercuryGetbudgetexpendituresBudgetExpenditureId = string;

/** A dollar amount */
export type MercuryGetbudgetexpendituresDollar = number;

/** ID for the expense */
export type MercuryGetbudgetexpendituresExpenseId = string;

/** ID for this transaction */
export type MercuryGetbudgetexpendituresTransactionMetadataId = string;

export type MercuryGetbudgetmembersApiV1BudgetMember = {
	cycleRemaining?: MercuryGetbudgetmembersNonNegativeDollar | null;
	cycleSpent?: MercuryGetbudgetmembersNonNegativeDollar | null;
	email?: MercuryGetbudgetmembersEmail | null;
	firstName?: string | null;
	lastName?: string | null;
	orgUserId?: MercuryGetbudgetmembersOrganizationUserId | null;
};

export type MercuryGetbudgetmembersApiV1BudgetMembersResponse = {
	members?: Array<MercuryGetbudgetmembersApiV1BudgetMember> | null;
	page?: {
		nextPage?: MercuryGetbudgetmembersOrganizationUserId | null;
		previousPage?: MercuryGetbudgetmembersOrganizationUserId | null;
	} | null;
};

export type MercuryGetbudgetmembersEmail = string;

/** A non-negative dollar amount */
export type MercuryGetbudgetmembersNonNegativeDollar = number;

/** ID for the organization user */
export type MercuryGetbudgetmembersOrganizationUserId = string;

export type MercuryGetcardCard = {
	/** The Mercury account this card is associated with. */
	accountId?: string | null;
	/** One entry per active budget linked to this card and cardholder. Empty under cardLimit, or when this response has no active budget for the cardholder. */
	budgets?: Array<MercuryGetcardCardBudget> | null;
	/** Mercury spend-category locks applied to this card, in no particular order. Empty when the card has no category restrictions. */
	categoryLocks?: Array<MercuryGetcardMercuryCategory> | null;
	/** Timestamp when the card was issued. */
	createdAt?: MercuryGetcardUTCTime | null;
	/** Month and year the card expires. */
	expiration?: MercuryGetcardCardExpiration | null;
	/** Unique identifier for the card. */
	id?: string | null;
	/** Whether the card is managed by the agentic spend-management agent. Only agent cards can have their full details revealed. */
	isAgentCard?: boolean | null;
	/** Whether the card closes automatically after its first approved purchase. A used single-use card reports a @singleUseConsumed@ status. */
	isSingleUse?: boolean | null;
	/** Whether the card is a debit or credit card. */
	kind?: MercuryGetcardCardKind | null;
	/** Last four digits of the card's primary account number (PAN). */
	lastFour?: string | null;
	/** Merchant lock applied to this card. Present only when the card is locked to a single merchant; otherwise omitted. */
	merchantLock?: MercuryGetcardMerchantInfo | null;
	/** Cardholder name printed on the card. */
	nameOnCard?: string | null;
	/** Optional user-assigned label for the card. */
	nickname?: string | null;
	/** Activation state of a physical card. Null for virtual cards. */
	physicalCardStatus?: MercuryGetcardPhysicalCardStatus | null;
	/** Card-level spending controls. This is null when card-level limits are unavailable, including for credit cards governed by budgets. For debit cards, this includes the underlying card limits even when budgets govern purchase spending. In budget mode, the transaction limit does not gate purchases,… */
	spendLimit?: MercuryGetcardSpendLimit | null;
	/** Whether card-level limits or budgets govern purchase spending. */
	spendLimitType?: MercuryGetcardSpendLimitType | null;
	/** Current lifecycle state of the card. */
	status?: MercuryGetcardCardStatus | null;
	/** Whether the card is virtual (digital-only) or physical (printed, supports ATM). */
	type?: MercuryGetcardCardType | null;
	/** Timestamp of the last modification to the card or its settings. */
	updatedAt?: MercuryGetcardUTCTime | null;
	/** Mercury User who owns the card. */
	userId?: string | null;
};

/** Current-cycle limits for one budget linked to this card and cardholder. */
export type MercuryGetcardCardBudget = {
	/** The cardholder's spend limit for the current budget cycle, in cents. */
	amountCents?: number | null;
	/** Unique identifier for a budget */
	id?: string | null;
	/** Display name of the budget. */
	name?: string | null;
	/** Current-cycle limit minus recorded spend, clamped at zero, in cents. Authorization also uses cached allocations and in-flight holds, so its available amount may differ. */
	remainingAmountCents?: number | null;
};

/** Month and year the card expires. */
export type MercuryGetcardCardExpiration = {
	/** Calendar month. */
	month?: number | null;
	/** Four-digit calendar year. */
	year?: number | null;
};

export type MercuryGetcardCardKind = string;

export type MercuryGetcardCardStatus = string;

export type MercuryGetcardCardType = string;

export type MercuryGetcardMerchantId = string;

/** Information about a merchant that can be used for spend controls like merchant locking. */
export type MercuryGetcardMerchantInfo = {
	id?: MercuryGetcardMerchantId | null;
	name?: string | null;
};

export type MercuryGetcardMercuryCategory = string;

export type MercuryGetcardPhysicalCardStatus = string;

/** Spending controls applied to a card */
export type MercuryGetcardSpendLimit = {
	/** Maximum total spend allowed per interval, in cents. */
	amountCents?: number | null;
	/** Maximum ATM withdrawal allowed per interval, in cents. Null for virtual cards and credit cards. */
	atmAmountCents?: number | null;
	/** Rolling window the limit applies to. Has no effect on single-use cards, which close after their first approved purchase. */
	interval?: MercuryGetcardSpendLimitInterval | null;
};

export type MercuryGetcardSpendLimitInterval = string;

export type MercuryGetcardSpendLimitType = string;

export type MercuryGetcardUTCTime = string;

export type MercuryGetcreditaccountstatementsAccountStatement = {
	companyLegalAddress?: MercuryGetcreditaccountstatementsAddress | null;
	companyLegalName?: string | null;
	details?: MercuryGetcreditaccountstatementsAccountStatementPayload | null;
	downloadUrl?: string | null;
	ein?: string | null;
	endDate?: MercuryGetcreditaccountstatementsUTCTime | null;
	endingBalance?: MercuryGetcreditaccountstatementsDollar | null;
	id?: MercuryGetcreditaccountstatementsAccountStatementId | null;
	startDate?: MercuryGetcreditaccountstatementsUTCTime | null;
	transactions?: Array<MercuryGetcreditaccountstatementsAccountStatementTransaction> | null;
};

/** ID for the account statement */
export type MercuryGetcreditaccountstatementsAccountStatementId = string;

/** Account statement payload with type discriminator */
export type MercuryGetcreditaccountstatementsAccountStatementPayload = {
	/** Account-specific details based on accountType */
	accountDetails?:
		| (
				| MercuryGetcreditaccountstatementsDepositoryAccountStatementPayload
				| MercuryGetcreditaccountstatementsCreditAccountStatementPayload
		  )
		| null;
	accountType?: string | null;
};

export type MercuryGetcreditaccountstatementsAccountStatementTransaction = {
	createdAt?: MercuryGetcreditaccountstatementsUTCTime | null;
	id?: MercuryGetcreditaccountstatementsTransactionMetadataId | null;
	postedAt?: MercuryGetcreditaccountstatementsUTCTime | null;
};

export type MercuryGetcreditaccountstatementsAddress = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryGetcreditaccountstatementsISO3166Alpha2 | null;
	name?: string | null;
	postalCode?: string | null;
	region?: MercuryGetcreditaccountstatementsRegion | null;
};

export type MercuryGetcreditaccountstatementsCreditAccountStatementPayload = {
	creditLimit?: MercuryGetcreditaccountstatementsDollar | null;
	creditPeriodId?: MercuryGetcreditaccountstatementsMercuryCreditAccountStatementPeriodId | null;
	dueDate?: string | null;
	startingBalance?: MercuryGetcreditaccountstatementsDollar | null;
	totalAutopayPayments?: MercuryGetcreditaccountstatementsDollar | null;
	totalCashbackEarned?: MercuryGetcreditaccountstatementsDollar | null;
	totalOneTimePayments?: MercuryGetcreditaccountstatementsDollar | null;
	totalTransactions?: MercuryGetcreditaccountstatementsDollar | null;
};

export type MercuryGetcreditaccountstatementsCreditAccountStatementsPaginatedResponse =
	{
		page?: {
			nextPage?: MercuryGetcreditaccountstatementsAccountStatementId | null;
			previousPage?: MercuryGetcreditaccountstatementsAccountStatementId | null;
		} | null;
		statements?: Array<MercuryGetcreditaccountstatementsAccountStatement> | null;
	};

export type MercuryGetcreditaccountstatementsDepositoryAccountStatementPayload =
	{
		accountNumber?: string | null;
		routingNumber?: string | null;
	};

/** A dollar amount */
export type MercuryGetcreditaccountstatementsDollar = number;

export type MercuryGetcreditaccountstatementsISO3166Alpha2 = string;

/** ID for the credit statement period */
export type MercuryGetcreditaccountstatementsMercuryCreditAccountStatementPeriodId =
	string;

export type MercuryGetcreditaccountstatementsRegion = string;

/** ID for this transaction */
export type MercuryGetcreditaccountstatementsTransactionMetadataId = string;

export type MercuryGetcreditaccountstatementsUTCTime = string;

/** Customer address information for Accounts Receivable API */
export type MercuryGetcustomerApiV1ArCustomerAddress = {
	/** Primary street address line. */
	address1?: string | null;
	/** Secondary street address line (optional). */
	address2?: string | null;
	/** City name. */
	city?: string | null;
	/** Two-letter country code (ISO 3166-1 alpha-2). */
	country?: MercuryGetcustomerISO3166Alpha2 | null;
	/** Postal or ZIP code */
	postalCode?: string | null;
	/** State, province, or region. */
	region?: MercuryGetcustomerRegion | null;
};

/** Response data for Accounts Receivable customer API endpoints */
export type MercuryGetcustomerApiV1ArCustomerResponseData = {
	/** Address of customer. */
	address?: MercuryGetcustomerApiV1ArCustomerAddress | null;
	/** The time the customer was deleted, if it was deleted. */
	deletedAt?: MercuryGetcustomerUTCTime | null;
	/** Email of customer. */
	email?: MercuryGetcustomerEmail | null;
	/** ArCustomerId */
	id?: MercuryGetcustomerCustomerId | null;
	/** Name of customer. */
	name?: string | null;
};

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryGetcustomerCustomerId = string;

export type MercuryGetcustomerEmail = string;

export type MercuryGetcustomerISO3166Alpha2 = string;

export type MercuryGetcustomerRegion = string;

export type MercuryGetcustomerUTCTime = string;

/** ID for the API event */
export type MercuryGeteventApiEventId = string;

export type MercuryGeteventApiEventOperationType = string;

export type MercuryGeteventApiEventResourceType = string;

/** Represents a single event in the Mercury API event stream. Events track changes to resources over time, providing an audit trail of all modifications with before/after values and metadata about what changed. */
export type MercuryGeteventApiEventResponse = {
	/** List of JSON paths that were modified in this event */
	changedPaths?: Array<string> | null;
	/** Unique identifier for this event */
	id?: MercuryGeteventApiEventId | null;
	/** JSON object containing the fields that were changed and their new values */
	mergePatch?: Record<string, MercuryJsonValue> | null;
	/** Timestamp when the event occurred */
	occurredAt?: MercuryGeteventUTCTime | null;
	/** The type of operation performed (e.g., create, update, delete) */
	operationType?: MercuryGeteventApiEventOperationType | null;
	/** JSON object containing the fields that were changed and their previous values before the update */
	previousValues?: Record<string, MercuryJsonValue> | null;
	/** The ID of the resource that was affected */
	resourceId?: MercuryGeteventUUID | null;
	/** The type of resource that was affected (e.g., transaction, account) */
	resourceType?: MercuryGeteventApiEventResourceType | null;
	/** Version number of the resource after this change */
	resourceVersion?: MercuryGeteventResourceVersion | null;
};

export type MercuryGeteventResourceVersion = number;

export type MercuryGeteventUTCTime = string;

export type MercuryGeteventUUID = string;

/** ID for the API event */
export type MercuryGeteventsApiEventId = string;

export type MercuryGeteventsApiEventOperationType = string;

export type MercuryGeteventsApiEventResourceType = string;

/** Represents a single event in the Mercury API event stream. Events track changes to resources over time, providing an audit trail of all modifications with before/after values and metadata about what changed. */
export type MercuryGeteventsApiEventResponse = {
	/** List of JSON paths that were modified in this event */
	changedPaths?: Array<string> | null;
	/** Unique identifier for this event */
	id?: MercuryGeteventsApiEventId | null;
	/** JSON object containing the fields that were changed and their new values */
	mergePatch?: Record<string, MercuryJsonValue> | null;
	/** Timestamp when the event occurred */
	occurredAt?: MercuryGeteventsUTCTime | null;
	/** The type of operation performed (e.g., create, update, delete) */
	operationType?: MercuryGeteventsApiEventOperationType | null;
	/** JSON object containing the fields that were changed and their previous values before the update */
	previousValues?: Record<string, MercuryJsonValue> | null;
	/** The ID of the resource that was affected */
	resourceId?: MercuryGeteventsUUID | null;
	/** The type of resource that was affected (e.g., transaction, account) */
	resourceType?: MercuryGeteventsApiEventResourceType | null;
	/** Version number of the resource after this change */
	resourceVersion?: MercuryGeteventsResourceVersion | null;
};

/** Paginated response containing a list of API events. | Use the page cursor information to fetch additional pages of events. */
export type MercuryGeteventsApiEventsPaginatedResponse = {
	/** List of events in the current page */
	events?: Array<MercuryGeteventsApiEventResponse> | null;
	/** Pagination information including cursors for navigating to next/previous pages */
	page?: {
		nextPage?: MercuryGeteventsApiEventId | null;
		previousPage?: MercuryGeteventsApiEventId | null;
	} | null;
};

export type MercuryGeteventsResourceVersion = number;

export type MercuryGeteventsUTCTime = string;

export type MercuryGeteventsUUID = string;

/** The response type for an invoice in the api. */
export type MercuryGetinvoiceApiV1ArInvoiceResponse = {
	/** Whether or not the invoice can be paid via ach debit. */
	achDebitEnabled?: boolean | null;
	/** The total amount of the invoice line items plus taxes. */
	amount?: number | null;
	/** The time when the invoice was canceled. */
	canceledAt?: MercuryGetinvoiceUTCTime | null;
	/** Emails to be CCed on invoice notifications/reminders. */
	ccEmails?: Array<MercuryGetinvoiceEmail> | null;
	/** The timestamp when the invoice was created. */
	createdAt?: MercuryGetinvoiceUTCTime | null;
	/** Whether or not the invoice can be paid via credit card. Requires stripe to be setup for the Mercury account. */
	creditCardEnabled?: boolean | null;
	/** ISO 4217 currency code for the invoice (e.g. "USD", "EUR"). */
	currencyCode?: MercuryGetinvoiceCurrencyCode | null;
	/** Id of the customer the invoice was sent to. */
	customerId?: MercuryGetinvoiceCustomerId | null;
	/** The Mercury account where invoice payments will be deposited. Use the /api/v1/accounts endpoint to list your accounts and find the corresponding id. Only checking and savings accounts are supported. */
	destinationAccountId?: MercuryGetinvoiceTransactionPartyId | null;
	/** The due date the invoice should be paid by. */
	dueDate?: MercuryGetinvoiceDay | null;
	/** The ID of the invoice. */
	id?: MercuryGetinvoiceInvoiceId | null;
	/** Internal note for the invoice, visible by users in the mercury organization but not visible to payers. */
	internalNote?: string | null;
	/** The date of the invoice, set by the invoice creator and likely to be context specific to the type of transaction. i.e. it could be a date a service was performed, it does not need to be the date the invoice was created. */
	invoiceDate?: MercuryGetinvoiceDay | null;
	/** The payer facing invoice number/identifier. */
	invoiceNumber?: string | null;
	/** The line items for the invoice. */
	lineItems?: Array<MercuryGetinvoiceApiV1ArLineItemData> | null;
	/** Memo for the payer of the invoice. */
	payerMemo?: string | null;
	/** Purchase order number for the invoice if applicable. */
	poNumber?: string | null;
	/** The end date for the service period this invoice covers, if applicable. YYYY-MM-DD */
	servicePeriodEndDate?: MercuryGetinvoiceDay | null;
	/** The start date for the service period this invoice covers, if applicable. YYYY-MM-DD */
	servicePeriodStartDate?: MercuryGetinvoiceDay | null;
	/** Public slug for an invoice. Used to construct the pay page URL as well as the URL to retrieve the PDF of the invoice. */
	slug?: string | null;
	/** The status of the invoice. */
	status?: MercuryGetinvoicePaymentLinkStatus | null;
	/** The timestamp when the invoice was updated. */
	updatedAt?: MercuryGetinvoiceUTCTime | null;
	/** Whether or not the invoice payment instructions will show the real account and routing number for the destination account or use virtual account numbers instead. */
	useRealAccountNumber?: boolean | null;
};

/** Data for an invoice line item */
export type MercuryGetinvoiceApiV1ArLineItemData = {
	/** the name of the line item */
	name?: string | null;
	/** the id of the catalog product this line item is linked to, if any. Omit or set to null for a standalone line item. */
	productId?: MercuryGetinvoiceProductId | null;
	/** the quantity of this item */
	quantity?: number | null;
	/** the sales tax applied to this item */
	salesTaxRate?: number | null;
	/** the price of one unit of the item before sales tax */
	unitPrice?: number | null;
};

export type MercuryGetinvoiceCurrencyCode = string;

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryGetinvoiceCustomerId = string;

export type MercuryGetinvoiceDay = string;

export type MercuryGetinvoiceEmail = string;

/** ID for the invoice. */
export type MercuryGetinvoiceInvoiceId = string;

export type MercuryGetinvoicePaymentLinkStatus = string;

/** The ID of an invoicing product. Use the /api/v1/ar/products endpoint to list your products. */
export type MercuryGetinvoiceProductId = string;

/** ID for a Mercury account. */
export type MercuryGetinvoiceTransactionPartyId = string;

export type MercuryGetinvoiceUTCTime = string;

/** The object representing a file attachment for an invoice. The file is not a part of this object itself but information for where to download it will be in this object. */
export type MercuryGetinvoiceattachmentApiV1ArAttachmentResponseData = {
	/** The filename for the file. */
	fileName?: string | null;
	/** The ID of the attachment object. */
	id?: MercuryGetinvoiceattachmentAttachmentId | null;
	/** The signed download URL for the file itself. */
	url?: string | null;
};

/** ID for the attachment. */
export type MercuryGetinvoiceattachmentAttachmentId = string;

export type MercuryGetorganizationApiBillingCadence = string;

export type MercuryGetorganizationApiOrganizationKind = string;

export type MercuryGetorganizationApiSubscriptionTier = string;

/** DBA (Doing Business As) information */
export type MercuryGetorganizationOrganizationDBA = {
	/** Whether this DBA is set as the default for payments */
	dbaIsDefault?: boolean | null;
	/** The DBA name */
	dbaName?: string | null;
};

/** Organization information */
export type MercuryGetorganizationOrganizationInfo = {
	/** How often the organization is billed for its current subscription. Always "monthly" when the tier is "free". */
	billingCadence?: MercuryGetorganizationApiBillingCadence | null;
	/** List of DBAs (Doing Business As names) for this organization */
	dbas?: Array<MercuryGetorganizationOrganizationDBA> | null;
	/** Employer Identification Number (EIN), if available */
	ein?: string | null;
	/** Unique identifier for the organization */
	id?: MercuryGetorganizationUUID | null;
	/** Whether this is a personal or business organization */
	kind?: MercuryGetorganizationApiOrganizationKind | null;
	/** Legal business name as registered */
	legalBusinessName?: string | null;
	/** The Mercury subscription tier this organization is currently on. Reports "free" when the organization has no paid subscription. */
	subscriptionTier?: MercuryGetorganizationApiSubscriptionTier | null;
};

/** Response containing organization details. */
export type MercuryGetorganizationOrganizationResponse = {
	/** Organization information */
	organization?: MercuryGetorganizationOrganizationInfo | null;
};

export type MercuryGetorganizationUUID = string;

export type MercuryGetreceiptApiV1ReceiptFailureReason = string;

/** Public view of a receipt and its matching state. */
export type MercuryGetreceiptApiV1ReceiptResponse = {
	createdAt?: MercuryGetreceiptUTCTime | null;
	/** Why processing failed when `status` is `failed`; absent when no reason was recorded. */
	failureReason?: MercuryGetreceiptApiV1ReceiptFailureReason | null;
	fileName?: string | null;
	id?: MercuryGetreceiptReceiptId | null;
	/** The attachment this receipt became on `matchedTransactionId`, present only while it is still attached there. Absent when the receipt is not matched, the attachment was removed, and for some older receipts. Can be briefly absent right after `status` becomes `matched`. */
	matchedAttachmentId?: MercuryGetreceiptAttachmentId | null;
	/** The transaction this receipt was matched to, once matched. */
	matchedTransactionId?: MercuryGetreceiptTransactionMetadataId | null;
	status?: MercuryGetreceiptApiV1ReceiptStatus | null;
	/** When Mercury began processing the direct upload; absent until matching starts. */
	uploadedAt?: MercuryGetreceiptUTCTime | null;
};

export type MercuryGetreceiptApiV1ReceiptStatus = string;

/** ID for the attachment. */
export type MercuryGetreceiptAttachmentId = string;

/** ID for the receipt */
export type MercuryGetreceiptReceiptId = string;

/** ID for this transaction */
export type MercuryGetreceiptTransactionMetadataId = string;

export type MercuryGetreceiptUTCTime = string;

export type MercuryGetrecipientAddress = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryGetrecipientISO3166Alpha2 | null;
	name?: string | null;
	postalCode?: string | null;
	region?: MercuryGetrecipientRegion | null;
};

export type MercuryGetrecipientAddressWithoutName = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryGetrecipientISO3166Alpha2 | null;
	postalCode?: string | null;
	region?: MercuryGetrecipientRegion | null;
};

export type MercuryGetrecipientCheckInfo = {
	address?: MercuryGetrecipientAddressWithoutName | null;
};

export type MercuryGetrecipientDomesticWireRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryGetrecipientAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryGetrecipientElectronicAccountType = string;

export type MercuryGetrecipientElectronicRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryGetrecipientAddressWithoutName | null;
	bankName?: string | null;
	electronicAccountType?: MercuryGetrecipientElectronicAccountType | null;
	routingNumber?: string | null;
};

export type MercuryGetrecipientEmail = string;

export type MercuryGetrecipientISO3166Alpha2 = string;

/** Extra data for Argentine recipients of international wires. Column requires it for ARS transfers to banks in Argentina. */
export type MercuryGetrecipientInternationalWireArgentinaSpecificData = {
	/** The 11-digit CUIL of an individual recipient, or CUIT of a business recipient. */
	legalId?: string | null;
};

export type MercuryGetrecipientInternationalWireAustraliaSpecificData = {
	bsbCode?: string | null;
};

export type MercuryGetrecipientInternationalWireBrazilSpecificData = {
	legalId?: string | null;
};

export type MercuryGetrecipientInternationalWireCanadaSpecificData = {
	bankCode?: string | null;
	transitNumber?: string | null;
};

export type MercuryGetrecipientInternationalWireChileSpecificData = {
	legalId?: string | null;
};

export type MercuryGetrecipientInternationalWireColombiaSpecificData = {
	legalId?: string | null;
};

export type MercuryGetrecipientInternationalWireCorrespondentInfo = {
	bankName?: string | null;
	routingNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryGetrecipientInternationalWireCountrySpecificData = {
	/** The recipient's legal ID, which Column requires for ARS wires to Argentine banks. */
	argentina?: MercuryGetrecipientInternationalWireArgentinaSpecificData | null;
	australia?: MercuryGetrecipientInternationalWireAustraliaSpecificData | null;
	brazil?: MercuryGetrecipientInternationalWireBrazilSpecificData | null;
	canada?: MercuryGetrecipientInternationalWireCanadaSpecificData | null;
	chile?: MercuryGetrecipientInternationalWireChileSpecificData | null;
	colombia?: MercuryGetrecipientInternationalWireColombiaSpecificData | null;
	dominicanRepublic?: MercuryGetrecipientInternationalWireDominicanRepublicSpecificData | null;
	honduras?: MercuryGetrecipientInternationalWireHondurasSpecificData | null;
	india?: MercuryGetrecipientInternationalWireIndiaSpecificData | null;
	/** The recipient bank's bank and branch code, which Column requires for IDR wires to Indonesian banks. */
	indonesia?: MercuryGetrecipientInternationalWireIndonesiaSpecificData | null;
	kazakhstan?: MercuryGetrecipientInternationalWireKazakhstanSpecificData | null;
	pakistan?: MercuryGetrecipientInternationalWirePakistanSpecificData | null;
	paraguay?: MercuryGetrecipientInternationalWireParaguaySpecificData | null;
	philippines?: MercuryGetrecipientInternationalWirePhilippinesSpecificData | null;
	russia?: MercuryGetrecipientInternationalWireRussiaSpecificData | null;
	southAfrica?: MercuryGetrecipientInternationalWireSouthAfricaSpecificData | null;
};

export type MercuryGetrecipientInternationalWireDominicanRepublicSpecificData =
	{
		accountType?: MercuryGetrecipientSwiftBankAccountType | null;
		legalId?: string | null;
	};

export type MercuryGetrecipientInternationalWireHondurasSpecificData = {
	accountType?: MercuryGetrecipientSwiftBankAccountType | null;
	legalId?: string | null;
};

export type MercuryGetrecipientInternationalWireIndiaSpecificData = {
	ifscCode?: string | null;
};

/** Extra data for Indonesian recipients of international wires. Column requires it for IDR transfers to banks in Indonesia. */
export type MercuryGetrecipientInternationalWireIndonesiaSpecificData = {
	/** The recipient bank's 3-digit bank code followed by its 4-digit branch code. */
	bankCode?: string | null;
};

export type MercuryGetrecipientInternationalWireKazakhstanSpecificData = {
	legalId?: string | null;
};

export type MercuryGetrecipientInternationalWirePakistanSpecificData = {
	legalId?: string | null;
	legalIdType?: MercuryGetrecipientPakistaniLegalIdType | null;
};

export type MercuryGetrecipientInternationalWireParaguaySpecificData = {
	legalId?: string | null;
};

export type MercuryGetrecipientInternationalWirePhilippinesSpecificData = {
	routingNumber?: string | null;
};

export type MercuryGetrecipientInternationalWireRoutingInfo = {
	address?: MercuryGetrecipientAddressWithoutName | null;
	bankDetails?: MercuryGetrecipientSwiftCodeData | null;
	correspondentInfo?: MercuryGetrecipientInternationalWireCorrespondentInfo | null;
	countrySpecific?: MercuryGetrecipientInternationalWireCountrySpecificData | null;
	emailAddress?: string | null;
	iban?: string | null;
	phoneNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryGetrecipientInternationalWireRussiaSpecificData = {
	inn?: string | null;
};

export type MercuryGetrecipientInternationalWireSouthAfricaSpecificData = {
	branchCode?: string | null;
};

export type MercuryGetrecipientPakistaniLegalIdType = string;

export type MercuryGetrecipientPaymentMethod = string;

export type MercuryGetrecipientRealTimePaymentRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryGetrecipientAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryGetrecipientRecipientAttachment = {
	/** Name of the uploaded file */
	fileName?: string | null;
	/** The tax form type (W-9 for US persons, W-8BEN for foreign individuals, W-8BEN-E for foreign entities) */
	formType?: MercuryGetrecipientTaxFormType | null;
	/** Timestamp when the attachment was uploaded */
	uploadedAt?: MercuryGetrecipientUTCTime | null;
	/** Presigned URL to download the attachment (valid for 12 hours) */
	url?: string | null;
};

export type MercuryGetrecipientRecipientInfo = {
	address?: MercuryGetrecipientAddress | null;
	attachments?: Array<MercuryGetrecipientRecipientAttachment> | null;
	checkInfo?: MercuryGetrecipientCheckInfo | null;
	contactEmail?: MercuryGetrecipientEmail | null;
	dateLastPaid?: MercuryGetrecipientUTCTime | null;
	defaultAddress?: MercuryGetrecipientAddressWithoutName | null;
	defaultPaymentMethod?: MercuryGetrecipientPaymentMethod | null;
	domesticWireRoutingInfo?: MercuryGetrecipientDomesticWireRoutingInfo | null;
	electronicRoutingInfo?: MercuryGetrecipientElectronicRoutingInfo | null;
	emails?: Array<MercuryGetrecipientEmail> | null;
	id?: MercuryGetrecipientTransactionPartyId | null;
	internationalWireRoutingInfo?: MercuryGetrecipientInternationalWireRoutingInfo | null;
	inviteId?: MercuryGetrecipientSlug | null;
	isBusiness?: boolean | null;
	name?: string | null;
	nickname?: string | null;
	realTimePaymentRoutingInfo?: MercuryGetrecipientRealTimePaymentRoutingInfo | null;
	status?: MercuryGetrecipientRecipientStatus | null;
};

export type MercuryGetrecipientRecipientStatus = string;

export type MercuryGetrecipientRegion = string;

export type MercuryGetrecipientSlug = string;

export type MercuryGetrecipientSwiftBankAccountType = string;

export type MercuryGetrecipientSwiftCodeData = {
	bankCityState?: string | null;
	bankCountry?: MercuryGetrecipientISO3166Alpha2 | null;
	bankName?: string | null;
};

export type MercuryGetrecipientTaxFormType = string;

/** ID for a Mercury account. */
export type MercuryGetrecipientTransactionPartyId = string;

export type MercuryGetrecipientUTCTime = string;

export type MercuryGetrecipientinviteEmail = string;

export type MercuryGetrecipientinvitePaymentMethod = string;

export type MercuryGetrecipientinviteRecipientInviteApiResponse = {
	/** Recipient contact email the invite was created for. */
	contactEmail?: MercuryGetrecipientinviteEmail | null;
	/** When the invite was created. */
	createdAt?: MercuryGetrecipientinviteUTCTime | null;
	/** When the invite expires, if it has an expiry. */
	expiresAt?: MercuryGetrecipientinviteUTCTime | null;
	/** The invite's id, also embedded in 'onboardingUrl'. */
	id?: MercuryGetrecipientinviteRecipientInviteId | null;
	/** Recipient name the invite was created for. */
	name?: string | null;
	/** Notes shown to the recipient, if any. */
	notes?: string | null;
	/** URL where the recipient submits their payment details. */
	onboardingUrl?: string | null;
	/** Payment methods the recipient may submit details for. */
	paymentMethods?: Array<MercuryGetrecipientinvitePaymentMethod> | null;
	/** The existing recipient this invite is for, if any. */
	recipientId?: MercuryGetrecipientinviteTransactionPartyId | null;
	/** Whether the recipient must upload a tax document. */
	requireTaxDocument?: boolean | null;
	/** Status of the invite. */
	status?: MercuryGetrecipientinviteRecipientInviteStatus | null;
};

/** ID for the invite */
export type MercuryGetrecipientinviteRecipientInviteId = string;

export type MercuryGetrecipientinviteRecipientInviteStatus = string;

/** ID for a Mercury account. */
export type MercuryGetrecipientinviteTransactionPartyId = string;

export type MercuryGetrecipientinviteUTCTime = string;

export type MercuryGetrecipientsAddress = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryGetrecipientsISO3166Alpha2 | null;
	name?: string | null;
	postalCode?: string | null;
	region?: MercuryGetrecipientsRegion | null;
};

export type MercuryGetrecipientsAddressWithoutName = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryGetrecipientsISO3166Alpha2 | null;
	postalCode?: string | null;
	region?: MercuryGetrecipientsRegion | null;
};

export type MercuryGetrecipientsCheckInfo = {
	address?: MercuryGetrecipientsAddressWithoutName | null;
};

export type MercuryGetrecipientsDomesticWireRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryGetrecipientsAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryGetrecipientsElectronicAccountType = string;

export type MercuryGetrecipientsElectronicRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryGetrecipientsAddressWithoutName | null;
	bankName?: string | null;
	electronicAccountType?: MercuryGetrecipientsElectronicAccountType | null;
	routingNumber?: string | null;
};

export type MercuryGetrecipientsEmail = string;

export type MercuryGetrecipientsISO3166Alpha2 = string;

/** Extra data for Argentine recipients of international wires. Column requires it for ARS transfers to banks in Argentina. */
export type MercuryGetrecipientsInternationalWireArgentinaSpecificData = {
	/** The 11-digit CUIL of an individual recipient, or CUIT of a business recipient. */
	legalId?: string | null;
};

export type MercuryGetrecipientsInternationalWireAustraliaSpecificData = {
	bsbCode?: string | null;
};

export type MercuryGetrecipientsInternationalWireBrazilSpecificData = {
	legalId?: string | null;
};

export type MercuryGetrecipientsInternationalWireCanadaSpecificData = {
	bankCode?: string | null;
	transitNumber?: string | null;
};

export type MercuryGetrecipientsInternationalWireChileSpecificData = {
	legalId?: string | null;
};

export type MercuryGetrecipientsInternationalWireColombiaSpecificData = {
	legalId?: string | null;
};

export type MercuryGetrecipientsInternationalWireCorrespondentInfo = {
	bankName?: string | null;
	routingNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryGetrecipientsInternationalWireCountrySpecificData = {
	/** The recipient's legal ID, which Column requires for ARS wires to Argentine banks. */
	argentina?: MercuryGetrecipientsInternationalWireArgentinaSpecificData | null;
	australia?: MercuryGetrecipientsInternationalWireAustraliaSpecificData | null;
	brazil?: MercuryGetrecipientsInternationalWireBrazilSpecificData | null;
	canada?: MercuryGetrecipientsInternationalWireCanadaSpecificData | null;
	chile?: MercuryGetrecipientsInternationalWireChileSpecificData | null;
	colombia?: MercuryGetrecipientsInternationalWireColombiaSpecificData | null;
	dominicanRepublic?: MercuryGetrecipientsInternationalWireDominicanRepublicSpecificData | null;
	honduras?: MercuryGetrecipientsInternationalWireHondurasSpecificData | null;
	india?: MercuryGetrecipientsInternationalWireIndiaSpecificData | null;
	/** The recipient bank's bank and branch code, which Column requires for IDR wires to Indonesian banks. */
	indonesia?: MercuryGetrecipientsInternationalWireIndonesiaSpecificData | null;
	kazakhstan?: MercuryGetrecipientsInternationalWireKazakhstanSpecificData | null;
	pakistan?: MercuryGetrecipientsInternationalWirePakistanSpecificData | null;
	paraguay?: MercuryGetrecipientsInternationalWireParaguaySpecificData | null;
	philippines?: MercuryGetrecipientsInternationalWirePhilippinesSpecificData | null;
	russia?: MercuryGetrecipientsInternationalWireRussiaSpecificData | null;
	southAfrica?: MercuryGetrecipientsInternationalWireSouthAfricaSpecificData | null;
};

export type MercuryGetrecipientsInternationalWireDominicanRepublicSpecificData =
	{
		accountType?: MercuryGetrecipientsSwiftBankAccountType | null;
		legalId?: string | null;
	};

export type MercuryGetrecipientsInternationalWireHondurasSpecificData = {
	accountType?: MercuryGetrecipientsSwiftBankAccountType | null;
	legalId?: string | null;
};

export type MercuryGetrecipientsInternationalWireIndiaSpecificData = {
	ifscCode?: string | null;
};

/** Extra data for Indonesian recipients of international wires. Column requires it for IDR transfers to banks in Indonesia. */
export type MercuryGetrecipientsInternationalWireIndonesiaSpecificData = {
	/** The recipient bank's 3-digit bank code followed by its 4-digit branch code. */
	bankCode?: string | null;
};

export type MercuryGetrecipientsInternationalWireKazakhstanSpecificData = {
	legalId?: string | null;
};

export type MercuryGetrecipientsInternationalWirePakistanSpecificData = {
	legalId?: string | null;
	legalIdType?: MercuryGetrecipientsPakistaniLegalIdType | null;
};

export type MercuryGetrecipientsInternationalWireParaguaySpecificData = {
	legalId?: string | null;
};

export type MercuryGetrecipientsInternationalWirePhilippinesSpecificData = {
	routingNumber?: string | null;
};

export type MercuryGetrecipientsInternationalWireRoutingInfo = {
	address?: MercuryGetrecipientsAddressWithoutName | null;
	bankDetails?: MercuryGetrecipientsSwiftCodeData | null;
	correspondentInfo?: MercuryGetrecipientsInternationalWireCorrespondentInfo | null;
	countrySpecific?: MercuryGetrecipientsInternationalWireCountrySpecificData | null;
	emailAddress?: string | null;
	iban?: string | null;
	phoneNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryGetrecipientsInternationalWireRussiaSpecificData = {
	inn?: string | null;
};

export type MercuryGetrecipientsInternationalWireSouthAfricaSpecificData = {
	branchCode?: string | null;
};

export type MercuryGetrecipientsPageTotal = number;

export type MercuryGetrecipientsPakistaniLegalIdType = string;

export type MercuryGetrecipientsPaymentMethod = string;

export type MercuryGetrecipientsRealTimePaymentRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryGetrecipientsAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryGetrecipientsRecipientAttachment = {
	/** Name of the uploaded file */
	fileName?: string | null;
	/** The tax form type (W-9 for US persons, W-8BEN for foreign individuals, W-8BEN-E for foreign entities) */
	formType?: MercuryGetrecipientsTaxFormType | null;
	/** Timestamp when the attachment was uploaded */
	uploadedAt?: MercuryGetrecipientsUTCTime | null;
	/** Presigned URL to download the attachment (valid for 12 hours) */
	url?: string | null;
};

/** ID for the recipient */
export type MercuryGetrecipientsRecipientId = string;

export type MercuryGetrecipientsRecipientInfo = {
	address?: MercuryGetrecipientsAddress | null;
	attachments?: Array<MercuryGetrecipientsRecipientAttachment> | null;
	checkInfo?: MercuryGetrecipientsCheckInfo | null;
	contactEmail?: MercuryGetrecipientsEmail | null;
	dateLastPaid?: MercuryGetrecipientsUTCTime | null;
	defaultAddress?: MercuryGetrecipientsAddressWithoutName | null;
	defaultPaymentMethod?: MercuryGetrecipientsPaymentMethod | null;
	domesticWireRoutingInfo?: MercuryGetrecipientsDomesticWireRoutingInfo | null;
	electronicRoutingInfo?: MercuryGetrecipientsElectronicRoutingInfo | null;
	emails?: Array<MercuryGetrecipientsEmail> | null;
	id?: MercuryGetrecipientsTransactionPartyId | null;
	internationalWireRoutingInfo?: MercuryGetrecipientsInternationalWireRoutingInfo | null;
	inviteId?: MercuryGetrecipientsSlug | null;
	isBusiness?: boolean | null;
	name?: string | null;
	nickname?: string | null;
	realTimePaymentRoutingInfo?: MercuryGetrecipientsRealTimePaymentRoutingInfo | null;
	status?: MercuryGetrecipientsRecipientStatus | null;
};

export type MercuryGetrecipientsRecipientStatus = string;

export type MercuryGetrecipientsRecipientsPaginatedResponse = {
	/** Pagination information including cursors for navigating to next/previous pages */
	page?: {
		nextPage?: MercuryGetrecipientsRecipientId | null;
		previousPage?: MercuryGetrecipientsRecipientId | null;
	} | null;
	/** List of recipients in the current page */
	recipients?: Array<MercuryGetrecipientsRecipientInfo> | null;
	/** Total number of recipients in the current page */
	total?: MercuryGetrecipientsPageTotal | null;
};

export type MercuryGetrecipientsRegion = string;

export type MercuryGetrecipientsSlug = string;

export type MercuryGetrecipientsSwiftBankAccountType = string;

export type MercuryGetrecipientsSwiftCodeData = {
	bankCityState?: string | null;
	bankCountry?: MercuryGetrecipientsISO3166Alpha2 | null;
	bankName?: string | null;
};

export type MercuryGetrecipientsTaxFormType = string;

/** ID for a Mercury account. */
export type MercuryGetrecipientsTransactionPartyId = string;

export type MercuryGetrecipientsUTCTime = string;

/** A file linked to a reimbursement. */
export type MercuryGetreimbursementApiV1ReimbursementAttachment = {
	fileName?: string | null;
	id?: MercuryGetreimbursementExpenseAttachmentId | null;
	/** Presigned download URL. Expires after 24 hours. Request the reimbursement again for a new URL. */
	url?: string | null;
};

/** Public view of a single reimbursement, keyed on the stable 'ExpenseId'. */
export type MercuryGetreimbursementApiV1ReimbursementResponse = {
	/** The positive amount spent in the submitted currency. */
	amount?: number | null;
	attachments?: Array<MercuryGetreimbursementApiV1ReimbursementAttachment> | null;
	categoryId?: MercuryGetreimbursementCategoryId | null;
	currency?: MercuryGetreimbursementCurrencyCode | null;
	datePaidFor?: MercuryGetreimbursementDay | null;
	/** Stable id of the reimbursement. */
	id?: MercuryGetreimbursementExpenseId | null;
	merchantName?: string | null;
	notes?: string | null;
	paymentStatus?: MercuryGetreimbursementReimbursementPaymentStatus | null;
	reviewStatus?: MercuryGetreimbursementReimbursementReviewStatus | null;
	submittedAt?: MercuryGetreimbursementUTCTime | null;
	submitterUserId?: MercuryGetreimbursementUserId | null;
	/** The payout transaction, once one exists. */
	transactionId?: MercuryGetreimbursementTransactionMetadataId | null;
};

/** ID for the category */
export type MercuryGetreimbursementCategoryId = string;

export type MercuryGetreimbursementCurrencyCode = string;

export type MercuryGetreimbursementDay = string;

/** ID for the expense attachment */
export type MercuryGetreimbursementExpenseAttachmentId = string;

/** ID for the expense */
export type MercuryGetreimbursementExpenseId = string;

/** Payout state, separate from review. - `pending`: no payout in progress. The reimbursement isn't approved yet, or it's approved and waiting for a payout batch. A canceled payout, or one Mercury retries automatically, also returns to `pending`. - `initiated`: the payout is in progress. - `paid`:… */
export type MercuryGetreimbursementReimbursementPaymentStatus = string;

/** Review state, separate from payment. - `submitted`: waiting for review. - `updatesRequested`: a reviewer asked the submitter for changes. - `approved`: a reviewer approved it. `paymentStatus` shows the payout. - `denied`: a reviewer denied it. - `canceled`: the submitter canceled it. */
export type MercuryGetreimbursementReimbursementReviewStatus = string;

/** ID for this transaction */
export type MercuryGetreimbursementTransactionMetadataId = string;

export type MercuryGetreimbursementUTCTime = string;

/** ID for the user */
export type MercuryGetreimbursementUserId = string;

/** A summary of a SAFE request. */
export type MercuryGetsaferequestAPISafeRequest = {
	canceledAt?: MercuryGetsaferequestUTCTime | null;
	discountRate?: number | null;
	documentUrl?: string | null;
	expiresAt?: MercuryGetsaferequestUTCTime | null;
	governingState?: MercuryGetsaferequestUSState | null;
	id?: MercuryGetsaferequestSafeRequestId | null;
	includesMostFavoredNationClause?: boolean | null;
	includesProRataRightsLetter?: boolean | null;
	investmentAmount?: MercuryGetsaferequestPositiveDollar | null;
	investmentDate?: MercuryGetsaferequestDay | null;
	investor?: MercuryGetsaferequestAPISafeRequestInvestor | null;
	organization?: MercuryGetsaferequestAPISafeRequestOrganization | null;
	paidAt?: MercuryGetsaferequestUTCTime | null;
	signedByInvestorAt?: MercuryGetsaferequestUTCTime | null;
	signedByOwnerAt?: MercuryGetsaferequestUTCTime | null;
	valuationCap?: MercuryGetsaferequestPositiveDollar | null;
	valuationType?: MercuryGetsaferequestValuationType | null;
};

/** Details about the investor buying the equity. */
export type MercuryGetsaferequestAPISafeRequestInvestor = {
	additionalBylines?: string | null;
	address?: string | null;
	investorType?: MercuryGetsaferequestSafeRequestInvestorType | null;
	legalEntityName?: string | null;
	signatoryEmail?: MercuryGetsaferequestEmail | null;
	signatoryName?: string | null;
	signatoryTitle?: string | null;
};

/** Details about the organization selling the equity */
export type MercuryGetsaferequestAPISafeRequestOrganization = {
	legalEntityName?: string | null;
	signatoryEmail?: MercuryGetsaferequestEmail | null;
	signatoryName?: string | null;
	signatoryTitle?: string | null;
};

export type MercuryGetsaferequestDay = string;

export type MercuryGetsaferequestEmail = string;

/** A positive dollar amount with at least 1 cent. */
export type MercuryGetsaferequestPositiveDollar = number;

/** ID for the SAFE request */
export type MercuryGetsaferequestSafeRequestId = string;

export type MercuryGetsaferequestSafeRequestInvestorType = string;

export type MercuryGetsaferequestUSState = string;

export type MercuryGetsaferequestUTCTime = string;

export type MercuryGetsaferequestValuationType = string;

/** A summary of a SAFE request. */
export type MercuryGetsaferequestsAPISafeRequest = {
	canceledAt?: MercuryGetsaferequestsUTCTime | null;
	discountRate?: number | null;
	documentUrl?: string | null;
	expiresAt?: MercuryGetsaferequestsUTCTime | null;
	governingState?: MercuryGetsaferequestsUSState | null;
	id?: MercuryGetsaferequestsSafeRequestId | null;
	includesMostFavoredNationClause?: boolean | null;
	includesProRataRightsLetter?: boolean | null;
	investmentAmount?: MercuryGetsaferequestsPositiveDollar | null;
	investmentDate?: MercuryGetsaferequestsDay | null;
	investor?: MercuryGetsaferequestsAPISafeRequestInvestor | null;
	organization?: MercuryGetsaferequestsAPISafeRequestOrganization | null;
	paidAt?: MercuryGetsaferequestsUTCTime | null;
	signedByInvestorAt?: MercuryGetsaferequestsUTCTime | null;
	signedByOwnerAt?: MercuryGetsaferequestsUTCTime | null;
	valuationCap?: MercuryGetsaferequestsPositiveDollar | null;
	valuationType?: MercuryGetsaferequestsValuationType | null;
};

/** Details about the investor buying the equity. */
export type MercuryGetsaferequestsAPISafeRequestInvestor = {
	additionalBylines?: string | null;
	address?: string | null;
	investorType?: MercuryGetsaferequestsSafeRequestInvestorType | null;
	legalEntityName?: string | null;
	signatoryEmail?: MercuryGetsaferequestsEmail | null;
	signatoryName?: string | null;
	signatoryTitle?: string | null;
};

/** Details about the organization selling the equity */
export type MercuryGetsaferequestsAPISafeRequestOrganization = {
	legalEntityName?: string | null;
	signatoryEmail?: MercuryGetsaferequestsEmail | null;
	signatoryName?: string | null;
	signatoryTitle?: string | null;
};

export type MercuryGetsaferequestsDay = string;

export type MercuryGetsaferequestsEmail = string;

/** A positive dollar amount with at least 1 cent. */
export type MercuryGetsaferequestsPositiveDollar = number;

/** ID for the SAFE request */
export type MercuryGetsaferequestsSafeRequestId = string;

export type MercuryGetsaferequestsSafeRequestInvestorType = string;

export type MercuryGetsaferequestsUSState = string;

export type MercuryGetsaferequestsUTCTime = string;

export type MercuryGetsaferequestsValuationType = string;

export type MercuryGetsendmoneyapprovalrequestDay = string;

export type MercuryGetsendmoneyapprovalrequestPaymentApprovalReview = {
	reviewedAt?: MercuryGetsendmoneyapprovalrequestUTCTime | null;
	reviewerUserId?: MercuryGetsendmoneyapprovalrequestUserId | null;
	status?: MercuryGetsendmoneyapprovalrequestPaymentApprovalReviewStatus | null;
};

export type MercuryGetsendmoneyapprovalrequestPaymentApprovalReviewStatus =
	string;

/** A positive dollar amount with at least 1 cent. */
export type MercuryGetsendmoneyapprovalrequestPositiveDollar = number;

export type MercuryGetsendmoneyapprovalrequestRequestSendMoneyPaymentMethod =
	string;

export type MercuryGetsendmoneyapprovalrequestReviewRequestStatus = string;

/** A pending or completed approval request for a Mercury payment. */
export type MercuryGetsendmoneyapprovalrequestSendMoneyApprovalRequestResponse =
	{
		accountId?: MercuryGetsendmoneyapprovalrequestTransactionPartyId | null;
		amount?: MercuryGetsendmoneyapprovalrequestPositiveDollar | null;
		/** Time at which the payment request was created. */
		createdAt?: MercuryGetsendmoneyapprovalrequestUTCTime | null;
		memo?: string | null;
		/** Total number of approvals required for this payment to be sent. Omitted for older requests where the requirement is not available. */
		numberOfApproversRequired?: number | null;
		paymentMethod?: MercuryGetsendmoneyapprovalrequestRequestSendMoneyPaymentMethod | null;
		recipientId?: MercuryGetsendmoneyapprovalrequestTransactionPartyId | null;
		requestId?: string | null;
		/** The user who created the payment request. */
		requestedByUserId?: MercuryGetsendmoneyapprovalrequestUserId | null;
		/** True when the approval requirement recorded for this payment names the requester as its approver. Reflects the recorded requirement, not the requester's current standing, so submitting the approval can still be refused. The value persists after the request settles and says only whether the… */
		requesterMayApprove?: boolean | null;
		/** Approval decisions recorded against this request, ordered from oldest to most recent. */
		reviews?: Array<MercuryGetsendmoneyapprovalrequestPaymentApprovalReview> | null;
		/** Date on which the payment is scheduled to be sent once fully approved. Null when the payment will be sent as soon as approvals are complete. */
		scheduledSendDate?: MercuryGetsendmoneyapprovalrequestDay | null;
		status?: MercuryGetsendmoneyapprovalrequestReviewRequestStatus | null;
	};

/** ID for a Mercury account. */
export type MercuryGetsendmoneyapprovalrequestTransactionPartyId = string;

export type MercuryGetsendmoneyapprovalrequestUTCTime = string;

/** ID for the user */
export type MercuryGetsendmoneyapprovalrequestUserId = string;

/** A positive dollar amount with at least 1 cent. */
export type MercuryGettaskPositiveDollar = number;

/** A task that a user must complete. */
export type MercuryGettaskTask = {
	/** The amount in USD that the task is about. */
	amount?: MercuryGettaskPositiveDollar | null;
	category?: MercuryGettaskTaskCategory | null;
	completedAt?: MercuryGettaskUTCTime | null;
	/** The date when Mercury created the task. */
	createdAt?: MercuryGettaskUTCTime | null;
	description?: string | null;
	dueDate?: MercuryGettaskUTCTime | null;
	id?: MercuryGettaskUUID | null;
	/** The type of task. Mercury can add new values. Clients must accept unknown values. */
	kind?: MercuryGettaskTaskKind | null;
	product?: MercuryGettaskTaskProduct | null;
	/** The resource that the task refers to. */
	relatedResource?: MercuryGettaskTaskRelatedResource | null;
	resolution?: MercuryGettaskTaskResolution | null;
	status?: MercuryGettaskTaskNotificationStatus | null;
	title?: string | null;
	urgency?: MercuryGettaskTaskUrgency | null;
	/** The Mercury URL where you can complete the task. */
	webUrl?: string | null;
};

/** Open-ended task category. Current values include approvals, people, transactions, spending, verification, accounting, access, and account. Clients must accept new values. */
export type MercuryGettaskTaskCategory = string;

export type MercuryGettaskTaskKind = string;

export type MercuryGettaskTaskNotificationStatus = string;

/** Open-ended task product. Current values include banking, books, payroll, general, and command. Clients must accept new values. */
export type MercuryGettaskTaskProduct = string;

/** The resource that the task refers to. */
export type MercuryGettaskTaskRelatedResource = {
	/** The ID of the resource. To get the resource, use the API operation for its type. That operation requires its own scope. */
	id?: string | null;
	/** The type of resource. Mercury can add new values. Clients must accept unknown values. */
	type?: MercuryGettaskTaskRelatedResourceType | null;
};

export type MercuryGettaskTaskRelatedResourceType = string;

/** How to complete the task. */
export type MercuryGettaskTaskResolution = {
	method?: MercuryGettaskTaskResolutionMethod | null;
	/** The API operations that can complete the task. Each operation requires its own scope. This list is empty when you must complete the task in the Mercury app. Mercury can add new values. Clients must accept unknown values. */
	operations?: Array<MercuryGettaskTaskResolutionOperation> | null;
};

export type MercuryGettaskTaskResolutionMethod = string;

export type MercuryGettaskTaskResolutionOperation = string;

/** Open-ended task urgency. Current values include critical and normal. Clients must accept new values. */
export type MercuryGettaskTaskUrgency = string;

export type MercuryGettaskUTCTime = string;

export type MercuryGettaskUUID = string;

export type MercuryGettransactionAccountingSyncStatus = string;

export type MercuryGettransactionAddressData = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	postalCode?: string | null;
	state?: MercuryGettransactionUSState | null;
};

export type MercuryGettransactionAddressWithoutName = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryGettransactionISO3166Alpha2 | null;
	postalCode?: string | null;
	region?: MercuryGettransactionRegion | null;
};

/** ID for the attachment. */
export type MercuryGettransactionAttachmentId = string;

/** Represents an expense category for transaction classification. */
export type MercuryGettransactionCategoryData = {
	/** The ID of the category */
	id?: MercuryGettransactionCategoryId | null;
	/** The name of the category */
	name?: string | null;
	/** Whether this category is applicable to card transactions */
	visibleForCardSpend?: boolean | null;
	/** Whether this category is applicable to all other transaction kinds */
	visibleForOther?: boolean | null;
	/** Whether this category is applicable to expense reimbursement transactions */
	visibleForReimbursements?: boolean | null;
};

/** ID for the category */
export type MercuryGettransactionCategoryId = string;

export type MercuryGettransactionCreditCardId = string;

export type MercuryGettransactionCreditCardInfo = {
	email?: string | null;
	/** Superseded by the flat `transaction.cardId`, which identifies the card on any card payment or refund without branching on debit vs credit. Retained for backwards compatibility; a formal (OpenAPI-level) deprecation will follow in a separate change. */
	id?: MercuryGettransactionCreditCardId | null;
	paymentMethod?: string | null;
};

export type MercuryGettransactionCurrencyCode = string;

export type MercuryGettransactionCurrencyExchangeInfo = {
	convertedFromAmount?: number | null;
	convertedFromCurrency?: MercuryGettransactionCurrencyCode | null;
	convertedToAmount?: number | null;
	convertedToCurrency?: MercuryGettransactionCurrencyCode | null;
	/** Exchange rate goes from "from currency" to "to currency" (ie from currency * exchange rate = to currency) */
	exchangeRate?: number | null;
	feeAmount?: number | null;
	feePercentage?: number | null;
	feeTransactionId?: MercuryGettransactionTransactionMetadataId | null;
};

export type MercuryGettransactionDebitCardId = string;

export type MercuryGettransactionDebitCardInfo = {
	/** Superseded by the flat `transaction.cardId`, which identifies the card on any card payment or refund without branching on debit vs credit. Retained for backwards compatibility; a formal (OpenAPI-level) deprecation will follow in a separate change. */
	id?: MercuryGettransactionDebitCardId | null;
};

export type MercuryGettransactionDomesticWireRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryGettransactionAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryGettransactionElectronicAccountType = string;

export type MercuryGettransactionElectronicRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryGettransactionAddressWithoutName | null;
	bankName?: string | null;
	electronicAccountType?: MercuryGettransactionElectronicAccountType | null;
	routingNumber?: string | null;
};

/** A GL code allocation on a transaction — a GL code name paired with the amount allocated to it. When a transaction is fully categorized, the amounts across all allocations sum to the transaction total. */
export type MercuryGettransactionGlAllocation = {
	/** The amount allocated to this GL code */
	amount?: number | null;
	/** The name of the class from the connected accounting integration, if assigned */
	className?: string | null;
	/** The name of the department from the connected accounting integration, if assigned */
	departmentName?: string | null;
	/** Optional user-provided description for this allocation */
	description?: string | null;
	/** The name of the GL code from the connected accounting integration */
	glCodeName?: string | null;
};

export type MercuryGettransactionISO3166Alpha2 = string;

/** Extra data for Argentine recipients of international wires. Column requires it for ARS transfers to banks in Argentina. */
export type MercuryGettransactionInternationalWireArgentinaSpecificData = {
	/** The 11-digit CUIL of an individual recipient, or CUIT of a business recipient. */
	legalId?: string | null;
};

export type MercuryGettransactionInternationalWireAustraliaSpecificData = {
	bsbCode?: string | null;
};

export type MercuryGettransactionInternationalWireBrazilSpecificData = {
	legalId?: string | null;
};

export type MercuryGettransactionInternationalWireCanadaSpecificData = {
	bankCode?: string | null;
	transitNumber?: string | null;
};

export type MercuryGettransactionInternationalWireChileSpecificData = {
	legalId?: string | null;
};

export type MercuryGettransactionInternationalWireColombiaSpecificData = {
	legalId?: string | null;
};

export type MercuryGettransactionInternationalWireCorrespondentInfo = {
	bankName?: string | null;
	routingNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryGettransactionInternationalWireCountrySpecificData = {
	/** The recipient's legal ID, which Column requires for ARS wires to Argentine banks. */
	argentina?: MercuryGettransactionInternationalWireArgentinaSpecificData | null;
	australia?: MercuryGettransactionInternationalWireAustraliaSpecificData | null;
	brazil?: MercuryGettransactionInternationalWireBrazilSpecificData | null;
	canada?: MercuryGettransactionInternationalWireCanadaSpecificData | null;
	chile?: MercuryGettransactionInternationalWireChileSpecificData | null;
	colombia?: MercuryGettransactionInternationalWireColombiaSpecificData | null;
	dominicanRepublic?: MercuryGettransactionInternationalWireDominicanRepublicSpecificData | null;
	honduras?: MercuryGettransactionInternationalWireHondurasSpecificData | null;
	india?: MercuryGettransactionInternationalWireIndiaSpecificData | null;
	/** The recipient bank's bank and branch code, which Column requires for IDR wires to Indonesian banks. */
	indonesia?: MercuryGettransactionInternationalWireIndonesiaSpecificData | null;
	kazakhstan?: MercuryGettransactionInternationalWireKazakhstanSpecificData | null;
	pakistan?: MercuryGettransactionInternationalWirePakistanSpecificData | null;
	paraguay?: MercuryGettransactionInternationalWireParaguaySpecificData | null;
	philippines?: MercuryGettransactionInternationalWirePhilippinesSpecificData | null;
	russia?: MercuryGettransactionInternationalWireRussiaSpecificData | null;
	southAfrica?: MercuryGettransactionInternationalWireSouthAfricaSpecificData | null;
};

export type MercuryGettransactionInternationalWireDominicanRepublicSpecificData =
	{
		accountType?: MercuryGettransactionSwiftBankAccountType | null;
		legalId?: string | null;
	};

export type MercuryGettransactionInternationalWireHondurasSpecificData = {
	accountType?: MercuryGettransactionSwiftBankAccountType | null;
	legalId?: string | null;
};

export type MercuryGettransactionInternationalWireIndiaSpecificData = {
	ifscCode?: string | null;
};

/** Extra data for Indonesian recipients of international wires. Column requires it for IDR transfers to banks in Indonesia. */
export type MercuryGettransactionInternationalWireIndonesiaSpecificData = {
	/** The recipient bank's 3-digit bank code followed by its 4-digit branch code. */
	bankCode?: string | null;
};

export type MercuryGettransactionInternationalWireKazakhstanSpecificData = {
	legalId?: string | null;
};

export type MercuryGettransactionInternationalWirePakistanSpecificData = {
	legalId?: string | null;
	legalIdType?: MercuryGettransactionPakistaniLegalIdType | null;
};

export type MercuryGettransactionInternationalWireParaguaySpecificData = {
	legalId?: string | null;
};

export type MercuryGettransactionInternationalWirePhilippinesSpecificData = {
	routingNumber?: string | null;
};

export type MercuryGettransactionInternationalWireRoutingInfo = {
	address?: MercuryGettransactionAddressWithoutName | null;
	bankDetails?: MercuryGettransactionSwiftCodeData | null;
	correspondentInfo?: MercuryGettransactionInternationalWireCorrespondentInfo | null;
	countrySpecific?: MercuryGettransactionInternationalWireCountrySpecificData | null;
	emailAddress?: string | null;
	iban?: string | null;
	phoneNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryGettransactionInternationalWireRussiaSpecificData = {
	inn?: string | null;
};

export type MercuryGettransactionInternationalWireSouthAfricaSpecificData = {
	branchCode?: string | null;
};

/** Merchant information for card transactions */
export type MercuryGettransactionMerchantData = {
	/** The transaction amount in the smallest unit of the merchant's currency (e.g., cents for USD/EUR, yen for JPY, fils for BHD). For debits this is negative, for credits positive. Use 'merchantCurrency' to determine the appropriate decimal scaling: most currencies use 2 decimal places (divide by… */
	amount?: number | null;
	/** Mercury category for the merchant (e.g., "Restaurants", "Software") */
	category?: MercuryGettransactionMercuryCategory | null;
	/** 4-digit merchant category code (MCC) for card transactions */
	categoryCode?: string | null;
	/** ISO 4217 currency code of the merchant's currency (e.g., "EUR", "GBP", "JPY"). Nothing if not available. */
	currency?: MercuryGettransactionCurrencyCode | null;
	/** Merchant ID for card transactions */
	id?: string | null;
};

export type MercuryGettransactionMercuryCategory = string;

/** ID for the credit statement period */
export type MercuryGettransactionMercuryCreditAccountStatementPeriodId = string;

export type MercuryGettransactionPakistaniLegalIdType = string;

export type MercuryGettransactionRegion = string;

/** A Public API version of RelatedTransactionData. */
export type MercuryGettransactionRelatedTransactionData = {
	accountId?: MercuryGettransactionTransactionPartyId | null;
	amount?: number | null;
	id?: MercuryGettransactionTransactionMetadataId | null;
	relationKind?: MercuryGettransactionTransactionRelationKind | null;
};

export type MercuryGettransactionSwiftBankAccountType = string;

export type MercuryGettransactionSwiftCodeData = {
	bankCityState?: string | null;
	bankCountry?: MercuryGettransactionISO3166Alpha2 | null;
	bankName?: string | null;
};

export type MercuryGettransactionTransaction = {
	/** The external-facing account identifier for the Mercury account that owns this transaction */
	accountId?: MercuryGettransactionTransactionPartyId | null;
	/** Review and sync status of this transaction for the connected accounting integration (e.g. QuickBooks, Xero, NetSuite). A transaction with no accounting activity is pending with no timestamps. Null if the caller is not authorized to read accounting status, if the organization has no active… */
	accountingStatus?: MercuryGettransactionTransactionAccountingStatus | null;
	amount?: number | null;
	attachments?: Array<MercuryGettransactionTransactionAttachment> | null;
	bankDescription?: string | null;
	/** Id of the card behind this transaction, present on card payments and refunds (debit or credit); null otherwise, including for card-related fee transactions. Fetch the card's details (kind, cardholder, last four, etc.) via the Cards API (`GET /cards/{cardId}`). Supersedes the kind-specific… */
	cardId?: string | null;
	categoryData?: MercuryGettransactionCategoryData | null;
	/** Present for check deposits and mailed checks; Nothing otherwise. */
	checkNumber?: string | null;
	compliantWithReceiptPolicy?: boolean | null;
	counterpartyId?: MercuryGettransactionTransactionPartyId | null;
	counterpartyName?: string | null;
	counterpartyNickname?: string | null;
	createdAt?: MercuryGettransactionUTCTime | null;
	creditAccountPeriodId?: MercuryGettransactionMercuryCreditAccountStatementPeriodId | null;
	currencyExchangeInfo?: MercuryGettransactionCurrencyExchangeInfo | null;
	dashboardLink?: string | null;
	details?: MercuryGettransactionTransactionMethodData | null;
	estimatedDeliveryDate?: MercuryGettransactionUTCTime | null;
	externalMemo?: string | null;
	failedAt?: MercuryGettransactionUTCTime | null;
	feeId?: MercuryGettransactionTransactionMetadataId | null;
	/** Deprecated: use transactionGlAllocations instead. This field does not reflect GL codes assigned via Mercury auto-categorization rules. Preserved for backwards compatibility. */
	generalLedgerCodeName?: string | null;
	/** GL code allocations assigned to this transaction via a connected accounting software integration (e.g. QuickBooks, Xero, NetSuite). Each allocation has a GL code name and the amount allocated to it; amounts sum to the transaction total when the transaction is fully categorized. Empty if no GL… */
	glAllocations?: Array<MercuryGettransactionGlAllocation> | null;
	hasGeneratedReceipt?: boolean | null;
	id?: MercuryGettransactionTransactionMetadataId | null;
	kind?: MercuryGettransactionTransactionKind | null;
	/** Merchant information for card transactions, including the merchant category code (MCC), merchant ID, Mercury category, and for international transactions, the amount and currency in the merchant's local currency. Nothing for non-card transactions. */
	merchant?: MercuryGettransactionMerchantData | null;
	mercuryCategory?: MercuryGettransactionMercuryCategory | null;
	note?: string | null;
	postedAt?: MercuryGettransactionUTCTime | null;
	reasonForFailure?: string | null;
	relatedTransactions?: Array<MercuryGettransactionRelatedTransactionData> | null;
	requestId?: string | null;
	status?: MercuryGettransactionTransactionStatus | null;
	/** Present for transactions that have tracking numbers (e.g., RTP, ACH, wires); Nothing otherwise. */
	trackingNumber?: string | null;
};

/** A transaction's accounting review and sync status, for the accounting integration connected to the organization (e.g. QuickBooks, Xero, NetSuite). */
export type MercuryGettransactionTransactionAccountingStatus = {
	/** When the sync of the transaction to the accounting integration failed. Null if it has not failed. */
	erroredAt?: MercuryGettransactionUTCTime | null;
	/** When the transaction was excluded from accounting sync. Null if it is not excluded. */
	excludedAt?: MercuryGettransactionUTCTime | null;
	/** When the transaction was last marked as reviewed. Null if it has not been reviewed. */
	reviewedAt?: MercuryGettransactionUTCTime | null;
	/** Current review and sync status of the transaction. pending: not reviewed or synced yet, including transactions with no accounting activity. reviewed: marked as reviewed and ready to sync. syncing: a sync has started but not finished. synced: synced successfully. errored: the sync failed.… */
	status?: MercuryGettransactionAccountingSyncStatus | null;
	/** When a sync of the transaction to the accounting integration was started. This is the start of the sync, not its completion (see syncedAt). Null if no sync has been started. */
	syncStartedAt?: MercuryGettransactionUTCTime | null;
	/** When the transaction finished syncing to the accounting integration successfully. Null if it has not finished syncing. */
	syncedAt?: MercuryGettransactionUTCTime | null;
};

export type MercuryGettransactionTransactionAttachment = {
	attachmentType?: MercuryGettransactionTransactionAttachmentType | null;
	fileName?: string | null;
	/** The attachment's ID, the same `attachmentId` the upload endpoint returns. Null for `checkImage` attachments. */
	id?: MercuryGettransactionAttachmentId | null;
	url?: string | null;
};

export type MercuryGettransactionTransactionAttachmentType = string;

export type MercuryGettransactionTransactionKind = string;

/** ID for this transaction */
export type MercuryGettransactionTransactionMetadataId = string;

export type MercuryGettransactionTransactionMethodData = {
	address?: MercuryGettransactionAddressData | null;
	creditCardInfo?: MercuryGettransactionCreditCardInfo | null;
	debitCardInfo?: MercuryGettransactionDebitCardInfo | null;
	domesticWireRoutingInfo?: MercuryGettransactionDomesticWireRoutingInfo | null;
	electronicRoutingInfo?: MercuryGettransactionElectronicRoutingInfo | null;
	internationalWireRoutingInfo?: MercuryGettransactionInternationalWireRoutingInfo | null;
};

/** ID for a Mercury account. */
export type MercuryGettransactionTransactionPartyId = string;

export type MercuryGettransactionTransactionRelationKind = string;

export type MercuryGettransactionTransactionStatus = string;

export type MercuryGettransactionUSState = string;

export type MercuryGettransactionUTCTime = string;

export type MercuryGettransactionbyidAccountingSyncStatus = string;

export type MercuryGettransactionbyidAddressData = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	postalCode?: string | null;
	state?: MercuryGettransactionbyidUSState | null;
};

export type MercuryGettransactionbyidAddressWithoutName = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryGettransactionbyidISO3166Alpha2 | null;
	postalCode?: string | null;
	region?: MercuryGettransactionbyidRegion | null;
};

/** ID for the attachment. */
export type MercuryGettransactionbyidAttachmentId = string;

/** Represents an expense category for transaction classification. */
export type MercuryGettransactionbyidCategoryData = {
	/** The ID of the category */
	id?: MercuryGettransactionbyidCategoryId | null;
	/** The name of the category */
	name?: string | null;
	/** Whether this category is applicable to card transactions */
	visibleForCardSpend?: boolean | null;
	/** Whether this category is applicable to all other transaction kinds */
	visibleForOther?: boolean | null;
	/** Whether this category is applicable to expense reimbursement transactions */
	visibleForReimbursements?: boolean | null;
};

/** ID for the category */
export type MercuryGettransactionbyidCategoryId = string;

export type MercuryGettransactionbyidCreditCardId = string;

export type MercuryGettransactionbyidCreditCardInfo = {
	email?: string | null;
	/** Superseded by the flat `transaction.cardId`, which identifies the card on any card payment or refund without branching on debit vs credit. Retained for backwards compatibility; a formal (OpenAPI-level) deprecation will follow in a separate change. */
	id?: MercuryGettransactionbyidCreditCardId | null;
	paymentMethod?: string | null;
};

export type MercuryGettransactionbyidCurrencyCode = string;

export type MercuryGettransactionbyidCurrencyExchangeInfo = {
	convertedFromAmount?: number | null;
	convertedFromCurrency?: MercuryGettransactionbyidCurrencyCode | null;
	convertedToAmount?: number | null;
	convertedToCurrency?: MercuryGettransactionbyidCurrencyCode | null;
	/** Exchange rate goes from "from currency" to "to currency" (ie from currency * exchange rate = to currency) */
	exchangeRate?: number | null;
	feeAmount?: number | null;
	feePercentage?: number | null;
	feeTransactionId?: MercuryGettransactionbyidTransactionMetadataId | null;
};

export type MercuryGettransactionbyidDebitCardId = string;

export type MercuryGettransactionbyidDebitCardInfo = {
	/** Superseded by the flat `transaction.cardId`, which identifies the card on any card payment or refund without branching on debit vs credit. Retained for backwards compatibility; a formal (OpenAPI-level) deprecation will follow in a separate change. */
	id?: MercuryGettransactionbyidDebitCardId | null;
};

export type MercuryGettransactionbyidDomesticWireRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryGettransactionbyidAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryGettransactionbyidElectronicAccountType = string;

export type MercuryGettransactionbyidElectronicRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryGettransactionbyidAddressWithoutName | null;
	bankName?: string | null;
	electronicAccountType?: MercuryGettransactionbyidElectronicAccountType | null;
	routingNumber?: string | null;
};

/** A GL code allocation on a transaction — a GL code name paired with the amount allocated to it. When a transaction is fully categorized, the amounts across all allocations sum to the transaction total. */
export type MercuryGettransactionbyidGlAllocation = {
	/** The amount allocated to this GL code */
	amount?: number | null;
	/** The name of the class from the connected accounting integration, if assigned */
	className?: string | null;
	/** The name of the department from the connected accounting integration, if assigned */
	departmentName?: string | null;
	/** Optional user-provided description for this allocation */
	description?: string | null;
	/** The name of the GL code from the connected accounting integration */
	glCodeName?: string | null;
};

export type MercuryGettransactionbyidISO3166Alpha2 = string;

/** Extra data for Argentine recipients of international wires. Column requires it for ARS transfers to banks in Argentina. */
export type MercuryGettransactionbyidInternationalWireArgentinaSpecificData = {
	/** The 11-digit CUIL of an individual recipient, or CUIT of a business recipient. */
	legalId?: string | null;
};

export type MercuryGettransactionbyidInternationalWireAustraliaSpecificData = {
	bsbCode?: string | null;
};

export type MercuryGettransactionbyidInternationalWireBrazilSpecificData = {
	legalId?: string | null;
};

export type MercuryGettransactionbyidInternationalWireCanadaSpecificData = {
	bankCode?: string | null;
	transitNumber?: string | null;
};

export type MercuryGettransactionbyidInternationalWireChileSpecificData = {
	legalId?: string | null;
};

export type MercuryGettransactionbyidInternationalWireColombiaSpecificData = {
	legalId?: string | null;
};

export type MercuryGettransactionbyidInternationalWireCorrespondentInfo = {
	bankName?: string | null;
	routingNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryGettransactionbyidInternationalWireCountrySpecificData = {
	/** The recipient's legal ID, which Column requires for ARS wires to Argentine banks. */
	argentina?: MercuryGettransactionbyidInternationalWireArgentinaSpecificData | null;
	australia?: MercuryGettransactionbyidInternationalWireAustraliaSpecificData | null;
	brazil?: MercuryGettransactionbyidInternationalWireBrazilSpecificData | null;
	canada?: MercuryGettransactionbyidInternationalWireCanadaSpecificData | null;
	chile?: MercuryGettransactionbyidInternationalWireChileSpecificData | null;
	colombia?: MercuryGettransactionbyidInternationalWireColombiaSpecificData | null;
	dominicanRepublic?: MercuryGettransactionbyidInternationalWireDominicanRepublicSpecificData | null;
	honduras?: MercuryGettransactionbyidInternationalWireHondurasSpecificData | null;
	india?: MercuryGettransactionbyidInternationalWireIndiaSpecificData | null;
	/** The recipient bank's bank and branch code, which Column requires for IDR wires to Indonesian banks. */
	indonesia?: MercuryGettransactionbyidInternationalWireIndonesiaSpecificData | null;
	kazakhstan?: MercuryGettransactionbyidInternationalWireKazakhstanSpecificData | null;
	pakistan?: MercuryGettransactionbyidInternationalWirePakistanSpecificData | null;
	paraguay?: MercuryGettransactionbyidInternationalWireParaguaySpecificData | null;
	philippines?: MercuryGettransactionbyidInternationalWirePhilippinesSpecificData | null;
	russia?: MercuryGettransactionbyidInternationalWireRussiaSpecificData | null;
	southAfrica?: MercuryGettransactionbyidInternationalWireSouthAfricaSpecificData | null;
};

export type MercuryGettransactionbyidInternationalWireDominicanRepublicSpecificData =
	{
		accountType?: MercuryGettransactionbyidSwiftBankAccountType | null;
		legalId?: string | null;
	};

export type MercuryGettransactionbyidInternationalWireHondurasSpecificData = {
	accountType?: MercuryGettransactionbyidSwiftBankAccountType | null;
	legalId?: string | null;
};

export type MercuryGettransactionbyidInternationalWireIndiaSpecificData = {
	ifscCode?: string | null;
};

/** Extra data for Indonesian recipients of international wires. Column requires it for IDR transfers to banks in Indonesia. */
export type MercuryGettransactionbyidInternationalWireIndonesiaSpecificData = {
	/** The recipient bank's 3-digit bank code followed by its 4-digit branch code. */
	bankCode?: string | null;
};

export type MercuryGettransactionbyidInternationalWireKazakhstanSpecificData = {
	legalId?: string | null;
};

export type MercuryGettransactionbyidInternationalWirePakistanSpecificData = {
	legalId?: string | null;
	legalIdType?: MercuryGettransactionbyidPakistaniLegalIdType | null;
};

export type MercuryGettransactionbyidInternationalWireParaguaySpecificData = {
	legalId?: string | null;
};

export type MercuryGettransactionbyidInternationalWirePhilippinesSpecificData =
	{
		routingNumber?: string | null;
	};

export type MercuryGettransactionbyidInternationalWireRoutingInfo = {
	address?: MercuryGettransactionbyidAddressWithoutName | null;
	bankDetails?: MercuryGettransactionbyidSwiftCodeData | null;
	correspondentInfo?: MercuryGettransactionbyidInternationalWireCorrespondentInfo | null;
	countrySpecific?: MercuryGettransactionbyidInternationalWireCountrySpecificData | null;
	emailAddress?: string | null;
	iban?: string | null;
	phoneNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryGettransactionbyidInternationalWireRussiaSpecificData = {
	inn?: string | null;
};

export type MercuryGettransactionbyidInternationalWireSouthAfricaSpecificData =
	{
		branchCode?: string | null;
	};

/** Merchant information for card transactions */
export type MercuryGettransactionbyidMerchantData = {
	/** The transaction amount in the smallest unit of the merchant's currency (e.g., cents for USD/EUR, yen for JPY, fils for BHD). For debits this is negative, for credits positive. Use 'merchantCurrency' to determine the appropriate decimal scaling: most currencies use 2 decimal places (divide by… */
	amount?: number | null;
	/** Mercury category for the merchant (e.g., "Restaurants", "Software") */
	category?: MercuryGettransactionbyidMercuryCategory | null;
	/** 4-digit merchant category code (MCC) for card transactions */
	categoryCode?: string | null;
	/** ISO 4217 currency code of the merchant's currency (e.g., "EUR", "GBP", "JPY"). Nothing if not available. */
	currency?: MercuryGettransactionbyidCurrencyCode | null;
	/** Merchant ID for card transactions */
	id?: string | null;
};

export type MercuryGettransactionbyidMercuryCategory = string;

/** ID for the credit statement period */
export type MercuryGettransactionbyidMercuryCreditAccountStatementPeriodId =
	string;

export type MercuryGettransactionbyidPakistaniLegalIdType = string;

export type MercuryGettransactionbyidRegion = string;

/** A Public API version of RelatedTransactionData. */
export type MercuryGettransactionbyidRelatedTransactionData = {
	accountId?: MercuryGettransactionbyidTransactionPartyId | null;
	amount?: number | null;
	id?: MercuryGettransactionbyidTransactionMetadataId | null;
	relationKind?: MercuryGettransactionbyidTransactionRelationKind | null;
};

export type MercuryGettransactionbyidSwiftBankAccountType = string;

export type MercuryGettransactionbyidSwiftCodeData = {
	bankCityState?: string | null;
	bankCountry?: MercuryGettransactionbyidISO3166Alpha2 | null;
	bankName?: string | null;
};

export type MercuryGettransactionbyidTransaction = {
	/** The external-facing account identifier for the Mercury account that owns this transaction */
	accountId?: MercuryGettransactionbyidTransactionPartyId | null;
	/** Review and sync status of this transaction for the connected accounting integration (e.g. QuickBooks, Xero, NetSuite). A transaction with no accounting activity is pending with no timestamps. Null if the caller is not authorized to read accounting status, if the organization has no active… */
	accountingStatus?: MercuryGettransactionbyidTransactionAccountingStatus | null;
	amount?: number | null;
	attachments?: Array<MercuryGettransactionbyidTransactionAttachment> | null;
	bankDescription?: string | null;
	/** Id of the card behind this transaction, present on card payments and refunds (debit or credit); null otherwise, including for card-related fee transactions. Fetch the card's details (kind, cardholder, last four, etc.) via the Cards API (`GET /cards/{cardId}`). Supersedes the kind-specific… */
	cardId?: string | null;
	categoryData?: MercuryGettransactionbyidCategoryData | null;
	/** Present for check deposits and mailed checks; Nothing otherwise. */
	checkNumber?: string | null;
	compliantWithReceiptPolicy?: boolean | null;
	counterpartyId?: MercuryGettransactionbyidTransactionPartyId | null;
	counterpartyName?: string | null;
	counterpartyNickname?: string | null;
	createdAt?: MercuryGettransactionbyidUTCTime | null;
	creditAccountPeriodId?: MercuryGettransactionbyidMercuryCreditAccountStatementPeriodId | null;
	currencyExchangeInfo?: MercuryGettransactionbyidCurrencyExchangeInfo | null;
	dashboardLink?: string | null;
	details?: MercuryGettransactionbyidTransactionMethodData | null;
	estimatedDeliveryDate?: MercuryGettransactionbyidUTCTime | null;
	externalMemo?: string | null;
	failedAt?: MercuryGettransactionbyidUTCTime | null;
	feeId?: MercuryGettransactionbyidTransactionMetadataId | null;
	/** Deprecated: use transactionGlAllocations instead. This field does not reflect GL codes assigned via Mercury auto-categorization rules. Preserved for backwards compatibility. */
	generalLedgerCodeName?: string | null;
	/** GL code allocations assigned to this transaction via a connected accounting software integration (e.g. QuickBooks, Xero, NetSuite). Each allocation has a GL code name and the amount allocated to it; amounts sum to the transaction total when the transaction is fully categorized. Empty if no GL… */
	glAllocations?: Array<MercuryGettransactionbyidGlAllocation> | null;
	hasGeneratedReceipt?: boolean | null;
	id?: MercuryGettransactionbyidTransactionMetadataId | null;
	kind?: MercuryGettransactionbyidTransactionKind | null;
	/** Merchant information for card transactions, including the merchant category code (MCC), merchant ID, Mercury category, and for international transactions, the amount and currency in the merchant's local currency. Nothing for non-card transactions. */
	merchant?: MercuryGettransactionbyidMerchantData | null;
	mercuryCategory?: MercuryGettransactionbyidMercuryCategory | null;
	note?: string | null;
	postedAt?: MercuryGettransactionbyidUTCTime | null;
	reasonForFailure?: string | null;
	relatedTransactions?: Array<MercuryGettransactionbyidRelatedTransactionData> | null;
	requestId?: string | null;
	status?: MercuryGettransactionbyidTransactionStatus | null;
	/** Present for transactions that have tracking numbers (e.g., RTP, ACH, wires); Nothing otherwise. */
	trackingNumber?: string | null;
};

/** A transaction's accounting review and sync status, for the accounting integration connected to the organization (e.g. QuickBooks, Xero, NetSuite). */
export type MercuryGettransactionbyidTransactionAccountingStatus = {
	/** When the sync of the transaction to the accounting integration failed. Null if it has not failed. */
	erroredAt?: MercuryGettransactionbyidUTCTime | null;
	/** When the transaction was excluded from accounting sync. Null if it is not excluded. */
	excludedAt?: MercuryGettransactionbyidUTCTime | null;
	/** When the transaction was last marked as reviewed. Null if it has not been reviewed. */
	reviewedAt?: MercuryGettransactionbyidUTCTime | null;
	/** Current review and sync status of the transaction. pending: not reviewed or synced yet, including transactions with no accounting activity. reviewed: marked as reviewed and ready to sync. syncing: a sync has started but not finished. synced: synced successfully. errored: the sync failed.… */
	status?: MercuryGettransactionbyidAccountingSyncStatus | null;
	/** When a sync of the transaction to the accounting integration was started. This is the start of the sync, not its completion (see syncedAt). Null if no sync has been started. */
	syncStartedAt?: MercuryGettransactionbyidUTCTime | null;
	/** When the transaction finished syncing to the accounting integration successfully. Null if it has not finished syncing. */
	syncedAt?: MercuryGettransactionbyidUTCTime | null;
};

export type MercuryGettransactionbyidTransactionAttachment = {
	attachmentType?: MercuryGettransactionbyidTransactionAttachmentType | null;
	fileName?: string | null;
	/** The attachment's ID, the same `attachmentId` the upload endpoint returns. Null for `checkImage` attachments. */
	id?: MercuryGettransactionbyidAttachmentId | null;
	url?: string | null;
};

export type MercuryGettransactionbyidTransactionAttachmentType = string;

export type MercuryGettransactionbyidTransactionKind = string;

/** ID for this transaction */
export type MercuryGettransactionbyidTransactionMetadataId = string;

export type MercuryGettransactionbyidTransactionMethodData = {
	address?: MercuryGettransactionbyidAddressData | null;
	creditCardInfo?: MercuryGettransactionbyidCreditCardInfo | null;
	debitCardInfo?: MercuryGettransactionbyidDebitCardInfo | null;
	domesticWireRoutingInfo?: MercuryGettransactionbyidDomesticWireRoutingInfo | null;
	electronicRoutingInfo?: MercuryGettransactionbyidElectronicRoutingInfo | null;
	internationalWireRoutingInfo?: MercuryGettransactionbyidInternationalWireRoutingInfo | null;
};

/** ID for a Mercury account. */
export type MercuryGettransactionbyidTransactionPartyId = string;

export type MercuryGettransactionbyidTransactionRelationKind = string;

export type MercuryGettransactionbyidTransactionStatus = string;

export type MercuryGettransactionbyidUSState = string;

export type MercuryGettransactionbyidUTCTime = string;

export type MercuryGettransfermoneyapprovalrequestPaymentApprovalReview = {
	reviewedAt?: MercuryGettransfermoneyapprovalrequestUTCTime | null;
	reviewerUserId?: MercuryGettransfermoneyapprovalrequestUserId | null;
	status?: MercuryGettransfermoneyapprovalrequestPaymentApprovalReviewStatus | null;
};

export type MercuryGettransfermoneyapprovalrequestPaymentApprovalReviewStatus =
	string;

/** A positive dollar amount with at least 1 cent. */
export type MercuryGettransfermoneyapprovalrequestPositiveDollar = number;

export type MercuryGettransfermoneyapprovalrequestReviewRequestStatus = string;

/** ID for a Mercury account. */
export type MercuryGettransfermoneyapprovalrequestTransactionPartyId = string;

/** An approval request for a transfer between accounts. */
export type MercuryGettransfermoneyapprovalrequestTransferMoneyApprovalRequestResponse =
	{
		amount?: MercuryGettransfermoneyapprovalrequestPositiveDollar | null;
		/** When the request was created. */
		createdAt?: MercuryGettransfermoneyapprovalrequestUTCTime | null;
		/** The account the money is sent to. */
		destinationAccountId?: MercuryGettransfermoneyapprovalrequestTransactionPartyId | null;
		/** Memo that appears on the resulting transaction. */
		memo?: string | null;
		/** Internal note recorded on the request. Not shown to any counterparty. */
		note?: string | null;
		/** Number of approvals required before the transfer is sent. */
		numberOfApproversRequired?: number | null;
		requestId?: string | null;
		/** The user who requested the transfer. */
		requestedByUserId?: MercuryGettransfermoneyapprovalrequestUserId | null;
		/** Whether the requester may approve this request. Omitted whenever numberOfApproversRequired is omitted. */
		requesterMayApprove?: boolean | null;
		/** Approval decisions recorded on this request, oldest first. */
		reviews?: Array<MercuryGettransfermoneyapprovalrequestPaymentApprovalReview> | null;
		/** The account the money is sent from. */
		sourceAccountId?: MercuryGettransfermoneyapprovalrequestTransactionPartyId | null;
		status?: MercuryGettransfermoneyapprovalrequestReviewRequestStatus | null;
	};

export type MercuryGettransfermoneyapprovalrequestUTCTime = string;

/** ID for the user */
export type MercuryGettransfermoneyapprovalrequestUserId = string;

export type MercuryGettreasuryAccountStatus = string;

export type MercuryGettreasuryDay = string;

export type MercuryGettreasurySecurityIdType = string;

/** ID for a Mercury account. */
export type MercuryGettreasuryTransactionPartyId = string;

export type MercuryGettreasuryTreasuryAccount = {
	availableBalance?: number | null;
	createdAt?: MercuryGettreasuryUTCTime | null;
	currentBalance?: number | null;
	id?: MercuryGettreasuryTransactionPartyId | null;
	/** Monthly net return breakdown with dividend and fee details */
	netReturns?: Array<MercuryGettreasuryTreasuryNetReturn> | null;
	status?: MercuryGettreasuryAccountStatus | null;
};

/** Paginated response type for treasury accounts API endpoint */
export type MercuryGettreasuryTreasuryAccountsPaginatedResponse = {
	/** List of treasury accounts in the current page */
	accounts?: Array<MercuryGettreasuryTreasuryAccount> | null;
	/** Pagination information including cursors for navigating to next/previous pages */
	page?: {
		nextPage?: MercuryGettreasuryTransactionPartyId | null;
		previousPage?: MercuryGettreasuryTransactionPartyId | null;
	} | null;
};

/** Dividend information for a specific treasury security */
export type MercuryGettreasuryTreasuryDividend = {
	/** Dividend amount for this security */
	amount?: number | null;
	/** Security identifier (e.g., "617455696") */
	id?: string | null;
	/** Human-readable security name (e.g., "Morgan Stanley Ultra-Short Income Portfolio Class IR") */
	securityName?: string | null;
	/** Security identifier type */
	type?: MercuryGettreasurySecurityIdType | null;
};

/** Monthly net return breakdown for a treasury account */
export type MercuryGettreasuryTreasuryNetReturn = {
	/** List of dividends received by security */
	dividends?: Array<MercuryGettreasuryTreasuryDividend> | null;
	/** First day of the month for this net return */
	month?: MercuryGettreasuryDay | null;
	/** Net return amount (dividends minus fees) */
	netAmount?: number | null;
	/** Status of this net return calculation */
	status?: MercuryGettreasuryTreasuryNetReturnStatus | null;
	/** Treasury fee charged for this period (positive value) */
	treasuryFee?: number | null;
};

export type MercuryGettreasuryTreasuryNetReturnStatus = string;

export type MercuryGettreasuryUTCTime = string;

/** ID for the account statement */
export type MercuryGettreasurystatementsAccountStatementId = string;

export type MercuryGettreasurystatementsDay = string;

/** ID for a Mercury account. */
export type MercuryGettreasurystatementsTransactionPartyId = string;

/** Individual treasury statement in the response */
export type MercuryGettreasurystatementsTreasuryStatement = {
	/** External treasury account ID this statement belongs to */
	accountId?: MercuryGettreasurystatementsTransactionPartyId | null;
	/** Timestamp when the record was created */
	createdAt?: MercuryGettreasurystatementsUTCTime | null;
	/** Date the statement was created by the custodian */
	creationDate?: MercuryGettreasurystatementsUTCTime | null;
	/** Human-readable description of the statement */
	description?: string | null;
	/** Type of document (e.g. monthly statement, trade confirmation, tax form) */
	documentType?: MercuryGettreasurystatementsTreasuryStatementDocumentType | null;
	/** URL to download the statement PDF */
	downloadUrl?: string | null;
	/** Unique identifier for the statement */
	id?: MercuryGettreasurystatementsAccountStatementId | null;
	/** End of the period covered by the statement */
	periodEnd?: MercuryGettreasurystatementsDay | null;
	/** Start of the period covered by the statement */
	periodStart?: MercuryGettreasurystatementsDay | null;
	/** Timestamp when the record was last updated */
	updatedAt?: MercuryGettreasurystatementsUTCTime | null;
};

export type MercuryGettreasurystatementsTreasuryStatementDocumentType = string;

/** Paginated response for treasury account statements */
export type MercuryGettreasurystatementsTreasuryStatementsPaginatedResponse = {
	page?: {
		nextPage?: MercuryGettreasurystatementsAccountStatementId | null;
		previousPage?: MercuryGettreasurystatementsAccountStatementId | null;
	} | null;
	statements?: Array<MercuryGettreasurystatementsTreasuryStatement> | null;
};

export type MercuryGettreasurystatementsUTCTime = string;

export type MercuryGettreasurytransactionsDay = string;

/** Pagination cursor for retrieving next batch of transactions */
export type MercuryGettreasurytransactionsSliceSequenceNumber = number;

/** ID for a Mercury account. */
export type MercuryGettreasurytransactionsTransactionPartyId = string;

/** ID for this treasury transaction */
export type MercuryGettreasurytransactionsTreasuryLedgerPostedTransactionId =
	string;

export type MercuryGettreasurytransactionsTreasuryTransactionDetails = {
	creditDescription?: string | null;
	depositCounterpartyId?: MercuryGettreasurytransactionsTransactionPartyId | null;
	feeDescription?: string | null;
	manualAmendmentDescription?: string | null;
	security?: string | null;
	sweepDirection?: string | null;
	tradeAction?: string | null;
	withdrawalCounterpartyId?: MercuryGettreasurytransactionsTransactionPartyId | null;
};

export type MercuryGettreasurytransactionsTreasuryTransactionType = string;

/** Response type for treasury transactions API endpoint */
export type MercuryGettreasurytransactionsTreasuryTransactionsResponse = {
	/** Pagination cursor for retrieving next batch of transactions */
	cursor?: MercuryGettreasurytransactionsSliceSequenceNumber | null;
	/** List of treasury transactions in the response */
	transactions?: Array<MercuryGettreasurytransactionsTreasuryTxn> | null;
};

/** Treasury transaction data for external API consumption */
export type MercuryGettreasurytransactionsTreasuryTxn = {
	accountId?: MercuryGettreasurytransactionsTransactionPartyId | null;
	additionalDetails?: string | null;
	amount?: number | null;
	balance?: number | null;
	canonicalDay?: MercuryGettreasurytransactionsDay | null;
	description?: string | null;
	details?: MercuryGettreasurytransactionsTreasuryTransactionDetails | null;
	id?: MercuryGettreasurytransactionsTreasuryLedgerPostedTransactionId | null;
	security?: string | null;
	type?: MercuryGettreasurytransactionsTreasuryTransactionType | null;
};

export type MercuryGetuserApiUserRole = string;

/** Details of a user within an organization. */
export type MercuryGetuserUserDetails = {
	/** User's email address */
	email?: string | null;
	/** User's first name */
	firstName?: string | null;
	/** User's last name */
	lastName?: string | null;
	/** User's role within the organization */
	organizationRole?: MercuryGetuserApiUserRole | null;
	/** Unique identifier for the user */
	userId?: MercuryGetuserUserId | null;
};

/** ID for the user */
export type MercuryGetuserUserId = string;

export type MercuryGetusersApiUserRole = string;

/** Details of a user within an organization. */
export type MercuryGetusersUserDetails = {
	/** User's email address */
	email?: string | null;
	/** User's first name */
	firstName?: string | null;
	/** User's last name */
	lastName?: string | null;
	/** User's role within the organization */
	organizationRole?: MercuryGetusersApiUserRole | null;
	/** Unique identifier for the user */
	userId?: MercuryGetusersUserId | null;
};

/** ID for the user */
export type MercuryGetusersUserId = string;

/** Paginated response containing a list of organization users. */
export type MercuryGetusersUsersPaginatedResponse = {
	/** Pagination information including cursors for navigating to next/previous pages */
	page?: {
		nextPage?: MercuryGetusersUserId | null;
		previousPage?: MercuryGetusersUserId | null;
	} | null;
	/** List of users in the current page */
	users?: Array<MercuryGetusersUserDetails> | null;
};

/** ID for the webhook */
export type MercuryGetwebhookApiWebhookEndpointId = string;

/** Webhook configuration details */
export type MercuryGetwebhookApiWebhookResponse = {
	/** When the webhook was created */
	createdAt?: MercuryGetwebhookUTCTime | null;
	/** Optional array of event types this webhook is subscribed to. Nothing means all events. */
	eventTypes?: Array<MercuryGetwebhookWebhookEventType> | null;
	/** Optional array of resource field paths to filter events by. Nothing means no filtering. */
	filterPaths?: Array<MercuryGetwebhookResourceField> | null;
	/** Unique identifier for the webhook endpoint */
	id?: MercuryGetwebhookApiWebhookEndpointId | null;
	/** Webhook signing secret. Only returned on creation (POST), not on GET or UPDATE operations. */
	secret?: string | null;
	/** Current status of the webhook (active, paused, or disabled) */
	status?: MercuryGetwebhookApiWebhookStatus | null;
	/** When the webhook was last updated */
	updatedAt?: MercuryGetwebhookUTCTime | null;
	/** The URL that will receive webhook POST requests */
	url?: string | null;
};

/** The status of the webhook endpoint. 'active': delivering events normally. 'paused': paused by the user. 'disabled': automatically disabled by the system due to consecutive delivery failures. A disabled webhook can be reactivated by updating its status to 'active'. */
export type MercuryGetwebhookApiWebhookStatus = string;

export type MercuryGetwebhookResourceField = string;

export type MercuryGetwebhookUTCTime = string;

export type MercuryGetwebhookWebhookEventType = string;

/** ID for the webhook */
export type MercuryGetwebhooksApiWebhookEndpointId = string;

/** Webhook configuration details */
export type MercuryGetwebhooksApiWebhookResponse = {
	/** When the webhook was created */
	createdAt?: MercuryGetwebhooksUTCTime | null;
	/** Optional array of event types this webhook is subscribed to. Nothing means all events. */
	eventTypes?: Array<MercuryGetwebhooksWebhookEventType> | null;
	/** Optional array of resource field paths to filter events by. Nothing means no filtering. */
	filterPaths?: Array<MercuryGetwebhooksResourceField> | null;
	/** Unique identifier for the webhook endpoint */
	id?: MercuryGetwebhooksApiWebhookEndpointId | null;
	/** Webhook signing secret. Only returned on creation (POST), not on GET or UPDATE operations. */
	secret?: string | null;
	/** Current status of the webhook (active, paused, or disabled) */
	status?: MercuryGetwebhooksApiWebhookStatus | null;
	/** When the webhook was last updated */
	updatedAt?: MercuryGetwebhooksUTCTime | null;
	/** The URL that will receive webhook POST requests */
	url?: string | null;
};

/** The status of the webhook endpoint. 'active': delivering events normally. 'paused': paused by the user. 'disabled': automatically disabled by the system due to consecutive delivery failures. A disabled webhook can be reactivated by updating its status to 'active'. */
export type MercuryGetwebhooksApiWebhookStatus = string;

/** API response for listing webhook endpoints with pagination */
export type MercuryGetwebhooksApiWebhooksPaginatedResponse = {
	/** Pagination information including cursors for navigating to next/previous pages */
	page?: {
		nextPage?: MercuryGetwebhooksApiWebhookEndpointId | null;
		previousPage?: MercuryGetwebhooksApiWebhookEndpointId | null;
	} | null;
	/** List of webhooks in the current page */
	webhooks?: Array<MercuryGetwebhooksApiWebhookResponse> | null;
};

export type MercuryGetwebhooksResourceField = string;

export type MercuryGetwebhooksUTCTime = string;

export type MercuryGetwebhooksWebhookEventType = string;

export type MercuryListaccounttransactionsAccountingSyncStatus = string;

export type MercuryListaccounttransactionsAddressData = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	postalCode?: string | null;
	state?: MercuryListaccounttransactionsUSState | null;
};

export type MercuryListaccounttransactionsAddressWithoutName = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryListaccounttransactionsISO3166Alpha2 | null;
	postalCode?: string | null;
	region?: MercuryListaccounttransactionsRegion | null;
};

/** ID for the attachment. */
export type MercuryListaccounttransactionsAttachmentId = string;

/** Represents an expense category for transaction classification. */
export type MercuryListaccounttransactionsCategoryData = {
	/** The ID of the category */
	id?: MercuryListaccounttransactionsCategoryId | null;
	/** The name of the category */
	name?: string | null;
	/** Whether this category is applicable to card transactions */
	visibleForCardSpend?: boolean | null;
	/** Whether this category is applicable to all other transaction kinds */
	visibleForOther?: boolean | null;
	/** Whether this category is applicable to expense reimbursement transactions */
	visibleForReimbursements?: boolean | null;
};

/** ID for the category */
export type MercuryListaccounttransactionsCategoryId = string;

export type MercuryListaccounttransactionsCreditCardId = string;

export type MercuryListaccounttransactionsCreditCardInfo = {
	email?: string | null;
	/** Superseded by the flat `transaction.cardId`, which identifies the card on any card payment or refund without branching on debit vs credit. Retained for backwards compatibility; a formal (OpenAPI-level) deprecation will follow in a separate change. */
	id?: MercuryListaccounttransactionsCreditCardId | null;
	paymentMethod?: string | null;
};

export type MercuryListaccounttransactionsCurrencyCode = string;

export type MercuryListaccounttransactionsCurrencyExchangeInfo = {
	convertedFromAmount?: number | null;
	convertedFromCurrency?: MercuryListaccounttransactionsCurrencyCode | null;
	convertedToAmount?: number | null;
	convertedToCurrency?: MercuryListaccounttransactionsCurrencyCode | null;
	/** Exchange rate goes from "from currency" to "to currency" (ie from currency * exchange rate = to currency) */
	exchangeRate?: number | null;
	feeAmount?: number | null;
	feePercentage?: number | null;
	feeTransactionId?: MercuryListaccounttransactionsTransactionMetadataId | null;
};

export type MercuryListaccounttransactionsDebitCardId = string;

export type MercuryListaccounttransactionsDebitCardInfo = {
	/** Superseded by the flat `transaction.cardId`, which identifies the card on any card payment or refund without branching on debit vs credit. Retained for backwards compatibility; a formal (OpenAPI-level) deprecation will follow in a separate change. */
	id?: MercuryListaccounttransactionsDebitCardId | null;
};

export type MercuryListaccounttransactionsDomesticWireRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryListaccounttransactionsAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryListaccounttransactionsElectronicAccountType = string;

export type MercuryListaccounttransactionsElectronicRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryListaccounttransactionsAddressWithoutName | null;
	bankName?: string | null;
	electronicAccountType?: MercuryListaccounttransactionsElectronicAccountType | null;
	routingNumber?: string | null;
};

/** A GL code allocation on a transaction — a GL code name paired with the amount allocated to it. When a transaction is fully categorized, the amounts across all allocations sum to the transaction total. */
export type MercuryListaccounttransactionsGlAllocation = {
	/** The amount allocated to this GL code */
	amount?: number | null;
	/** The name of the class from the connected accounting integration, if assigned */
	className?: string | null;
	/** The name of the department from the connected accounting integration, if assigned */
	departmentName?: string | null;
	/** Optional user-provided description for this allocation */
	description?: string | null;
	/** The name of the GL code from the connected accounting integration */
	glCodeName?: string | null;
};

export type MercuryListaccounttransactionsISO3166Alpha2 = string;

/** Extra data for Argentine recipients of international wires. Column requires it for ARS transfers to banks in Argentina. */
export type MercuryListaccounttransactionsInternationalWireArgentinaSpecificData =
	{
		/** The 11-digit CUIL of an individual recipient, or CUIT of a business recipient. */
		legalId?: string | null;
	};

export type MercuryListaccounttransactionsInternationalWireAustraliaSpecificData =
	{
		bsbCode?: string | null;
	};

export type MercuryListaccounttransactionsInternationalWireBrazilSpecificData =
	{
		legalId?: string | null;
	};

export type MercuryListaccounttransactionsInternationalWireCanadaSpecificData =
	{
		bankCode?: string | null;
		transitNumber?: string | null;
	};

export type MercuryListaccounttransactionsInternationalWireChileSpecificData = {
	legalId?: string | null;
};

export type MercuryListaccounttransactionsInternationalWireColombiaSpecificData =
	{
		legalId?: string | null;
	};

export type MercuryListaccounttransactionsInternationalWireCorrespondentInfo = {
	bankName?: string | null;
	routingNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryListaccounttransactionsInternationalWireCountrySpecificData =
	{
		/** The recipient's legal ID, which Column requires for ARS wires to Argentine banks. */
		argentina?: MercuryListaccounttransactionsInternationalWireArgentinaSpecificData | null;
		australia?: MercuryListaccounttransactionsInternationalWireAustraliaSpecificData | null;
		brazil?: MercuryListaccounttransactionsInternationalWireBrazilSpecificData | null;
		canada?: MercuryListaccounttransactionsInternationalWireCanadaSpecificData | null;
		chile?: MercuryListaccounttransactionsInternationalWireChileSpecificData | null;
		colombia?: MercuryListaccounttransactionsInternationalWireColombiaSpecificData | null;
		dominicanRepublic?: MercuryListaccounttransactionsInternationalWireDominicanRepublicSpecificData | null;
		honduras?: MercuryListaccounttransactionsInternationalWireHondurasSpecificData | null;
		india?: MercuryListaccounttransactionsInternationalWireIndiaSpecificData | null;
		/** The recipient bank's bank and branch code, which Column requires for IDR wires to Indonesian banks. */
		indonesia?: MercuryListaccounttransactionsInternationalWireIndonesiaSpecificData | null;
		kazakhstan?: MercuryListaccounttransactionsInternationalWireKazakhstanSpecificData | null;
		pakistan?: MercuryListaccounttransactionsInternationalWirePakistanSpecificData | null;
		paraguay?: MercuryListaccounttransactionsInternationalWireParaguaySpecificData | null;
		philippines?: MercuryListaccounttransactionsInternationalWirePhilippinesSpecificData | null;
		russia?: MercuryListaccounttransactionsInternationalWireRussiaSpecificData | null;
		southAfrica?: MercuryListaccounttransactionsInternationalWireSouthAfricaSpecificData | null;
	};

export type MercuryListaccounttransactionsInternationalWireDominicanRepublicSpecificData =
	{
		accountType?: MercuryListaccounttransactionsSwiftBankAccountType | null;
		legalId?: string | null;
	};

export type MercuryListaccounttransactionsInternationalWireHondurasSpecificData =
	{
		accountType?: MercuryListaccounttransactionsSwiftBankAccountType | null;
		legalId?: string | null;
	};

export type MercuryListaccounttransactionsInternationalWireIndiaSpecificData = {
	ifscCode?: string | null;
};

/** Extra data for Indonesian recipients of international wires. Column requires it for IDR transfers to banks in Indonesia. */
export type MercuryListaccounttransactionsInternationalWireIndonesiaSpecificData =
	{
		/** The recipient bank's 3-digit bank code followed by its 4-digit branch code. */
		bankCode?: string | null;
	};

export type MercuryListaccounttransactionsInternationalWireKazakhstanSpecificData =
	{
		legalId?: string | null;
	};

export type MercuryListaccounttransactionsInternationalWirePakistanSpecificData =
	{
		legalId?: string | null;
		legalIdType?: MercuryListaccounttransactionsPakistaniLegalIdType | null;
	};

export type MercuryListaccounttransactionsInternationalWireParaguaySpecificData =
	{
		legalId?: string | null;
	};

export type MercuryListaccounttransactionsInternationalWirePhilippinesSpecificData =
	{
		routingNumber?: string | null;
	};

export type MercuryListaccounttransactionsInternationalWireRoutingInfo = {
	address?: MercuryListaccounttransactionsAddressWithoutName | null;
	bankDetails?: MercuryListaccounttransactionsSwiftCodeData | null;
	correspondentInfo?: MercuryListaccounttransactionsInternationalWireCorrespondentInfo | null;
	countrySpecific?: MercuryListaccounttransactionsInternationalWireCountrySpecificData | null;
	emailAddress?: string | null;
	iban?: string | null;
	phoneNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryListaccounttransactionsInternationalWireRussiaSpecificData =
	{
		inn?: string | null;
	};

export type MercuryListaccounttransactionsInternationalWireSouthAfricaSpecificData =
	{
		branchCode?: string | null;
	};

/** Merchant information for card transactions */
export type MercuryListaccounttransactionsMerchantData = {
	/** The transaction amount in the smallest unit of the merchant's currency (e.g., cents for USD/EUR, yen for JPY, fils for BHD). For debits this is negative, for credits positive. Use 'merchantCurrency' to determine the appropriate decimal scaling: most currencies use 2 decimal places (divide by… */
	amount?: number | null;
	/** Mercury category for the merchant (e.g., "Restaurants", "Software") */
	category?: MercuryListaccounttransactionsMercuryCategory | null;
	/** 4-digit merchant category code (MCC) for card transactions */
	categoryCode?: string | null;
	/** ISO 4217 currency code of the merchant's currency (e.g., "EUR", "GBP", "JPY"). Nothing if not available. */
	currency?: MercuryListaccounttransactionsCurrencyCode | null;
	/** Merchant ID for card transactions */
	id?: string | null;
};

export type MercuryListaccounttransactionsMercuryCategory = string;

/** ID for the credit statement period */
export type MercuryListaccounttransactionsMercuryCreditAccountStatementPeriodId =
	string;

export type MercuryListaccounttransactionsPakistaniLegalIdType = string;

export type MercuryListaccounttransactionsRegion = string;

/** A Public API version of RelatedTransactionData. */
export type MercuryListaccounttransactionsRelatedTransactionData = {
	accountId?: MercuryListaccounttransactionsTransactionPartyId | null;
	amount?: number | null;
	id?: MercuryListaccounttransactionsTransactionMetadataId | null;
	relationKind?: MercuryListaccounttransactionsTransactionRelationKind | null;
};

export type MercuryListaccounttransactionsSwiftBankAccountType = string;

export type MercuryListaccounttransactionsSwiftCodeData = {
	bankCityState?: string | null;
	bankCountry?: MercuryListaccounttransactionsISO3166Alpha2 | null;
	bankName?: string | null;
};

export type MercuryListaccounttransactionsTransaction = {
	/** The external-facing account identifier for the Mercury account that owns this transaction */
	accountId?: MercuryListaccounttransactionsTransactionPartyId | null;
	/** Review and sync status of this transaction for the connected accounting integration (e.g. QuickBooks, Xero, NetSuite). A transaction with no accounting activity is pending with no timestamps. Null if the caller is not authorized to read accounting status, if the organization has no active… */
	accountingStatus?: MercuryListaccounttransactionsTransactionAccountingStatus | null;
	amount?: number | null;
	attachments?: Array<MercuryListaccounttransactionsTransactionAttachment> | null;
	bankDescription?: string | null;
	/** Id of the card behind this transaction, present on card payments and refunds (debit or credit); null otherwise, including for card-related fee transactions. Fetch the card's details (kind, cardholder, last four, etc.) via the Cards API (`GET /cards/{cardId}`). Supersedes the kind-specific… */
	cardId?: string | null;
	categoryData?: MercuryListaccounttransactionsCategoryData | null;
	/** Present for check deposits and mailed checks; Nothing otherwise. */
	checkNumber?: string | null;
	compliantWithReceiptPolicy?: boolean | null;
	counterpartyId?: MercuryListaccounttransactionsTransactionPartyId | null;
	counterpartyName?: string | null;
	counterpartyNickname?: string | null;
	createdAt?: MercuryListaccounttransactionsUTCTime | null;
	creditAccountPeriodId?: MercuryListaccounttransactionsMercuryCreditAccountStatementPeriodId | null;
	currencyExchangeInfo?: MercuryListaccounttransactionsCurrencyExchangeInfo | null;
	dashboardLink?: string | null;
	details?: MercuryListaccounttransactionsTransactionMethodData | null;
	estimatedDeliveryDate?: MercuryListaccounttransactionsUTCTime | null;
	externalMemo?: string | null;
	failedAt?: MercuryListaccounttransactionsUTCTime | null;
	feeId?: MercuryListaccounttransactionsTransactionMetadataId | null;
	/** Deprecated: use transactionGlAllocations instead. This field does not reflect GL codes assigned via Mercury auto-categorization rules. Preserved for backwards compatibility. */
	generalLedgerCodeName?: string | null;
	/** GL code allocations assigned to this transaction via a connected accounting software integration (e.g. QuickBooks, Xero, NetSuite). Each allocation has a GL code name and the amount allocated to it; amounts sum to the transaction total when the transaction is fully categorized. Empty if no GL… */
	glAllocations?: Array<MercuryListaccounttransactionsGlAllocation> | null;
	hasGeneratedReceipt?: boolean | null;
	id?: MercuryListaccounttransactionsTransactionMetadataId | null;
	kind?: MercuryListaccounttransactionsTransactionKind | null;
	/** Merchant information for card transactions, including the merchant category code (MCC), merchant ID, Mercury category, and for international transactions, the amount and currency in the merchant's local currency. Nothing for non-card transactions. */
	merchant?: MercuryListaccounttransactionsMerchantData | null;
	mercuryCategory?: MercuryListaccounttransactionsMercuryCategory | null;
	note?: string | null;
	postedAt?: MercuryListaccounttransactionsUTCTime | null;
	reasonForFailure?: string | null;
	relatedTransactions?: Array<MercuryListaccounttransactionsRelatedTransactionData> | null;
	requestId?: string | null;
	status?: MercuryListaccounttransactionsTransactionStatus | null;
	/** Present for transactions that have tracking numbers (e.g., RTP, ACH, wires); Nothing otherwise. */
	trackingNumber?: string | null;
};

/** A transaction's accounting review and sync status, for the accounting integration connected to the organization (e.g. QuickBooks, Xero, NetSuite). */
export type MercuryListaccounttransactionsTransactionAccountingStatus = {
	/** When the sync of the transaction to the accounting integration failed. Null if it has not failed. */
	erroredAt?: MercuryListaccounttransactionsUTCTime | null;
	/** When the transaction was excluded from accounting sync. Null if it is not excluded. */
	excludedAt?: MercuryListaccounttransactionsUTCTime | null;
	/** When the transaction was last marked as reviewed. Null if it has not been reviewed. */
	reviewedAt?: MercuryListaccounttransactionsUTCTime | null;
	/** Current review and sync status of the transaction. pending: not reviewed or synced yet, including transactions with no accounting activity. reviewed: marked as reviewed and ready to sync. syncing: a sync has started but not finished. synced: synced successfully. errored: the sync failed.… */
	status?: MercuryListaccounttransactionsAccountingSyncStatus | null;
	/** When a sync of the transaction to the accounting integration was started. This is the start of the sync, not its completion (see syncedAt). Null if no sync has been started. */
	syncStartedAt?: MercuryListaccounttransactionsUTCTime | null;
	/** When the transaction finished syncing to the accounting integration successfully. Null if it has not finished syncing. */
	syncedAt?: MercuryListaccounttransactionsUTCTime | null;
};

export type MercuryListaccounttransactionsTransactionAttachment = {
	attachmentType?: MercuryListaccounttransactionsTransactionAttachmentType | null;
	fileName?: string | null;
	/** The attachment's ID, the same `attachmentId` the upload endpoint returns. Null for `checkImage` attachments. */
	id?: MercuryListaccounttransactionsAttachmentId | null;
	url?: string | null;
};

export type MercuryListaccounttransactionsTransactionAttachmentType = string;

export type MercuryListaccounttransactionsTransactionKind = string;

/** ID for this transaction */
export type MercuryListaccounttransactionsTransactionMetadataId = string;

export type MercuryListaccounttransactionsTransactionMethodData = {
	address?: MercuryListaccounttransactionsAddressData | null;
	creditCardInfo?: MercuryListaccounttransactionsCreditCardInfo | null;
	debitCardInfo?: MercuryListaccounttransactionsDebitCardInfo | null;
	domesticWireRoutingInfo?: MercuryListaccounttransactionsDomesticWireRoutingInfo | null;
	electronicRoutingInfo?: MercuryListaccounttransactionsElectronicRoutingInfo | null;
	internationalWireRoutingInfo?: MercuryListaccounttransactionsInternationalWireRoutingInfo | null;
};

/** ID for a Mercury account. */
export type MercuryListaccounttransactionsTransactionPartyId = string;

export type MercuryListaccounttransactionsTransactionRelationKind = string;

export type MercuryListaccounttransactionsTransactionStatus = string;

export type MercuryListaccounttransactionsTransactionsResponse = {
	total?: number | null;
	transactions?: Array<MercuryListaccounttransactionsTransaction> | null;
};

export type MercuryListaccounttransactionsUSState = string;

export type MercuryListaccounttransactionsUTCTime = string;

/** An accrual source is a record of a financial transaction that has been recorded (e.g. invoice or bill) It used to generate journal entries in books and tracking payments against it. */
export type MercuryListbooksjournalentriesBooksAccrualSourceBaseResponse = {
	/** The amount outstanding */
	amountOutstanding?: MercuryListbooksjournalentriesDollar | null;
	/** The amount of payments made against the accrual source. */
	amountPaid?: MercuryListbooksjournalentriesDollar | null;
	/** The display status of the accrual source */
	displayStatus?: MercuryListbooksjournalentriesBooksAccrualSourceDisplayStatus | null;
	/** The due date of the accrual source (e.g invoice/bill due date) */
	dueDate?: MercuryListbooksjournalentriesDay | null;
	/** The effective date of the accrual source (e.g invoice/bill date) */
	effectiveDate?: MercuryListbooksjournalentriesDay | null;
	/** The external ID of the accrual source, if applicable */
	externalId?: string | null;
	/** The external party ID of the accrual source */
	externalPartyId?: MercuryListbooksjournalentriesBooksExternalPartyId | null;
	/** The gross amount of the accrual source. Total of all lines. */
	grossAmount?: MercuryListbooksjournalentriesDollar | null;
	/** The ID of the accrual source */
	id?: string | null;
	/** The lines that make up the accrual source. At least one line is required. */
	lines?: Array<MercuryListbooksjournalentriesBooksAccrualSourceLine> | null;
	/** Internal note, not shown to customers or vendors */
	notes?: string | null;
	/** The reference number of the accrual source */
	referenceNumber?: string | null;
	/** The status of the accrual source */
	status?: MercuryListbooksjournalentriesBooksAccrualSourceStatus | null;
	/** The type of the accrual source */
	type?: string | null;
};

export type MercuryListbooksjournalentriesBooksAccrualSourceDisplayStatus =
	string;

/** A file associated with an accrual source */
export type MercuryListbooksjournalentriesBooksAccrualSourceFile = {
	/** The name of the file */
	fileName?: string | null;
	/** The ID of the accrual source file */
	id?: string | null;
};

/** A line item in an accrual source */
export type MercuryListbooksjournalentriesBooksAccrualSourceLine = {
	/** The ID of the ledger */
	accountId?: string | null;
	/** The ID of the accrual source */
	accrualSourceId?: string | null;
	/** The amount of the accrual source line */
	amount?: MercuryListbooksjournalentriesDollar | null;
	/** The description of the accrual source line */
	description?: string | null;
	/** The external ID of the accrual source line. This is the ID of the accrual source line in an external system. */
	externalId?: string | null;
	/** The ID of the accrual source line */
	id?: string | null;
	/** The line number. Used for maintaining a consistent order of lines within an accrual source. */
	lineNumber?: number | null;
};

/** Payment application for an accrual source */
export type MercuryListbooksjournalentriesBooksAccrualSourcePaymentApplication =
	{
		/** Applicable adjustments */
		adjustments?: Array<MercuryListbooksjournalentriesBooksPaymentApplicationAccrualAdjustment> | null;
		/** Metadata for the line entry for this payment application */
		lineEntry?: MercuryListbooksjournalentriesBooksAccrualSourcePaymentApplicationLineEntry | null;
		/** What amount of the line entry is applied as a payment to the accrual source */
		matchedAmount?: MercuryListbooksjournalentriesDollar | null;
		/** The ID of the payment application */
		paymentApplicationId?: string | null;
		/** The source type of the payment application */
		sourceType?: string | null;
		/** The status of the payment application */
		status?: string | null;
	};

/** Line entry metadata for an accrual source payment application */
export type MercuryListbooksjournalentriesBooksAccrualSourcePaymentApplicationLineEntry =
	{
		/** The description of the journal entry */
		journalEntryDescription?: string | null;
		/** The ID of the line entry's journal entry */
		journalEntryId?: string | null;
		/** The amount of the line entry */
		lineEntryAmount?: MercuryListbooksjournalentriesDollar | null;
		/** The description of the line entry */
		lineEntryDescription?: string | null;
		/** The ID of the line entry */
		lineEntryId?: string | null;
	};

/** An accrual source is a record of a financial transaction that has been recorded (e.g. invoice or bill) It used to generate journal entries in books and tracking payments against it. */
export type MercuryListbooksjournalentriesBooksAccrualSourceResponse = {
	/** The amount outstanding */
	amountOutstanding?: MercuryListbooksjournalentriesDollar | null;
	/** The amount of payments made against the accrual source. */
	amountPaid?: MercuryListbooksjournalentriesDollar | null;
	/** For bills synced from Bill Pay: the invoice file the bill was created from, served by MWB with a presigned download URL. Read-only in Books. Populated only on the GetBooksAccrualSources and UpdateBooksAccrualSource endpoint responses; other surfaces that embed accrual sources (journal entries,… */
	billPayInvoiceAttachment?: MercuryListbooksjournalentriesBooksBillPayInvoiceAttachment | null;
	/** The display status of the accrual source */
	displayStatus?: MercuryListbooksjournalentriesBooksAccrualSourceDisplayStatus | null;
	/** The due date of the accrual source (e.g invoice/bill due date) */
	dueDate?: MercuryListbooksjournalentriesDay | null;
	/** The effective date of the accrual source (e.g invoice/bill date) */
	effectiveDate?: MercuryListbooksjournalentriesDay | null;
	/** The external ID of the accrual source, if applicable */
	externalId?: string | null;
	/** The external party ID of the accrual source */
	externalPartyId?: MercuryListbooksjournalentriesBooksExternalPartyId | null;
	/** The files associated with the accrual source, if any */
	files?: Array<MercuryListbooksjournalentriesBooksAccrualSourceFile> | null;
	/** The gross amount of the accrual source. Total of all lines. */
	grossAmount?: MercuryListbooksjournalentriesDollar | null;
	/** The ID of the accrual source. Missing when the accrual source has not yet been created in Teal — i.e. when the synchronous Teal sync failed and was deferred to an async workflow. Signal that the accrual source is pending sync. */
	id?: string | null;
	/** The journal entry IDs generated from the accrual source. */
	journalEntryIds?: Array<string> | null;
	/** The lines that make up the accrual source. At least one line is required. */
	lines?: Array<MercuryListbooksjournalentriesBooksAccrualSourceLine> | null;
	/** Present when the invoice is paid but the payment can't sync to Books without user intervention. Deprecated in favour of unappliedPayments, which reports a reason per payment along with how much each leaves unaccounted for, rather than one reason for the whole accrual source. Derived from that… */
	needsActionReason?: MercuryListbooksjournalentriesBooksNeedsActionReason | null;
	/** Internal note, not shown to customers or vendors */
	notes?: string | null;
	/** Payments applied to the accrual source */
	paymentApplications?: Array<MercuryListbooksjournalentriesBooksAccrualSourcePaymentApplication> | null;
	/** The reference number of the accrual source */
	referenceNumber?: string | null;
	/** The status of the accrual source */
	status?: MercuryListbooksjournalentriesBooksAccrualSourceStatus | null;
	/** The type of the accrual source */
	type?: string | null;
	/** Payments Mercury recorded against this accrual source that have not reached Books, each with the reason it hasn't. */
	unappliedPayments?: Array<MercuryListbooksjournalentriesBooksAccrualSourceUnappliedPayment> | null;
};

export type MercuryListbooksjournalentriesBooksAccrualSourceStatus = string;

/** A payment recorded against the accrual source in Mercury that has not reached Books, and what is standing in the way. */
export type MercuryListbooksjournalentriesBooksAccrualSourceUnappliedPayment = {
	/** The payment's amount as Mercury recorded it against this accrual source. Unlike amountPaid and amountOutstanding, which are Books' figures, this is Mercury's: money received that Books has not been able to record. It is this payment's share of its transaction, so a transaction split across… */
	amount?: MercuryListbooksjournalentriesDollar | null;
	/** Why the payment has not reached Books. Always present: an entry exists only because something is blocking it. */
	needsActionReason?: MercuryListbooksjournalentriesBooksNeedsActionReason | null;
};

export type MercuryListbooksjournalentriesBooksAutocatMethod = string;

/** The auto-categorization decision recorded for the transaction underlying a journal entry: how its category ledger was assigned. Mirrors AutocatResult from teal-api:teal_api/transaction/schemas.py. */
export type MercuryListbooksjournalentriesBooksAutocatResult = {
	/** The autocat model's confidence in the assignment, 0.0 to 1.0. */
	confidence?: number | null;
	/** When the autocat result was recorded, in UTC. */
	createdAt?: MercuryListbooksjournalentriesUTCTime | null;
	/** The unique identifier of the autocat result. */
	id?: string | null;
	/** The category ledger autocat assigned to the transaction. */
	ledgerId?: string | null;
	/** How the category was assigned (rule/transactionKindDefaults/similarity/embedding/llmClassifier/transfersBetweenAccounts). */
	method?: MercuryListbooksjournalentriesBooksAutocatMethod | null;
	/** If method is `rule`, the id of the rule that matched; otherwise null. An opaque identifier supplied by the external categorizer. */
	ruleId?: string | null;
};

/** The invoice file a Bill Pay bill was created from, for bills synced into Books. The file lives in MWB's S3 (uploaded or emailed to Bill Pay) rather than in Teal, so it is served with a presigned URL instead of an accrual source file id. */
export type MercuryListbooksjournalentriesBooksBillPayInvoiceAttachment = {
	/** A presigned URL for downloading the attachment (valid for 1 hour). */
	downloadUrl?: string | null;
	/** The filename of the attachment. */
	fileName?: string | null;
	/** Opaque display-only identifier (e.g. for React keys). Depending on the invoice's origin it comes from one of two different id namespaces, so it must not be fed back to any attachment endpoint. */
	id?: string | null;
};

export type MercuryListbooksjournalentriesBooksCategorizerType = string;

/** ID for this books counterparty */
export type MercuryListbooksjournalentriesBooksCounterpartyId = string;

export type MercuryListbooksjournalentriesBooksDebitCredit = string;

export type MercuryListbooksjournalentriesBooksExternalPartyId =
	| {
			contents?: MercuryListbooksjournalentriesBooksCounterpartyId | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryListbooksjournalentriesCustomerId | null;
			tag?: string | null;
	  };

export type MercuryListbooksjournalentriesBooksJournalEntry = {
	/** The accrual source for the journal entry, if applicable. Included in expanded responses. */
	accrualSource?: MercuryListbooksjournalentriesBooksAccrualSourceResponse | null;
	/** How the transaction underlying this journal entry was auto-categorized (method, confidence, and rule), if any. Null for manual journal entries, entries not categorized by the autocat pipeline, and entries a user has since manually recategorized. Included in expanded responses. */
	autocatResult?: MercuryListbooksjournalentriesBooksAutocatResult | null;
	/** The categorization lifecycle status of the journal entry. - `pending`: Uncategorized JE posted at sync, auto-categorization not yet resolved. - `delayed`: Auto-categorization fell back to uncategorized; can still transition to `completed`. - `completed`: Categorization settled (a real category… */
	categorizationStatus?: MercuryListbooksjournalentriesBooksJournalEntryCategorizationStatus | null;
	/** The date and time the journal entry was created */
	creationDate?: MercuryListbooksjournalentriesUTCTime | null;
	/** The source that created a journal entry. - `manual`: Created manually by the user via the UI. - `transaction`: Created automatically from a transaction categorization (e.g., Plaid sync). - `accrual`: Created automatically as part of an accrual workflow. - `paymentApplication`: Created… */
	creationSource?: MercuryListbooksjournalentriesBooksJournalEntryCreationSource | null;
	/** The datetime the Journal Entry was created in UTC time */
	datetime?: MercuryListbooksjournalentriesUTCTime | null;
	/** An arbitrary string on the object, useful for displaying to the user. */
	description?: string | null;
	/** The unique ID of the object. */
	id?: string | null;
	/** Whether the Journal Entry represents an opening balance. */
	isOpeningBalance?: boolean | null;
	/** List of Line Entries. Included in expanded responses. */
	lineEntries?: Array<MercuryListbooksjournalentriesBooksLineEntry> | null;
	/** The ids of the Line Entries detailing the Journal Entry's movement of value. */
	lineEntryIds?: Array<string> | null;
	/** Whether the user has reviewed the journal entry. New journal entries default to `unreviewed`. */
	reviewStatus?: MercuryListbooksjournalentriesBooksJournalEntryReviewStatus | null;
	/** When the review status was last set. Null if the journal entry has never been reviewed. */
	reviewStatusSetAt?: MercuryListbooksjournalentriesUTCTime | null;
	/** The transfer linking this journal entry to the journal entry on the other side of a transfer between accounts (e.g. Stripe Payouts), if any. Included in expanded responses. */
	transfer?: MercuryListbooksjournalentriesBooksTransfer | null;
};

export type MercuryListbooksjournalentriesBooksJournalEntryCategorizationStatus =
	string;

export type MercuryListbooksjournalentriesBooksJournalEntryCreationSource =
	string;

export type MercuryListbooksjournalentriesBooksJournalEntryReviewStatus =
	string;

export type MercuryListbooksjournalentriesBooksLineEntry = {
	/** Expandable. The accrual source for the line entry, if any. */
	accrualSource?: MercuryListbooksjournalentriesBooksAccrualSourceBaseResponse | null;
	/** The value of the line entry in decimal dollar cents. */
	amount?: MercuryListbooksjournalentriesDollar | null;
	/** Whether the associated journal entry is still awaiting an auto-categorization result: 'pending' (awaiting), 'delayed' (timed out, a late result may still resolve it), 'completed' (settled, whether by a result or by being manually created), or 'notAttempted' (auto-categorization is disabled for… */
	categorizationStatus?: MercuryListbooksjournalentriesBooksJournalEntryCategorizationStatus | null;
	/** The datetime the Line Entry was created in UTC time. */
	datetime?: MercuryListbooksjournalentriesUTCTime | null;
	/** Indicates if the amount is a credit or debit. */
	debitCredit?: MercuryListbooksjournalentriesBooksDebitCredit | null;
	/** An arbitrary string on the object, useful for displaying to the user or for categorization. */
	description?: string | null;
	/** Indicates if the Line Entry can be manually added or removed from a Ledger, as dictated by the `editable` property on the Ledger. */
	editable?: boolean | null;
	/** The unique ID of the object. */
	id?: string | null;
	/** An arbitrary string on the object, useful for displaying to the user. */
	journalEntryDescription?: string | null;
	/** The ID of the associated Journal Entry. */
	journalEntryId?: string | null;
	/** The ID of the Line Entry's Ledger. */
	ledgerId?: string | null;
	/** The name of the Line Entry's Ledger. */
	ledgerName?: string | null;
	/** Expandable. IDs of the ledgers on the other side(s) of the line entry with opposite debit/credit. */
	opposingLedgerIds?: Array<string> | null;
	/** Expandable. Payments applied using the Line Entry, to a bill, invoice or payroll run, or as a closing adjustment, each tagged `type: paymentApplication`. */
	paymentApplications?: Array<MercuryListbooksjournalentriesBooksLineEntryPaymentApplication> | null;
	/** If the Line Entry is identified as a transfer between accounts, the ID of the Line Entry in the opposing Ledger. Related guide: [Auto-categorization](https://docs.teal.dev/guides/platform/categorization/pipeline#transfers-between-accounts) */
	relatedLineEntryId?: string | null;
	/** The position of the line entry within its journal entry, used to determine display order. May be null for rows created before sort_order was introduced. */
	sortOrder?: number | null;
	/** The tags associated with the line entry, if any. */
	tags?: Array<MercuryListbooksjournalentriesBooksTag> | null;
	/** Expandable. The associated Transaction object, if one exists. */
	transaction?: MercuryListbooksjournalentriesBooksTransaction | null;
	/** The ID of the associated Transaction, if one exists. */
	transactionId?: string | null;
};

export type MercuryListbooksjournalentriesBooksLineEntryPaymentApplication =
	MercuryListbooksjournalentriesBooksLineEntryPaymentApplicationSource;

/** Accrual source metadata for a source-level payment application: an invoice, a bill, or a payroll run matched as a whole. */
export type MercuryListbooksjournalentriesBooksLineEntryPaymentApplicationAccrualSource =
	{
		/** The ID of the accrual source */
		accrualSourceId?: string | null;
		/** The effective date of the accrual source */
		effectiveDate?: MercuryListbooksjournalentriesDay | null;
		/** The external ID of the accrual source */
		externalId?: string | null;
		/** The external party ID of the accrual source */
		externalPartyId?: MercuryListbooksjournalentriesBooksExternalPartyId | null;
		/** The gross amount of the accrual source */
		grossAmount?: MercuryListbooksjournalentriesDollar | null;
		/** The reference number of the accrual source */
		referenceNumber?: string | null;
		/** The type of the accrual source */
		type?: string | null;
	};

/** Source-level payment application (invoice, bill, or closing adjustment). The @paymentApplication@ variant of 'BooksLineEntryPaymentApplication'. */
export type MercuryListbooksjournalentriesBooksLineEntryPaymentApplicationSource =
	{
		/** Metadata for the accrual source for this payment application. Absent for a closing adjustment or the unapplied payment. */
		accrualSource?: MercuryListbooksjournalentriesBooksLineEntryPaymentApplicationAccrualSource | null;
		/** Applicable adjustments */
		adjustments?: Array<MercuryListbooksjournalentriesBooksPaymentApplicationAccrualAdjustment> | null;
		/** What amount of the line entry is applied as a payment to the accrual source */
		matchedAmount?: MercuryListbooksjournalentriesDollar | null;
		/** The ID of the payment application */
		paymentApplicationId?: string | null;
		/** The source type of the payment application */
		sourceType?: string | null;
		/** The status of the payment application */
		status?: string | null;
		/** Present when this row is the line entry's unapplied payment, the part of the deposit the match leaves unapplied; its amount is @matchedAmount@. Absent for an accrual source's payment or a closing adjustment. */
		unappliedPayment?: MercuryListbooksjournalentriesBooksLineEntryUnappliedPayment | null;
	};

/** Marks a source-level payment application as the line entry's unapplied payment. Not 'BooksAccrualSourceUnappliedPayment', which is Mercury money Books hasn't recorded. */
export type MercuryListbooksjournalentriesBooksLineEntryUnappliedPayment = {
	/** The line on the same journal entry that holds the unapplied amount, on the unapplied payments ledger */
	lineEntryId?: string | null;
};

export type MercuryListbooksjournalentriesBooksNeedsActionReason = string;

/** Adjustment for an accrual source */
export type MercuryListbooksjournalentriesBooksPaymentApplicationAccrualAdjustment =
	{
		/** ID of the adjustment */
		accrualAdjustmentId?: string | null;
		/** Value of the adjustment against the accrual source */
		amount?: MercuryListbooksjournalentriesDollar | null;
		/** ID of the applicable credit ledger */
		creditAccountId?: string | null;
		/** ID of the applicable debit ledger */
		debitAccountId?: string | null;
	};

/** A tag used for categorizing transactions in Books. */
export type MercuryListbooksjournalentriesBooksTag = {
	/** Unique identifier for the tag. */
	id?: string | null;
	/** Display name of the tag. */
	name?: string | null;
	/** unique id for a tag group; emitted as base-58, but a base-16 UUID is also accepted */
	tagGroupId?: string | null;
};

export type MercuryListbooksjournalentriesBooksTransaction = {
	/** the value of the transaction in decimal dollar cents. */
	amount?: MercuryListbooksjournalentriesDollar | null;
	/** Attachments associated with the transaction from Mercury Banking, if any. Only included if enrichment is requested. */
	attachments?: Array<MercuryListbooksjournalentriesBooksTransactionAttachment> | null;
	/** The last four digits of the card used for the transaction, if applicable. Only included if enrichment is requested. */
	cardLastFourDigits?: string | null;
	/** how the transaction was assigned its category */
	categorizationMethod?: MercuryListbooksjournalentriesBooksCategorizerType | null;
	/** The name of the transaction counterparty (To/From), if available. Only included if enrichment is requested. */
	counterpartyName?: string | null;
	/** The unique id of the Banking custom category assigned to this transaction, if any. Only included if enrichment is requested. */
	customCategoryId?: string | null;
	/** The display name of the Banking custom category assigned to this transaction, if any. Only included if enrichment is requested. */
	customCategoryName?: string | null;
	/** the UTC datetime that the Transaction was created. */
	datetime?: MercuryListbooksjournalentriesUTCTime | null;
	/** an arbitrary string on the object, useful for displaying information to the user. Descriptions over 512 characters will be truncated. */
	description?: string | null;
	/** the TransactionMetadataId banking identifier for this transaction */
	externalMetadataId?: string | null;
	/** the unique identifier for this transaction */
	id?: string | null;
	/** the ID of the journal entry that the transaction's line entry is associated with. */
	journalEntryId?: string | null;
	/** the ID of the financial account ledger associated with the transaction. */
	ledgerId?: string | null;
	/** the ID of the line entry associated with the transaction */
	lineEntryId?: string | null;
	/** The merchant type (Mercury category) automatically assigned to the transaction, along with its display name and icon, if any. Only included if enrichment is requested. */
	merchantType?: MercuryListbooksjournalentriesMercuryCategoryWithDisplay | null;
	/** A note on the transaction set in Mercury Banking, if any. Only included if enrichment is requested. */
	note?: string | null;
	/** a list of IDs of all the line entries objects in the journal entry with the opposite debit/credit status. For example if the transaction's line entry is a debit this opposing line entries will be credit line entries. */
	opposingLineEntryIds?: Array<string> | null;
	/** whether the transaction is a non-business personal transaction. */
	personal?: boolean | null;
	/** indicates if the corresponding journal entry and line entries for the transaction have been created. */
	postedStatus?: MercuryListbooksjournalentriesBooksTransactionPostedStatus | null;
	/** indicates if the transaction has been reviewed. */
	reviewStatus?: MercuryListbooksjournalentriesBooksTransactionReviewStatus | null;
	/** the ID of the source account where the transaction is stored. */
	sourceAccountId?: string | null;
	/** The unique id of the team member associated with this transaction, if any. Only included if enrichment is requested. */
	teamMemberId?: string | null;
	/** The full name of the team member associated with this transaction, if any. Only included if enrichment is requested. */
	teamMemberName?: string | null;
	/** The kind of the Mercury Banking transaction, if available. Only included if enrichment is requested. */
	transactionMethodKind?: MercuryListbooksjournalentriesTransactionMethodKind | null;
};

/** An attachment on a Mercury transaction, including its ID, filename, and a signed download URL. */
export type MercuryListbooksjournalentriesBooksTransactionAttachment = {
	/** A presigned URL for downloading the attachment (valid for 1 hour). */
	downloadUrl?: string | null;
	/** The filename of the attachment. */
	fileName?: string | null;
	/** The unique identifier of the attachment. */
	id?: string | null;
};

export type MercuryListbooksjournalentriesBooksTransactionPostedStatus = string;

export type MercuryListbooksjournalentriesBooksTransactionReviewStatus = string;

/** Links a journal entry to the journal entry on the other side of a transfer between accounts (e.g. Stripe Payouts). Mercury automatically links these so the UI can surface the opposing journal entry. */
export type MercuryListbooksjournalentriesBooksTransfer = {
	/** The 'from' side of the transfer. */
	fromEntry?: MercuryListbooksjournalentriesBooksTransferEntry | null;
	/** The 'to' side of the transfer. */
	toEntry?: MercuryListbooksjournalentriesBooksTransferEntry | null;
};

/** One side of a transfer between accounts: a journal entry summary with its line entries, enough to render a linked-transfer row (amount, account, description, date) without a second request. */
export type MercuryListbooksjournalentriesBooksTransferEntry = {
	/** This side's Journal Entry datetime. */
	datetime?: MercuryListbooksjournalentriesUTCTime | null;
	/** This side's Journal Entry description. */
	description?: string | null;
	/** The id of this side's Journal Entry. */
	journalEntryId?: string | null;
	/** This side's Line Entries (used to derive the amount and source account). */
	lineEntries?: Array<MercuryListbooksjournalentriesBooksLineEntry> | null;
};

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryListbooksjournalentriesCustomerId = string;

export type MercuryListbooksjournalentriesDay = string;

/** A dollar amount */
export type MercuryListbooksjournalentriesDollar = number;

/** Response containing a paginated list of journal entries. */
export type MercuryListbooksjournalentriesGetBooksAPIJournalEntriesResponse = {
	/** The journal entries matching the query */
	journalEntries?: Array<MercuryListbooksjournalentriesBooksJournalEntry> | null;
	/** Token to fetch the next page of results */
	nextPageToken?: string | null;
	/** Token to fetch the previous page of results */
	prevPageToken?: string | null;
};

export type MercuryListbooksjournalentriesMercuryCategory = string;

/** Bundles a mercury category with a prettified display name and icon for clients. This type is intended to be used in API responses, to avoid needing clients to hardcode information like how categories' names and icons should be displayed. */
export type MercuryListbooksjournalentriesMercuryCategoryWithDisplay = {
	/** the canonical mercury category */
	category?: MercuryListbooksjournalentriesMercuryCategory | null;
	/** prettified display name for category */
	display?: string | null;
	/** corresponding icon type */
	icon?: MercuryListbooksjournalentriesStandardIcon | null;
};

export type MercuryListbooksjournalentriesStandardIcon = string;

export type MercuryListbooksjournalentriesTransactionMethodKind = string;

export type MercuryListbooksjournalentriesUTCTime = string;

export type MercuryListbudgetsApiV1BudgetFrequency = string;

export type MercuryListbudgetsApiV1BudgetPublishStatus = string;

export type MercuryListbudgetsApiV1SpendBudgetResponse = {
	amountPerUserPerPeriod?: MercuryListbudgetsNonNegativeDollar | null;
	description?: string | null;
	endDate?: MercuryListbudgetsDay | null;
	frequency?: MercuryListbudgetsApiV1BudgetFrequency | null;
	id?: MercuryListbudgetsBudgetId | null;
	name?: string | null;
	startDate?: MercuryListbudgetsDay | null;
	status?: MercuryListbudgetsApiV1BudgetPublishStatus | null;
};

export type MercuryListbudgetsApiV1SpendBudgetsResponse = {
	budgets?: Array<MercuryListbudgetsApiV1SpendBudgetResponse> | null;
	page?: {
		nextPage?: MercuryListbudgetsBudgetId | null;
		previousPage?: MercuryListbudgetsBudgetId | null;
	} | null;
};

/** ID for the budget */
export type MercuryListbudgetsBudgetId = string;

export type MercuryListbudgetsDay = string;

/** A non-negative dollar amount */
export type MercuryListbudgetsNonNegativeDollar = number;

export type MercuryListcardsCard = {
	/** The Mercury account this card is associated with. */
	accountId?: string | null;
	/** One entry per active budget linked to this card and cardholder. Empty under cardLimit, or when this response has no active budget for the cardholder. */
	budgets?: Array<MercuryListcardsCardBudget> | null;
	/** Mercury spend-category locks applied to this card, in no particular order. Empty when the card has no category restrictions. */
	categoryLocks?: Array<MercuryListcardsMercuryCategory> | null;
	/** Timestamp when the card was issued. */
	createdAt?: MercuryListcardsUTCTime | null;
	/** Month and year the card expires. */
	expiration?: MercuryListcardsCardExpiration | null;
	/** Unique identifier for the card. */
	id?: string | null;
	/** Whether the card is managed by the agentic spend-management agent. Only agent cards can have their full details revealed. */
	isAgentCard?: boolean | null;
	/** Whether the card closes automatically after its first approved purchase. A used single-use card reports a @singleUseConsumed@ status. */
	isSingleUse?: boolean | null;
	/** Whether the card is a debit or credit card. */
	kind?: MercuryListcardsCardKind | null;
	/** Last four digits of the card's primary account number (PAN). */
	lastFour?: string | null;
	/** Merchant lock applied to this card. Present only when the card is locked to a single merchant; otherwise omitted. */
	merchantLock?: MercuryListcardsMerchantInfo | null;
	/** Cardholder name printed on the card. */
	nameOnCard?: string | null;
	/** Optional user-assigned label for the card. */
	nickname?: string | null;
	/** Activation state of a physical card. Null for virtual cards. */
	physicalCardStatus?: MercuryListcardsPhysicalCardStatus | null;
	/** Card-level spending controls. This is null when card-level limits are unavailable, including for credit cards governed by budgets. For debit cards, this includes the underlying card limits even when budgets govern purchase spending. In budget mode, the transaction limit does not gate purchases,… */
	spendLimit?: MercuryListcardsSpendLimit | null;
	/** Whether card-level limits or budgets govern purchase spending. */
	spendLimitType?: MercuryListcardsSpendLimitType | null;
	/** Current lifecycle state of the card. */
	status?: MercuryListcardsCardStatus | null;
	/** Whether the card is virtual (digital-only) or physical (printed, supports ATM). */
	type?: MercuryListcardsCardType | null;
	/** Timestamp of the last modification to the card or its settings. */
	updatedAt?: MercuryListcardsUTCTime | null;
	/** Mercury User who owns the card. */
	userId?: string | null;
};

/** Current-cycle limits for one budget linked to this card and cardholder. */
export type MercuryListcardsCardBudget = {
	/** The cardholder's spend limit for the current budget cycle, in cents. */
	amountCents?: number | null;
	/** Unique identifier for a budget */
	id?: string | null;
	/** Display name of the budget. */
	name?: string | null;
	/** Current-cycle limit minus recorded spend, clamped at zero, in cents. Authorization also uses cached allocations and in-flight holds, so its available amount may differ. */
	remainingAmountCents?: number | null;
};

/** Month and year the card expires. */
export type MercuryListcardsCardExpiration = {
	/** Calendar month. */
	month?: number | null;
	/** Four-digit calendar year. */
	year?: number | null;
};

export type MercuryListcardsCardKind = string;

export type MercuryListcardsCardListResponse = {
	/** List of cards in the current page. */
	cards?: Array<MercuryListcardsCard> | null;
	/** Pagination cursors for navigating to next/previous pages. */
	page?: {
		/** Unique identifier for a card */
		nextPage?: string | null;
		/** Unique identifier for a card */
		previousPage?: string | null;
	} | null;
};

export type MercuryListcardsCardStatus = string;

export type MercuryListcardsCardType = string;

export type MercuryListcardsMerchantId = string;

/** Information about a merchant that can be used for spend controls like merchant locking. */
export type MercuryListcardsMerchantInfo = {
	id?: MercuryListcardsMerchantId | null;
	name?: string | null;
};

export type MercuryListcardsMercuryCategory = string;

export type MercuryListcardsPhysicalCardStatus = string;

/** Spending controls applied to a card */
export type MercuryListcardsSpendLimit = {
	/** Maximum total spend allowed per interval, in cents. */
	amountCents?: number | null;
	/** Maximum ATM withdrawal allowed per interval, in cents. Null for virtual cards and credit cards. */
	atmAmountCents?: number | null;
	/** Rolling window the limit applies to. Has no effect on single-use cards, which close after their first approved purchase. */
	interval?: MercuryListcardsSpendLimitInterval | null;
};

export type MercuryListcardsSpendLimitInterval = string;

export type MercuryListcardsSpendLimitType = string;

export type MercuryListcardsUTCTime = string;

/** Paginated response containing a list of categories. | Use the page cursor information to fetch additional pages of categories. */
export type MercuryListcategoriesCategoriesPaginatedResponse = {
	/** List of categories in the current page */
	categories?: Array<MercuryListcategoriesCategoryData> | null;
	/** Pagination information including cursors for navigating to next/previous pages */
	page?: {
		nextPage?: MercuryListcategoriesCategoryId | null;
		previousPage?: MercuryListcategoriesCategoryId | null;
	} | null;
};

/** Represents an expense category for transaction classification. */
export type MercuryListcategoriesCategoryData = {
	/** The ID of the category */
	id?: MercuryListcategoriesCategoryId | null;
	/** The name of the category */
	name?: string | null;
	/** Whether this category is applicable to card transactions */
	visibleForCardSpend?: boolean | null;
	/** Whether this category is applicable to all other transaction kinds */
	visibleForOther?: boolean | null;
	/** Whether this category is applicable to expense reimbursement transactions */
	visibleForReimbursements?: boolean | null;
};

/** ID for the category */
export type MercuryListcategoriesCategoryId = string;

export type MercuryListcreditAccountStatus = string;

export type MercuryListcreditCreditAccount = {
	availableBalance?: number | null;
	createdAt?: MercuryListcreditUTCTime | null;
	currentBalance?: number | null;
	id?: MercuryListcreditTransactionPartyId | null;
	status?: MercuryListcreditAccountStatus | null;
};

export type MercuryListcreditCreditAccountsResponse = {
	accounts?: Array<MercuryListcreditCreditAccount> | null;
};

/** ID for a Mercury account. */
export type MercuryListcreditTransactionPartyId = string;

export type MercuryListcreditUTCTime = string;

/** Customer address information for Accounts Receivable API */
export type MercuryListcustomersApiV1ArCustomerAddress = {
	/** Primary street address line. */
	address1?: string | null;
	/** Secondary street address line (optional). */
	address2?: string | null;
	/** City name. */
	city?: string | null;
	/** Two-letter country code (ISO 3166-1 alpha-2). */
	country?: MercuryListcustomersISO3166Alpha2 | null;
	/** Postal or ZIP code */
	postalCode?: string | null;
	/** State, province, or region. */
	region?: MercuryListcustomersRegion | null;
};

/** Paginated response data for Accounts Receivable customers API endpoint */
export type MercuryListcustomersApiV1ArCustomerPaginatedResponseData = {
	/** The list of customers for this page */
	customers?: Array<MercuryListcustomersApiV1ArCustomerResponseData> | null;
	/** Pagination cursors for navigating to next/previous pages */
	page?: {
		nextPage?: MercuryListcustomersCustomerId | null;
		previousPage?: MercuryListcustomersCustomerId | null;
	} | null;
};

/** Response data for Accounts Receivable customer API endpoints */
export type MercuryListcustomersApiV1ArCustomerResponseData = {
	/** Address of customer. */
	address?: MercuryListcustomersApiV1ArCustomerAddress | null;
	/** The time the customer was deleted, if it was deleted. */
	deletedAt?: MercuryListcustomersUTCTime | null;
	/** Email of customer. */
	email?: MercuryListcustomersEmail | null;
	/** ArCustomerId */
	id?: MercuryListcustomersCustomerId | null;
	/** Name of customer. */
	name?: string | null;
};

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryListcustomersCustomerId = string;

export type MercuryListcustomersEmail = string;

export type MercuryListcustomersISO3166Alpha2 = string;

export type MercuryListcustomersRegion = string;

export type MercuryListcustomersUTCTime = string;

/** The object representing a file attachment for an invoice. The file is not a part of this object itself but information for where to download it will be in this object. */
export type MercuryListinvoiceattachmentsApiV1ArAttachmentResponseData = {
	/** The filename for the file. */
	fileName?: string | null;
	/** The ID of the attachment object. */
	id?: MercuryListinvoiceattachmentsAttachmentId | null;
	/** The signed download URL for the file itself. */
	url?: string | null;
};

/** The response type for fetching attachments related to an AR Invoice. */
export type MercuryListinvoiceattachmentsApiV1ArAttachmentsResponseData = {
	/** The list of attachments */
	attachments?: Array<MercuryListinvoiceattachmentsApiV1ArAttachmentResponseData> | null;
};

/** ID for the attachment. */
export type MercuryListinvoiceattachmentsAttachmentId = string;

export type MercuryListinvoicepaymentsApiV1ArCardBrand = string;

/** Details of a card payment made by your customer through the invoice. */
export type MercuryListinvoicepaymentsApiV1ArInvoiceCardChargePayment = {
	/** The brand of the card that was charged. */
	brand?: MercuryListinvoicepaymentsApiV1ArCardBrand | null;
	/** The last 4 digits of the card that was charged. */
	last4?: string | null;
};

/** Details of a payment received outside Mercury and marked as paid. */
export type MercuryListinvoicepaymentsApiV1ArInvoiceManualPayment = {
	/** How the payment was made. */
	method?: MercuryListinvoicepaymentsApiV1ArManualPaymentMethod | null;
};

/** A payment applied to an invoice. Exactly one of @transaction@, @cardCharge@, or @manual@ is present, matching @type@. */
export type MercuryListinvoicepaymentsApiV1ArInvoicePayment = {
	/** The amount of the payment applied to this invoice. */
	amount?: MercuryListinvoicepaymentsPositiveDollar | null;
	/** The date the payment was applied to the invoice. For payments marked as paid or matched in Mercury, the date entered then; otherwise the date Mercury received the payment. */
	appliedDate?: MercuryListinvoicepaymentsDay | null;
	/** Present when @type@ is @cardCharge@. */
	cardCharge?: MercuryListinvoicepaymentsApiV1ArInvoiceCardChargePayment | null;
	/** When the payment was recorded. */
	createdAt?: MercuryListinvoicepaymentsUTCTime | null;
	/** ISO 4217 currency code of the amount. Always "USD". */
	currencyCode?: MercuryListinvoicepaymentsCurrencyCode | null;
	/** The ID of the payment. */
	id?: MercuryListinvoicepaymentsInvoicePaymentId | null;
	/** Present when @type@ is @manual@. */
	manual?: MercuryListinvoicepaymentsApiV1ArInvoiceManualPayment | null;
	/** Present when @type@ is @transaction@. */
	transaction?: MercuryListinvoicepaymentsApiV1ArInvoiceTransactionPayment | null;
	/** Where the money for the payment came from. */
	type?: MercuryListinvoicepaymentsApiV1ArInvoicePaymentType | null;
};

export type MercuryListinvoicepaymentsApiV1ArInvoicePaymentType = string;

/** The payments applied to an invoice, oldest first. Payments that were removed from the invoice are not included. */
export type MercuryListinvoicepaymentsApiV1ArInvoicePaymentsResponse = {
	/** The payments applied to the invoice. */
	payments?: Array<MercuryListinvoicepaymentsApiV1ArInvoicePayment> | null;
};

/** Details of a payment made by a transaction in one of your Mercury accounts. */
export type MercuryListinvoicepaymentsApiV1ArInvoiceTransactionPayment = {
	/** The name of the party that sent the money. */
	counterpartyName?: string | null;
	/** The ID of the transaction. For payments that Mercury routed to the invoice's destination account, this is the ID of the routing transfer. */
	id?: MercuryListinvoicepaymentsTransactionMetadataId | null;
	/** The kind of the transaction that paid the invoice. */
	kind?: MercuryListinvoicepaymentsTransactionKind | null;
	/** Whether the transaction was matched to the invoice automatically or by a user. */
	matchedBy?: MercuryListinvoicepaymentsApiV1ArPaymentMatchedBy | null;
	/** The status of the transaction that paid the invoice. */
	status?: MercuryListinvoicepaymentsTransactionStatus | null;
};

export type MercuryListinvoicepaymentsApiV1ArManualPaymentMethod = string;

export type MercuryListinvoicepaymentsApiV1ArPaymentMatchedBy = string;

export type MercuryListinvoicepaymentsCurrencyCode = string;

export type MercuryListinvoicepaymentsDay = string;

/** ID for the invoice payment. */
export type MercuryListinvoicepaymentsInvoicePaymentId = string;

/** A positive dollar amount with at least 1 cent. */
export type MercuryListinvoicepaymentsPositiveDollar = number;

export type MercuryListinvoicepaymentsTransactionKind = string;

/** ID for this transaction */
export type MercuryListinvoicepaymentsTransactionMetadataId = string;

export type MercuryListinvoicepaymentsTransactionStatus = string;

export type MercuryListinvoicepaymentsUTCTime = string;

/** Response data for Accounts Receivable invoices API Endpoint */
export type MercuryListinvoicesApiV1ArInvoicesData = {
	/** Whether or not the invoice can be paid via ach debit. */
	achDebitEnabled?: boolean | null;
	/** The total amount of the invoice line items plus taxes */
	amount?: number | null;
	/** The time when the invoice was canceled. */
	canceledAt?: MercuryListinvoicesUTCTime | null;
	/** Emails to be CCed on invoice notifications/reminders. */
	ccEmails?: Array<MercuryListinvoicesEmail> | null;
	/** The timestamp when the invoice was created. */
	createdAt?: MercuryListinvoicesUTCTime | null;
	/** Whether or not the invoice can be paid via credit card. Requires stripe to be setup for the Mercury account. */
	creditCardEnabled?: boolean | null;
	/** ISO 4217 currency code for the invoice (e.g. "USD", "EUR"). */
	currencyCode?: MercuryListinvoicesCurrencyCode | null;
	/** Id of the customer the invoice was sent to. */
	customerId?: MercuryListinvoicesCustomerId | null;
	/** The Mercury account where invoice payments will be deposited. Use the /api/v1/accounts endpoint to list your accounts and find the corresponding id. Only checking and savings accounts are supported. */
	destinationAccountId?: MercuryListinvoicesTransactionPartyId | null;
	/** The due date the invoice should be paid by. */
	dueDate?: MercuryListinvoicesDay | null;
	/** The ID of the invoice. */
	id?: MercuryListinvoicesInvoiceId | null;
	/** Internal note for the invoice, visible by users in the mercury organization but not visible to payers. */
	internalNote?: string | null;
	/** The date of the invoice, set by the invoice creator and likely to be context specific to the type of transaction. i.e. it could be a date a service was performed, it does not need to be the date the invoice was created. */
	invoiceDate?: MercuryListinvoicesDay | null;
	/** The payer facing invoice number/identifier. */
	invoiceNumber?: string | null;
	/** Memo for the payer of the invoice. */
	payerMemo?: string | null;
	/** Purchase order number for the invoice if applicable. */
	poNumber?: string | null;
	/** A unique identifier used to build public URLs for this invoice. Use it to construct the payment page URL (https://app.mercury.com/pay/{slug}) or fetch the invoice PDF via /api/v1/ar/invoices/{slug}/pdf. */
	slug?: string | null;
	/** The status of the invoice. */
	status?: MercuryListinvoicesPaymentLinkStatus | null;
	/** The timestamp when the invoice was updated. */
	updatedAt?: MercuryListinvoicesUTCTime | null;
	/** Whether or not the invoice payment instructions will show the real account and routing number for the destination account or use virtual account numbers instead. */
	useRealAccountNumber?: boolean | null;
};

/** Paginated response containing a list of invoices. | Use the page cursor information to fetch additional pages of invoices. */
export type MercuryListinvoicesApiV1ArInvoicesPaginatedResponse = {
	/** List of invoices in the current page */
	invoices?: Array<MercuryListinvoicesApiV1ArInvoicesData> | null;
	/** Pagination information including cursors for navigating to next/previous pages */
	page?: {
		nextPage?: MercuryListinvoicesInvoiceId | null;
		previousPage?: MercuryListinvoicesInvoiceId | null;
	} | null;
};

export type MercuryListinvoicesCurrencyCode = string;

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryListinvoicesCustomerId = string;

export type MercuryListinvoicesDay = string;

export type MercuryListinvoicesEmail = string;

/** ID for the invoice. */
export type MercuryListinvoicesInvoiceId = string;

export type MercuryListinvoicesPaymentLinkStatus = string;

/** ID for a Mercury account. */
export type MercuryListinvoicesTransactionPartyId = string;

export type MercuryListinvoicesUTCTime = string;

export type MercuryListmerchantsMerchantId = string;

/** Information about a merchant that can be used for spend controls like merchant locking. */
export type MercuryListmerchantsMerchantInfo = {
	id?: MercuryListmerchantsMerchantId | null;
	name?: string | null;
};

/** Paginated response for merchants endpoint */
export type MercuryListmerchantsMerchantsResponse = {
	data?: Array<MercuryListmerchantsMerchantInfo> | null;
	page?: {
		nextPage?: MercuryListmerchantsMerchantId | null;
		previousPage?: MercuryListmerchantsMerchantId | null;
	} | null;
};

/** Paginated response data for Accounts Receivable products API endpoint */
export type MercuryListproductsApiV1ArProductPaginatedResponseData = {
	/** Pagination cursors for navigating to next/previous pages */
	page?: {
		nextPage?: MercuryListproductsProductId | null;
		previousPage?: MercuryListproductsProductId | null;
	} | null;
	/** The list of products for this page */
	products?: Array<MercuryListproductsApiV1ArProductResponseData> | null;
};

/** A product catalog item for Accounts Receivable API endpoints */
export type MercuryListproductsApiV1ArProductResponseData = {
	/** Description of the product, if any. */
	description?: string | null;
	/** ID of the product. */
	id?: MercuryListproductsProductId | null;
	/** Name of the product. */
	name?: string | null;
	/** Unit price of the product, in dollars. */
	unitPrice?: MercuryListproductsDollar | null;
	/** The time the product's current details were last set. */
	updatedAt?: MercuryListproductsUTCTime | null;
};

/** A dollar amount */
export type MercuryListproductsDollar = number;

/** The ID of an invoicing product. Use the /api/v1/ar/products endpoint to list your products. */
export type MercuryListproductsProductId = string;

export type MercuryListproductsUTCTime = string;

export type MercuryListreceiptsApiV1ReceiptFailureReason = string;

/** Public view of a receipt and its matching state. */
export type MercuryListreceiptsApiV1ReceiptResponse = {
	createdAt?: MercuryListreceiptsUTCTime | null;
	/** Why processing failed when `status` is `failed`; absent when no reason was recorded. */
	failureReason?: MercuryListreceiptsApiV1ReceiptFailureReason | null;
	fileName?: string | null;
	id?: MercuryListreceiptsReceiptId | null;
	/** The attachment this receipt became on `matchedTransactionId`, present only while it is still attached there. Absent when the receipt is not matched, the attachment was removed, and for some older receipts. Can be briefly absent right after `status` becomes `matched`. */
	matchedAttachmentId?: MercuryListreceiptsAttachmentId | null;
	/** The transaction this receipt was matched to, once matched. */
	matchedTransactionId?: MercuryListreceiptsTransactionMetadataId | null;
	status?: MercuryListreceiptsApiV1ReceiptStatus | null;
	/** When Mercury began processing the direct upload; absent until matching starts. */
	uploadedAt?: MercuryListreceiptsUTCTime | null;
};

export type MercuryListreceiptsApiV1ReceiptStatus = string;

/** A page of receipts plus the cursor for the next page. */
export type MercuryListreceiptsApiV1ReceiptsPaginatedResponse = {
	page?: {
		nextPage?: MercuryListreceiptsReceiptId | null;
		previousPage?: MercuryListreceiptsReceiptId | null;
	} | null;
	receipts?: Array<MercuryListreceiptsApiV1ReceiptResponse> | null;
};

/** ID for the attachment. */
export type MercuryListreceiptsAttachmentId = string;

/** ID for the receipt */
export type MercuryListreceiptsReceiptId = string;

/** ID for this transaction */
export type MercuryListreceiptsTransactionMetadataId = string;

export type MercuryListreceiptsUTCTime = string;

export type MercuryListrecipientinvitesEmail = string;

export type MercuryListrecipientinvitesPaymentMethod = string;

/** API response for listing recipient invites with pagination. */
export type MercuryListrecipientinvitesRecipientInviteApiPaginatedResponse = {
	/** List of invites in the current page. */
	invites?: Array<MercuryListrecipientinvitesRecipientInviteApiResponse> | null;
	/** Pagination cursors (inviteId) for navigating to next/previous pages. */
	page?: {
		nextPage?: MercuryListrecipientinvitesRecipientInviteId | null;
		previousPage?: MercuryListrecipientinvitesRecipientInviteId | null;
	} | null;
};

export type MercuryListrecipientinvitesRecipientInviteApiResponse = {
	/** Recipient contact email the invite was created for. */
	contactEmail?: MercuryListrecipientinvitesEmail | null;
	/** When the invite was created. */
	createdAt?: MercuryListrecipientinvitesUTCTime | null;
	/** When the invite expires, if it has an expiry. */
	expiresAt?: MercuryListrecipientinvitesUTCTime | null;
	/** The invite's id, also embedded in 'onboardingUrl'. */
	id?: MercuryListrecipientinvitesRecipientInviteId | null;
	/** Recipient name the invite was created for. */
	name?: string | null;
	/** Notes shown to the recipient, if any. */
	notes?: string | null;
	/** URL where the recipient submits their payment details. */
	onboardingUrl?: string | null;
	/** Payment methods the recipient may submit details for. */
	paymentMethods?: Array<MercuryListrecipientinvitesPaymentMethod> | null;
	/** The existing recipient this invite is for, if any. */
	recipientId?: MercuryListrecipientinvitesTransactionPartyId | null;
	/** Whether the recipient must upload a tax document. */
	requireTaxDocument?: boolean | null;
	/** Status of the invite. */
	status?: MercuryListrecipientinvitesRecipientInviteStatus | null;
};

/** ID for the invite */
export type MercuryListrecipientinvitesRecipientInviteId = string;

export type MercuryListrecipientinvitesRecipientInviteStatus = string;

/** ID for a Mercury account. */
export type MercuryListrecipientinvitesTransactionPartyId = string;

export type MercuryListrecipientinvitesUTCTime = string;

export type MercuryListrecipientsattachmentsPageTotal = number;

export type MercuryListrecipientsattachmentsRecipientAttachmentWithId = {
	/** Name of the uploaded file */
	fileName?: string | null;
	/** The tax form type (W-9, W-8BEN, W-8BEN-E, or Unknown) */
	formType?: MercuryListrecipientsattachmentsTaxFormType | null;
	/** The unique identifier for this attachment */
	id?: MercuryListrecipientsattachmentsRecipientTaxFormAttachmentId | null;
	/** The external ID of the recipient this attachment belongs to */
	recipientId?: MercuryListrecipientsattachmentsTransactionPartyId | null;
	/** Timestamp when the attachment was uploaded */
	uploadedAt?: MercuryListrecipientsattachmentsUTCTime | null;
	/** Presigned URL to download the attachment (valid for 12 hours) */
	url?: string | null;
};

/** ID for the recipient tax form attachment */
export type MercuryListrecipientsattachmentsRecipientTaxFormAttachmentId =
	string;

export type MercuryListrecipientsattachmentsRecipientsAttachmentsPaginatedResponse =
	{
		/** List of attachments with recipient IDs */
		attachments?: Array<MercuryListrecipientsattachmentsRecipientAttachmentWithId> | null;
		/** Pagination information */
		page?: {
			nextPage?: MercuryListrecipientsattachmentsRecipientTaxFormAttachmentId | null;
			previousPage?: MercuryListrecipientsattachmentsRecipientTaxFormAttachmentId | null;
		} | null;
		/** Total number of attachments in the current page */
		total?: MercuryListrecipientsattachmentsPageTotal | null;
	};

export type MercuryListrecipientsattachmentsTaxFormType = string;

/** ID for a Mercury account. */
export type MercuryListrecipientsattachmentsTransactionPartyId = string;

export type MercuryListrecipientsattachmentsUTCTime = string;

/** A file linked to a reimbursement. */
export type MercuryListreimbursementsApiV1ReimbursementAttachment = {
	fileName?: string | null;
	id?: MercuryListreimbursementsExpenseAttachmentId | null;
	/** Presigned download URL. Expires after 24 hours. Request the reimbursement again for a new URL. */
	url?: string | null;
};

/** A reimbursement as it appears in the list. Dates, merchant details, notes, category, and transaction id are available from the detail endpoint. */
export type MercuryListreimbursementsApiV1ReimbursementListItem = {
	/** The positive amount spent in the submitted currency. */
	amount?: number | null;
	attachments?: Array<MercuryListreimbursementsApiV1ReimbursementAttachment> | null;
	currency?: MercuryListreimbursementsCurrencyCode | null;
	id?: MercuryListreimbursementsExpenseId | null;
	paymentStatus?: MercuryListreimbursementsReimbursementPaymentStatus | null;
	reviewStatus?: MercuryListreimbursementsReimbursementReviewStatus | null;
	submittedAt?: MercuryListreimbursementsUTCTime | null;
	submitterUserId?: MercuryListreimbursementsUserId | null;
};

/** A page of reimbursements plus the cursor for the next/previous page. */
export type MercuryListreimbursementsApiV1ReimbursementsPaginatedResponse = {
	page?: {
		nextPage?: MercuryListreimbursementsExpenseId | null;
		previousPage?: MercuryListreimbursementsExpenseId | null;
	} | null;
	reimbursements?: Array<MercuryListreimbursementsApiV1ReimbursementListItem> | null;
};

export type MercuryListreimbursementsCurrencyCode = string;

/** ID for the expense attachment */
export type MercuryListreimbursementsExpenseAttachmentId = string;

/** ID for the expense */
export type MercuryListreimbursementsExpenseId = string;

/** Payout state, separate from review. - `pending`: no payout in progress. The reimbursement isn't approved yet, or it's approved and waiting for a payout batch. A canceled payout, or one Mercury retries automatically, also returns to `pending`. - `initiated`: the payout is in progress. - `paid`:… */
export type MercuryListreimbursementsReimbursementPaymentStatus = string;

/** Review state, separate from payment. - `submitted`: waiting for review. - `updatesRequested`: a reviewer asked the submitter for changes. - `approved`: a reviewer approved it. `paymentStatus` shows the payout. - `denied`: a reviewer denied it. - `canceled`: the submitter canceled it. */
export type MercuryListreimbursementsReimbursementReviewStatus = string;

export type MercuryListreimbursementsUTCTime = string;

/** ID for the user */
export type MercuryListreimbursementsUserId = string;

export type MercuryListsendmoneyapprovalrequestsDay = string;

export type MercuryListsendmoneyapprovalrequestsPaymentApprovalReview = {
	reviewedAt?: MercuryListsendmoneyapprovalrequestsUTCTime | null;
	reviewerUserId?: MercuryListsendmoneyapprovalrequestsUserId | null;
	status?: MercuryListsendmoneyapprovalrequestsPaymentApprovalReviewStatus | null;
};

export type MercuryListsendmoneyapprovalrequestsPaymentApprovalReviewStatus =
	string;

/** A positive dollar amount with at least 1 cent. */
export type MercuryListsendmoneyapprovalrequestsPositiveDollar = number;

export type MercuryListsendmoneyapprovalrequestsRequestSendMoneyPaymentMethod =
	string;

export type MercuryListsendmoneyapprovalrequestsReviewRequestStatus = string;

/** ID for the send money approval request */
export type MercuryListsendmoneyapprovalrequestsSendMoneyApprovalRequestId =
	string;

/** A pending or completed approval request for a Mercury payment. */
export type MercuryListsendmoneyapprovalrequestsSendMoneyApprovalRequestResponse =
	{
		accountId?: MercuryListsendmoneyapprovalrequestsTransactionPartyId | null;
		amount?: MercuryListsendmoneyapprovalrequestsPositiveDollar | null;
		/** Time at which the payment request was created. */
		createdAt?: MercuryListsendmoneyapprovalrequestsUTCTime | null;
		memo?: string | null;
		/** Total number of approvals required for this payment to be sent. Omitted for older requests where the requirement is not available. */
		numberOfApproversRequired?: number | null;
		paymentMethod?: MercuryListsendmoneyapprovalrequestsRequestSendMoneyPaymentMethod | null;
		recipientId?: MercuryListsendmoneyapprovalrequestsTransactionPartyId | null;
		requestId?: string | null;
		/** The user who created the payment request. */
		requestedByUserId?: MercuryListsendmoneyapprovalrequestsUserId | null;
		/** True when the approval requirement recorded for this payment names the requester as its approver. Reflects the recorded requirement, not the requester's current standing, so submitting the approval can still be refused. The value persists after the request settles and says only whether the… */
		requesterMayApprove?: boolean | null;
		/** Approval decisions recorded against this request, ordered from oldest to most recent. */
		reviews?: Array<MercuryListsendmoneyapprovalrequestsPaymentApprovalReview> | null;
		/** Date on which the payment is scheduled to be sent once fully approved. Null when the payment will be sent as soon as approvals are complete. */
		scheduledSendDate?: MercuryListsendmoneyapprovalrequestsDay | null;
		status?: MercuryListsendmoneyapprovalrequestsReviewRequestStatus | null;
	};

export type MercuryListsendmoneyapprovalrequestsSendMoneyApprovalRequestsPaginatedResponse =
	{
		page?: {
			nextPage?: MercuryListsendmoneyapprovalrequestsSendMoneyApprovalRequestId | null;
			previousPage?: MercuryListsendmoneyapprovalrequestsSendMoneyApprovalRequestId | null;
		} | null;
		requests?: Array<MercuryListsendmoneyapprovalrequestsSendMoneyApprovalRequestResponse> | null;
	};

/** ID for a Mercury account. */
export type MercuryListsendmoneyapprovalrequestsTransactionPartyId = string;

export type MercuryListsendmoneyapprovalrequestsUTCTime = string;

/** ID for the user */
export type MercuryListsendmoneyapprovalrequestsUserId = string;

/** A positive dollar amount with at least 1 cent. */
export type MercuryListtasksPositiveDollar = number;

/** A task that a user must complete. */
export type MercuryListtasksTask = {
	/** The amount in USD that the task is about. */
	amount?: MercuryListtasksPositiveDollar | null;
	category?: MercuryListtasksTaskCategory | null;
	completedAt?: MercuryListtasksUTCTime | null;
	/** The date when Mercury created the task. */
	createdAt?: MercuryListtasksUTCTime | null;
	description?: string | null;
	dueDate?: MercuryListtasksUTCTime | null;
	id?: MercuryListtasksUUID | null;
	/** The type of task. Mercury can add new values. Clients must accept unknown values. */
	kind?: MercuryListtasksTaskKind | null;
	product?: MercuryListtasksTaskProduct | null;
	/** The resource that the task refers to. */
	relatedResource?: MercuryListtasksTaskRelatedResource | null;
	resolution?: MercuryListtasksTaskResolution | null;
	status?: MercuryListtasksTaskNotificationStatus | null;
	title?: string | null;
	urgency?: MercuryListtasksTaskUrgency | null;
	/** The Mercury URL where you can complete the task. */
	webUrl?: string | null;
};

/** Open-ended task category. Current values include approvals, people, transactions, spending, verification, accounting, access, and account. Clients must accept new values. */
export type MercuryListtasksTaskCategory = string;

export type MercuryListtasksTaskKind = string;

export type MercuryListtasksTaskNotificationStatus = string;

/** Open-ended task product. Current values include banking, books, payroll, general, and command. Clients must accept new values. */
export type MercuryListtasksTaskProduct = string;

/** The resource that the task refers to. */
export type MercuryListtasksTaskRelatedResource = {
	/** The ID of the resource. To get the resource, use the API operation for its type. That operation requires its own scope. */
	id?: string | null;
	/** The type of resource. Mercury can add new values. Clients must accept unknown values. */
	type?: MercuryListtasksTaskRelatedResourceType | null;
};

export type MercuryListtasksTaskRelatedResourceType = string;

/** How to complete the task. */
export type MercuryListtasksTaskResolution = {
	method?: MercuryListtasksTaskResolutionMethod | null;
	/** The API operations that can complete the task. Each operation requires its own scope. This list is empty when you must complete the task in the Mercury app. Mercury can add new values. Clients must accept unknown values. */
	operations?: Array<MercuryListtasksTaskResolutionOperation> | null;
};

export type MercuryListtasksTaskResolutionMethod = string;

export type MercuryListtasksTaskResolutionOperation = string;

/** Open-ended task urgency. Current values include critical and normal. Clients must accept new values. */
export type MercuryListtasksTaskUrgency = string;

export type MercuryListtasksTasksResponse = {
	page?: {
		nextPage?: MercuryListtasksUUID | null;
		previousPage?: MercuryListtasksUUID | null;
	} | null;
	tasks?: Array<MercuryListtasksTask> | null;
};

export type MercuryListtasksUTCTime = string;

export type MercuryListtasksUUID = string;

export type MercuryListtransactionsAccountingSyncStatus = string;

export type MercuryListtransactionsAddressData = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	postalCode?: string | null;
	state?: MercuryListtransactionsUSState | null;
};

export type MercuryListtransactionsAddressWithoutName = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryListtransactionsISO3166Alpha2 | null;
	postalCode?: string | null;
	region?: MercuryListtransactionsRegion | null;
};

/** ID for the attachment. */
export type MercuryListtransactionsAttachmentId = string;

/** Represents an expense category for transaction classification. */
export type MercuryListtransactionsCategoryData = {
	/** The ID of the category */
	id?: MercuryListtransactionsCategoryId | null;
	/** The name of the category */
	name?: string | null;
	/** Whether this category is applicable to card transactions */
	visibleForCardSpend?: boolean | null;
	/** Whether this category is applicable to all other transaction kinds */
	visibleForOther?: boolean | null;
	/** Whether this category is applicable to expense reimbursement transactions */
	visibleForReimbursements?: boolean | null;
};

/** ID for the category */
export type MercuryListtransactionsCategoryId = string;

export type MercuryListtransactionsCreditCardId = string;

export type MercuryListtransactionsCreditCardInfo = {
	email?: string | null;
	/** Superseded by the flat `transaction.cardId`, which identifies the card on any card payment or refund without branching on debit vs credit. Retained for backwards compatibility; a formal (OpenAPI-level) deprecation will follow in a separate change. */
	id?: MercuryListtransactionsCreditCardId | null;
	paymentMethod?: string | null;
};

export type MercuryListtransactionsCurrencyCode = string;

export type MercuryListtransactionsCurrencyExchangeInfo = {
	convertedFromAmount?: number | null;
	convertedFromCurrency?: MercuryListtransactionsCurrencyCode | null;
	convertedToAmount?: number | null;
	convertedToCurrency?: MercuryListtransactionsCurrencyCode | null;
	/** Exchange rate goes from "from currency" to "to currency" (ie from currency * exchange rate = to currency) */
	exchangeRate?: number | null;
	feeAmount?: number | null;
	feePercentage?: number | null;
	feeTransactionId?: MercuryListtransactionsTransactionMetadataId | null;
};

export type MercuryListtransactionsDebitCardId = string;

export type MercuryListtransactionsDebitCardInfo = {
	/** Superseded by the flat `transaction.cardId`, which identifies the card on any card payment or refund without branching on debit vs credit. Retained for backwards compatibility; a formal (OpenAPI-level) deprecation will follow in a separate change. */
	id?: MercuryListtransactionsDebitCardId | null;
};

export type MercuryListtransactionsDomesticWireRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryListtransactionsAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryListtransactionsElectronicAccountType = string;

export type MercuryListtransactionsElectronicRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryListtransactionsAddressWithoutName | null;
	bankName?: string | null;
	electronicAccountType?: MercuryListtransactionsElectronicAccountType | null;
	routingNumber?: string | null;
};

/** A GL code allocation on a transaction — a GL code name paired with the amount allocated to it. When a transaction is fully categorized, the amounts across all allocations sum to the transaction total. */
export type MercuryListtransactionsGlAllocation = {
	/** The amount allocated to this GL code */
	amount?: number | null;
	/** The name of the class from the connected accounting integration, if assigned */
	className?: string | null;
	/** The name of the department from the connected accounting integration, if assigned */
	departmentName?: string | null;
	/** Optional user-provided description for this allocation */
	description?: string | null;
	/** The name of the GL code from the connected accounting integration */
	glCodeName?: string | null;
};

export type MercuryListtransactionsISO3166Alpha2 = string;

/** Extra data for Argentine recipients of international wires. Column requires it for ARS transfers to banks in Argentina. */
export type MercuryListtransactionsInternationalWireArgentinaSpecificData = {
	/** The 11-digit CUIL of an individual recipient, or CUIT of a business recipient. */
	legalId?: string | null;
};

export type MercuryListtransactionsInternationalWireAustraliaSpecificData = {
	bsbCode?: string | null;
};

export type MercuryListtransactionsInternationalWireBrazilSpecificData = {
	legalId?: string | null;
};

export type MercuryListtransactionsInternationalWireCanadaSpecificData = {
	bankCode?: string | null;
	transitNumber?: string | null;
};

export type MercuryListtransactionsInternationalWireChileSpecificData = {
	legalId?: string | null;
};

export type MercuryListtransactionsInternationalWireColombiaSpecificData = {
	legalId?: string | null;
};

export type MercuryListtransactionsInternationalWireCorrespondentInfo = {
	bankName?: string | null;
	routingNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryListtransactionsInternationalWireCountrySpecificData = {
	/** The recipient's legal ID, which Column requires for ARS wires to Argentine banks. */
	argentina?: MercuryListtransactionsInternationalWireArgentinaSpecificData | null;
	australia?: MercuryListtransactionsInternationalWireAustraliaSpecificData | null;
	brazil?: MercuryListtransactionsInternationalWireBrazilSpecificData | null;
	canada?: MercuryListtransactionsInternationalWireCanadaSpecificData | null;
	chile?: MercuryListtransactionsInternationalWireChileSpecificData | null;
	colombia?: MercuryListtransactionsInternationalWireColombiaSpecificData | null;
	dominicanRepublic?: MercuryListtransactionsInternationalWireDominicanRepublicSpecificData | null;
	honduras?: MercuryListtransactionsInternationalWireHondurasSpecificData | null;
	india?: MercuryListtransactionsInternationalWireIndiaSpecificData | null;
	/** The recipient bank's bank and branch code, which Column requires for IDR wires to Indonesian banks. */
	indonesia?: MercuryListtransactionsInternationalWireIndonesiaSpecificData | null;
	kazakhstan?: MercuryListtransactionsInternationalWireKazakhstanSpecificData | null;
	pakistan?: MercuryListtransactionsInternationalWirePakistanSpecificData | null;
	paraguay?: MercuryListtransactionsInternationalWireParaguaySpecificData | null;
	philippines?: MercuryListtransactionsInternationalWirePhilippinesSpecificData | null;
	russia?: MercuryListtransactionsInternationalWireRussiaSpecificData | null;
	southAfrica?: MercuryListtransactionsInternationalWireSouthAfricaSpecificData | null;
};

export type MercuryListtransactionsInternationalWireDominicanRepublicSpecificData =
	{
		accountType?: MercuryListtransactionsSwiftBankAccountType | null;
		legalId?: string | null;
	};

export type MercuryListtransactionsInternationalWireHondurasSpecificData = {
	accountType?: MercuryListtransactionsSwiftBankAccountType | null;
	legalId?: string | null;
};

export type MercuryListtransactionsInternationalWireIndiaSpecificData = {
	ifscCode?: string | null;
};

/** Extra data for Indonesian recipients of international wires. Column requires it for IDR transfers to banks in Indonesia. */
export type MercuryListtransactionsInternationalWireIndonesiaSpecificData = {
	/** The recipient bank's 3-digit bank code followed by its 4-digit branch code. */
	bankCode?: string | null;
};

export type MercuryListtransactionsInternationalWireKazakhstanSpecificData = {
	legalId?: string | null;
};

export type MercuryListtransactionsInternationalWirePakistanSpecificData = {
	legalId?: string | null;
	legalIdType?: MercuryListtransactionsPakistaniLegalIdType | null;
};

export type MercuryListtransactionsInternationalWireParaguaySpecificData = {
	legalId?: string | null;
};

export type MercuryListtransactionsInternationalWirePhilippinesSpecificData = {
	routingNumber?: string | null;
};

export type MercuryListtransactionsInternationalWireRoutingInfo = {
	address?: MercuryListtransactionsAddressWithoutName | null;
	bankDetails?: MercuryListtransactionsSwiftCodeData | null;
	correspondentInfo?: MercuryListtransactionsInternationalWireCorrespondentInfo | null;
	countrySpecific?: MercuryListtransactionsInternationalWireCountrySpecificData | null;
	emailAddress?: string | null;
	iban?: string | null;
	phoneNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryListtransactionsInternationalWireRussiaSpecificData = {
	inn?: string | null;
};

export type MercuryListtransactionsInternationalWireSouthAfricaSpecificData = {
	branchCode?: string | null;
};

/** Merchant information for card transactions */
export type MercuryListtransactionsMerchantData = {
	/** The transaction amount in the smallest unit of the merchant's currency (e.g., cents for USD/EUR, yen for JPY, fils for BHD). For debits this is negative, for credits positive. Use 'merchantCurrency' to determine the appropriate decimal scaling: most currencies use 2 decimal places (divide by… */
	amount?: number | null;
	/** Mercury category for the merchant (e.g., "Restaurants", "Software") */
	category?: MercuryListtransactionsMercuryCategory | null;
	/** 4-digit merchant category code (MCC) for card transactions */
	categoryCode?: string | null;
	/** ISO 4217 currency code of the merchant's currency (e.g., "EUR", "GBP", "JPY"). Nothing if not available. */
	currency?: MercuryListtransactionsCurrencyCode | null;
	/** Merchant ID for card transactions */
	id?: string | null;
};

export type MercuryListtransactionsMercuryCategory = string;

/** ID for the credit statement period */
export type MercuryListtransactionsMercuryCreditAccountStatementPeriodId =
	string;

export type MercuryListtransactionsPakistaniLegalIdType = string;

export type MercuryListtransactionsRegion = string;

/** A Public API version of RelatedTransactionData. */
export type MercuryListtransactionsRelatedTransactionData = {
	accountId?: MercuryListtransactionsTransactionPartyId | null;
	amount?: number | null;
	id?: MercuryListtransactionsTransactionMetadataId | null;
	relationKind?: MercuryListtransactionsTransactionRelationKind | null;
};

export type MercuryListtransactionsSwiftBankAccountType = string;

export type MercuryListtransactionsSwiftCodeData = {
	bankCityState?: string | null;
	bankCountry?: MercuryListtransactionsISO3166Alpha2 | null;
	bankName?: string | null;
};

export type MercuryListtransactionsTransaction = {
	/** The external-facing account identifier for the Mercury account that owns this transaction */
	accountId?: MercuryListtransactionsTransactionPartyId | null;
	/** Review and sync status of this transaction for the connected accounting integration (e.g. QuickBooks, Xero, NetSuite). A transaction with no accounting activity is pending with no timestamps. Null if the caller is not authorized to read accounting status, if the organization has no active… */
	accountingStatus?: MercuryListtransactionsTransactionAccountingStatus | null;
	amount?: number | null;
	attachments?: Array<MercuryListtransactionsTransactionAttachment> | null;
	bankDescription?: string | null;
	/** Id of the card behind this transaction, present on card payments and refunds (debit or credit); null otherwise, including for card-related fee transactions. Fetch the card's details (kind, cardholder, last four, etc.) via the Cards API (`GET /cards/{cardId}`). Supersedes the kind-specific… */
	cardId?: string | null;
	categoryData?: MercuryListtransactionsCategoryData | null;
	/** Present for check deposits and mailed checks; Nothing otherwise. */
	checkNumber?: string | null;
	compliantWithReceiptPolicy?: boolean | null;
	counterpartyId?: MercuryListtransactionsTransactionPartyId | null;
	counterpartyName?: string | null;
	counterpartyNickname?: string | null;
	createdAt?: MercuryListtransactionsUTCTime | null;
	creditAccountPeriodId?: MercuryListtransactionsMercuryCreditAccountStatementPeriodId | null;
	currencyExchangeInfo?: MercuryListtransactionsCurrencyExchangeInfo | null;
	dashboardLink?: string | null;
	details?: MercuryListtransactionsTransactionMethodData | null;
	estimatedDeliveryDate?: MercuryListtransactionsUTCTime | null;
	externalMemo?: string | null;
	failedAt?: MercuryListtransactionsUTCTime | null;
	feeId?: MercuryListtransactionsTransactionMetadataId | null;
	/** Deprecated: use transactionGlAllocations instead. This field does not reflect GL codes assigned via Mercury auto-categorization rules. Preserved for backwards compatibility. */
	generalLedgerCodeName?: string | null;
	/** GL code allocations assigned to this transaction via a connected accounting software integration (e.g. QuickBooks, Xero, NetSuite). Each allocation has a GL code name and the amount allocated to it; amounts sum to the transaction total when the transaction is fully categorized. Empty if no GL… */
	glAllocations?: Array<MercuryListtransactionsGlAllocation> | null;
	hasGeneratedReceipt?: boolean | null;
	id?: MercuryListtransactionsTransactionMetadataId | null;
	kind?: MercuryListtransactionsTransactionKind | null;
	/** Merchant information for card transactions, including the merchant category code (MCC), merchant ID, Mercury category, and for international transactions, the amount and currency in the merchant's local currency. Nothing for non-card transactions. */
	merchant?: MercuryListtransactionsMerchantData | null;
	mercuryCategory?: MercuryListtransactionsMercuryCategory | null;
	note?: string | null;
	postedAt?: MercuryListtransactionsUTCTime | null;
	reasonForFailure?: string | null;
	relatedTransactions?: Array<MercuryListtransactionsRelatedTransactionData> | null;
	requestId?: string | null;
	status?: MercuryListtransactionsTransactionStatus | null;
	/** Present for transactions that have tracking numbers (e.g., RTP, ACH, wires); Nothing otherwise. */
	trackingNumber?: string | null;
};

/** A transaction's accounting review and sync status, for the accounting integration connected to the organization (e.g. QuickBooks, Xero, NetSuite). */
export type MercuryListtransactionsTransactionAccountingStatus = {
	/** When the sync of the transaction to the accounting integration failed. Null if it has not failed. */
	erroredAt?: MercuryListtransactionsUTCTime | null;
	/** When the transaction was excluded from accounting sync. Null if it is not excluded. */
	excludedAt?: MercuryListtransactionsUTCTime | null;
	/** When the transaction was last marked as reviewed. Null if it has not been reviewed. */
	reviewedAt?: MercuryListtransactionsUTCTime | null;
	/** Current review and sync status of the transaction. pending: not reviewed or synced yet, including transactions with no accounting activity. reviewed: marked as reviewed and ready to sync. syncing: a sync has started but not finished. synced: synced successfully. errored: the sync failed.… */
	status?: MercuryListtransactionsAccountingSyncStatus | null;
	/** When a sync of the transaction to the accounting integration was started. This is the start of the sync, not its completion (see syncedAt). Null if no sync has been started. */
	syncStartedAt?: MercuryListtransactionsUTCTime | null;
	/** When the transaction finished syncing to the accounting integration successfully. Null if it has not finished syncing. */
	syncedAt?: MercuryListtransactionsUTCTime | null;
};

export type MercuryListtransactionsTransactionAttachment = {
	attachmentType?: MercuryListtransactionsTransactionAttachmentType | null;
	fileName?: string | null;
	/** The attachment's ID, the same `attachmentId` the upload endpoint returns. Null for `checkImage` attachments. */
	id?: MercuryListtransactionsAttachmentId | null;
	url?: string | null;
};

export type MercuryListtransactionsTransactionAttachmentType = string;

export type MercuryListtransactionsTransactionKind = string;

/** ID for this transaction */
export type MercuryListtransactionsTransactionMetadataId = string;

export type MercuryListtransactionsTransactionMethodData = {
	address?: MercuryListtransactionsAddressData | null;
	creditCardInfo?: MercuryListtransactionsCreditCardInfo | null;
	debitCardInfo?: MercuryListtransactionsDebitCardInfo | null;
	domesticWireRoutingInfo?: MercuryListtransactionsDomesticWireRoutingInfo | null;
	electronicRoutingInfo?: MercuryListtransactionsElectronicRoutingInfo | null;
	internationalWireRoutingInfo?: MercuryListtransactionsInternationalWireRoutingInfo | null;
};

/** ID for a Mercury account. */
export type MercuryListtransactionsTransactionPartyId = string;

export type MercuryListtransactionsTransactionRelationKind = string;

export type MercuryListtransactionsTransactionStatus = string;

export type MercuryListtransactionsTransactionsPaginatedResponse = {
	page?: {
		nextPage?: MercuryListtransactionsUUID | null;
		previousPage?: MercuryListtransactionsUUID | null;
	} | null;
	transactions?: Array<MercuryListtransactionsTransaction> | null;
};

export type MercuryListtransactionsUSState = string;

export type MercuryListtransactionsUTCTime = string;

export type MercuryListtransactionsUUID = string;

export type MercuryListtransfermoneyapprovalrequestsPaymentApprovalReview = {
	reviewedAt?: MercuryListtransfermoneyapprovalrequestsUTCTime | null;
	reviewerUserId?: MercuryListtransfermoneyapprovalrequestsUserId | null;
	status?: MercuryListtransfermoneyapprovalrequestsPaymentApprovalReviewStatus | null;
};

export type MercuryListtransfermoneyapprovalrequestsPaymentApprovalReviewStatus =
	string;

/** A positive dollar amount with at least 1 cent. */
export type MercuryListtransfermoneyapprovalrequestsPositiveDollar = number;

export type MercuryListtransfermoneyapprovalrequestsReviewRequestStatus =
	string;

/** ID for a Mercury account. */
export type MercuryListtransfermoneyapprovalrequestsTransactionPartyId = string;

/** ID for the transfer money approval request */
export type MercuryListtransfermoneyapprovalrequestsTransferMoneyApprovalRequestId =
	string;

/** An approval request for a transfer between accounts. */
export type MercuryListtransfermoneyapprovalrequestsTransferMoneyApprovalRequestResponse =
	{
		amount?: MercuryListtransfermoneyapprovalrequestsPositiveDollar | null;
		/** When the request was created. */
		createdAt?: MercuryListtransfermoneyapprovalrequestsUTCTime | null;
		/** The account the money is sent to. */
		destinationAccountId?: MercuryListtransfermoneyapprovalrequestsTransactionPartyId | null;
		/** Memo that appears on the resulting transaction. */
		memo?: string | null;
		/** Internal note recorded on the request. Not shown to any counterparty. */
		note?: string | null;
		/** Number of approvals required before the transfer is sent. */
		numberOfApproversRequired?: number | null;
		requestId?: string | null;
		/** The user who requested the transfer. */
		requestedByUserId?: MercuryListtransfermoneyapprovalrequestsUserId | null;
		/** Whether the requester may approve this request. Omitted whenever numberOfApproversRequired is omitted. */
		requesterMayApprove?: boolean | null;
		/** Approval decisions recorded on this request, oldest first. */
		reviews?: Array<MercuryListtransfermoneyapprovalrequestsPaymentApprovalReview> | null;
		/** The account the money is sent from. */
		sourceAccountId?: MercuryListtransfermoneyapprovalrequestsTransactionPartyId | null;
		status?: MercuryListtransfermoneyapprovalrequestsReviewRequestStatus | null;
	};

/** A page of transfer approval requests. */
export type MercuryListtransfermoneyapprovalrequestsTransferMoneyApprovalRequestsPaginatedResponse =
	{
		page?: {
			nextPage?: MercuryListtransfermoneyapprovalrequestsTransferMoneyApprovalRequestId | null;
			previousPage?: MercuryListtransfermoneyapprovalrequestsTransferMoneyApprovalRequestId | null;
		} | null;
		requests?: Array<MercuryListtransfermoneyapprovalrequestsTransferMoneyApprovalRequestResponse> | null;
	};

export type MercuryListtransfermoneyapprovalrequestsUTCTime = string;

/** ID for the user */
export type MercuryListtransfermoneyapprovalrequestsUserId = string;

export type MercuryRequestsendmoneyDay = string;

export type MercuryRequestsendmoneyPaymentApprovalReview = {
	reviewedAt?: MercuryRequestsendmoneyUTCTime | null;
	reviewerUserId?: MercuryRequestsendmoneyUserId | null;
	status?: MercuryRequestsendmoneyPaymentApprovalReviewStatus | null;
};

export type MercuryRequestsendmoneyPaymentApprovalReviewStatus = string;

/** A positive dollar amount with at least 1 cent. */
export type MercuryRequestsendmoneyPositiveDollar = number;

export type MercuryRequestsendmoneyRequestSendMoneyPaymentMethod = string;

export type MercuryRequestsendmoneyReviewRequestStatus = string;

/** A pending or completed approval request for a Mercury payment. */
export type MercuryRequestsendmoneySendMoneyApprovalRequestResponse = {
	accountId?: MercuryRequestsendmoneyTransactionPartyId | null;
	amount?: MercuryRequestsendmoneyPositiveDollar | null;
	/** Time at which the payment request was created. */
	createdAt?: MercuryRequestsendmoneyUTCTime | null;
	memo?: string | null;
	/** Total number of approvals required for this payment to be sent. Omitted for older requests where the requirement is not available. */
	numberOfApproversRequired?: number | null;
	paymentMethod?: MercuryRequestsendmoneyRequestSendMoneyPaymentMethod | null;
	recipientId?: MercuryRequestsendmoneyTransactionPartyId | null;
	requestId?: string | null;
	/** The user who created the payment request. */
	requestedByUserId?: MercuryRequestsendmoneyUserId | null;
	/** True when the approval requirement recorded for this payment names the requester as its approver. Reflects the recorded requirement, not the requester's current standing, so submitting the approval can still be refused. The value persists after the request settles and says only whether the… */
	requesterMayApprove?: boolean | null;
	/** Approval decisions recorded against this request, ordered from oldest to most recent. */
	reviews?: Array<MercuryRequestsendmoneyPaymentApprovalReview> | null;
	/** Date on which the payment is scheduled to be sent once fully approved. Null when the payment will be sent as soon as approvals are complete. */
	scheduledSendDate?: MercuryRequestsendmoneyDay | null;
	status?: MercuryRequestsendmoneyReviewRequestStatus | null;
};

/** ID for a Mercury account. */
export type MercuryRequestsendmoneyTransactionPartyId = string;

export type MercuryRequestsendmoneyUTCTime = string;

/** ID for the user */
export type MercuryRequestsendmoneyUserId = string;

export type MercuryRequesttransfermoneyPaymentApprovalReview = {
	reviewedAt?: MercuryRequesttransfermoneyUTCTime | null;
	reviewerUserId?: MercuryRequesttransfermoneyUserId | null;
	status?: MercuryRequesttransfermoneyPaymentApprovalReviewStatus | null;
};

export type MercuryRequesttransfermoneyPaymentApprovalReviewStatus = string;

/** A positive dollar amount with at least 1 cent. */
export type MercuryRequesttransfermoneyPositiveDollar = number;

export type MercuryRequesttransfermoneyReviewRequestStatus = string;

/** ID for a Mercury account. */
export type MercuryRequesttransfermoneyTransactionPartyId = string;

/** An approval request for a transfer between accounts. */
export type MercuryRequesttransfermoneyTransferMoneyApprovalRequestResponse = {
	amount?: MercuryRequesttransfermoneyPositiveDollar | null;
	/** When the request was created. */
	createdAt?: MercuryRequesttransfermoneyUTCTime | null;
	/** The account the money is sent to. */
	destinationAccountId?: MercuryRequesttransfermoneyTransactionPartyId | null;
	/** Memo that appears on the resulting transaction. */
	memo?: string | null;
	/** Internal note recorded on the request. Not shown to any counterparty. */
	note?: string | null;
	/** Number of approvals required before the transfer is sent. */
	numberOfApproversRequired?: number | null;
	requestId?: string | null;
	/** The user who requested the transfer. */
	requestedByUserId?: MercuryRequesttransfermoneyUserId | null;
	/** Whether the requester may approve this request. Omitted whenever numberOfApproversRequired is omitted. */
	requesterMayApprove?: boolean | null;
	/** Approval decisions recorded on this request, oldest first. */
	reviews?: Array<MercuryRequesttransfermoneyPaymentApprovalReview> | null;
	/** The account the money is sent from. */
	sourceAccountId?: MercuryRequesttransfermoneyTransactionPartyId | null;
	status?: MercuryRequesttransfermoneyReviewRequestStatus | null;
};

export type MercuryRequesttransfermoneyUTCTime = string;

/** ID for the user */
export type MercuryRequesttransfermoneyUserId = string;

/** An accrual source is a record of a financial transaction that has been recorded (e.g. invoice or bill) It used to generate journal entries in books and tracking payments against it. */
export type MercuryRetrievebooksjournalentryBooksAccrualSourceBaseResponse = {
	/** The amount outstanding */
	amountOutstanding?: MercuryRetrievebooksjournalentryDollar | null;
	/** The amount of payments made against the accrual source. */
	amountPaid?: MercuryRetrievebooksjournalentryDollar | null;
	/** The display status of the accrual source */
	displayStatus?: MercuryRetrievebooksjournalentryBooksAccrualSourceDisplayStatus | null;
	/** The due date of the accrual source (e.g invoice/bill due date) */
	dueDate?: MercuryRetrievebooksjournalentryDay | null;
	/** The effective date of the accrual source (e.g invoice/bill date) */
	effectiveDate?: MercuryRetrievebooksjournalentryDay | null;
	/** The external ID of the accrual source, if applicable */
	externalId?: string | null;
	/** The external party ID of the accrual source */
	externalPartyId?: MercuryRetrievebooksjournalentryBooksExternalPartyId | null;
	/** The gross amount of the accrual source. Total of all lines. */
	grossAmount?: MercuryRetrievebooksjournalentryDollar | null;
	/** The ID of the accrual source */
	id?: string | null;
	/** The lines that make up the accrual source. At least one line is required. */
	lines?: Array<MercuryRetrievebooksjournalentryBooksAccrualSourceLine> | null;
	/** Internal note, not shown to customers or vendors */
	notes?: string | null;
	/** The reference number of the accrual source */
	referenceNumber?: string | null;
	/** The status of the accrual source */
	status?: MercuryRetrievebooksjournalentryBooksAccrualSourceStatus | null;
	/** The type of the accrual source */
	type?: string | null;
};

export type MercuryRetrievebooksjournalentryBooksAccrualSourceDisplayStatus =
	string;

/** A file associated with an accrual source */
export type MercuryRetrievebooksjournalentryBooksAccrualSourceFile = {
	/** The name of the file */
	fileName?: string | null;
	/** The ID of the accrual source file */
	id?: string | null;
};

/** A line item in an accrual source */
export type MercuryRetrievebooksjournalentryBooksAccrualSourceLine = {
	/** The ID of the ledger */
	accountId?: string | null;
	/** The ID of the accrual source */
	accrualSourceId?: string | null;
	/** The amount of the accrual source line */
	amount?: MercuryRetrievebooksjournalentryDollar | null;
	/** The description of the accrual source line */
	description?: string | null;
	/** The external ID of the accrual source line. This is the ID of the accrual source line in an external system. */
	externalId?: string | null;
	/** The ID of the accrual source line */
	id?: string | null;
	/** The line number. Used for maintaining a consistent order of lines within an accrual source. */
	lineNumber?: number | null;
};

/** Payment application for an accrual source */
export type MercuryRetrievebooksjournalentryBooksAccrualSourcePaymentApplication =
	{
		/** Applicable adjustments */
		adjustments?: Array<MercuryRetrievebooksjournalentryBooksPaymentApplicationAccrualAdjustment> | null;
		/** Metadata for the line entry for this payment application */
		lineEntry?: MercuryRetrievebooksjournalentryBooksAccrualSourcePaymentApplicationLineEntry | null;
		/** What amount of the line entry is applied as a payment to the accrual source */
		matchedAmount?: MercuryRetrievebooksjournalentryDollar | null;
		/** The ID of the payment application */
		paymentApplicationId?: string | null;
		/** The source type of the payment application */
		sourceType?: string | null;
		/** The status of the payment application */
		status?: string | null;
	};

/** Line entry metadata for an accrual source payment application */
export type MercuryRetrievebooksjournalentryBooksAccrualSourcePaymentApplicationLineEntry =
	{
		/** The description of the journal entry */
		journalEntryDescription?: string | null;
		/** The ID of the line entry's journal entry */
		journalEntryId?: string | null;
		/** The amount of the line entry */
		lineEntryAmount?: MercuryRetrievebooksjournalentryDollar | null;
		/** The description of the line entry */
		lineEntryDescription?: string | null;
		/** The ID of the line entry */
		lineEntryId?: string | null;
	};

/** An accrual source is a record of a financial transaction that has been recorded (e.g. invoice or bill) It used to generate journal entries in books and tracking payments against it. */
export type MercuryRetrievebooksjournalentryBooksAccrualSourceResponse = {
	/** The amount outstanding */
	amountOutstanding?: MercuryRetrievebooksjournalentryDollar | null;
	/** The amount of payments made against the accrual source. */
	amountPaid?: MercuryRetrievebooksjournalentryDollar | null;
	/** For bills synced from Bill Pay: the invoice file the bill was created from, served by MWB with a presigned download URL. Read-only in Books. Populated only on the GetBooksAccrualSources and UpdateBooksAccrualSource endpoint responses; other surfaces that embed accrual sources (journal entries,… */
	billPayInvoiceAttachment?: MercuryRetrievebooksjournalentryBooksBillPayInvoiceAttachment | null;
	/** The display status of the accrual source */
	displayStatus?: MercuryRetrievebooksjournalentryBooksAccrualSourceDisplayStatus | null;
	/** The due date of the accrual source (e.g invoice/bill due date) */
	dueDate?: MercuryRetrievebooksjournalentryDay | null;
	/** The effective date of the accrual source (e.g invoice/bill date) */
	effectiveDate?: MercuryRetrievebooksjournalentryDay | null;
	/** The external ID of the accrual source, if applicable */
	externalId?: string | null;
	/** The external party ID of the accrual source */
	externalPartyId?: MercuryRetrievebooksjournalentryBooksExternalPartyId | null;
	/** The files associated with the accrual source, if any */
	files?: Array<MercuryRetrievebooksjournalentryBooksAccrualSourceFile> | null;
	/** The gross amount of the accrual source. Total of all lines. */
	grossAmount?: MercuryRetrievebooksjournalentryDollar | null;
	/** The ID of the accrual source. Missing when the accrual source has not yet been created in Teal — i.e. when the synchronous Teal sync failed and was deferred to an async workflow. Signal that the accrual source is pending sync. */
	id?: string | null;
	/** The journal entry IDs generated from the accrual source. */
	journalEntryIds?: Array<string> | null;
	/** The lines that make up the accrual source. At least one line is required. */
	lines?: Array<MercuryRetrievebooksjournalentryBooksAccrualSourceLine> | null;
	/** Present when the invoice is paid but the payment can't sync to Books without user intervention. Deprecated in favour of unappliedPayments, which reports a reason per payment along with how much each leaves unaccounted for, rather than one reason for the whole accrual source. Derived from that… */
	needsActionReason?: MercuryRetrievebooksjournalentryBooksNeedsActionReason | null;
	/** Internal note, not shown to customers or vendors */
	notes?: string | null;
	/** Payments applied to the accrual source */
	paymentApplications?: Array<MercuryRetrievebooksjournalentryBooksAccrualSourcePaymentApplication> | null;
	/** The reference number of the accrual source */
	referenceNumber?: string | null;
	/** The status of the accrual source */
	status?: MercuryRetrievebooksjournalentryBooksAccrualSourceStatus | null;
	/** The type of the accrual source */
	type?: string | null;
	/** Payments Mercury recorded against this accrual source that have not reached Books, each with the reason it hasn't. */
	unappliedPayments?: Array<MercuryRetrievebooksjournalentryBooksAccrualSourceUnappliedPayment> | null;
};

export type MercuryRetrievebooksjournalentryBooksAccrualSourceStatus = string;

/** A payment recorded against the accrual source in Mercury that has not reached Books, and what is standing in the way. */
export type MercuryRetrievebooksjournalentryBooksAccrualSourceUnappliedPayment =
	{
		/** The payment's amount as Mercury recorded it against this accrual source. Unlike amountPaid and amountOutstanding, which are Books' figures, this is Mercury's: money received that Books has not been able to record. It is this payment's share of its transaction, so a transaction split across… */
		amount?: MercuryRetrievebooksjournalentryDollar | null;
		/** Why the payment has not reached Books. Always present: an entry exists only because something is blocking it. */
		needsActionReason?: MercuryRetrievebooksjournalentryBooksNeedsActionReason | null;
	};

export type MercuryRetrievebooksjournalentryBooksAutocatMethod = string;

/** The auto-categorization decision recorded for the transaction underlying a journal entry: how its category ledger was assigned. Mirrors AutocatResult from teal-api:teal_api/transaction/schemas.py. */
export type MercuryRetrievebooksjournalentryBooksAutocatResult = {
	/** The autocat model's confidence in the assignment, 0.0 to 1.0. */
	confidence?: number | null;
	/** When the autocat result was recorded, in UTC. */
	createdAt?: MercuryRetrievebooksjournalentryUTCTime | null;
	/** The unique identifier of the autocat result. */
	id?: string | null;
	/** The category ledger autocat assigned to the transaction. */
	ledgerId?: string | null;
	/** How the category was assigned (rule/transactionKindDefaults/similarity/embedding/llmClassifier/transfersBetweenAccounts). */
	method?: MercuryRetrievebooksjournalentryBooksAutocatMethod | null;
	/** If method is `rule`, the id of the rule that matched; otherwise null. An opaque identifier supplied by the external categorizer. */
	ruleId?: string | null;
};

/** The invoice file a Bill Pay bill was created from, for bills synced into Books. The file lives in MWB's S3 (uploaded or emailed to Bill Pay) rather than in Teal, so it is served with a presigned URL instead of an accrual source file id. */
export type MercuryRetrievebooksjournalentryBooksBillPayInvoiceAttachment = {
	/** A presigned URL for downloading the attachment (valid for 1 hour). */
	downloadUrl?: string | null;
	/** The filename of the attachment. */
	fileName?: string | null;
	/** Opaque display-only identifier (e.g. for React keys). Depending on the invoice's origin it comes from one of two different id namespaces, so it must not be fed back to any attachment endpoint. */
	id?: string | null;
};

export type MercuryRetrievebooksjournalentryBooksCategorizerType = string;

/** ID for this books counterparty */
export type MercuryRetrievebooksjournalentryBooksCounterpartyId = string;

export type MercuryRetrievebooksjournalentryBooksDebitCredit = string;

export type MercuryRetrievebooksjournalentryBooksExternalPartyId =
	| {
			contents?: MercuryRetrievebooksjournalentryBooksCounterpartyId | null;
			tag?: string | null;
	  }
	| {
			contents?: MercuryRetrievebooksjournalentryCustomerId | null;
			tag?: string | null;
	  };

export type MercuryRetrievebooksjournalentryBooksJournalEntry = {
	/** The accrual source for the journal entry, if applicable. Included in expanded responses. */
	accrualSource?: MercuryRetrievebooksjournalentryBooksAccrualSourceResponse | null;
	/** How the transaction underlying this journal entry was auto-categorized (method, confidence, and rule), if any. Null for manual journal entries, entries not categorized by the autocat pipeline, and entries a user has since manually recategorized. Included in expanded responses. */
	autocatResult?: MercuryRetrievebooksjournalentryBooksAutocatResult | null;
	/** The categorization lifecycle status of the journal entry. - `pending`: Uncategorized JE posted at sync, auto-categorization not yet resolved. - `delayed`: Auto-categorization fell back to uncategorized; can still transition to `completed`. - `completed`: Categorization settled (a real category… */
	categorizationStatus?: MercuryRetrievebooksjournalentryBooksJournalEntryCategorizationStatus | null;
	/** The date and time the journal entry was created */
	creationDate?: MercuryRetrievebooksjournalentryUTCTime | null;
	/** The source that created a journal entry. - `manual`: Created manually by the user via the UI. - `transaction`: Created automatically from a transaction categorization (e.g., Plaid sync). - `accrual`: Created automatically as part of an accrual workflow. - `paymentApplication`: Created… */
	creationSource?: MercuryRetrievebooksjournalentryBooksJournalEntryCreationSource | null;
	/** The datetime the Journal Entry was created in UTC time */
	datetime?: MercuryRetrievebooksjournalentryUTCTime | null;
	/** An arbitrary string on the object, useful for displaying to the user. */
	description?: string | null;
	/** The unique ID of the object. */
	id?: string | null;
	/** Whether the Journal Entry represents an opening balance. */
	isOpeningBalance?: boolean | null;
	/** List of Line Entries. Included in expanded responses. */
	lineEntries?: Array<MercuryRetrievebooksjournalentryBooksLineEntry> | null;
	/** The ids of the Line Entries detailing the Journal Entry's movement of value. */
	lineEntryIds?: Array<string> | null;
	/** Whether the user has reviewed the journal entry. New journal entries default to `unreviewed`. */
	reviewStatus?: MercuryRetrievebooksjournalentryBooksJournalEntryReviewStatus | null;
	/** When the review status was last set. Null if the journal entry has never been reviewed. */
	reviewStatusSetAt?: MercuryRetrievebooksjournalentryUTCTime | null;
	/** The transfer linking this journal entry to the journal entry on the other side of a transfer between accounts (e.g. Stripe Payouts), if any. Included in expanded responses. */
	transfer?: MercuryRetrievebooksjournalentryBooksTransfer | null;
};

export type MercuryRetrievebooksjournalentryBooksJournalEntryCategorizationStatus =
	string;

export type MercuryRetrievebooksjournalentryBooksJournalEntryCreationSource =
	string;

export type MercuryRetrievebooksjournalentryBooksJournalEntryReviewStatus =
	string;

export type MercuryRetrievebooksjournalentryBooksLineEntry = {
	/** Expandable. The accrual source for the line entry, if any. */
	accrualSource?: MercuryRetrievebooksjournalentryBooksAccrualSourceBaseResponse | null;
	/** The value of the line entry in decimal dollar cents. */
	amount?: MercuryRetrievebooksjournalentryDollar | null;
	/** Whether the associated journal entry is still awaiting an auto-categorization result: 'pending' (awaiting), 'delayed' (timed out, a late result may still resolve it), 'completed' (settled, whether by a result or by being manually created), or 'notAttempted' (auto-categorization is disabled for… */
	categorizationStatus?: MercuryRetrievebooksjournalentryBooksJournalEntryCategorizationStatus | null;
	/** The datetime the Line Entry was created in UTC time. */
	datetime?: MercuryRetrievebooksjournalentryUTCTime | null;
	/** Indicates if the amount is a credit or debit. */
	debitCredit?: MercuryRetrievebooksjournalentryBooksDebitCredit | null;
	/** An arbitrary string on the object, useful for displaying to the user or for categorization. */
	description?: string | null;
	/** Indicates if the Line Entry can be manually added or removed from a Ledger, as dictated by the `editable` property on the Ledger. */
	editable?: boolean | null;
	/** The unique ID of the object. */
	id?: string | null;
	/** An arbitrary string on the object, useful for displaying to the user. */
	journalEntryDescription?: string | null;
	/** The ID of the associated Journal Entry. */
	journalEntryId?: string | null;
	/** The ID of the Line Entry's Ledger. */
	ledgerId?: string | null;
	/** The name of the Line Entry's Ledger. */
	ledgerName?: string | null;
	/** Expandable. IDs of the ledgers on the other side(s) of the line entry with opposite debit/credit. */
	opposingLedgerIds?: Array<string> | null;
	/** Expandable. Payments applied using the Line Entry, to a bill, invoice or payroll run, or as a closing adjustment, each tagged `type: paymentApplication`. */
	paymentApplications?: Array<MercuryRetrievebooksjournalentryBooksLineEntryPaymentApplication> | null;
	/** If the Line Entry is identified as a transfer between accounts, the ID of the Line Entry in the opposing Ledger. Related guide: [Auto-categorization](https://docs.teal.dev/guides/platform/categorization/pipeline#transfers-between-accounts) */
	relatedLineEntryId?: string | null;
	/** The position of the line entry within its journal entry, used to determine display order. May be null for rows created before sort_order was introduced. */
	sortOrder?: number | null;
	/** The tags associated with the line entry, if any. */
	tags?: Array<MercuryRetrievebooksjournalentryBooksTag> | null;
	/** Expandable. The associated Transaction object, if one exists. */
	transaction?: MercuryRetrievebooksjournalentryBooksTransaction | null;
	/** The ID of the associated Transaction, if one exists. */
	transactionId?: string | null;
};

export type MercuryRetrievebooksjournalentryBooksLineEntryPaymentApplication =
	MercuryRetrievebooksjournalentryBooksLineEntryPaymentApplicationSource;

/** Accrual source metadata for a source-level payment application: an invoice, a bill, or a payroll run matched as a whole. */
export type MercuryRetrievebooksjournalentryBooksLineEntryPaymentApplicationAccrualSource =
	{
		/** The ID of the accrual source */
		accrualSourceId?: string | null;
		/** The effective date of the accrual source */
		effectiveDate?: MercuryRetrievebooksjournalentryDay | null;
		/** The external ID of the accrual source */
		externalId?: string | null;
		/** The external party ID of the accrual source */
		externalPartyId?: MercuryRetrievebooksjournalentryBooksExternalPartyId | null;
		/** The gross amount of the accrual source */
		grossAmount?: MercuryRetrievebooksjournalentryDollar | null;
		/** The reference number of the accrual source */
		referenceNumber?: string | null;
		/** The type of the accrual source */
		type?: string | null;
	};

/** Source-level payment application (invoice, bill, or closing adjustment). The @paymentApplication@ variant of 'BooksLineEntryPaymentApplication'. */
export type MercuryRetrievebooksjournalentryBooksLineEntryPaymentApplicationSource =
	{
		/** Metadata for the accrual source for this payment application. Absent for a closing adjustment or the unapplied payment. */
		accrualSource?: MercuryRetrievebooksjournalentryBooksLineEntryPaymentApplicationAccrualSource | null;
		/** Applicable adjustments */
		adjustments?: Array<MercuryRetrievebooksjournalentryBooksPaymentApplicationAccrualAdjustment> | null;
		/** What amount of the line entry is applied as a payment to the accrual source */
		matchedAmount?: MercuryRetrievebooksjournalentryDollar | null;
		/** The ID of the payment application */
		paymentApplicationId?: string | null;
		/** The source type of the payment application */
		sourceType?: string | null;
		/** The status of the payment application */
		status?: string | null;
		/** Present when this row is the line entry's unapplied payment, the part of the deposit the match leaves unapplied; its amount is @matchedAmount@. Absent for an accrual source's payment or a closing adjustment. */
		unappliedPayment?: MercuryRetrievebooksjournalentryBooksLineEntryUnappliedPayment | null;
	};

/** Marks a source-level payment application as the line entry's unapplied payment. Not 'BooksAccrualSourceUnappliedPayment', which is Mercury money Books hasn't recorded. */
export type MercuryRetrievebooksjournalentryBooksLineEntryUnappliedPayment = {
	/** The line on the same journal entry that holds the unapplied amount, on the unapplied payments ledger */
	lineEntryId?: string | null;
};

export type MercuryRetrievebooksjournalentryBooksNeedsActionReason = string;

/** Adjustment for an accrual source */
export type MercuryRetrievebooksjournalentryBooksPaymentApplicationAccrualAdjustment =
	{
		/** ID of the adjustment */
		accrualAdjustmentId?: string | null;
		/** Value of the adjustment against the accrual source */
		amount?: MercuryRetrievebooksjournalentryDollar | null;
		/** ID of the applicable credit ledger */
		creditAccountId?: string | null;
		/** ID of the applicable debit ledger */
		debitAccountId?: string | null;
	};

/** A tag used for categorizing transactions in Books. */
export type MercuryRetrievebooksjournalentryBooksTag = {
	/** Unique identifier for the tag. */
	id?: string | null;
	/** Display name of the tag. */
	name?: string | null;
	/** unique id for a tag group; emitted as base-58, but a base-16 UUID is also accepted */
	tagGroupId?: string | null;
};

export type MercuryRetrievebooksjournalentryBooksTransaction = {
	/** the value of the transaction in decimal dollar cents. */
	amount?: MercuryRetrievebooksjournalentryDollar | null;
	/** Attachments associated with the transaction from Mercury Banking, if any. Only included if enrichment is requested. */
	attachments?: Array<MercuryRetrievebooksjournalentryBooksTransactionAttachment> | null;
	/** The last four digits of the card used for the transaction, if applicable. Only included if enrichment is requested. */
	cardLastFourDigits?: string | null;
	/** how the transaction was assigned its category */
	categorizationMethod?: MercuryRetrievebooksjournalentryBooksCategorizerType | null;
	/** The name of the transaction counterparty (To/From), if available. Only included if enrichment is requested. */
	counterpartyName?: string | null;
	/** The unique id of the Banking custom category assigned to this transaction, if any. Only included if enrichment is requested. */
	customCategoryId?: string | null;
	/** The display name of the Banking custom category assigned to this transaction, if any. Only included if enrichment is requested. */
	customCategoryName?: string | null;
	/** the UTC datetime that the Transaction was created. */
	datetime?: MercuryRetrievebooksjournalentryUTCTime | null;
	/** an arbitrary string on the object, useful for displaying information to the user. Descriptions over 512 characters will be truncated. */
	description?: string | null;
	/** the TransactionMetadataId banking identifier for this transaction */
	externalMetadataId?: string | null;
	/** the unique identifier for this transaction */
	id?: string | null;
	/** the ID of the journal entry that the transaction's line entry is associated with. */
	journalEntryId?: string | null;
	/** the ID of the financial account ledger associated with the transaction. */
	ledgerId?: string | null;
	/** the ID of the line entry associated with the transaction */
	lineEntryId?: string | null;
	/** The merchant type (Mercury category) automatically assigned to the transaction, along with its display name and icon, if any. Only included if enrichment is requested. */
	merchantType?: MercuryRetrievebooksjournalentryMercuryCategoryWithDisplay | null;
	/** A note on the transaction set in Mercury Banking, if any. Only included if enrichment is requested. */
	note?: string | null;
	/** a list of IDs of all the line entries objects in the journal entry with the opposite debit/credit status. For example if the transaction's line entry is a debit this opposing line entries will be credit line entries. */
	opposingLineEntryIds?: Array<string> | null;
	/** whether the transaction is a non-business personal transaction. */
	personal?: boolean | null;
	/** indicates if the corresponding journal entry and line entries for the transaction have been created. */
	postedStatus?: MercuryRetrievebooksjournalentryBooksTransactionPostedStatus | null;
	/** indicates if the transaction has been reviewed. */
	reviewStatus?: MercuryRetrievebooksjournalentryBooksTransactionReviewStatus | null;
	/** the ID of the source account where the transaction is stored. */
	sourceAccountId?: string | null;
	/** The unique id of the team member associated with this transaction, if any. Only included if enrichment is requested. */
	teamMemberId?: string | null;
	/** The full name of the team member associated with this transaction, if any. Only included if enrichment is requested. */
	teamMemberName?: string | null;
	/** The kind of the Mercury Banking transaction, if available. Only included if enrichment is requested. */
	transactionMethodKind?: MercuryRetrievebooksjournalentryTransactionMethodKind | null;
};

/** An attachment on a Mercury transaction, including its ID, filename, and a signed download URL. */
export type MercuryRetrievebooksjournalentryBooksTransactionAttachment = {
	/** A presigned URL for downloading the attachment (valid for 1 hour). */
	downloadUrl?: string | null;
	/** The filename of the attachment. */
	fileName?: string | null;
	/** The unique identifier of the attachment. */
	id?: string | null;
};

export type MercuryRetrievebooksjournalentryBooksTransactionPostedStatus =
	string;

export type MercuryRetrievebooksjournalentryBooksTransactionReviewStatus =
	string;

/** Links a journal entry to the journal entry on the other side of a transfer between accounts (e.g. Stripe Payouts). Mercury automatically links these so the UI can surface the opposing journal entry. */
export type MercuryRetrievebooksjournalentryBooksTransfer = {
	/** The 'from' side of the transfer. */
	fromEntry?: MercuryRetrievebooksjournalentryBooksTransferEntry | null;
	/** The 'to' side of the transfer. */
	toEntry?: MercuryRetrievebooksjournalentryBooksTransferEntry | null;
};

/** One side of a transfer between accounts: a journal entry summary with its line entries, enough to render a linked-transfer row (amount, account, description, date) without a second request. */
export type MercuryRetrievebooksjournalentryBooksTransferEntry = {
	/** This side's Journal Entry datetime. */
	datetime?: MercuryRetrievebooksjournalentryUTCTime | null;
	/** This side's Journal Entry description. */
	description?: string | null;
	/** The id of this side's Journal Entry. */
	journalEntryId?: string | null;
	/** This side's Line Entries (used to derive the amount and source account). */
	lineEntries?: Array<MercuryRetrievebooksjournalentryBooksLineEntry> | null;
};

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryRetrievebooksjournalentryCustomerId = string;

export type MercuryRetrievebooksjournalentryDay = string;

/** A dollar amount */
export type MercuryRetrievebooksjournalentryDollar = number;

/** Response containing a single journal entry. */
export type MercuryRetrievebooksjournalentryGetBooksAPIJournalEntryResponse = {
	/** The requested journal entry */
	journalEntry?: MercuryRetrievebooksjournalentryBooksJournalEntry | null;
};

export type MercuryRetrievebooksjournalentryMercuryCategory = string;

/** Bundles a mercury category with a prettified display name and icon for clients. This type is intended to be used in API responses, to avoid needing clients to hardcode information like how categories' names and icons should be displayed. */
export type MercuryRetrievebooksjournalentryMercuryCategoryWithDisplay = {
	/** the canonical mercury category */
	category?: MercuryRetrievebooksjournalentryMercuryCategory | null;
	/** prettified display name for category */
	display?: string | null;
	/** corresponding icon type */
	icon?: MercuryRetrievebooksjournalentryStandardIcon | null;
};

export type MercuryRetrievebooksjournalentryStandardIcon = string;

export type MercuryRetrievebooksjournalentryTransactionMethodKind = string;

export type MercuryRetrievebooksjournalentryUTCTime = string;

/** Month and year the card expires. */
export type MercuryRevealcardpanCardExpiration = {
	/** Calendar month. */
	month?: number | null;
	/** Four-digit calendar year. */
	year?: number | null;
};

/** Sensitive card details returned by the card reveal endpoint: the card's full number, expiration, and CVC. */
export type MercuryRevealcardpanCardRevealResponse = {
	/** The card's full primary account number (PAN). */
	cardNumber?: string | null;
	/** The card's card verification code (CVC). */
	cvc?: string | null;
	/** Month and year the card expires. */
	expiration?: MercuryRevealcardpanCardExpiration | null;
};

/** Why one ledger in a bulk create, update, or delete failed. A failed item never fails the whole request; the other items still succeed or fail on their own. */
export type MercurySetbooksledgeropeningbalancesBooksAPILedgerWriteError = {
	/** Stable code for the failure. */
	code?: MercurySetbooksledgeropeningbalancesBooksAPILedgerWriteErrorCode | null;
	/** What went wrong and how to fix it, suitable to show to a user. */
	message?: string | null;
};

export type MercurySetbooksledgeropeningbalancesBooksAPILedgerWriteErrorCode =
	string;

/** The outcome of setting one requested opening balance: `error` is set exactly when `success` is false. */
export type MercurySetbooksledgeropeningbalancesBooksAPISetLedgerOpeningBalanceResult =
	{
		/** Why the opening balance was not set, when it wasn't. */
		error?: MercurySetbooksledgeropeningbalancesBooksAPILedgerWriteError | null;
		/** The ledger the requested opening balance was for. */
		ledgerId?: string | null;
		/** Whether the opening balance was set (or cleared). */
		success?: boolean | null;
	};

/** One result per requested opening balance, in request order. */
export type MercurySetbooksledgeropeningbalancesSetBooksAPILedgerOpeningBalancesResponse =
	{
		/** How many items in `results` failed, each with an `error`. Zero exactly when every item succeeded. `succeededCount` plus `failedCount` always equals the number of `results`. */
		failedCount?: number | null;
		/** One result per requested opening balance, in request order. A failed item does not fail the others. */
		results?: Array<MercurySetbooksledgeropeningbalancesBooksAPISetLedgerOpeningBalanceResult> | null;
		/** How many items in `results` succeeded. */
		succeededCount?: number | null;
	};

export type MercuryUnfreezecardCard = {
	/** The Mercury account this card is associated with. */
	accountId?: string | null;
	/** One entry per active budget linked to this card and cardholder. Empty under cardLimit, or when this response has no active budget for the cardholder. */
	budgets?: Array<MercuryUnfreezecardCardBudget> | null;
	/** Mercury spend-category locks applied to this card, in no particular order. Empty when the card has no category restrictions. */
	categoryLocks?: Array<MercuryUnfreezecardMercuryCategory> | null;
	/** Timestamp when the card was issued. */
	createdAt?: MercuryUnfreezecardUTCTime | null;
	/** Month and year the card expires. */
	expiration?: MercuryUnfreezecardCardExpiration | null;
	/** Unique identifier for the card. */
	id?: string | null;
	/** Whether the card is managed by the agentic spend-management agent. Only agent cards can have their full details revealed. */
	isAgentCard?: boolean | null;
	/** Whether the card closes automatically after its first approved purchase. A used single-use card reports a @singleUseConsumed@ status. */
	isSingleUse?: boolean | null;
	/** Whether the card is a debit or credit card. */
	kind?: MercuryUnfreezecardCardKind | null;
	/** Last four digits of the card's primary account number (PAN). */
	lastFour?: string | null;
	/** Merchant lock applied to this card. Present only when the card is locked to a single merchant; otherwise omitted. */
	merchantLock?: MercuryUnfreezecardMerchantInfo | null;
	/** Cardholder name printed on the card. */
	nameOnCard?: string | null;
	/** Optional user-assigned label for the card. */
	nickname?: string | null;
	/** Activation state of a physical card. Null for virtual cards. */
	physicalCardStatus?: MercuryUnfreezecardPhysicalCardStatus | null;
	/** Card-level spending controls. This is null when card-level limits are unavailable, including for credit cards governed by budgets. For debit cards, this includes the underlying card limits even when budgets govern purchase spending. In budget mode, the transaction limit does not gate purchases,… */
	spendLimit?: MercuryUnfreezecardSpendLimit | null;
	/** Whether card-level limits or budgets govern purchase spending. */
	spendLimitType?: MercuryUnfreezecardSpendLimitType | null;
	/** Current lifecycle state of the card. */
	status?: MercuryUnfreezecardCardStatus | null;
	/** Whether the card is virtual (digital-only) or physical (printed, supports ATM). */
	type?: MercuryUnfreezecardCardType | null;
	/** Timestamp of the last modification to the card or its settings. */
	updatedAt?: MercuryUnfreezecardUTCTime | null;
	/** Mercury User who owns the card. */
	userId?: string | null;
};

/** Current-cycle limits for one budget linked to this card and cardholder. */
export type MercuryUnfreezecardCardBudget = {
	/** The cardholder's spend limit for the current budget cycle, in cents. */
	amountCents?: number | null;
	/** Unique identifier for a budget */
	id?: string | null;
	/** Display name of the budget. */
	name?: string | null;
	/** Current-cycle limit minus recorded spend, clamped at zero, in cents. Authorization also uses cached allocations and in-flight holds, so its available amount may differ. */
	remainingAmountCents?: number | null;
};

/** Month and year the card expires. */
export type MercuryUnfreezecardCardExpiration = {
	/** Calendar month. */
	month?: number | null;
	/** Four-digit calendar year. */
	year?: number | null;
};

export type MercuryUnfreezecardCardKind = string;

export type MercuryUnfreezecardCardStatus = string;

export type MercuryUnfreezecardCardType = string;

export type MercuryUnfreezecardMerchantId = string;

/** Information about a merchant that can be used for spend controls like merchant locking. */
export type MercuryUnfreezecardMerchantInfo = {
	id?: MercuryUnfreezecardMerchantId | null;
	name?: string | null;
};

export type MercuryUnfreezecardMercuryCategory = string;

export type MercuryUnfreezecardPhysicalCardStatus = string;

/** Spending controls applied to a card */
export type MercuryUnfreezecardSpendLimit = {
	/** Maximum total spend allowed per interval, in cents. */
	amountCents?: number | null;
	/** Maximum ATM withdrawal allowed per interval, in cents. Null for virtual cards and credit cards. */
	atmAmountCents?: number | null;
	/** Rolling window the limit applies to. Has no effect on single-use cards, which close after their first approved purchase. */
	interval?: MercuryUnfreezecardSpendLimitInterval | null;
};

export type MercuryUnfreezecardSpendLimitInterval = string;

export type MercuryUnfreezecardSpendLimitType = string;

export type MercuryUnfreezecardUTCTime = string;

/** A bill (accounts payable) recorded in Books, with its lines and the payments applied to it. */
export type MercuryUpdatebooksbillBooksAPIBill = {
	/** The amount still owed after applied payments, in dollars. */
	amountRemaining?: MercuryUpdatebooksbillDollar | null;
	/** The status as shown to users, derived from `status`, the due date, and payments: also `overdue` (open and past due) and `partiallyPaid` (open with some payment applied). */
	displayStatus?: MercuryUpdatebooksbillBooksAccrualSourceDisplayStatus | null;
	/** The due date. Omitted when none is set. */
	dueDate?: MercuryUpdatebooksbillDay | null;
	/** The bill date. */
	effectiveDate?: MercuryUpdatebooksbillDay | null;
	/** The total of all lines, in dollars. */
	grossAmount?: MercuryUpdatebooksbillDollar | null;
	/** The identifier of the bill. */
	id?: string | null;
	/** The line items. */
	lines?: Array<MercuryUpdatebooksbillBooksAPIBillLine> | null;
	/** The bill's notes or memo. Omitted when it has none. */
	notes?: string | null;
	/** The payments applied. Empty when none. */
	paymentApplications?: Array<MercuryUpdatebooksbillBooksAPIBillPaymentApplication> | null;
	/** The bill number. Omitted when it has none. */
	referenceNumber?: string | null;
	/** The stored lifecycle status: `draft`, `open`, `processing`, `paid`, or `cancelled`. */
	status?: MercuryUpdatebooksbillBooksAccrualSourceStatus | null;
	/** The vendor the bill is owed to. Omitted when the bill has no vendor. */
	vendor?: MercuryUpdatebooksbillBooksAPIBillVendor | null;
};

/** A line item of a bill. */
export type MercuryUpdatebooksbillBooksAPIBillLine = {
	/** The line's amount, in dollars. */
	amount?: MercuryUpdatebooksbillDollar | null;
	/** The line's description. */
	description?: string | null;
	/** The identifier of the line. */
	id?: string | null;
	/** The identifier of the ledger (general ledger account) the line posts to, such as an expense ledger. */
	ledgerId?: string | null;
};

/** A payment applied to a bill: part or all of a journal entry line entry, such as a bank transaction's, matched against it. */
export type MercuryUpdatebooksbillBooksAPIBillPaymentApplication = {
	/** The amount of the line entry applied to this bill, in dollars. */
	amount?: MercuryUpdatebooksbillDollar | null;
	/** The identifier of the line entry applied as payment. */
	lineEntryId?: string | null;
};

/** The vendor a bill is owed to. The id is the Books counterparty id (never a Bill Pay recipient id); the name is inlined because there is no public counterparties endpoint yet, so a bare id would be unusable. */
export type MercuryUpdatebooksbillBooksAPIBillVendor = {
	/** The Books counterparty ID of the vendor. This is not a recipient ID. */
	id?: MercuryUpdatebooksbillBooksCounterpartyId | null;
	/** The vendor's name. When the counterparty is linked to a Bill Pay recipient, this is the recipient's current name; otherwise it falls back to the name snapshotted on the Books counterparty. */
	name?: string | null;
};

export type MercuryUpdatebooksbillBooksAccrualSourceDisplayStatus = string;

export type MercuryUpdatebooksbillBooksAccrualSourceStatus = string;

/** ID for this books counterparty */
export type MercuryUpdatebooksbillBooksCounterpartyId = string;

export type MercuryUpdatebooksbillDay = string;

/** A dollar amount */
export type MercuryUpdatebooksbillDollar = number;

/** An invoice (accounts receivable) recorded in Books, with its lines and the payments applied to it. */
export type MercuryUpdatebooksinvoiceBooksAPIInvoice = {
	/** The amount still owed after applied payments, in dollars. */
	amountRemaining?: MercuryUpdatebooksinvoiceDollar | null;
	/** The customer the invoice is billed to. Omitted when the invoice has no customer. */
	customer?: MercuryUpdatebooksinvoiceBooksAPIInvoiceCustomer | null;
	/** The status as shown to users, derived from `status`, the due date, and payments: also `overdue` (open and past due) and `partiallyPaid` (open with some payment applied). */
	displayStatus?: MercuryUpdatebooksinvoiceBooksAccrualSourceDisplayStatus | null;
	/** The due date. Omitted when none is set. */
	dueDate?: MercuryUpdatebooksinvoiceDay | null;
	/** The invoice date. */
	effectiveDate?: MercuryUpdatebooksinvoiceDay | null;
	/** The total of all lines, in dollars. */
	grossAmount?: MercuryUpdatebooksinvoiceDollar | null;
	/** The identifier of the invoice. */
	id?: string | null;
	/** The line items. */
	lines?: Array<MercuryUpdatebooksinvoiceBooksAPIInvoiceLine> | null;
	/** The invoice's internal note, not shown to the customer. Omitted when it has none. */
	notes?: string | null;
	/** The payments applied. Empty when none. */
	paymentApplications?: Array<MercuryUpdatebooksinvoiceBooksAPIInvoicePaymentApplication> | null;
	/** The invoice number, as shown in the Invoice number field of the Books invoice in Mercury (for example `INV-1042`). Omitted when it has none. */
	referenceNumber?: string | null;
	/** The stored lifecycle status: `draft`, `open`, `processing`, `paid`, or `cancelled`. */
	status?: MercuryUpdatebooksinvoiceBooksAccrualSourceStatus | null;
};

/** The customer an invoice is billed to. The id is a Mercury Invoicing customer id, the one the Invoicing customers API (`/ar/customers`) returns; the name is inlined so a caller needs no second lookup. */
export type MercuryUpdatebooksinvoiceBooksAPIInvoiceCustomer = {
	/** The Mercury Invoicing customer ID of the customer. */
	id?: MercuryUpdatebooksinvoiceCustomerId | null;
	/** The customer's current name in Mercury Invoicing, also for a customer that has since been deleted there. */
	name?: string | null;
};

/** A line item of an invoice. */
export type MercuryUpdatebooksinvoiceBooksAPIInvoiceLine = {
	/** The line's amount, in dollars. */
	amount?: MercuryUpdatebooksinvoiceDollar | null;
	/** The line's description. */
	description?: string | null;
	/** The identifier of the line. */
	id?: string | null;
	/** The identifier of the ledger account (general ledger, or GL, account) the line posts to, such as a revenue ledger. */
	ledgerId?: string | null;
};

/** A payment applied to an invoice: part or all of a journal entry line entry, such as a bank transaction's, matched against it. */
export type MercuryUpdatebooksinvoiceBooksAPIInvoicePaymentApplication = {
	/** The amount of the line entry applied to this invoice, in dollars. */
	amount?: MercuryUpdatebooksinvoiceDollar | null;
	/** The identifier of the line entry applied as payment. */
	lineEntryId?: string | null;
};

export type MercuryUpdatebooksinvoiceBooksAPIInvoiceSyncStatus = string;

/** An edit to an invoice synced with Mercury Invoicing that was saved there but has not synced to Books yet. Returned with HTTP 202. */
export type MercuryUpdatebooksinvoiceBooksAPIPendingInvoiceUpdate = {
	/** The ID of the edited invoice. */
	id?: string | null;
	/** What happened and when to read the invoice back. */
	message?: string | null;
	/** Always `pending`. An edit that has synced returns the updated invoice instead. */
	syncStatus?: MercuryUpdatebooksinvoiceBooksAPIInvoiceSyncStatus | null;
};

export type MercuryUpdatebooksinvoiceBooksAccrualSourceDisplayStatus = string;

export type MercuryUpdatebooksinvoiceBooksAccrualSourceStatus = string;

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryUpdatebooksinvoiceCustomerId = string;

export type MercuryUpdatebooksinvoiceDay = string;

/** A dollar amount */
export type MercuryUpdatebooksinvoiceDollar = number;

/** A general ledger in an organization's live chart of accounts. */
export type MercuryUpdatebooksledgersBooksAPILedger = {
	/** Whether the ledger has a natural debit or credit balance. */
	debitCredit?: MercuryUpdatebooksledgersBooksDebitCredit | null;
	/** Whether the ledger can be deleted now. A ledger can't be deleted if it is required, has line entries, is linked to a bank or card account, or has an integration (invoicing, commerce, or a linked Plaid account) mapped to it. `deleteBlockedReason` says which. */
	deletable?: boolean | null;
	/** Why the ledger can't be deleted. Absent when `deletable` is true. When several reasons apply, only one is given: `required` first, then `linkedSource` for a ledger fed by a Mercury account, since neither can be fixed. Fixing any other reason may reveal another. */
	deleteBlockedReason?: MercuryUpdatebooksledgersBooksAPILedgerDeleteBlockedReason | null;
	/** Whether line entries can be manually added to or removed from the ledger, for example by categorizing a transaction to it. False for ledgers whose activity a system controls, such as Mercury bank and card account ledgers and the accounts receivable and accounts payable required ledgers. */
	editable?: boolean | null;
	/** The real-world financial account represented by this ledger, if any. */
	financialAccountType?: MercuryUpdatebooksledgersBooksFinancialAccountType | null;
	/** The stable identifier for the ledger. */
	id?: string | null;
	/** Whether the ledger is a required ledger, which the accounting system needs to operate. Required ledgers can't be deleted, and only their `name`, `sortCode`, and `parentId` can be changed. */
	isRequired?: boolean | null;
	/** The ledger's display name. */
	name?: string | null;
	/** The ledger's opening balance in its natural direction (`debitCredit`): positive is a balance on the ledger's natural side, negative on the opposite side. Absent when the ledger has no opening balance. Returned by getBooksLedgers and getBooksLedger only; absent from the ledgers in create and… */
	openingBalance?: MercuryUpdatebooksledgersDollar | null;
	/** The identifier of the ledger's parent, if it is nested. */
	parentId?: string | null;
	/** The system function a required ledger fulfills, such as holding uncategorized inflows. Absent for ledgers that aren't required. */
	requiredLedgerPurpose?: MercuryUpdatebooksledgersBooksRequiredLedgerPurpose | null;
	/** The ledger/account number used for chart ordering and template mapping. */
	sortCode?: string | null;
	/** The ledger's more specific accounting classification. It must belong to the ledger's `type`: `asset`: `currentAssets`, `nonCurrentAssets`, `transfersBetweenAccounts`, `uncategorizedAssets`; `liability`: `currentLiabilities`, `nonCurrentLiabilities`; `equity`: `equity`, `retainedEarnings`;… */
	subType?: MercuryUpdatebooksledgersBooksLedgerSubType | null;
	/** The ledger's top-level accounting classification. A sub-ledger has the same type as the root of its hierarchy. */
	type?: MercuryUpdatebooksledgersBooksLedgerType | null;
};

export type MercuryUpdatebooksledgersBooksAPILedgerDeleteBlockedReason = string;

/** Why one ledger in a bulk create, update, or delete failed. A failed item never fails the whole request; the other items still succeed or fail on their own. */
export type MercuryUpdatebooksledgersBooksAPILedgerWriteError = {
	/** Stable code for the failure. */
	code?: MercuryUpdatebooksledgersBooksAPILedgerWriteErrorCode | null;
	/** What went wrong and how to fix it, suitable to show to a user. */
	message?: string | null;
};

export type MercuryUpdatebooksledgersBooksAPILedgerWriteErrorCode = string;

/** The outcome of updating one requested ledger: exactly one of `ledger` and `error` is set. */
export type MercuryUpdatebooksledgersBooksAPIUpdateLedgerResult = {
	/** Why the ledger was not updated, when it wasn't. */
	error?: MercuryUpdatebooksledgersBooksAPILedgerWriteError | null;
	/** The updated ledger, when it was updated. */
	ledger?: MercuryUpdatebooksledgersBooksAPILedger | null;
};

export type MercuryUpdatebooksledgersBooksDebitCredit = string;

export type MercuryUpdatebooksledgersBooksFinancialAccountType = string;

export type MercuryUpdatebooksledgersBooksLedgerSubType = string;

export type MercuryUpdatebooksledgersBooksLedgerType = string;

export type MercuryUpdatebooksledgersBooksRequiredLedgerPurpose = string;

/** A dollar amount */
export type MercuryUpdatebooksledgersDollar = number;

/** One result per requested ledger update, in request order. */
export type MercuryUpdatebooksledgersUpdateBooksAPILedgersResponse = {
	/** How many items in `results` failed, each with an `error`. Zero exactly when every item succeeded. `succeededCount` plus `failedCount` always equals the number of `results`. */
	failedCount?: number | null;
	/** One result per requested ledger update, in request order. A failed item does not fail the others. */
	results?: Array<MercuryUpdatebooksledgersBooksAPIUpdateLedgerResult> | null;
	/** How many items in `results` succeeded. */
	succeededCount?: number | null;
};

export type MercuryUpdatebudgetApiV1BudgetIdResponse = {
	id?: MercuryUpdatebudgetBudgetId | null;
};

/** ID for the budget */
export type MercuryUpdatebudgetBudgetId = string;

export type MercuryUpdatecardCard = {
	/** The Mercury account this card is associated with. */
	accountId?: string | null;
	/** One entry per active budget linked to this card and cardholder. Empty under cardLimit, or when this response has no active budget for the cardholder. */
	budgets?: Array<MercuryUpdatecardCardBudget> | null;
	/** Mercury spend-category locks applied to this card, in no particular order. Empty when the card has no category restrictions. */
	categoryLocks?: Array<MercuryUpdatecardMercuryCategory> | null;
	/** Timestamp when the card was issued. */
	createdAt?: MercuryUpdatecardUTCTime | null;
	/** Month and year the card expires. */
	expiration?: MercuryUpdatecardCardExpiration | null;
	/** Unique identifier for the card. */
	id?: string | null;
	/** Whether the card is managed by the agentic spend-management agent. Only agent cards can have their full details revealed. */
	isAgentCard?: boolean | null;
	/** Whether the card closes automatically after its first approved purchase. A used single-use card reports a @singleUseConsumed@ status. */
	isSingleUse?: boolean | null;
	/** Whether the card is a debit or credit card. */
	kind?: MercuryUpdatecardCardKind | null;
	/** Last four digits of the card's primary account number (PAN). */
	lastFour?: string | null;
	/** Merchant lock applied to this card. Present only when the card is locked to a single merchant; otherwise omitted. */
	merchantLock?: MercuryUpdatecardMerchantInfo | null;
	/** Cardholder name printed on the card. */
	nameOnCard?: string | null;
	/** Optional user-assigned label for the card. */
	nickname?: string | null;
	/** Activation state of a physical card. Null for virtual cards. */
	physicalCardStatus?: MercuryUpdatecardPhysicalCardStatus | null;
	/** Card-level spending controls. This is null when card-level limits are unavailable, including for credit cards governed by budgets. For debit cards, this includes the underlying card limits even when budgets govern purchase spending. In budget mode, the transaction limit does not gate purchases,… */
	spendLimit?: MercuryUpdatecardSpendLimit | null;
	/** Whether card-level limits or budgets govern purchase spending. */
	spendLimitType?: MercuryUpdatecardSpendLimitType | null;
	/** Current lifecycle state of the card. */
	status?: MercuryUpdatecardCardStatus | null;
	/** Whether the card is virtual (digital-only) or physical (printed, supports ATM). */
	type?: MercuryUpdatecardCardType | null;
	/** Timestamp of the last modification to the card or its settings. */
	updatedAt?: MercuryUpdatecardUTCTime | null;
	/** Mercury User who owns the card. */
	userId?: string | null;
};

/** Current-cycle limits for one budget linked to this card and cardholder. */
export type MercuryUpdatecardCardBudget = {
	/** The cardholder's spend limit for the current budget cycle, in cents. */
	amountCents?: number | null;
	/** Unique identifier for a budget */
	id?: string | null;
	/** Display name of the budget. */
	name?: string | null;
	/** Current-cycle limit minus recorded spend, clamped at zero, in cents. Authorization also uses cached allocations and in-flight holds, so its available amount may differ. */
	remainingAmountCents?: number | null;
};

/** Month and year the card expires. */
export type MercuryUpdatecardCardExpiration = {
	/** Calendar month. */
	month?: number | null;
	/** Four-digit calendar year. */
	year?: number | null;
};

export type MercuryUpdatecardCardKind = string;

export type MercuryUpdatecardCardStatus = string;

export type MercuryUpdatecardCardType = string;

export type MercuryUpdatecardMerchantId = string;

/** Information about a merchant that can be used for spend controls like merchant locking. */
export type MercuryUpdatecardMerchantInfo = {
	id?: MercuryUpdatecardMerchantId | null;
	name?: string | null;
};

export type MercuryUpdatecardMercuryCategory = string;

export type MercuryUpdatecardPhysicalCardStatus = string;

/** Spending controls applied to a card */
export type MercuryUpdatecardSpendLimit = {
	/** Maximum total spend allowed per interval, in cents. */
	amountCents?: number | null;
	/** Maximum ATM withdrawal allowed per interval, in cents. Null for virtual cards and credit cards. */
	atmAmountCents?: number | null;
	/** Rolling window the limit applies to. Has no effect on single-use cards, which close after their first approved purchase. */
	interval?: MercuryUpdatecardSpendLimitInterval | null;
};

export type MercuryUpdatecardSpendLimitInterval = string;

export type MercuryUpdatecardSpendLimitType = string;

export type MercuryUpdatecardUTCTime = string;

/** Customer address information for Accounts Receivable API */
export type MercuryUpdatecustomerApiV1ArCustomerAddress = {
	/** Primary street address line. */
	address1?: string | null;
	/** Secondary street address line (optional). */
	address2?: string | null;
	/** City name. */
	city?: string | null;
	/** Two-letter country code (ISO 3166-1 alpha-2). */
	country?: MercuryUpdatecustomerISO3166Alpha2 | null;
	/** Postal or ZIP code */
	postalCode?: string | null;
	/** State, province, or region. */
	region?: MercuryUpdatecustomerRegion | null;
};

/** Response data for Accounts Receivable customer API endpoints */
export type MercuryUpdatecustomerApiV1ArCustomerResponseData = {
	/** Address of customer. */
	address?: MercuryUpdatecustomerApiV1ArCustomerAddress | null;
	/** The time the customer was deleted, if it was deleted. */
	deletedAt?: MercuryUpdatecustomerUTCTime | null;
	/** Email of customer. */
	email?: MercuryUpdatecustomerEmail | null;
	/** ArCustomerId */
	id?: MercuryUpdatecustomerCustomerId | null;
	/** Name of customer. */
	name?: string | null;
};

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryUpdatecustomerCustomerId = string;

export type MercuryUpdatecustomerEmail = string;

export type MercuryUpdatecustomerISO3166Alpha2 = string;

export type MercuryUpdatecustomerRegion = string;

export type MercuryUpdatecustomerUTCTime = string;

/** The response type for an invoice in the api. */
export type MercuryUpdateinvoiceApiV1ArInvoiceResponse = {
	/** Whether or not the invoice can be paid via ach debit. */
	achDebitEnabled?: boolean | null;
	/** The total amount of the invoice line items plus taxes. */
	amount?: number | null;
	/** The time when the invoice was canceled. */
	canceledAt?: MercuryUpdateinvoiceUTCTime | null;
	/** Emails to be CCed on invoice notifications/reminders. */
	ccEmails?: Array<MercuryUpdateinvoiceEmail> | null;
	/** The timestamp when the invoice was created. */
	createdAt?: MercuryUpdateinvoiceUTCTime | null;
	/** Whether or not the invoice can be paid via credit card. Requires stripe to be setup for the Mercury account. */
	creditCardEnabled?: boolean | null;
	/** ISO 4217 currency code for the invoice (e.g. "USD", "EUR"). */
	currencyCode?: MercuryUpdateinvoiceCurrencyCode | null;
	/** Id of the customer the invoice was sent to. */
	customerId?: MercuryUpdateinvoiceCustomerId | null;
	/** The Mercury account where invoice payments will be deposited. Use the /api/v1/accounts endpoint to list your accounts and find the corresponding id. Only checking and savings accounts are supported. */
	destinationAccountId?: MercuryUpdateinvoiceTransactionPartyId | null;
	/** The due date the invoice should be paid by. */
	dueDate?: MercuryUpdateinvoiceDay | null;
	/** The ID of the invoice. */
	id?: MercuryUpdateinvoiceInvoiceId | null;
	/** Internal note for the invoice, visible by users in the mercury organization but not visible to payers. */
	internalNote?: string | null;
	/** The date of the invoice, set by the invoice creator and likely to be context specific to the type of transaction. i.e. it could be a date a service was performed, it does not need to be the date the invoice was created. */
	invoiceDate?: MercuryUpdateinvoiceDay | null;
	/** The payer facing invoice number/identifier. */
	invoiceNumber?: string | null;
	/** The line items for the invoice. */
	lineItems?: Array<MercuryUpdateinvoiceApiV1ArLineItemData> | null;
	/** Memo for the payer of the invoice. */
	payerMemo?: string | null;
	/** Purchase order number for the invoice if applicable. */
	poNumber?: string | null;
	/** The end date for the service period this invoice covers, if applicable. YYYY-MM-DD */
	servicePeriodEndDate?: MercuryUpdateinvoiceDay | null;
	/** The start date for the service period this invoice covers, if applicable. YYYY-MM-DD */
	servicePeriodStartDate?: MercuryUpdateinvoiceDay | null;
	/** Public slug for an invoice. Used to construct the pay page URL as well as the URL to retrieve the PDF of the invoice. */
	slug?: string | null;
	/** The status of the invoice. */
	status?: MercuryUpdateinvoicePaymentLinkStatus | null;
	/** The timestamp when the invoice was updated. */
	updatedAt?: MercuryUpdateinvoiceUTCTime | null;
	/** Whether or not the invoice payment instructions will show the real account and routing number for the destination account or use virtual account numbers instead. */
	useRealAccountNumber?: boolean | null;
};

/** Data for an invoice line item */
export type MercuryUpdateinvoiceApiV1ArLineItemData = {
	/** the name of the line item */
	name?: string | null;
	/** the id of the catalog product this line item is linked to, if any. Omit or set to null for a standalone line item. */
	productId?: MercuryUpdateinvoiceProductId | null;
	/** the quantity of this item */
	quantity?: number | null;
	/** the sales tax applied to this item */
	salesTaxRate?: number | null;
	/** the price of one unit of the item before sales tax */
	unitPrice?: number | null;
};

export type MercuryUpdateinvoiceCurrencyCode = string;

/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
export type MercuryUpdateinvoiceCustomerId = string;

export type MercuryUpdateinvoiceDay = string;

export type MercuryUpdateinvoiceEmail = string;

/** ID for the invoice. */
export type MercuryUpdateinvoiceInvoiceId = string;

export type MercuryUpdateinvoicePaymentLinkStatus = string;

/** The ID of an invoicing product. Use the /api/v1/ar/products endpoint to list your products. */
export type MercuryUpdateinvoiceProductId = string;

/** ID for a Mercury account. */
export type MercuryUpdateinvoiceTransactionPartyId = string;

export type MercuryUpdateinvoiceUTCTime = string;

export type MercuryUpdaterecipientAddress = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryUpdaterecipientISO3166Alpha2 | null;
	name?: string | null;
	postalCode?: string | null;
	region?: MercuryUpdaterecipientRegion | null;
};

export type MercuryUpdaterecipientAddressWithoutName = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryUpdaterecipientISO3166Alpha2 | null;
	postalCode?: string | null;
	region?: MercuryUpdaterecipientRegion | null;
};

export type MercuryUpdaterecipientCheckInfo = {
	address?: MercuryUpdaterecipientAddressWithoutName | null;
};

export type MercuryUpdaterecipientDomesticWireRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryUpdaterecipientAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryUpdaterecipientElectronicAccountType = string;

export type MercuryUpdaterecipientElectronicRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryUpdaterecipientAddressWithoutName | null;
	bankName?: string | null;
	electronicAccountType?: MercuryUpdaterecipientElectronicAccountType | null;
	routingNumber?: string | null;
};

export type MercuryUpdaterecipientEmail = string;

export type MercuryUpdaterecipientISO3166Alpha2 = string;

/** Extra data for Argentine recipients of international wires. Column requires it for ARS transfers to banks in Argentina. */
export type MercuryUpdaterecipientInternationalWireArgentinaSpecificData = {
	/** The 11-digit CUIL of an individual recipient, or CUIT of a business recipient. */
	legalId?: string | null;
};

export type MercuryUpdaterecipientInternationalWireAustraliaSpecificData = {
	bsbCode?: string | null;
};

export type MercuryUpdaterecipientInternationalWireBrazilSpecificData = {
	legalId?: string | null;
};

export type MercuryUpdaterecipientInternationalWireCanadaSpecificData = {
	bankCode?: string | null;
	transitNumber?: string | null;
};

export type MercuryUpdaterecipientInternationalWireChileSpecificData = {
	legalId?: string | null;
};

export type MercuryUpdaterecipientInternationalWireColombiaSpecificData = {
	legalId?: string | null;
};

export type MercuryUpdaterecipientInternationalWireCorrespondentInfo = {
	bankName?: string | null;
	routingNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryUpdaterecipientInternationalWireCountrySpecificData = {
	/** The recipient's legal ID, which Column requires for ARS wires to Argentine banks. */
	argentina?: MercuryUpdaterecipientInternationalWireArgentinaSpecificData | null;
	australia?: MercuryUpdaterecipientInternationalWireAustraliaSpecificData | null;
	brazil?: MercuryUpdaterecipientInternationalWireBrazilSpecificData | null;
	canada?: MercuryUpdaterecipientInternationalWireCanadaSpecificData | null;
	chile?: MercuryUpdaterecipientInternationalWireChileSpecificData | null;
	colombia?: MercuryUpdaterecipientInternationalWireColombiaSpecificData | null;
	dominicanRepublic?: MercuryUpdaterecipientInternationalWireDominicanRepublicSpecificData | null;
	honduras?: MercuryUpdaterecipientInternationalWireHondurasSpecificData | null;
	india?: MercuryUpdaterecipientInternationalWireIndiaSpecificData | null;
	/** The recipient bank's bank and branch code, which Column requires for IDR wires to Indonesian banks. */
	indonesia?: MercuryUpdaterecipientInternationalWireIndonesiaSpecificData | null;
	kazakhstan?: MercuryUpdaterecipientInternationalWireKazakhstanSpecificData | null;
	pakistan?: MercuryUpdaterecipientInternationalWirePakistanSpecificData | null;
	paraguay?: MercuryUpdaterecipientInternationalWireParaguaySpecificData | null;
	philippines?: MercuryUpdaterecipientInternationalWirePhilippinesSpecificData | null;
	russia?: MercuryUpdaterecipientInternationalWireRussiaSpecificData | null;
	southAfrica?: MercuryUpdaterecipientInternationalWireSouthAfricaSpecificData | null;
};

export type MercuryUpdaterecipientInternationalWireDominicanRepublicSpecificData =
	{
		accountType?: MercuryUpdaterecipientSwiftBankAccountType | null;
		legalId?: string | null;
	};

export type MercuryUpdaterecipientInternationalWireHondurasSpecificData = {
	accountType?: MercuryUpdaterecipientSwiftBankAccountType | null;
	legalId?: string | null;
};

export type MercuryUpdaterecipientInternationalWireIndiaSpecificData = {
	ifscCode?: string | null;
};

/** Extra data for Indonesian recipients of international wires. Column requires it for IDR transfers to banks in Indonesia. */
export type MercuryUpdaterecipientInternationalWireIndonesiaSpecificData = {
	/** The recipient bank's 3-digit bank code followed by its 4-digit branch code. */
	bankCode?: string | null;
};

export type MercuryUpdaterecipientInternationalWireKazakhstanSpecificData = {
	legalId?: string | null;
};

export type MercuryUpdaterecipientInternationalWirePakistanSpecificData = {
	legalId?: string | null;
	legalIdType?: MercuryUpdaterecipientPakistaniLegalIdType | null;
};

export type MercuryUpdaterecipientInternationalWireParaguaySpecificData = {
	legalId?: string | null;
};

export type MercuryUpdaterecipientInternationalWirePhilippinesSpecificData = {
	routingNumber?: string | null;
};

export type MercuryUpdaterecipientInternationalWireRoutingInfo = {
	address?: MercuryUpdaterecipientAddressWithoutName | null;
	bankDetails?: MercuryUpdaterecipientSwiftCodeData | null;
	correspondentInfo?: MercuryUpdaterecipientInternationalWireCorrespondentInfo | null;
	countrySpecific?: MercuryUpdaterecipientInternationalWireCountrySpecificData | null;
	emailAddress?: string | null;
	iban?: string | null;
	phoneNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryUpdaterecipientInternationalWireRussiaSpecificData = {
	inn?: string | null;
};

export type MercuryUpdaterecipientInternationalWireSouthAfricaSpecificData = {
	branchCode?: string | null;
};

export type MercuryUpdaterecipientPakistaniLegalIdType = string;

export type MercuryUpdaterecipientPaymentMethod = string;

export type MercuryUpdaterecipientRealTimePaymentRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryUpdaterecipientAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryUpdaterecipientRecipientAttachment = {
	/** Name of the uploaded file */
	fileName?: string | null;
	/** The tax form type (W-9 for US persons, W-8BEN for foreign individuals, W-8BEN-E for foreign entities) */
	formType?: MercuryUpdaterecipientTaxFormType | null;
	/** Timestamp when the attachment was uploaded */
	uploadedAt?: MercuryUpdaterecipientUTCTime | null;
	/** Presigned URL to download the attachment (valid for 12 hours) */
	url?: string | null;
};

export type MercuryUpdaterecipientRecipientInfo = {
	address?: MercuryUpdaterecipientAddress | null;
	attachments?: Array<MercuryUpdaterecipientRecipientAttachment> | null;
	checkInfo?: MercuryUpdaterecipientCheckInfo | null;
	contactEmail?: MercuryUpdaterecipientEmail | null;
	dateLastPaid?: MercuryUpdaterecipientUTCTime | null;
	defaultAddress?: MercuryUpdaterecipientAddressWithoutName | null;
	defaultPaymentMethod?: MercuryUpdaterecipientPaymentMethod | null;
	domesticWireRoutingInfo?: MercuryUpdaterecipientDomesticWireRoutingInfo | null;
	electronicRoutingInfo?: MercuryUpdaterecipientElectronicRoutingInfo | null;
	emails?: Array<MercuryUpdaterecipientEmail> | null;
	id?: MercuryUpdaterecipientTransactionPartyId | null;
	internationalWireRoutingInfo?: MercuryUpdaterecipientInternationalWireRoutingInfo | null;
	inviteId?: MercuryUpdaterecipientSlug | null;
	isBusiness?: boolean | null;
	name?: string | null;
	nickname?: string | null;
	realTimePaymentRoutingInfo?: MercuryUpdaterecipientRealTimePaymentRoutingInfo | null;
	status?: MercuryUpdaterecipientRecipientStatus | null;
};

export type MercuryUpdaterecipientRecipientStatus = string;

export type MercuryUpdaterecipientRegion = string;

export type MercuryUpdaterecipientSlug = string;

export type MercuryUpdaterecipientSwiftBankAccountType = string;

export type MercuryUpdaterecipientSwiftCodeData = {
	bankCityState?: string | null;
	bankCountry?: MercuryUpdaterecipientISO3166Alpha2 | null;
	bankName?: string | null;
};

export type MercuryUpdaterecipientTaxFormType = string;

/** ID for a Mercury account. */
export type MercuryUpdaterecipientTransactionPartyId = string;

export type MercuryUpdaterecipientUTCTime = string;

/** The stable id of a freshly created reimbursement; GET it for the full view. */
export type MercuryUpdatereimbursementApiV1CreateReimbursementResponse = {
	id?: MercuryUpdatereimbursementExpenseId | null;
};

/** ID for the expense */
export type MercuryUpdatereimbursementExpenseId = string;

export type MercuryUpdatetransactionAccountingSyncStatus = string;

export type MercuryUpdatetransactionAddressData = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	postalCode?: string | null;
	state?: MercuryUpdatetransactionUSState | null;
};

export type MercuryUpdatetransactionAddressWithoutName = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	country?: MercuryUpdatetransactionISO3166Alpha2 | null;
	postalCode?: string | null;
	region?: MercuryUpdatetransactionRegion | null;
};

/** ID for the attachment. */
export type MercuryUpdatetransactionAttachmentId = string;

/** Represents an expense category for transaction classification. */
export type MercuryUpdatetransactionCategoryData = {
	/** The ID of the category */
	id?: MercuryUpdatetransactionCategoryId | null;
	/** The name of the category */
	name?: string | null;
	/** Whether this category is applicable to card transactions */
	visibleForCardSpend?: boolean | null;
	/** Whether this category is applicable to all other transaction kinds */
	visibleForOther?: boolean | null;
	/** Whether this category is applicable to expense reimbursement transactions */
	visibleForReimbursements?: boolean | null;
};

/** ID for the category */
export type MercuryUpdatetransactionCategoryId = string;

export type MercuryUpdatetransactionCreditCardId = string;

export type MercuryUpdatetransactionCreditCardInfo = {
	email?: string | null;
	/** Superseded by the flat `transaction.cardId`, which identifies the card on any card payment or refund without branching on debit vs credit. Retained for backwards compatibility; a formal (OpenAPI-level) deprecation will follow in a separate change. */
	id?: MercuryUpdatetransactionCreditCardId | null;
	paymentMethod?: string | null;
};

export type MercuryUpdatetransactionCurrencyCode = string;

export type MercuryUpdatetransactionCurrencyExchangeInfo = {
	convertedFromAmount?: number | null;
	convertedFromCurrency?: MercuryUpdatetransactionCurrencyCode | null;
	convertedToAmount?: number | null;
	convertedToCurrency?: MercuryUpdatetransactionCurrencyCode | null;
	/** Exchange rate goes from "from currency" to "to currency" (ie from currency * exchange rate = to currency) */
	exchangeRate?: number | null;
	feeAmount?: number | null;
	feePercentage?: number | null;
	feeTransactionId?: MercuryUpdatetransactionTransactionMetadataId | null;
};

export type MercuryUpdatetransactionDebitCardId = string;

export type MercuryUpdatetransactionDebitCardInfo = {
	/** Superseded by the flat `transaction.cardId`, which identifies the card on any card payment or refund without branching on debit vs credit. Retained for backwards compatibility; a formal (OpenAPI-level) deprecation will follow in a separate change. */
	id?: MercuryUpdatetransactionDebitCardId | null;
};

export type MercuryUpdatetransactionDomesticWireRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryUpdatetransactionAddressWithoutName | null;
	bankName?: string | null;
	routingNumber?: string | null;
};

export type MercuryUpdatetransactionElectronicAccountType = string;

export type MercuryUpdatetransactionElectronicRoutingInfo = {
	accountNumber?: string | null;
	address?: MercuryUpdatetransactionAddressWithoutName | null;
	bankName?: string | null;
	electronicAccountType?: MercuryUpdatetransactionElectronicAccountType | null;
	routingNumber?: string | null;
};

/** A GL code allocation on a transaction — a GL code name paired with the amount allocated to it. When a transaction is fully categorized, the amounts across all allocations sum to the transaction total. */
export type MercuryUpdatetransactionGlAllocation = {
	/** The amount allocated to this GL code */
	amount?: number | null;
	/** The name of the class from the connected accounting integration, if assigned */
	className?: string | null;
	/** The name of the department from the connected accounting integration, if assigned */
	departmentName?: string | null;
	/** Optional user-provided description for this allocation */
	description?: string | null;
	/** The name of the GL code from the connected accounting integration */
	glCodeName?: string | null;
};

export type MercuryUpdatetransactionISO3166Alpha2 = string;

/** Extra data for Argentine recipients of international wires. Column requires it for ARS transfers to banks in Argentina. */
export type MercuryUpdatetransactionInternationalWireArgentinaSpecificData = {
	/** The 11-digit CUIL of an individual recipient, or CUIT of a business recipient. */
	legalId?: string | null;
};

export type MercuryUpdatetransactionInternationalWireAustraliaSpecificData = {
	bsbCode?: string | null;
};

export type MercuryUpdatetransactionInternationalWireBrazilSpecificData = {
	legalId?: string | null;
};

export type MercuryUpdatetransactionInternationalWireCanadaSpecificData = {
	bankCode?: string | null;
	transitNumber?: string | null;
};

export type MercuryUpdatetransactionInternationalWireChileSpecificData = {
	legalId?: string | null;
};

export type MercuryUpdatetransactionInternationalWireColombiaSpecificData = {
	legalId?: string | null;
};

export type MercuryUpdatetransactionInternationalWireCorrespondentInfo = {
	bankName?: string | null;
	routingNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryUpdatetransactionInternationalWireCountrySpecificData = {
	/** The recipient's legal ID, which Column requires for ARS wires to Argentine banks. */
	argentina?: MercuryUpdatetransactionInternationalWireArgentinaSpecificData | null;
	australia?: MercuryUpdatetransactionInternationalWireAustraliaSpecificData | null;
	brazil?: MercuryUpdatetransactionInternationalWireBrazilSpecificData | null;
	canada?: MercuryUpdatetransactionInternationalWireCanadaSpecificData | null;
	chile?: MercuryUpdatetransactionInternationalWireChileSpecificData | null;
	colombia?: MercuryUpdatetransactionInternationalWireColombiaSpecificData | null;
	dominicanRepublic?: MercuryUpdatetransactionInternationalWireDominicanRepublicSpecificData | null;
	honduras?: MercuryUpdatetransactionInternationalWireHondurasSpecificData | null;
	india?: MercuryUpdatetransactionInternationalWireIndiaSpecificData | null;
	/** The recipient bank's bank and branch code, which Column requires for IDR wires to Indonesian banks. */
	indonesia?: MercuryUpdatetransactionInternationalWireIndonesiaSpecificData | null;
	kazakhstan?: MercuryUpdatetransactionInternationalWireKazakhstanSpecificData | null;
	pakistan?: MercuryUpdatetransactionInternationalWirePakistanSpecificData | null;
	paraguay?: MercuryUpdatetransactionInternationalWireParaguaySpecificData | null;
	philippines?: MercuryUpdatetransactionInternationalWirePhilippinesSpecificData | null;
	russia?: MercuryUpdatetransactionInternationalWireRussiaSpecificData | null;
	southAfrica?: MercuryUpdatetransactionInternationalWireSouthAfricaSpecificData | null;
};

export type MercuryUpdatetransactionInternationalWireDominicanRepublicSpecificData =
	{
		accountType?: MercuryUpdatetransactionSwiftBankAccountType | null;
		legalId?: string | null;
	};

export type MercuryUpdatetransactionInternationalWireHondurasSpecificData = {
	accountType?: MercuryUpdatetransactionSwiftBankAccountType | null;
	legalId?: string | null;
};

export type MercuryUpdatetransactionInternationalWireIndiaSpecificData = {
	ifscCode?: string | null;
};

/** Extra data for Indonesian recipients of international wires. Column requires it for IDR transfers to banks in Indonesia. */
export type MercuryUpdatetransactionInternationalWireIndonesiaSpecificData = {
	/** The recipient bank's 3-digit bank code followed by its 4-digit branch code. */
	bankCode?: string | null;
};

export type MercuryUpdatetransactionInternationalWireKazakhstanSpecificData = {
	legalId?: string | null;
};

export type MercuryUpdatetransactionInternationalWirePakistanSpecificData = {
	legalId?: string | null;
	legalIdType?: MercuryUpdatetransactionPakistaniLegalIdType | null;
};

export type MercuryUpdatetransactionInternationalWireParaguaySpecificData = {
	legalId?: string | null;
};

export type MercuryUpdatetransactionInternationalWirePhilippinesSpecificData = {
	routingNumber?: string | null;
};

export type MercuryUpdatetransactionInternationalWireRoutingInfo = {
	address?: MercuryUpdatetransactionAddressWithoutName | null;
	bankDetails?: MercuryUpdatetransactionSwiftCodeData | null;
	correspondentInfo?: MercuryUpdatetransactionInternationalWireCorrespondentInfo | null;
	countrySpecific?: MercuryUpdatetransactionInternationalWireCountrySpecificData | null;
	emailAddress?: string | null;
	iban?: string | null;
	phoneNumber?: string | null;
	swiftCode?: string | null;
};

export type MercuryUpdatetransactionInternationalWireRussiaSpecificData = {
	inn?: string | null;
};

export type MercuryUpdatetransactionInternationalWireSouthAfricaSpecificData = {
	branchCode?: string | null;
};

/** Merchant information for card transactions */
export type MercuryUpdatetransactionMerchantData = {
	/** The transaction amount in the smallest unit of the merchant's currency (e.g., cents for USD/EUR, yen for JPY, fils for BHD). For debits this is negative, for credits positive. Use 'merchantCurrency' to determine the appropriate decimal scaling: most currencies use 2 decimal places (divide by… */
	amount?: number | null;
	/** Mercury category for the merchant (e.g., "Restaurants", "Software") */
	category?: MercuryUpdatetransactionMercuryCategory | null;
	/** 4-digit merchant category code (MCC) for card transactions */
	categoryCode?: string | null;
	/** ISO 4217 currency code of the merchant's currency (e.g., "EUR", "GBP", "JPY"). Nothing if not available. */
	currency?: MercuryUpdatetransactionCurrencyCode | null;
	/** Merchant ID for card transactions */
	id?: string | null;
};

export type MercuryUpdatetransactionMercuryCategory = string;

/** ID for the credit statement period */
export type MercuryUpdatetransactionMercuryCreditAccountStatementPeriodId =
	string;

export type MercuryUpdatetransactionPakistaniLegalIdType = string;

export type MercuryUpdatetransactionRegion = string;

/** A Public API version of RelatedTransactionData. */
export type MercuryUpdatetransactionRelatedTransactionData = {
	accountId?: MercuryUpdatetransactionTransactionPartyId | null;
	amount?: number | null;
	id?: MercuryUpdatetransactionTransactionMetadataId | null;
	relationKind?: MercuryUpdatetransactionTransactionRelationKind | null;
};

export type MercuryUpdatetransactionSwiftBankAccountType = string;

export type MercuryUpdatetransactionSwiftCodeData = {
	bankCityState?: string | null;
	bankCountry?: MercuryUpdatetransactionISO3166Alpha2 | null;
	bankName?: string | null;
};

export type MercuryUpdatetransactionTransaction = {
	/** The external-facing account identifier for the Mercury account that owns this transaction */
	accountId?: MercuryUpdatetransactionTransactionPartyId | null;
	/** Review and sync status of this transaction for the connected accounting integration (e.g. QuickBooks, Xero, NetSuite). A transaction with no accounting activity is pending with no timestamps. Null if the caller is not authorized to read accounting status, if the organization has no active… */
	accountingStatus?: MercuryUpdatetransactionTransactionAccountingStatus | null;
	amount?: number | null;
	attachments?: Array<MercuryUpdatetransactionTransactionAttachment> | null;
	bankDescription?: string | null;
	/** Id of the card behind this transaction, present on card payments and refunds (debit or credit); null otherwise, including for card-related fee transactions. Fetch the card's details (kind, cardholder, last four, etc.) via the Cards API (`GET /cards/{cardId}`). Supersedes the kind-specific… */
	cardId?: string | null;
	categoryData?: MercuryUpdatetransactionCategoryData | null;
	/** Present for check deposits and mailed checks; Nothing otherwise. */
	checkNumber?: string | null;
	compliantWithReceiptPolicy?: boolean | null;
	counterpartyId?: MercuryUpdatetransactionTransactionPartyId | null;
	counterpartyName?: string | null;
	counterpartyNickname?: string | null;
	createdAt?: MercuryUpdatetransactionUTCTime | null;
	creditAccountPeriodId?: MercuryUpdatetransactionMercuryCreditAccountStatementPeriodId | null;
	currencyExchangeInfo?: MercuryUpdatetransactionCurrencyExchangeInfo | null;
	dashboardLink?: string | null;
	details?: MercuryUpdatetransactionTransactionMethodData | null;
	estimatedDeliveryDate?: MercuryUpdatetransactionUTCTime | null;
	externalMemo?: string | null;
	failedAt?: MercuryUpdatetransactionUTCTime | null;
	feeId?: MercuryUpdatetransactionTransactionMetadataId | null;
	/** Deprecated: use transactionGlAllocations instead. This field does not reflect GL codes assigned via Mercury auto-categorization rules. Preserved for backwards compatibility. */
	generalLedgerCodeName?: string | null;
	/** GL code allocations assigned to this transaction via a connected accounting software integration (e.g. QuickBooks, Xero, NetSuite). Each allocation has a GL code name and the amount allocated to it; amounts sum to the transaction total when the transaction is fully categorized. Empty if no GL… */
	glAllocations?: Array<MercuryUpdatetransactionGlAllocation> | null;
	hasGeneratedReceipt?: boolean | null;
	id?: MercuryUpdatetransactionTransactionMetadataId | null;
	kind?: MercuryUpdatetransactionTransactionKind | null;
	/** Merchant information for card transactions, including the merchant category code (MCC), merchant ID, Mercury category, and for international transactions, the amount and currency in the merchant's local currency. Nothing for non-card transactions. */
	merchant?: MercuryUpdatetransactionMerchantData | null;
	mercuryCategory?: MercuryUpdatetransactionMercuryCategory | null;
	note?: string | null;
	postedAt?: MercuryUpdatetransactionUTCTime | null;
	reasonForFailure?: string | null;
	relatedTransactions?: Array<MercuryUpdatetransactionRelatedTransactionData> | null;
	requestId?: string | null;
	status?: MercuryUpdatetransactionTransactionStatus | null;
	/** Present for transactions that have tracking numbers (e.g., RTP, ACH, wires); Nothing otherwise. */
	trackingNumber?: string | null;
};

/** A transaction's accounting review and sync status, for the accounting integration connected to the organization (e.g. QuickBooks, Xero, NetSuite). */
export type MercuryUpdatetransactionTransactionAccountingStatus = {
	/** When the sync of the transaction to the accounting integration failed. Null if it has not failed. */
	erroredAt?: MercuryUpdatetransactionUTCTime | null;
	/** When the transaction was excluded from accounting sync. Null if it is not excluded. */
	excludedAt?: MercuryUpdatetransactionUTCTime | null;
	/** When the transaction was last marked as reviewed. Null if it has not been reviewed. */
	reviewedAt?: MercuryUpdatetransactionUTCTime | null;
	/** Current review and sync status of the transaction. pending: not reviewed or synced yet, including transactions with no accounting activity. reviewed: marked as reviewed and ready to sync. syncing: a sync has started but not finished. synced: synced successfully. errored: the sync failed.… */
	status?: MercuryUpdatetransactionAccountingSyncStatus | null;
	/** When a sync of the transaction to the accounting integration was started. This is the start of the sync, not its completion (see syncedAt). Null if no sync has been started. */
	syncStartedAt?: MercuryUpdatetransactionUTCTime | null;
	/** When the transaction finished syncing to the accounting integration successfully. Null if it has not finished syncing. */
	syncedAt?: MercuryUpdatetransactionUTCTime | null;
};

export type MercuryUpdatetransactionTransactionAttachment = {
	attachmentType?: MercuryUpdatetransactionTransactionAttachmentType | null;
	fileName?: string | null;
	/** The attachment's ID, the same `attachmentId` the upload endpoint returns. Null for `checkImage` attachments. */
	id?: MercuryUpdatetransactionAttachmentId | null;
	url?: string | null;
};

export type MercuryUpdatetransactionTransactionAttachmentType = string;

export type MercuryUpdatetransactionTransactionKind = string;

/** ID for this transaction */
export type MercuryUpdatetransactionTransactionMetadataId = string;

export type MercuryUpdatetransactionTransactionMethodData = {
	address?: MercuryUpdatetransactionAddressData | null;
	creditCardInfo?: MercuryUpdatetransactionCreditCardInfo | null;
	debitCardInfo?: MercuryUpdatetransactionDebitCardInfo | null;
	domesticWireRoutingInfo?: MercuryUpdatetransactionDomesticWireRoutingInfo | null;
	electronicRoutingInfo?: MercuryUpdatetransactionElectronicRoutingInfo | null;
	internationalWireRoutingInfo?: MercuryUpdatetransactionInternationalWireRoutingInfo | null;
};

/** ID for a Mercury account. */
export type MercuryUpdatetransactionTransactionPartyId = string;

export type MercuryUpdatetransactionTransactionRelationKind = string;

export type MercuryUpdatetransactionTransactionStatus = string;

export type MercuryUpdatetransactionUSState = string;

export type MercuryUpdatetransactionUTCTime = string;

/** ID for the webhook */
export type MercuryUpdatewebhookApiWebhookEndpointId = string;

/** Webhook configuration details */
export type MercuryUpdatewebhookApiWebhookResponse = {
	/** When the webhook was created */
	createdAt?: MercuryUpdatewebhookUTCTime | null;
	/** Optional array of event types this webhook is subscribed to. Nothing means all events. */
	eventTypes?: Array<MercuryUpdatewebhookWebhookEventType> | null;
	/** Optional array of resource field paths to filter events by. Nothing means no filtering. */
	filterPaths?: Array<MercuryUpdatewebhookResourceField> | null;
	/** Unique identifier for the webhook endpoint */
	id?: MercuryUpdatewebhookApiWebhookEndpointId | null;
	/** Webhook signing secret. Only returned on creation (POST), not on GET or UPDATE operations. */
	secret?: string | null;
	/** Current status of the webhook (active, paused, or disabled) */
	status?: MercuryUpdatewebhookApiWebhookStatus | null;
	/** When the webhook was last updated */
	updatedAt?: MercuryUpdatewebhookUTCTime | null;
	/** The URL that will receive webhook POST requests */
	url?: string | null;
};

/** The status of the webhook endpoint. 'active': delivering events normally. 'paused': paused by the user. 'disabled': automatically disabled by the system due to consecutive delivery failures. A disabled webhook can be reactivated by updating its status to 'active'. */
export type MercuryUpdatewebhookApiWebhookStatus = string;

export type MercuryUpdatewebhookResourceField = string;

export type MercuryUpdatewebhookUTCTime = string;

export type MercuryUpdatewebhookWebhookEventType = string;

export type MercuryOperationInputs = {
	'account.getTransaction': {
		/** ID for a Mercury account. */
		accountId: string;
		/** ID for this transaction */
		transactionId: string;
	};
	'account.listCards': {
		/** ID for a Mercury account. */
		accountId: string;
	};
	'account.listStatements': {
		/** ID for a Mercury account. */
		accountId: string;
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'desc' */
		order?: 'asc' | 'desc';
		/** The ID of the statement to start the page after (exclusive). When provided, results will begin with the statement immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the statement to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Filter statements where the period start date is on or after this date. Format: YYYY-MM-DD */
		start?: string;
		/** Filter statements where the period start date is on or before this date. If the date is in the future, defaults to the current date. Format: YYYY-MM-DD */
		end?: string;
	};
	'account.listTransactions': {
		/** ID for a Mercury account. */
		accountId: string;
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** Earliest date to filter transactions. If not provided, defaults to 30 days before the current date. Format: YYYY-MM-DD or ISO 8601 string */
		start?: string;
		/** Latest date to filter transactions. If not provided, defaults to the current date. Format: YYYY-MM-DD or ISO 8601 string */
		end?: string;
		/** Search term to filter transactions by description, note, recipient memo, or counterparty name */
		search?: string;
		status?:
			| 'pending'
			| 'sent'
			| 'cancelled'
			| 'failed'
			| 'reversed'
			| 'blocked';
		/** Number of results to skip for pagination */
		offset?: number;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'desc' */
		order?: 'asc' | 'desc';
		/** ID returned from /account/:id/request-send-money */
		requestId?: string;
		/** Name of mercuryCategory you want to filter on. Merchant Type in the UI. */
		mercuryCategory?: string;
		/** UUID of a custom category. Can be returned from /categories endpoint. */
		categoryId?: string;
	};
	'accounts.list': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
		/** The ID of the account to start the page after (exclusive). When provided, results will begin with the account immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the account to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
	};
	'ar.getAttachments': {
		/** ID for the attachment. */
		attachmentId: string;
	};
	'ar.getCustomers': {
		/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
		customerId: string;
	};
	'ar.getInvoices': {
		/** ID for the invoice. */
		invoiceId: string;
	};
	'ar.listCustomers': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the customer to start the page after (exclusive). When provided, results will begin with the customer immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the customer to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'ar.listInvoices': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
		/** The ID of the invoice to start the page after (exclusive). When provided, results will begin with the invoice immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the invoice to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
	};
	'ar.listInvoicesAttachments': {
		/** ID for the invoice. */
		invoiceId: string;
	};
	'ar.listInvoicesPayments': {
		/** ID for the invoice. */
		invoiceId: string;
	};
	'ar.listInvoicesPdf': {
		/** ID for the invoice. */
		invoiceId: string;
	};
	'ar.listProducts': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the product to start the page after (exclusive). When provided, results will begin with the product immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the product to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'autoTransferRules.list': {
		/** ID for a Mercury account. */
		accountId?: string;
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the auto-transfer rule to start the page after (exclusive). When provided, results will begin with the auto-transfer rule immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the auto-transfer rule to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'books.createBills': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		'idempotency-key'?: string;
		/** Date the bill is due. */
		dueDate: MercuryCreatebooksbillDayInput;
		/** Effective date of the bill (e.g. the bill date). */
		effectiveDate: MercuryCreatebooksbillDayInput;
		/** Line items for the bill. At least one is required. */
		lines: Array<MercuryCreatebooksbillCreateBooksAPIBillLineInput>;
		/** Optional notes or memo for the bill. */
		notes?: string | null;
		/** Human-readable reference number (e.g. the vendor's bill number). Optional; an omitted, null, empty, or whitespace-only value is treated as absent, and leading and trailing whitespace is stripped. */
		referenceNumber?: string;
		/** The vendor the bill is owed to. To find vendor IDs, use getBooksVendors: pass its `counterpartyId` when set, and otherwise its `recipientId`, the Books recipient ID (not the `id` from getRecipients). */
		vendor: MercuryCreatebooksbillCreateBooksAPIBillVendorInput;
	};
	'books.createCloses': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** The last day to close the books through, as `YYYY-MM-DD`. It must be today or earlier (UTC) and after the latest close date. When the books have never been closed, it must be on or after the day the books' entries start. */
		closeDate: MercuryCreatebookscloseDayInput;
	};
	'books.createInvoices': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		'idempotency-key'?: string;
		/** The customer to bill (the Customer field of the form): a Mercury Invoicing customer ID of this organization, from the Mercury Invoicing customers API (`/ar/customers`). */
		customer: MercuryCreatebooksinvoiceCustomerIdInput;
		/** The due date (the Due date field of the form), YYYY-MM-DD. */
		dueDate: MercuryCreatebooksinvoiceDayInput;
		/** The invoice date (the Invoice date field of the form), YYYY-MM-DD. Books records the invoice on the earlier of this and `dueDate`. */
		effectiveDate: MercuryCreatebooksinvoiceDayInput;
		/** The line items (the Line items table of the form). At least one is required. */
		lines: Array<MercuryCreatebooksinvoiceCreateBooksAPIInvoiceLineInput>;
		/** An optional internal note, not shown to the customer. */
		notes?: string | null;
		/** The invoice number, as in the Invoice number field of the form (for example `INV-1042`): the number the business gives the invoice and its customer sees. Required, 1 to 299 characters; leading and trailing whitespace is stripped. With the Mercury Invoicing integration it becomes the Mercury… */
		referenceNumber: string;
	};
	'books.createJournalEntries': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** Comma-separated list of expandable paths. `lineEntriesLinePaymentApplications` is deprecated: it is still accepted and expands `lineEntries`, but no line-level payment applications. */
		expand?:
			| 'lineEntries'
			| 'lineEntriesTransactions'
			| 'lineEntriesLedger'
			| 'lineEntriesOpposingLedgerIds'
			| 'lineEntriesPaymentApplications'
			| 'lineEntriesLinePaymentApplications'
			| 'accrualSource'
			| 'transfer'
			| 'autocatResult';
		body: Array<MercuryBulkcreatebooksjournalentriesCreateBooksAPIJournalEntryRequestInput>;
	};
	'books.createLedgers': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** The ledgers to create, from 1 to 100 ('maxBooksAPILedgerWrites'). */
		ledgers: Array<MercuryCreatebooksledgersCreateBooksAPILedgerInput>;
	};
	'books.createLineEntryPaymentApplications': {
		/** unique id for a line entry; emitted as base-58, but a base-16 UUID is also accepted */
		lineEntryId: string;
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** Adjustments on the line entry itself rather than on a bill or invoice, such as closing out an overpayment, at most 100. */
		adjustments?: Array<MercuryCreatebookspaymentapplicationsBooksAPIPaymentApplicationAdjustmentInput> | null;
		/** The bills, or the invoices, the line entry pays, from 1 to 100, each at most once. */
		applications: Array<MercuryCreatebookspaymentapplicationsBooksAPIPaymentApplicationInput>;
	};
	'books.createPayrollRunsPayments': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** Adjustments on the line entry itself, for any part of the payment no payroll run accounts for, such as a bank fee, at most 100. */
		adjustments?: Array<MercuryMatchbookspayrollpaymentBooksAPIPaymentApplicationAdjustmentInput> | null;
		/** One item per payroll run the withdrawal paid: at least 1 and at most 100 items, with no `payrollRunId` repeated. */
		applications: Array<MercuryMatchbookspayrollpaymentBooksAPIPayrollPaymentApplicationInput>;
		/** The line entry of the bank withdrawal that paid the payroll runs, as `getBooksTransactions` and `getBooksTransaction` return its `lineEntryId`. */
		lineEntryId: string;
	};
	'books.createRules': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** The conditions a transaction must match, from 1 to 10. Every condition must match (logical AND); there is no OR, so an "any of" rule is written as separate rules. The organization may not already have a rule with the same conditions. */
		conditions: Array<MercuryCreatebookscategorizationruleBooksAPICategorizationRuleConditionInput>;
		/** What the rule applies to a matching transaction: at most one output of each kind, so today exactly one `setLedger`. Its ledger must be one the caller may edit in this Books instance. */
		outputs: Array<MercuryCreatebookscategorizationruleBooksAPICategorizationRuleOutputInput>;
	};
	'books.createTransactionsCategorize': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** The transactions to categorize, from 1 to 100, each at most once. Across all items, the splits may name at most 100 distinct ledgers. */
		items: Array<MercuryCategorizebookstransactionsBooksAPICategorizeTransactionItemInput>;
	};
	'books.deleteManyJournalEntries': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** A list of journal entry ids to delete */
		journalEntryIds: Array<string>;
	};
	'books.deleteManyLedgers': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** The IDs of the ledgers to delete, from 1 to 100 distinct IDs, processed in order. List a child ledger before its parent: a parent that still has children when it is reached is not deleted. A repeated ID is processed once, at its first position. */
		ledgerIds: Array<string>;
	};
	'books.deleteManyLineEntryPaymentApplications': {
		/** unique id for a line entry; emitted as base-58, but a base-16 UUID is also accepted */
		lineEntryId: string;
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
	};
	'books.deleteRule': {
		/** The ID of the categorization rule, as returned by getBooksCategorizationRules. */
		ruleId: string;
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
	};
	'books.getBill': {
		/** The ID of the bill to retrieve, as returned by getBooksBills or createBooksBill. */
		billId: string;
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
	};
	'books.getInvoice': {
		/** The ID of the invoice to retrieve, as returned by getBooksInvoices or createBooksInvoice. */
		invoiceId: string;
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
	};
	'books.getJournalEntry': {
		/** unique id for a journal entry; emitted as base-58, but a base-16 UUID is also accepted */
		journalEntryId: string;
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** Comma-separated list of expandable paths. `lineEntriesLinePaymentApplications` is deprecated: it is still accepted and expands `lineEntries`, but no line-level payment applications. */
		expand?:
			| 'lineEntries'
			| 'lineEntriesTransactions'
			| 'lineEntriesLedger'
			| 'lineEntriesOpposingLedgerIds'
			| 'lineEntriesPaymentApplications'
			| 'lineEntriesLinePaymentApplications'
			| 'accrualSource'
			| 'transfer'
			| 'autocatResult';
	};
	'books.getLedger': {
		/** unique id for a ledger; emitted as base-58, but a base-16 UUID is also accepted */
		ledgerId: string;
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
	};
	'books.getPayrollRun': {
		/** The ID of the payroll run to retrieve, as returned by getBooksPayrollRuns. */
		payrollRunId: string;
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
	};
	'books.getTransaction': {
		/** unique id for a transaction */
		transactionId: string;
		/** The source account the transaction belongs to: the transaction's `sourceAccountId`. It must belong to the Books instance. */
		sourceAccountId: string;
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** Whether to add Mercury banking details, such as the note, counterparty, and attachments, to the transaction. Defaults to false. */
		enrich?: boolean;
	};
	'books.listBills': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** Only return bills dated on or after this date (inclusive, YYYY-MM-DD). */
		effectiveDateStart?: string;
		/** Only return bills dated on or before this date (inclusive, YYYY-MM-DD). */
		effectiveDateEnd?: string;
		/** Only return bills due on or after this date (inclusive, YYYY-MM-DD). */
		dueDateStart?: string;
		/** Only return bills due on or before this date (inclusive, YYYY-MM-DD). */
		dueDateEnd?: string;
		/** Comma-separated list of stored statuses to include. */
		status?: Array<'open' | 'paid' | 'draft' | 'cancelled' | 'processing'>;
		/** Comma-separated list of display statuses to include, such as `overdue` or `partiallyPaid`. */
		displayStatus?: Array<
			| 'open'
			| 'paid'
			| 'draft'
			| 'cancelled'
			| 'overdue'
			| 'partiallyPaid'
			| 'processing'
		>;
		/** Comma-separated list of at most 100 distinct vendor (Books counterparty) IDs. */
		vendorIds?: Array<string>;
		/** Comma-separated list of at most 100 distinct bill IDs. Use it to read specific bills. */
		ids?: Array<string>;
		/** Only return bills with this reference number. */
		referenceNumber?: string;
		/** Only return bills with exactly this gross amount. minGrossAmount and maxGrossAmount are ignored when this is set. */
		grossAmount?: number;
		/** Only return bills with a gross amount of at least this value. */
		minGrossAmount?: number;
		/** Only return bills with a gross amount of at most this value. */
		maxGrossAmount?: number;
		/** Only return bills with exactly this amount remaining. minAmountRemaining and maxAmountRemaining are ignored when this is set. */
		amountRemaining?: number;
		/** Only return bills with an amount remaining of at least this value. */
		minAmountRemaining?: number;
		/** Only return bills with an amount remaining of at most this value. */
		maxAmountRemaining?: number;
		/** Search text, 3 to 100 characters. */
		keywords?: string;
		/** Comma-separated list of sort keys, applied in order. Defaults to effectiveDateDesc. */
		sort?: Array<
			| 'referenceNumberAsc'
			| 'referenceNumberDesc'
			| 'effectiveDateAsc'
			| 'effectiveDateDesc'
			| 'dueDateAsc'
			| 'dueDateDesc'
			| 'displayStatusAsc'
			| 'displayStatusDesc'
			| 'grossAmountAsc'
			| 'grossAmountDesc'
			| 'amountRemainingAsc'
			| 'amountRemainingDesc'
		>;
		/** The nextPageToken or prevPageToken from a previous response, to fetch that page. */
		pageToken?: string;
		/** The maximum number of bills to return per page, from 1 to 1000. Defaults to 100. */
		limit?: number;
	};
	'books.listCloses': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
	};
	'books.listInstances': {
		/** token for pagination */
		pageToken?: string;
		/** The maximum number of instances to return per page, from 1 to 1000. Defaults to 100. */
		limit?: number;
	};
	'books.listIntegrations': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
	};
	'books.listInvoices': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** Only return invoices dated on or after this date (inclusive, YYYY-MM-DD). */
		effectiveDateStart?: string;
		/** Only return invoices dated on or before this date (inclusive, YYYY-MM-DD). */
		effectiveDateEnd?: string;
		/** Only return invoices due on or after this date (inclusive, YYYY-MM-DD). */
		dueDateStart?: string;
		/** Only return invoices due on or before this date (inclusive, YYYY-MM-DD). */
		dueDateEnd?: string;
		/** Comma-separated list of stored statuses to include. */
		status?: Array<'open' | 'paid' | 'draft' | 'cancelled' | 'processing'>;
		/** Comma-separated list of display statuses to include, such as `overdue` or `partiallyPaid`. */
		displayStatus?: Array<
			| 'open'
			| 'paid'
			| 'draft'
			| 'cancelled'
			| 'overdue'
			| 'partiallyPaid'
			| 'processing'
		>;
		/** Comma-separated list of at most 100 distinct Mercury Invoicing customer IDs. */
		customerIds?: Array<string>;
		/** Comma-separated list of at most 100 distinct invoice IDs. Use it to read specific invoices. */
		ids?: Array<string>;
		/** Only return invoices with this reference number (invoice number). */
		referenceNumber?: string;
		/** Only return invoices with exactly this gross amount. minGrossAmount and maxGrossAmount are ignored when this is set. */
		grossAmount?: number;
		/** Only return invoices with a gross amount of at least this value. */
		minGrossAmount?: number;
		/** Only return invoices with a gross amount of at most this value. */
		maxGrossAmount?: number;
		/** Only return invoices with exactly this amount remaining. minAmountRemaining and maxAmountRemaining are ignored when this is set. */
		amountRemaining?: number;
		/** Only return invoices with an amount remaining of at least this value. */
		minAmountRemaining?: number;
		/** Only return invoices with an amount remaining of at most this value. */
		maxAmountRemaining?: number;
		/** Search text, 3 to 100 characters. */
		keywords?: string;
		/** Comma-separated list of sort keys, applied in order. Defaults to effectiveDateDesc. */
		sort?: Array<
			| 'referenceNumberAsc'
			| 'referenceNumberDesc'
			| 'effectiveDateAsc'
			| 'effectiveDateDesc'
			| 'dueDateAsc'
			| 'dueDateDesc'
			| 'displayStatusAsc'
			| 'displayStatusDesc'
			| 'grossAmountAsc'
			| 'grossAmountDesc'
			| 'amountRemainingAsc'
			| 'amountRemainingDesc'
		>;
		/** The nextPageToken or prevPageToken from a previous response, to fetch that page. */
		pageToken?: string;
		/** The maximum number of invoices to return per page, from 1 to 1000. Defaults to 100. */
		limit?: number;
	};
	'books.listJournalEntries': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** Only return Journal Entries after the start date (inclusive). */
		startDate?: string;
		/** Only return Journal Entries before the end date (inclusive). */
		endDate?: string;
		/** Only return Journal Entries where at least one Line Entry belongs to the specified Ledger. */
		ledgerId?: string;
		/** Only return Journal Entries with the specified creation source. */
		creationSource?:
			| 'manual'
			| 'transaction'
			| 'accrual'
			| 'paymentApplication'
			| 'legacy'
			| 'scheduledAccrual';
		/** Comma-separated list of creation sources. Only return Journal Entries whose creation source matches one of the specified values. */
		creationSources?: Array<
			| 'manual'
			| 'transaction'
			| 'accrual'
			| 'paymentApplication'
			| 'legacy'
			| 'scheduledAccrual'
		>;
		/** The sort order for the results. */
		journalEntrySort?:
			| 'descriptionAsc'
			| 'descriptionDesc'
			| 'dateTimeAsc'
			| 'dateTimeDesc'
			| 'amountAsc'
			| 'amountDesc'
			| 'creationDateAsc'
			| 'creationDateDesc'
			| 'transactionSourceAccountAsc'
			| 'transactionSourceAccountDesc'
			| 'transactionContraLedgerAsc'
			| 'transactionContraLedgerDesc'
			| 'tagNameAsc'
			| 'tagNameDesc'
			| 'debitLedgerAsc'
			| 'debitLedgerDesc'
			| 'creditLedgerAsc'
			| 'creditLedgerDesc'
			| 'reconciliationContraLedgerAsc'
			| 'reconciliationContraLedgerDesc';
		/** Comma-separated list of expandable paths. `lineEntriesLinePaymentApplications` is deprecated: it is still accepted and expands `lineEntries`, but no line-level payment applications. */
		expand?:
			| 'lineEntries'
			| 'lineEntriesTransactions'
			| 'lineEntriesLedger'
			| 'lineEntriesOpposingLedgerIds'
			| 'lineEntriesPaymentApplications'
			| 'lineEntriesLinePaymentApplications'
			| 'accrualSource'
			| 'transfer'
			| 'autocatResult';
		/** token for pagination */
		pageToken?: string;
		/** Only return Journal Entries where the description matches the specified keyword(s). */
		keywords?: string;
		/** Only return journal entries with the specified monetary amount. If specified, `minAmount` and `maxAmount` parameters are ignored. If no decimal place provided, rounded values will be matched. E.g. an input of `100` will match 100.13 and 100.45, but an input of `100.13` will only match that value. */
		amount?: number;
		/** Only return journal entries with a monetary amount of at least the specified amount. Ignored if `amount` is set. */
		minAmount?: number;
		/** Only return journal entries with a monetary amount less than specified amount. Ignored if `amount` is set. */
		maxAmount?: number;
		/** A comma-separated list of ledger IDs forming one group. Repeat the parameter to send more groups (ledgerIdGroups=a,b&ledgerIdGroups=c): each occurrence is one group. Only return Journal Entries where at least one Line Entry belongs to one of the ledgers in each group, so multiple groups return… */
		ledgerIdGroups?: Array<string>;
		/** The maximum number of journal entries to return per page, from 1 to 1000. Defaults to 50. */
		limit?: number;
		/** Comma-separated list of tag IDs. Only return Journal Entries with at least one of the specified tags. */
		tagIds?: Array<string>;
		/** Comma-separated list of categorization statuses ('pending', 'delayed', 'completed', 'notAttempted'). Only return Journal Entries whose categorization status matches one of the specified values. */
		categorizationStatus?: Array<
			'pending' | 'delayed' | 'completed' | 'notAttempted'
		>;
		/** Comma-separated list of review statuses ('unreviewed', 'reviewed'). Only return Journal Entries whose review status matches one of the specified values. */
		reviewStatus?: Array<'unreviewed' | 'reviewed'>;
		/** Comma-separated list of categorization methods ('ai', 'rule', 'user', 'matched', 'uncategorized'). Only return Journal Entries that were categorized by one of the specified methods. 'ai' matches every automatic method except 'rule'; 'user' matches Journal Entries with no live automatic… */
		categorizationMethod?: Array<
			'ai' | 'rule' | 'user' | 'matched' | 'uncategorized'
		>;
	};
	'books.listLedgerBalances': {
		/** Ledger IDs to report on. Send the parameter repeated (ledgerIds=a&ledgerIds=b) or as one comma-separated value (ledgerIds=a,b). At least one and at most 100 distinct IDs. */
		ledgerIds: Array<string>;
		/** First day of the range (inclusive), as YYYY-MM-DD. Opening balances are as of the end of the previous day. */
		startDate: string;
		/** Last day of the range (inclusive), as YYYY-MM-DD. Must not be before startDate. Closing balances are as of the end of this day. */
		endDate: string;
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
	};
	'books.listLedgers': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** Only return ledgers of this type. */
		type?: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';
		/** Only return ledgers of this sub-type. */
		subType?:
			| 'currentAssets'
			| 'nonCurrentAssets'
			| 'transfersBetweenAccounts'
			| 'uncategorizedAssets'
			| 'currentLiabilities'
			| 'nonCurrentLiabilities'
			| 'equity'
			| 'operatingRevenues'
			| 'otherIncome'
			| 'costOfGoodsSold'
			| 'operatingExpenses'
			| 'otherExpenses'
			| 'retainedEarnings';
		/** Only return ledgers with this natural balance. */
		debitCredit?: 'debit' | 'credit';
		/** Comma-separated list of at most 100 distinct ledger IDs. Only return these ledgers. Every ID must belong to the Books instance. Results are still paginated, so pass a `limit` of at least the number of IDs to get them all in one page. */
		ids?: Array<string>;
		/** token for pagination */
		pageToken?: string;
		/** The maximum number of accounts to return per page, from 1 to 1000. Defaults to 50. */
		limit?: number;
	};
	'books.listLineEntries': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** Only return line entries posted on or after this date (inclusive, YYYY-MM-DD). */
		startDate: string;
		/** Only return line entries posted on or before this date (inclusive, YYYY-MM-DD). Must be on or after startDate. */
		endDate: string;
		/** Comma-separated list of at most 100 distinct ledger IDs. Only return line entries posted to one of these ledgers. Omit to return line entries from every ledger. */
		ledgerIds?: Array<string>;
		/** Comma-separated list of at most 100 distinct ledger IDs. Only return line entries whose opposing ledgers (the other side of the journal entry) include one of these ledgers. */
		opposingLedgerIds?: Array<string>;
		/** Only return debit ('debit') or credit ('credit') line entries. */
		debitCredit?: 'debit' | 'credit';
		/** Only return line entries with an amount of at least this value. Must be at most maxAmount when both are set. */
		minAmount?: number;
		/** Only return line entries with an amount of at most this value. */
		maxAmount?: number;
		/** Comma-separated list of sort keys, applied in order. */
		sort?: Array<
			| 'descriptionAsc'
			| 'descriptionDesc'
			| 'datetimeAsc'
			| 'datetimeDesc'
			| 'creditAsc'
			| 'creditDesc'
			| 'debitAsc'
			| 'debitDesc'
			| 'journalEntryIdAsc'
			| 'journalEntryIdDesc'
			| 'ledgerNameAsc'
			| 'ledgerNameDesc'
			| 'contraLedgerNameAsc'
			| 'contraLedgerNameDesc'
			| 'tagNameAsc'
			| 'tagNameDesc'
		>;
		/** The nextPageToken or prevPageToken from a previous response, to fetch that page. */
		pageToken?: string;
		/** The maximum number of line entries to return per page, from 1 to 1000. Defaults to 50. */
		limit?: number;
	};
	'books.listPayrollRuns': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** Comma-separated list of matching statuses to include: `unmatched`, `partiallyMatched`, or `fullyMatched`. Pass `unmatched,partiallyMatched` for runs still awaiting payment. */
		matchingStatuses?: Array<'unmatched' | 'partiallyMatched' | 'fullyMatched'>;
		/** Comma-separated list of run types to include: `regular`, `offCycle`, or `oneTime`. */
		runTypes?: Array<'regular' | 'offCycle' | 'oneTime'>;
		/** Only return runs whose pay period starts on or after this date (inclusive, YYYY-MM-DD). */
		payPeriodStartFrom?: string;
		/** Only return runs whose pay period starts on or before this date (inclusive, YYYY-MM-DD). */
		payPeriodStartTo?: string;
		/** Only return runs whose pay period ends on or after this date (inclusive, YYYY-MM-DD). */
		payPeriodEndFrom?: string;
		/** Only return runs whose pay period ends on or before this date (inclusive, YYYY-MM-DD). */
		payPeriodEndTo?: string;
		/** Only return runs posted on or after this date (inclusive, YYYY-MM-DD). */
		postingDateFrom?: string;
		/** Only return runs posted on or before this date (inclusive, YYYY-MM-DD). */
		postingDateTo?: string;
		/** Only return runs with a `totalPayroll` of at least this many dollars. */
		minTotalPayroll?: number;
		/** Only return runs with a `totalPayroll` of at most this many dollars. */
		maxTotalPayroll?: number;
		/** Only return runs with an `employerCost` of at least this many dollars. */
		minEmployerCost?: number;
		/** Only return runs with an `employerCost` of at most this many dollars. */
		maxEmployerCost?: number;
		/** The order to return runs in, as a single value. Defaults to the latest `postingDate` first. */
		sort?:
			| 'payPeriodStartAsc'
			| 'payPeriodStartDesc'
			| 'payPeriodEndAsc'
			| 'payPeriodEndDesc'
			| 'payDateAsc'
			| 'payDateDesc'
			| 'totalPayrollAsc'
			| 'totalPayrollDesc'
			| 'employerCostAsc'
			| 'employerCostDesc'
			| 'runTypeAsc'
			| 'runTypeDesc'
			| 'matchingStatusAsc'
			| 'matchingStatusDesc';
		/** The nextPageToken or prevPageToken from a previous response, to fetch that page. */
		pageToken?: string;
		/** The maximum number of payroll runs to return per page, from 1 to 250. Defaults to 50. */
		limit?: number;
	};
	'books.listReportsBalanceSheet': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** The report covers the period containing this day and every later period. Defaults to endDate. */
		startDate?: string;
		/** The report covers the period containing this day and every earlier period. Must be on or after startDate. Defaults to today (UTC), or the latest date the span limit allows for startDate, whichever is earlier, but never before startDate. */
		endDate?: string;
		/** The length of time each column covers. Daily reports can span at most 1 year; other periods at most 5 years. Defaults to daily. */
		period?: 'daily' | 'monthly' | 'quarterly' | 'yearly';
		/** Whether to include ledgers with no balance. Defaults to false. */
		includeEmpty?: boolean;
		/** Whether to include only activity dated before the latest close. Defaults to false. */
		includeOnlyClosed?: boolean;
	};
	'books.listReportsCashFlow': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** The report covers the period containing this day and every later period. Defaults to the Books entries start date, or the earliest date the span limit allows for the end date, whichever is later, but never after the end date. */
		startDate?: string;
		/** The report covers the period containing this day and every earlier period. Must be on or after startDate. Defaults to today (UTC), or the latest date the span limit allows for startDate, whichever is earlier, but never before startDate. */
		endDate?: string;
		/** The length of time each column covers. Daily reports can span at most 1 year; other periods at most 5 years. Defaults to a single column covering the whole range, which can also span at most 5 years. */
		period?: 'daily' | 'monthly' | 'quarterly' | 'yearly';
		/** Whether to include only activity dated before the latest close. Defaults to false. */
		includeOnlyClosed?: boolean;
	};
	'books.listReportsProfitAndLoss': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** The report covers the period containing this day and every later period. Defaults to the Books entries start date, or the earliest date the span limit allows for the end date, whichever is later, but never after the end date. */
		startDate?: string;
		/** The report covers the period containing this day and every earlier period. Must be on or after startDate. Defaults to today (UTC), or the latest date the span limit allows for startDate, whichever is earlier, but never before startDate. */
		endDate?: string;
		/** The length of time each column covers. Daily reports can span at most 1 year; other periods at most 5 years. Defaults to a single column covering the whole range, which can also span at most 5 years. */
		period?: 'daily' | 'monthly' | 'quarterly' | 'yearly';
		/** Whether to include ledgers with no activity. Defaults to false. */
		includeEmpty?: boolean;
		/** Whether to include only activity dated before the latest close. Defaults to false. */
		includeOnlyClosed?: boolean;
	};
	'books.listRules': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** token for pagination */
		pageToken?: string;
		/** The maximum number of rules to return per page, from 1 to 100. Defaults to 50. */
		limit?: number;
	};
	'books.listSourceAccounts': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
	};
	'books.listTagGroups': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** The nextPageToken or prevPageToken from a previous response, to fetch that page. */
		pageToken?: string;
		/** The maximum number of tag groups to return per page, from 1 to 1000. Defaults to 50. */
		limit?: number;
	};
	'books.listTags': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** Only return tags in this tag group. To find tag group IDs, use getBooksTagGroups. */
		tagGroupId?: string;
		/** Only return tags with exactly this name. */
		name?: string;
		/** Also return disabled tags. Defaults to false. */
		includeDisabled?: boolean;
		/** The nextPageToken or prevPageToken from a previous response, to fetch that page. */
		pageToken?: string;
		/** The maximum number of tags to return per page, from 1 to 1000. Defaults to 50. */
		limit?: number;
	};
	'books.listTransactions': {
		/** The `id` of a source account from `GET /books/source-accounts` (getBooksSourceAccounts). It must belong to the Books instance. */
		sourceAccountId: string;
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** Only return transactions on or after this date (inclusive, YYYY-MM-DD, UTC). */
		startDate: string;
		/** Only return transactions on or before this date (inclusive, YYYY-MM-DD, UTC). Must be on or after startDate. */
		endDate: string;
		/** Only return 'reviewed' or 'unreviewed' transactions. */
		reviewStatus: 'reviewed' | 'unreviewed';
		/** The nextPageToken (or prevPageToken) of a previous response, to fetch that page. Send the same sourceAccountId, startDate, endDate, and reviewStatus as that request. Omit for the first page. */
		pageToken?: string;
		/** Whether to add Mercury banking details, such as the note, counterparty, and attachments, to each transaction. Defaults to false. */
		enrich?: boolean;
	};
	'books.listVendors': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** token for pagination */
		pageToken?: string;
		/** The maximum number of vendors to return per page, from 1 to 1000. Defaults to 100. */
		limit?: number;
	};
	'books.updateBill': {
		/** The ID of the bill to edit, as returned by createBooksBill. */
		billId: string;
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		'idempotency-key'?: string;
		/** A new due date for the bill. */
		dueDate?: MercuryUpdatebooksbillDayInput | null;
		/** A new effective date for the bill (e.g. the bill date). */
		effectiveDate?: MercuryUpdatebooksbillDayInput | null;
		/** Changes to the bill's line items. */
		lineChanges?: MercuryUpdatebooksbillUpdateBooksAPIBillLineChangesInput | null;
		/** New notes or memo for the bill. */
		notes?: string | null;
		/** A new reference number (e.g. the vendor's bill number). Non-empty; leading and trailing whitespace is stripped. Clearing the reference number is not supported. */
		referenceNumber?: string | null;
		/** A new vendor for the bill, as a canonical Books counterparty ID. Unlike create, a recipient alias is not accepted on edit. */
		vendor?: MercuryUpdatebooksbillBooksCounterpartyIdInput | null;
	};
	'books.updateInvoice': {
		/** The ID of the invoice to edit, as returned by getBooksInvoices or createBooksInvoice. */
		invoiceId: string;
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		'idempotency-key'?: string;
		/** The customer to bill: a Mercury Invoicing customer ID of this organization, from the Mercury Invoicing customers API (`/ar/customers`). An invoice synced with Mercury Invoicing accepts only its current customer. */
		customer?: MercuryUpdatebooksinvoiceCustomerIdInput | null;
		/** A new due date, YYYY-MM-DD. */
		dueDate?: MercuryUpdatebooksinvoiceDayInput | null;
		/** A new invoice date, YYYY-MM-DD. */
		effectiveDate?: MercuryUpdatebooksinvoiceDayInput | null;
		/** Changes to the invoice's line items. */
		lineChanges?: MercuryUpdatebooksinvoiceUpdateBooksAPIInvoiceLineChangesInput | null;
		/** A new internal note, not shown to the customer. */
		notes?: string | null;
		/** A new invoice number, the number the customer sees (for example `INV-1042`). 1 to 299 characters; leading and trailing whitespace is stripped. Clearing it is not supported. */
		referenceNumber?: string | null;
	};
	'books.updateJournalEntries': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** The individual journal entry updates */
		updates: Array<MercuryBulkupdatebooksjournalentriesUpdateBooksAPIJournalEntryRequestInput>;
	};
	'books.updateLedgers': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** The ledger updates to apply, from 1 to 100 ('maxBooksAPILedgerWrites'), processed in order. Each `ledgerId` may appear at most once. */
		ledgers: Array<MercuryUpdatebooksledgersUpdateBooksAPILedgerInput>;
	};
	'books.updateLedgersOpeningBalances': {
		/** The Books instance to act on. Must be the token organization's own instance, which it defaults to. */
		booksId?: string;
		/** The opening balances to set, from 1 to 100 ('maxBooksAPIBulkWriteItems'), processed in order. Each `ledgerId` may appear at most once. */
		openingBalances: Array<MercurySetbooksledgeropeningbalancesSetBooksAPILedgerOpeningBalanceInput>;
	};
	'budgets.archive': {
		/** ID for the budget */
		budgetId: string;
		'idempotency-key'?: string;
	};
	'budgets.assignTransaction': {
		/** ID for the budget */
		budgetId: string;
		'idempotency-key'?: string;
		/** Whether to allow this assignment to exceed the budget. Defaults to false. */
		allowOverspend?: boolean | null;
		transactionId: MercuryAssigntransactiontobudgetTransactionMetadataIdInput;
	};
	'budgets.create': {
		'idempotency-key'?: string;
		/** The amount each member can spend per period. Must be less than 100,000,000,000. */
		amountPerUserPerPeriod?: MercuryCreatebudgetNonNegativeDollarInput | null;
		description?: string | null;
		endDate?: MercuryCreatebudgetDayInput | null;
		frequency: MercuryCreatebudgetApiV1BudgetFrequencyInput;
		name?: string | null;
		startDate?: MercuryCreatebudgetDayInput | null;
	};
	'budgets.update': {
		/** ID for the budget */
		budgetId: string;
		'idempotency-key'?: string;
		/** The amount each member can spend per period. Must be less than 100,000,000,000. */
		amountPerUserPerPeriod?: MercuryUpdatebudgetNonNegativeDollarInput | null;
		description?: string | null;
		endDate?: MercuryUpdatebudgetDayInput | null;
		frequency?: MercuryUpdatebudgetApiV1BudgetFrequencyInput | null;
		name?: string | null;
		startDate?: MercuryUpdatebudgetDayInput | null;
	};
	'cards.cancel': {
		/** Unique identifier for a card */
		cardId: string;
	};
	'cards.create': {
		/** The account the new card will draw funds from. Required when @kind@ is @debit@; list available account IDs via @GET https:\/\/api.mercury.com\/api\/v1\/accounts@ (for debit card creation, the accountId must be associated with a checking account). Optional when @kind@ is @credit@; omit to use… */
		accountId?: MercuryCreatecardTransactionPartyIdInput | null;
		/** Optional card configuration (single-use, agent, etc.) */
		cardConfiguration?: MercuryCreatecardCardConfigurationInput | null;
		/** Whether to issue a debit or credit card. */
		kind: MercuryCreatecardCardKindInput;
		/** Optional user-assigned label for the card. */
		nickname?: string | null;
		/** Spending controls to apply at issuance. */
		spendLimit?: MercuryCreatecardCreateSpendLimitInput | null;
		/** The type of card to issue. */
		type: MercuryCreatecardCreateCardTypeInput;
		/** The user to assign as the cardholder. */
		userId: MercuryCreatecardUserIdInput;
	};
	'cards.freeze': {
		/** Unique identifier for a card */
		cardId: string;
	};
	'cards.get': {
		/** Unique identifier for a card */
		cardId: string;
	};
	'cards.list': {
		/** Filter cards by one or more account IDs. */
		accountId?: Array<string>;
		/** Filter cards by one or more statuses. */
		status?: Array<
			| 'active'
			| 'frozen'
			| 'cancelled'
			| 'inactive'
			| 'expired'
			| 'suspended'
			| 'singleUseConsumed'
		>;
		/** Filter cards by type (virtual or physical). */
		type?: Array<'virtual' | 'physical'>;
		/** Filter cards by kind (debit or credit). */
		kind?: Array<'debit' | 'credit'>;
		/** Filter cards by the cardholder's user ID. */
		userId?: string;
		/** Filter cards by whether they are for Agent use. */
		isAgentCard?: boolean;
		/** Filter cards by whether they are Single-use */
		isSingleUse?: boolean;
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 500 */
		limit?: number;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
		/** The ID of the card to start the page after (exclusive). When provided, results will begin with the card immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the card to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
	};
	'cards.listReveal': {
		/** Unique identifier for a card */
		cardId: string;
	};
	'cards.unfreeze': {
		/** Unique identifier for a card */
		cardId: string;
	};
	'cards.update': {
		/** Unique identifier for a card */
		cardId: string;
		/** Updated card nickname. Omit to keep current, send null/empty to clear, send a string to set. */
		nickname?: MercuryUpdatecardNicknameUpdateInput;
		/** Updated spending controls for the card. Omit to leave unchanged. */
		spendLimit?: MercuryUpdatecardSpendLimitInput | null;
	};
	'categories.create': {
		/** Name of the category */
		name: MercuryCreatecategoryCategoryNameInput;
		/** Whether this category is applicable to card transactions */
		visibleForCardSpend: boolean;
		/** Whether this category is applicable to all other transaction kinds */
		visibleForOther: boolean;
		/** Whether this category is applicable to expense reimbursement transactions */
		visibleForReimbursements: boolean;
	};
	'categories.delete': {
		/** ID for the category */
		expenseCategoryId: string;
	};
	'categories.list': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
		/** The ID of the category to start the page after (exclusive). When provided, results will begin with the category immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the category to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
	};
	'categories.update': {
		/** ID for the category */
		expenseCategoryId: string;
		/** New name for the category */
		name?: MercuryEditcategoryCategoryNameInput | null;
		/** Whether this category is applicable to card transactions */
		visibleForCardSpend?: boolean | null;
		/** Whether this category is applicable to all other transaction kinds */
		visibleForOther?: boolean | null;
		/** Whether this category is applicable to expense reimbursement transactions */
		visibleForReimbursements?: boolean | null;
	};
	'credit.list': Record<string, never>;
	'credit.listStatements': {
		/** ID for a Mercury account. */
		accountId: string;
		/** Maximum number of results to return. Allowed range: 1 to 100. Defaults to 25 */
		limit?: number;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'desc' */
		order?: 'asc' | 'desc';
		/** The ID of the statement to start the page after (exclusive). When provided, results will begin with the statement immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the statement to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Filter statements where the period start date is on or after this date. Format: YYYY-MM-DD */
		start?: string;
		/** Filter statements where the period start date is on or before this date. If the date is in the future, defaults to the current date. Format: YYYY-MM-DD */
		end?: string;
	};
	'customers.create': {
		/** The address for the customer. */
		address?: MercuryCreatecustomerApiV1ArCustomerAddressInputInput | null;
		/** The email address for the customer. */
		email: MercuryCreatecustomerEmailInput;
		/** The name of the customer. */
		name: string;
	};
	'customers.delete': {
		/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
		customerId: string;
	};
	'customers.update': {
		/** The customer who will receive the invoice. Use the /api/v1/ar/customers endpoint to list your customers and find the corresponding id, or create a new customer first. */
		customerId: string;
		/** The address for the customer. */
		address?: MercuryUpdatecustomerApiV1ArCustomerAddressInputInput | null;
		/** The email address for the customer. */
		email: MercuryUpdatecustomerEmailInput;
		/** The name of the customer. */
		name: string;
		/** Open invoices for the customer will be resent with updated data when this is true. */
		resendOpenInvoices: boolean;
	};
	'events.get': {
		/** ID for the API event */
		eventId: string;
	};
	'events.list': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the event to start the page after (exclusive). When provided, results will begin with the event immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the event to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
		resourceType?:
			| 'transaction'
			| 'checkingAccount'
			| 'savingsAccount'
			| 'treasuryAccount'
			| 'investmentAccount'
			| 'creditAccount'
			| 'approvalRequest';
		resourceId?: string;
	};
	'invoices.cancel': {
		/** ID for the invoice. */
		invoiceId: string;
	};
	'invoices.create': {
		/** Whether or not the invoice can be paid via ACH debit. */
		achDebitEnabled: boolean;
		/** Emails to be CCed on invoice notifications/reminders. */
		ccEmails: Array<MercuryCreateinvoiceEmailInput>;
		/** Whether or not the invoice can be paid via credit card. Requires Stripe to be setup for the Mercury account. */
		creditCardEnabled: boolean;
		/** ISO 4217 currency code for the invoice. Defaults to USD if not provided. */
		currencyCode?: MercuryCreateinvoiceCurrencyCodeInput | null;
		/** Id of the customer the invoice was sent to. */
		customerId: MercuryCreateinvoiceCustomerIdInput;
		/** The Mercury account where invoice payments will be deposited. Use the /api/v1/accounts endpoint to list your accounts and find the corresponding id. Only checking and savings accounts are supported. */
		destinationAccountId: MercuryCreateinvoiceTransactionPartyIdInput;
		/** The due date the invoice should be paid by. YYYY-MM-DD */
		dueDate: MercuryCreateinvoiceDayInput;
		/** Internal note for the invoice, visible by users in the organization but not visible to payers. */
		internalNote?: string | null;
		/** The date of the invoice, set by the invoice creator and likely to be context specific to the type of transaction. For example, it could be a date a service was performed. YYYY-MM-DD */
		invoiceDate: MercuryCreateinvoiceDayInput;
		/** The payer facing invoice number/identifier. */
		invoiceNumber?: string | null;
		/** The line items for the invoice */
		lineItems: Array<MercuryCreateinvoiceApiV1ArLineItemDataInput>;
		/** Memo for the payer of the invoice. */
		payerMemo?: string | null;
		/** Purchase order number for the invoice, if applicable. */
		poNumber?: string | null;
		/** Rules for emailing the new invoice to payers. Can be "DontSend" to skip sending or "SendNow" to send immediately. If omitted, defaults to sending immediately. */
		sendEmailOption?: MercuryCreateinvoiceApiSendEmailOptionInput | null;
		/** The end date for the service period this invoice covers, if applicable. YYYY-MM-DD */
		servicePeriodEndDate?: MercuryCreateinvoiceDayInput | null;
		/** The start date for the service period this invoice covers, if applicable. YYYY-MM-DD */
		servicePeriodStartDate?: MercuryCreateinvoiceDayInput | null;
		/** Whether or not the invoice payment instructions will show the real account and routing number for the destination account or use virtual account numbers instead. Virtual accounts are safer and are preferred in most cases. */
		useRealAccountNumber: boolean;
	};
	'invoices.update': {
		/** ID for the invoice. */
		invoiceId: string;
		/** Whether or not the invoice can be paid via ACH debit. */
		achDebitEnabled: boolean;
		/** List of emails to be CCed on notifications/reminders. */
		ccEmails: Array<MercuryUpdateinvoiceEmailInput>;
		/** Whether or not the invoice can be paid via credit card. Requires Stripe to be setup for the Mercury account. */
		creditCardEnabled: boolean;
		/** The date the invoice should be paid by. YYYY-MM-DD */
		dueDate: MercuryUpdateinvoiceDayInput;
		/** Internal note for the invoice, visible by users in the organization but not visible to payers. */
		internalNote?: string | null;
		/** The date of the invoice, set by the invoice creator. Does not have to be the day the invoice was created. It can be business specific i.e. service/sale date. YYYY-MM-DD */
		invoiceDate: MercuryUpdateinvoiceDayInput;
		/** The invoice number. */
		invoiceNumber: string;
		/** The line items for the invoice */
		lineItems: Array<MercuryUpdateinvoiceApiV1ArLineItemDataInput>;
		/** Memo for the payer of the invoice. */
		payerMemo?: string | null;
		/** The purchase order number for the invoice if applicable. */
		poNumber?: string | null;
		/** The end date for the service period this invoice covers, if applicable. YYYY-MM-DD */
		servicePeriodEndDate?: MercuryUpdateinvoiceDayInput | null;
		/** The start date for the service period this invoice covers, if applicable. YYYY-MM-DD */
		servicePeriodStartDate?: MercuryUpdateinvoiceDayInput | null;
		/** Whether or not the invoice payment instructions will show the real account and routing number for the destination account or use virtual account numbers instead. */
		useRealAccountNumber: boolean;
	};
	'merchants.list': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
		/** The ID of the merchant to start the page after (exclusive). When provided, results will begin with the merchant immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the merchant to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Case-insensitive search term to filter merchants by name. */
		search?: string;
	};
	'organization.list': Record<string, never>;
	'paymentRequests.create': {
		/** ID for a Mercury account. */
		accountId: string;
		/** Amount of USD you want to send, must be a positive number. */
		amount: MercuryRequestsendmoneyPositiveDollarInput;
		/** Who pays intermediary bank fees on a USD international wire. Pass 'ours' so the recipient receives the full amount (Mercury charges a $15 fee), or 'shared' to split those fees. If omitted on a USD international wire, this defaults to 'ours'. Do not include this field for other payment methods or… */
		chargeType?: 'ours' | 'shared';
		/** Set to true to skip the duplicate payment check. By default, payments are blocked if the same account sent the same amount to the same recipient with the same payment method in the last 24 hours, even when the idempotency key is different. Use this field only when you intentionally send a repeat… */
		duplicateCheckOverride?: boolean;
		/** Optional external memo */
		externalMemo?: string;
		/** Unique string identifying the transaction */
		idempotencyKey: string;
		/** Optional note */
		note?: string;
		/** Payment method to use. If domesticWire or internationalWire is used, then the purpose field is required. */
		paymentMethod: MercuryRequestsendmoneyRequestSendMoneyPaymentMethodInput;
		/** Purpose of payment with category and optional additional info. Required when paymentMethod is 'domesticWire' or 'internationalWire'. */
		purpose?: MercuryRequestsendmoneyPostTransactionSendMoneyPurposeInput;
		/** Recipient ID from the /recipients endpoint. */
		recipientId: MercuryRequestsendmoneyTransactionPartyIdInput;
	};
	'products.create': {
		/** Optional description of the product. */
		description?: string | null;
		/** Name of the product. Must be unique per organization in combination with the unit price. */
		name: string;
		/** Unit price of the product, in dollars. */
		unitPrice: MercuryCreateproductDollarInput;
	};
	'products.delete': {
		/** The ID of an invoicing product. Use the /api/v1/ar/products endpoint to list your products. */
		productId: string;
	};
	'recipient.get': {
		/** ID for a Mercury account. */
		recipientId: string;
	};
	'recipientInvites.create': {
		/** Contact email the invite is sent to. When 'recipientId' is present, updates the recipient's contact email to this value. */
		contactEmail: MercuryCreaterecipientinviteEmailInput;
		/** Name the invite is created for. This field is required when 'recipientId' is absent. When 'recipientId' is present, this field is optional and updates the recipient's name to this value. */
		name?: string | null;
		/** Optional notes shown to the recipient. */
		notes?: string | null;
		/** Optional organization name to display on the request. */
		organizationNameOnRequest?: string | null;
		/** Payment methods the recipient may submit details for. */
		paymentMethods: Array<MercuryCreaterecipientinvitePaymentMethodInput>;
		/** The recipient to send the invite to. */
		recipientId?: MercuryCreaterecipientinviteTransactionPartyIdInput | null;
		/** Whether the recipient must upload a tax document. */
		requireTaxDocument: boolean;
		/** When true, sends an Email to the invitee. When false, does not send an email to the invitee. */
		sendEmail: boolean;
	};
	'recipientInvites.delete': {
		/** ID for the invite */
		inviteId: string;
	};
	'recipients.create': {
		/** Deprecated. Use checkInfo instead. */
		address?: MercuryCreaterecipientAddressDataInput;
		/** Information needed to send a physical check. */
		checkInfo?: MercuryCreaterecipientCheckInfoRawInput;
		/** Contact email address of the recipient */
		contactEmail?: MercuryCreaterecipientEmailInput;
		/** Information needed to send a domestic wire. */
		domesticWireRoutingInfo?: MercuryCreaterecipientDomesticWireRoutingInfoRawInput;
		/** Information needed to send an ACH. */
		electronicRoutingInfo?: MercuryCreaterecipientElectronicRoutingInfoRawInput;
		emails: Array<MercuryCreaterecipientEmailInput>;
		name: string;
		nickname?: string;
		/** Information needed to send a real-time payment. */
		realTimePaymentRoutingInfo?: MercuryCreaterecipientRealTimePaymentRoutingInfoRawInput;
		/** Set to true to submit the recipient for approval instead of creating it. A call is also submitted for approval when the credential only has the recipients:request scope or your organization requires approval for this connection. Mercury creates the recipient once the request is approved. */
		requireApproval?: boolean;
	};
	'recipients.delete': {
		/** ID for a Mercury account. */
		recipientId: string;
	};
	'recipients.getInvites': {
		/** ID for the invite */
		inviteId: string;
	};
	'recipients.list': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the recipient to start the page after (exclusive). When provided, results will begin with the recipient immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the recipient to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'recipients.listAttachments': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the recipient attachment to start the page after (exclusive). When provided, results will begin with the recipient attachment immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the recipient attachment to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'recipients.listInvites': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the recipient invite to start the page after (exclusive). When provided, results will begin with the recipient invite immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the recipient invite to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
		status?: 'created' | 'completed' | 'expired' | 'declined';
	};
	'recipients.update': {
		/** ID for a Mercury account. */
		recipientId: string;
		/** Deprecated. Use checkInfo instead. */
		address?: MercuryUpdaterecipientAddressDataInput;
		/** Information needed to send a check. */
		checkInfo?: MercuryUpdaterecipientCheckInfoRawInput;
		/** Contact email address of the recipient */
		contactEmail?: MercuryUpdaterecipientEmailInput;
		/** Information needed to send a domestic wire. */
		domesticWireRoutingInfo?: MercuryUpdaterecipientDomesticWireRoutingInfoRawInput;
		/** Information needed to send an ACH. */
		electronicRoutingInfo?: MercuryUpdaterecipientElectronicRoutingInfoRawInput;
		emails?: Array<MercuryUpdaterecipientEmailInput>;
		name?: string;
		nickname?: string;
		/** Information needed to send a real-time payment. */
		realTimePaymentRoutingInfo?: MercuryUpdaterecipientRealTimePaymentRoutingInfoRawInput;
	};
	'recipients.uploadAttachment': {
		/** ID of the recipient to attach the file to */
		recipientId: string;
		/** The file to upload (tax form document) */
		file: FileInput;
	};
	'reimbursements.approve': {
		/** ID for the expense */
		reimbursementId: string;
		'idempotency-key'?: string;
		/** Return an approval request that a person confirms in Mercury, instead of approving. */
		requireApproval?: boolean | null;
	};
	'reimbursements.cancel': {
		/** ID for the expense */
		reimbursementId: string;
		'idempotency-key'?: string;
	};
	'reimbursements.create': {
		'idempotency-key'?: string;
		/** The positive amount spent. */
		amount: number;
		categoryId?: MercuryCreatereimbursementCategoryIdInput | null;
		/** The currency the money was spent in (e.g. "USD"). */
		currency: MercuryCreatereimbursementCurrencyCodeInput;
		/** When the money was actually spent. */
		datePaidFor: MercuryCreatereimbursementDayInput;
		/** Where the money was spent, e.g. "Starbucks". */
		merchantName: string;
		notes?: string | null;
	};
	'reimbursements.deny': {
		/** ID for the expense */
		reimbursementId: string;
		'idempotency-key'?: string;
		reason: string;
	};
	'reimbursements.markPaid': {
		/** ID for the expense */
		reimbursementId: string;
		'idempotency-key'?: string;
		/** Recorded as a reviewer comment, e.g. how and when the submitter was paid. */
		note?: string | null;
	};
	'reimbursements.unmarkPaid': {
		/** ID for the expense */
		reimbursementId: string;
		'idempotency-key'?: string;
	};
	'reimbursements.update': {
		/** ID for the expense */
		reimbursementId: string;
		'idempotency-key'?: string;
		/** The positive amount spent. */
		amount: number;
		categoryId?: MercuryUpdatereimbursementCategoryIdInput | null;
		/** The currency the money was spent in (e.g. "USD"). */
		currency: MercuryUpdatereimbursementCurrencyCodeInput;
		/** When the money was actually spent. */
		datePaidFor: MercuryUpdatereimbursementDayInput;
		/** Where the money was spent, e.g. "Starbucks". */
		merchantName: string;
		notes?: string | null;
	};
	'requestSendMoney.get': {
		/** ID for the send money approval request */
		requestId: string;
	};
	'requestSendMoney.list': {
		/** ID for a Mercury account. */
		accountId?: string;
		status?: 'pendingApproval' | 'approved' | 'rejected' | 'cancelled';
		/** The ID of the send money approval request to start the page after (exclusive). When provided, results will begin with the send money approval request immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the send money approval request to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
	};
	'requestTransfer.get': {
		/** ID for the transfer money approval request */
		requestId: string;
	};
	'requestTransfer.list': {
		/** ID for a Mercury account. */
		sourceAccountId?: string;
		/** ID for a Mercury account. */
		destinationAccountId?: string;
		status?: 'pendingApproval' | 'approved' | 'rejected' | 'cancelled';
		/** The ID of the transfer approval request to start the page at (inclusive). Cannot be combined with start_after or end_before. */
		start_at?: string;
		/** The ID of the transfer approval request to start the page after (exclusive). When provided, results will begin with the transfer approval request immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the transfer approval request to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'safes.get': {
		/** ID for the SAFE request */
		safeRequestId: string;
	};
	'safes.list': Record<string, never>;
	'safes.listDocument': {
		/** ID for the SAFE request */
		safeRequestId: string;
	};
	'spend.createReceipts': {
		'idempotency-key'?: string;
		fileName: string;
	};
	'spend.createReceiptsMatch': {
		/** ID for the receipt */
		receiptId: string;
		'idempotency-key'?: string;
	};
	'spend.getBudgets': {
		/** ID for the budget */
		budgetId: string;
	};
	'spend.getReceipts': {
		/** ID for the receipt */
		receiptId: string;
	};
	'spend.getReimbursements': {
		/** ID for the expense */
		reimbursementId: string;
	};
	'spend.listBudgets': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the budget to start the page at (inclusive). Cannot be combined with start_after or end_before. */
		start_at?: string;
		/** The ID of the budget to start the page after (exclusive). When provided, results will begin with the budget immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the budget to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'spend.listBudgetsExpenditures': {
		/** ID for the budget */
		budgetId: string;
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the budget expenditure to start the page at (inclusive). Cannot be combined with start_after or end_before. */
		start_at?: string;
		/** The ID of the budget expenditure to start the page after (exclusive). When provided, results will begin with the budget expenditure immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the budget expenditure to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'spend.listBudgetsMembers': {
		/** ID for the budget */
		budgetId: string;
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the organization user to start the page at (inclusive). Cannot be combined with start_after or end_before. */
		start_at?: string;
		/** The ID of the organization user to start the page after (exclusive). When provided, results will begin with the organization user immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the organization user to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'spend.listReceipts': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the receipt to start the page at (inclusive). Cannot be combined with start_after or end_before. */
		start_at?: string;
		/** The ID of the receipt to start the page after (exclusive). When provided, results will begin with the receipt immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the receipt to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'spend.listReimbursements': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the reimbursement to start the page at (inclusive). Cannot be combined with start_after or end_before. */
		start_at?: string;
		/** The ID of the reimbursement to start the page after (exclusive). When provided, results will begin with the reimbursement immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the reimbursement to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'statements.listPdf': {
		/** ID for the account statement */
		statementId: string;
	};
	'tasks.get': {
		taskId: string;
	};
	'tasks.list': {
		status?: 'active' | 'completed';
		category?: Array<string>;
		/** Maximum number of results to return. Allowed range: 1 to 100. Defaults to 50 */
		limit?: number;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'desc' */
		order?: 'asc' | 'desc';
		/** The ID of the task to start the page at (inclusive). Cannot be combined with start_after or end_before. */
		start_at?: string;
		/** The ID of the task to start the page after (exclusive). When provided, results will begin with the task immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the task to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
	};
	'transaction.get': {
		/** ID for this transaction */
		transactionId: string;
	};
	'transactions.list': {
		status?: Array<
			'pending' | 'sent' | 'cancelled' | 'failed' | 'reversed' | 'blocked'
		>;
		/** Search term to look for in transaction descriptions, notes, recipient memos, and counterparty names. */
		search?: string;
		/** Earliest createdAt date to filter for. If not provided, it defaults to the date of your first transaction. Format: YYYY-MM-DD or an ISO 8601 string. Please note that your Mercury transactions on your Dashboard might have their postedAt date displayed, as opposed to createdAt */
		start?: string;
		/** Latest createdAt date to filter for. If it’s not provided, it defaults to current day. Format: YYYY-MM-DD or an ISO 8601 string. Please note that your Mercury transactions on your Dashboard might have their postedAt date displayed, as opposed to createdAt */
		end?: string;
		/** Earliest postedAt date to filter for. Format: YYYY-MM-DD or an ISO 8601 string */
		postedStart?: string;
		/** Latest postedAt date to filter for. Format: YYYY-MM-DD or an ISO 8601 string */
		postedEnd?: string;
		accountId?: Array<string>;
		cardId?: Array<string>;
		/** Name of mercuryCategory you want to filter on. Merchant Type in the UI. */
		mercuryCategory?: string;
		/** UUID of a custom category. Can be returned from /categories endpoint. */
		categoryId?: string;
		/** The ID of the resource to start the page at (inclusive). When provided, results will begin with and include the resource with this ID. Use this to retrieve a specific page when you know the exact starting point. Cannot be combined with start_after or end_before. */
		start_at?: string;
		/** The ID of the transaction to start the page after (exclusive). When provided, results will begin with the transaction immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the transaction to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'transactions.send': {
		/** ID for a Mercury account. */
		accountId: string;
		/** Amount of USD you want to send, must be a positive number. */
		amount: MercuryCreatetransactionPositiveDollarInput;
		/** Set to true to skip the duplicate payment check. By default, payments are blocked if the same account sent the same amount to the same recipient with the same payment method in the last 24 hours, even when the idempotency key is different. Use this field only when you intentionally send a repeat… */
		duplicateCheckOverride?: boolean;
		/** Optional external memo */
		externalMemo?: string;
		/** Unique string identifying the transaction */
		idempotencyKey: string;
		/** Optional note */
		note?: string;
		/** If domesticWire is used, then the purpose field is required. */
		paymentMethod: MercuryCreatetransactionPostTransactionPaymentMethodInput;
		/** Purpose of payment with category and optional additional info. Required when paymentMethod is 'domesticWire'. */
		purpose?: MercuryCreatetransactionPostTransactionSendMoneyPurposeInput;
		/** Recipient ID from the /recipients endpoint. */
		recipientId: MercuryCreatetransactionTransactionPartyIdInput;
	};
	'transactions.update': {
		/** ID for this transaction */
		transactionId: string;
		/** How to update the transaction's category. Omit field to keep current, send null to clear, send ID to set. */
		categoryId?: MercuryUpdatetransactionCategoryUpdateInput | null;
		/** How to update the transaction's note. Omit field to keep current, send null/empty to clear, send text to set. */
		note?: MercuryUpdatetransactionNoteUpdateInput;
	};
	'transactions.uploadAttachment': {
		/** ID of the transaction to attach the file to */
		transactionId: string;
		/** Type of attachment: 'receipt', 'bill', or 'other'. Defaults to 'other'. */
		attachmentType?: 'receipt' | 'bill' | 'other';
		/** The file to upload */
		file: FileInput;
	};
	'transferRequests.create': {
		amount: MercuryRequesttransfermoneyPositiveDollarInput;
		destinationAccountId: MercuryRequesttransfermoneyTransactionPartyIdInput;
		idempotencyKey: string;
		note?: string | null;
		sourceAccountId: MercuryRequesttransfermoneyTransactionPartyIdInput;
	};
	'transfers.create': {
		amount: MercuryCreateinternaltransferPositiveDollarInput;
		destinationAccountId: MercuryCreateinternaltransferTransactionPartyIdInput;
		idempotencyKey: string;
		note?: string | null;
		sourceAccountId: MercuryCreateinternaltransferTransactionPartyIdInput;
	};
	'treasury.list': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the account to start the page after (exclusive). When provided, results will begin with the account immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the account to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'treasury.listStatements': {
		/** ID for a Mercury account. */
		treasuryId: string;
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
		/** The ID of the statement to start the page after (exclusive). When provided, results will begin with the statement immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the statement to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Filter statements by document type. */
		documentType?:
			| 'MonthlyStatement'
			| 'TradeConfirmation'
			| '1099'
			| '1099R'
			| '1042S'
			| '5498'
			| '5498ESA'
			| '1099Q'
			| 'FMV'
			| 'SDIRA';
	};
	'treasury.listTransactions': {
		/** ID for a Mercury account. */
		treasuryId: string;
		/** Maximum number of results to return. Defaults to 100 */
		limit?: number;
		/** Sort order for transactions. Can be 'asc' or 'desc'. Defaults to 'desc' */
		order?: 'asc' | 'desc';
		/** Pagination cursor for retrieving next batch of transactions. Must be an integer >= 0 */
		cursor?: number;
	};
	'users.get': {
		/** ID for the user */
		userId: string;
	};
	'users.list': {
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the user to start the page after (exclusive). When provided, results will begin with the user immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the user to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'webhooks.create': {
		/** Optional array of event types to subscribe to. Nothing means subscribe to all event types. */
		eventTypes?: Array<MercuryCreatewebhookWebhookEventTypeInput> | null;
		/** Optional array of resource field paths to filter events by. When specified, webhook events will only be sent when one of these fields changes. Nothing means no filtering (all events are sent). */
		filterPaths?: Array<MercuryCreatewebhookResourceFieldInput> | null;
		/** The URL to which webhook events will be delivered */
		url: string;
	};
	'webhooks.delete': {
		/** ID for the webhook */
		webhookEndpointId: string;
	};
	'webhooks.get': {
		/** ID for the webhook */
		webhookEndpointId: string;
	};
	'webhooks.list': {
		status?: Array<'active' | 'paused' | 'disabled' | 'deleted'>;
		/** Maximum number of results to return. Allowed range: 1 to 1000. Defaults to 1000 */
		limit?: number;
		/** The ID of the webhook to start the page after (exclusive). When provided, results will begin with the webhook immediately following this ID. Use this for standard forward pagination to get the next page of results. Cannot be combined with end_before. */
		start_after?: string;
		/** The ID of the webhook to end the page before (exclusive). When provided, results will end just before this ID and work backwards. Use this for reverse pagination or to retrieve previous pages. Cannot be combined with start_after. */
		end_before?: string;
		/** Sort order. Can be 'asc' or 'desc'. Defaults to 'asc' */
		order?: 'asc' | 'desc';
	};
	'webhooks.update': {
		/** ID for the webhook */
		webhookEndpointId: string;
		/** Event types to subscribe to. Send null to subscribe to all event types. Send an array to subscribe to specific types. Omit to leave unchanged. */
		eventTypes?: Array<MercuryUpdatewebhookWebhookEventTypeInput> | null;
		/** Resource field paths to filter events by. When specified, webhook events will only be sent when one of these fields changes. Send null for no filtering. Send an array to filter by specific fields. Omit to leave unchanged. */
		filterPaths?: Array<MercuryUpdatewebhookResourceFieldInput> | null;
		/** Webhook status. Only 'active' and 'paused' values are allowed. Omit to leave unchanged. */
		status?: MercuryUpdatewebhookWebhookUpdateStatusInput | null;
		/** The URL to which webhook events will be delivered. Omit to leave unchanged. */
		url?: string | null;
	};
	'webhooks.verify': {
		/** ID for the webhook */
		webhookEndpointId: string;
		/** Optional event type to test. If not specified, defaults to transaction.created. */
		eventType?: MercuryVerifywebhookWebhookEventTypeInput | null;
	};
};

export type MercuryOperationOutputs = {
	'account.getTransaction': MercuryGettransactionTransaction;
	'account.listCards': MercuryGetaccountcardsAccountCardsResponse;
	'account.listStatements': MercuryGetaccountstatementsDepositoryAccountStatementsPaginatedResponse;
	'account.listTransactions': MercuryListaccounttransactionsTransactionsResponse;
	'accounts.list': MercuryGetaccountsAccountsPaginatedResponse;
	'ar.getAttachments': MercuryGetinvoiceattachmentApiV1ArAttachmentResponseData;
	'ar.getCustomers': MercuryGetcustomerApiV1ArCustomerResponseData;
	'ar.getInvoices': MercuryGetinvoiceApiV1ArInvoiceResponse;
	'ar.listCustomers': MercuryListcustomersApiV1ArCustomerPaginatedResponseData;
	'ar.listInvoices': MercuryListinvoicesApiV1ArInvoicesPaginatedResponse;
	'ar.listInvoicesAttachments': MercuryListinvoiceattachmentsApiV1ArAttachmentsResponseData;
	'ar.listInvoicesPayments': MercuryListinvoicepaymentsApiV1ArInvoicePaymentsResponse;
	'ar.listInvoicesPdf': FileOutput;
	'ar.listProducts': MercuryListproductsApiV1ArProductPaginatedResponseData;
	'autoTransferRules.list': MercuryGetautotransferrulesAutoTransferRulesResponse;
	'books.createBills': MercuryCreatebooksbillBooksAPIBill;
	'books.createCloses': MercuryCreatebookscloseCreateBooksAPICloseResponse;
	'books.createInvoices':
		| MercuryCreatebooksinvoiceBooksAPIInvoice
		| MercuryCreatebooksinvoiceBooksAPIPendingInvoice;
	'books.createJournalEntries': MercuryBulkcreatebooksjournalentriesCreateBooksAPIJournalEntriesBulkResponse;
	'books.createLedgers': MercuryCreatebooksledgersCreateBooksAPILedgersResponse;
	'books.createLineEntryPaymentApplications': MercuryCreatebookspaymentapplicationsBooksAPIPaymentApplicationsResponse;
	'books.createPayrollRunsPayments': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'books.createRules': MercuryCreatebookscategorizationruleCreateBooksAPICategorizationRuleResponse;
	'books.createTransactionsCategorize': MercuryCategorizebookstransactionsCategorizeBooksAPITransactionsResponse;
	'books.deleteManyJournalEntries': MercuryJsonValue;
	'books.deleteManyLedgers': MercuryDeletebooksledgersDeleteBooksAPILedgersResponse;
	'books.deleteManyLineEntryPaymentApplications': MercuryDeletebookspaymentapplicationsBooksAPIPaymentApplicationsResponse;
	'books.deleteRule': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'books.getBill': MercuryGetbooksbillGetBooksAPIBillResponse;
	'books.getInvoice': MercuryGetbooksinvoiceGetBooksAPIInvoiceResponse;
	'books.getJournalEntry': MercuryRetrievebooksjournalentryGetBooksAPIJournalEntryResponse;
	'books.getLedger': MercuryGetbooksledgerGetBooksAPILedgerResponse;
	'books.getPayrollRun': MercuryGetbookspayrollrunGetBooksAPIPayrollRunResponse;
	'books.getTransaction': MercuryGetbookstransactionGetBooksAPITransactionResponse;
	'books.listBills': MercuryGetbooksbillsGetBooksAPIBillsResponse;
	'books.listCloses': MercuryGetbooksclosesGetBooksAPIClosesResponse;
	'books.listInstances': MercuryGetbooksinstancesGetBooksAPIInstancesResponse;
	'books.listIntegrations': MercuryGetbooksintegrationsGetBooksAPIIntegrationsResponse;
	'books.listInvoices': MercuryGetbooksinvoicesGetBooksAPIInvoicesResponse;
	'books.listJournalEntries': MercuryListbooksjournalentriesGetBooksAPIJournalEntriesResponse;
	'books.listLedgerBalances': MercuryGetbooksledgerbalancesGetBooksAPILedgerBalancesResponse;
	'books.listLedgers': MercuryGetbooksledgersGetBooksAPILedgersResponse;
	'books.listLineEntries': MercuryGetbookslineentriesGetBooksAPILineEntriesResponse;
	'books.listPayrollRuns': MercuryGetbookspayrollrunsGetBooksAPIPayrollRunsResponse;
	'books.listReportsBalanceSheet': MercuryGetbooksbalancesheetBooksAPIReport;
	'books.listReportsCashFlow': MercuryGetbookscashflowBooksAPICashFlowReport;
	'books.listReportsProfitAndLoss': MercuryGetbooksprofitandlossBooksAPIReport;
	'books.listRules': MercuryGetbookscategorizationrulesGetBooksAPICategorizationRulesResponse;
	'books.listSourceAccounts': MercuryGetbookssourceaccountsGetBooksAPISourceAccountsResponse;
	'books.listTagGroups': MercuryGetbookstaggroupsGetBooksAPITagGroupsResponse;
	'books.listTags': MercuryGetbookstagsGetBooksAPITagsResponse;
	'books.listTransactions': MercuryGetbookstransactionsGetBooksAPITransactionsResponse;
	'books.listVendors': MercuryGetbooksvendorsGetBooksAPIVendorsResponse;
	'books.updateBill': MercuryUpdatebooksbillBooksAPIBill;
	'books.updateInvoice':
		| MercuryUpdatebooksinvoiceBooksAPIInvoice
		| MercuryUpdatebooksinvoiceBooksAPIPendingInvoiceUpdate;
	'books.updateJournalEntries': MercuryJsonValue;
	'books.updateLedgers': MercuryUpdatebooksledgersUpdateBooksAPILedgersResponse;
	'books.updateLedgersOpeningBalances': MercurySetbooksledgeropeningbalancesSetBooksAPILedgerOpeningBalancesResponse;
	'budgets.archive': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'budgets.assignTransaction': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'budgets.create': MercuryCreatebudgetApiV1BudgetIdResponse;
	'budgets.update': MercuryUpdatebudgetApiV1BudgetIdResponse;
	'cards.cancel': MercuryCancelcardCard;
	'cards.create': MercuryCreatecardCard;
	'cards.freeze': MercuryFreezecardCard;
	'cards.get': MercuryGetcardCard;
	'cards.list': MercuryListcardsCardListResponse;
	'cards.listReveal': MercuryRevealcardpanCardRevealResponse;
	'cards.unfreeze': MercuryUnfreezecardCard;
	'cards.update': MercuryUpdatecardCard;
	'categories.create': MercuryCreatecategoryCategoryData;
	'categories.delete': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'categories.list': MercuryListcategoriesCategoriesPaginatedResponse;
	'categories.update': MercuryEditcategoryCategoryData;
	'credit.list': MercuryListcreditCreditAccountsResponse;
	'credit.listStatements': MercuryGetcreditaccountstatementsCreditAccountStatementsPaginatedResponse;
	'customers.create': MercuryCreatecustomerApiV1ArCustomerResponseData;
	'customers.delete': MercuryJsonValue;
	'customers.update': MercuryUpdatecustomerApiV1ArCustomerResponseData;
	'events.get': MercuryGeteventApiEventResponse;
	'events.list': MercuryGeteventsApiEventsPaginatedResponse;
	'invoices.cancel': MercuryJsonValue;
	'invoices.create': MercuryCreateinvoiceApiV1ArInvoiceResponse;
	'invoices.update': MercuryUpdateinvoiceApiV1ArInvoiceResponse;
	'merchants.list': MercuryListmerchantsMerchantsResponse;
	'organization.list': MercuryGetorganizationOrganizationResponse;
	'paymentRequests.create': MercuryRequestsendmoneySendMoneyApprovalRequestResponse;
	'products.create': MercuryCreateproductApiV1ArProductResponseData;
	'products.delete': MercuryJsonValue;
	'recipient.get': MercuryGetrecipientRecipientInfo;
	'recipientInvites.create': MercuryCreaterecipientinviteRecipientInviteApiResponse;
	'recipientInvites.delete': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'recipients.create':
		| MercuryCreaterecipientRecipientInfo
		| MercuryCreaterecipientApprovalRequestResponse;
	'recipients.delete': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'recipients.getInvites': MercuryGetrecipientinviteRecipientInviteApiResponse;
	'recipients.list': MercuryGetrecipientsRecipientsPaginatedResponse;
	'recipients.listAttachments': MercuryListrecipientsattachmentsRecipientsAttachmentsPaginatedResponse;
	'recipients.listInvites': MercuryListrecipientinvitesRecipientInviteApiPaginatedResponse;
	'recipients.update': MercuryUpdaterecipientRecipientInfo;
	'recipients.uploadAttachment': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'reimbursements.approve':
		| MercuryApprovereimbursementApprovalRequestResponse
		| {
				/** Mercury accepted the call; it answered with no body. */ success: true;
		  };
	'reimbursements.cancel': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'reimbursements.create': MercuryCreatereimbursementApiV1CreateReimbursementResponse;
	'reimbursements.deny': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'reimbursements.markPaid': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'reimbursements.unmarkPaid': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'reimbursements.update': MercuryUpdatereimbursementApiV1CreateReimbursementResponse;
	'requestSendMoney.get': MercuryGetsendmoneyapprovalrequestSendMoneyApprovalRequestResponse;
	'requestSendMoney.list': MercuryListsendmoneyapprovalrequestsSendMoneyApprovalRequestsPaginatedResponse;
	'requestTransfer.get': MercuryGettransfermoneyapprovalrequestTransferMoneyApprovalRequestResponse;
	'requestTransfer.list': MercuryListtransfermoneyapprovalrequestsTransferMoneyApprovalRequestsPaginatedResponse;
	'safes.get': MercuryGetsaferequestAPISafeRequest;
	'safes.list': Array<MercuryGetsaferequestsAPISafeRequest>;
	'safes.listDocument': FileOutput;
	'spend.createReceipts': MercuryCreatereceiptuploadurlApiV1ReceiptUploadUrlResponse;
	'spend.createReceiptsMatch': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'spend.getBudgets': MercuryGetbudgetApiV1SpendBudgetResponse;
	'spend.getReceipts': MercuryGetreceiptApiV1ReceiptResponse;
	'spend.getReimbursements': MercuryGetreimbursementApiV1ReimbursementResponse;
	'spend.listBudgets': MercuryListbudgetsApiV1SpendBudgetsResponse;
	'spend.listBudgetsExpenditures': MercuryGetbudgetexpendituresApiV1BudgetExpendituresResponse;
	'spend.listBudgetsMembers': MercuryGetbudgetmembersApiV1BudgetMembersResponse;
	'spend.listReceipts': MercuryListreceiptsApiV1ReceiptsPaginatedResponse;
	'spend.listReimbursements': MercuryListreimbursementsApiV1ReimbursementsPaginatedResponse;
	'statements.listPdf': FileOutput;
	'tasks.get': MercuryGettaskTask;
	'tasks.list': MercuryListtasksTasksResponse;
	'transaction.get': MercuryGettransactionbyidTransaction;
	'transactions.list': MercuryListtransactionsTransactionsPaginatedResponse;
	'transactions.send': MercuryCreatetransactionTransaction;
	'transactions.update': MercuryUpdatetransactionTransaction;
	'transactions.uploadAttachment': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'transferRequests.create': MercuryRequesttransfermoneyTransferMoneyApprovalRequestResponse;
	'transfers.create': MercuryCreateinternaltransferInternalTransferAPIResponse;
	'treasury.list': MercuryGettreasuryTreasuryAccountsPaginatedResponse;
	'treasury.listStatements': MercuryGettreasurystatementsTreasuryStatementsPaginatedResponse;
	'treasury.listTransactions': MercuryGettreasurytransactionsTreasuryTransactionsResponse;
	'users.get': MercuryGetuserUserDetails;
	'users.list': MercuryGetusersUsersPaginatedResponse;
	'webhooks.create': MercuryCreatewebhookApiWebhookResponse;
	'webhooks.delete': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': MercuryGetwebhookApiWebhookResponse;
	'webhooks.list': MercuryGetwebhooksApiWebhooksPaginatedResponse;
	'webhooks.update': MercuryUpdatewebhookApiWebhookResponse;
	'webhooks.verify': {
		/** Mercury accepted the call; it answered with no body. */
		success: true;
	};
};
