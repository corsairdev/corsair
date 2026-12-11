// Generated with endpoints/operation-types.ts from Spendesk's OpenAPI spec:
// one entry per operation in spendesk-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { spendeskSchemaEntry } from './openapi-schema';
import { createSpendeskOperation as op } from './operations';

export const spendeskEndpointsNested = {
	accounting: {
		getExportStatus: op('accounting.getExportStatus'),
		refreshSettings: op('accounting.refreshSettings'),
	},
	accounts: {
		archive: op('accounts.archive'),
		assignCreditors: op('accounts.assignCreditors'),
		create: op('accounts.create'),
		get: op('accounts.get'),
		list: op('accounts.list'),
		patchMany: op('accounts.patchMany'),
		removeCreditors: op('accounts.removeCreditors'),
		searchCreditors: op('accounts.searchCreditors'),
		setPurpose: op('accounts.setPurpose'),
		updateMany: op('accounts.updateMany'),
	},
	analyticalFields: {
		create: op('analyticalFields.create'),
		delete: op('analyticalFields.delete'),
		get: op('analyticalFields.get'),
		list: op('analyticalFields.list'),
		listStandard: op('analyticalFields.listStandard'),
		listStandardValues: op('analyticalFields.listStandardValues'),
		update: op('analyticalFields.update'),
	},
	analyticalValues: {
		create: op('analyticalValues.create'),
		delete: op('analyticalValues.delete'),
		get: op('analyticalValues.get'),
		list: op('analyticalValues.list'),
		update: op('analyticalValues.update'),
	},
	bankFees: {
		list: op('bankFees.list'),
	},
	cards: {
		get: op('cards.get'),
		getOrder: op('cards.getOrder'),
		list: op('cards.list'),
		listBlockingHistory: op('cards.listBlockingHistory'),
	},
	companies: {
		list: op('companies.list'),
	},
	contracts: {
		downloadFile: op('contracts.downloadFile'),
		get: op('contracts.get'),
		list: op('contracts.list'),
	},
	costCenters: {
		create: op('costCenters.create'),
		delete: op('costCenters.delete'),
		list: op('costCenters.list'),
		update: op('costCenters.update'),
	},
	expenseCategories: {
		create: op('expenseCategories.create'),
		delete: op('expenseCategories.delete'),
		get: op('expenseCategories.get'),
		list: op('expenseCategories.list'),
		listStandard: op('expenseCategories.listStandard'),
		update: op('expenseCategories.update'),
	},
	expenseCategoryFields: {
		create: op('expenseCategoryFields.create'),
		delete: op('expenseCategoryFields.delete'),
		get: op('expenseCategoryFields.get'),
		list: op('expenseCategoryFields.list'),
		update: op('expenseCategoryFields.update'),
	},
	externalReferences: {
		list: op('externalReferences.list'),
		upsert: op('externalReferences.upsert'),
	},
	intakes: {
		create: op('intakes.create'),
		get: op('intakes.get'),
		getUploadStatus: op('intakes.getUploadStatus'),
		list: op('intakes.list'),
	},
	invoices: {
		get: op('invoices.get'),
		getSummary: op('invoices.getSummary'),
		list: op('invoices.list'),
	},
	journals: {
		create: op('journals.create'),
		download: op('journals.download'),
		listTemplates: op('journals.listTemplates'),
	},
	payableSnapshots: {
		create: op('payableSnapshots.create'),
		get: op('payableSnapshots.get'),
	},
	payables: {
		downloadAttachments: op('payables.downloadAttachments'),
		get: op('payables.get'),
		markReady: op('payables.markReady'),
		search: op('payables.search'),
		updateAccountingFields: op('payables.updateAccountingFields'),
		updateBookkeepingStatus: op('payables.updateBookkeepingStatus'),
	},
	purchaseOrders: {
		cancel: op('purchaseOrders.cancel'),
		close: op('purchaseOrders.close'),
		create: op('purchaseOrders.create'),
		downloadDocument: op('purchaseOrders.downloadDocument'),
		get: op('purchaseOrders.get'),
		list: op('purchaseOrders.list'),
	},
	requests: {
		get: op('requests.get'),
		list: op('requests.list'),
	},
	settlements: {
		list: op('settlements.list'),
		updateState: op('settlements.updateState'),
	},
	suppliers: {
		createMany: op('suppliers.createMany'),
		get: op('suppliers.get'),
		list: op('suppliers.list'),
		setStatus: op('suppliers.setStatus'),
		setStatuses: op('suppliers.setStatuses'),
		update: op('suppliers.update'),
		updateMany: op('suppliers.updateMany'),
	},
	transactions: {
		listFailed: op('transactions.listFailed'),
		listSuccessful: op('transactions.listSuccessful'),
	},
	users: {
		createMany: op('users.createMany'),
		deactivate: op('users.deactivate'),
		get: op('users.get'),
		list: op('users.list'),
		listForCompany: op('users.listForCompany'),
		setCostCenter: op('users.setCostCenter'),
		setManager: op('users.setManager'),
		setRole: op('users.setRole'),
		update: op('users.update'),
	},
	wallet: {
		getSummary: op('wallet.getSummary'),
		listLoads: op('wallet.listLoads'),
	},
	webhookInstances: {
		create: op('webhookInstances.create'),
		delete: op('webhookInstances.delete'),
		get: op('webhookInstances.get'),
		list: op('webhookInstances.list'),
		update: op('webhookInstances.update'),
	},
	webhookSubscriptions: {
		create: op('webhookSubscriptions.create'),
		delete: op('webhookSubscriptions.delete'),
		disable: op('webhookSubscriptions.disable'),
		enable: op('webhookSubscriptions.enable'),
		get: op('webhookSubscriptions.get'),
		list: op('webhookSubscriptions.list'),
		update: op('webhookSubscriptions.update'),
	},
} as const;

