// Generated from Spendesk's OpenAPI spec (https://developer.spendesk.com/openapi/spendesk-public-api.json,
// fetched 2026-12-11); spendesk-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type SpendeskJsonValue =
	| null
	| boolean
	| number
	| string
	| SpendeskJsonValue[]
	| { [key: string]: SpendeskJsonValue | undefined };

export const SPENDESK_OPERATION_IDS = [
	'accounting.getExportStatus',
	'accounting.refreshSettings',
	'accounts.archive',
	'accounts.assignCreditors',
	'accounts.create',
	'accounts.get',
	'accounts.list',
	'accounts.patchMany',
	'accounts.removeCreditors',
	'accounts.searchCreditors',
	'accounts.setPurpose',
	'accounts.updateMany',
	'analyticalFields.create',
	'analyticalFields.delete',
	'analyticalFields.get',
	'analyticalFields.list',
	'analyticalFields.listStandard',
	'analyticalFields.listStandardValues',
	'analyticalFields.update',
	'analyticalValues.create',
	'analyticalValues.delete',
	'analyticalValues.get',
	'analyticalValues.list',
	'analyticalValues.update',
	'bankFees.list',
	'cards.get',
	'cards.getOrder',
	'cards.list',
	'cards.listBlockingHistory',
	'companies.list',
	'contracts.downloadFile',
	'contracts.get',
	'contracts.list',
	'costCenters.create',
	'costCenters.delete',
	'costCenters.list',
	'costCenters.update',
	'expenseCategories.create',
	'expenseCategories.delete',
	'expenseCategories.get',
	'expenseCategories.list',
	'expenseCategories.listStandard',
	'expenseCategories.update',
	'expenseCategoryFields.create',
	'expenseCategoryFields.delete',
	'expenseCategoryFields.get',
	'expenseCategoryFields.list',
	'expenseCategoryFields.update',
	'externalReferences.list',
	'externalReferences.upsert',
	'intakes.create',
	'intakes.get',
	'intakes.getUploadStatus',
	'intakes.list',
	'invoices.get',
	'invoices.getSummary',
	'invoices.list',
	'journals.create',
	'journals.download',
	'journals.listTemplates',
	'payableSnapshots.create',
	'payableSnapshots.get',
	'payables.downloadAttachments',
	'payables.get',
	'payables.markReady',
	'payables.search',
	'payables.updateAccountingFields',
	'payables.updateBookkeepingStatus',
	'purchaseOrders.cancel',
	'purchaseOrders.close',
	'purchaseOrders.create',
	'purchaseOrders.downloadDocument',
	'purchaseOrders.get',
	'purchaseOrders.list',
	'requests.get',
	'requests.list',
	'settlements.list',
	'settlements.updateState',
	'suppliers.createMany',
	'suppliers.get',
	'suppliers.list',
	'suppliers.setStatus',
	'suppliers.setStatuses',
	'suppliers.update',
	'suppliers.updateMany',
	'transactions.listFailed',
	'transactions.listSuccessful',
	'users.createMany',
	'users.deactivate',
	'users.get',
	'users.list',
	'users.listForCompany',
	'users.setCostCenter',
	'users.setManager',
	'users.setRole',
	'users.update',
	'wallet.getSummary',
	'wallet.listLoads',
	'webhookInstances.create',
	'webhookInstances.delete',
	'webhookInstances.get',
	'webhookInstances.list',
	'webhookInstances.update',
	'webhookSubscriptions.create',
	'webhookSubscriptions.delete',
	'webhookSubscriptions.disable',
	'webhookSubscriptions.enable',
	'webhookSubscriptions.get',
	'webhookSubscriptions.list',
	'webhookSubscriptions.update',
] as const;

export type SpendeskOperationId = (typeof SPENDESK_OPERATION_IDS)[number];

/** Status of the payable in the Spendesk flow. | Status | Description | | ---|--- | | `created` | Payable (approved expense) has been created. There is no accounting or supplier information on the payable in this state. | | `prepared` | Payable has been prepared (enriched with accounting and… */
export type SpendeskBookkeepingStatusInput =
	| 'created'
	| 'prepared'
	| 'exported'
	| 'exportedManually'
	| 'unprepared'
	| 'failedExport';

/** If the payment was made in a foreign currency, this amount will be the one in the payment currency. Three-letter [ISO currency codes](https://www.iso.org/iso-4217-currency-codes.html). */
export type SpendeskCurrencyInput = string;

/** String containing a date expressed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format like `2023-05-12`. */
export type SpendeskDateInput = string;

/** String containing a UTC datetime expressed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format like `2023-05-12T14:06:40Z`. */
export type SpendeskDateTimeInput = string;

/** Status of the supporting document — the supplier's invoice or credit-note file — that justifies the payable for audit and tax purposes. Only meaningful once the invoice has an accounting payable — the invoice's `documentaryEvidenceStatus` field itself is null for invoices that don't have one… */
export type SpendeskDocumentaryEvidenceStatusInput =
	| 'provided'
	| 'missing'
	| 'cannotBeProvided'
	| 'declaredAsInvalid';

/** Accounting-export state — whether the invoice has been exported to the customer's accounting system or ERP. Independent of `stage` and `paymentStatus`. The ledger posting date is `accountingDate`; the export timestamp is `exportedAt`. Only meaningful once the invoice has an accounting payable —… */
export type SpendeskExportStatusInput = 'pending' | 'exported' | 'failed';

/** Opaque unique identifier of an intake. */
export type SpendeskIntakeIdInput = string;

/** Coarse lifecycle stage of the intake, derived from `status`. | Stage | Statuses | Description | | --- | --- | --- | | `inInbox` | `received`, `assigned`, `disputed`, `assignation_rejected`, `supplier_disputed`, `validating` | Awaiting action in the invoice inbox, or submitted and still under… */
export type SpendeskIntakeStageInput = 'inInbox' | 'linked' | 'processed';

/** Fine-grained processing status of the intake — the raw underlying status values, exposed verbatim (hence the snake_case). For most integrations the coarser `stage` is easier to work with. | Status | Description | | --- | --- | | `received` | Landed in the invoice inbox, not yet assigned to a… */
export type SpendeskIntakeStatusInput =
	| 'received'
	| 'assigned'
	| 'disputed'
	| 'refused'
	| 'deleted'
	| 'validating'
	| 'validated'
	| 'processed'
	| 'auto_linked'
	| 'manually_linked'
	| 'assignation_rejected'
	| 'supplier_disputed';

/** Opaque unique identifier of an invoice. */
export type SpendeskInvoiceIdInput = string;

/** Where the invoice or credit note is in its lifecycle; exactly one value at a time. `paymentStatus` and `exportStatus` move in parallel. | Stage | Description | | --- | --- | | `pendingApproval` | Awaiting a decision in the approval workflow. | | `inReview` | Approved, waiting for the controller… */
export type SpendeskInvoiceStageInput =
	| 'pendingApproval'
	| 'inReview'
	| 'disputed'
	| 'toSettle'
	| 'settled'
	| 'rejected'
	| 'cancelled';

/** Kind of document the record represents. | Type | Description | | --- | --- | | `invoice` | A supplier invoice: an amount the company owes the supplier for goods or services. Amounts are positive. | | `creditNote` | A supplier credit note: a document from the same supplier that reduces an amount… */
export type SpendeskInvoiceTypeInput = 'invoice' | 'creditNote';

/** Means of payment. Extensible — new methods may be added over time, so treat unknown values defensively. `other` is a catch-all. */
export type SpendeskPaymentMethodInput =
	| 'wireTransfer'
	| 'sepa'
	| 'swift'
	| 'ach'
	| 'card'
	| 'directDebit'
	| 'check'
	| 'cash'
	| 'other';

/** Who executed the payment. | Source | Description | | --- | --- | | `spendesk` | Orchestrated and executed through Spendesk (scheduled, confirmed, transferred). | | `external` | Happened outside Spendesk (own bank, cash, another tool) and is recorded here for reporting/bookkeeping. External… */
export type SpendeskPaymentSourceInput = 'spendesk' | 'external';

/** Settlement state, independent of where the money moved (Spendesk or elsewhere) and of `stage`. On a single invoice with `payments`, it is aggregated over settled (`paid`) payments in the invoice `currency` only; on the invoice list, on credit notes (which have no stored payment status, so always… */
export type SpendeskPaymentStatusInput = 'unpaid' | 'partiallyPaid' | 'paid';

/** Amount filter with a single comparison operator. */
export type SpendeskSearchPayableAmountComparisonOperandInput = {
	operator: '=' | '!=' | '<' | '>' | '<=' | '>=';
	value: number;
};

/** Filter payables by an amount field. `grossAmount` is the payable's total. `netAmount` and `vatAmount` are not totals: each item line is tested on its own and a payable matches when ANY one line meets the condition (so `netAmount > 5000` misses a payable with two 3,000 lines, and payables with no… */
export type SpendeskSearchPayableAmountFieldFilterInput = {
	field: 'grossAmount' | 'netAmount' | 'vatAmount';
} & SpendeskSearchPayableAmountOperandInput;

export type SpendeskSearchPayableAmountOperandInput =
	| SpendeskSearchPayableAmountComparisonOperandInput
	| SpendeskSearchPayableAmountRangeOperandInput;

/** Amount filter with a range operator (between or notBetween). */
export type SpendeskSearchPayableAmountRangeOperandInput = {
	operator: 'between' | 'notBetween';
	value: {
		from: number;
		to: number;
	};
};

/** Filter payables by bookkeeping status. */
export type SpendeskSearchPayableBookkeepingStatusFilterInput = {
	field: 'bookkeepingStatus';
} & {
	operator: '=' | '!=';
	value: (Array<'toPrepare' | 'toExport' | 'exported'> | 'any') | null;
};

/** Filter payables by the withBookkeepingStartDate boolean. When true, excludes payables dated before the company's bookkeeping start date (the onboarding/migration cutover), keeping only those whose creationDate is on or after it — or all payables when the company has no start date configured.… */
export type SpendeskSearchPayableBooleanFieldFilterInput = {
	field: 'withBookkeepingStartDate';
	operator: '=';
	value: boolean;
};

export type SpendeskSearchPayableCompoundFilterInput = {
	operator: 'and' | 'or';
	subfilters:
		| Array<SpendeskSearchPayableFilterInput>
		| Array<SpendeskSearchPayableValueFilterInput>;
};

/** Filter payables by an analytical (custom) field. `value.key` is the analytical field ID and `value.value` is an array of that field's value IDs (from get_analytical_fields and get_analytical_field_values on the MCP server, or the analytical-fields endpoints on the REST API); `any` instead… */
export type SpendeskSearchPayableCustomFieldFilterInput = {
	field: 'customField';
} & {
	operator: '=' | '!=';
	value: {
		key: string;
		value: SpendeskSearchPayableIdOperandValueInput;
	};
};

/** Date filter with between operator specifying a from/to range. */
export type SpendeskSearchPayableDateBetweenOperandInput = {
	operator: 'between';
	value: {
		from: SpendeskSearchPayableDateOperandInput;
		to: SpendeskSearchPayableDateOperandInput;
	};
};

/** Date filter with equality operator. Value can be a date literal or null. */
export type SpendeskSearchPayableDateEqualsOperandInput = {
	operator: '=';
	value: SpendeskSearchPayableDateOperandInput | null;
};

/** Filter payables by a date field (payableDate, firstCreatedAt, firstExportedAt, lastUpdatedAt, dueDate, accountingDate). */
export type SpendeskSearchPayableDateFieldFilterInput = {
	field:
		| 'payableDate'
		| 'firstCreatedAt'
		| 'firstExportedAt'
		| 'lastUpdatedAt'
		| 'dueDate'
		| 'accountingDate';
} & SpendeskSearchPayableDateFieldOperandInput;

export type SpendeskSearchPayableDateFieldOperandInput =
	| SpendeskSearchPayableDateEqualsOperandInput
	| SpendeskSearchPayableDateRelativeOperandInput
	| SpendeskSearchPayableDateBetweenOperandInput
	| SpendeskSearchPayableDateInLastOperandInput;

/** Date filter with inLast operator specifying a relative time window. */
export type SpendeskSearchPayableDateInLastOperandInput = {
	operator: 'inLast';
	value: {
		amount: number;
		timeUnit: 'days' | 'months' | 'years';
	};
};

export type SpendeskSearchPayableDateOperandInput =
	| string
	| 'today'
	| 'yesterday'
	| 'thisMonth'
	| 'lastMonth';

/** Date filter with before or after operator. */
export type SpendeskSearchPayableDateRelativeOperandInput = {
	operator: 'before' | 'after';
	value: SpendeskSearchPayableDateOperandInput;
};

/** Filter payables by documentary evidence status. `provided`/`providedAndDpr` mean a file is attached (user-set) — they do NOT certify that the document is a valid or compliant invoice; for actual validation read the payable's `documentaryEvidence.validity` field. `missing` and `declaredAsInvalid`… */
export type SpendeskSearchPayableDocEvidenceStatusFilterInput = {
	field: 'documentaryEvidenceStatus';
} & {
	operator: '=' | '!=';
	value:
		| (
				| Array<
						| 'provided'
						| 'providedAndDpr'
						| 'missing'
						| 'cannotBeProvided'
						| 'declaredAsInvalid'
						| 'hasDprError'
						| 'hasDpr'
				  >
				| 'any'
		  )
		| null;
};

export type SpendeskSearchPayableFilterInput =
	| SpendeskSearchPayableValueFilterInput
	| SpendeskSearchPayableCompoundFilterInput;

/** Filter payables by an ID field (supplier, requestor, accountPayable, costCenter, paymentId, requestId). */
export type SpendeskSearchPayableIdFilterInput = {
	field:
		| 'supplier'
		| 'requestor'
		| 'accountPayable'
		| 'costCenter'
		| 'paymentId'
		| 'requestId';
} & {
	operator: '=' | '!=';
	value: SpendeskSearchPayableIdOperandValueInput;
};

export type SpendeskSearchPayableIdOperandValueInput =
	| (Array<string> | 'any')
	| null;

/** Filter payables by payable ID. */
export type SpendeskSearchPayablePayableIdFilterInput = {
	field: 'id';
	operator: '=' | '!=';
	value: SpendeskSearchPayablePayableIdOperandValueInput;
};

export type SpendeskSearchPayablePayableIdOperandValueInput =
	| (Array<string> | 'any')
	| null;

/** Filter payables by payable type. */
export type SpendeskSearchPayablePayableTypeFilterInput = {
	field: 'payableType';
} & {
	operator: '=' | '!=';
	value:
		| (
				| Array<
						| 'invoicePurchase'
						| 'creditNote'
						| 'mileageAllowance'
						| 'perDiemAllowance'
						| 'singleCardPurchase'
						| 'physicalCardPurchase'
						| 'multiUseCardPurchase'
						| 'subscription'
						| 'cardRefund'
						| 'expenseClaim'
				  >
				| 'any'
		  )
		| null;
};

/** Filter payables by payment status. `toPay` means any outstanding balance remains — it INCLUDES partially-paid invoices and does NOT mean 'fully unpaid'. `paid` means the allocations on the payable sum to its full amount, leaving zero outstanding (settlements and/or credit notes, so a credit note… */
export type SpendeskSearchPayablePaymentStatusFilterInput = {
	field: 'paymentStatus';
} & {
	operator: '=' | '!=';
	value: (Array<'toPay' | 'paid'> | 'any') | null;
};

/** String filter with equality operator (= or !=). */
export type SpendeskSearchPayableStringEqualityOperandInput = {
	operator: '=' | '!=';
	value: string | null;
};

/** Filter payables by a string field (description or documentaryEvidenceNumber). */
export type SpendeskSearchPayableStringFieldFilterInput = {
	field: 'description' | 'documentaryEvidenceNumber';
} & SpendeskSearchPayableStringOperandInput;

export type SpendeskSearchPayableStringOperandInput =
	| SpendeskSearchPayableStringEqualityOperandInput
	| SpendeskSearchPayableStringPatternOperandInput;

/** String filter with pattern-matching operator. */
export type SpendeskSearchPayableStringPatternOperandInput = {
	operator: 'contains' | 'notContains' | 'startsWith' | 'endsWith';
	value: string;
};

export type SpendeskSearchPayableValueFilterInput =
	| SpendeskSearchPayablePayableIdFilterInput
	| SpendeskSearchPayableIdFilterInput
	| SpendeskSearchPayableCustomFieldFilterInput
	| SpendeskSearchPayableDocEvidenceStatusFilterInput
	| SpendeskSearchPayablePaymentStatusFilterInput
	| SpendeskSearchPayableBookkeepingStatusFilterInput
	| SpendeskSearchPayablePayableTypeFilterInput
	| SpendeskSearchPayableStringFieldFilterInput
	| SpendeskSearchPayableAmountFieldFilterInput
	| SpendeskSearchPayableDateFieldFilterInput
	| SpendeskSearchPayableBooleanFieldFilterInput;

export type SpendeskSupplierToCreateInput = {
	bankInfo?: {
		/** The account holder name of the supplier. */
		accountHolderName?: string;
		/** The account number of the supplier. */
		accountNumber?: string;
		/** The bank country of the supplier. */
		bankCountry?: string;
		/** The BIC of the supplier. */
		bic?: string;
		/** The IBAN of the supplier. */
		iban?: string;
		/** The routing number of the supplier. */
		routingNumber?: string;
		/** The sort code of the supplier. */
		sortCode?: string;
	};
	/** The name of the supplier. */
	name: string;
	/** The primary email of the supplier. */
	primaryEmail?: string;
	supplierDetails: {
		/** The address of the supplier. */
		address?: string;
		/** The city of the supplier. */
		city?: string;
		/** The country of the supplier. */
		country?: string;
		/** The legal name of the supplier. */
		legalName: string;
		/** The registration number of the supplier. */
		registrationNumber?: string;
		/** The VAT number of the supplier. */
		vatNumber?: string;
		/** The zipcode of the supplier. */
		zipcode?: string;
	};
};

export type SpendeskSupplierToUpdateBulkInput = {
	bankInfo?: {
		/** The account holder name of the supplier. */
		accountHolderName?: string;
		/** The account number of the supplier. */
		accountNumber?: string;
		/** The bank country of the supplier. */
		bankCountry?: string;
		/** The BIC of the supplier. */
		bic?: string;
		/** The IBAN of the supplier. */
		iban?: string;
		/** The routing number of the supplier. */
		routingNumber?: string;
		/** The sort code of the supplier. */
		sortCode?: string;
	};
	/** The ID of the supplier to update. */
	id: string;
	/** The name of the supplier. */
	name?: string;
	/** The primary email of the supplier. */
	primaryEmail?: string;
	supplierDetails?: {
		/** The address of the supplier. */
		address?: string;
		/** The city of the supplier. */
		city?: string;
		/** The country of the supplier. */
		country?: string;
		/** The legal name of the supplier. */
		legalName?: string;
		/** The registration number of the supplier. */
		registrationNumber?: string;
		/** The VAT number of the supplier. */
		vatNumber?: string;
		/** The zipcode of the supplier. */
		zipcode?: string;
	};
};

export type SpendeskUserToCreateInput = {
	/** Name of an existing cost center of the company, set as the user default. */
	costCenter?: string;
	/** Work email of the user. It must not belong to any Spendesk user yet. */
	email: string;
	firstName: string;
	lastName: string;
	/** Email of an existing member of the company, set as the user manager. */
	manager?: string;
	/** Role of the user in the company. Defaults to `requester`. */
	role?: 'requester' | 'controller';
	/** Name of an existing spending (approval) policy of the company. */
	spendingPolicy?: string;
};

export type SpendeskAccountingExportQuery = {
	/** Period start date */
	from?: string | null;
	/** Whether to include payables that have already been exported to accounting in the export results. When set to `false` (default), only payables not yet exported are included. */
	includeAlreadyExportedPayables?: boolean | null;
	/** Whether the entries included in the export should be marked as exported after the export is generated. When set to `false` (default), the export is generated without updating the bookkeeping status of the entries */
	markEntriesAsExported?: boolean | null;
	/** Accounting templates to use for the export */
	templates?: {
		/** The ID of the template to use for the bank journal */
		bankJournalTemplateId?: string | null;
		/** The ID of the template to use for the purchase journal */
		purchaseJournalTemplateId?: string | null;
	} | null;
	/** Period end date, no more than 31 days from `from` */
	to?: string | null;
	userLanguage?: string | null;
};

export type SpendeskAnalyticalFieldV2 = {
	/** ISO 8601 UTC timestamp of when the field was archived, or null. */
	archivedAt?: SpendeskDateTime | null;
	/** ISO 8601 UTC timestamp of when the field was created, or null. */
	createdAt?: SpendeskDateTime | null;
	/** The analytical field ID. */
	id?: string | null;
	/** Whether the field is mandatory. */
	isRequired?: boolean | null;
	/** Whether the field is configured as splittable (stored setting). Does not indicate whether analytical split is enabled for the company. */
	isSplittable?: boolean | null;
	/** The analytical field name. */
	name?: string | null;
	/** The field type. */
	type?: string | null;
	/** ISO 8601 UTC timestamp of when the field was last updated, or null. */
	updatedAt?: SpendeskDateTime | null;
};

export type SpendeskAnalyticalFieldV2Value = {
	/** ISO 8601 UTC timestamp of when the value was archived, or null. */
	archivedAt?: SpendeskDateTime | null;
	/** ISO 8601 UTC timestamp of when the value was created, or null. */
	createdAt?: SpendeskDateTime | null;
	/** The value ID. */
	id?: string | null;
	/** Whether this value is pre-selected by default. */
	isDefault?: boolean | null;
	/** ISO 8601 UTC timestamp of when the value was last updated, or null. */
	updatedAt?: SpendeskDateTime | null;
	/** The value label. */
	value?: string | null;
};

/** Forward-only cursor pagination metadata. */
export type SpendeskAnalyticalFieldV2ValuesCursorPagination = {
	/** Whether a further page exists. Equivalent to `nextCursor !== null`. */
	hasNextPage?: boolean | null;
	/** Maximum number of values requested for this page. */
	limit?: number | null;
	/** Cursor to pass as `cursor` to fetch the next page, or null on the last page. */
	nextCursor?: string | null;
	/** Ready-to-follow URL for the next page (same filters + `cursor`), or null. */
	nextUrl?: string | null;
};

export type SpendeskAnalyticalFieldV2ValuesMeta = {
	pagination?: SpendeskAnalyticalFieldV2ValuesCursorPagination | null;
};

/** Analytical fields and values of the payable. */
export type SpendeskAnalyticalProperties = {
	/** ID of the analytical field. */
	fieldId?: string | null;
	/** Name of the analytical field. */
	fieldName?: string | null;
	/** ID of the analytical value. */
	valueId?: string | null;
	/** Name of the analytical value. */
	valueName?: string | null;
};

/** A value set for one analytical field. Analytical fields are the customer's own bookkeeping dimensions (custom fields) — e.g. project, team — used to classify and report spend. `valueId`/`valueName` are null when the field applies but no value is selected. */
export type SpendeskAnalyticalProperty = {
	fieldId?: string | null;
	fieldName?: string | null;
	valueId?: string | null;
	valueName?: string | null;
};

/** Detail of the approval workflow — the effective approval chain for this invoice's amount, with its completed, current and upcoming steps. The overall outcome shows in the invoice's `stage`; this object is the breakdown. Only the applicable chain is meant to be returned; while the invoice is… */
export type SpendeskApproval = {
	/** Not populated yet: always null, even on an auto-approved invoice. */
	autoApprovalReason?: string | null;
	/** Not populated yet: always false, even on an invoice approved automatically by a rule, so false does not mean approvers approved it. */
	isAutoApproved?: boolean | null;
	/** The approval steps in execution order. */
	steps?: Array<SpendeskApprovalStep> | null;
};

/** Who acted on a step, when, and why. Null on a step until it has been acted on. The outcome (approved vs rejected) is given by the step's `state`. */
export type SpendeskApprovalDecision = {
	/** When the decision was taken. */
	at?: SpendeskDateTime | null;
	/** Member who took the decision (the acting approver, i.e. the delegate when delegated). */
	byUserId?: string | null;
	/** Optional note left with the decision (e.g. a denial reason). Null when none. */
	reason?: string | null;
};

/** One step in the approval chain. Steps are returned in execution order (the array index is the position); each must be approved for the invoice to advance to the next. */
export type SpendeskApprovalStep = {
	/** Members who may act on this step. Usually one; when several are listed, any one of them acting resolves the step. */
	approvers?: Array<SpendeskApprover> | null;
	/** The decision recorded on this step, or null while it is `upcoming`/`current` and on a `notRequired` step. */
	decision?: SpendeskApprovalDecision | null;
	state?: SpendeskApprovalStepState | null;
};

/** State of a single step within the approval chain. | State | Description | | --- | --- | | `approved` | This step was approved. | | `current` | This step is the one awaiting a decision now. | | `upcoming` | A later step, not yet reached. | | `rejected` | This step was declined (stops the chain).… */
export type SpendeskApprovalStepState = string;

/** A person entitled to act on an approval step. */
export type SpendeskApprover = {
	/** Member acting on the nominal approver's behalf via a delegation. Null when the approval is not delegated (then the acting approver is `userId`). */
	actingUserId?: string | null;
	/** Whether this approval is delegated (`actingUserId` differs from `userId`). */
	isDelegated?: boolean | null;
	type?: SpendeskApproverType | null;
	/** Member who nominally owns this approval slot (e.g. the reporting manager or cost-center owner). For `type: user` this is the directly-assigned approver. */
	userId?: string | null;
};

/** The role by which a person is entitled to approve a step. | Type | Description | | --- | --- | | `reportingManager` | The buyer's reporting manager. | | `costCenterOwner` | The owner of the invoice's cost center. | | `accountOwner` | The company's account owner. | | `user` | A specific named… */
export type SpendeskApproverType = string;

/** When money moves via a card being charged or with a wire-transfer, a Settlement is be created. If there were any fees for this transaction, such as FX fees, they will be recorded as a Bank fee. Each item is an append-only entry: a correction adds an entry for the difference, which can be zero or… */
export type SpendeskBankFee = {
	/** Amount of the fee, always in wallet currency. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
	amount?: SpendeskPriceAmount | null;
	/** ID of the bank fee this entry belongs to. */
	bankFeeId?: string | null;
	/** Date and time of this entry: when the bank fee was incurred for its first entry, and when it was corrected for a correction entry. */
	chargedAt?: SpendeskDateTime | null;
	currency?: SpendeskCurrency | null;
	/** ID of this bank fee entry. One bank fee can have several entries; group them with bankFeeId. */
	id?: string | null;
	/** `fxFee` refers to fees incurred by a payment in a foreign currency, and `atmFee` refers to fees incurred at an atm, e.g. to withdraw cash. */
	kind?: string | null;
	/** The ID of the Settlement related to this bank fee. */
	settlementId?: string | null;
};