export const spendeskEndpointSchemas = {
	'accounting.getExportStatus': spendeskSchemaEntry(
		'accounting.getExportStatus',
	),
	'accounting.refreshSettings': spendeskSchemaEntry(
		'accounting.refreshSettings',
	),
	'accounts.archive': spendeskSchemaEntry('accounts.archive'),
	'accounts.assignCreditors': spendeskSchemaEntry('accounts.assignCreditors'),
	'accounts.create': spendeskSchemaEntry('accounts.create'),
	'accounts.get': spendeskSchemaEntry('accounts.get'),
	'accounts.list': spendeskSchemaEntry('accounts.list'),
	'accounts.patchMany': spendeskSchemaEntry('accounts.patchMany'),
	'accounts.removeCreditors': spendeskSchemaEntry('accounts.removeCreditors'),
	'accounts.searchCreditors': spendeskSchemaEntry('accounts.searchCreditors'),
	'accounts.setPurpose': spendeskSchemaEntry('accounts.setPurpose'),
	'accounts.updateMany': spendeskSchemaEntry('accounts.updateMany'),
	'analyticalFields.create': spendeskSchemaEntry('analyticalFields.create'),
	'analyticalFields.delete': spendeskSchemaEntry('analyticalFields.delete'),
	'analyticalFields.get': spendeskSchemaEntry('analyticalFields.get'),
	'analyticalFields.list': spendeskSchemaEntry('analyticalFields.list'),
	'analyticalFields.listStandard': spendeskSchemaEntry(
		'analyticalFields.listStandard',
	),
	'analyticalFields.listStandardValues': spendeskSchemaEntry(
		'analyticalFields.listStandardValues',
	),
	'analyticalFields.update': spendeskSchemaEntry('analyticalFields.update'),
	'analyticalValues.create': spendeskSchemaEntry('analyticalValues.create'),
	'analyticalValues.delete': spendeskSchemaEntry('analyticalValues.delete'),
	'analyticalValues.get': spendeskSchemaEntry('analyticalValues.get'),
	'analyticalValues.list': spendeskSchemaEntry('analyticalValues.list'),
	'analyticalValues.update': spendeskSchemaEntry('analyticalValues.update'),
	'bankFees.list': spendeskSchemaEntry('bankFees.list'),
	'cards.get': spendeskSchemaEntry('cards.get'),
	'cards.getOrder': spendeskSchemaEntry('cards.getOrder'),
	'cards.list': spendeskSchemaEntry('cards.list'),
	'cards.listBlockingHistory': spendeskSchemaEntry('cards.listBlockingHistory'),
	'companies.list': spendeskSchemaEntry('companies.list'),
	'contracts.downloadFile': spendeskSchemaEntry('contracts.downloadFile'),
	'contracts.get': spendeskSchemaEntry('contracts.get'),
	'contracts.list': spendeskSchemaEntry('contracts.list'),
	'costCenters.create': spendeskSchemaEntry('costCenters.create'),
	'costCenters.delete': spendeskSchemaEntry('costCenters.delete'),
	'costCenters.list': spendeskSchemaEntry('costCenters.list'),
	'costCenters.update': spendeskSchemaEntry('costCenters.update'),
	'expenseCategories.create': spendeskSchemaEntry('expenseCategories.create'),
	'expenseCategories.delete': spendeskSchemaEntry('expenseCategories.delete'),
	'expenseCategories.get': spendeskSchemaEntry('expenseCategories.get'),
	'expenseCategories.list': spendeskSchemaEntry('expenseCategories.list'),
	'expenseCategories.listStandard': spendeskSchemaEntry(
		'expenseCategories.listStandard',
	),
	'expenseCategories.update': spendeskSchemaEntry('expenseCategories.update'),
	'expenseCategoryFields.create': spendeskSchemaEntry(
		'expenseCategoryFields.create',
	),
	'expenseCategoryFields.delete': spendeskSchemaEntry(
		'expenseCategoryFields.delete',
	),
	'expenseCategoryFields.get': spendeskSchemaEntry('expenseCategoryFields.get'),
	'expenseCategoryFields.list': spendeskSchemaEntry(
		'expenseCategoryFields.list',
	),
	'expenseCategoryFields.update': spendeskSchemaEntry(
		'expenseCategoryFields.update',
	),
	'externalReferences.list': spendeskSchemaEntry('externalReferences.list'),
	'externalReferences.upsert': spendeskSchemaEntry('externalReferences.upsert'),
	'intakes.create': spendeskSchemaEntry('intakes.create'),
	'intakes.get': spendeskSchemaEntry('intakes.get'),
	'intakes.getUploadStatus': spendeskSchemaEntry('intakes.getUploadStatus'),
	'intakes.list': spendeskSchemaEntry('intakes.list'),
	'invoices.get': spendeskSchemaEntry('invoices.get'),
	'invoices.getSummary': spendeskSchemaEntry('invoices.getSummary'),
	'invoices.list': spendeskSchemaEntry('invoices.list'),
	'journals.create': spendeskSchemaEntry('journals.create'),
	'journals.download': spendeskSchemaEntry('journals.download'),
	'journals.listTemplates': spendeskSchemaEntry('journals.listTemplates'),
	'payableSnapshots.create': spendeskSchemaEntry('payableSnapshots.create'),
	'payableSnapshots.get': spendeskSchemaEntry('payableSnapshots.get'),
	'payables.downloadAttachments': spendeskSchemaEntry(
		'payables.downloadAttachments',
	),
	'payables.get': spendeskSchemaEntry('payables.get'),
	'payables.markReady': spendeskSchemaEntry('payables.markReady'),
	'payables.search': spendeskSchemaEntry('payables.search'),
	'payables.updateAccountingFields': spendeskSchemaEntry(
		'payables.updateAccountingFields',
	),
	'payables.updateBookkeepingStatus': spendeskSchemaEntry(
		'payables.updateBookkeepingStatus',
	),
	'purchaseOrders.cancel': spendeskSchemaEntry('purchaseOrders.cancel'),
	'purchaseOrders.close': spendeskSchemaEntry('purchaseOrders.close'),
	'purchaseOrders.create': spendeskSchemaEntry('purchaseOrders.create'),
	'purchaseOrders.downloadDocument': spendeskSchemaEntry(
		'purchaseOrders.downloadDocument',
	),
	'purchaseOrders.get': spendeskSchemaEntry('purchaseOrders.get'),
	'purchaseOrders.list': spendeskSchemaEntry('purchaseOrders.list'),
	'requests.get': spendeskSchemaEntry('requests.get'),
	'requests.list': spendeskSchemaEntry('requests.list'),
	'settlements.list': spendeskSchemaEntry('settlements.list'),
	'settlements.updateState': spendeskSchemaEntry('settlements.updateState'),
	'suppliers.createMany': spendeskSchemaEntry('suppliers.createMany'),
	'suppliers.get': spendeskSchemaEntry('suppliers.get'),
	'suppliers.list': spendeskSchemaEntry('suppliers.list'),
	'suppliers.setStatus': spendeskSchemaEntry('suppliers.setStatus'),
	'suppliers.setStatuses': spendeskSchemaEntry('suppliers.setStatuses'),
	'suppliers.update': spendeskSchemaEntry('suppliers.update'),
	'suppliers.updateMany': spendeskSchemaEntry('suppliers.updateMany'),
	'transactions.listFailed': spendeskSchemaEntry('transactions.listFailed'),
	'transactions.listSuccessful': spendeskSchemaEntry(
		'transactions.listSuccessful',
	),
	'users.createMany': spendeskSchemaEntry('users.createMany'),
	'users.deactivate': spendeskSchemaEntry('users.deactivate'),
	'users.get': spendeskSchemaEntry('users.get'),
	'users.list': spendeskSchemaEntry('users.list'),
	'users.listForCompany': spendeskSchemaEntry('users.listForCompany'),
	'users.setCostCenter': spendeskSchemaEntry('users.setCostCenter'),
	'users.setManager': spendeskSchemaEntry('users.setManager'),
	'users.setRole': spendeskSchemaEntry('users.setRole'),
	'users.update': spendeskSchemaEntry('users.update'),
	'wallet.getSummary': spendeskSchemaEntry('wallet.getSummary'),
	'wallet.listLoads': spendeskSchemaEntry('wallet.listLoads'),
	'webhookInstances.create': spendeskSchemaEntry('webhookInstances.create'),
	'webhookInstances.delete': spendeskSchemaEntry('webhookInstances.delete'),
	'webhookInstances.get': spendeskSchemaEntry('webhookInstances.get'),
	'webhookInstances.list': spendeskSchemaEntry('webhookInstances.list'),
	'webhookInstances.update': spendeskSchemaEntry('webhookInstances.update'),
	'webhookSubscriptions.create': spendeskSchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.delete': spendeskSchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.disable': spendeskSchemaEntry(
		'webhookSubscriptions.disable',
	),
	'webhookSubscriptions.enable': spendeskSchemaEntry(
		'webhookSubscriptions.enable',
	),
	'webhookSubscriptions.get': spendeskSchemaEntry('webhookSubscriptions.get'),
	'webhookSubscriptions.list': spendeskSchemaEntry('webhookSubscriptions.list'),
	'webhookSubscriptions.update': spendeskSchemaEntry(
		'webhookSubscriptions.update',
	),
} satisfies RequiredPluginEndpointSchemas<typeof spendeskEndpointsNested>;