/** Status of the payable in the Spendesk flow. | Status | Description | | ---|--- | | `created` | Payable (approved expense) has been created. There is no accounting or supplier information on the payable in this state. | | `prepared` | Payable has been prepared (enriched with accounting and… */
export type SpendeskBookkeepingStatus = string;

export type SpendeskBulkCreateSupplierCreatedItem = {
	outcome?: string | null;
	supplier?: SpendeskSupplierInfoBase | null;
};

export type SpendeskBulkCreateSupplierErrorItem = {
	details?: SpendeskJsonValue | null;
	id?: string | null;
	outcome?: string | null;
	reason?: string | null;
};

export type SpendeskBulkCreateSuppliersResponse = {
	/** Per-supplier outcome for each create (created or error). */
	items?: Array<
		SpendeskBulkCreateSupplierCreatedItem | SpendeskBulkCreateSupplierErrorItem
	> | null;
};

export type SpendeskBulkUpdatePayablesBookkeepingStatusFullSuccess = {
	/** List of payables with the update outcome */
	updatedPayables?: Array<SpendeskUpdatePayableBookkeepingStatusSuccess> | null;
};

export type SpendeskBulkUpdatePayablesBookkeepingStatusPartialSuccess = {
	/** List of payables with the update outcome */
	updatedPayables?: Array<
		| SpendeskUpdatePayableBookkeepingStatusSuccess
		| SpendeskUpdatePayableBookkeepingStatusFailure
	> | null;
};

export type SpendeskBulkUpdateSettlementsStateFullSuccess = {
	/** List of settlements with their update outcomes. */
	updatedSettlements?: Array<SpendeskUpdateSettlementStateSuccess> | null;
};

export type SpendeskBulkUpdateSettlementsStatePartialSuccess = {
	/** List of settlements with their update outcomes. */
	updatedSettlements?: Array<
		SpendeskUpdateSettlementStateSuccess | SpendeskUpdateSettlementStateFailure
	> | null;
};

export type SpendeskBulkUpdateSupplierErrorItem = {
	details?: SpendeskJsonValue | null;
	id?: string | null;
	outcome?: string | null;
	reason?: string | null;
};

export type SpendeskBulkUpdateSupplierSuccessItem = {
	outcome?: string | null;
	supplier?: {
		id?: string | null;
	} | null;
};

export type SpendeskBulkUpdateSuppliersResponse = {
	/** Per-supplier outcome for each update. */
	items?: Array<
		SpendeskBulkUpdateSupplierSuccessItem | SpendeskBulkUpdateSupplierErrorItem
	> | null;
};

/** The internal Spendesk member the invoice is assigned to — the "buyer", i.e. the person the spend is for and who is accountable for it. Distinct from the supplier (the external counterparty). This holds however the invoice was created: a member who submitted it, or the member an… */
export type SpendeskBuyerRef = {
	email?: string | null;
	firstName?: string | null;
	id?: string | null;
	lastName?: string | null;
};

/** A procurement contract, as the user the token acts for sees it in Spendesk. */
export type SpendeskContract = {
	/** Decimal amount in `currency` major units, e.g. `"12000.50"`. Null when the user may not see contract amounts. */
	amount?: string | null;
	/** Whether the contract renews automatically. */
	autoRenew?: boolean | null;
	/** The contract this one was automatically renewed from, or null. */
	autorenewedFromContractId?: string | null;
	/** The Spendesk user who owns the contract, or null. */
	businessOwner?: {
		/** The Spendesk user ID. */
		id?: string | null;
	} | null;
	/** Free-text comments. */
	comments?: string | null;
	/** The Spendesk company the contract belongs to, or null when it is shared by every company of the organisation. */
	companyId?: string | null;
	/** The contract number shown in Spendesk. */
	contractNumber?: number | null;
	/** ISO 8601 UTC timestamp of the contract creation. */
	createdAt?: string | null;
	/** Three-letter ISO 4217 currency of `amount`. Null when the user may not see contract amounts. */
	currency?: string | null;
	/** The day the contract ends (YYYY-MM-DD). */
	endDate?: string | null;
	/** The contract files. Empty when the user may not see contract files. */
	files?: Array<{
		/** The file ID. */
		id?: string | null;
		/** The file MIME type. */
		mimetype?: string | null;
		/** The file name. */
		name?: string | null;
		/** ISO 8601 UTC timestamp of the upload, or null. */
		uploadedAt?: string | null;
	}> | null;
	/** Decimal exchange rate of `currency`. Null when the user may not see contract amounts. */
	fxRate?: string | null;
	/** The contract ID. */
	id?: string | null;
	/** The contract name. */
	name?: string | null;
	/** The last day to give notice (YYYY-MM-DD). */
	noticeDate?: string | null;
	/** The payment frequency. */
	paymentFrequency?: string | null;
	/** The payment method. */
	paymentMethod?: string | null;
	/** The payment terms. */
	paymentTerms?: string | null;
	/** The day of the renewal alert (YYYY-MM-DD). */
	renewalAlertDate?: string | null;
	/** Computed from the renewal progress at read time. It can change without `updatedAt` changing. */
	renewalStatus?: string | null;
	/** The day of the second renewal alert (YYYY-MM-DD). */
	secondRenewalAlertDate?: string | null;
	/** The Spendesk users involved in the contract. */
	stakeholders?: Array<{
		/** The Spendesk user ID. */
		id?: string | null;
	}> | null;
	/** The day the contract starts (YYYY-MM-DD). */
	startDate?: string | null;
	/** Computed from the contract dates and termination at read time. It can change without `updatedAt` changing. */
	status?: string | null;
	/** The Spendesk suppliers of the vendor in the requested company. A vendor can map to several suppliers. */
	supplierIds?: Array<string> | null;
	/** The day the contract was terminated (YYYY-MM-DD). */
	terminatedAt?: string | null;
	/** The contract type. */
	type?: string | null;
	/** ISO 8601 UTC timestamp of the last change to the contract, its files or its stakeholders. It does not move when only `status`, `renewalStatus`, `vendor.name` or `supplierIds` change, as they are read live. */
	updatedAt?: string | null;
	/** The vendor the contract is signed with. */
	vendor?: {
		/** The vendor ID. */
		id?: string | null;
		/** The vendor name. */
		name?: string | null;
	} | null;
};

/** A short-lived link to download a contract file. */
export type SpendeskContractFileDownloadUrl = {
	/** ISO 8601 UTC timestamp after which `url` no longer works. */
	expiresAt?: string | null;
	/** Pre-signed download URL. It stops working at `expiresAt`: download promptly and request a new one rather than storing it. */
	url?: string | null;
};

/** Forward-only cursor pagination metadata. */
export type SpendeskContractsMeta = {
	/** Cursor of the next page, to pass as `cursor`. Null only when the end of the list is reached. */
	nextCursor?: string | null;
};

/** Reference to a cost center (the internal unit that bears the cost). */
export type SpendeskCostCenterRef = {
	/** Cost-center id. Use `GET /v1/cost-centers` to resolve full details. */
	id?: string | null;
	/** Cost-center display name. */
	name?: string | null;
};

export type SpendeskCreatedUserItem = {
	outcome?: string | null;
	user?: {
		email?: string | null;
		id?: string | null;
		/** Always `pending` until the user accepts their invitation. */
		status?: string | null;
	} | null;
};

/** If the payment was made in a foreign currency, this amount will be the one in the payment currency. Three-letter [ISO currency codes](https://www.iso.org/iso-4217-currency-codes.html). */
export type SpendeskCurrency = string;

/** Count and amount totals for the matching invoices in a single currency. */
export type SpendeskCurrencyTotal = {
	/** Sum over the matching invoices in this currency of each invoice's gross amount minus its settled payments and the credit notes deducted from it, floored at 0 per invoice, and 0 for an invoice already paid. It is computed the same way at every stage, so with no `stage` filter it includes rejected… */
	amountDue?: SpendeskPriceAmount | null;
	/** Number of matching invoices denominated in this currency. */
	count?: number | null;
	currency?: SpendeskCurrency | null;
	/** Sum of `grossAmount` over the matching invoices in this currency. */
	grossAmount?: SpendeskPriceAmount | null;
	/** Sum of `netAmount` over the matching invoices in this currency. Invoices with a null `netAmount` (older invoices with no recorded net amount, and every credit note) add 0, so this is a lower bound and `grossAmount` minus `netAmount` is not the tax total. */
	netAmount?: SpendeskPriceAmount | null;
};

/** String containing a date expressed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format like `2023-05-12`. */
export type SpendeskDate = string;

/** String containing a UTC datetime expressed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format like `2023-05-12T14:06:40Z`. */
export type SpendeskDateTime = string;

/** Status of the supporting document — the supplier's invoice or credit-note file — that justifies the payable for audit and tax purposes. Only meaningful once the invoice has an accounting payable — the invoice's `documentaryEvidenceStatus` field itself is null for invoices that don't have one… */
export type SpendeskDocumentaryEvidenceStatus = string;

/** Result of an individual entity update attempt */
export type SpendeskEntityUpdateResult =
	| {
			/** ID of the entity */
			id?: string | null;
			/** Entity was successfully updated */
			result?: string | null;
	  }
	| {
			/** ID of the entity */
			id?: string | null;
			/** Reason why the entity was skipped */
			reason?: string | null;
			/** Entity was skipped */
			result?: string | null;
	  }
	| {
			error?: SpendeskErrorDetails | null;
			/** ID of the entity */
			id?: string | null;
			/** Reason why the entity update failed */
			reason?: string | null;
			/** Entity update failed */
			result?: string | null;
	  };

/** Error details object */
export type SpendeskErrorDetails = {
	/** Error message describing the issue */
	message?: string | null;
	/** Name of the error */
	name?: string | null;
};

export type SpendeskExpenseCategoryFieldV2 = {
	/** ISO 8601 UTC timestamp of when the field was archived, or null. */
	archivedAt?: SpendeskDateTime | null;
	/** ISO 8601 UTC timestamp of when the field was created, or null. */
	createdAt?: SpendeskDateTime | null;
	/** The expense category field ID. */
	id?: string | null;
	/** Whether the field is mandatory. */
	isRequired?: boolean | null;
	/** Whether the field is configured as splittable (stored setting). Does not indicate whether analytical split is enabled for the company. */
	isSplittable?: boolean | null;
	/** The expense category field name. */
	name?: string | null;
	/** ISO 8601 UTC timestamp of when the field was last updated, or null. */
	updatedAt?: SpendeskDateTime | null;
};

/** Reference to an expense category — the customer's spend taxonomy (e.g. Software, Travel, Meals) used for accounting and analytics. Distinct from the cost center (which bears the cost) and from analytical fields (free custom dimensions). */
export type SpendeskExpenseCategoryRef = {
	/** Expense-category id. Use `GET /v1/expense-categories` to resolve full details. */
	id?: string | null;
	/** Expense-category display name. */
	name?: string | null;
};

export type SpendeskExpenseCategoryV2 = {
	/** Cost centers the expense category is restricted to. An empty array means it is available to every cost center, not none. */
	costCenters?: Array<{
		/** The cost center ID. */
		id?: string | null;
		/** The cost center name. */
		name?: string | null;
	}> | null;
	/** The expense category ID. */
	id?: string | null;
	/** Whether the expense category is archived. */
	isArchived?: boolean | null;
	/** The expense category name. */
	name?: string | null;
};

/** Forward-only cursor pagination metadata. */
export type SpendeskExpenseCategoryV2CursorPagination = {
	/** Whether a further page exists. Equivalent to `nextCursor !== null`. */
	hasNextPage?: boolean | null;
	/** Maximum number of categories requested for this page. */
	limit?: number | null;
	/** Cursor to pass as `cursor` to fetch the next page, or null on the last page. */
	nextCursor?: string | null;
	/** Ready-to-follow URL for the next page (same filters + `cursor`), or null. */
	nextUrl?: string | null;
};

export type SpendeskExpenseCategoryV2Meta = {
	pagination?: SpendeskExpenseCategoryV2CursorPagination | null;
};

/** Accounting-export state — whether the invoice has been exported to the customer's accounting system or ERP. Independent of `stage` and `paymentStatus`. The ledger posting date is `accountingDate`; the export timestamp is `exportedAt`. Only meaningful once the invoice has an accounting payable —… */
export type SpendeskExportStatus = string;

/** Full representation of an intake, returned by the detail endpoint. A superset of `intakeSummary`, adding the received documents and line items. */
export type SpendeskIntake = {
	/** Link to this intake in the Spendesk invoice inbox. */
	appUrl?: string | null;
	/** Id of the member the intake is assigned to — the person expected to complete and submit it. An id, not a name: resolve it with [Get Users](/reference/v1-get-users), which needs the `user:read` scope in addition to the intake read scope. Null while unassigned. */
	assigneeId?: string | null;
	/** Id of the company entity that received the document. */
	companyId?: string | null;
	/** For a corrective document (e.g. a credit note cancelling or amending an earlier invoice): id of the intake it corrects. Null otherwise. */
	correctsIntakeId?: string | null;
	/** When the intake was received by Spendesk (ingestion time, not `issueDate`). */
	createdAt?: SpendeskDateTime | null;
	/** The supplier's credit-note number as printed on the document. Null if not captured or the document is not a credit note. */
	creditNoteNumber?: string | null;
	/** Currency the document is denominated in. Null until captured, and also null when the captured value is not a three-letter code. */
	currency?: SpendeskCurrency | null;
	/** Files received as part of the intake. Empty when no file is available. Download links are short-lived — see `downloadUrl`. */
	documents?: Array<SpendeskIntakeDocument> | null;
	/** Date by which the document must be paid, per the supplier's payment terms. Null until captured or when no due date applies. */
	dueDate?: SpendeskDate | null;
	/** Total amount including tax, in `currency`'s smallest unit. Null until captured, and also null, even once captured, whenever `currency` is null or a code Spendesk does not support. */
	grossAmount?: SpendeskPriceAmount | null;
	id?: SpendeskIntakeId | null;
	/** The supplier's invoice number as printed on the document. Null if not captured or the document is not an invoice. */
	invoiceNumber?: string | null;
	/** Date the supplier issued the document, as printed on it (emission date). Null until captured. */
	issueDate?: SpendeskDate | null;
	/** Lines of the invoice, when any are held. Null when none were extracted or supplied, and always null on receipts and on e-invoiced intakes (`source` `eInvoice`): line items are only held for invoices and credit notes received by email or API, so a null there does not mean the document has no… */
	lineItems?: Array<SpendeskIntakeLineItem> | null;
	/** How the line items were obtained. Null when none are held, or when they predate this field being recorded. */
	lineItemsSource?: string | null;
	/** Total amount before tax, in `currency`'s smallest unit. Null until captured, and also null, even once captured, whenever `currency` is null or a code Spendesk does not support. */
	netAmount?: SpendeskPriceAmount | null;
	/** Amount actually left to pay the supplier after deductions recorded on the document (e.g. an advance already paid, or an applied credit note), in `currency`'s smallest unit. Equals `grossAmount` when there are none. Only ever populated for intakes ingested through e-invoicing: it is always null… */
	netPayableAmount?: SpendeskPriceAmount | null;
	/** Id of the accounting payable the intake ultimately produced, resolvable via the payables API. Null whenever none is known, which is common even at `stage: processed` — that stage also holds refused and deleted intakes, which never produce one. On [List… */
	payableId?: string | null;
	/** Id of the purchase order the intake is matched against. Null when none. */
	purchaseOrderId?: string | null;
	/** The document the intake produced or was linked to. Null while the intake is in progress, and stays null for an intake that ends `refused` or `deleted` without producing one. Always null at `status: processed`, which records a controller clearing the to-process queue rather than a document being… */
	resultingDocument?: SpendeskIntakeResultingDocument | null;
	/** How the document reached Spendesk, or null when not recorded. */
	source?: SpendeskIntakeSource | null;
	stage?: SpendeskIntakeStage | null;
	status?: SpendeskIntakeStatus | null;
	/** The supplier that issued the document. Null when no supplier has been identified yet. */
	supplier?: SpendeskIntakeSupplier | null;
	type?: SpendeskIntakeType | null;
	/** When any field on the intake last changed. Null when never updated. */
	updatedAt?: SpendeskDateTime | null;
};

/** A file received as part of the intake (the invoice, credit note or receipt itself, or a companion file). Unlike invoice attachments, documents carry no `id` — the underlying storage exposes no stable per-file identifier. */
export type SpendeskIntakeDocument = {
	/** Time-limited pre-signed URL to download the file. Expires at most 3 hours after the response is issued — download promptly and do not persist the URL (re-fetch the intake for a fresh one). */
	downloadUrl?: string | null;
	/** Filename of the document, and the name it saves as when downloaded via `downloadUrl`. This is the original filename when one was captured at ingestion; otherwise a generated identifier with an extension derived from the mime type. Not guaranteed unique within this array. */
	fileName?: string | null;
	/** MIME type of the file (e.g. `application/pdf`, `application/xml` for e-invoices). */
	mimeType?: string | null;
};

/** Opaque unique identifier of an intake. */
export type SpendeskIntakeId = string;

/** A single line of the invoice. Amounts are decimals in the intake's `currency`, not minor units, because they are transcribed as they appear on the document. */
export type SpendeskIntakeLineItem = {
	/** Line description. */
	description?: string | null;
	/** Quantity. */
	quantity?: number | null;
	/** Tax amount. */
	taxAmount?: number | null;
	/** Tax rate, as a percentage between 0 and 100. */
	taxRate?: number | null;
	/** Line total, excluding tax. */
	totalAmountWithoutTax?: number | null;
	/** Unit price, excluding tax. */
	unitPriceWithoutTax?: number | null;
};

/** The document the intake produced or was linked to once processing completed. Use `type` to pick the API to resolve `id` against. `invoice` and `creditNote` ids both resolve through the invoice detail endpoint, which returns credit notes with `type` `creditNote`; a `creditNote` id can… */
export type SpendeskIntakeResultingDocument = {
	/** Id of the resulting document. */
	id?: string | null;
	/** Kind of resulting document. | Type | Description | | --- | --- | | `invoice` | A supplier invoice to pay. | | `creditNote` | A supplier credit note. | | `expenseClaim` | An employee expense claim. | | `cardPayment` | An existing card payment the document was attached to as its receipt. | */
	type?: string | null;
};

/** How the document reached Spendesk. | Source | Description | | --- | --- | | `eInvoice` | Delivered through an e-invoicing network (e.g. Peppol or a French PDP). | | `email` | Sent or forwarded to the company's invoice inbox email address. | | `api` | Created programmatically via this API. | */
export type SpendeskIntakeSource = string;

/** Coarse lifecycle stage of the intake, derived from `status`. | Stage | Statuses | Description | | --- | --- | --- | | `inInbox` | `received`, `assigned`, `disputed`, `assignation_rejected`, `supplier_disputed`, `validating` | Awaiting action in the invoice inbox, or submitted and still under… */
export type SpendeskIntakeStage = string;

/** Fine-grained processing status of the intake — the raw underlying status values, exposed verbatim (hence the snake_case). For most integrations the coarser `stage` is easier to work with. | Status | Description | | --- | --- | | `received` | Landed in the invoice inbox, not yet assigned to a… */
export type SpendeskIntakeStatus = string;

/** A received supplier document (invoice, credit note or receipt) being reviewed and processed — compact representation returned by the list endpoint. Fields extracted from the document (amounts, dates, numbers, supplier) are null until captured. New fields may be added over time. */
export type SpendeskIntakeSummary = {
	/** Link to this intake in the Spendesk invoice inbox. */
	appUrl?: string | null;
	/** Id of the member the intake is assigned to — the person expected to complete and submit it. An id, not a name: resolve it with [Get Users](/reference/v1-get-users), which needs the `user:read` scope in addition to the intake read scope. Null while unassigned. */
	assigneeId?: string | null;
	/** Id of the company entity that received the document. */
	companyId?: string | null;
	/** For a corrective document (e.g. a credit note cancelling or amending an earlier invoice): id of the intake it corrects. Null otherwise. */
	correctsIntakeId?: string | null;
	/** When the intake was received by Spendesk (ingestion time, not `issueDate`). */
	createdAt?: SpendeskDateTime | null;
	/** The supplier's credit-note number as printed on the document. Null if not captured or the document is not a credit note. */
	creditNoteNumber?: string | null;
	/** Currency the document is denominated in. Null until captured, and also null when the captured value is not a three-letter code. */
	currency?: SpendeskCurrency | null;
	/** Date by which the document must be paid, per the supplier's payment terms. Null until captured or when no due date applies. */
	dueDate?: SpendeskDate | null;
	/** Total amount including tax, in `currency`'s smallest unit. Null until captured, and also null, even once captured, whenever `currency` is null or a code Spendesk does not support. */
	grossAmount?: SpendeskPriceAmount | null;
	id?: SpendeskIntakeId | null;
	/** The supplier's invoice number as printed on the document. Null if not captured or the document is not an invoice. */
	invoiceNumber?: string | null;
	/** Date the supplier issued the document, as printed on it (emission date). Null until captured. */
	issueDate?: SpendeskDate | null;
	/** Total amount before tax, in `currency`'s smallest unit. Null until captured, and also null, even once captured, whenever `currency` is null or a code Spendesk does not support. */
	netAmount?: SpendeskPriceAmount | null;
	/** Amount actually left to pay the supplier after deductions recorded on the document (e.g. an advance already paid, or an applied credit note), in `currency`'s smallest unit. Equals `grossAmount` when there are none. Only ever populated for intakes ingested through e-invoicing: it is always null… */
	netPayableAmount?: SpendeskPriceAmount | null;
	/** Id of the accounting payable the intake ultimately produced, resolvable via the payables API. Null whenever none is known, which is common even at `stage: processed` — that stage also holds refused and deleted intakes, which never produce one. On [List… */
	payableId?: string | null;
	/** Id of the purchase order the intake is matched against. Null when none. */
	purchaseOrderId?: string | null;
	/** The document the intake produced or was linked to. Null while the intake is in progress, and stays null for an intake that ends `refused` or `deleted` without producing one. Always null at `status: processed`, which records a controller clearing the to-process queue rather than a document being… */
	resultingDocument?: SpendeskIntakeResultingDocument | null;
	/** How the document reached Spendesk, or null when not recorded. */
	source?: SpendeskIntakeSource | null;
	stage?: SpendeskIntakeStage | null;
	status?: SpendeskIntakeStatus | null;
	/** The supplier that issued the document. Null when no supplier has been identified yet. */
	supplier?: SpendeskIntakeSupplier | null;
	type?: SpendeskIntakeType | null;
	/** When any field on the intake last changed. Null when never updated. */
	updatedAt?: SpendeskDateTime | null;
};

/** The supplier (counterparty) that issued the document, as identified on the intake. `id` and `name` are independently nullable — the object may be present with either field null. */
export type SpendeskIntakeSupplier = {
	/** Supplier id, resolvable via `GET /v1/suppliers/{id}`. Null when the supplier named on the document has not been matched to a supplier record yet. */
	id?: string | null;
	/** Supplier name as identified on the document. Null when no name has been captured yet. */
	name?: string | null;
};

/** Kind of document the intake carries. | Type | Description | | --- | --- | | `invoice` | A supplier invoice: an amount the company owes the supplier for goods or services. | | `creditNote` | A supplier credit note: a document that reduces an amount owed to the supplier (a refund, cancellation, or… */
export type SpendeskIntakeType = string;

/** Forward-only cursor pagination metadata. */
export type SpendeskIntakesCursorPagination = {
	/** Whether more results exist after this page. Convenience for `nextCursor != null`. */
	hasNextPage?: boolean | null;
	/** Page size that was applied. */
	limit?: number | null;
	/** Cursor for the next page, or null when there are no more results. */
	nextCursor?: string | null;
	/** Ready-to-follow URL for the next page (same filters + `cursor`), or null. */
	nextUrl?: string | null;
};

/** Meta object describing the intake list pagination. */
export type SpendeskIntakesMeta = {
	pagination?: SpendeskIntakesCursorPagination | null;
};

/** Full representation of an invoice, returned by the detail endpoint. A superset of `invoiceSummary`, adding line items, the tax breakdown, currency conversion (FX), the payment history, the approval chain, accounting links, attachments and custom fields. */
export type SpendeskInvoice = {
	/** Posting date — the date the invoice is booked in the accounting ledger, which fixes the fiscal period it falls into. May differ from `issueDate`. Null until the invoice has an accounting payable (see `payableId`). Not the export date; see `exportedAt`. */
	accountingDate?: SpendeskDate | null;
	/** Outstanding balance still to be settled (`grossAmount` minus `amountPaid` minus any credit notes deducted from the invoice, floored at 0), in `currency`'s smallest unit. Zero when fully paid, including when the invoice is marked paid. On credit notes it equals their negative `grossAmount`. Null… */
	amountDue?: SpendeskPriceAmount | null;
	/** Amount settled so far, in `currency`'s smallest unit: Spendesk's stored total of settled payments in the invoice `currency`, not a sum of `payments` (returned payments and payments in another currency are excluded, and a transfer returned late can leave a negative `paid` row that this total… */
	amountPaid?: SpendeskPriceAmount | null;
	/** Allocation of the invoice total across cost centers and analytical-field values. Empty when the invoice is not split. Set independently of `costCenter`, so a split can name a different cost center. */
	analyticalSplits?: Array<SpendeskInvoiceAnalyticalSplit> | null;
	approval?: SpendeskApproval | null;
	/** Supporting files. Any without a download link is omitted, so may be partial. */
	attachments?: Array<SpendeskInvoiceAttachment> | null;
	/** The internal member the invoice is assigned to (the buyer), or null. */
	buyer?: SpendeskBuyerRef | null;
	/** When the invoice was cancelled/voided, or null if it is still active. */
	cancelledAt?: SpendeskDateTime | null;
	/** Cost center the invoice is coded to, or null when none is set. Set independently of `analyticalSplits`: the two are not reconciled and can disagree. */
	costCenter?: SpendeskCostCenterRef | null;
	/** When the invoice record was created in Spendesk (ingest/submission time, not the issue date). */
	createdAt?: SpendeskDateTime | null;
	/** Null only on a draft (`stage` `pendingApproval`) with no currency set yet. Every amount on the invoice is then null too, because an amount can't be stated without its currency. */
	currency?: SpendeskCurrency | null;
	/** Free-text description/purpose of the invoice. */
	description?: string | null;
	/** Always null today, even if disputed (`stage` then shows `disputed`). */
	dispute?: SpendeskInvoiceDispute | null;
	/** Null until the invoice has an accounting payable (see `payableId`) — there is nothing to attach evidence to yet for an invoice pending approval. */
	documentaryEvidenceStatus?: SpendeskDocumentaryEvidenceStatus | null;
	/** Date by which the invoice must be paid, per the supplier's payment terms. Null when no due date is known. */
	dueDate?: SpendeskDate | null;
	/** Expense categories the invoice is coded to, sorted by name. Empty when none is set. A split invoice can carry several, one per split. These ids are the ones the `expenseCategoryId` filter matches. Only the company's current expense-category field counts: if it is changed or removed, past… */
	expenseCategories?: Array<SpendeskExpenseCategoryRef> | null;
	/** Null until the invoice has an accounting payable (see `payableId`) — an invoice pending approval has nothing to export yet, which is distinct from `pending` (a payable exists but hasn't been exported). */
	exportStatus?: SpendeskExportStatus | null;
	/** When the invoice was exported to the accounting system, or null if not exported. */
	exportedAt?: SpendeskDateTime | null;
	/** `grossAmount` converted into the company entity's functional currency, in that currency's smallest unit. For accounting/reporting only — the supplier is paid `grossAmount` in `currency`, not this. Equal to `grossAmount` when the invoice is already in the functional currency. Null until the… */
	functionalAmount?: SpendeskPriceAmount | null;
	/** The company entity's functional currency — its primary currency for accounting and reporting. Equals `currency` when no conversion is needed. Null until the invoice has an accounting payable (see `payableId`). */
	functionalCurrency?: SpendeskCurrency | null;
	/** Rate used to convert `currency` into `functionalCurrency`, applied as `functionalAmount` is approximately `grossAmount x functionalExchangeRate`. 1 when both currencies match. Null until the invoice has an accounting payable (see `payableId`). */
	functionalExchangeRate?: number | null;
	/** Total amount including tax (`netAmount` + `taxAmount`), in `currency`'s smallest unit. Positive for invoices (owed to the supplier); negative for credit notes (owed to the company). Null when the invoice has no gross amount yet (draft/incomplete). */
	grossAmount?: SpendeskPriceAmount | null;
	id?: SpendeskInvoiceId | null;
	/** Supplier's invoice/credit-note number. Null if not captured. */
	invoiceNumber?: string | null;
	/** Date the supplier issued the invoice, as printed on the document (emission date). Null only on a draft (`stage` `pendingApproval`) with no issue date set yet. */
	issueDate?: SpendeskDate | null;
	/** The invoice's line items — always at least one. A non-itemised invoice is represented as a single line covering the whole amount. Lines carry no accounting coding (see `costCenter` and `analyticalSplits`); line `netAmount`/`taxAmount` sum to the header totals, except when the header total itself… */
	lineItems?: Array<SpendeskLineItem> | null;
	/** Total before tax, in `currency`'s smallest unit. Can be null in any state, not only draft/incomplete: always for credit notes, and for older invoices whose net amount was never recorded. */
	netAmount?: SpendeskPriceAmount | null;
	/** Id of the accounting payable this invoice produced, resolvable via the payables API. Null until the invoice has passed approval/controller validation and a payable has been created — not merely "not yet booked" in the accounting sense. One invoice maps to exactly one payable — line items and… */
	payableId?: string | null;
	paymentStatus?: SpendeskPaymentStatus | null;
	/** The payment history/plan. Empty until payments exist, and for older invoices not yet backfilled. `paymentStatus` and `amountPaid` aggregate these entries, except when this array is empty, where they come from the stored payment status (`amountDue` also deducts credit notes applied to the… */
	payments?: Array<SpendeskPayment> | null;
	/** Purchase orders this invoice is matched against (two/three-way match). Empty when the invoice references no PO. May hold several when one invoice consolidates multiple POs. */
	purchaseOrders?: Array<SpendeskPurchaseOrderRef> | null;
	/** Finance/controller review, or null if none has been recorded. */
	review?: SpendeskReview | null;
	stage?: SpendeskInvoiceStage | null;
	/** Null only on a draft (`stage` `pendingApproval`) with no supplier set yet. */
	supplier?: SpendeskSupplierRef | null;
	/** Total tax, in `currency`'s smallest unit, derived as `grossAmount - netAmount` (not summed from `lineItems`). For the tax-by-rate breakdown (VAT-return view), group the line items by `taxRate`. Null whenever `netAmount` or `grossAmount` is null, so in any state for credit notes and older… */
	taxAmount?: SpendeskPriceAmount | null;
	type?: SpendeskInvoiceType | null;
	/** When any field on the invoice record last changed. */
	updatedAt?: SpendeskDateTime | null;
};

/** One allocation of the whole invoice to a cost center and/or analytical-field values, as a share of its total. Splits apply to the invoice as a whole, not to individual line items. */
export type SpendeskInvoiceAnalyticalSplit = {
	/** Analytical-field values set on this split. */
	analyticalProperties?: Array<SpendeskAnalyticalProperty> | null;
	/** Cost center this share is allocated to, or null when the split only sets analytical-field values. */
	costCenter?: SpendeskCostCenterRef | null;
	/** Percentage of the invoice allocated to this split, from 0 to 100 (e.g. `25` means 25%). The splits of an invoice add up to 100. */
	percentage?: number | null;
};

/** A file supporting the invoice (documentary evidence). An invoice may have several. */
export type SpendeskInvoiceAttachment = {
	/** Pre-signed URL to download the file, valid for at most 3 hours from when it was generated. Invoice responses are cached, so a re-fetch shortly after may return the same URL — download promptly and do not persist it. */
	downloadUrl?: string | null;
	fileName?: string | null;
	id?: string | null;
	/** MIME type of the file (e.g. `application/pdf`, `application/xml` for e-invoices). */
	mimeType?: string | null;
};

/** Details of a dispute on the invoice (contested amount, duplicate, goods/services not received, quality issue…), overlaying whatever approval/payment state the invoice holds. Not populated yet: the invoice `dispute` field is always null for now, even on an invoice in dispute with the supplier… */
export type SpendeskInvoiceDispute = {
	/** When the dispute was raised. */
	disputedAt?: SpendeskDateTime | null;
	/** Member who raised the dispute. */
	disputedBy?: string | null;
	/** Human-readable reason/comment for the dispute, if recorded. */
	reason?: string | null;
	/** Machine-readable reason the invoice is disputed (e.g. a standard dispute-reason code). Not enumerated — treat as an opaque, extensible code. Null when only a free-text reason exists. */
	reasonCode?: string | null;
};

/** Opaque unique identifier of an invoice. */
export type SpendeskInvoiceId = string;

/** Where the invoice or credit note is in its lifecycle; exactly one value at a time. `paymentStatus` and `exportStatus` move in parallel. | Stage | Description | | --- | --- | | `pendingApproval` | Awaiting a decision in the approval workflow. | | `inReview` | Approved, waiting for the controller… */
export type SpendeskInvoiceStage = string;

/** Compact representation of an invoice, returned by the list endpoint. */
export type SpendeskInvoiceSummary = {
	/** Placeholder on this list endpoint, not the actual outstanding balance: it is derived from `paymentStatus` only, 0 when `paid`, otherwise the full `grossAmount`, so a `partiallyPaid` invoice reports its whole gross. Never treat or sum it as the outstanding balance. Null when `grossAmount` is not… */
	amountDue?: SpendeskPriceAmount | null;
	/** Allocation of the invoice total across cost centers and analytical-field values. Empty when the invoice is not split. Set independently of `costCenter`, so a split can name a different cost center. */
	analyticalSplits?: Array<SpendeskInvoiceAnalyticalSplit> | null;
	/** Cost center the invoice is coded to, or null when none is set. Set independently of `analyticalSplits`: the two are not reconciled and can disagree. */
	costCenter?: SpendeskCostCenterRef | null;
	/** When the invoice record was created in Spendesk (ingest/submission time, not the issue date). */
	createdAt?: SpendeskDateTime | null;
	currency?: SpendeskCurrency | null;
	/** Free-text description/purpose of the invoice. */
	description?: string | null;
	/** Not populated yet: always null, even on a disputed invoice. */
	dispute?: SpendeskInvoiceDispute | null;
	/** Date by which the invoice must be paid, per the supplier's payment terms. Null when no due date is known. */
	dueDate?: SpendeskDate | null;
	/** Expense categories the invoice is coded to, sorted by name. Empty when none is set. A split invoice can carry several, one per split. These ids are the ones the `expenseCategoryId` filter matches. Only the company's current expense-category field counts: if it is changed or removed, past… */
	expenseCategories?: Array<SpendeskExpenseCategoryRef> | null;
	/** Total amount including tax (`netAmount` + `taxAmount`), in `currency`'s smallest unit. Positive for invoices (owed to the supplier); negative for credit notes (owed to the company). Null when the invoice has no gross amount yet (draft/incomplete). */
	grossAmount?: SpendeskPriceAmount | null;
	id?: SpendeskInvoiceId | null;
	/** Supplier's invoice/credit-note number. Null if not captured. */
	invoiceNumber?: string | null;
	/** Date the supplier issued the invoice, as printed on the document (emission date). */
	issueDate?: SpendeskDate | null;
	/** Total before tax, in `currency`'s smallest unit. Can be null in any state, not only draft/incomplete: always for credit notes, and for older invoices whose net amount was never recorded. */
	netAmount?: SpendeskPriceAmount | null;
	paymentStatus?: SpendeskPaymentStatus | null;
	/** Purchase orders this invoice is matched against. Empty when the invoice references no PO. */
	purchaseOrders?: Array<SpendeskPurchaseOrderRef> | null;
	stage?: SpendeskInvoiceStage | null;
	supplier?: SpendeskSupplierRef | null;
	/** Total tax, in `currency`'s smallest unit. Null whenever `netAmount` or `grossAmount` is null, so in any state for credit notes and older invoices with no recorded net amount. */
	taxAmount?: SpendeskPriceAmount | null;
	type?: SpendeskInvoiceType | null;
	/** When any field on the invoice record last changed. */
	updatedAt?: SpendeskDateTime | null;
};

/** Kind of document the record represents. | Type | Description | | --- | --- | | `invoice` | A supplier invoice: an amount the company owes the supplier for goods or services. Amounts are positive. | | `creditNote` | A supplier credit note: a document from the same supplier that reduces an amount… */
export type SpendeskInvoiceType = string;

/** Forward-only cursor pagination metadata. */
export type SpendeskInvoicesCursorPagination = {
	/** Whether more results exist after this page. Convenience for `nextCursor != null`. */
	hasNextPage?: boolean | null;
	/** Page size that was applied. */
	limit?: number | null;
	/** Cursor for the next page, or null when there are no more results. */
	nextCursor?: string | null;
	/** Ready-to-follow URL for the next page (same filters + `cursor`), or null. */
	nextUrl?: string | null;
};

/** Meta object describing the invoice list pagination. */
export type SpendeskInvoicesMeta = {
	pagination?: SpendeskInvoicesCursorPagination | null;
};

/** Aggregate figures over all invoices matching the filters, returned by `GET /v2/companies/:companyId/invoices/summary`. */
export type SpendeskInvoicesSummary = {
	/** Total number of matching invoices, across all currencies. */
	count?: number | null;
	/** Amount totals broken down by currency — one entry per currency present in the matching set. Amounts are never summed across currencies. Empty when nothing matches. */
	totalsByCurrency?: Array<SpendeskCurrencyTotal> | null;
};

/** A single line of the invoice, with its amounts and tax. Accounting coding is set on the whole invoice (see the invoice `costCenter`, `analyticalSplits` and `expenseCategories`), not per line. */
export type SpendeskLineItem = {
	/** Always empty: analytical-field values are set on the whole invoice, see the invoice `analyticalSplits`. */
	analyticalProperties?: Array<SpendeskAnalyticalProperty> | null;
	/** Always null: cost centers are set on the whole invoice, see the invoice `costCenter` and `analyticalSplits`. */
	costCenter?: SpendeskCostCenterRef | null;
	/** What the line is for. */
	description?: string | null;
	/** Always null: expense categories are set on the whole invoice, see the invoice `expenseCategories`. */
	expenseCategory?: SpendeskExpenseCategoryRef | null;
	/** Line amount including tax (`netAmount` + `taxAmount`), in `currency`'s smallest unit. Null when the invoice has no gross amount yet (draft/incomplete). */
	grossAmount?: SpendeskPriceAmount | null;
	/** Line amount before tax (`quantity` x `unitPrice`), in `currency`'s smallest unit. Null when no net amount was captured, which can happen in any state (e.g. the single header-derived line of a credit note or of an older invoice whose net was never recorded). */
	netAmount?: SpendeskPriceAmount | null;
	/** Quantity billed (may be fractional). */
	quantity?: number | null;
	/** Tax charged on this line, in `currency`'s smallest unit. Null when no net amount was captured, which can happen in any state (e.g. the single header-derived line of a credit note or of an older invoice whose net was never recorded), or when the gross amount is not known yet. */
	taxAmount?: SpendeskPriceAmount | null;
	taxRate?: SpendeskTaxRate | null;
	/** Price per unit before tax, in `currency`'s smallest unit. Null when no net amount was captured, which can happen in any state (e.g. the single header-derived line of a credit note or of an older invoice whose net was never recorded). */
	unitPrice?: SpendeskPriceAmount | null;
};

/** Meta object describing pagination */
export type SpendeskMeta = {
	pagination?: SpendeskPagination | null;
};

export type SpendeskPagination = {
	/** Page number */
	page?: number | null;
	/** Page size */
	pageSize?: number | null;
	/** Total amount of records for this collection */
	total?: number | null;
};

/** A payable is a short-term liability owed by a company to its creditors (suppliers or employees). Several types of payables are supported by Spendesk, e.g. Invoices, Credit Notes, Expense Claims, Physical card purchases, Single Use card purchases, Subscription card purchases, etc. */
export type SpendeskPayable = {
	/** This feature is not activated by default. If activated, `accounting date` field allows accountants to override the original expense date. In the `YYYY-MM-DD` format. */
	accountingDate?: string | null;
	/** An array of allocations for the payable. An expense payable can have a settlement or a reversal payable allocated to it. A reversal payable can have a settlement or an expense payable allocated to it. */
	allocations?: Array<
		| {
				/** Payable amount allocated to this settlement. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
				allocatedAmount?: SpendeskPriceAmount | null;
				/** The ID of the allocated settlement. */
				settlementId?: string | null;
				type?: string | null;
		  }
		| {
				/** Payable amount allocated to expenses. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
				allocatedAmount?: SpendeskPriceAmount | null;
				/** The ID of the Payable */
				payableId?: string | null;
				type?: string | null;
		  }
		| {
				/** Payable amount allocated to reversals. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
				allocatedAmount?: SpendeskPriceAmount | null;
				/** The ID of the Payable */
				payableId?: string | null;
				type?: string | null;
		  }
	> | null;
	/** Amortisation details for the payable, if applicable. */
	amortisation?: {
		date?: {
			/** Start date of the amortisation period. In the ISO 8601 date-time format. */
			from?: string | null;
			/** End date of the amortisation period. In the ISO 8601 date-time format. */
			to?: string | null;
		} | null;
	} | null;
	amount?: SpendeskPriceAmount | null;
	analyticalProperties?: Array<SpendeskAnalyticalProperties> | null;
	/** Link to this payable in the Spendesk web app. */
	appUrl?: string | null;
	bookkeepingStatus?: SpendeskBookkeepingStatus | null;
	/** The counterparty associated with the spending commitment, or null when unavailable. For expense claims, use its name as the merchant name only when type is supplier. counterparty is the employee being reimbursed; their accountPayable must not be used as a merchant creditor account. */
	commitmentCounterparty?: {
		name?: string | null;
		type?: string | null;
	} | null;
	/** The ID of the company (this could be a wallet or an entity). */
	companyId?: string | null;
	/** The ID of the cost center, if available. */
	costCenterId?: string | null;
	/** The name of the cost center, if available. */
	costCenterName?: string | null;
	/** A payable is due to either a supplier or an employee. */
	counterparty?: {
		accountPayable?: {
			/** Auxiliary code of the account payable, if available. */
			auxiliaryAccountCode?: string | null;
			/** Accounting code of the account payable. */
			generalAccountCode?: string | null;
			/** Internal Spendesk ID of the account payable. */
			id?: string | null;
		} | null;
		/** The ID of this counterparty. */
		id?: string | null;
		/** The name of this counterparty. */
		name?: string | null;
		/** The type of this counterparty. */
		type?: string | null;
	} | null;
	/** The timestamp of the creation of this payable. String containing a UTC datetime expressed in ISO 8601 format like `2023-05-12T14:06:40Z` (source `https://en.wikipedia.org/wiki/ISO_8601`). */
	createdAt?: string | null;
	/** Credit Note number, if available. */
	creditNoteNumber?: string | null;
	currency?: SpendeskCurrency | null;
	/** Description of the payable. */
	description?: string | null;
	/** The date this payable was first exported via an accounting export. In the [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format. */
	exportedAt?: string | null;
	/** IDs this payable has in external systems (ERPs), typically the ERP document number, one entry per system. Only present when `externalIds` is requested through `include`; an empty array means the payable has none. Only exported payables carry an ID, and payables exported before external IDs were… */
	externalIds?: Array<{
		/** ID of the payable in the external system (e.g. the ERP document number). */
		externalId?: string | null;
		/** The external system the ID belongs to (e.g. Netsuite, Xero). */
		provider?: string | null;
		/** Who recorded the mapping. `native_integration` means a native ERP sync owns it and keeps it up to date; `public_api` means it was set through the API. */
		source?: string | null;
		/** When this ID was last recorded or updated in Spendesk (ISO 8601), not the date of the document in the external system. */
		timestamp?: string | null;
	}> | null;
	functionalAmount?: SpendeskPriceAmount | null;
	functionalCurrency?: SpendeskCurrency | null;
	/** If the payment was made in a foreign currency, this will be the exchange rate that was applied when the payment was made. */
	functionalExchangeRate?: number | null;
	/** The ID of the Payable */
	id?: string | null;
	/** The date the invoice is due. In the `YYYY-MM-DD` format. */
	invoiceDueDate?: string | null;
	/** Invoice number, if available. */
	invoiceNumber?: string | null;
	/** Line items of the payable. */
	lineItems?: Array<SpendeskPayableLineItem> | null;
	/** Portion of the payable amount not yet covered by allocations, in the payable currency minor units (e.g. cents for EUR and USD, but yen for JPY). Zero means fully allocated. Absent if allocation tracking is unavailable for this payable. */
	outstandingAmount?: SpendeskPriceAmount | null;
	/** Same as `outstandingAmount` but expressed in the company's functional currency minor units. */
	outstandingFunctionalAmount?: SpendeskPriceAmount | null;
	/** For expenses - this is the date of the expense. For reversals - this is the date of the reversal. In the `YYYY-MM-DD` format. */
	payableDate?: string | null;
	/** Purchase order number linked to this invoice payable, if available. */
	purchaseOrderNumber?: string | null;
	/** Invoice number of an invoice that resulted in a credit note, if available. */
	referenceInvoiceNumber?: string | null;
	/** The ID of the team. */
	teamId?: string | null;
	/** The name of the team. */
	teamName?: string | null;
	/** Indicates the type of the payable. Type | Description | ---------|----------| `expenseClaim` | An expense claim submitted and approved | `invoicePurchase` | An invoice to pay submitted and approved | `creditNote` | A credit note submitted and approved | `singlePurchaseCard` | A purchase made… */
	type?: string | null;
	/** The ID of the Spendesk user who created this payable. */
	userId?: string | null;
	/** The current version of this payable. This is incremented every time the payable is modified. */
	version?: number | null;
};