export const spendeskEndpointMeta = {
	'accounting.getExportStatus': {
		riskLevel: 'read',
		description:
			'Returns entity IDs filtered by export status within the given date range. A maximum date range of 1 year is allowed. Export status data is cached for up to 24 hours. Changes, including those made through the API, can take up to 24 hours to appear. Pass `include=externalIds` to also get the ID each exported entity received in the external system (ERP), such as the ERP document number. It is opt-in and comes from the same lookup, so it shares the cache above. Only entities exported with an ID returned by the external system appear: file-based exports, and entities exported before external IDs were recorded, have none. Some native integrations do not record one either (Xero bank fees, QuickBooks settlements, DATEV settlements and wallet loads), and Xero settlements that were already paid carry the literal ID `unknown`. `source` reads `public_api` only for IDs written with provider `PublicApi`; an ID written through the API under another provider (e.g. pennylane) reads back as `native_integration`.',
	},
	'accounting.refreshSettings': {
		riskLevel: 'destructive',
		description:
			"Allowed Scopes: `experimental:chart-of-accounts:write` Triggers a refresh of the company's accounting integration settings, pulling accounts, tax accounts, analytical fields, suppliers, employees and currencies from the connected accounting software. The refresh runs asynchronously: a 202 means it was accepted, not that the refreshed data is available yet. Refreshes are throttled per company, so a second call made shortly after a successful one returns 429 with a `Retry-After` header. Accounting integrations that have no settings synchronisation return 409.",
	},
	'accounts.archive': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:chart-of-accounts:write` Archives an existing account. Neither the account lookup used before archiving nor the archive call is cached.',
	},
	'accounts.assignCreditors': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:chart-of-accounts:write` Assigns creditors to accounts.',
	},
	'accounts.create': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:chart-of-accounts:write` Creates a new account for the selected account type. If the account has a code, is not archived, and a non-archived account of the same type has the same code, purpose, auxiliaryCode and taxRate (for reverseCharge: the same name, code and creditCode), that account is updated instead: every field you omit is cleared to null.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:chart-of-accounts:read` Returns a single account by id. Account data is cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:chart-of-accounts:read` Returns accounts from accounting integrations. Account data is cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear.',
	},
	'accounts.patchMany': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:chart-of-accounts:write` Partially updates one or more existing accounts by id. Validation is all-or-nothing: if any item has no field to update or any id appears more than once (400), or any id is not found (404), the request fails and nothing is written. Once validated, each account is patched independently: successful updates are returned in `accounts`, and per-item failures are returned in `failed` so callers can retry only the failed ids. Use PUT /v1/experimental/accounts for bulk upsert by type and PUT /v1/experimental/accounts/set-purpose to assign account purposes.',
	},
	'accounts.removeCreditors': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:chart-of-accounts:write` Removes creditor assignments from accounts.',
	},
	'accounts.searchCreditors': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:chart-of-accounts:read` Searches creditor to account assignments. Creditor account assignment data is cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear.',
	},
	'accounts.setPurpose': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:chart-of-accounts:write` Sets the purpose for one or more accounts.',
	},
	'accounts.updateMany': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:chart-of-accounts:write` Bulk syncs (creates or upserts) accounts for the selected account type. Each item replaces the stored account: an omitted description, code, creditCode, auxiliaryCode, externalId, purpose, taxRate or currency is cleared to null (an omitted externalId removes the ERP link). An item that carries the id of an archived account un-archives it unless it sets isArchived to true. An item without id that has a code and does not set isArchived to true updates the non-archived account of the same type with the same code, purpose, auxiliaryCode and taxRate (for reverseCharge: the same name, code and creditCode), if there is one. Items without id never match an archived account. For partial updates to existing accounts, use PATCH /v1/experimental/accounts.',
	},
	'analyticalFields.create': {
		riskLevel: 'write',
		description:
			'Allowed Scopes: `experimental:analytical-field-v2:write` Creates an analytical field for the company. Returns 409 if the company has reached the maximum number of analytical fields.',
	},
	'analyticalFields.delete': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:analytical-field-v2:write` Archives an analytical field by ID: it stays listed with archivedAt set, its values are not archived with it, and later writes or deletes on it return 404. Returns 404 if the field does not exist or if the ID belongs to the expense categories field.',
	},
	'analyticalFields.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:analytical-field-v2:read` Returns a single analytical field by ID. Returns 404 if the field does not exist or if the ID belongs to the expense categories field. Analytical field data is cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear.',
	},
	'analyticalFields.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:analytical-field-v2:read` Returns analytical fields for the company, excluding the expense categories field. Analytical fields data are cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear.',
	},
	'analyticalFields.listStandard': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `analytical-field:read` Returns analytical fields existing (or archived) in the Spendesk entity (company). Analytical fields data are cached for up to 24 hours. Changes, including those made through the API, can take up to 24 hours to appear.',
	},
	'analyticalFields.listStandardValues': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `analytical-field:read` Returns values of the specified analytical field. Analytical field values data are cached for up to 24 hours. Changes, including those made through the API, can take up to 24 hours to appear.',
	},
	'analyticalFields.update': {
		riskLevel: 'write',
		description:
			'Allowed Scopes: `experimental:analytical-field-v2:write` Partially updates an analytical field. Returns 404 if the field does not exist or if the ID belongs to the expense categories field.',
	},
	'analyticalValues.create': {
		riskLevel: 'write',
		description:
			'Allowed Scopes: `experimental:analytical-field-v2:write` Creates a value for an analytical field. Returns 404 if the field does not exist. Returns 409 if a value with the same name already exists on the field. Do not use on a yes/no field (`type` `boolean`): its values are fixed to `1` (yes) and `0` (no), and exports print Yes only for the value labelled `1`, so an added value exports as No. The call is not refused yet.',
	},
	'analyticalValues.delete': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:analytical-field-v2:write` Archives a value of an analytical field by ID: it stays listed with archivedAt set, and later writes or deletes on it return 404. Returns 404 if the field or the value does not exist. Do not use on a yes/no field (`type` `boolean`): its values are fixed to `1` (yes) and `0` (no) and must not be archived. The call is not refused yet.',
	},
	'analyticalValues.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:analytical-field-v2:read` Returns a single analytical field value by ID. Returns 404 if the field does not exist, or if the value does not exist or does not belong to the given field. Value data is cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear. Archived values are included.',
	},
	'analyticalValues.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:analytical-field-v2:read` Returns values for an analytical field, using forward-only cursor pagination. Returns 404 if the field does not exist or if the ID belongs to the expense categories field. Values are cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear. Archived values are included by default.',
	},
	'analyticalValues.update': {
		riskLevel: 'write',
		description:
			'Allowed Scopes: `experimental:analytical-field-v2:write` Partially updates a value of an analytical field. Returns 404 if the field or the value does not exist. Returns 409 if a value with the same name already exists on the field. Do not use on a yes/no field (`type` `boolean`): its values are fixed to `1` (yes) and `0` (no), and exports print Yes only for the value labelled `1`, so renaming it exports every yes as No. The call is not refused yet.',
	},
	'bankFees.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `bank-fee:read` Returns bank fees. For more information about bank fees, see this guide. Bank fees data are cached for up to 24 hours. Changes, including those made through the API, can take up to 24 hours to appear.',
	},
	'cards.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:card:read` Returns a single card by ID.',
	},
	'cards.getOrder': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:card:read` Returns physical card order/shipping info for a card, regardless of its current status. 404 when no order is on file (always the case for a virtual card), but also when the card does not exist, belongs to another company, or is not visible to the caller.',
	},
	'cards.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:card:read` Returns cards for the authenticated company. Lost, stolen, damaged, expired and cancelled cards are not listed.',
	},
	'cards.listBlockingHistory': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:card:read` Returns the full block/unblock history for a card, regardless of its current status — every reason on the card, active and past, not just the current one. `endedAt` null means the reason is still active; several entries can carry a null `endedAt` at the same time, because a card can be blocked for several reasons at once. An empty history is a normal 200 with an empty array, not a 404.',
	},
	'companies.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:company:read` Returns companies (legal entities) in the organisation. Only accessible with an organisation-level token. For OAuth2 (user-consented) tokens, returns only the active companies the authenticated user is a member of; for API-key tokens, returns all active companies in the organisation. Organisation company data is cached for up to 20 minutes. Changes, including those made through the API, can take up to 20 minutes to appear.',
	},
	'contracts.downloadFile': {
		riskLevel: 'read',
		description:
			"Allowed Scopes: `experimental:contract:read` Returns a short-lived pre-signed URL to download one file of a contract, as the user the token acts for: a user who may not see the contract files gets a 403. Take the file `id` from the `files` of Get a contract. The URL stops working at `expiresAt`. This response is never cached (`cache-control: no-store`): request a new URL each time you need to download, and do not store it. A 404 means the company is unknown to procurement, the contract is not found or not visible, or the contract has no file with that id. A 403 means one of: - the token's organisation does not own `companyId`, or the company token is for another company; - procurement is not enabled for the company; - the user the token acts for is not provisioned in procurement; - procurement is restricted to procurement managers and that user is not one; - that user may not access the files of this contract.",
	},
	'contracts.get': {
		riskLevel: 'read',
		description:
			"Allowed Scopes: `experimental:contract:read` Returns one procurement contract of the given company, or shared by every company of the organisation, as the user the token acts for sees it in Spendesk: `amount`, `fxRate` and `files` are hidden from users who may not see them. It returns the same fields as List contracts. Contracts are read-only through the API: responses may be cached for up to 1 minute, so a change made in Spendesk can take that long to appear. A 404 means the company is unknown to procurement, or `companyId` has no visible contract with that id: it does not exist, was deleted, or belongs to another company. A 403 means one of: - the token's organisation does not own `companyId`, or the company token is for another company; - procurement is not enabled for the company; - the user the token acts for is not provisioned in procurement; - procurement is restricted to procurement managers and that user is not one.",
	},
	'contracts.list': {
		riskLevel: 'read',
		description:
			"Allowed Scopes: `experimental:contract:read` Returns the procurement contracts of the given company, and those shared by every company of the organisation, as the user the token acts for sees them in Spendesk: `amount`, `currency`, `fxRate` and `files` are hidden from users who may not see them. Sorting. Sorted by `sortBy` (`updatedAt` or `createdAt`, default `updatedAt`) then `id`, both in `sortOrder` (`asc` or `desc`, default `desc`): by default the most recently updated contracts come first. Pagination. Cursor pagination with 50 items per page by default. The cursor in `meta.nextCursor` is opaque and bound to the sort it was read with: pass it unchanged as `cursor`, with the same `sortBy`, `sortOrder` and filters, to get the next page. A page may contain fewer than `limit` items, even none; stop only when `nextCursor` is null. A cursor that cannot be read, or that was read with another sort, returns a 400 on `cursor`: restart from the first page. No snapshot. Pages are read one by one, not from a snapshot: with `sortBy=updatedAt`, a contract updated while you page can appear twice or be missed in that pass. This is a list, not a change feed: `updatedAfter` gives no completeness guarantee for a sync, an update committed late can be missed, and deleted contracts are never returned, so deletions are not reported. Read-time values. `status` and `renewalStatus` are computed at read time: they change with time (a contract expires on its end date) and with renewal progress without `updatedAt` changing. `vendor.name` and `supplierIds` are also read at that time: renaming a vendor or changing its supplier links does not change `updatedAt` either. `amount`, `currency`, `fxRate` and `files` are hidden by the role of the user at read time. Contracts are read-only through the API: responses may be cached for up to 1 minute, so a change made in Spendesk can take that long to appear. A 404 means the company is unknown to procurement. A 403 means one of: - the token's organisation does not own `companyId`, or the company token is for another company; - procurement is not enabled for the company; - the user the token acts for is not provisioned in procurement; - procurement is restricted to procurement managers and that user is not one.",
	},
	'costCenters.create': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `cost-center:manage` Create a new cost center.',
	},
	'costCenters.delete': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `cost-center:manage` Delete an existing cost center.',
	},
	'costCenters.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `cost-center:read` Returns cost centers of the Spendesk entity (company). Cost centers data are cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear.',
	},
	'costCenters.update': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `cost-center:manage` Update an existing cost center.',
	},
	'expenseCategories.create': {
		riskLevel: 'write',
		description:
			'Allowed Scopes: `experimental:expense-category-v2:write` Creates a new expense category for the expense category field. Returns 404 if the field or a cost center in costCenters does not exist. Returns 409 if a category with the same name already exists for the field.',
	},
	'expenseCategories.delete': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:expense-category-v2:write` Archives an expense category by ID for the expense category field: it stays listed with isArchived set to true, and later updates on it return 404. Returns 404 if the field or the category does not exist.',
	},
	'expenseCategories.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:expense-category-v2:read` Returns a single expense category by ID for the expense category field. Returns 404 if the field or the category does not exist. Expense category data is cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear.',
	},
	'expenseCategories.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:expense-category-v2:read` Returns expense categories for the expense category field, using forward-only cursor pagination. Returns 404 if the field does not exist. Expense categories are cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear. Archived categories are included by default.',
	},
	'expenseCategories.listStandard': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `expense-category:read` Returns expense categories of the Spendesk entity (company). Expense category and cost center data are cached for up to 24 hours. Changes, including those made through the API, can take up to 24 hours to appear.',
	},
	'expenseCategories.update': {
		riskLevel: 'write',
		description:
			'Allowed Scopes: `experimental:expense-category-v2:write` Partially updates an existing expense category for the expense category field. Returns 404 if the field, the category or a cost center in costCenters does not exist. Returns 409 if a category with the same name already exists for the field.',
	},
	'expenseCategoryFields.create': {
		riskLevel: 'write',
		description:
			"Allowed Scopes: `experimental:expense-category-v2:write` Creates the company's expense category field. A company can only have one expense category field; creating a second one returns a 409.",
	},
	'expenseCategoryFields.delete': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:expense-category-v2:write` Deletes an expense category field by ID. Returns 404 if the field does not exist.',
	},
	'expenseCategoryFields.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:expense-category-v2:read` Returns a single expense category field by ID. Returns 404 if the field does not exist. Expense category field data is cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear.',
	},
	'expenseCategoryFields.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:expense-category-v2:read` Returns the expense category field for the company. The array is empty if the company has no expense category field configured. Expense category field data is cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear.',
	},
	'expenseCategoryFields.update': {
		riskLevel: 'write',
		description:
			"Allowed Scopes: `experimental:expense-category-v2:write` Updates the company's expense category field. Only the provided properties are changed; omitted properties are left untouched. Returns 404 if the field does not exist.",
	},
	'externalReferences.list': {
		riskLevel: 'read',
		description:
			"Allowed Scopes: `experimental:external-reference:read` Returns the IDs Spendesk entities have in an external system (ERP), as one entry per (entity, external ID) pair. Filter by `entityIds` to get the external IDs of entities you already know, or by `externalIds` to resolve external IDs back to Spendesk entities — at least one of the two is required. Where the reference is stored is an implementation detail. Reference entities (`supplier`, `employee`, `analyticalField`, `analyticalFieldValue`, `costCenter`, `expenseCategory`, `customField`) are served from the entity registry; exportable entities (`payable`, `settlementAllocation`, `walletLoad`, `bankFee`, `documentaryEvidenceAttachment`, `creditNoteAllocation`) from the export state, where only exported entities carry an external ID; and the account kinds from the chart of accounts. The chart of accounts is addressed one account type at a time — `bankAccount`, `expenseAccount`, `taxAccount`, `supplierAccount`, `employeeAccount` or `reverseChargeAccount` — each returning only accounts of that type. An account's type is part of what identifies it, so there is no unqualified spelling. The suffix is required because `supplier` and `employee` already name reference entities. For these, `entityId` is the account id and `externalName` is the account name; archived accounts and accounts without an external ID are never returned, and `provider` and `source` are always null because an account row records no provenance — so filtering by either returns no accounts. `source` tells you who recorded the mapping: `native_integration` means a native ERP sync owns it and keeps it up to date, `public_api` means it was set through this API. Cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear.",
	},
	'externalReferences.upsert': {
		riskLevel: 'destructive',
		description:
			"Allowed Scopes: `experimental:external-reference:write` Records the ID a Spendesk entity has in an external system (ERP), namespaced by `provider`. Re-sending the same `(entityType, provider, externalId)` updates the existing record. Recording an external ID for an exportable entity (payable, settlementAllocation, walletLoad, bankFee, documentaryEvidenceAttachment, creditNoteAllocation) also records that entity as exported to the given provider, and it will then appear under `GET /v1/experimental/integrations/export-status?status=exported`. Use it when you have genuinely exported the entity to your own system. For reference entities (`supplier`, `employee`, `analyticalField`, `analyticalFieldValue`, `costCenter`, `expenseCategory`, `customField`) the write only stores the mapping and has no export side effect. For the account kinds the external ID is set on the account itself, so `entityId` is the account id — never the id of the supplier or employee an account of that type points at — and `provider`, `externalName` and `componentId` are ignored, since an account row has nowhere to keep them. `provider` is still required because the other kinds need it; send any non-empty value. The account kinds are `bankAccount`, `expenseAccount`, `taxAccount`, `supplierAccount`, `employeeAccount` and `reverseChargeAccount`; each asserts the target account's own type, and the write is refused if it disagrees rather than applied to the wrong account. There is no unqualified spelling, since an account's type is part of what identifies it. An external ID must identify a single account, so a write is also refused when another active account of the same type and purpose already holds the value, and when a second reference in the same request gives one account a different external ID. Companies whose ERP is connected through a native integration cannot set external IDs at all: Spendesk talks to that ERP directly and owns the mappings end to end. For accounts that is what keeps the chart of accounts safe — it is synced from the ERP, and `externalId` is the ERP's own key, so an API value there would be overwritten by the next sync. Two exportable cases behave differently. While a native integration is mid-export for the entity the write is refused: that integration owns the export it is running and records its own external ID when the ERP answers. While a file-based export is mid-flight the external ID is stored but the export state is left untouched, since that export is not ours to complete. A native integration always takes precedence, and an API write never overwrites a value it owns. For a reference entity the write is refused when a native sync already records an external ID for that entity under the same `provider`, or when the external ID itself already belongs to a natively synced entity — a different `provider` is still accepted, since references are namespaced per ERP. For an exportable entity the write is refused whenever a native external ID is already recorded, whatever `provider` you send, because there is a single external ID per entity and component. Values you recorded through this API can be corrected freely. Purchase orders are not accepted: `externalPONumber` is set on the purchase order itself at creation time, so a second copy here would compete with it. Each reference gets its own `outcome`, in request order — `exported` when the entity is now recorded as exported, `recorded` when the external ID was stored but the export state was left alone, `mapped` for a reference-entity or account write, and `failed` with a `reason` otherwise. A batch may mix entity kinds, so it can partially succeed: check every entry rather than the status code alone.",
	},
	'intakes.create': {
		riskLevel: 'destructive',
		description:
			"Allowed Scopes: `experimental:intake:write` Create a new incoming invoice or credit note for a company's invoice inbox. This is step 3 of 3 in creating an intake from a document. `documentId` is required and comes from an earlier upload: create one with Create an intake file upload, send the file to the presigned URL, then poll Get an intake file upload status until it reports `ready` and returns the `documentId`. Idempotent retries. Send an optional `Idempotency-Key` header, any string of 1 to 255 characters such as your own system or ERP reference, to make a retry safe. Repeating a request with the same key for the same company returns `201` with the original intake and `alreadyExisted: true`, and creates nothing. The key is scoped to the company, so the same key sent by two companies creates two intakes, and it never expires. Once an intake is deleted, its key stays spent: retrying with it returns `409` rather than recreating the intake. Note that the request body is ignored when a key is reused: if you send the same key with a different invoice, you receive the first intake back and the new body is discarded. Use a new key for each genuinely different invoice.",
	},
	'intakes.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:intake:read` Returns a single intake by id: everything List intakes returns for it, plus the received files in `documents` — the invoice, credit note or receipt itself, and any companion file that arrived with it. This is the only endpoint that returns `documents`. Each `downloadUrl` is pre-signed and expires at most 3 hours after the response was issued. Intake data is cached for up to 55 minutes, so a link you receive may already be part-way through those 3 hours. Download promptly, and fetch the intake again for a fresh link rather than storing one. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 55 minutes to appear. A deleted intake is not a 404: it is still returned, with status `deleted`, and its documents can still be downloaded. A 404 means this company has no intake with that id. A 403 means either the token is not for `companyId`, or the Spendesk user the API key was created by is not a Controller, Administrator or Account Owner of that company.',
	},
	'intakes.getUploadStatus': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:intake:write` Returns the status of an intake file upload. This is step 2 of 3 in creating an intake from a document, after Create an intake file upload. A file is processed asynchronously once you have sent it to the presigned URL, so poll this endpoint until it leaves the `pending` state: - `pending`: the file has not been processed yet. Poll again after a few seconds. - `ready`: processing succeeded and `documentId` is returned. Pass it to Create an intake. - `failed`: processing failed and `reason` explains why. Create a new upload to try again. `documentId` is only present on a `ready` upload.',
	},
	'intakes.list': {
		riskLevel: 'read',
		description:
			"Allowed Scopes: `experimental:intake:read` Returns the company's intakes — supplier documents (invoices, credit notes, receipts) received by the company and being reviewed and processed — newest `createdAt` first, using forward-only cursor pagination: follow `meta.pagination.nextCursor` (or `nextUrl`) until `hasNextPage` is `false`. Filter by `ids`, by lifecycle (`stage` for the coarse view, `status` for the fine-grained one), and by created, updated, issued or due date ranges. Filters combine with AND; `stage` and `status` intersect. Deleted intakes only appear when asked for: include `deleted` in `status`, or `processed` in `stage`, which covers it. A combination that cannot match anything, such as `stage=linked` with `status=received`, returns an empty page rather than an error. The date filters come in two formats and are not interchangeable: - `createdAfter`, `createdBefore`, `updatedAfter` and `updatedBefore` select on an instant, so they take a full ISO 8601 date-time such as `2026-08-01T09:30:00Z`. - `issuedAfter`, `issuedBefore`, `dueAfter` and `dueBefore` select on a calendar date printed on the document, so they take `YYYY-MM-DD` such as `2026-08-01`, and include the whole of the day at each end. Sending one form where the other is expected fails validation with a 400. There is no filter on `type`. To list only invoices, or to leave receipts out, read `type` on each result and filter on your side. Each result is a summary without the received files. Get an intake returns the same fields plus `documents`. Intake data is cached for up to 2 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 2 hours to appear. A 403 means either the token is not for `companyId`, or the Spendesk user the API key was created by is not a Controller, Administrator or Account Owner of that company.",
	},
	'invoices.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:invoice:read` Returns a single supplier invoice by id. Invoice data is cached for up to 20 minutes. Changes, including those made through the API, can take up to 20 minutes to appear.',
	},
	'invoices.getSummary': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:invoice:read` Returns aggregate figures (count + amount totals by currency) over all invoices matching the filters. With no `type` filter, only invoices are included — credit notes are neither counted nor netted off. The `createdAfter`, `createdBefore`, `updatedAfter` and `updatedBefore` filters use only the UTC date of the value: After includes that day, Before excludes it. Invoice summary data is cached for up to 20 minutes. Changes, including those made through the API, can take up to 20 minutes to appear.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:invoice:read` Returns supplier invoices for the company, most-recent first by default, using forward-only cursor pagination. The `createdAfter`, `createdBefore`, `updatedAfter` and `updatedBefore` filters use only the UTC date of the value: After includes that day, Before excludes it. Invoice data is cached for up to 20 minutes. Changes, including those made through the API, can take up to 20 minutes to appear.',
	},
	'journals.create': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:accounting-export:read` or `experimental:accounting-export:write` Either scope is accepted today. With `markEntriesAsExported: true`, the exported entries are marked as exported in Spendesk; in a future release, that will require the `experimental:accounting-export:write` scope.',
	},
	'journals.download': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:accounting-export:read` Returns the requested journal CSV content. Downloads are limited to 25 MiB. Journal content data is cached for up to 24 hours. Changes, including those made through the API, can take up to 24 hours to appear.',
	},
	'journals.listTemplates': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:accounting-export:read` Returns available journal templates. Accounting software and journal template data are cached for up to 24 hours. Changes, including those made through the API, can take up to 24 hours to appear.',
	},
	'payableSnapshots.create': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `payable:read` Request an extract (snapshot) of expenses to be created. A request to create a snapshot of expenses according to the filters provided will be queued, where a key (of format UUID) will be returned immediately, it being a reference to your request. This key can be used to check for the status of this request using the GET Snapshot Payable API call. Once its status is "COMPLETE", the list of payables is returned under the "result.data" element of the response. Requesting snapshots should be done sequentially and cannot be done simultaneously (in parallel). Requesting a new snapshot with exactly the same parameters, as the same user, will return the same key as long as the snapshot exists. Snapshots are typically cached for 10 hours; a completed snapshot that is about to expire is rebuilt under the same key instead of being returned. These two APIs (POST and GET) are implemented based on the asynchronous request-response pattern (https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply), decoupling long-running backend jobs from the synchronous nature of REST APIs. For more information about payables, see this guide.',
	},
	'payableSnapshots.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `payable:read` Returns an extract (snapshot) of payables requested via the POST API. Requires the returned key as a parameter. Due to its asynchronous nature, we recommend to poll this endpoint ideally after 1 hour, or alternatively every 5 minutes until status is "COMPLETE" or "ERROR". The list of expenses is returned under "result.data" when its status is "COMPLETE". The response is paginated (30 payables per page), where the current page number is returned under "result.meta.pagination". Snapshots are typically cached for 10 hours. These two APIs (POST and GET) are implemented based on the asynchronous request-response pattern (https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply), decoupling long-running backend jobs from the synchronous nature of REST APIs. For more information about payables, see this guide.',
	},
	'payables.downloadAttachments': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `payable-attachment:read` Returns attachments for a given payable as short lived URLs. Download and save downloaded files in your long term storage. Payable attachment data is not cached, so a file uploaded a moment ago already shows up.',
	},
	'payables.get': {
		riskLevel: 'read',
		description:
			"Allowed Scopes: `payable:read` Retrieves a single payable by its ID. Payable data is cached for up to 20 minutes. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 20 minutes to appear. Pass `include=externalIds` to embed the IDs this payable has in external systems (ERPs), such as the ERP document number. It is opt-in because it costs an additional lookup. External IDs are cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear. For accounting export use cases, each line item's net amount is available as `lineItems[].financial.netAmount`. Amounts are expressed in the smallest unit of the payable currency, for example cents for EUR and USD, pence for GBP, and yen for JPY. Accounting fields, such as the line items' VAT account and amounts, return the values saved on the payable. Values that Spendesk only suggests in Bookkeep > Prepare (from default accounts or automation rules) are not returned until an accountant prepares the payable. So a `created` or `unprepared` payable can return `vatAmount` 0 while Spendesk displays a VAT amount for it. For final accounting data, read payables whose `bookkeepingStatus` is `prepared`, `exported` or `exportedManually`.",
	},
	'payables.markReady': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:accounting:update` Validates a Payable and marks it as ready for accounting export when all required bookkeeping information is present. The user associated with the token must have the Controller role in the company. Otherwise, the request fails with a `403` and the `CONTROLLER_ROLE_REQUIRED` error code.',
	},
	'payables.search': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:payable-search:read` Searches payables using filters with cursor-based pagination. With an organisation-level token, each search covers the company in `X-Company-Id` only, and results carry no company ID: send one search per company. Payables search data is cached for up to 24 hours, or up to 5 minutes when the filters include `documentaryEvidenceStatus`. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to the same duration to appear. Pass `include: ["externalIds"]` to embed the IDs each payable has in external systems (ERPs), such as the ERP document number, and `externalIds` (optionally with `provider`) to return only the payables carrying one of those IDs. Both are opt-in because they cost an additional lookup; external IDs are cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear. Accounting fields, such as the item lines\' `taxAccountId`, `vatRate` and `vatAmount`, return the values saved on the payable. Values that Spendesk only suggests in Bookkeep > Prepare (from default accounts or automation rules) are not returned until an accountant prepares the payable. So a payable in state `toPrepare` can return `vatAmount` 0 while Spendesk displays a VAT amount for it. For final accounting data, filter on `bookkeepingStatus` `toExport` or `exported`.',
	},
	'payables.updateAccountingFields': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:accounting:update` Updates accounting fields for one Payable with optimistic locking. The user associated with the token must have the Controller role in the company. Otherwise, the request fails with a `403` and the `CONTROLLER_ROLE_REQUIRED` error code.',
	},
	'payables.updateBookkeepingStatus': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:accounting:update` Update the accounting status for multiple Payables. The user associated with the token must have the Controller role in the company. Otherwise, the request fails with a `403` and the `CONTROLLER_ROLE_REQUIRED` error code.',
	},
	'purchaseOrders.cancel': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:purchase-order:write` Cancel an existing purchase order by ID.',
	},
	'purchaseOrders.close': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:purchase-order:write` Close an existing purchase order by ID. Closing a purchase order prevents further modifications.',
	},
	'purchaseOrders.create': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:purchase-order:write` Create a purchase order.',
	},
	'purchaseOrders.downloadDocument': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:purchase-order:read` Returns the document for a given purchase order as a short lived URL. Download and save the file in your long term storage. Purchase order document data is cached for up to 55 minutes. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 55 minutes to appear.',
	},
	'purchaseOrders.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:purchase-order:read` Returns a purchase order by ID. Purchase order data is cached for up to 24 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear.',
	},
	'purchaseOrders.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:purchase-order:read` Returns purchase orders. Purchase order data is cached for up to 2 hours. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 2 hours to appear.',
	},
	'requests.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:request:read` Returns a single request by ID. Only card, purchase order, invoice, credit note, travel and claim requests are returned: `single_purchase`, `subscription`, `subscription_increase`, `multi_use_card`, `multi_use_card_top_up`, `multi_use_card_end_date_change`, `card_load`, `purchase_order`, `invoice`, `credit_note`, `travel_budget`, `travel_booking`, `expense`, `mileage_allowance` or `per_diem_allowance`. A `purchase_order` request returns 404 unless the token also holds the `experimental:purchase-order:read` scope, and an `invoice` or `credit_note` request unless it holds the `experimental:invoice:read` scope. A claim returns 404 when it is a draft, incomplete or paid.',
	},
	'requests.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:request:read` Returns card, purchase order, invoice, credit note, travel and claim requests for the authenticated company. Only these request types are listed: `single_purchase`, `subscription`, `subscription_increase`, `multi_use_card`, `multi_use_card_top_up`, `multi_use_card_end_date_change`, `card_load`, `purchase_order`, `invoice`, `credit_note`, `travel_budget`, `travel_booking`, `expense`, `mileage_allowance` and `per_diem_allowance`. `subscription_increase`, `purchase_order`, `invoice`, `credit_note`, `travel_budget` and `travel_booking` requests are returned only when `type` is set to that type, as their amount is the new budget of a subscription, a commitment to a supplier, a supplier document or a trip, not card spend. `purchase_order` requests also need the `experimental:purchase-order:read` scope, and `invoice` and `credit_note` requests the `experimental:invoice:read` scope: without it, none are returned. Drafts, incomplete and paid claims (`expense`, `mileage_allowance` and `per_diem_allowance`) are never returned.',
	},
	'settlements.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `settlement:read` Returns settlements. For more information about settlements, see this guide. Settlements data are cached for up to 24 hours. A successful `PUT /v1/settlements/state` clears the cached settlement reads, so the next call is fresh; state changes from accounting exports or made in Spendesk can take up to 24 hours to appear. This endpoint uses page-based pagination. Use `page` and `pageSize` to retrieve additional results. The maximum `pageSize` is 30. Continue fetching while `page * pageSize < meta.pagination.total`. To filter by settlement status, use `state` (for example, `/v1/settlements?page=1&pageSize=30&state=created`). Settlements expose allocation links through `allocations[].payableId`. For accounting export use cases that require payable line amounts, retrieve the related payable and read `lineItems[].financial.netAmount`. Amounts are expressed in the smallest unit of the currency. ### External IDs Pass `include=externalIds` to embed, on each entry of `allocations[]`, the IDs that allocation has in external systems (ERPs), such as the ERP payment reference. It is opt-in because it costs an additional lookup; without it the field is absent. IDs are recorded per allocation, because settlements are exported per allocation. Only exported allocations carry an ID, and allocations exported before external IDs were recorded may have none. Some integrations record no settlement ID at all (Xero bank fees, QuickBooks settlements, native DATEV settlements and wallet loads), and Xero already-paid settlements carry the literal ID `unknown`. `source` reads `public_api` only for IDs written with provider `PublicApi`; an ID written through the API under another provider (e.g. pennylane) reads back as `native_integration`. `allocations[]` still holds at most one entry per `payableId` exactly as without `include`: the IDs of collapsed allocations are merged onto the entry that is kept, its amount is unchanged. Pass `externalIds` (exploded, up to 50, exact match) to return only settlements with at least one allocation carrying one of those IDs, optionally restricted to one external system with `provider`. It is combined with every other filter using AND; an ID no settlement carries returns an empty page. External IDs are cached for up to 24 hours; a successful `POST /v1/experimental/external-references` clears them, IDs recorded by an accounting export can take that long to appear.',
	},
	'settlements.updateState': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:accounting:update` Mark multiple settlements as manually exported after their accounting entries were created outside Spendesk.',
	},
	'suppliers.createMany': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:supplier:manage` Create one or multiple suppliers. Send an array of 1 to 100 supplier objects; a single object outside an array is rejected with a 400. A one-item array returns `item`; two or more return `items`. A one-item array whose supplier name is already used in the company returns a 409; names are compared case- and accent-insensitively.',
	},
	'suppliers.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `supplier:read` Retrieves a single supplier by its ID. Supplier data is cached for up to 24 hours; supplier account data (used for `accountPayable`) is cached for up to 20 minutes. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear. Pass `include=externalIds` to embed the IDs this supplier has in external systems (ERPs). It is opt-in because it costs an additional lookup.',
	},
	'suppliers.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `supplier:read` Returns suppliers existing in the Spendesk entity (company). Supplier data is cached for up to 24 hours; supplier account data (used for `accountPayable`) is cached for up to 20 minutes. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 24 hours to appear. Pass `include=externalIds` to embed the IDs each supplier has in external systems (ERPs). It is opt-in because it costs one additional lookup per request. Filter with `externalIds` to return only the suppliers carrying given external IDs, optionally narrowed to one `provider`. Suppliers with no matching mapping are excluded, so an external ID that matches nothing yields an empty page rather than every supplier.',
	},
	'suppliers.setStatus': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:supplier:manage` Archives or unarchives supplier by id.',
	},
	'suppliers.setStatuses': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:supplier:manage` Archives or unarchives suppliers.',
	},
	'suppliers.update': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:supplier:manage` Update a single supplier by ID. Renaming a supplier to a name already used in the company returns a 409; names are compared case- and accent-insensitively.',
	},
	'suppliers.updateMany': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:supplier:manage` Update multiple suppliers. Accepts an array of supplier update objects (minimum 2 items), each containing an id field. For a single supplier use PATCH /v1/suppliers/:id.',
	},
	'transactions.listFailed': {
		riskLevel: 'read',
		description:
			"Allowed Scopes: `experimental:transaction:read` Returns declined card transactions for the authenticated company, covering the last 30 days when `startDate` is omitted (even when `endDate` is set — an `endDate` older than 30 days without `startDate` returns nothing) — pass `startDate` to reach further back; there is no hard window. Not paginated: the full matching result set is returned in one call. For settled transactions, use `GET /v1/transactions/successful` instead; for a complete view across both statuses in a period, call both endpoints and merge the results. `merchantName` here is the raw card-network transaction descriptor — it is not directly comparable to `merchantName` on successful transactions, which is derived from the linked supplier instead. `createdAt` reflects when the declined transaction was recorded — unlike on successful transactions, where `createdAt` reflects the settlement date rather than authorization time. CURRENCY WARNING: `amountBilled` is in `currencyBilled`, the currency of the card the payment was attempted on; `amountDeclared` is in `currencyDeclared`, the transaction's own spending currency, which varies per record — avoid summing amounts across records with different currencies.",
	},
	'transactions.listSuccessful': {
		riskLevel: 'read',
		description:
			"Allowed Scopes: `experimental:transaction:read` Returns successful (settled) card transactions for the authenticated company, with pagination. For declined transactions, use `GET /v1/transactions/failed` instead; for a complete view across both statuses in a period, call both endpoints and merge the results. `merchantName` here is derived from the linked supplier's name, not a raw card-network descriptor — it is not directly comparable to `merchantName` on failed transactions. `createdAt` is the settlement (paid) date, or the payment's creation date when it has no settlement date. `startDate`/`endDate` filter on the settlement date only, so settled payments without a settlement date are excluded from date-filtered results (they are returned only when no date filter is set) — a date-filtered list can undercount a period. CURRENCY WARNING: `amountBilled` and `fxFeeAmount` are in `currencyBilled`, the company's Spendesk account currency — identical on every record, so they can be totalled; `amountDeclared` is in `currencyDeclared`, the merchant's spending currency, which varies per record — avoid summing it across records with different currencies.",
	},
	'users.createMany': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:user:manage` Create users in the company the token resolves to, and send each of them an invitation. Only active admins and account owners can perform this operation, and users can only be created with the `requester` or `controller` role. Send an array of 1 to 50 users; a single object outside an array is rejected with a 400. Users are created one after the other, and a user that fails does not prevent the others from being created: each one gets its own `outcome` in `items`, in request order, also when the array has a single user. Creating never updates an existing user. Retrying a request is safe: users created by an earlier attempt come back as `emailUnavailable`, without their id, so read them back with the list of users. The whole request is refused, and nobody is created, when the company has no seat left for the users to create (409), or when it is churned or managed by an HRIS integration (403).',
	},
	'users.deactivate': {
		riskLevel: 'destructive',
		description:
			"Allowed Scopes: `experimental:user:manage` Deactivate (offboard) a user from the company the token resolves to. Only admins and account owners can perform this operation. Scoped to that company: the user's membership, roles and delegations for the company are removed, cards/subscriptions are handled downstream, and the user is fully removed only if this was their last company. Cannot deactivate an organisation or account owner, or a user with pending transfers.",
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `user:read` Retrieves a member (user) by its ID, whatever its status (`active`, `pending` or `archived`): a user invited with `POST /v2/users` is found right away, as `pending`. User data is cached for up to 20 minutes. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 20 minutes to appear.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `user:read` Returns members (users) of the Spendesk entity (company). User data is cached for up to 20 minutes. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 20 minutes to appear.',
	},
	'users.listForCompany': {
		riskLevel: 'read',
		description:
			"Allowed Scopes: `user:read` Returns members (users) of the given company. Useful for organisations with multiple companies (entities): a single organisation-level token can list the users of any company it owns by passing its `companyId`. User data is cached for up to 20 minutes. Changes made through the API are returned by subsequent reads; changes made in Spendesk can take up to 20 minutes to appear. A 403 means the token's organisation does not own `companyId`.",
	},
	'users.setCostCenter': {
		riskLevel: 'destructive',
		description:
			"Allowed Scopes: `experimental:user:manage` Set the default cost center of a user of the company the token resolves to, or clear it with `null`. The cost centers feature must be enabled, and the cost center must be an active cost center of that company. Setting the same cost center again changes nothing, and when several updates of the user's cost center happen at the same time, the last one wins. Users who are admin, account owner or travel manager in the company cannot be updated, and companies whose users are managed by an HRIS integration are refused.",
	},
	'users.setManager': {
		riskLevel: 'destructive',
		description:
			"Allowed Scopes: `experimental:user:manage` Set the manager of a user of the company the token resolves to, by `managerId` or by `managerEmail` (exactly one of them), or remove it by sending `null`. The reporting managers feature must be enabled, and the manager must be another member of that company. A user has at most one manager: setting a new one replaces the previous one, and setting the same one again changes nothing. When another update of the user's manager happens at the same time and leaves them with a different manager, `409` is returned: read the user again before retrying. Users who are admin, account owner or travel manager in the company cannot be updated, and companies whose users are managed by an HRIS integration are refused.",
	},
	'users.setRole': {
		riskLevel: 'destructive',
		description:
			"Allowed Scopes: `experimental:user:role:manage` Make a user of the company the token resolves to a `requester` or a `controller` in that company: the user gets that role and loses the other one. Only users whose roles in the company are `requester` and/or `controller` can be changed, and never the user the token acts on behalf of, so the `admin` and `accountOwner` roles are never granted or removed. Companies whose users are managed by an HRIS integration are refused. Send the user's roles as you last read them (`roles` on the user) in `currentRoles`: the change is only applied if they still are the user's roles. Otherwise, because the roles were changed in the meantime, `409` is returned and nothing changes: read the user again and decide whether to retry. Asking for the role the user already has changes nothing.",
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			"Allowed Scopes: `experimental:user:manage` Partially update the profile of a user of the company the token resolves to. Only `firstName` and `lastName` can be updated; changing the email is not supported through the API. Names are shared by every company of the organisation, so the change is visible in all of them, and the user's sessions are kept. Users who are admin, account owner or travel manager in any company of the organisation cannot be updated, and companies whose users are managed by an HRIS integration are refused.",
	},
	'wallet.getSummary': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `wallet-summary:read` Return the details of the wallet (Spendesk entity), such as company name, remaining amounts, etc. Wallet summary data is cached for up to 20 minutes. Changes, including those made through the API, can take up to 20 minutes to appear.',
	},
	'wallet.listLoads': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `wallet-load:read` Returns wallet loads of the Spendesk entity (company), either via wiretransfers to Spendesk or via card payments. On GBP wallets `page` is ignored: while `meta.pagination.hasNextPage` is true, follow `meta.pagination.nextUrl` (or send `meta.pagination.nextCursor` as `cursor` with the same `from` and `to`) to get the next page. There, `meta.pagination.total` counts only the rows on the current page, so stop on `hasNextPage`, not on `total`. Wallet loads data are cached for up to 24 hours. Changes, including those made through the API, can take up to 24 hours to appear.',
	},
	'webhookInstances.create': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:webhooks:write` Creates one or multiple webhook instances. Each instance will be linked to a company and a specific event. Maximum of 50 instances can be configured per company. Be prepared to handle the same event multiple times. Clients should perform de-duplication on their side to avoid processing the same event multiple times. Spendesk will retry sending the event until it receives a 2xx response from the webhook endpoint. Upon failure the webhook instance will be retried immediately. If this retry fails second level retries will begin, followed by third level retries if necessary. Finally if webhook instance is still failing the instance will be disabled. - 1st level retry - ASAP. - 2nd level retry - every 10 minutes for 1 hour. - 3rd level retry - every 2 hours for 3 days. Spendesk will follow this retry policy on a best-effort basis but exact execution timestamps are not guaranteed. The payload will include a unique `event.id` that can be used to deduplicate events. The `event.timestamp` will be the time the event published and can also be used to determine if an event has been processed before or is out of order. Events have lightweight payloads carrying the id of the resource in question. Events should be consumed in real-time by performing a corresponding GET on the resource in question, ensuring the most up-to-date data is used. Events will be published to the URL specified in the payload. If you need to allow-list incoming http requests from Spendesk, you can find the list of IP addresses in "Using webhooks" guide. Events contain a signature in the header `x-spendesk-webhook-signature`. It is a HMAC SHA256 hash of the payload using the secret provided when creating the webhook instance. This can be used to verify the authenticity of the event. When creating a webhook instance, the secret can be provided or a random one will be generated for you (it will be returned in the response only once). If this secret needs to be changed, the webhook instance will need to be recreated to use the new secret. We suggest using a secret of at least 32 characters long and recommend Spendesk generate this for you.',
	},
	'webhookInstances.delete': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:webhooks:write` Delete a webhook instance for the company in question. If the webhook instance is no longer needed or the max number of instances has been exceeded delete one or more instances by id.',
	},
	'webhookInstances.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:webhooks:read` Get a single webhook instance for the company in question. Webhook instances are disabled either manually by API requests or by Spendesk if third level retries are exhausted. If the instance is re-enabled it will resume handling webhooks from the point it was re-enabled. Any events in between this window should be fetched from the resource in question directly. `liveMode` indicates if the event came from the production environment. This can be useful if the same endpoints are used to handle both non-prod and prod webhooks. In the case of this being `false` the event can be considered as a test event if integrations wish to do so.',
	},
	'webhookInstances.list': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:webhooks:read` Returns zero or more configured webhook instances for the company in question. Webhook instances are disabled either manually by API requests or by Spendesk if third level retries are exhausted. If the instance is re-enabled, it will resume handling events from the point it was re-enabled. Any changes that happened inside this window can only be fetched from the resource in question directly. `liveMode` indicates if the event came from the production environment. This can be useful if the same endpoints are used to handle both non-prod and prod webhooks. In the case of this being `false` the event can be considered as a test event if integrations wish to do so. Max of 50 webhook instances can be configured per company.',
	},
	'webhookInstances.update': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:webhooks:write` Update a webhook instance for the company in question. Use this resource to re-enable a webhook if this has been disabled due to failing the retry policy.',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:webhooks-v2:write`, plus the read scope of each subscribed resource. Creates a webhook subscription for the organisation, or for one company when `companyId` is set. A company-level token always creates a subscription for its own company. When `secret` is omitted, a signing secret is generated and returned once, in this response only.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:webhooks-v2:write` Deletes a subscription and cancels its pending deliveries. A request already in flight still completes.',
	},
	'webhookSubscriptions.disable': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:webhooks-v2:write` Stops deliveries immediately and cancels pending ones. No backlog is kept, so re-enabling only sends new events. A request already in flight still completes.',
	},
	'webhookSubscriptions.enable': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:webhooks-v2:write` Re-enables a paused or disabled subscription. A paused subscription replays the deliveries that failed when it paused and then sends its held backlog, oldest first. A disabled subscription only receives events that occur after it is re-enabled. A paused subscription whose grace period has ended is re-enabled like a disabled one.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'read',
		description:
			'Allowed Scopes: `experimental:webhooks-v2:read` Returns one webhook subscription the credential manages. The signing secret is never returned.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			"Allowed Scopes: `experimental:webhooks-v2:read` Lists the webhook subscriptions the credential manages. API keys see the organisation's API-key subscriptions, OAuth2 apps see only their own, and company-level tokens see only their company's. Returns them all, newest first.",
	},
	'webhookSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Allowed Scopes: `experimental:webhooks-v2:write`, plus the read scope of each subscribed resource. Changes the callback URL or the event types of a subscription. Deliveries already created keep their payload and are sent to the callback URL current at the time of each attempt. Removing an event type cancels its deliveries that have not been sent yet.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof spendeskEndpointsNested>;