export type SpendeskPayableLineItem = {
	/** Array of analytical properties for this line item. */
	analyticalProperties?: Array<SpendeskAnalyticalProperties> | null;
	/** The ID of the cost center, if available. */
	costCenterId?: string | null;
	/** The name of the cost center, if available. */
	costCenterName?: string | null;
	/** Expense account this line item is allocated to. */
	expenseAccount?: {
		/** Expense account accounting code. */
		code?: string | null;
		/** Expense account description. */
		description?: string | null;
		/** Expense account Spendesk internal ID. */
		id?: string | null;
	} | null;
	/** Financial amounts of the line item */
	financial?: {
		/** Gross amount of the line item (netAmount + vatAmount) Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
		grossAmount?: SpendeskPriceAmount | null;
		/** Net amount or the line iteam (grossAmount - vatAmount) Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
		netAmount?: SpendeskPriceAmount | null;
		/** Only exists when vatAmount was manually adjusted by the accountant. Is calculated as vatAmount - (netAmount * vatAccount.rate) and can be negative or positive. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
		vatAdjustmentAmount?: SpendeskPriceAmount | null;
		/** Amount of VAT calculated automatically or entered manually by the accountant. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
		vatAmount?: SpendeskPriceAmount | null;
	} | null;
	/** Reverse charge accounts can be used in place of VAT accounts. They always have a rate of 0%. */
	reverseChargeAccount?: {
		/** Account code used to credit the reverse charge to. */
		creditCode?: string | null;
		/** Account code used to debit the reverse charge to. */
		debitCode?: string | null;
		/** Reverse charge account description. */
		description?: string | null;
		/** Reverse charge account Spendesk internal ID. */
		id?: string | null;
	} | null;
	/** VAT account this line item is allocated to. */
	vatAccount?: {
		/** VAT account accounting code. */
		code?: string | null;
		/** VAT account description. */
		description?: string | null;
		/** VAT account Spendesk internal ID. */
		id?: string | null;
		/** VAT account rate in percent (e.g. 19.2%). */
		rate?: number | null;
	} | null;
};

export type SpendeskPayableQuery = {
	/** A list of statuses to filter payables by. */
	bookkeepingStatus?: Array<SpendeskBookkeepingStatus> | null;
	/** Period start date for the creation date. */
	createdFrom?: string | null;
	/** Period end date for the creation date, that will be defaulted to the end of day (so T23:59:59). */
	createdTo?: string | null;
	/** String containing a UTC datetime expressed in ISO 8601 format like `2023-05-12T14:06:40Z` (source `https://en.wikipedia.org/wiki/ISO_8601`). Returns payables exported after the given date. */
	exportedAfter?: SpendeskDateTime | null;
	/** Returns payables with a due date on or after the given date. */
	fromDueDate?: string | null;
	/** Period start date. */
	fromPayableDate?: string | null;
	/** When true, returns only payables with a settlement. When false, returns only payables without a settlement. */
	hasSettlement?: boolean | null;
	/** A list of payable IDs to filter by. */
	ids?: Array<string> | null;
	/** When true, returns only overdue payables. When false, returns only non-overdue payables. */
	isOverdue?: boolean | null;
	/** Determines by which field payables are sorted. */
	sortBy?: string | null;
	/** Determines in which order payables are sorted by. */
	sortOrder?: string | null;
	/** A list of supplier IDs to filter by. */
	supplierIds?: Array<string> | null;
	/** Returns payables with a due date on or before the given date. */
	toDueDate?: string | null;
	/** Period end date, no more than 31 days from `fromPayableDate` */
	toPayableDate?: string | null;
	/** A list of payable types to filter by. */
	type?: Array<string> | null;
	/** Returns payables modified after a given date. */
	updatedFrom?: string | null;
} | null;

/** A single payment settling (or scheduled to settle) the invoice. An invoice may be settled by one or several payments — a Spendesk instalment plan, or one or more payments recorded as made outside Spendesk. `source` distinguishes the two. A failed/cancelled attempt and its retry appear as… */
export type SpendeskPayment = {
	/** Amount of this payment, in `currency`'s smallest unit. Settled (`paid`) payments in the invoice `currency` normally sum to the invoice `amountPaid`, but a transfer returned late can leave a negative row that `amountPaid` ignores; on credit notes `amountPaid` is always 0 (null while `grossAmount`… */
	amount?: SpendeskPriceAmount | null;
	/** Currency this payment is made in — normally the invoice `currency`. */
	currency?: SpendeskCurrency | null;
	/** Fees incurred on this payment (transfer, FX, intermediary…). Empty when none. */
	fees?: Array<SpendeskPaymentFee> | null;
	/** Currency conversion applied; null when paid in the payment `currency`. */
	fx?: SpendeskPaymentFx | null;
	/** Unique identifier of the payment. */
	id?: string | null;
	/** Means of payment, or null if not yet determined. */
	method?: SpendeskPaymentMethod | null;
	/** Date the payment settled, except on a paid payment scheduled through Spendesk (`scheduledDate` set), where it is the scheduled date, not the date the bank settled the transfer, which can be later. Null if not yet settled. */
	paidDate?: SpendeskDate | null;
	/** Remittance reference sent with this payment so the supplier can reconcile it (often the supplier's payment reference or the invoice number). Null if none. */
	reference?: string | null;
	/** Date the payment is scheduled to be executed. Null for externally-recorded payments that were never scheduled through Spendesk. */
	scheduledDate?: SpendeskDate | null;
	source?: SpendeskPaymentSource | null;
	status?: SpendeskPaymentState | null;
	/** Why the payment failed or was returned; null for other states. */
	statusReason?: SpendeskPaymentStatusReason | null;
};

/** A fee incurred on the payment (deducted from the transfer or billed alongside it). */
export type SpendeskPaymentFee = {
	/** Fee amount, in `currency`'s smallest unit. */
	amount?: SpendeskPriceAmount | null;
	currency?: SpendeskCurrency | null;
	/** Kind of fee — `transfer` (bank/rail fee), `fx` (currency-conversion fee/spread), `intermediary` (correspondent-bank fee on international transfers), or `other`. */
	type?: string | null;
};

/** Currency conversion for this payment. Present only when the money actually moved in a currency different from the payment `currency`; null otherwise. The payment `amount`/`currency` are the invoice-side figures; these are the settlement side (what actually left the paying account). */
export type SpendeskPaymentFx = {
	/** Exchange rate applied, such that `settlementAmount` is approximately `amount x rate` (units of `settlementCurrency` per one unit of the payment `currency`). */
	rate?: number | null;
	/** Amount actually moved, in `settlementCurrency`'s smallest unit. */
	settlementAmount?: SpendeskPriceAmount | null;
	/** Currency actually debited from the paying account. */
	settlementCurrency?: SpendeskCurrency | null;
};

/** Means of payment. Extensible — new methods may be added over time, so treat unknown values defensively. `other` is a catch-all. */
export type SpendeskPaymentMethod = string;

/** Who executed the payment. | Source | Description | | --- | --- | | `spendesk` | Orchestrated and executed through Spendesk (scheduled, confirmed, transferred). | | `external` | Happened outside Spendesk (own bank, cash, another tool) and is recorded here for reporting/bookkeeping. External… */
export type SpendeskPaymentSource = string;

/** State of a single payment (see `paymentStatus` for the invoice-level settlement aggregate). Spendesk-executed payments (`source: spendesk`) traverse the full lifecycle; externally-recorded payments (`source: external`) are typically created directly as `paid`. | State | Description | | --- | ---… */
export type SpendeskPaymentState = string;

/** Settlement state, independent of where the money moved (Spendesk or elsewhere) and of `stage`. On a single invoice with `payments`, it is aggregated over settled (`paid`) payments in the invoice `currency` only; on the invoice list, on credit notes (which have no stored payment status, so always… */
export type SpendeskPaymentStatus = string;

/** Why a payment failed or was returned. Present for those states; null otherwise. */
export type SpendeskPaymentStatusReason = {
	/** Machine-readable reason/return code (e.g. an ACH return code like `R01`, or a bank rejection code). Opaque and extensible; null when only a message is available. */
	code?: string | null;
	/** Human-readable explanation (e.g. "Rejected", "Insufficient funds", "Invalid IBAN"). */
	message?: string | null;
};

/** If the payment was made in a foreign currency, this amount will be the one in the payment currency. Can contain a negative value in case of refunds. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
export type SpendeskPriceAmount = number;

/** Reference to a purchase order the invoice is matched against (two/three-way match). */
export type SpendeskPurchaseOrderRef = {
	/** Purchase-order id. */
	id?: string | null;
};

/** Finance/controller review that validates the invoice's data (amounts, coding, documentary evidence) for accounting. Distinct from `approval`, which authorises the spend — this checks the booking data. Null on the invoice when no review has been recorded. */
export type SpendeskReview = {
	/** When the review was completed. */
	validatedAt?: SpendeskDateTime | null;
	/** Member who validated the invoice. */
	validatedBy?: string | null;
};

/** A payable returned by the search endpoint. Discriminated union: either an expense or a reversal, identified by the kind field. */
export type SpendeskSearchPayable =
	| {
			/** Linked accounts-payable entry ID. */
			accountPayableId?: string | null;
			/** Date used for the accounting period. */
			accountingDate?: string | null;
			/** Allocations linked to this expense. `settlement` entries are cash paid; `reversal` entries are a credit note or card refund applied document-to-document, not money moved. */
			allocations?: Array<{
				allocationId?: string | null;
				amount?: SpendeskSearchPayableMoney | null;
				entityId?: string | null;
				entityType?: string | null;
			}> | null;
			/** Prepaid-expense amortisation schedule. */
			amortisation?: {
				date?: {
					from?: string | null;
					to?: string | null;
				} | null;
			} | null;
			/** Original transaction amount in currency minor units. */
			amount?: SpendeskSearchPayableMoney | null;
			/** The spending commitment counterparty, when available. For expense claims, a supplier reference identifies the merchant while counterparty identifies the employee being reimbursed. The merchant name is available from the payable detail response; never use the employee accountPayable as a merchant… */
			commitmentCounterparty?:
				| (
						| {
								supplierId?: string | null;
								type?: string | null;
						  }
						| {
								memberId?: string | null;
								type?: string | null;
						  }
				  )
				| null;
			/** The supplier or employee counterparty for this expense. */
			counterparty?:
				| (
						| {
								supplierId?: string | null;
								type?: string | null;
						  }
						| {
								memberId?: string | null;
								type?: string | null;
						  }
				  )
				| null;
			/** Issue date of the payable — the date on the underlying document: a supplier invoice's issue date, or for card purchases the transaction's settlement date. This is the payable's accounting-relevant business date and the default basis for placing it in an accounting period. It is set during the… */
			creationDate?: string | null;
			/** ISO 4217 currency code of the transaction amount. */
			currency?: string | null;
			/** Free-text description of the payable. */
			description?: string | null;
			/** Attached documentary evidence (invoice, declaration of missing invoice, mileage or per-diem entry). */
			documentaryEvidence?: {
				compliances?: SpendeskSearchPayableCompliances | null;
				invoiceNumber?: string | null;
				type?: string | null;
				validity?: SpendeskSearchPayableValidity | null;
			} | null;
			/** Present when the member declared that documentary evidence cannot be provided. */
			documentaryEvidenceCannotBeProvided?: SpendeskSearchPayableDocEvidenceCannotBeProvided | null;
			/** Payment due date, when applicable (e.g. invoices). */
			dueDate?: string | null;
			/** IDs this payable has in external systems (ERPs), typically the ERP document number, one entry per system. Only present when `externalIds` is requested through `include`; an empty array means the payable has none. Only exported payables carry an ID, and payables exported before external IDs were… */
			externalIds?: Array<{
				/** ID of the payable in the external system (e.g. the ERP document number). */
				externalId?: string | null;
				/** The external system the ID belongs to (e.g. Netsuite, Xero). */
				provider?: string | null;
				/** Who recorded the mapping. `native_integration` means a native ERP sync owns it and keeps it up to date; `public_api` means it was set through the API. */
				source?: string | null;
				/** When this ID was last recorded or updated in Spendesk (ISO 8601), not the date of the document in the external system. */
				timestamp?: string | null;
			}> | null;
			/** Original creation timestamp (preserved across bookkeeping resets). */
			firstCreatedAt?: string | null;
			/** Timestamp of the first export to an accounting system. */
			firstExportedAt?: string | null;
			/** Amount in the company's functional currency, in minor units. */
			functionalAmount?: SpendeskSearchPayableMoney | null;
			/** ISO 4217 currency code of the functional amount. */
			functionalCurrency?: string | null;
			/** Exchange rate from transaction currency to functional currency. */
			functionalExchangeRate?: SpendeskSearchPayableRate | null;
			/** Unique payable identifier. */
			id?: string | null;
			/** Accounting line items with VAT breakdown. */
			itemLines?: Array<SpendeskSearchPayableItemLine> | null;
			/** Discriminator. Always "expense" for this variant. */
			kind?: string | null;
			/** ID of the team member who owns this payable. */
			memberId?: string | null;
			/** Portion of the payable amount not yet covered by allocations, in the payable native currency minor units. Zero means fully allocated. Absent if allocation tracking is unavailable for that payable. */
			outstandingAmount?: SpendeskSearchPayableMoney | null;
			/** Same as outstandingAmount but in the company's functional currency minor units. */
			outstandingFunctionalAmount?: SpendeskSearchPayableMoney | null;
			/** Amount in the spending (card) currency, in minor units. */
			spendingAmount?: SpendeskSearchPayableMoney | null;
			/** ISO 4217 currency code of the spending (card) amount. */
			spendingCurrency?: string | null;
			/** Exchange rate from spending (card) currency to transaction currency. */
			spendingExchangeRate?: SpendeskSearchPayableRate | null;
			/** Bookkeeping lifecycle state of the payable. */
			state?: string | null;
			/** Payment method or expense origin. */
			subType?: string | null;
			/** Expense type: bill, claimedBill (employee-submitted), mileageExpense or perDiemExpense. */
			type?: string | null;
			/** The current version of this payable. This is incremented every time the payable is modified. */
			version?: number | null;
	  }
	| {
			/** Linked accounts-payable entry ID. */
			accountPayableId?: string | null;
			/** Date used for the accounting period. */
			accountingDate?: string | null;
			/** Allocations linked to this reversal. `settlement` entries are cash refunded; `expense` entries are this credit note or card refund applied document-to-document to an invoice, not money moved. Amounts are negative, matching the payable. */
			allocations?: Array<{
				allocationId?: string | null;
				amount?: SpendeskSearchPayableMoney | null;
				entityId?: string | null;
				entityType?: string | null;
			}> | null;
			/** Prepaid-expense amortisation schedule. */
			amortisation?: {
				date?: {
					from?: string | null;
					to?: string | null;
				} | null;
			} | null;
			/** Original transaction amount in currency minor units. */
			amount?: SpendeskSearchPayableMoney | null;
			/** The supplier or employee counterparty for this reversal. */
			counterparty?:
				| (
						| {
								supplierId?: string | null;
								type?: string | null;
						  }
						| {
								memberId?: string | null;
								type?: string | null;
						  }
				  )
				| null;
			/** Issue date of the payable — the date on the underlying document: a supplier invoice's issue date, or for card purchases the transaction's settlement date. This is the payable's accounting-relevant business date and the default basis for placing it in an accounting period. It is set during the… */
			creationDate?: string | null;
			/** ISO 4217 currency code of the transaction amount. */
			currency?: string | null;
			/** Free-text description of the payable. */
			description?: string | null;
			/** Attached documentary evidence (credit note or declaration of missing credit note). */
			documentaryEvidence?:
				| (
						| {
								compliances?: SpendeskSearchPayableCompliances | null;
								creditNoteNumber?: string | null;
								referenceInvoiceNumber?: string | null;
								type?: string | null;
								validity?: SpendeskSearchPayableValidity | null;
						  }
						| {
								compliances?: SpendeskSearchPayableCompliances | null;
								type?: string | null;
								validity?: SpendeskSearchPayableValidity | null;
						  }
				  )
				| null;
			/** Present when the member declared that documentary evidence cannot be provided. */
			documentaryEvidenceCannotBeProvided?: SpendeskSearchPayableDocEvidenceCannotBeProvided | null;
			/** Payment due date, when applicable. */
			dueDate?: string | null;
			/** IDs this payable has in external systems (ERPs), typically the ERP document number, one entry per system. Only present when `externalIds` is requested through `include`; an empty array means the payable has none. Only exported payables carry an ID, and payables exported before external IDs were… */
			externalIds?: Array<{
				/** ID of the payable in the external system (e.g. the ERP document number). */
				externalId?: string | null;
				/** The external system the ID belongs to (e.g. Netsuite, Xero). */
				provider?: string | null;
				/** Who recorded the mapping. `native_integration` means a native ERP sync owns it and keeps it up to date; `public_api` means it was set through the API. */
				source?: string | null;
				/** When this ID was last recorded or updated in Spendesk (ISO 8601), not the date of the document in the external system. */
				timestamp?: string | null;
			}> | null;
			/** Original creation timestamp (preserved across bookkeeping resets). */
			firstCreatedAt?: string | null;
			/** Timestamp of the first export to an accounting system. */
			firstExportedAt?: string | null;
			/** Amount in the company's functional currency, in minor units. */
			functionalAmount?: SpendeskSearchPayableMoney | null;
			/** ISO 4217 currency code of the functional amount. */
			functionalCurrency?: string | null;
			/** Exchange rate from transaction currency to functional currency. */
			functionalExchangeRate?: SpendeskSearchPayableRate | null;
			/** Unique payable identifier. */
			id?: string | null;
			/** Accounting line items with VAT breakdown. */
			itemLines?: Array<SpendeskSearchPayableItemLine> | null;
			/** Discriminator. Always "reversal" for this variant. */
			kind?: string | null;
			/** ID of the team member who owns this payable. */
			memberId?: string | null;
			/** Portion of the payable amount not yet covered by allocations, in the payable native currency minor units. Zero means fully allocated. Absent if allocation tracking is unavailable for that payable. */
			outstandingAmount?: SpendeskSearchPayableMoney | null;
			/** Same as outstandingAmount but in the company's functional currency minor units. */
			outstandingFunctionalAmount?: SpendeskSearchPayableMoney | null;
			/** Bookkeeping lifecycle state of the payable. */
			state?: string | null;
			/** Payment method or expense origin of the reversed payable. */
			subType?: string | null;
			/** Always "reverseBill" for reversal payables. */
			type?: string | null;
			/** The current version of this payable. This is incremented every time the payable is modified. */
			version?: number | null;
	  };

/** Association between an item line and an analytical field (cost center or custom field). */
export type SpendeskSearchPayableAnalyticalFieldAssociation = {
	fieldEntityId?: string | null;
	fieldEntityValueId?: string | null;
	fieldKind?: string | null;
};

/** Country-specific compliance information (e.g. Spain e-receipt). */
export type SpendeskSearchPayableCompliances = {
	spainEreceipt?: {
		closure?: {
			closedAt?: string | null;
			closingPeriod?: string | null;
			error?: {
				details?: SpendeskJsonValue | null;
				kind?: string | null;
			} | null;
		} | null;
		receipt?: {
			path?: string | null;
			uniqueId?: string | null;
		} | null;
	} | null;
};

/** Explanation for why documentary evidence (receipt/invoice) cannot be provided. */
export type SpendeskSearchPayableDocEvidenceCannotBeProvided =
	| {
			reason?: string | null;
			reportMethod?: string | null;
			reporterId?: string | null;
	  }
	| {
			reason?: string | null;
			reportMethod?: string | null;
	  };

/** An accounting line item with net/gross/VAT breakdown and analytical field associations. */
export type SpendeskSearchPayableItemLine = {
	analyticalFieldAssociations?: Array<SpendeskSearchPayableAnalyticalFieldAssociation> | null;
	expenseAccountId?: string | null;
	/** Gross amount for this line in the company functional currency. Optional during rollout; when absent, consumers fall back to grossAmount. */
	functionalGrossAmount?: SpendeskSearchPayableMoney | null;
	grossAmount?: SpendeskSearchPayableMoney | null;
	netAmount?: SpendeskSearchPayableMoney | null;
	taxAccountId?: string | null;
	vatAdjustment?: SpendeskSearchPayableMoney | null;
	vatAmount?: SpendeskSearchPayableMoney | null;
	vatRate?: SpendeskSearchPayableRate | null;
};

/** Amount expressed in the smallest unit of the currency (e.g. cents for EUR, yen for JPY). */
export type SpendeskSearchPayableMoney = number;

/** Exchange rate as a decimal number. */
export type SpendeskSearchPayableRate = number;

/** Validation status of documentary evidence. When invalid, might include a reason. */
export type SpendeskSearchPayableValidity =
	| {
			valid?: boolean | null;
	  }
	| {
			reason?: string | null;
			valid?: boolean | null;
	  };

export type SpendeskSettlement = {
	/** Allocations this settlement is part of, with at most one entry per payableId: if a settlement has several allocations to the same payable only one is returned, so allocation amounts may not add up to the settlement amount. */
	allocations?: Array<{
		amount?: SpendeskPriceAmount | null;
		currency?: SpendeskCurrency | null;
		/** IDs this allocation has in external systems (ERPs), typically the ERP payment reference, one entry per system. Only present when `externalIds` is requested through `include`; an empty array means the allocation has none. When several allocations to the same payable are collapsed into this entry,… */
		externalIds?: Array<{
			/** ID of the allocation in the external system (e.g. the ERP payment reference). */
			externalId?: string | null;
			/** The external system the ID belongs to (e.g. Netsuite, Xero). */
			provider?: string | null;
			/** Who recorded the mapping. `native_integration` means a native ERP sync owns it and keeps it up to date; `public_api` means it was set through the API. */
			source?: string | null;
			/** When this ID was last recorded or updated in Spendesk (ISO 8601), not the date of the document in the external system. */
			timestamp?: string | null;
		}> | null;
		/** The ID of the associated payable. */
		payableId?: string | null;
	}> | null;
	/** If the payment was made in a foreign currency, this amount is in the foreign currency. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). Contains negative values for refunds. */
	amount?: SpendeskPriceAmount | null;
	/** Amount is in the account's currency. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
	billingAmount?: SpendeskPriceAmount | null;
	billingCurrency?: SpendeskCurrency | null;
	/** If the payment was made in a foreign currency, this is the exchange rate between the two currencies at the time of the payment. */
	billingExchangeRate?: number | null;
	/** Time and date that the transaction cleared. In the [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format. */
	clearedAt?: SpendeskDateTime | null;
	currency?: SpendeskCurrency | null;
	/** The date and time the settlement was exported at. */
	exportedAt?:
		| (SpendeskDateTime | Record<string, SpendeskJsonValue> | null)
		| null;
	/** The ID of the settlement. */
	id?: string | null;
	/** The medium as through which this settlement is processed. */
	medium?: string | null;
	/** The bank account the wire transfer is emitted from (Spendesk or external). For card payments the value is always `spendeskAccount`. */
	paidFrom?: string | null;
	/** Indicates the current state of the settlement: created, exported, or failed to export. Type | Description | ---------|----------| `created` | Created but not exported | `exported` | Exported | `failedToExport` | Tried to export but failed |" */
	state?: string | null;
	/** The date and time the settlement status was updated. */
	statusUpdatedAt?:
		| (SpendeskDateTime | Record<string, SpendeskJsonValue> | null)
		| null;
	/** Description of the transaction. */
	transactionDescription?: string | null;
	/** Indicates the type of the settlement. Type | Description | ---------|----------| `payment` | A payment to a supplier | `reimbursement` | A payment to an employee | `refund` | A refund | `advance` | A cash advance | `cashReturn` | A cash return | `chargeback` | A card disputes/chargeback |" */
	type?: string | null;
	/** Version of the settlement. */
	version?: number | null;
};

export type SpendeskSupplier = {
	/** Account payable assigned to the supplier (if exists) */
	accountPayable?: {
		/** Auxiliary code of the account payable; empty string (never null) if unset */
		auxiliaryAccountCode?: string | null;
		/** ERP ID of the account payable, if available; supplier ERP IDs: externalIds */
		externalId?: string | null;
		/** Accounting code of the account payable */
		generalAccountCode?: string | null;
		/** Internal Spendesk ID of the account payable */
		id?: string | null;
	} | null;
	/** Supplier's address */
	address?: {
		/** City */
		city?: string | null;
		/** Country as entered at supplier creation time */
		country?: string | null;
		/** Full street address as free text */
		line1?: string | null;
		/** Always null; street is in line1 */
		line2?: string | null;
		/** Postal/ZIP code */
		postalCode?: string | null;
		/** Always null (not stored) */
		stateOrCounty?: string | null;
	} | null;
	/** Supplier's bank account ISO alpha-2 country code (for GET endpoints, backward compatibility) */
	bankCountry?: string | null;
	/** Date and time when bank details were last updated (ISO 8601) */
	bankDetailsUpdatedAt?: string | null;
	/** Id of the user who last updated the bank details */
	bankDetailsUpdatedBy?: string | null;
	/** Bank information for the supplier (for POST/PATCH endpoints) */
	bankInfo?: {
		/** Name of the account holder */
		accountHolderName?: string | null;
		/** Bank account number */
		accountNumber?: string | null;
		/** Country where the bank is located */
		bankCountry?: string | null;
		/** Supplier's bank account BIC */
		bic?: string | null;
		/** Supplier's bank account IBAN */
		iban?: string | null;
		/** Bank routing number (US) */
		routingNumber?: string | null;
		/** Bank sort code (UK) */
		sortCode?: string | null;
	} | null;
	/** Supplier's bank account BIC (for GET endpoints, backward compatibility) */
	bic?: string | null;
	createdAt?: SpendeskDateTime | null;
	/** Id of the user that created the supplier (If available) */
	createdBy?: string | null;
	/** IDs this supplier has in external systems (ERPs), one entry per system. Only present when `externalIds` is requested through `include`. Not to be confused with `accountPayable.externalId`, which is the external ID of the account payable rather than of the supplier itself. */
	externalIds?: Array<{
		/** ID of the supplier in the external system. */
		externalId?: string | null;
		/** The external system the ID belongs to (e.g. Netsuite, Xero). */
		provider?: string | null;
		/** Who recorded the mapping. `native_integration` means a native ERP sync owns it and keeps it up to date; `public_api` means it was set through the API. */
		source?: string | null;
		/** When this ID was last recorded or updated in Spendesk (ISO 8601), not the date of the document in the external system. */
		timestamp?: string | null;
	}> | null;
	/** Supplier's bank account IBAN (for GET endpoints, backward compatibility) */
	iban?: string | null;
	/** Supplier ID in Spendesk */
	id?: string | null;
	/** Indicates if supplier is archived. Archiving suppliers is a feature that needs to be activated in Spendesk. */
	isArchived?: boolean | null;
	/** Legal name of the supplier */
	legalName?: string | null;
	/** Supplier name */
	name?: string | null;
	/** Tax registration number of the supplier */
	registrationNo?: string | null;
	updatedAt?: SpendeskDateTime | null;
	/** Id of the user that updated the supplier (If available) */
	updatedBy?: string | null;
	/** VAT number of the supplier */
	vatNo?: string | null;
};

export type SpendeskSupplierInfoBase = {
	/** Company ID the supplier belongs to. */
	companyId?: string | null;
	/** Supplier ID in Spendesk */
	id?: string | null;
	/** Supplier name */
	name?: string | null;
	/** Primary email of the supplier. */
	primaryEmail?: string | null;
};

/** Reference to the supplier (counterparty) of the invoice. */
export type SpendeskSupplierRef = {
	/** Supplier id. Fetch full supplier details from `GET /v1/suppliers/{id}`. */
	id?: string | null;
	/** Supplier's current display name. */
	name?: string | null;
};

export type SpendeskSupplierResponse = {
	/** List of suppliers matching the given criteria. */
	data?: Array<SpendeskSupplier> | null;
	meta?: SpendeskMeta | null;
};

/** Response for the PATCH suppliers/status endpoint */
export type SpendeskSupplierStatusUpdateSuccessResponse = {
	/** Per-entity outcome of the bulk update */
	entityUpdateResults?: Array<SpendeskEntityUpdateResult> | null;
	/** Number of entities whose update failed */
	failedCount?: number | null;
	/** Number of entities that were skipped */
	skippedCount?: number | null;
	/** Number of successfully updated entities */
	updatedCount?: number | null;
};

/** Tax rate as a percentage — e.g. `20` means 20%, `5.5` means 5.5%. Null when no rate applies or it is unknown. */
export type SpendeskTaxRate = number | null;

export type SpendeskUpdatePayableBookkeepingStatusFailure = {
	id?: string | null;
	outcome?: string | null;
	/** The reason for the failure - 'notFound': The Payable was not found - 'invalidState': The Payable is in an invalid state for this operation - 'wrongVersion': The Payable version is not the latest - 'updateInProgress': The Payable is already being updated - 'nothingToUpdate': The Payable has no… */
	reason?: string | null;
};

export type SpendeskUpdatePayableBookkeepingStatusSuccess = {
	id?: string | null;
	outcome?: string | null;
};

export type SpendeskUpdateSettlementStateFailure = {
	/** The ID of the settlement. */
	id?: string | null;
	outcome?: string | null;
	/** The settlement or its accounting export state could not be found. */
	reason?: string | null;
};

export type SpendeskUpdateSettlementStateSuccess = {
	/** The ID of the settlement. */
	id?: string | null;
	outcome?: string | null;
};

export type SpendeskUser = {
	companyId?: string | null;
	/** The user's default cost center. Present only when requested via `include=costCenter` and the cost centers feature is enabled (the field is omitted otherwise); `null` when enabled but none is set. */
	costCenter?: {
		id?: string | null;
		name?: string | null;
	} | null;
	email?: string | null;
	firstName?: string | null;
	id?: string | null;
	lastName?: string | null;
	/** The user's direct manager. Present only when requested via `include=manager` and the reporting managers feature is enabled (the field is omitted otherwise); `null` when enabled but no manager is set. */
	manager?: {
		email?: string | null;
		id?: string | null;
	} | null;
	/** Roles held by the user in the company. Always returned. */
	roles?: Array<string> | null;
	/** The user's spending (approval) policy. Present only when requested via `include=spendingPolicy` and the spending policies feature is enabled (the field is omitted otherwise); `null` when enabled but none is set. */
	spendingPolicy?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** Lifecycle status of the user in the company. */
	status?: string | null;
	/** Teams the user belongs to. Present only when requested via `include=teams`; an empty array means the user is in no team. */
	teams?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
};

export type SpendeskUserCreationErrorItem = {
	details?: {
		email?: string | null;
	} | null;
	outcome?: string | null;
	/** - `emailUnavailable`: the email already belongs to a Spendesk user. If they are a member of the company, read them with the list of users (their id is not returned). Otherwise, this email cannot be used. - `managerNotFound`: the manager is not a member of the company. - `duplicateInBatch`: the… */
	reason?: string | null;
};

export type SpendeskWalletLoad = {
	/** Amount of the wallet load. Always in wallet currency. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
	amount?: SpendeskPriceAmount | null;
	/** The name of the payment institution holding the account. */
	bankName?: string | null;
	/** The date the banking provider booked the wallet load (accounting date on SFS EEA accounts, value date on SFS GBP accounts, entry date on legacy accounts), not a record-creation timestamp. */
	createdAt?: SpendeskDateTime | null;
	currency?: SpendeskCurrency | null;
	/** Wallet load ID */
	id?: string | null;
	/** The type of wallet load. */
	type?: string | null;
};

export type SpendeskWalletSummary = {
	allocatedOnCards?: {
		/** Amount allocated on card to physical. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
		physicalAmount?: SpendeskPriceAmount | null;
		/** Amount allocated on card to single purchase. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
		singlePurchaseAmount?: SpendeskPriceAmount | null;
		/** Amount allocated on card to subscription. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
		subscriptionAmount?: SpendeskPriceAmount | null;
		/** Total amount allocated on card. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
		totalAllocatedAmount?: SpendeskPriceAmount | null;
	} | null;
	currency?: SpendeskCurrency | null;
	/** The wallet ID. */
	id?: string | null;
	/** The wallet name. */
	name?: string | null;
	scheduledTransfersAmount?: {
		/** Amount allocated to scheduled transfers. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
		scheduledExpenseClaimsAmount?: SpendeskPriceAmount | null;
		/** Amount allocated to scheduled transfers. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
		scheduledInvoicesAmount?: SpendeskPriceAmount | null;
		/** Amount allocated to scheduled transfers. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
		totalScheduledTransferAmount?: SpendeskPriceAmount | null;
	} | null;
	/** The status of the wallet. */
	status?: string | null;
	/** The total amount allocated on cards & scheduled transfers. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
	totalAllocatedAmount?: SpendeskPriceAmount | null;
	/** The total amount currently loaded on the wallet. Card settlements can be delayed in which case totalAmount may differ from (wallet loads - sum of settlements). Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
	totalAmount?: SpendeskPriceAmount | null;
	/** The total amount currently available for spend. Expressed in smallest units of the currency (e.g. cents for EUR and USD, but yen for JPY). */
	totalAvailableAmount?: SpendeskPriceAmount | null;
};

export type SpendeskWebhook = {
	companyId?: string | null;
	createdAt?: SpendeskDateTime | null;
	deletedAt?: SpendeskDateTime | null;
	enabled?: boolean | null;
	entity?: SpendeskWebhookEntity | null;
	eventType?: SpendeskWebhookEvent | null;
	id?: string | null;
	liveMode?: boolean | null;
	updatedAt?: SpendeskDateTime | null;
	url?: string | null;
	version?: number | null;
};

export type SpendeskWebhookEntity = string;

export type SpendeskWebhookEvent = string;

export type SpendeskOperationInputs = {
	'accounting.getExportStatus': {
		entityType: 'payable' | 'settlementAllocation' | 'walletLoad' | 'bankFee';
		/** Start of the date range (ISO 8601). Defaults to now minus 2 months, or 2 months before `to` if `to` is provided. */
		from?: string;
		/** End of the date range (ISO 8601). Defaults to now. */
		to?: string;
		status: 'exported' | 'notExported';
		/** Extra data to embed in the response. `externalIds` adds the top-level `externalIds` list; it is opt-in. */
		include?: Array<'externalIds'>;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'accounting.refreshSettings': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'accounts.archive': {
		accountId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'accounts.assignCreditors': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		accounts: Array<{
			accountId: string;
			creditorId: string;
		}>;
	};
	'accounts.create': {
		type:
			| 'bank'
			| 'expense'
			| 'tax'
			| 'supplier'
			| 'employee'
			| 'reverseCharge';
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		auxiliaryCode?: string | null;
		/** Required unless externalId is set. */
		code?: string | null;
		creditCode?: string | null;
		currency?: string | null;
		description?: string | null;
		/** Required unless code is set. */
		externalId?: string | null;
		isArchived?: boolean;
		/** Ignored: new accounts are always available, and writes never change availability. */
		isAvailable?: boolean;
		name: string;
		purpose?: 'company' | 'spendesk' | 'bankFees' | null;
		taxRate?: number | null;
	};
	'accounts.get': {
		accountId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'accounts.list': {
		type?:
			| 'bank'
			| 'expense'
			| 'tax'
			| 'supplier'
			| 'employee'
			| 'reverseCharge'
			| Array<
					'bank' | 'expense' | 'tax' | 'supplier' | 'employee' | 'reverseCharge'
			  >;
		includeArchived?: boolean;
		searchTerm?: string;
		/** Deprecated. Use searchTerm instead. */
		code?: string;
		offset?: number;
		after?: string;
		fetch?: number;
		/** Deprecated. Use fetch instead. */
		limit?: number;
		taxRate?: number;
		purpose?:
			| 'company'
			| 'spendesk'
			| 'bankFees'
			| Array<'company' | 'spendesk' | 'bankFees'>;
		isAvailable?: boolean;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'accounts.patchMany': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		accounts: Array<{
			auxiliaryCode?: string | null;
			code?: string | null;
			creditCode?: string | null;
			currency?: string | null;
			description?: string | null;
			externalId?: string | null;
			id: string;
			isArchived?: boolean;
			name?: string;
			taxRate?: number | null;
		}>;
	};
	'accounts.removeCreditors': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		accountIds?: Array<string>;
		accounts?: Array<string>;
		creditorIds?: Array<string>;
		creditors?: Array<string>;
	};
	'accounts.searchCreditors': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		accountIds?: Array<string>;
		accounts?: Array<string>;
		creditorIds?: Array<string>;
		creditors?: Array<string>;
		filter?: {
			includeArchived?: boolean;
			isAvailable?: boolean;
			purpose?: 'company' | 'spendesk' | 'bankFees';
			searchTerm?: string;
			taxRate?: number;
			type?:
				| 'bank'
				| 'expense'
				| 'tax'
				| 'supplier'
				| 'employee'
				| 'reverseCharge';
		};
	};
	'accounts.setPurpose': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		accounts: Array<{
			accountId: string;
			purpose: 'company' | 'spendesk' | 'bankFees';
		}>;
	};
	'accounts.updateMany': {
		type:
			| 'bank'
			| 'expense'
			| 'tax'
			| 'supplier'
			| 'employee'
			| 'reverseCharge';
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		accounts: Array<{
			auxiliaryCode?: string | null;
			/** Required unless externalId is set. */
			code?: string | null;
			creditCode?: string | null;
			currency?: string | null;
			description?: string | null;
			/** Required unless code is set. */
			externalId?: string | null;
			id?: string;
			isArchived?: boolean;
			/** Ignored: new accounts are always available, and writes never change availability. */
			isAvailable?: boolean;
			name: string;
			purpose?: 'company' | 'spendesk' | 'bankFees' | null;
			taxRate?: number | null;
		}>;
	};
	'analyticalFields.create': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Whether the field is mandatory. Defaults to false. */
		isRequired?: boolean;
		/** Whether the field is splittable. Defaults to false. */
		isSplittable?: boolean;
		/** The analytical field name. */
		name: string;
	};
	'analyticalFields.delete': {
		/** Analytical field ID. */
		fieldId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'analyticalFields.get': {
		/** Analytical field ID. */
		fieldId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'analyticalFields.list': {
		/** Page number */
		page?: number;
		/** Page size */
		pageSize?: number;
		/** Field IDs to filter by. */
		ids?: Array<string>;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'analyticalFields.listStandard': {
		/** Page number */
		page?: number;
		/** Page size */
		pageSize?: number;
		/** Include deleted fields */
		includeArchived?: boolean;
		/** Field IDs, exploded `(ids=1&ids=2)` */
		ids?: Array<string>;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'analyticalFields.listStandardValues': {
		/** Page number */
		page?: number;
		/** Page size */
		pageSize?: number;
		/** Include archived values (retained for historical payables, not deleted) */
		includeArchived?: boolean;
		/** Analytical field ID */
		fieldId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'analyticalFields.update': {
		/** Analytical field ID. */
		fieldId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Whether the field is mandatory. */
		isRequired?: boolean;
		/** Whether the field is splittable. */
		isSplittable?: boolean;
		/** The analytical field name. */
		name?: string;
	};
	'analyticalValues.create': {
		/** Analytical field ID. */
		fieldId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** The value label. */
		value: string;
	};
	'analyticalValues.delete': {
		/** Analytical field ID. */
		fieldId: string;
		/** Analytical field value ID. */
		valueId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'analyticalValues.get': {
		/** Analytical field ID. */
		fieldId: string;
		/** Analytical field value ID. */
		valueId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'analyticalValues.list': {
		/** Maximum number of values to return. */
		limit?: number;
		/** Opaque pagination cursor returned as `meta.pagination.nextCursor` by a previous call. Omit to fetch the first page. */
		cursor?: string;
		/** Analytical field ID. */
		fieldId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'analyticalValues.update': {
		/** Analytical field ID. */
		fieldId: string;
		/** Analytical field value ID. */
		valueId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** The value label. */
		value?: string;
	};
	'bankFees.list': {
		/** Page number */
		page?: number;
		/** Page size */
		pageSize?: number;
		/** Start date of the requested period, with timezone offset (`Z` for UTC). */
		from?: SpendeskDateTimeInput;
		/** End date of the requested period, with timezone offset (`Z` for UTC). */
		to?: SpendeskDateTimeInput;
		/** An array of settlement IDs, exploded `(settlementIds=1&settlementIds=2)`. */
		settlementIds?: Array<string>;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'cards.get': {
		/** The ID of the card to retrieve. */
		cardId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'cards.getOrder': {
		/** The ID of the card. */
		cardId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'cards.list': {
		/** Page number */
		page?: number;
		/** Page size */
		pageSize?: number;
		/** Filter by card type. */
		type?: 'single_purchase' | 'subscription' | 'physical' | 'multi_use';
		/** Filter by card status label, case-sensitive: `Active`, `Blocked`, `New`, `Ready`, `Pre-activated`, `Hidden`, `Unknown` or `Aborted`. The legacy raw code (for example `ACT` or `BLO`) also matches. Lost, stolen, damaged, expired and cancelled cards are never listed, so filtering on those statuses… */
		status?: string;
		/** Filter by card owner user ID. */
		userId?: string;
		/** Return cards created on or after this date (YYYY-MM-DD, UTC). */
		createdAfter?: string;
		/** Return cards created on or before this date (YYYY-MM-DD, UTC). */
		createdBefore?: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'cards.listBlockingHistory': {
		/** The ID of the card. */
		cardId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'companies.list': {
		/** Page number */
		page?: number;
		/** Page size */
		pageSize?: number;
	};
	'contracts.downloadFile': {
		/** Company ID. */
		companyId: string;
		/** Contract ID. */
		id: string;
		/** Contract file ID, from `files` of the contract. */
		fileId: string;
	};
	'contracts.get': {
		/** Company ID. */
		companyId: string;
		/** Contract ID. */
		id: string;
	};
	'contracts.list': {
		/** Opaque cursor: pass `meta.nextCursor` from the previous page unchanged. Omit it to start from the first page. Keep the same `sortBy`, `sortOrder` and filters for every page of one traversal: a cursor read with another sort is refused. */
		cursor?: string;
		/** Maximum number of items in the page, from 1 to 100. A page can hold fewer items even when more follow. */
		limit?: number;
		/** The field the list is sorted on, then `id` in the same order. */
		sortBy?: 'updatedAt' | 'createdAt';
		/** The sort direction, for `sortBy` and for the `id` tiebreak. */
		sortOrder?: 'asc' | 'desc';
		/** Only contracts whose `updatedAt` is strictly after this ISO 8601 datetime with a timezone, e.g. `2026-01-31T23:59:59Z`. */
		updatedAfter?: string;
		/** Only contracts whose `supplierIds` contain this Spendesk supplier ID. */
		supplierId?: string;
		/** Only contracts in one of these statuses, computed at read time. Repeat the parameter for several values, e.g. `status=active&status=notStarted`. */
		status?: Array<
			'active' | 'expired' | 'terminated' | 'notStarted' | 'unknown'
		>;
		/** Only contracts in one of these renewal statuses, computed at read time. Repeat the parameter for several values. */
		renewalStatus?: Array<'None' | 'InProgress' | 'Renewed' | 'NotRenewed'>;
		/** Only contracts whose `endDate` is on or after this day (YYYY-MM-DD). */
		endDateFrom?: string;
		/** Only contracts whose `endDate` is on or before this day (YYYY-MM-DD). */
		endDateTo?: string;
		/** Company ID. */
		companyId: string;
	};
	'costCenters.create': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** The IDs of the users who will be co-owners of the cost center. */
		coOwnerIds: Array<string>;
		/** The name of the cost center. */
		name: string;
		/** The ID of the user who will own the cost center. */
		owner: string;
	};
	'costCenters.delete': {
		/** ID of the cost center to delete. */
		costCenterId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'costCenters.list': {
		/** Cost center IDs to filter by. */
		ids?: Array<string>;
		/** Whether to include archived cost centers in the response. Defaults to `false`. */
		includeArchived?: boolean;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'costCenters.update': {
		/** ID of the cost center to update. */
		costCenterId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** The IDs of the users who will be co-owners of the cost center. */
		coOwnerIds: Array<string>;
		/** The name of the cost center. */
		name: string;
		/** The ID of the user who will own the cost center. */
		owner: string;
	};
	'expenseCategories.create': {
		/** Expense category field ID. */
		fieldId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Cost centers to associate with the expense category. */
		costCenters?: Array<{
			id: string;
		}>;
		/** Expense category name. */
		name: string;
	};
	'expenseCategories.delete': {
		/** Expense category field ID. */
		fieldId: string;
		/** Expense category ID. */
		categoryId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'expenseCategories.get': {
		/** Expense category field ID. */
		fieldId: string;
		/** Expense category ID. */
		categoryId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'expenseCategories.list': {
		/** Maximum number of categories to return. */
		limit?: number;
		/** Opaque pagination cursor returned as `meta.pagination.nextCursor` by a previous call. Omit to fetch the first page. */
		cursor?: string;
		/** Expense category field ID. */
		fieldId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'expenseCategories.listStandard': {
		/** Expense category IDs to filter by. */
		ids?: Array<string>;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'expenseCategories.update': {
		/** Expense category field ID. */
		fieldId: string;
		/** Expense category ID. */
		categoryId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Cost centers to associate with the expense category. An empty array means all cost centers. */
		costCenters?: Array<{
			id: string;
		}>;
		/** Expense category name. */
		name?: string;
	};
	'expenseCategoryFields.create': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Whether the field is mandatory. Defaults to true. */
		isRequired?: boolean;
		/** Whether the field is splittable. Defaults to false. */
		isSplittable?: boolean;
	};
	'expenseCategoryFields.delete': {
		/** Expense category field ID. */
		fieldId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'expenseCategoryFields.get': {
		/** Expense category field ID. */
		fieldId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'expenseCategoryFields.list': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'expenseCategoryFields.update': {
		/** Expense category field ID. */
		fieldId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Whether the field is mandatory. */
		isRequired?: boolean;
		/** Whether the field is splittable. */
		isSplittable?: boolean;
	};
	'externalReferences.list': {
		/** Kind of Spendesk entity. Reference entities: `supplier`, `employee`, `analyticalField`, `analyticalFieldValue`, `costCenter`, `expenseCategory`, `customField`. Chart of accounts, one account type at a time: `bankAccount`, `expenseAccount`, `taxAccount`, `supplierAccount`, `employeeAccount`,… */
		entityType:
			| 'supplier'
			| 'employee'
			| 'analyticalField'
			| 'analyticalFieldValue'
			| 'costCenter'
			| 'expenseCategory'
			| 'customField'
			| 'bankAccount'
			| 'expenseAccount'
			| 'taxAccount'
			| 'supplierAccount'
			| 'employeeAccount'
			| 'reverseChargeAccount'
			| 'payable'
			| 'settlementAllocation'
			| 'walletLoad'
			| 'bankFee'
			| 'documentaryEvidenceAttachment'
			| 'creditNoteAllocation';
		/** Filter by Spendesk entity ids (comma-separated). */
		entityIds?: string | Array<string>;
		/** Filter by external ids (comma-separated). */
		externalIds?: string | Array<string>;
		/** Filter by external system. */
		provider?: string;
		/** Filter by who recorded the mapping. */
		source?: 'native_integration' | 'public_api';
		/** Cap the number of returned references. Not a paging cursor. */
		first?: number;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'externalReferences.upsert': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		references: Array<{
			/** Exportable entities only. Required when an entity has more than one exportable component, such as a documentary-evidence attachment, otherwise the write is refused as ambiguous. */
			componentId?: string;
			/** The Spendesk entity id the external ID maps to. */
			entityId: string;
			/** Kind of Spendesk entity. Reference entities: `supplier`, `employee`, `analyticalField`, `analyticalFieldValue`, `costCenter`, `expenseCategory`, `customField`. Chart of accounts, one account type at a time: `bankAccount`, `expenseAccount`, `taxAccount`, `supplierAccount`, `employeeAccount`,… */
			entityType:
				| 'supplier'
				| 'employee'
				| 'analyticalField'
				| 'analyticalFieldValue'
				| 'costCenter'
				| 'expenseCategory'
				| 'customField'
				| 'bankAccount'
				| 'expenseAccount'
				| 'taxAccount'
				| 'supplierAccount'
				| 'employeeAccount'
				| 'reverseChargeAccount'
				| 'payable'
				| 'settlementAllocation'
				| 'walletLoad'
				| 'bankFee'
				| 'documentaryEvidenceAttachment'
				| 'creditNoteAllocation';
			/** The ID of the entity in the external system. */
			externalId: string;
			/** Human-readable name of the external entity. Reference entities only; defaults to `externalId`. */
			externalName?: string;
			/** The external system the external ID belongs to (e.g. Netsuite, Xero). */
			provider: string;
		}>;
	};
	'intakes.create': {
		/** Company ID. */
		companyId: string;
		/** Optional idempotency key. Repeating a request with the same key for the same company returns the original resource instead of creating a second one. Any string of 1 to 255 characters, for example your own system or ERP reference. */
		idempotencyKey?: string;
		/** ID of the user to assign the intake to. */
		assigneeId?: string;
		/** ID of the cost center to associate with the intake. */
		costCenterId?: string;
		currency?: string;
		/** Custom field associations to apply to the intake. */
		customFieldsAssociations?: Array<{
			/** Custom field ID. */
			customFieldId: string;
			/** Custom field value ID, or null. */
			customFieldValueId: string | null;
			/** Free-text value for the custom field. */
			value?: string;
		}>;
		/** Free-text description. */
		description?: string;
		/** ID of the uploaded document, returned by a `ready` intake file upload. */
		documentId: string;
		/** Invoice due date. In the ISO 8601 date-time format. */
		dueDate?: string;
		grossAmount?: number;
		/** Invoice number. */
		invoiceNumber?: string;
		issueDate?: string;
		/** Line items extracted from the invoice. Amounts are decimals in `currency`, as they appear on the document, not minor units. */
		lineItems?: Array<{
			/** Line item description. */
			description: string;
			/** Quantity. */
			quantity?: number | null;
			/** Tax amount. */
			taxAmount?: number | null;
			/** Tax rate, as a percentage between 0 and 100. */
			taxRate?: number | null;
			/** Total amount, excluding tax. */
			totalAmountWithoutTax?: number | null;
			/** Unit price, excluding tax. */
			unitPriceWithoutTax?: number | null;
		}>;
		/** Net amount, as a decimal in `currency` (12.5 means 12.50), not minor units. Reading the intake back returns it in minor units (or null when `currency` is missing or unsupported). */
		netAmount?: number;
		/** ID of the purchase order to link. Takes precedence over `purchaseOrderNumber`. The purchase order must exist, be open, and be visible to the assignee, otherwise the request is rejected. */
		purchaseOrderId?: string;
		/** Related purchase order number, in the format: `PO-123` or `123` (case insensitive). Ignored when `purchaseOrderId` is provided. */
		purchaseOrderNumber?: string;
		supplier: {
			/** Supplier BIC. */
			bic?: string;
			/** Supplier IBAN. */
			iban?: string;
			/** Supplier name. */
			name: string;
			/** Supplier registration number. */
			registrationNumber?: string;
			/** Supplier VAT number. */
			vatNumber?: string;
		};
		type: 'forwarded_invoice' | 'forwarded_credit_note';
		/** Credit note number. */
		creditNoteNumber?: string;
	};
	'intakes.get': {
		/** Company ID. */
		companyId: string;
		/** Intake ID. */
		id: string;
	};
	'intakes.getUploadStatus': {
		/** The company ID. */
		companyId: string;
		/** The upload ID. */
		uploadId: string;
	};
	'intakes.list': {
		/** Fetch a known set of intakes by id. */
		ids?: Array<SpendeskIntakeIdInput>;
		/** Filter by lifecycle stage. Each stage matches its underlying statuses (see `stage`). Combined with `status` the two filters intersect. */
		stage?: Array<SpendeskIntakeStageInput>;
		/** Filter by fine-grained status. */
		status?: Array<SpendeskIntakeStatusInput>;
		/** Only intakes with `createdAt` at or after this instant. An ISO 8601 date-time, e.g. `2026-08-01T09:30:00Z` — not a plain `YYYY-MM-DD`. */
		createdAfter?: SpendeskDateTimeInput;
		/** Only intakes with `createdAt` at or before this instant. An ISO 8601 date-time, e.g. `2026-08-31T23:59:59Z` — not a plain `YYYY-MM-DD`. */
		createdBefore?: SpendeskDateTimeInput;
		/** Only intakes with `updatedAt` at or after this instant. An ISO 8601 date-time, e.g. `2026-08-01T09:30:00Z` — not a plain `YYYY-MM-DD`. */
		updatedAfter?: SpendeskDateTimeInput;
		/** Only intakes with `updatedAt` at or before this instant. An ISO 8601 date-time, e.g. `2026-08-31T23:59:59Z` — not a plain `YYYY-MM-DD`. */
		updatedBefore?: SpendeskDateTimeInput;
		/** Only intakes with `issueDate` on or after this date. A calendar date, `YYYY-MM-DD`, e.g. `2026-08-01` — not a date-time. */
		issuedAfter?: SpendeskDateInput;
		/** Only intakes with `issueDate` on or before this date, the whole day included. A calendar date, `YYYY-MM-DD`, e.g. `2026-08-31` — not a date-time. */
		issuedBefore?: SpendeskDateInput;
		/** Only intakes with `dueDate` on or after this date. A calendar date, `YYYY-MM-DD`, e.g. `2026-08-01` — not a date-time. */
		dueAfter?: SpendeskDateInput;
		/** Only intakes with `dueDate` on or before this date, the whole day included. A calendar date, `YYYY-MM-DD`, e.g. `2026-08-31` — not a date-time. */
		dueBefore?: SpendeskDateInput;
		/** Maximum number of intakes to return in one page. */
		limit?: number;
		/** Opaque pagination cursor returned as `meta.pagination.nextCursor` by a previous call. Omit to fetch the first page. */
		cursor?: string;
		/** Company ID. */
		companyId: string;
	};
	'invoices.get': {
		/** Company ID. */
		companyId: string;
		id: SpendeskInvoiceIdInput;
	};
	'invoices.getSummary': {
		/** Filter by the supplier's invoice number (case-insensitive exact match). Ignored with type=creditNote; use search to find a credit note by its number. */
		invoiceNumber?: string;
		supplierId?: Array<string>;
		buyerId?: Array<string>;
		purchaseOrderId?: Array<string>;
		costCenterId?: Array<string>;
		/** Filter by expense category, matching the ids in the invoice `expenseCategories`. A split invoice matches if any of its categories does. Known gap: fully paid invoices (stage `settled`) are not matched by this filter, so they are left out of the result. */
		expenseCategoryId?: Array<string>;
		type?: SpendeskInvoiceTypeInput;
		/** Filter by stage; any of the listed values matches. When omitted, every stage except `cancelled` is returned; pass `cancelled` to get cancelled invoices. Draft and incomplete invoices are never listed here, not even under `pendingApproval`; fetch one by ID instead, which fails while it still… */
		stage?: Array<SpendeskInvoiceStageInput>;
		paymentStatus?: Array<SpendeskPaymentStatusInput>;
		/** Not applied yet: results are not filtered by payment source. */
		paymentSource?: Array<SpendeskPaymentSourceInput>;
		/** Not applied yet: results are not filtered by payment method. */
		paymentMethod?: Array<SpendeskPaymentMethodInput>;
		exportStatus?: Array<SpendeskExportStatusInput>;
		documentaryEvidenceStatus?: Array<SpendeskDocumentaryEvidenceStatusInput>;
		/** `true`: only invoices currently in dispute with the supplier, the same as `stage` `disputed`; `false`: all others. Combined with `stage`, both must match. An invoice archived after a dispute is `cancelled`, not disputed, and credit notes are never returned as disputed. */
		isDisputed?: boolean;
		currency?: SpendeskCurrencyInput;
		minGrossAmount?: number;
		maxGrossAmount?: number;
		issuedAfter?: SpendeskDateInput;
		issuedBefore?: SpendeskDateInput;
		dueAfter?: SpendeskDateInput;
		dueBefore?: SpendeskDateInput;
		createdAfter?: SpendeskDateTimeInput;
		createdBefore?: SpendeskDateTimeInput;
		updatedAfter?: SpendeskDateTimeInput;
		updatedBefore?: SpendeskDateTimeInput;
		search?: string;
		/** Company ID. */
		companyId: string;
	};
	'invoices.list': {
		ids?: Array<SpendeskInvoiceIdInput>;
		/** Filter by the supplier's invoice number (case-insensitive exact match). Ignored with type=creditNote; use search to find a credit note by its number. */
		invoiceNumber?: string;
		supplierId?: Array<string>;
		buyerId?: Array<string>;
		purchaseOrderId?: Array<string>;
		costCenterId?: Array<string>;
		/** Filter by expense category, matching the ids in the invoice `expenseCategories`. A split invoice matches if any of its categories does. Known gap: fully paid invoices (stage `settled`) are not matched by this filter, so they are left out of the result. */
		expenseCategoryId?: Array<string>;
		type?: SpendeskInvoiceTypeInput;
		/** Filter by stage; any of the listed values matches. When omitted, every stage except `cancelled` is returned; pass `cancelled` to get cancelled invoices. Draft and incomplete invoices are never listed here, not even under `pendingApproval`; fetch one by ID instead, which fails while it still… */
		stage?: Array<SpendeskInvoiceStageInput>;
		paymentStatus?: Array<SpendeskPaymentStatusInput>;
		/** Not applied yet: results are not filtered by payment source. */
		paymentSource?: Array<SpendeskPaymentSourceInput>;
		/** Not applied yet: results are not filtered by payment method. */
		paymentMethod?: Array<SpendeskPaymentMethodInput>;
		exportStatus?: Array<SpendeskExportStatusInput>;
		documentaryEvidenceStatus?: Array<SpendeskDocumentaryEvidenceStatusInput>;
		/** `true`: only invoices currently in dispute with the supplier, the same as `stage` `disputed`; `false`: all others. Combined with `stage`, both must match. An invoice archived after a dispute is `cancelled`, not disputed, and credit notes are never returned as disputed. */
		isDisputed?: boolean;
		currency?: SpendeskCurrencyInput;
		minGrossAmount?: number;
		maxGrossAmount?: number;
		issuedAfter?: SpendeskDateInput;
		issuedBefore?: SpendeskDateInput;
		dueAfter?: SpendeskDateInput;
		dueBefore?: SpendeskDateInput;
		createdAfter?: SpendeskDateTimeInput;
		createdBefore?: SpendeskDateTimeInput;
		updatedAfter?: SpendeskDateTimeInput;
		updatedBefore?: SpendeskDateTimeInput;
		search?: string;
		/** Maximum number of invoices to return in one page. */
		limit?: number;
		/** Opaque pagination cursor returned as `meta.pagination.nextCursor` by a previous call. Omit to fetch the first page. */
		cursor?: string;
		/** Field to sort by. Combined with `sort` to set direction. */
		sortBy?:
			| 'createdAt'
			| 'updatedAt'
			| 'issueDate'
			| 'dueDate'
			| 'grossAmount';
		/** Sort direction. */
		sort?: 'asc' | 'desc';
		/** Company ID. */
		companyId: string;
	};
	'journals.create': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Period start date */
		from: string;
		/** Whether to include payables that have already been exported to accounting in the export results. When set to `false` (default), only payables not yet exported are included. */
		includeAlreadyExportedPayables?: boolean;
		/** Whether the entries included in the export should be marked as exported after the export is generated. When set to `false` (default), the export is generated without updating the bookkeeping status of the entries */
		markEntriesAsExported?: boolean;
		/** Accounting templates to use for the export */
		templates?: {
			/** The ID of the template to use for the bank journal */
			bankJournalTemplateId?: string;
			/** The ID of the template to use for the purchase journal */
			purchaseJournalTemplateId?: string;
		};
		/** Period end date, no more than 31 days from `from` */
		to: string;
		userLanguage?: 'en-GB' | 'fr' | 'de';
	};
	'journals.download': {
		journalType: 'purchase' | 'bank';
		/** Request UUID */
		key: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'journals.listTemplates': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'payableSnapshots.create': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** A list of statuses to filter payables by. */
		bookkeepingStatus?: Array<SpendeskBookkeepingStatusInput>;
		/** Period start date for the creation date. */
		createdFrom?: string;
		/** Period end date for the creation date, that will be defaulted to the end of day (so T23:59:59). */
		createdTo?: string;
		/** String containing a UTC datetime expressed in ISO 8601 format like `2023-05-12T14:06:40Z` (source `https://en.wikipedia.org/wiki/ISO_8601`). Returns payables exported after the given date. */
		exportedAfter?: SpendeskDateTimeInput;
		/** Returns payables with a due date on or after the given date. */
		fromDueDate?: string;
		/** Period start date. */
		fromPayableDate?: string;
		/** When true, returns only payables with a settlement. When false, returns only payables without a settlement. */
		hasSettlement?: boolean;
		/** A list of payable IDs to filter by. */
		ids?: Array<string>;
		/** When true, returns only overdue payables. When false, returns only non-overdue payables. */
		isOverdue?: boolean;
		/** Determines by which field payables are sorted. */
		sortBy?: 'payableDate';
		/** Determines in which order payables are sorted by. */
		sortOrder?: 'asc' | 'desc';
		/** A list of supplier IDs to filter by. */
		supplierIds?: Array<string>;
		/** Returns payables with a due date on or before the given date. */
		toDueDate?: string;
		/** Period end date, no more than 31 days from `fromPayableDate` */
		toPayableDate?: string;
		/** A list of payable types to filter by. */
		type?: Array<
			| 'expenseClaim'
			| 'invoicePurchase'
			| 'creditNote'
			| 'singlePurchaseCard'
			| 'multiUseCard'
			| 'subscriptionCard'
			| 'physicalCard'
			| 'mileageAllowance'
			| 'perDiemAllowance'
			| 'reverseBill'
		>;
		/** Returns payables modified after a given date. */
		updatedFrom?: string;
	};
	'payableSnapshots.get': {
		/** Page number */
		page?: number;
		/** Key received from the response of [Create a Snapshot of Payables](/reference/v1-create-snapshot-payables). */
		key: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'payables.downloadAttachments': {
		/** The ID of the Payable */
		payableId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'payables.get': {
		/** Extra data to embed in the response. `externalIds` costs one additional lookup per request, so it is opt-in. */
		include?: Array<'externalIds'>;
		/** ID of the payable to retrieve. */
		id: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'payables.markReady': {
		/** The ID of the Payable */
		id: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** The current version of the Payable to mark as ready. */
		version: number;
	};
	'payables.search': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Opaque pagination cursor returned in the previous response’s nextCursor field. Omit for the first page. */
		cursor?: string;
		/** Return only payables carrying one of these IDs in an external system (ERP), exact match. Resolved against the external-reference registry, so payables without an exported ID are excluded. Combined with `filters` using AND. From 1 to 50 per request; omit it rather than send an empty list. Send it… */
		externalIds?: Array<string>;
		/** A single value filter or a compound filter group. Omit to return all payables. */
		filters?: SpendeskSearchPayableFilterInput;
		/** Extra data to embed in the response. `externalIds` costs one additional lookup per request, so it is opt-in. */
		include?: Array<'externalIds'>;
		/** Maximum number of payables to return per page, from 1 to 1000. Defaults to 1000. */
		limit?: number;
		/** Restrict the `externalIds` filter to one external system (e.g. Netsuite, pennylane). Ignored without that filter, and it does not narrow the `externalIds` include, which returns the IDs from every system (read `provider` on each entry). */
		provider?: string;
		/** Sort order by creation date. Defaults to ascending. */
		sort?: 'asc' | 'desc';
	};
	'payables.updateAccountingFields': {
		/** The ID of the Payable */
		id: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Account payable to apply to the Payable. */
		accountPayableId?: string;
		/** Date in the `YYYY-MM-DD` format. */
		accountingDate?: string;
		/** Prepaid-expense amortisation period to apply to the Payable. */
		amortisation?: {
			/** Date in the `YYYY-MM-DD` format. */
			endDate: string;
			/** Date in the `YYYY-MM-DD` format. */
			startDate: string;
		};
		/** Description to apply to the Payable. */
		description?: string;
		/** Complete replacement for the payable line items. To preserve a line returned by GET /v1/payables/{id}, map financial.grossAmount.amount to grossAmount, expenseAccount.id to expenseAccountId, vatAccount.id or reverseChargeAccount.id to taxAccountId, costCenterId directly, and analyticalProperties… */
		lineItems?: Array<{
			/** Complete analytical field value set; an empty array clears it. All lines must use the same set when analytical splitting is disabled. */
			analyticalFieldValues: Array<{
				/** ID of the analytical field. */
				fieldId: string;
				/** ID of the analytical field value. */
				valueId: string;
			}>;
			/** Cost center ID, or null to clear it. All lines must use the same value when analytical splitting is disabled. */
			costCenterId: string | null;
			/** Expense account ID, or null to leave the line unassigned. */
			expenseAccountId: string | null;
			/** Gross amount of this line in the payable currency smallest unit (for example cents for EUR and USD, or yen for JPY). */
			grossAmount: number;
			/** Tax or reverse-charge account ID. Use null only to leave the line without an assigned tax account. Null does not mean tax-exempt, zero-rated, or reverse charge; those treatments require the matching company tax account ID. */
			taxAccountId: string | null;
		}>;
		/** The current version of the Payable to update. */
		version: number;
	};
	'payables.updateBookkeepingStatus': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Payables to update */
		payables: Array<
			| {
					/** The ID of the Payable */
					id: string;
					/** The new bookkeeping status to set for the Payable */
					status: 'exportedManually';
					/** The version of the Payable to update */
					version: number;
			  }
			| {
					/** The ID of the Payable */
					id: string;
					/** The reason for the failure */
					message?: string;
					/** The new bookkeeping status to set for the Payable */
					status: 'failedExport';
					/** The version of the Payable to update */
					version: number;
			  }
		>;
		/** The new bookkeeping status to set for the Payables */
		status?: 'exportedManually';
	};
	'purchaseOrders.cancel': {
		/** Ignored. The response only reports the outcome, not the purchase order or its line items. */
		withItems?: boolean;
		/** The ID of the purchase order to cancel */
		purchaseOrderId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'purchaseOrders.close': {
		/** Ignored. The response only reports the outcome, not the purchase order or its line items. */
		withItems?: boolean;
		/** The ID of the purchase order to close */
		purchaseOrderId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'purchaseOrders.create': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		amount: {
			/** Amount in the smallest currency unit (e.g., cents for USD) */
			amount: number;
			/** ISO 4217 currency code (e.g., USD, EUR) */
			currency: string;
			/** Number of decimal places (e.g., 2 for USD) */
			precision: number;
		};
		analyticalSplits?: Array<{
			amount: {
				/** Amount in the smallest currency unit (e.g., cents for USD) */
				amount: number;
				/** ISO 4217 currency code (e.g., USD, EUR) */
				currency: string;
				/** Number of decimal places (e.g., 2 for USD) */
				precision: number;
			};
			costCenterId?: string | null;
			customFields?: Array<{
				customFieldId: string;
				customFieldValueId?: string | null;
				value?: (string | boolean) | null;
			}>;
			percentage: number;
		}>;
		costCenterId: string;
		customFieldAssociations: Array<{
			customFieldId: string;
			customFieldValueId?: string | null;
			value?: (string | boolean) | null;
		}>;
		deliveryNotesExpected?: boolean;
		description?: string;
		endDate: string;
		externalPONumber?: string;
		items?: Array<{
			name: string;
			quantity: number;
			unitPrice: {
				/** Amount in the smallest currency unit (e.g., cents for USD) */
				amount: number;
				/** ISO 4217 currency code (e.g., USD, EUR) */
				currency: string;
				/** Number of decimal places (e.g., 2 for USD) */
				precision: number;
			};
			vatRate?: number;
		}>;
		netAmount: {
			/** Amount in the smallest currency unit (e.g., cents for USD) */
			amount: number;
			/** ISO 4217 currency code (e.g., USD, EUR) */
			currency: string;
			/** Number of decimal places (e.g., 2 for USD) */
			precision: number;
		};
		startDate: string;
		teamId?: string;
		userId: string;
		supplierId?: string;
		supplierName?: string;
	};
	'purchaseOrders.downloadDocument': {
		purchaseOrderId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'purchaseOrders.get': {
		/** Whether to include line items in the response */
		withItems?: boolean;
		/** The ID of the purchase order to retrieve */
		purchaseOrderId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'purchaseOrders.list': {
		/** Page number */
		page?: number;
		/** Page size */
		pageSize?: number;
		/** Whether to include line items in the response */
		withItems?: boolean;
		/** Filter by supplier IDs */
		supplierIds?: string | Array<string>;
		/** Filter by purchase order status */
		status?:
			| 'open'
			| 'closed'
			| 'cancelled'
			| Array<'open' | 'closed' | 'cancelled'>;
		/** Not a filter: results only ever cover the one company the request is served for (the company of a company-level token, or the company in the `X-Company-Id` header for an organisation-level token); send one request per company. IDs outside your authorized companies are rejected with 403. */
		companyIds?: string | Array<string>;
		/** Filter purchase orders whose request details were created on or after this date (YYYY-MM-DD, from 00:00 UTC). */
		createdFrom?: string;
		/** Filter purchase orders whose request details were created up to and including 00:00 UTC of this date (YYYY-MM-DD), so the rest of that day is excluded; to include a full day, pass the next day, which also includes requests created exactly at its 00:00 UTC. */
		createdTo?: string;
		/** Filter purchase orders with start date from this date (YYYY-MM-DD) */
		startDateFrom?: string;
		/** Filter purchase orders with start date until this date (YYYY-MM-DD) */
		startDateTo?: string;
		/** Filter purchase orders with end date from this date (YYYY-MM-DD) */
		endDateFrom?: string;
		/** Filter purchase orders with end date until this date (YYYY-MM-DD) */
		endDateTo?: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'requests.get': {
		/** Include the `approval` object on the returned request. */
		withApproval?: boolean;
		/** The ID of the request to retrieve. */
		requestId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'requests.list': {
		/** Page number */
		page?: number;
		/** Page size */
		pageSize?: number;
		/** Filter by request type. Without it, every listed type except `subscription_increase`, `purchase_order`, `invoice`, `credit_note`, `travel_budget` and `travel_booking` is returned. */
		type?:
			| 'single_purchase'
			| 'subscription'
			| 'subscription_increase'
			| 'multi_use_card'
			| 'multi_use_card_top_up'
			| 'multi_use_card_end_date_change'
			| 'card_load'
			| 'purchase_order'
			| 'invoice'
			| 'credit_note'
			| 'travel_budget'
			| 'travel_booking'
			| 'expense'
			| 'mileage_allowance'
			| 'per_diem_allowance';
		/** Filter by request state. */
		state?:
			| 'pending'
			| 'approved'
			| 'refused'
			| 'expired'
			| 'cancelled'
			| 'incomplete'
			| 'draft'
			| 'rejected_by_controller'
			| 'supplier_disputed';
		/** Filters claims (`expense`, `mileage_allowance`, `per_diem_allowance`) only, so combine it with a claim `type`: other types never match it. `true` keeps the claims a controller reviewed, `false` the others. */
		reviewed?: boolean;
		/** Filters claims (`expense`, `mileage_allowance`, `per_diem_allowance`) only, so combine it with a claim `type`: other types never match it. Keeps the claims coded to this expense category (the `expenseCategory.id` returned). */
		expenseCategoryId?: string;
		/** Keeps the expenses dated on or after this day (YYYY-MM-DD, UTC, the `expenseDate` returned). Only `expense` requests have a filterable expense date, so `type` must be `expense` alone: any other `type`, or no `type`, answers 400. */
		expenseDateFrom?: SpendeskDateInput;
		/** Keeps the expenses dated on or before this day (YYYY-MM-DD, UTC, included). Same rule as `expenseDateFrom`; a day earlier than `expenseDateFrom` answers 400. */
		expenseDateTo?: SpendeskDateInput;
		/** Filter by requester user ID. */
		requesterId?: string;
		/** Keeps the requests of this team (the `teamId` returned). */
		teamId?: string;
		/** Keeps the requests of this cost centre (the `costCentreId` returned). */
		costCentreId?: string;
		/** Filter by supplier ID. */
		supplierId?: string;
		/** Return requests created on or after this date (YYYY-MM-DD, UTC). */
		createdAfter?: string;
		/** Return requests created on or before this date (YYYY-MM-DD, UTC). */
		createdBefore?: string;
		/** Filter by minimum requested amount, in major units. Compared against the request's amount converted to the company's functional currency using stored exchange rates. */
		minAmount?: number;
		/** Filter by maximum requested amount, in major units. Compared against the request's amount converted to the company's functional currency using stored exchange rates. */
		maxAmount?: number;
		/** Include the `approval` object on each returned request. Off by default because resolving the approval chain costs an extra lookup per page. */
		withApproval?: boolean;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'settlements.list': {
		/** Page number */
		page?: number;
		/** Page size */
		pageSize?: number;
		/** The date and time the settlement first got exported to accounting, with timezone offset (use `Z` for UTC). */
		exportedAfter?: SpendeskDateTimeInput;
		/** The date and time before which the settlement was first exported to accounting, with timezone offset (use `Z` for UTC). */
		exportedBefore?: SpendeskDateTimeInput;
		/** Payment account used for the settlement. Card settlements are always `spendeskAccount`; `externalAccount` matches only wire transfers emitted from an external bank account. */
		paidFrom?: Array<'externalAccount' | 'spendeskAccount'>;
		/** An array of settlement IDs, exploded `(ids=1&ids=2)`. */
		ids?: Array<string>;
		state?: Array<'created' | 'exported' | 'failedToExport'>;
		/** Filter settlements by type. */
		types?: Array<
			| 'payment'
			| 'refund'
			| 'advance'
			| 'cashReturn'
			| 'chargeback'
			| 'reimbursement'
		>;
		clearedFrom?: SpendeskDateInput | SpendeskDateTimeInput;
		clearedTo?: SpendeskDateInput | SpendeskDateTimeInput;
		/** The ID of the supplier to filter settlements by. */
		supplierId?: string;
		/** Filter settlements by transaction description. */
		transactionDescription?: string;
		/** Return only settlements with at least one allocation carrying one of these IDs in an external system (ERP), exact match, exploded `(externalIds=A&externalIds=B)`. Resolved against the external-reference registry, so settlements without an exported allocation ID are excluded. Combined with every… */
		externalIds?: Array<string>;
		/** Restrict the `externalIds` filter to one external system (e.g. Netsuite, pennylane). Ignored without that filter, and it does not narrow the `externalIds` include, which returns the IDs from every system (read `provider` on each entry). */
		provider?: string;
		/** Extra data to embed in the response. `externalIds` adds `allocations[].externalIds` and costs one additional lookup per request, so it is opt-in. */
		include?: Array<'externalIds'>;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'settlements.updateState': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Settlements to update */
		settlements: Array<{
			/** The ID of the settlement to update */
			id: string;
			/** The new state to set for the settlement */
			state: 'exported';
			/** The current version of the settlement */
			version: number;
		}>;
	};
	'suppliers.createMany': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Array of suppliers to create (minimum 1 item). */
		items: Array<SpendeskSupplierToCreateInput>;
	};
	'suppliers.get': {
		/** Extra data to embed in the response. */
		include?: Array<'externalIds'>;
		/** ID of the supplier to retrieve. */
		id: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'suppliers.list': {
		/** Page number */
		page?: number;
		/** Page size */
		pageSize?: number;
		/** Supplier IDs to filter by. */
		ids?: Array<string>;
		/** Free-text supplier search, for example by supplier name. */
		search?: string;
		updatedBefore?: SpendeskDateTimeInput;
		updatedAfter?: SpendeskDateTimeInput;
		createdBefore?: SpendeskDateTimeInput;
		createdAfter?: SpendeskDateTimeInput;
		/** ISO alpha-2 code of the bank country */
		bankCountry?: string;
		/** Supplier IBAN */
		iban?: string;
		/** Supplier VAT number */
		vatNumber?: string;
		/** Selects one archive state and is not additive: true returns ONLY archived suppliers, false ONLY active ones. Omit it to get both — every row carries isArchived. */
		isArchived?: 'true' | 'false';
		/** Return only suppliers carrying one of these IDs in an external system (ERP), exact match, exploded `(externalIds=A&externalIds=B)`. Resolved against the external-reference registry, so unmapped suppliers are excluded. Up to 50 per request. */
		externalIds?: Array<string>;
		/** Restrict the `externalIds` filter to one external system (e.g. Netsuite, Xero). Worth setting when a company has been connected to more than one ERP, since the same external ID string can exist in each. Ignored without that filter, and it does not narrow the `externalIds` include, which returns… */
		provider?: string;
		/** Extra data to embed in the response. `externalIds` costs one additional lookup per request, so it is opt-in. */
		include?: Array<'externalIds'>;
		/** Field to sort suppliers by. */
		sortBy?: 'name' | 'created_at' | 'updated_at';
		/** Sort direction. */
		sort?: 'asc' | 'desc';
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'suppliers.setStatus': {
		/** ID of the supplier to update. */
		id: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Indicates new status of the supplier. `true` to archive, `false` to unarchive. */
		isArchived: boolean;
	};
	'suppliers.setStatuses': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Indicates new status of the supplier. `true` to archive, `false` to unarchive. */
		isArchived: boolean;
		/** Supplier IDs to update. When omitted, the action applies to all company suppliers. */
		supplierIds?: Array<string>;
	};
	'suppliers.update': {
		/** ID of the supplier to update. */
		id: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		bankInfo?: {
			/** The account holder name of the supplier. */
			accountHolderName?: string;
			/** The account number of the supplier. */
			accountNumber?: string;
			/** The bank country of the supplier. */
			bankCountry?: string;
			/** The BIC of the supplier. */
			bic?: string;
			/** The IBAN of the supplier. */
			iban?: string;
			/** The routing number of the supplier. */
			routingNumber?: string;
			/** The sort code of the supplier. */
			sortCode?: string;
		};
		/** The name of the supplier. */
		name?: string;
		/** The primary email of the supplier. */
		primaryEmail?: string;
		supplierDetails?: {
			/** The address of the supplier. */
			address?: string;
			/** The city of the supplier. */
			city?: string;
			/** The country of the supplier. */
			country?: string;
			/** The legal name of the supplier. */
			legalName?: string;
			/** The registration number of the supplier. */
			registrationNumber?: string;
			/** The VAT number of the supplier. */
			vatNumber?: string;
			/** The zipcode of the supplier. */
			zipcode?: string;
		};
	};
	'suppliers.updateMany': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Array of suppliers to update (minimum 2 items). */
		items: Array<SpendeskSupplierToUpdateBulkInput>;
	};
	'transactions.listFailed': {
		/** Return transactions on or after this date (YYYY-MM-DD). */
		startDate?: string;
		/** Return transactions on or before this date (YYYY-MM-DD), inclusive of the full day. */
		endDate?: string;
		/** Filter by user ID. */
		userId?: string;
		/** Filter by card ID. */
		cardId?: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'transactions.listSuccessful': {
		/** Page number */
		page?: number;
		/** Page size */
		pageSize?: number;
		/** Return transactions on or after this date (YYYY-MM-DD). Filters on the payment settlement date (returned as createdAt). */
		startDate?: string;
		/** Return transactions on or before this date (YYYY-MM-DD), inclusive of the full day. Filters on the payment settlement date (returned as createdAt). */
		endDate?: string;
		/** Filter by user ID. */
		userId?: string;
		/** Filter by card ID. */
		cardId?: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'users.createMany': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Array of users to create (1 to 50). */
		items: Array<SpendeskUserToCreateInput>;
	};
	'users.deactivate': {
		/** ID of the user to deactivate. */
		userId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'users.get': {
		/** Extra related data to embed on the user. Each value costs one additional lookup per request, so it is opt-in. Repeat the parameter for multiple values (e.g. `include=manager&include=teams`). */
		include?: Array<'manager' | 'costCenter' | 'teams' | 'spendingPolicy'>;
		/** ID of the user to retrieve. */
		id: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'users.list': {
		/** Page number */
		page?: number;
		/** Page size */
		pageSize?: number;
		/** User IDs to filter by. */
		ids?: Array<string>;
		/** The user status to filter for. */
		status?: 'active' | 'archived' | 'pending';
		/** Extra related data to embed on each user. Each value costs one additional lookup per request, so it is opt-in. Repeat the parameter for multiple values (e.g. `include=manager&include=teams`). */
		include?: Array<'manager' | 'costCenter' | 'teams' | 'spendingPolicy'>;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'users.listForCompany': {
		/** Page number */
		page?: number;
		/** Page size */
		pageSize?: number;
		/** User IDs to filter by. */
		ids?: Array<string>;
		/** The user status to filter for. */
		status?: 'active' | 'archived' | 'pending';
		/** Extra related data to embed on each user. Each value costs one additional lookup per request, so it is opt-in. Repeat the parameter for multiple values (e.g. `include=manager&include=teams`). */
		include?: Array<'manager' | 'costCenter' | 'teams' | 'spendingPolicy'>;
		/** Company ID. */
		companyId: string;
	};
	'users.setCostCenter': {
		/** ID of the user to update. */
		userId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** ID of the cost center to set as the user's default, or `null` to clear it. */
		costCenterId: string | null;
	};
	'users.setManager': {
		/** ID of the user to update. */
		userId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Email of the manager, or `null` to remove the manager. */
		managerEmail?: string | null;
		/** ID of the manager, or `null` to remove the manager. */
		managerId?: string | null;
	};
	'users.setRole': {
		/** ID of the user to update. */
		userId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** The user's roles in the company, as you last read them. */
		currentRoles: Array<
			'requester' | 'controller' | 'admin' | 'accountOwner' | 'travelManager'
		>;
		/** The role the user gets in the company. */
		role: 'requester' | 'controller';
	};
	'users.update': {
		/** ID of the user to update. */
		userId: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** The user's first name. */
		firstName?: string;
		/** The user's last name. */
		lastName?: string;
	};
	'wallet.getSummary': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'wallet.listLoads': {
		/** Page number */
		page?: number;
		/** Page size */
		pageSize?: number;
		/** Start date of the requested period, with timezone offset (`Z` for UTC). */
		from?: SpendeskDateTimeInput;
		/** End date of the requested period, with timezone offset (`Z` for UTC). */
		to?: SpendeskDateTimeInput;
		/** GBP wallets only: `meta.pagination.nextCursor` from the previous page. */
		cursor?: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'webhookInstances.create': {
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		events: {
			/** Events related to payables */
			payables?: Array<'created' | 'prepared'>;
			/** Events related to settlements */
			settlements?: Array<'created'>;
		};
		/** The URL of the webhook endpoint */
		url: string;
	};
	'webhookInstances.delete': {
		/** The id of the webhook instance */
		id: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'webhookInstances.get': {
		/** The id of the webhook instance */
		id: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'webhookInstances.list': {
		/** Filter by enabled status */
		enabled?: boolean;
		/** Filter by deleted status */
		isDeleted?: boolean;
		/** Filter by live mode */
		liveMode?: boolean;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
	};
	'webhookInstances.update': {
		/** The id of the webhook instance */
		id: string;
		/** ID of the company the request acts on. Required with an organisation-level token; not needed with a company-level token. */
		targetCompanyId?: string;
		/** Whether the webhook is enabled or not */
		enabled?: boolean;
		/** The URL of the webhook endpoint */
		url?: string;
	};
	'webhookSubscriptions.create': {
		/** HTTPS URL that receives the signed deliveries. It must not contain credentials or resolve to a private address. */
		callbackUrl: string;
		/** Restricts the subscription to one company of the organisation. */
		companyId?: string;
		/** Event types the subscription receives. */
		eventTypes: Array<
			'payables.created' | 'payables.prepared' | 'settlements.created'
		>;
	};
	'webhookSubscriptions.delete': {
		/** Subscription ID. */
		id: string;
	};
	'webhookSubscriptions.disable': {
		/** Subscription ID. */
		id: string;
	};
	'webhookSubscriptions.enable': {
		/** Subscription ID. */
		id: string;
	};
	'webhookSubscriptions.get': {
		/** Subscription ID. */
		id: string;
	};
	'webhookSubscriptions.list': Record<string, never>;
	'webhookSubscriptions.update': {
		/** Subscription ID. */
		id: string;
		/** HTTPS URL that receives the signed deliveries. It must not contain credentials or resolve to a private address. */
		callbackUrl?: string;
		/** Event types the subscription receives. */
		eventTypes?: Array<
			'payables.created' | 'payables.prepared' | 'settlements.created'
		>;
	};
};

type SpendeskDocumentedOutputs = {
	'accounting.getExportStatus': {
		entityIds?: Array<string> | null;
		entityType?: string | null;
		/** IDs the exported entities received in external systems (ERPs), one entry per exported record that has one; match them to `entityIds` through `entityId`. Entities without an ID have no entry. For `settlementAllocation`, IDs are recorded per allocation: `entityId` is the settlement ID and a… */
		externalIds?: Array<{
			/** ID of the entity, as listed in `entityIds`. */
			entityId?: string | null;
			/** ID of the entity in the external system. */
			externalId?: string | null;
			/** The external system the ID belongs to (e.g. Netsuite, Xero). */
			provider?: string | null;
			/** Who recorded the ID. `native_integration` means a native ERP export recorded it; `public_api` means it was set through the API. */
			source?: string | null;
			/** When this ID was last recorded or updated in Spendesk (ISO 8601), not the date of the document in the external system. */
			timestamp?: string | null;
		}> | null;
	};
	'accounting.refreshSettings': {
		/** The refresh has been accepted and runs asynchronously. */
		outcome?: string | null;
	};
	'accounts.archive': {
		/** Spendesk accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.assignCreditors': {
		result?: string | null;
	};
	'accounts.create': {
		item?: {
			auxiliaryCode?: string | null;
			code?: string | null;
			companyId?: string | null;
			createdAt?: string | null;
			creditCode?: string | null;
			currency?: string | null;
			description?: string | null;
			externalId?: string | null;
			id?: string | null;
			isArchived?: boolean | null;
			isAvailable?: boolean | null;
			name?: string | null;
			purpose?: string | null;
			taxRate?: number | null;
			type?: string | null;
		} | null;
	};
	'accounts.get': {
		auxiliaryCode?: string | null;
		code?: string | null;
		companyId?: string | null;
		createdAt?: string | null;
		creditCode?: string | null;
		currency?: string | null;
		description?: string | null;
		externalId?: string | null;
		id?: string | null;
		isArchived?: boolean | null;
		isAvailable?: boolean | null;
		name?: string | null;
		purpose?: string | null;
		taxRate?: number | null;
		type?: string | null;
	};
	'accounts.list': {
		currentFetch?: number | null;
		currentOffset?: number | null;
		data?: Array<{
			auxiliaryCode?: string | null;
			code?: string | null;
			companyId?: string | null;
			createdAt?: string | null;
			creditCode?: string | null;
			currency?: string | null;
			defaultFor?: string | null;
			description?: string | null;
			externalId?: string | null;
			id?: string | null;
			isArchived?: boolean | null;
			isAvailable?: boolean | null;
			name?: string | null;
			purpose?: string | null;
			taxRate?: number | null;
			type?: string | null;
		}> | null;
		totalResults?: number | null;
	};
	'accounts.patchMany': {
		accounts?: Array<{
			auxiliaryCode?: string | null;
			code?: string | null;
			companyId?: string | null;
			createdAt?: string | null;
			creditCode?: string | null;
			currency?: string | null;
			description?: string | null;
			externalId?: string | null;
			id?: string | null;
			isArchived?: boolean | null;
			isAvailable?: boolean | null;
			name?: string | null;
			purpose?: string | null;
			taxRate?: number | null;
			type?: string | null;
		}> | null;
		failed?: Array<{
			id?: string | null;
			reason?: string | null;
			statusCode?: number | null;
		}> | null;
	};
	'accounts.removeCreditors': {
		result?: string | null;
	};
	'accounts.searchCreditors': Array<{
		accountId?: string | null;
		creditorId?: string | null;
	}>;
	'accounts.setPurpose': {
		items?: Array<{
			auxiliaryCode?: string | null;
			code?: string | null;
			companyId?: string | null;
			createdAt?: string | null;
			creditCode?: string | null;
			currency?: string | null;
			description?: string | null;
			externalId?: string | null;
			id?: string | null;
			isArchived?: boolean | null;
			isAvailable?: boolean | null;
			name?: string | null;
			purpose?: string | null;
			taxRate?: number | null;
			type?: string | null;
		}> | null;
	};
	'accounts.updateMany': {
		items?: Array<{
			auxiliaryCode?: string | null;
			code?: string | null;
			companyId?: string | null;
			createdAt?: string | null;
			creditCode?: string | null;
			currency?: string | null;
			description?: string | null;
			externalId?: string | null;
			id?: string | null;
			isArchived?: boolean | null;
			isAvailable?: boolean | null;
			name?: string | null;
			purpose?: string | null;
			taxRate?: number | null;
			type?: string | null;
		}> | null;
	};
	'analyticalFields.create': {
		data?: SpendeskAnalyticalFieldV2 | null;
	};
	'analyticalFields.delete': {
		/** Spendesk accepted the call; it answered with no body. */
		success: true;
	};
	'analyticalFields.get': {
		data?: SpendeskAnalyticalFieldV2 | null;
	};
	'analyticalFields.list': {
		/** Analytical fields list. */
		data?: Array<SpendeskAnalyticalFieldV2> | null;
		meta?: SpendeskMeta | null;
	};
	'analyticalFields.listStandard': {
		/** Analytical fields list */
		data?: Array<{
			id?: string | null;
			isArchived?: boolean | null;
			name?: string | null;
		}> | null;
		meta?: SpendeskMeta | null;
	};
	'analyticalFields.listStandardValues': {
		/** Analytical field values list */
		data?: Array<{
			id?: string | null;
			isArchived?: boolean | null;
			value?: string | null;
		}> | null;
		meta?: SpendeskMeta | null;
	};
	'analyticalFields.update': {
		data?: SpendeskAnalyticalFieldV2 | null;
	};
	'analyticalValues.create': {
		data?: SpendeskAnalyticalFieldV2Value | null;
	};
	'analyticalValues.delete': {
		/** Spendesk accepted the call; it answered with no body. */
		success: true;
	};
	'analyticalValues.get': {
		data?: SpendeskAnalyticalFieldV2Value | null;
	};
	'analyticalValues.list': {
		/** A page of analytical field values. */
		data?: Array<SpendeskAnalyticalFieldV2Value> | null;
		meta?: SpendeskAnalyticalFieldV2ValuesMeta | null;
	};
	'analyticalValues.update': {
		data?: SpendeskAnalyticalFieldV2Value | null;
	};
	'bankFees.list': {
		/** The list of bank fees. */
		data?: Array<SpendeskBankFee> | null;
		meta?: SpendeskMeta | null;
	};
	'cards.get': {
		data?: {
			/** What the card can spend right now, in `currency`, as a decimal in major units (12.5 means 12.50), not minor units. */
			availableBalance?: number | null;
			/** The single highest-priority reason this card is blocked — a card can hold several blocking reasons at once, so clearing this one may leave it blocked; do not present it as the only reason or as a complete unblocking instruction. Who/what has it blocked: user (a teammate — see… */
			blockingReason?: {
				createdAt?: string | null;
				firstName?: string | null;
				initiator?: string | null;
				lastName?: string | null;
				userId?: string | null;
			} | null;
			/** Physical card order/shipping info: state, city/country (not the full address), trackingLink, dates, consideredAsLost, estimatedReceivedAt. Only populated for physical cards while pre-activated (status Pre-activated); null or absent otherwise — this does not mean the order info no longer exists… */
			cardOrder?: {
				cardId?: string | null;
				city?: string | null;
				/** Computed at read time, not stored: true when receivedAt is null and the order was placed more than 30 days ago. receivedAt is not reliably recorded, so this is only a possible delivery-delay signal while the card is still Pre-activated; ignore it once the card is Active, Blocked or Ready. Not… */
				consideredAsLost?: boolean | null;
				country?: string | null;
				createdAt?: string | null;
				estimatedReceivedAt?: string | null;
				id?: string | null;
				receivedAt?: string | null;
				shippedAt?: string | null;
				state?: string | null;
				trackingLink?: string | null;
			} | null;
			company?: {
				id?: string | null;
				label?: string | null;
			} | null;
			costCenter?: {
				id?: string | null;
				label?: string | null;
			} | null;
			createdAt?: string | null;
			currency?: string | null;
			/** Expiry date printed on the card, set by the card provider. For multi-use cards this is NOT the date the card stops working — use multiUseCardExpiryDate instead. */
			expiryDate?: string | null;
			id?: string | null;
			lastFourDigits?: string | null;
			/** Timestamp of the last settled card payment. Explicit null means confirmed: the card has never had one. The field being absent from the response instead means the lookup temporarily failed and the status is unknown — do not treat a missing field as null. */
			lastSuccessfulPaymentTime?: string | null;
			/** Expiration date of a multi-use card (ISO 8601 datetime): the end date chosen by the requester when the card was requested. Choosing an end date is mandatory when requesting a multi-use card, so this is set on every card of type multi_use; it is absent on all other card types. For multi-use cards… */
			multiUseCardExpiryDate?: string | null;
			owner?: {
				id?: string | null;
				label?: string | null;
			} | null;
			/** Payment recurrence of the subscription, normally null for non-subscription cards. MONTHLY is also the fallback when the recurrence could not be resolved (no linked request, no interval on it, or a failed lookup), so it is not a confirmed cadence. */
			recurrence?: string | null;
			/** The originating request behind this virtual card: id, label, and the amount/currency the requester declared when creating it. amount and currency are in the requester's chosen (declared) currency, which may differ from the card's top-level currency and availableBalance — those are always in the… */
			request?: {
				amount?: number | null;
				currency?: string | null;
				id?: string | null;
				label?: string | null;
			} | null;
			/** The card's monthly budget, in `currency`, as a decimal in major units (12.5 means 12.50), not minor units. Null when no monthly budget is set. */
			spendingLimit?: number | null;
			/** Card status label: `Active`, `Blocked`, `New`, `Ready`, `Pre-activated`, `Hidden`, `Unknown`, `Aborted`, `Lost`, `Stolen`, `Damaged`, `Expired` or `Cancelled`. A status code with no label is returned as the raw code, so treat unknown values as possible. */
			status?: string | null;
			/** The subscription's remaining budget as shown on the card in the product: budgetAmount (the declared budget), spentAmount (current billing period spend only, capped at budgetAmount), availableAmount (what is left of this period's budget; 0 when at or over budget), and spentPercent (rounded whole… */
			subscriptionBudget?: {
				availableAmount?: number | null;
				budgetAmount?: number | null;
				currency?: string | null;
				spentAmount?: number | null;
				spentPercent?: number | null;
			} | null;
			supplier?: {
				id?: string | null;
				label?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'cards.getOrder': {
		data?: {
			cardId?: string | null;
			city?: string | null;
			/** Computed at read time, not stored: true when receivedAt is null and the order was placed more than 30 days ago. receivedAt is not reliably recorded, so this is only a possible delivery-delay signal while the card is still Pre-activated; ignore it once the card is Active, Blocked or Ready. Not… */
			consideredAsLost?: boolean | null;
			country?: string | null;
			createdAt?: string | null;
			estimatedReceivedAt?: string | null;
			id?: string | null;
			receivedAt?: string | null;
			shippedAt?: string | null;
			state?: string | null;
			trackingLink?: string | null;
		} | null;
	};
	'cards.list': {
		/** List of cards */
		data?: Array<{
			/** What the card can spend right now, in `currency`, as a decimal in major units (12.5 means 12.50), not minor units. */
			availableBalance?: number | null;
			/** The single highest-priority reason this card is blocked — a card can hold several blocking reasons at once, so clearing this one may leave it blocked; do not present it as the only reason or as a complete unblocking instruction. Who/what has it blocked: user (a teammate — see… */
			blockingReason?: {
				createdAt?: string | null;
				firstName?: string | null;
				initiator?: string | null;
				lastName?: string | null;
				userId?: string | null;
			} | null;
			/** Physical card order/shipping info: state, city/country (not the full address), trackingLink, dates, consideredAsLost, estimatedReceivedAt. Only populated for physical cards while pre-activated (status Pre-activated); null or absent otherwise — this does not mean the order info no longer exists… */
			cardOrder?: {
				cardId?: string | null;
				city?: string | null;
				/** Computed at read time, not stored: true when receivedAt is null and the order was placed more than 30 days ago. receivedAt is not reliably recorded, so this is only a possible delivery-delay signal while the card is still Pre-activated; ignore it once the card is Active, Blocked or Ready. Not… */
				consideredAsLost?: boolean | null;
				country?: string | null;
				createdAt?: string | null;
				estimatedReceivedAt?: string | null;
				id?: string | null;
				receivedAt?: string | null;
				shippedAt?: string | null;
				state?: string | null;
				trackingLink?: string | null;
			} | null;
			company?: {
				id?: string | null;
				label?: string | null;
			} | null;
			costCenter?: {
				id?: string | null;
				label?: string | null;
			} | null;
			createdAt?: string | null;
			currency?: string | null;
			/** Expiry date printed on the card, set by the card provider. For multi-use cards this is NOT the date the card stops working — use multiUseCardExpiryDate instead. */
			expiryDate?: string | null;
			id?: string | null;
			lastFourDigits?: string | null;
			/** Timestamp of the last settled card payment. Explicit null means confirmed: the card has never had one. The field being absent from the response instead means the lookup temporarily failed and the status is unknown — do not treat a missing field as null. */
			lastSuccessfulPaymentTime?: string | null;
			/** Expiration date of a multi-use card (ISO 8601 datetime): the end date chosen by the requester when the card was requested. Choosing an end date is mandatory when requesting a multi-use card, so this is set on every card of type multi_use; it is absent on all other card types. For multi-use cards… */
			multiUseCardExpiryDate?: string | null;
			owner?: {
				id?: string | null;
				label?: string | null;
			} | null;
			/** Payment recurrence of the subscription, normally null for non-subscription cards. MONTHLY is also the fallback when the recurrence could not be resolved (no linked request, no interval on it, or a failed lookup), so it is not a confirmed cadence. */
			recurrence?: string | null;
			/** The originating request behind this virtual card: id, label, and the amount/currency the requester declared when creating it. amount and currency are in the requester's chosen (declared) currency, which may differ from the card's top-level currency and availableBalance — those are always in the… */
			request?: {
				amount?: number | null;
				currency?: string | null;
				id?: string | null;
				label?: string | null;
			} | null;
			/** The card's monthly budget, in `currency`, as a decimal in major units (12.5 means 12.50), not minor units. Null when no monthly budget is set. */
			spendingLimit?: number | null;
			/** Card status label: `Active`, `Blocked`, `New`, `Ready`, `Pre-activated`, `Hidden`, `Unknown`, `Aborted`, `Lost`, `Stolen`, `Damaged`, `Expired` or `Cancelled`. A status code with no label is returned as the raw code, so treat unknown values as possible. */
			status?: string | null;
			/** The subscription's remaining budget as shown on the card in the product: budgetAmount (the declared budget), spentAmount (current billing period spend only, capped at budgetAmount), availableAmount (what is left of this period's budget; 0 when at or over budget), and spentPercent (rounded whole… */
			subscriptionBudget?: {
				availableAmount?: number | null;
				budgetAmount?: number | null;
				currency?: string | null;
				spentAmount?: number | null;
				spentPercent?: number | null;
			} | null;
			supplier?: {
				id?: string | null;
				label?: string | null;
			} | null;
			type?: string | null;
		}> | null;
		meta?: SpendeskMeta | null;
	};
	'cards.listBlockingHistory': {
		data?: Array<{
			blockerId?: string | null;
			createdAt?: string | null;
			endedAt?: string | null;
			id?: string | null;
			initiator?: string | null;
		}> | null;
	};
	'companies.list': {
		/** List of companies in the organisation. */
		data?: Array<{
			/** Link to this company's home page in the Spendesk web app. */
			appUrl?: string | null;
			/** Company ID. */
			id?: string | null;
			/** Company name. */
			name?: string | null;
		}> | null;
		meta?: SpendeskMeta | null;
	};
	'contracts.downloadFile': SpendeskContractFileDownloadUrl;
	'contracts.get': {
		data?: SpendeskContract | null;
	};
	'contracts.list': {
		/** A page of contracts, ordered by `sortBy` then `id`, in `sortOrder`. */
		data?: Array<SpendeskContract> | null;
		meta?: SpendeskContractsMeta | null;
	};
	'costCenters.create': {
		/** The IDs of the users who will be co-owners of the cost center. */
		coOwnerIds?: Array<string> | null;
		/** The ID of the newly created cost center. */
		id?: string | null;
		/** The name of the cost center. */
		name?: string | null;
		/** The ID of the user who will own the cost center. */
		owner?: string | null;
	};
	'costCenters.delete': {
		/** Spendesk accepted the call; it answered with no body. */
		success: true;
	};
	'costCenters.list': {
		data?: Array<{
			/** Cost center co-owner ID */
			coOwnerIds?: Array<string> | null;
			/** Cost center ID */
			id?: string | null;
			/** Whether the cost center is archived */
			isArchived?: boolean | null;
			/** Cost center name */
			name?: string | null;
			/** Cost center owner ID */
			owner?: string | null;
		}> | null;
	};
	'costCenters.update': {
		/** Spendesk accepted the call; it answered with no body. */
		success: true;
	};
	'expenseCategories.create': {
		data?: SpendeskExpenseCategoryV2 | null;
	};
	'expenseCategories.delete': {
		/** Spendesk accepted the call; it answered with no body. */
		success: true;
	};
	'expenseCategories.get': {
		data?: SpendeskExpenseCategoryV2 | null;
	};
	'expenseCategories.list': {
		/** A page of expense categories. */
		data?: Array<SpendeskExpenseCategoryV2> | null;
		meta?: SpendeskExpenseCategoryV2Meta | null;
	};
	'expenseCategories.listStandard': {
		data?: Array<{
			/** Array of cost centers */
			costCenters?: Array<{
				/** Cost center ID */
				id?: string | null;
				/** Name of cost center */
				name?: string | null;
			}> | null;
			/** Expense category ID */
			id?: string | null;
			/** Name of expense category */
			name?: string | null;
		}> | null;
	};
	'expenseCategories.update': {
		data?: SpendeskExpenseCategoryV2 | null;
	};
	'expenseCategoryFields.create': {
		data?: SpendeskExpenseCategoryFieldV2 | null;
	};
	'expenseCategoryFields.delete': {
		/** Spendesk accepted the call; it answered with no body. */
		success: true;
	};
	'expenseCategoryFields.get': {
		data?: SpendeskExpenseCategoryFieldV2 | null;
	};
	'expenseCategoryFields.list': {
		/** Expense category fields list. */
		data?: Array<SpendeskExpenseCategoryFieldV2> | null;
	};
	'expenseCategoryFields.update': {
		data?: SpendeskExpenseCategoryFieldV2 | null;
	};
	'externalReferences.list': {
		data?: Array<{
			/** Set only for exportable entities addressed per component, such as a documentary-evidence attachment. */
			componentId?: string | null;
			entityId?: string | null;
			entityType?: string | null;
			externalId?: string | null;
			/** Null for exportable entities — the export state records no name. */
			externalName?: string | null;
			provider?: string | null;
			source?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'externalReferences.upsert': {
		data?: Array<{
			entityId?: string | null;
			entityType?: string | null;
			externalId?: string | null;
			outcome?: string | null;
			/** Set when `outcome` is `failed`. */
			reason?: string | null;
		}> | null;
	};
	'intakes.create': {
		data?: {
			/** True when an Idempotency-Key was reused and this intake already existed, so nothing was created. False on every fresh intake. */
			alreadyExisted?: boolean | null;
			/** ID of the assigned user, or null if unassigned. */
			assigneeId?: string | null;
			/** Company ID. */
			companyId?: string | null;
			/** Intake ID. */
			id?: string | null;
			/** ID of the linked purchase order, or null if none was linked. */
			purchaseOrderId?: string | null;
			/** Intake status. */
			status?: string | null;
			/** Intake type. */
			type?: string | null;
		} | null;
	};
	'intakes.get': {
		data?: SpendeskIntake | null;
	};
	'intakes.getUploadStatus':
		| {
				status?: string | null;
				uploadId?: string | null;
		  }
		| {
				/** ID of the processed document. Pass it as `documentId` when creating an intake. */
				documentId?: string | null;
				status?: string | null;
				uploadId?: string | null;
		  }
		| {
				/** Why the file could not be processed. */
				reason?: string | null;
				status?: string | null;
				uploadId?: string | null;
		  };
	'intakes.list': {
		/** A page of intakes. */
		data?: Array<SpendeskIntakeSummary> | null;
		meta?: SpendeskIntakesMeta | null;
	};
	'invoices.get': SpendeskInvoice;
	'invoices.getSummary': SpendeskInvoicesSummary;
	'invoices.list': {
		/** A page of invoices. */
		data?: Array<SpendeskInvoiceSummary> | null;
		meta?: SpendeskInvoicesMeta | null;
	};
	'journals.create': {
		key?: string | null;
		query?: SpendeskAccountingExportQuery | null;
	};
	'journals.download': FileOutput;
	'journals.listTemplates': Array<{
		id?: string | null;
		name?: string | null;
		type?: string | null;
	}>;
	'payableSnapshots.create': {
		/** The total number of seconds the snapshot of payables is available for. */
		expireInSeconds?: number | null;
		/** The key that can be used to query the [Get Snapshot Payable](/reference/v1-get-snapshot-payables) endpoint. */
		key?: string | null;
		query?: SpendeskPayableQuery | null;
		/** Remaining time to live of the snapshot. Typically 10 hours. */
		remainingSeconds?: number | null;
	};
	'payableSnapshots.get': {
		associated?: {
			/** The ID of the company for which payables were requested for. */
			companyId?: string | null;
			/** ID of the original request. */
			correlationId?: string | null;
			/** The user ID that requested the snapshot. */
			userId?: string | null;
		} | null;
		query?: SpendeskPayableQuery | null;
		/** Remaining time to live of the snapshot. */
		remainingSeconds?: number | null;
		result?: {
			/** The array of payables */
			data?: Array<SpendeskPayable> | null;
			meta?: SpendeskMeta | null;
		} | null;
		/** The current status of the snapshot preparation. In case `ERROR` is returned, the request should be retried. */
		status?: string | null;
	};
	'payables.downloadAttachments': {
		data?: Array<{
			/** The date the attachment was added. */
			attachedAt?: string | null;
			/** A file checksum is like a unique digital fingerprint that helps ensure a file hasn’t been tampered with during transfer or storage, providing data integrity and security assurance. */
			checksum?: string | null;
			/** Media type of the attachment. */
			mimeType?: string | null;
			/** A short-lived URL to download the attachment. */
			url?: string | null;
		}> | null;
	};
	'payables.get': SpendeskPayable;
	'payables.markReady': {
		/** The ID of the Payable */
		id?: string | null;
		/** The updated bookkeeping status of the Payable. */
		status?: string | null;
	};
	'payables.search': {
		nextCursor?: string | null;
		payables?: Array<SpendeskSearchPayable> | null;
		referencesToRetry?: Array<string> | null;
	};
	'payables.updateAccountingFields': {
		item?: {
			/** The updated bookkeeping status of the Payable. */
			bookkeepingStatus?: string | null;
			/** The ID of the Payable */
			id?: string | null;
			/** The updated Payable version. */
			version?: number | null;
		} | null;
	};
	'payables.updateBookkeepingStatus':
		| SpendeskBulkUpdatePayablesBookkeepingStatusFullSuccess
		| SpendeskBulkUpdatePayablesBookkeepingStatusPartialSuccess;
	'purchaseOrders.cancel': {
		data?: {
			outcome?: string | null;
		} | null;
	};
	'purchaseOrders.close': {
		data?: {
			outcome?: string | null;
		} | null;
	};
	'purchaseOrders.create': SpendeskJsonValue;
	'purchaseOrders.downloadDocument': {
		data?: {
			/** Media type of the document. */
			mimeType?: string | null;
			/** A short-lived URL to download the document. */
			url?: string | null;
		} | null;
	};
	'purchaseOrders.get': {
		data?: {
			amount?: {
				/** Amount in the smallest currency unit (e.g., cents for USD) */
				amount?: number | null;
				/** ISO 4217 currency code (e.g., USD, EUR) */
				currency?: string | null;
				/** Number of decimal places (e.g., 2 for USD) */
				precision?: number | null;
			} | null;
			billedAmount?: {
				/** Amount in the smallest currency unit (e.g., cents for USD) */
				amount?: number | null;
				/** ISO 4217 currency code (e.g., USD, EUR) */
				currency?: string | null;
				/** Number of decimal places (e.g., 2 for USD) */
				precision?: number | null;
			} | null;
			billing?: string | null;
			billingOverDeliveryStatus?: string | null;
			billingStatus?: string | null;
			companyId?: string | null;
			costCenterId?: string | null;
			customFields?: Array<{
				field?: {
					id?: string | null;
					name?: string | null;
				} | null;
				value?: {
					id?: string | null;
					value?: string | null;
				} | null;
			}> | null;
			deliveredAmount?: {
				/** Amount in the smallest currency unit (e.g., cents for USD) */
				amount?: number | null;
				/** ISO 4217 currency code (e.g., USD, EUR) */
				currency?: string | null;
				/** Number of decimal places (e.g., 2 for USD) */
				precision?: number | null;
			} | null;
			deliveryStatus?: string | null;
			description?: string | null;
			endDate?: string | null;
			id?: string | null;
			invoices?: Array<{
				amount?: {
					/** Amount in the smallest currency unit (e.g., cents for USD) */
					amount?: number | null;
					/** ISO 4217 currency code (e.g., USD, EUR) */
					currency?: string | null;
					/** Number of decimal places (e.g., 2 for USD) */
					precision?: number | null;
				} | null;
				invoiceNumber?: string | null;
				invoiceRequestId?: string | null;
				latestPaymentId?: string | null;
				paymentToScheduleId?: string | null;
				requestId?: string | null;
				status?: string | null;
			}> | null;
			items?: Array<{
				currency?: string | null;
				name?: string | null;
				quantity?: number | null;
				/** Price of one unit, in `currency`, as a decimal in major units (12.5 means 12.50). Unlike the `{amount, currency, precision}` objects on the purchase order, this is a plain decimal. */
				unitPrice?: number | null;
				vatRate?: number | null;
			}> | null;
			netAmount?: {
				/** Amount in the smallest currency unit (e.g., cents for USD) */
				amount?: number | null;
				/** ISO 4217 currency code (e.g., USD, EUR) */
				currency?: string | null;
				/** Number of decimal places (e.g., 2 for USD) */
				precision?: number | null;
			} | null;
			purchaseOrderNumber?: number | null;
			requestId?: string | null;
			requesterId?: string | null;
			spendingCommitmentId?: string | null;
			startDate?: string | null;
			/** Status of the purchase order */
			status?: string | null;
			supplierId?: string | null;
			teamId?: string | null;
			version?: number | null;
		} | null;
	};
	'purchaseOrders.list': {
		/** List of purchase orders */
		data?: Array<{
			amount?: {
				/** Amount in the smallest currency unit (e.g., cents for USD) */
				amount?: number | null;
				/** ISO 4217 currency code (e.g., USD, EUR) */
				currency?: string | null;
				/** Number of decimal places (e.g., 2 for USD) */
				precision?: number | null;
			} | null;
			billedAmount?: {
				/** Amount in the smallest currency unit (e.g., cents for USD) */
				amount?: number | null;
				/** ISO 4217 currency code (e.g., USD, EUR) */
				currency?: string | null;
				/** Number of decimal places (e.g., 2 for USD) */
				precision?: number | null;
			} | null;
			billing?: string | null;
			billingOverDeliveryStatus?: string | null;
			billingStatus?: string | null;
			companyId?: string | null;
			costCenterId?: string | null;
			customFields?: Array<{
				field?: {
					id?: string | null;
					name?: string | null;
				} | null;
				value?: {
					id?: string | null;
					value?: string | null;
				} | null;
			}> | null;
			deliveredAmount?: {
				/** Amount in the smallest currency unit (e.g., cents for USD) */
				amount?: number | null;
				/** ISO 4217 currency code (e.g., USD, EUR) */
				currency?: string | null;
				/** Number of decimal places (e.g., 2 for USD) */
				precision?: number | null;
			} | null;
			deliveryStatus?: string | null;
			description?: string | null;
			endDate?: string | null;
			id?: string | null;
			invoices?: Array<{
				amount?: {
					/** Amount in the smallest currency unit (e.g., cents for USD) */
					amount?: number | null;
					/** ISO 4217 currency code (e.g., USD, EUR) */
					currency?: string | null;
					/** Number of decimal places (e.g., 2 for USD) */
					precision?: number | null;
				} | null;
				invoiceNumber?: string | null;
				invoiceRequestId?: string | null;
				latestPaymentId?: string | null;
				paymentToScheduleId?: string | null;
				requestId?: string | null;
				status?: string | null;
			}> | null;
			items?: Array<{
				currency?: string | null;
				name?: string | null;
				quantity?: number | null;
				/** Price of one unit, in `currency`, as a decimal in major units (12.5 means 12.50). Unlike the `{amount, currency, precision}` objects on the purchase order, this is a plain decimal. */
				unitPrice?: number | null;
				vatRate?: number | null;
			}> | null;
			netAmount?: {
				/** Amount in the smallest currency unit (e.g., cents for USD) */
				amount?: number | null;
				/** ISO 4217 currency code (e.g., USD, EUR) */
				currency?: string | null;
				/** Number of decimal places (e.g., 2 for USD) */
				precision?: number | null;
			} | null;
			purchaseOrderNumber?: number | null;
			requestId?: string | null;
			requesterId?: string | null;
			spendingCommitmentId?: string | null;
			startDate?: string | null;
			/** Status of the purchase order */
			status?: string | null;
			supplierId?: string | null;
			teamId?: string | null;
			version?: number | null;
		}> | null;
		meta?: SpendeskMeta | null;
	};
	'requests.get': {
		data?: {
			/** Only set on claims, in the company currency, as a monetary value whose `amount` is expressed at `precision` decimals. Null until it is set. Unlike `requestedAmount`, it does not use two implied decimals: read `precision` before comparing the two. */
			amountToReimburse?: {
				/** Amount in the smallest currency unit (e.g., cents for USD) */
				amount?: number | null;
				/** ISO 4217 currency code (e.g., USD, EUR) */
				currency?: string | null;
				/** Number of decimal places (e.g., 2 for USD) */
				precision?: number | null;
			} | null;
			/** Link to this request in the Spendesk web app. */
			appUrl?: string | null;
			/** Approval chain for the request. Only present when `withApproval` is enabled. `steps` is ordered and holds only the approvers this request is actually waiting on, has been approved by, or was rejected by — it is empty when the request needed no approval (for example an auto-approved request). */
			approval?: {
				/** Reason the request was auto-approved. Null when it was not auto-approved. */
				autoApprovalReason?: string | null;
				/** Whether the request bypassed the approval flow and was approved automatically. */
				isAutoApproved?: boolean | null;
				steps?: Array<{
					/** Approvers for this step. Always holds at least one approver. */
					approvers?: Array<{
						/** The delegate approving in place of `userId`. Null unless `isDelegated` is true. */
						actingUserId?: string | null;
						isDelegated?: boolean | null;
						type?: string | null;
						/** The user the approval flow asks for. */
						userId?: string | null;
					}> | null;
					/** The decision taken on this step. Null while the step is `current` or `upcoming`, and on a `notRequired` step. */
					decision?: {
						at?: string | null;
						/** The user who approved or rejected, which is the delegate on a delegated step. */
						byUserId?: string | null;
						/** Reason given with the decision. Approvers are not asked for one when approving, so this is usually only set on a rejection. */
						reason?: string | null;
					} | null;
					/** `current` is the step being waited on, `upcoming` comes after earlier steps approve, `approved`/`rejected` have been decided, `notRequired` was left undecided when the request closed (approved, refused, cancelled or expired). */
					state?: string | null;
				}> | null;
			} | null;
			cardLoadRequestData?: {
				amount?: number | null;
				availableAfter?: number | null;
				availableBefore?: number | null;
				byUserId?: string | null;
				cardId?: string | null;
				companyId?: string | null;
				createdAt?: string | null;
				deletedAt?: string | null;
				description?: string | null;
				id?: string | null;
				organisationId?: string | null;
				requestId?: string | null;
				updatedAt?: string | null;
			} | null;
			companyId?: string | null;
			/** Only set on claims. Latest review of a controller. Null until a controller reviews the claim. */
			controllerReview?: {
				at?: string | null;
				byUserId?: string | null;
				decision?: string | null;
				reason?: string | null;
			} | null;
			costCentreId?: string | null;
			createdAt?: string | null;
			/** Only present on `credit_note` requests, which are returned only to tokens that also hold the `experimental:invoice:read` scope. Null when the credit note record is missing. */
			creditNoteRequestData?: {
				/** Number the supplier gave the credit note. */
				creditNoteNumber?: string | null;
				/** Id of the credit note document, served with invoices, which differs from the request id. */
				invoiceId?: string | null;
			} | null;
			currency?: string | null;
			description?: string | null;
			/** Only set on claims. The expense category the claim is coded to. Null when none is set. Its `id` is the one the `expenseCategoryId` filter matches. */
			expenseCategory?: {
				id?: string | null;
				name?: string | null;
			} | null;
			/** Only set on claims. YYYY-MM-DD, the date the employee says they paid the expense, which budgets and spend limits count as the date of the spend. Differs from `createdAt`, the day the claim was created. */
			expenseDate?: string | null;
			/** Only set on `expense` requests: whether at least one receipt is attached. Null on `mileage_allowance` and `per_diem_allowance` requests, which have no receipt, and on other types. */
			hasReceipt?: boolean | null;
			id?: string | null;
			/** Only present on `invoice` requests, which are returned only to tokens that also hold the `experimental:invoice:read` scope. Null when the invoice record is missing. */
			invoiceRequestData?: {
				/** YYYY-MM-DD. Null when not captured yet. */
				dueDate?: string | null;
				/** Id of the invoice document, which differs from the request id. */
				invoiceId?: string | null;
				/** Number the supplier gave the invoice. Null when not captured yet. */
				invoiceNumber?: string | null;
			} | null;
			/** Only present on `mileage_allowance` requests. */
			mileageAllowanceRequestData?: {
				/** Distance of the journey, in `distanceUnit`, with 2 decimals at most. */
				distance?: number | null;
				distanceUnit?: string | null;
			} | null;
			multiUseCardEndDateChangeRequestData?: {
				companyId?: string | null;
				id?: string | null;
				multiUseCardId?: string | null;
				newEndDate?: string | null;
				previousEndDate?: string | null;
				requestId?: string | null;
			} | null;
			multiUseCardTopUpRequestData?: {
				companyId?: string | null;
				id?: string | null;
				multiUseCardId?: string | null;
				previousAmount?: number | null;
				requestId?: string | null;
			} | null;
			/** Only present on `per_diem_allowance` requests. */
			perDiemAllowanceRequestData?: {
				/** Number of days the allowance covers. */
				days?: number | null;
				/** Meals the employer provided, counted over the days of the trip, as the employee declared them: the number of days where each meal was provided. */
				mealsProvided?: {
					breakfast?: number | null;
					dinner?: number | null;
					lunch?: number | null;
				} | null;
			} | null;
			/** Only present on `purchase_order` requests, which are returned only to tokens that also hold the `experimental:purchase-order:read` scope. */
			purchaseOrderRequestData?: {
				/** YYYY-MM-DD. */
				endDate?: string | null;
				/** Amount net of taxes, in the currency of the request, as a monetary value whose `amount` is expressed at `precision` decimals. Unlike `requestedAmount`, it does not use two implied decimals: read `precision` before comparing the two. */
				netAmount?: {
					/** Amount in the smallest currency unit (e.g., cents for USD) */
					amount?: number | null;
					/** ISO 4217 currency code (e.g., USD, EUR) */
					currency?: string | null;
					/** Number of decimal places (e.g., 2 for USD) */
					precision?: number | null;
				} | null;
				/** The purchase order opened when the request was approved. Null while the request is not approved. */
				purchaseOrderId?: string | null;
				/** YYYY-MM-DD. */
				startDate?: string | null;
			} | null;
			/** Amount declared on the request, in `currency`, as an integer with two implied decimals whatever the currency: 1250 is 12.50 EUR and 100000 is 1000 JPY. Divide by 100 to get major units. Null when the request has no amount. On a `subscription_increase` request, this is the new budget asked for… */
			requestedAmount?: number | null;
			requesterId?: string | null;
			state?: string | null;
			/** Only present on `subscription_increase` requests. */
			subscriptionIncreaseRequestData?: {
				/** The subscription whose budget the request increases. */
				subscriptionId?: string | null;
			} | null;
			supplierId?: string | null;
			/** Team the request is attributed to. */
			teamId?: string | null;
			/** Only present on `travel_booking` requests. Null when the travel booking record is missing. */
			travelBookingRequestData?: {
				/** Id of the trip on the travel service. */
				tripId?: string | null;
			} | null;
			/** Only present on `travel_budget` requests. Null when the travel budget record is missing. */
			travelBudgetRequestData?: {
				/** Last day of the trip, YYYY-MM-DD. */
				endDate?: string | null;
				/** Card issued for the trip. Null until the card is created. */
				multiUseCardId?: string | null;
				/** First day of the trip, YYYY-MM-DD. */
				startDate?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'requests.list': {
		/** List of requests */
		data?: Array<{
			/** Only set on claims, in the company currency, as a monetary value whose `amount` is expressed at `precision` decimals. Null until it is set. Unlike `requestedAmount`, it does not use two implied decimals: read `precision` before comparing the two. */
			amountToReimburse?: {
				/** Amount in the smallest currency unit (e.g., cents for USD) */
				amount?: number | null;
				/** ISO 4217 currency code (e.g., USD, EUR) */
				currency?: string | null;
				/** Number of decimal places (e.g., 2 for USD) */
				precision?: number | null;
			} | null;
			/** Link to this request in the Spendesk web app. */
			appUrl?: string | null;
			/** Approval chain for the request. Only present when `withApproval` is enabled. `steps` is ordered and holds only the approvers this request is actually waiting on, has been approved by, or was rejected by — it is empty when the request needed no approval (for example an auto-approved request). */
			approval?: {
				/** Reason the request was auto-approved. Null when it was not auto-approved. */
				autoApprovalReason?: string | null;
				/** Whether the request bypassed the approval flow and was approved automatically. */
				isAutoApproved?: boolean | null;
				steps?: Array<{
					/** Approvers for this step. Always holds at least one approver. */
					approvers?: Array<{
						/** The delegate approving in place of `userId`. Null unless `isDelegated` is true. */
						actingUserId?: string | null;
						isDelegated?: boolean | null;
						type?: string | null;
						/** The user the approval flow asks for. */
						userId?: string | null;
					}> | null;
					/** The decision taken on this step. Null while the step is `current` or `upcoming`, and on a `notRequired` step. */
					decision?: {
						at?: string | null;
						/** The user who approved or rejected, which is the delegate on a delegated step. */
						byUserId?: string | null;
						/** Reason given with the decision. Approvers are not asked for one when approving, so this is usually only set on a rejection. */
						reason?: string | null;
					} | null;
					/** `current` is the step being waited on, `upcoming` comes after earlier steps approve, `approved`/`rejected` have been decided, `notRequired` was left undecided when the request closed (approved, refused, cancelled or expired). */
					state?: string | null;
				}> | null;
			} | null;
			cardLoadRequestData?: {
				amount?: number | null;
				availableAfter?: number | null;
				availableBefore?: number | null;
				byUserId?: string | null;
				cardId?: string | null;
				companyId?: string | null;
				createdAt?: string | null;
				deletedAt?: string | null;
				description?: string | null;
				id?: string | null;
				organisationId?: string | null;
				requestId?: string | null;
				updatedAt?: string | null;
			} | null;
			companyId?: string | null;
			/** Only set on claims. Latest review of a controller. Null until a controller reviews the claim. */
			controllerReview?: {
				at?: string | null;
				byUserId?: string | null;
				decision?: string | null;
				reason?: string | null;
			} | null;
			costCentreId?: string | null;
			createdAt?: string | null;
			/** Only present on `credit_note` requests, which are returned only to tokens that also hold the `experimental:invoice:read` scope. Null when the credit note record is missing. */
			creditNoteRequestData?: {
				/** Number the supplier gave the credit note. */
				creditNoteNumber?: string | null;
				/** Id of the credit note document, served with invoices, which differs from the request id. */
				invoiceId?: string | null;
			} | null;
			currency?: string | null;
			description?: string | null;
			/** Only set on claims. The expense category the claim is coded to. Null when none is set. Its `id` is the one the `expenseCategoryId` filter matches. */
			expenseCategory?: {
				id?: string | null;
				name?: string | null;
			} | null;
			/** Only set on claims. YYYY-MM-DD, the date the employee says they paid the expense, which budgets and spend limits count as the date of the spend. Differs from `createdAt`, the day the claim was created. */
			expenseDate?: string | null;
			/** Only set on `expense` requests: whether at least one receipt is attached. Null on `mileage_allowance` and `per_diem_allowance` requests, which have no receipt, and on other types. */
			hasReceipt?: boolean | null;
			id?: string | null;
			/** Only present on `invoice` requests, which are returned only to tokens that also hold the `experimental:invoice:read` scope. Null when the invoice record is missing. */
			invoiceRequestData?: {
				/** YYYY-MM-DD. Null when not captured yet. */
				dueDate?: string | null;
				/** Id of the invoice document, which differs from the request id. */
				invoiceId?: string | null;
				/** Number the supplier gave the invoice. Null when not captured yet. */
				invoiceNumber?: string | null;
			} | null;
			/** Only present on `mileage_allowance` requests. */
			mileageAllowanceRequestData?: {
				/** Distance of the journey, in `distanceUnit`, with 2 decimals at most. */
				distance?: number | null;
				distanceUnit?: string | null;
			} | null;
			multiUseCardEndDateChangeRequestData?: {
				companyId?: string | null;
				id?: string | null;
				multiUseCardId?: string | null;
				newEndDate?: string | null;
				previousEndDate?: string | null;
				requestId?: string | null;
			} | null;
			multiUseCardTopUpRequestData?: {
				companyId?: string | null;
				id?: string | null;
				multiUseCardId?: string | null;
				previousAmount?: number | null;
				requestId?: string | null;
			} | null;
			/** Only present on `per_diem_allowance` requests. */
			perDiemAllowanceRequestData?: {
				/** Number of days the allowance covers. */
				days?: number | null;
				/** Meals the employer provided, counted over the days of the trip, as the employee declared them: the number of days where each meal was provided. */
				mealsProvided?: {
					breakfast?: number | null;
					dinner?: number | null;
					lunch?: number | null;
				} | null;
			} | null;
			/** Only present on `purchase_order` requests, which are returned only to tokens that also hold the `experimental:purchase-order:read` scope. */
			purchaseOrderRequestData?: {
				/** YYYY-MM-DD. */
				endDate?: string | null;
				/** Amount net of taxes, in the currency of the request, as a monetary value whose `amount` is expressed at `precision` decimals. Unlike `requestedAmount`, it does not use two implied decimals: read `precision` before comparing the two. */
				netAmount?: {
					/** Amount in the smallest currency unit (e.g., cents for USD) */
					amount?: number | null;
					/** ISO 4217 currency code (e.g., USD, EUR) */
					currency?: string | null;
					/** Number of decimal places (e.g., 2 for USD) */
					precision?: number | null;
				} | null;
				/** The purchase order opened when the request was approved. Null while the request is not approved. */
				purchaseOrderId?: string | null;
				/** YYYY-MM-DD. */
				startDate?: string | null;
			} | null;
			/** Amount declared on the request, in `currency`, as an integer with two implied decimals whatever the currency: 1250 is 12.50 EUR and 100000 is 1000 JPY. Divide by 100 to get major units. Null when the request has no amount. On a `subscription_increase` request, this is the new budget asked for… */
			requestedAmount?: number | null;
			requesterId?: string | null;
			state?: string | null;
			/** Only present on `subscription_increase` requests. */
			subscriptionIncreaseRequestData?: {
				/** The subscription whose budget the request increases. */
				subscriptionId?: string | null;
			} | null;
			supplierId?: string | null;
			/** Team the request is attributed to. */
			teamId?: string | null;
			/** Only present on `travel_booking` requests. Null when the travel booking record is missing. */
			travelBookingRequestData?: {
				/** Id of the trip on the travel service. */
				tripId?: string | null;
			} | null;
			/** Only present on `travel_budget` requests. Null when the travel budget record is missing. */
			travelBudgetRequestData?: {
				/** Last day of the trip, YYYY-MM-DD. */
				endDate?: string | null;
				/** Card issued for the trip. Null until the card is created. */
				multiUseCardId?: string | null;
				/** First day of the trip, YYYY-MM-DD. */
				startDate?: string | null;
			} | null;
			type?: string | null;
		}> | null;
		meta?: SpendeskMeta | null;
	};
	'settlements.list': {
		/** Settlements list */
		data?: Array<SpendeskSettlement> | null;
		meta?: SpendeskMeta | null;
	};
	'settlements.updateState':
		| SpendeskBulkUpdateSettlementsStateFullSuccess
		| SpendeskBulkUpdateSettlementsStatePartialSuccess;
	'suppliers.createMany':
		| {
				item?: SpendeskSupplierInfoBase | null;
		  }
		| SpendeskBulkCreateSuppliersResponse;
	'suppliers.get': SpendeskSupplier;
	'suppliers.list': SpendeskSupplierResponse;
	'suppliers.setStatus': SpendeskSupplierStatusUpdateSuccessResponse;
	'suppliers.setStatuses': SpendeskSupplierStatusUpdateSuccessResponse;
	'suppliers.update': {
		item?: SpendeskSupplierInfoBase | null;
	};
	'suppliers.updateMany': SpendeskBulkUpdateSuppliersResponse;
	'transactions.listFailed': {
		/** List of failed transactions */
		data?: Array<{
			/** In currencyBilled, the currency of the card the payment was attempted on, not the transaction's own spending currency (that is currencyDeclared). */
			amountBilled?: number | null;
			/** In the transaction's own declared currency (currencyDeclared), not necessarily the company's functional currency. */
			amountDeclared?: number | null;
			cardBalanceAtTransaction?: number | null;
			cardId?: string | null;
			/** When the declined transaction was recorded. */
			createdAt?: string | null;
			currencyBilled?: string | null;
			currencyDeclared?: string | null;
			fxFeeAmount?: number | null;
			id?: string | null;
			/** The raw card-network transaction descriptor — not directly comparable to merchantName on successful transactions, which is derived from the linked supplier instead. */
			merchantName?: string | null;
			reason?: string | null;
			reasonCode?: string | null;
			remediation?: string | null;
			requestId?: string | null;
			status?: string | null;
			supplier?: {
				name?: string | null;
				url?: string | null;
			} | null;
			user?: {
				avatar?: string | null;
				fullName?: string | null;
				id?: string | null;
			} | null;
		}> | null;
		meta?: null;
	};
	'transactions.listSuccessful': {
		/** List of successful transactions */
		data?: Array<{
			/** In currencyBilled, the company's Spendesk account currency — the same on every record (normally but not always the functional currency). */
			amountBilled?: number | null;
			/** In the transaction's own declared currency (currencyDeclared), not necessarily the company's functional currency. */
			amountDeclared?: number | null;
			cardId?: string | null;
			/** The settlement (paid) date, or the payment's creation date when it has no settlement date. */
			createdAt?: string | null;
			currencyBilled?: string | null;
			currencyDeclared?: string | null;
			fxFeeAmount?: number | null;
			id?: string | null;
			/** Derived from the linked supplier's name, not a raw card-network descriptor — not directly comparable to merchantName on failed transactions. */
			merchantName?: string | null;
			status?: string | null;
			supplier?: {
				name?: string | null;
				url?: string | null;
			} | null;
		}> | null;
		meta?: SpendeskMeta | null;
	};
	'users.createMany': {
		/** Per-user outcome, in request order. */
		items?: Array<
			SpendeskCreatedUserItem | SpendeskUserCreationErrorItem
		> | null;
	};
	'users.deactivate': {
		outcome?: string | null;
	};
	'users.get': SpendeskUser;
	'users.list': {
		/** List of users matching the given criteria. */
		data?: Array<SpendeskUser> | null;
		meta?: SpendeskMeta | null;
	};
	'users.listForCompany': {
		/** List of users matching the given criteria. */
		data?: Array<SpendeskUser> | null;
		meta?: SpendeskMeta | null;
	};
	'users.setCostCenter': {
		data?: {
			/** The user's default cost center; `null` when it was cleared. */
			costCenter?: {
				id?: string | null;
				name?: string | null;
			} | null;
			/** ID of the user. */
			id?: string | null;
		} | null;
	};
	'users.setManager': {
		data?: {
			/** ID of the user. */
			id?: string | null;
			/** The user's manager; `null` when it was removed. */
			manager?: {
				email?: string | null;
				id?: string | null;
			} | null;
		} | null;
	};
	'users.setRole': {
		data?: {
			/** ID of the user. */
			id?: string | null;
			/** The user's roles in the company. */
			roles?: Array<string> | null;
		} | null;
	};
	'users.update': {
		data?: SpendeskUser | null;
	};
	'wallet.getSummary': SpendeskWalletSummary;
	'wallet.listLoads': {
		/** Wallet loads list */
		data?: Array<SpendeskWalletLoad> | null;
		/** Meta object describing pagination */
		meta?: {
			pagination?:
				| (SpendeskPagination & {
						hasNextPage?: boolean | null;
						nextCursor?: string | null;
						nextUrl?: string | null;
				  })
				| null;
		} | null;
	};
	'webhookInstances.create': {
		ids?: Array<string> | null;
		secret?: string | null;
	};
	'webhookInstances.delete': {
		/** Spendesk accepted the call; it answered with no body. */
		success: true;
	};
	'webhookInstances.get': SpendeskWebhook;
	'webhookInstances.list': {
		data?: Array<SpendeskWebhook> | null;
	};
	'webhookInstances.update': {
		/** Spendesk accepted the call; it answered with no body. */
		success: true;
	};
	'webhookSubscriptions.create': {
		data?: {
			/** HTTPS URL that receives the signed deliveries. It must not contain credentials or resolve to a private address. */
			callbackUrl?: string | null;
			/** Company the subscription is restricted to, or null for an organisation-wide subscription. */
			companyId?: string | null;
			/** Creation date. */
			createdAt?: string | null;
			/** Event types the subscription receives. */
			eventTypes?: Array<string> | null;
			/** Subscription ID. */
			id?: string | null;
			/** Organisation the subscription belongs to. */
			organisationId?: string | null;
			/** Delivery status of the subscription. */
			status?: string | null;
			/** Why the subscription is paused or disabled, or null when active. */
			statusReason?: string | null;
			/** Last update date. */
			updatedAt?: string | null;
		} | null;
		/** Generated signing secret. Only returned when no secret was sent. */
		secret?: string | null;
	};
	'webhookSubscriptions.delete': {
		/** Spendesk accepted the call; it answered with no body. */
		success: true;
	};
	'webhookSubscriptions.disable': {
		data?: {
			/** HTTPS URL that receives the signed deliveries. It must not contain credentials or resolve to a private address. */
			callbackUrl?: string | null;
			/** Company the subscription is restricted to, or null for an organisation-wide subscription. */
			companyId?: string | null;
			/** Creation date. */
			createdAt?: string | null;
			/** Event types the subscription receives. */
			eventTypes?: Array<string> | null;
			/** Subscription ID. */
			id?: string | null;
			/** Organisation the subscription belongs to. */
			organisationId?: string | null;
			/** Delivery status of the subscription. */
			status?: string | null;
			/** Why the subscription is paused or disabled, or null when active. */
			statusReason?: string | null;
			/** Last update date. */
			updatedAt?: string | null;
		} | null;
	};
	'webhookSubscriptions.enable': {
		data?: {
			/** HTTPS URL that receives the signed deliveries. It must not contain credentials or resolve to a private address. */
			callbackUrl?: string | null;
			/** Company the subscription is restricted to, or null for an organisation-wide subscription. */
			companyId?: string | null;
			/** Creation date. */
			createdAt?: string | null;
			/** Event types the subscription receives. */
			eventTypes?: Array<string> | null;
			/** Subscription ID. */
			id?: string | null;
			/** Organisation the subscription belongs to. */
			organisationId?: string | null;
			/** Delivery status of the subscription. */
			status?: string | null;
			/** Why the subscription is paused or disabled, or null when active. */
			statusReason?: string | null;
			/** Last update date. */
			updatedAt?: string | null;
		} | null;
	};
	'webhookSubscriptions.get': {
		data?: {
			/** HTTPS URL that receives the signed deliveries. It must not contain credentials or resolve to a private address. */
			callbackUrl?: string | null;
			/** Company the subscription is restricted to, or null for an organisation-wide subscription. */
			companyId?: string | null;
			/** Creation date. */
			createdAt?: string | null;
			/** Event types the subscription receives. */
			eventTypes?: Array<string> | null;
			/** Subscription ID. */
			id?: string | null;
			/** Organisation the subscription belongs to. */
			organisationId?: string | null;
			/** Delivery status of the subscription. */
			status?: string | null;
			/** Why the subscription is paused or disabled, or null when active. */
			statusReason?: string | null;
			/** Last update date. */
			updatedAt?: string | null;
		} | null;
	};
	'webhookSubscriptions.list': {
		data?: Array<{
			/** HTTPS URL that receives the signed deliveries. It must not contain credentials or resolve to a private address. */
			callbackUrl?: string | null;
			/** Company the subscription is restricted to, or null for an organisation-wide subscription. */
			companyId?: string | null;
			/** Creation date. */
			createdAt?: string | null;
			/** Event types the subscription receives. */
			eventTypes?: Array<string> | null;
			/** Subscription ID. */
			id?: string | null;
			/** Organisation the subscription belongs to. */
			organisationId?: string | null;
			/** Delivery status of the subscription. */
			status?: string | null;
			/** Why the subscription is paused or disabled, or null when active. */
			statusReason?: string | null;
			/** Last update date. */
			updatedAt?: string | null;
		}> | null;
	};
	'webhookSubscriptions.update': {
		data?: {
			/** HTTPS URL that receives the signed deliveries. It must not contain credentials or resolve to a private address. */
			callbackUrl?: string | null;
			/** Company the subscription is restricted to, or null for an organisation-wide subscription. */
			companyId?: string | null;
			/** Creation date. */
			createdAt?: string | null;
			/** Event types the subscription receives. */
			eventTypes?: Array<string> | null;
			/** Subscription ID. */
			id?: string | null;
			/** Organisation the subscription belongs to. */
			organisationId?: string | null;
			/** Delivery status of the subscription. */
			status?: string | null;
			/** Why the subscription is paused or disabled, or null when active. */
			statusReason?: string | null;
			/** Last update date. */
			updatedAt?: string | null;
		} | null;
	};
};

export type SpendeskCompletedResponse = {
	success: true;
	status: number;
	body?: unknown;
};
type DownloadOutputs = {
	'contracts.downloadFile': FileOutput;
	'purchaseOrders.downloadDocument': FileOutput;
	'payables.downloadAttachments': { files: FileOutput[] };
};
export type SpendeskOperationOutputs = {
	[Id in SpendeskOperationId]:
		| (Id extends keyof DownloadOutputs
				? DownloadOutputs[Id]
				: SpendeskDocumentedOutputs[Id])
		| SpendeskCompletedResponse;
};
