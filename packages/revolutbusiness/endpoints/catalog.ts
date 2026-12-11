// Generated with endpoints/operation-types.ts from RevolutBusiness's OpenAPI spec:
// one entry per operation in revolutbusiness-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { revolutbusinessSchemaEntry } from './openapi-schema';
import { createRevolutBusinessOperation as op } from './operations';

export const revolutbusinessEndpointsNested = {
	accountNames: {
		validate: op('accountNames.validate'),
	},
	accountingCategories: {
		create: op('accountingCategories.create'),
		delete: op('accountingCategories.delete'),
		get: op('accountingCategories.get'),
		list: op('accountingCategories.list'),
		update: op('accountingCategories.update'),
	},
	accounts: {
		get: op('accounts.get'),
		list: op('accounts.list'),
	},
	analytics: {
		searchCashflow: op('analytics.searchCashflow'),
		searchIncome: op('analytics.searchIncome'),
		searchIncomeBreakdown: op('analytics.searchIncomeBreakdown'),
		searchSpending: op('analytics.searchSpending'),
		searchSpendingBreakdown: op('analytics.searchSpendingBreakdown'),
		searchTotalWealth: op('analytics.searchTotalWealth'),
		searchTotalWealthBreakdown: op('analytics.searchTotalWealthBreakdown'),
	},
	cardInvitations: {
		cancel: op('cardInvitations.cancel'),
		create: op('cardInvitations.create'),
		get: op('cardInvitations.get'),
		list: op('cardInvitations.list'),
		update: op('cardInvitations.update'),
	},
	cards: {
		create: op('cards.create'),
		delete: op('cards.delete'),
		freeze: op('cards.freeze'),
		get: op('cards.get'),
		list: op('cards.list'),
		lock: op('cards.lock'),
		replaceContacts: op('cards.replaceContacts'),
		replaceReferences: op('cards.replaceReferences'),
		unfreeze: op('cards.unfreeze'),
		unlock: op('cards.unlock'),
		update: op('cards.update'),
	},
	counterparties: {
		create: op('counterparties.create'),
		delete: op('counterparties.delete'),
		get: op('counterparties.get'),
		getRequirements: op('counterparties.getRequirements'),
		list: op('counterparties.list'),
		listCountries: op('counterparties.listCountries'),
		updatePaymentMethod: op('counterparties.updatePaymentMethod'),
	},
	departments: {
		create: op('departments.create'),
		delete: op('departments.delete'),
		get: op('departments.get'),
		list: op('departments.list'),
		update: op('departments.update'),
	},
	exchange: {
		convert: op('exchange.convert'),
		getRate: op('exchange.getRate'),
		listReasons: op('exchange.listReasons'),
	},
	expenses: {
		get: op('expenses.get'),
		list: op('expenses.list'),
	},
	labelGroups: {
		create: op('labelGroups.create'),
		delete: op('labelGroups.delete'),
		get: op('labelGroups.get'),
		list: op('labelGroups.list'),
		update: op('labelGroups.update'),
	},
	labels: {
		create: op('labels.create'),
		delete: op('labels.delete'),
		list: op('labels.list'),
		update: op('labels.update'),
	},
	paymentDrafts: {
		addPayment: op('paymentDrafts.addPayment'),
		create: op('paymentDrafts.create'),
		delete: op('paymentDrafts.delete'),
		deletePayment: op('paymentDrafts.deletePayment'),
		get: op('paymentDrafts.get'),
		list: op('paymentDrafts.list'),
		update: op('paymentDrafts.update'),
		updatePayment: op('paymentDrafts.updatePayment'),
	},
	payments: {
		create: op('payments.create'),
		getQuote: op('payments.getQuote'),
		getRequirements: op('payments.getRequirements'),
	},
	payoutLinks: {
		cancel: op('payoutLinks.cancel'),
		create: op('payoutLinks.create'),
		get: op('payoutLinks.get'),
		list: op('payoutLinks.list'),
	},
	roles: {
		list: op('roles.list'),
	},
	sandbox: {
		topUp: op('sandbox.topUp'),
		updateTransfer: op('sandbox.updateTransfer'),
	},
	suppliers: {
		archive: op('suppliers.archive'),
		create: op('suppliers.create'),
		get: op('suppliers.get'),
		getConfiguration: op('suppliers.getConfiguration'),
		list: op('suppliers.list'),
		replaceRecipients: op('suppliers.replaceRecipients'),
		search: op('suppliers.search'),
		update: op('suppliers.update'),
	},
	taxRates: {
		create: op('taxRates.create'),
		delete: op('taxRates.delete'),
		get: op('taxRates.get'),
		list: op('taxRates.list'),
		update: op('taxRates.update'),
	},
	teamMembers: {
		assignDepartment: op('teamMembers.assignDepartment'),
		assignManager: op('teamMembers.assignManager'),
		delete: op('teamMembers.delete'),
		get: op('teamMembers.get'),
		invite: op('teamMembers.invite'),
		list: op('teamMembers.list'),
		suspend: op('teamMembers.suspend'),
		unassignDepartment: op('teamMembers.unassignDepartment'),
		unassignManager: op('teamMembers.unassignManager'),
		unsuspend: op('teamMembers.unsuspend'),
		updateRole: op('teamMembers.updateRole'),
	},
	transactions: {
		get: op('transactions.get'),
		list: op('transactions.list'),
	},
	transfers: {
		create: op('transfers.create'),
		listReasons: op('transfers.listReasons'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		listFailedEvents: op('webhooks.listFailedEvents'),
		rotateSecret: op('webhooks.rotateSecret'),
		update: op('webhooks.update'),
	},
} as const;

export const revolutbusinessEndpointSchemas = {
	'accountNames.validate': revolutbusinessSchemaEntry('accountNames.validate'),
	'accountingCategories.create': revolutbusinessSchemaEntry(
		'accountingCategories.create',
	),
	'accountingCategories.delete': revolutbusinessSchemaEntry(
		'accountingCategories.delete',
	),
	'accountingCategories.get': revolutbusinessSchemaEntry(
		'accountingCategories.get',
	),
	'accountingCategories.list': revolutbusinessSchemaEntry(
		'accountingCategories.list',
	),
	'accountingCategories.update': revolutbusinessSchemaEntry(
		'accountingCategories.update',
	),
	'accounts.get': revolutbusinessSchemaEntry('accounts.get'),
	'accounts.list': revolutbusinessSchemaEntry('accounts.list'),
	'analytics.searchCashflow': revolutbusinessSchemaEntry(
		'analytics.searchCashflow',
	),
	'analytics.searchIncome': revolutbusinessSchemaEntry(
		'analytics.searchIncome',
	),
	'analytics.searchIncomeBreakdown': revolutbusinessSchemaEntry(
		'analytics.searchIncomeBreakdown',
	),
	'analytics.searchSpending': revolutbusinessSchemaEntry(
		'analytics.searchSpending',
	),
	'analytics.searchSpendingBreakdown': revolutbusinessSchemaEntry(
		'analytics.searchSpendingBreakdown',
	),
	'analytics.searchTotalWealth': revolutbusinessSchemaEntry(
		'analytics.searchTotalWealth',
	),
	'analytics.searchTotalWealthBreakdown': revolutbusinessSchemaEntry(
		'analytics.searchTotalWealthBreakdown',
	),
	'cardInvitations.cancel': revolutbusinessSchemaEntry(
		'cardInvitations.cancel',
	),
	'cardInvitations.create': revolutbusinessSchemaEntry(
		'cardInvitations.create',
	),
	'cardInvitations.get': revolutbusinessSchemaEntry('cardInvitations.get'),
	'cardInvitations.list': revolutbusinessSchemaEntry('cardInvitations.list'),
	'cardInvitations.update': revolutbusinessSchemaEntry(
		'cardInvitations.update',
	),
	'cards.create': revolutbusinessSchemaEntry('cards.create'),
	'cards.delete': revolutbusinessSchemaEntry('cards.delete'),
	'cards.freeze': revolutbusinessSchemaEntry('cards.freeze'),
	'cards.get': revolutbusinessSchemaEntry('cards.get'),
	'cards.list': revolutbusinessSchemaEntry('cards.list'),
	'cards.lock': revolutbusinessSchemaEntry('cards.lock'),
	'cards.replaceContacts': revolutbusinessSchemaEntry('cards.replaceContacts'),
	'cards.replaceReferences': revolutbusinessSchemaEntry(
		'cards.replaceReferences',
	),
	'cards.unfreeze': revolutbusinessSchemaEntry('cards.unfreeze'),
	'cards.unlock': revolutbusinessSchemaEntry('cards.unlock'),
	'cards.update': revolutbusinessSchemaEntry('cards.update'),
	'counterparties.create': revolutbusinessSchemaEntry('counterparties.create'),
	'counterparties.delete': revolutbusinessSchemaEntry('counterparties.delete'),
	'counterparties.get': revolutbusinessSchemaEntry('counterparties.get'),
	'counterparties.getRequirements': revolutbusinessSchemaEntry(
		'counterparties.getRequirements',
	),
	'counterparties.list': revolutbusinessSchemaEntry('counterparties.list'),
	'counterparties.listCountries': revolutbusinessSchemaEntry(
		'counterparties.listCountries',
	),
	'counterparties.updatePaymentMethod': revolutbusinessSchemaEntry(
		'counterparties.updatePaymentMethod',
	),
	'departments.create': revolutbusinessSchemaEntry('departments.create'),
	'departments.delete': revolutbusinessSchemaEntry('departments.delete'),
	'departments.get': revolutbusinessSchemaEntry('departments.get'),
	'departments.list': revolutbusinessSchemaEntry('departments.list'),
	'departments.update': revolutbusinessSchemaEntry('departments.update'),
	'exchange.convert': revolutbusinessSchemaEntry('exchange.convert'),
	'exchange.getRate': revolutbusinessSchemaEntry('exchange.getRate'),
	'exchange.listReasons': revolutbusinessSchemaEntry('exchange.listReasons'),
	'expenses.get': revolutbusinessSchemaEntry('expenses.get'),
	'expenses.list': revolutbusinessSchemaEntry('expenses.list'),
	'labelGroups.create': revolutbusinessSchemaEntry('labelGroups.create'),
	'labelGroups.delete': revolutbusinessSchemaEntry('labelGroups.delete'),
	'labelGroups.get': revolutbusinessSchemaEntry('labelGroups.get'),
	'labelGroups.list': revolutbusinessSchemaEntry('labelGroups.list'),
	'labelGroups.update': revolutbusinessSchemaEntry('labelGroups.update'),
	'labels.create': revolutbusinessSchemaEntry('labels.create'),
	'labels.delete': revolutbusinessSchemaEntry('labels.delete'),
	'labels.list': revolutbusinessSchemaEntry('labels.list'),
	'labels.update': revolutbusinessSchemaEntry('labels.update'),
	'paymentDrafts.addPayment': revolutbusinessSchemaEntry(
		'paymentDrafts.addPayment',
	),
	'paymentDrafts.create': revolutbusinessSchemaEntry('paymentDrafts.create'),
	'paymentDrafts.delete': revolutbusinessSchemaEntry('paymentDrafts.delete'),
	'paymentDrafts.deletePayment': revolutbusinessSchemaEntry(
		'paymentDrafts.deletePayment',
	),
	'paymentDrafts.get': revolutbusinessSchemaEntry('paymentDrafts.get'),
	'paymentDrafts.list': revolutbusinessSchemaEntry('paymentDrafts.list'),
	'paymentDrafts.update': revolutbusinessSchemaEntry('paymentDrafts.update'),
	'paymentDrafts.updatePayment': revolutbusinessSchemaEntry(
		'paymentDrafts.updatePayment',
	),
	'payments.create': revolutbusinessSchemaEntry('payments.create'),
	'payments.getQuote': revolutbusinessSchemaEntry('payments.getQuote'),
	'payments.getRequirements': revolutbusinessSchemaEntry(
		'payments.getRequirements',
	),
	'payoutLinks.cancel': revolutbusinessSchemaEntry('payoutLinks.cancel'),
	'payoutLinks.create': revolutbusinessSchemaEntry('payoutLinks.create'),
	'payoutLinks.get': revolutbusinessSchemaEntry('payoutLinks.get'),
	'payoutLinks.list': revolutbusinessSchemaEntry('payoutLinks.list'),
	'roles.list': revolutbusinessSchemaEntry('roles.list'),
	'sandbox.topUp': revolutbusinessSchemaEntry('sandbox.topUp'),
	'sandbox.updateTransfer': revolutbusinessSchemaEntry(
		'sandbox.updateTransfer',
	),
	'suppliers.archive': revolutbusinessSchemaEntry('suppliers.archive'),
	'suppliers.create': revolutbusinessSchemaEntry('suppliers.create'),
	'suppliers.get': revolutbusinessSchemaEntry('suppliers.get'),
	'suppliers.getConfiguration': revolutbusinessSchemaEntry(
		'suppliers.getConfiguration',
	),
	'suppliers.list': revolutbusinessSchemaEntry('suppliers.list'),
	'suppliers.replaceRecipients': revolutbusinessSchemaEntry(
		'suppliers.replaceRecipients',
	),
	'suppliers.search': revolutbusinessSchemaEntry('suppliers.search'),
	'suppliers.update': revolutbusinessSchemaEntry('suppliers.update'),
	'taxRates.create': revolutbusinessSchemaEntry('taxRates.create'),
	'taxRates.delete': revolutbusinessSchemaEntry('taxRates.delete'),
	'taxRates.get': revolutbusinessSchemaEntry('taxRates.get'),
	'taxRates.list': revolutbusinessSchemaEntry('taxRates.list'),
	'taxRates.update': revolutbusinessSchemaEntry('taxRates.update'),
	'teamMembers.assignDepartment': revolutbusinessSchemaEntry(
		'teamMembers.assignDepartment',
	),
	'teamMembers.assignManager': revolutbusinessSchemaEntry(
		'teamMembers.assignManager',
	),
	'teamMembers.delete': revolutbusinessSchemaEntry('teamMembers.delete'),
	'teamMembers.get': revolutbusinessSchemaEntry('teamMembers.get'),
	'teamMembers.invite': revolutbusinessSchemaEntry('teamMembers.invite'),
	'teamMembers.list': revolutbusinessSchemaEntry('teamMembers.list'),
	'teamMembers.suspend': revolutbusinessSchemaEntry('teamMembers.suspend'),
	'teamMembers.unassignDepartment': revolutbusinessSchemaEntry(
		'teamMembers.unassignDepartment',
	),
	'teamMembers.unassignManager': revolutbusinessSchemaEntry(
		'teamMembers.unassignManager',
	),
	'teamMembers.unsuspend': revolutbusinessSchemaEntry('teamMembers.unsuspend'),
	'teamMembers.updateRole': revolutbusinessSchemaEntry(
		'teamMembers.updateRole',
	),
	'transactions.get': revolutbusinessSchemaEntry('transactions.get'),
	'transactions.list': revolutbusinessSchemaEntry('transactions.list'),
	'transfers.create': revolutbusinessSchemaEntry('transfers.create'),
	'transfers.listReasons': revolutbusinessSchemaEntry('transfers.listReasons'),
	'webhooks.create': revolutbusinessSchemaEntry('webhooks.create'),
	'webhooks.delete': revolutbusinessSchemaEntry('webhooks.delete'),
	'webhooks.get': revolutbusinessSchemaEntry('webhooks.get'),
	'webhooks.list': revolutbusinessSchemaEntry('webhooks.list'),
	'webhooks.listFailedEvents': revolutbusinessSchemaEntry(
		'webhooks.listFailedEvents',
	),
	'webhooks.rotateSecret': revolutbusinessSchemaEntry('webhooks.rotateSecret'),
	'webhooks.update': revolutbusinessSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<
	typeof revolutbusinessEndpointsNested
>;

export const revolutbusinessEndpointMeta = {
	'accountNames.validate': {
		riskLevel: 'destructive',
		description:
			"Validate a counterparty's account name against their account details when adding a counterparty (https://developer.revolut.com/docs/api/business#add-counterparty) or making a transfer (https://developer.revolut.com/docs/api/business#create-payment) to a new or existing counterparty. The CoP check is not a complete fraud-prevention tool, and it does not guarantee the person is who they claim to be. It only confirms that the name and account details your provide match the bank's records. Even if the counterparty's details match, you should still exercise due caution when transferring funds. - This feature is only available to businesses in the supported regions (https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services). Additionally, to get access to CoP in the UK, eligible businesses must contact [Revolut API Support](mailto:api-requests@revolut.com). - In Sandbox, this feature is only available for testing. While incomplete or invalid requests will return production-like error responses, complete and valid requests in Sandbox do not undergo real validation and will always return `cannot_be_checked`. The validation relies on different underlying services, depending on the recipient's payment scheme (region and currency). These factors determine which fields you must provide and what response you get. - For examples, refer to the request body samples. - For more information, see the guides: Validate an account name (CoP/VoP) (https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee).",
	},
	'accountingCategories.create': {
		riskLevel: 'write',
		description:
			'Add a new accounting category to the list of accounting categories that can be assigned to your financial records, such as expenses. This operation is not supported for externally managed accounting categories (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories#externally-managed-settings). For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage accounting categories (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).',
	},
	'accountingCategories.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a specific accounting category, based on its ID. This operation is not supported for externally managed accounting categories (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories#externally-managed-settings). Once the accounting category is deleted, it will not be returned by the API or in the Revolut Business app, and: - You will not be able to assign it to new financial records (e.g. expenses). - Existing records assigned to this category that have not been completed will be marked as invalid, and you'll need to reassign them to another category. - Completed records will not be affected by the change. A successful response does not get any content in return. For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage accounting categories (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).",
	},
	'accountingCategories.get': {
		riskLevel: 'read',
		description:
			'Get the details of a specific accounting category based on its ID. The details include the accounting category name, code, and default tax rate, as well as when the accounting category was added to your settings, and when it was last updated. For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage accounting categories (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).',
	},
	'accountingCategories.list': {
		riskLevel: 'read',
		description:
			"Get available accounting categories based on the provided query criteria. The API returns a maximum of 500 accounting categories per request. The default page size is 100. The accounting categories are sorted by the `created_at` date in reverse chronological order, and they're paginated. The page size, that is, the maximum number of accounting categories returned per page is specified by the `limit` parameter. - If the number of results exceeds the page size, the response also returns a cursor for the next page under `next_page_token`. To get the next page of results, make a new request using that `next_page_token` value in `page_token`. - If the number of results is smaller than the page size, `next_page_token` is not returned. For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage accounting categories (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).",
	},
	'accountingCategories.update': {
		riskLevel: 'write',
		description:
			'Update settings for a specific accounting category, based on its ID. This operation is not supported for externally managed accounting categories (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories#externally-managed-settings). For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage accounting categories (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).',
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Get the information about one of your accounts. Specify the account by its ID. For more information, see the guides: Get your account details (https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/manage-your-accounts).',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'Get a list of all your accounts. For more information, see the guides: Get your account details (https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/manage-your-accounts).',
	},
	'analytics.searchCashflow': {
		riskLevel: 'read',
		description:
			'Get business cashflow over the requested period as income and spending time series, together with the period totals. The results can be filtered by accounts. The Analytics endpoints are read-only. The search requests are safe to retry and do not require an `Idempotency-Key`. For more information, see the guide: Analytics (https://developer.revolut.com/docs/guides/manage-accounts/analytics).',
	},
	'analytics.searchIncome': {
		riskLevel: 'read',
		description:
			'Get business income as a time series over the requested period. The results can be filtered. See the request body for the full list of filters. The Analytics endpoints are read-only. The search requests are safe to retry and do not require an `Idempotency-Key`. For more information, see the guide: Analytics (https://developer.revolut.com/docs/guides/manage-accounts/analytics).',
	},
	'analytics.searchIncomeBreakdown': {
		riskLevel: 'read',
		description:
			"Get business income over the requested period grouped by transaction type or currency. Totals are converted to the business's base currency. The results can be filtered and are paginated. See the request body for the full list of filters. The Analytics endpoints are read-only. The search requests are safe to retry and do not require an `Idempotency-Key`. For more information, see the guide: Analytics (https://developer.revolut.com/docs/guides/manage-accounts/analytics).",
	},
	'analytics.searchSpending': {
		riskLevel: 'read',
		description:
			'Get business spending as a time series over the requested period. The results can be filtered. See the request body for the full list of filters. The Analytics endpoints are read-only. The search requests are safe to retry and do not require an `Idempotency-Key`. For more information, see the guide: Analytics (https://developer.revolut.com/docs/guides/manage-accounts/analytics).',
	},
	'analytics.searchSpendingBreakdown': {
		riskLevel: 'read',
		description:
			"Get business spending over the requested period grouped by a dimension of your choice: transaction type, merchant category, merchant country, merchant group, team member, currency, or spend program. Totals are in the business's base currency. The results can be filtered and are paginated. See the request body for the full list of filters. The Analytics endpoints are read-only. The search requests are safe to retry and do not require an `Idempotency-Key`. For more information, see the guide: Analytics (https://developer.revolut.com/docs/guides/manage-accounts/analytics).",
	},
	'analytics.searchTotalWealth': {
		riskLevel: 'read',
		description:
			'Get the total wealth of the business as a time series over the requested period. The response always contains daily data points. Can be filtered by asset type. The Analytics endpoints are read-only. The search requests are safe to retry and do not require an `Idempotency-Key`. For more information, see the guide: Analytics (https://developer.revolut.com/docs/guides/manage-accounts/analytics).',
	},
	'analytics.searchTotalWealthBreakdown': {
		riskLevel: 'read',
		description:
			'Get the total wealth of the business grouped by asset type (e.g. cash, savings deposits, savings money market funds, merchant, or crypto) or asset group (e.g. cash, treasury, or merchant). The Analytics endpoints are read-only. The search requests are safe to retry and do not require an `Idempotency-Key`. For more information, see the guide: Analytics (https://developer.revolut.com/docs/guides/manage-accounts/analytics).',
	},
	'cardInvitations.cancel': {
		riskLevel: 'destructive',
		description:
			"Cancel a specific card invitation, based on its ID. To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). You can cancel successfully created invitations that have not been claimed yet (`state=created`). Once the card invitation is cancelled, it cannot be claimed or reactivated. A successful response does not get any content in return. For more information, see the guides: Manage card invitations (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).",
	},
	'cardInvitations.create': {
		riskLevel: 'destructive',
		description:
			"Create an invitation for a virtual team member card (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) for a new, not-yet-onboarded team member. When the team member completes onboarding before the invitation's expiry date, the invitation will automatically be claimed, and the card will then be issued for the team member immediately. To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). For more information, see the guides: Manage card invitations (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).",
	},
	'cardInvitations.get': {
		riskLevel: 'read',
		description:
			"Get the details of a specific card invitation, based on its ID. To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). For more information, see the guides: Manage card invitations (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).",
	},
	'cardInvitations.list': {
		riskLevel: 'read',
		description:
			"Get the list of all card invitations in your organisation. The results are paginated and sorted by the `created_at` date in reverse chronological order. To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). For more information, see the guides: Manage card invitations (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).",
	},
	'cardInvitations.update': {
		riskLevel: 'destructive',
		description:
			"Update settings for a specific card invitation, based on its ID. You can update successfully created invitations that have not been claimed yet (`state=created`). To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). For more information, see the guides: Manage card invitations (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).",
	},
	'cards.create': {
		riskLevel: 'destructive',
		description:
			"Create a new team member card (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards), company card (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards), or auto-issued card (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards). When using the API, you can create only virtual cards. To create a physical card, use the Revolut Business app (https://business.revolut.com). To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). For more information, see the guides: Manage cards (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).",
	},
	'cards.delete': {
		riskLevel: 'destructive',
		description:
			"Terminate a specific card, based on its ID. Once the card is terminated, its state changes to `terminated`. Terminated cards are not returned when listing cards, but you can still retrieve a terminated card by its ID using the `GET /cards/{card_id}` endpoint (https://developer.revolut.com/docs/api/business#get-card). A successful response does not get any content in return. To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). For more information, see the guides: Manage cards (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).",
	},
	'cards.freeze': {
		riskLevel: 'destructive',
		description:
			"Freeze a card to make it temporarily unavailable for spending. You can only freeze a card that is in the state `active`. A successful freeze changes the card's state to `frozen`, and no content is returned in the response. To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). For more information, see the guides: Manage cards (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).",
	},
	'cards.get': {
		riskLevel: 'read',
		description:
			"Get the details of a specific card, based on its ID. To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). For more information, see the guides: Manage cards (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).",
	},
	'cards.list': {
		riskLevel: 'read',
		description:
			"Get the list of all cards in your organisation. The results are paginated and sorted by the `created_at` date in reverse chronological order. Terminated cards are not included in the list. To check the status of a specific terminated card, retrieve it by its ID (https://developer.revolut.com/docs/api/business#get-card). To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). For more information, see the guides: Manage cards (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).",
	},
	'cards.lock': {
		riskLevel: 'destructive',
		description:
			"Apply an admin lock to a card to make it temporarily unavailable for spending. A successful lock changes the card's state to `locked`, and no content is returned in the response. To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). For more information, see the guides: Manage cards (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).",
	},
	'cards.replaceContacts': {
		riskLevel: 'destructive',
		description:
			"Update the list of card contacts (`contact_ids`) for a company card (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards). To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). You can only update cards with existing contacts. If a card does not have any contacts assigned, this operation is not allowed. On success, the updated list of contacts is returned. This operation overrides the existing contacts. This means that it removes the current list completely, and replaces it with the new one provided in this request. If you want to add new contacts for the card instead of replacing the existing ones, make sure that you fetch (https://developer.revolut.com/docs/api/business#get-card) the existing contacts first, and include them in your request. For more information, see the guides: Manage cards (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).",
	},
	'cards.replaceReferences': {
		riskLevel: 'destructive',
		description:
			"Update the list of references (`references`) (https://developer.revolut.com/docs/api/business#get-card#response) for a company (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or auto-issued card (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards). To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). References can be amended up to 10 times. Reference names must be unique. References are only supported for cards owned by the business (i.e. company (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or auto-issued cards (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)). They can't be added to team member cards (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). The references recorded on a transaction are those assigned to the card at the time the transaction took place. If the references are amended, they will only be applied to future transactions. Existing transaction are not affected. On success, the updated list of references is returned. This operation overrides the existing references. This means that it removes the current list completely, and replaces it with the new one provided in this request. If you want to add references to the card instead of replacing the existing ones, make sure that you fetch (https://developer.revolut.com/docs/api/business#get-card) the existing references first, and include them in your request. To delete existing references without adding new ones, simply provide an empty list. For more information, see the guides: Manage cards (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).",
	},
	'cards.unfreeze': {
		riskLevel: 'destructive',
		description:
			"Unfreeze a card to re-enable spending for that card. You can only unfreeze a card that is in the state `frozen`. A successful unfreeze changes the card's state back to `active`, and no content is returned in the response. To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). For more information, see the guides: Manage cards (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).",
	},
	'cards.unlock': {
		riskLevel: 'destructive',
		description:
			"Unlock a card locked with an admin lock or spending period settings to make it available for spending again. To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). If a card has a `spending_period` set and is locked due to being outside of that period, unlocking the card removes this spending period completely, including the end date. If you want to unlock such a card but keep its spending period end date: 1. Fetch (https://developer.revolut.com/docs/api/business#get-card) the card's details. 2. Save the `spending_period.end_date` and `spending_period.end_date_action` settings. 3. Unlock (https://developer.revolut.com/docs/api/business#unlock-card) the card. 4. Update (https://developer.revolut.com/docs/api/business#update-card) the card's `spending_period` by re-adding the saved settings. If both start and end dates for the spending period are provided, and the card is locked due to those dates, to unlock such a card, update (https://developer.revolut.com/docs/api/business#update-card) its `spending_period` settings instead. A successful unlock changes the card's state to `active`, and no content is returned in the response. For more information, see the guides: Manage cards (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).",
	},
	'cards.update': {
		riskLevel: 'destructive',
		description:
			"Update settings for a specific card, based on its ID. To increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com). For more information, see the guides: Manage cards (https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).",
	},
	'counterparties.create': {
		riskLevel: 'destructive',
		description:
			"Create a new counterparty to transact with. ### Revtags in Sandbox In the Sandbox environment, you cannot add real people and businesses as Revolut counterparties. To help you simulate adding counterparties using Revtag, we created some test accounts of profile type `personal` that you can use. <details id='test-accounts-for-sandbox'> <summary> <b>Test accounts for Sandbox</b> </summary> To add a counterparty via Revtag, use one of these pairs for the `name` and `revtag` fields respectively: - `Test User 1` & `john1pvki` - `Test User 2` & `john2pvki` - ... - `Test User 9` & `john9pvki` </details> ### Address field recommendations Some payment rails may have stricter requirements regarding the `address` field – for example, by also requiring the `region` field. This is why we recommend that you use all available address fields (including `street_line1`, `region` and `city`) when creating a counterparty. This significantly reduces the risk of any disruption to payments made via the API. ### Multiple counterparties with the same details You cannot create multiple counterparties with the same Revtag. This restriction does not apply to other details. For example: - Revtag: If you've already added `johnsmith` as a Revolut counterparty, you can't add another counterparty with the `johnsmith` Revtag. If you try to do so, you'll get an error. - Other details: If you've added John Smith as an individual UK counterparty using GBP with `sort_code=54-01-05` and `account_no=12345678`, you can still use the same details to create another counterparty. ### Counterparty name When creating a counterparty, ensure that you use the correct field to define the counterparty's name. <table> <thead> <tr> <th rowSpan=\"2\"> Counterparty type</th> <th colSpan=\"2\">Name field to use when added with:</th> </tr> <tr> <th>Revtag</th> <th>Other details</th> </tr> </thead> <tbody> <tr> <th>Individual</th> <td><code>name</code> (string)</td> <td><code>individual_name</code> (<b>object</b> with string subfields for first and last name)</td> </tr> <tr> <th>Company</th> <td><code>name</code> (string)</td> <td><code>company_name</code> (string)</td> </tr> </tbody> </table> --- For more information, see the guides: Create a counterparty (https://developer.revolut.com/docs/guides/manage-accounts/counterparties/create-a-counterparty).",
	},
	'counterparties.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a counterparty with the given ID. When a counterparty is deleted, you cannot make any payments to the counterparty.',
	},
	'counterparties.get': {
		riskLevel: 'read',
		description: 'Get the information about a specific counterparty by ID.',
	},
	'counterparties.getRequirements': {
		riskLevel: 'read',
		description:
			"Retrieve the list of conditionally required or applicable fields for creating a counterparty together with their constraints. This feature is not available in Sandbox. When creating a counterparty via the Create a counterparty endpoint (https://developer.revolut.com/docs/api/business#add-counterparty), certain fields (such as `first_name`, `last_name`, `company_name`, `tax_id`, `route`, or `account_type`) become required depending on the counterparty's bank country, currency, and profile type. This read-only endpoint allows you to discover these contextual fields dynamically, along with their validation rules and available options. Only the fields relevant to the specific context are returned. The input parameters (`country`, `currency`, and `recipient_type`) are intentionally excluded from the response. For more details, see the guide: Check counterparty field requirements section in Create a counterparty (https://developer.revolut.com/docs/guides/manage-accounts/counterparties/create-a-counterparty#check-counterparty-field-requirements).",
	},
	'counterparties.list': {
		riskLevel: 'read',
		description:
			'Get all the counterparties that you have created, or use the query parameters to filter the results. The counterparties are sorted by the `created_at` date in reverse chronological order. The returned counterparties are paginated. The maximum number of counterparties returned per page is specified by the `limit` parameter. To get to the next page, make a new request and use the `created_at` date of the last counterparty returned in the previous response. For more information, see the guides: Retrieve counterparties (https://developer.revolut.com/docs/guides/manage-accounts/counterparties/retrieve-counterparties).',
	},
	'counterparties.listCountries': {
		riskLevel: 'read',
		description:
			'Retrieve all supported bank countries and their available currencies for counterparty creation. This feature is not available in Sandbox. Use this endpoint to discover which country and currency combinations are supported before checking field requirements with the Check counterparty field requirements endpoint (https://developer.revolut.com/docs/api/business#get-counterparty-requirements). For more details, see the guide: Check supported counterparty countries and currencies section in Create a counterparty (https://developer.revolut.com/docs/guides/manage-accounts/counterparties/create-a-counterparty#check-supported-counterparty-countries-and-currencies).',
	},
	'counterparties.updatePaymentMethod': {
		riskLevel: 'destructive',
		description:
			"Update the address of a counterparty's payment method. A payment method is an individual account or card linked to a counterparty. When you retrieve a counterparty (https://developer.revolut.com/docs/api/business#get-counterparty), the response includes an `accounts` array and a `cards` array — each entry in these arrays is a payment method with its own `id`. As only bank account payment methods have an address, you can use this endpoint to update the address of a counterparty's bank account. To get the `payment_method_id` for the bank account, retrieve the counterparty (https://developer.revolut.com/docs/api/business#get-counterparty) and use the `id` from the `accounts` array in the response. You must provide the full address object — all required address fields must be present in the request. Omitted optional fields will retain their existing values. For more information, see the guide: Update a counterparty's payment method (https://developer.revolut.com/docs/guides/manage-accounts/counterparties/update-counterparty-payment-method).",
	},
	'departments.create': {
		riskLevel: 'write',
		description:
			'Create a new department in your business. For more information, see the guides: Manage departments (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).',
	},
	'departments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a specific department from your business. Deleting a department does not delete the team members assigned to it. The department assignment is simply removed from the team members. For more information, see the guides: Manage departments (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).',
	},
	'departments.get': {
		riskLevel: 'read',
		description:
			'Get details of a specific department by its ID. For more information, see the guides: Manage departments (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).',
	},
	'departments.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of all departments in your business. For more information, see the guides: Manage departments (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).',
	},
	'departments.update': {
		riskLevel: 'write',
		description:
			'Update the name of a specific department. For more information, see the guides: Manage departments (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).',
	},
	'exchange.convert': {
		riskLevel: 'destructive',
		description:
			'Exchange money using one of these methods: - Sell currency: You know the amount of currency to sell. For example, you want to exchange 135.5 USD to some EUR. Specify the amount in the `from` object. - Buy currency: You know the amount of currency to buy. For example, you want to exchange some USD to 200 EUR. Specify the amount in the `to` object. You must specify the `amount` field only once, either in the `from` object or in the `to` object. You can check the currencies supported in Production (https://help.revolut.com/business/help/receiving-payments/currency-exchanges/which-currencies-can-i-exchange-and-keep-in-my-account/) in the Revolut Help Centre. Some of these currencies might not be available in Sandbox. For more information, see the guides: Exchange money (https://developer.revolut.com/docs/guides/manage-accounts/exchange-money).',
	},
	'exchange.getRate': {
		riskLevel: 'read',
		description:
			'Get the sell exchange rate between two currencies. You can check the currencies supported in Production (https://help.revolut.com/business/help/receiving-payments/currency-exchanges/which-currencies-can-i-exchange-and-keep-in-my-account/) in the Revolut Help Centre. Some of these currencies might not be available in Sandbox. For more information, see the guides: Exchange money (https://developer.revolut.com/docs/guides/manage-accounts/exchange-money).',
	},
	'exchange.listReasons': {
		riskLevel: 'read',
		description:
			'Depending on the country and the amount of funds to be exchanged, you might be required to provide an exchange reason. With this endpoint, you can retrieve all exchange reasons available to your business account. After you retrieve the results, use the appropriate reason code in the `exchange_reason_code` field when exchanging money (https://developer.revolut.com/docs/api/business#exchange-money) or making a payment (https://developer.revolut.com/docs/api/business#create-payment) that involves foreign currency exchange.',
	},
	'expenses.get': {
		riskLevel: 'read',
		description:
			'Get the information about a specific expense by ID. The data enriched by the user, for example, VAT and cost centre, is returned under `splits[].tax_rate` and `splits[].labels`, respectively. This feature is not available in Sandbox. For more information, see the guides: Retrieve expenses and receipts (https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses).',
	},
	'expenses.list': {
		riskLevel: 'read',
		description:
			"Get all your expenses, or use the query parameters to filter the results. The expenses are sorted by the `expense_date` value in reverse chronological order, and they're paginated. The maximum number of expenses returned per page is specified by the `count` parameter. To get the next page of results, make a new request and use the `expense_date` value from the last item of the previous page as the value for the `to` parameter. The data enriched by the user, for example, VAT and cost centre, is returned under `splits[].tax_rate` and `splits[].labels`, respectively. - The API returns a maximum of 500 expenses per request. - This feature is not available in Sandbox. For more information, see the guides: Retrieve expenses and receipts (https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses).",
	},
	'labelGroups.create': {
		riskLevel: 'write',
		description:
			'Add a new group of labels that can be applied to your financial records, such as expenses. - This operation is not supported for externally managed label groups (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings). - You can have up to 5 label groups at a time per business. For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage labels and label groups (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).',
	},
	'labelGroups.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a specific label group, based on its ID. This operation is not supported for externally managed label groups (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings). Once the label group is deleted, it will not be returned by the API or in the Revolut Business app, and: - You will not be able to apply labels from the group to new financial records (e.g. expenses). - Existing records that have not been completed and that contain labels from this group will be marked as invalid, and you'll need to update them to use different labels. - Completed records will not be affected by the change. A successful response does not get any content in return. For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage labels and label groups (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).",
	},
	'labelGroups.get': {
		riskLevel: 'read',
		description:
			'Get the details of a specific label group based on the label group ID. The details include the label group name, as well as when the label group was added to your settings, and when it was last updated. For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage labels and label groups (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).',
	},
	'labelGroups.list': {
		riskLevel: 'read',
		description:
			"Get available label groups based on the provided query criteria. The label groups are sorted by the `created_at` date in reverse chronological order, and they're paginated. For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage labels and label groups (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).",
	},
	'labelGroups.update': {
		riskLevel: 'write',
		description:
			'Update the name for a specific label group, based on its ID. This operation is not supported for externally managed label groups (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings). For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage labels and label groups (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).',
	},
	'labels.create': {
		riskLevel: 'write',
		description:
			'Add a new label to a label group. This operation is not supported for externally managed labels (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings). The labels are used for accounting and can be applied to your financial records, such as expenses. For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage labels and label groups (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).',
	},
	'labels.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a specific label, based on the IDs of the label and its label group. This operation is not supported for externally managed labels (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings). Once the label is deleted, it will not be returned by the API or in the Revolut Business app, and: - You will not be able to apply it to new financial records (e.g. expenses). - Existing records with this label that have not been completed will be marked as invalid, and you'll need to update them to use a different label. - Completed records will not be affected by the change. A successful response does not get any content in return. For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage labels and label groups (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).",
	},
	'labels.list': {
		riskLevel: 'read',
		description:
			"Get labels from a specific label group based on the provided query criteria. The API returns a maximum of 500 labels per request. The default page size is 100. The labels are sorted by the `created_at` date in reverse chronological order, and they're paginated. The page size, that is, the maximum number of labels returned per page is specified by the `limit` parameter. - If the number of results exceeds the page size, the response also returns a cursor for the next page under `next_page_token`. To get the next page of results, make a new request using that `next_page_token` value in `page_token`. - If the number of results is smaller than the page size, `next_page_token` is not returned. For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage labels and label groups (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).",
	},
	'labels.update': {
		riskLevel: 'write',
		description:
			'Update the name for a specific label, based on the IDs of the label and its label group. This operation is not supported for [externally managed labels]/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups(#externally-managed-settings). For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage labels and label groups (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).',
	},
	'paymentDrafts.addPayment': {
		riskLevel: 'destructive',
		description:
			'Add a new payment to an existing payment draft. You can add payments to drafts created with the API or via the Revolut Business app. The payment uses the same shape as the payments in the create payment draft request. For more information, see the guides: Payment drafts (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).',
	},
	'paymentDrafts.create': {
		riskLevel: 'destructive',
		description:
			"Create a payment draft. When you create a payment draft, it stays a draft until you send it for processing as payment (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#send-drafts-for-processing) in the Revolut Business app (https://business.revolut.com/). Until then, you can delete (https://developer.revolut.com/docs/api/business#delete-payment-draft) the draft if you no longer wish to proceed with it. If you or the payment you're making is subject to an approval process (https://help.revolut.com/business/help/managing-my-business/users-and-employees/how-can-i-set-payment-approval-rules/), when you send the draft for processing, the payment goes into the `Pending review` state. Before it can be processed, the business owner, administrator, or another team member designated as an approver must approve it in the Revolut Business app. For more information on use cases and other details, see the guides: Payment drafts (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).",
	},
	'paymentDrafts.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a payment draft with the given ID. You can delete a payment draft only if it hasn't been sent for processing (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#send-drafts-for-processing). For more information, see the guides: Payment drafts (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).",
	},
	'paymentDrafts.deletePayment': {
		riskLevel: 'destructive',
		description:
			'Delete a single payment from a payment draft. Other payments in the draft are unaffected. You can delete payments from drafts created with the API or via the Revolut Business app. For more information, see the guides: Payment drafts (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).',
	},
	'paymentDrafts.get': {
		riskLevel: 'read',
		description:
			'Get the information about a specific payment draft by ID. Returns drafts created with the API or via the Revolut Business app (https://business.revolut.com/). The response lists the details of the payment(s) included in the draft, as well as the draft details. For more information, see the guides: Payment drafts (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).',
	},
	'paymentDrafts.list': {
		riskLevel: 'read',
		description:
			"Get the list of payment drafts that haven't been sent for processing (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#send-drafts-for-processing). By default, only payment drafts created with the API (including Draft payment (https://developer.revolut.com/docs/api/open-banking#tag-draft-payment) endpoints) are returned. To retrieve drafts from other sources, use the `source` parameter. The response lists the drafts with their details, such as the number of payments included in the draft, but not the payment details. For more information, see the guides: Payment drafts (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).",
	},
	'paymentDrafts.update': {
		riskLevel: 'destructive',
		description:
			'Update the metadata of a payment draft (`title` and/or `schedule_for`). - You can update drafts created with the API or via the Revolut Business app. - The `schedule_for` date must be in the future. All fields are optional — omitting a field leaves it unchanged. For more information, see the guides: Payment drafts (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).',
	},
	'paymentDrafts.updatePayment': {
		riskLevel: 'destructive',
		description:
			'Update the fields of a single payment within a payment draft. You can update payments in drafts created with the API or via the Revolut Business app. All fields are optional — omit what should not change. Other payments in the draft are unaffected. For more information, see the guides: Payment drafts (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).',
	},
	'payments.create': {
		riskLevel: 'destructive',
		description:
			'Make a payment to a counterparty. You can choose either a bank transfer or a card transfer. The resulting transaction has the type `transfer`. If you make the payment to another Revolut account, either business or personal, the transaction is executed instantly. If the counterparty has multiple payment methods available, for example, 2 accounts, or 1 account and 1 card, you must specify the account or card to which you want to transfer the money (`receiver.account_id` or `receiver.card_id` respectively). For more details, see the guides: Send money via bank transfer (https://developer.revolut.com/docs/guides/manage-accounts/transfers/bank-transfers) and Card transfers (https://developer.revolut.com/docs/guides/manage-accounts/transfers/card-transfers).',
	},
	'payments.getQuote': {
		riskLevel: 'read',
		description:
			'Get a non-binding estimate of fees, the exchange rate, and the expected delivery time for a potential transfer (https://developer.revolut.com/docs/api/business#create-payment). No money is moved and no resource is created. The request mirrors the `/pay` endpoint (https://developer.revolut.com/docs/api/business#create-payment) that is used to initiate a transfer, but it excludes irrelevant fields that do not affect pricing or delivery time, such as the request ID or reference. If the counterparty has multiple payment methods available, for example, 2 accounts, or 1 account and 1 card, you must specify the account or card to which you want to transfer the money (`receiver.account_id` or `receiver.card_id` respectively). Note that in a single request, you can specify either an account or a card, but not both. In Sandbox, this feature is only available for testing. While incomplete or invalid requests will return production-like error responses, complete and valid requests in Sandbox do not return real values and `estimated_arrival` will always return `instant`. For more details, see the guides: Check costs and delivery time before paying section in Bank transfers (https://developer.revolut.com/docs/guides/manage-accounts/transfers/bank-transfers#check-costs-and-delivery-time-before-paying) or Card transfers (https://developer.revolut.com/docs/guides/manage-accounts/transfers/card-transfers#check-costs-and-delivery-time-before-paying).',
	},
	'payments.getRequirements': {
		riskLevel: 'read',
		description:
			'Retrieve the list of conditionally required or applicable fields for a specific transfer destination together with their constraints. This feature is not available in Sandbox. When creating a payment via the `/pay` endpoint (https://developer.revolut.com/docs/api/business#create-payment), certain fields (such as `transfer_reason_code`, `charge_bearer`, or `exchange_reason_code`) become required or applicable depending on the source account, destination corridor, and business profile. This read-only endpoint allows you to discover these contextual fields dynamically, along with their validation rules and available options. A destination corridor is a specific combination of bank country and currency representing a supported payment destination (e.g. GBP to GB, USD to US). Only the fields relevant to the specific context are returned. Universally required fields (such as `amount`, `account_id`, `receiver`, and `request_id`) are always required and are intentionally excluded from this response. For more details, see the guides: Check transfer field requirements section in Bank transfers (https://developer.revolut.com/docs/guides/manage-accounts/transfers/bank-transfers#check-transfer-field-requirements) or Card transfers (https://developer.revolut.com/docs/guides/manage-accounts/transfers/card-transfers#check-transfer-field-requirements).',
	},
	'payoutLinks.cancel': {
		riskLevel: 'destructive',
		description:
			"Cancel a payout link. You can only cancel a link that hasn't been claimed yet. A successful request does not get any content in response. This feature is available in the UK, the EEA, AU, and SG. For more information, see the guides: Send money via payout link (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).",
	},
	'payoutLinks.create': {
		riskLevel: 'destructive',
		description:
			"Create a payout link to send money even when you don't have the full banking details of the counterparty. After you have created the link, send it to the recipient so that they can claim the payment. This feature is available in the UK, the EEA, AU, and SG. For more information, see the guides: Send money via payout link (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).",
	},
	'payoutLinks.get': {
		riskLevel: 'destructive',
		description:
			'Get the information about a specific link by its ID. This feature is available in the UK, the EEA, AU, and SG. For more information, see the guides: Send money via payout link (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).',
	},
	'payoutLinks.list': {
		riskLevel: 'destructive',
		description:
			'Get all the links that you have created, or use the query parameters to filter the results. The links are sorted by the `created_at` date in reverse chronological order. The returned links are paginated. The maximum number of payout links returned per page is specified by the `limit` parameter. To get to the next page, make a new request and use the `created_at` date of the last payout link returned in the previous response. This feature is available in the UK, the EEA, AU, and SG. For more information, see the guides: Send money via payout link (https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).',
	},
	'roles.list': {
		riskLevel: 'read',
		description:
			'Get the list of roles for your business. The results are paginated and sorted by the `created_at` date in reverse chronological order. For more information, see the guides: Manage team members (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).',
	},
	'sandbox.topUp': {
		riskLevel: 'destructive',
		description:
			'Simulate a top-up of your account in the Sandbox environment. This is useful during testing, when you run out of money in your test account and need to add more. For more information, see the guides: Test your flows with simulations (Sandbox only) (https://developer.revolut.com/docs/guides/manage-accounts/api-usage-and-testing/test-flows-with-simulations).',
	},
	'sandbox.updateTransfer': {
		riskLevel: 'destructive',
		description:
			'Simulate a transfer state change in the Sandbox environment. For example, after you make a transfer in Sandbox, you can change its state to `completed`. The resulting state is final and cannot be changed. For more information, see the guides: Test your flows with simulations (Sandbox only) (https://developer.revolut.com/docs/guides/manage-accounts/api-usage-and-testing/test-flows-with-simulations).',
	},
	'suppliers.archive': {
		riskLevel: 'destructive',
		description:
			'Archive a supplier, based on its ID. Archiving is a soft delete: the supplier is archived, not deleted. Historical records that reference the supplier, such as bills, keep a snapshot of its details. Repeating the request for an already archived supplier returns a `404` error. Suppliers managed by a connected accounting integration, and suppliers with an export to the integration in progress, cannot be archived. A successful response does not get any content in return.',
	},
	'suppliers.create': {
		riskLevel: 'destructive',
		description:
			'Create a supplier for your business. Suppliers are the accounting suppliers that your bills (https://help.revolut.com/business/help/integrating-with-external-apps/introduction-to-billpay/) are matched against, including those synchronised from connected accounting integrations (BillPay). You must provide an `Idempotency-Key` header with each creation request. The key is stored and honoured for at least 24 hours; the retention period can be longer. - Each key can be used to create only one supplier. Reusing a previously used key returns a `409` error, regardless of the request payload. - Failed requests do not consume the key, so you can safely retry a failed request with the same key.',
	},
	'suppliers.get': {
		riskLevel: 'read',
		description:
			'Get the details of a specific supplier, based on its ID. Returns suppliers in `active` or `pending` state. Archived suppliers return a `404` error.',
	},
	'suppliers.getConfiguration': {
		riskLevel: 'read',
		description:
			'Get the supplier creation configuration for your business. The response tells you whether suppliers that you create must have a currency set (`currency_required`), and which currencies your business can use (`available_currencies`). A currency is required for some accounting integrations, such as NetSuite, QuickBooks Online, Zoho Books, and Visma eAccounting.',
	},
	'suppliers.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of suppliers for your business. The list includes suppliers in `active` and `pending` state. Results are sorted by the `created_at` date in reverse chronological order. Suppliers created at the same time are sorted by supplier ID in descending order. The list is paginated. The default page size is 100, and you can request up to 500 suppliers per page. - If the number of results exceeds the page size, the response also returns a cursor for the next page under `next_page_token`. To get the next page of results, make a new request using that `next_page_token` value in `page_token`. - If the number of results is smaller than the page size, `next_page_token` is not returned. You can narrow down the results by creation date with the `from` and `to` parameters. Both bounds are inclusive. Each supplier in the response is a simplified representation. To get the full details of a supplier, including the `creator`, retrieve the supplier by ID (https://developer.revolut.com/docs/api/business#get-supplier). To look up suppliers by recipient, provide all three recipient lookup parameters together: `counterparty_id`, `recipient_id`, and `recipient_type`. This lookup returns every supplier that is mapped to the recipient, including suppliers linked to the same recipient in different currencies. Each supplier appears once in the results, and normal pagination applies.',
	},
	'suppliers.replaceRecipients': {
		riskLevel: 'destructive',
		description:
			"Replace the complete recipient mapping set of a supplier, based on its ID. The request atomically replaces the supplier's existing recipient mappings with the provided set. - Send an empty `recipients` array to remove all mappings from the supplier. - Set `reassign` to `true` to move recipient mappings that conflict with the supplier's currency from another supplier to this one. The other supplier keeps its mappings in non-conflicting currencies. - A request can contain at most 100 recipients. Duplicate recipients are deduplicated. A successful response does not get any content in return.",
	},
	'suppliers.search': {
		riskLevel: 'read',
		description:
			'Search suppliers by name with a case-insensitive partial match. All matching suppliers are returned, including suppliers that are linked to the same recipient in different currencies. Each supplier in the response is a simplified representation. To get the full details of a supplier, including the `creator`, retrieve the supplier by ID (https://developer.revolut.com/docs/api/business#get-supplier). The supplier search is read-only. The search request is safe to retry and does not require an `Idempotency-Key`.',
	},
	'suppliers.update': {
		riskLevel: 'destructive',
		description:
			"Update a supplier, based on its ID. You can update only the supplier's `name` and `email`. The currency of a supplier cannot be changed. Updates apply to active suppliers only: pending, archived and deleted suppliers return a `404` error. To clear the manual email override, send an explicit `null` value for `email`. Omitting the field preserves the current override. The request uses JSON Merge Patch semantics. The `application/merge-patch+json` content type is recommended; `application/json` is also accepted. Suppliers managed by a connected accounting integration cannot be renamed. You can still update their email override, even when an export to the integration is in progress. A successful response does not get any content in return. Retrieve the supplier (https://developer.revolut.com/docs/api/business#get-supplier) to read its current details.",
	},
	'taxRates.create': {
		riskLevel: 'write',
		description:
			'Add a new tax rate to the list of tax rates that can be applied to your financial records, such as expenses. This operation is not supported for externally managed tax rates (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings). For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage tax rates (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).',
	},
	'taxRates.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a specific tax rate, based on its ID. This operation is not supported for externally managed tax rates (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings). Once the tax rate is deleted, it will not be returned by the API or in the Revolut Business app, and: - You will not be able to apply it to new financial records (e.g. expenses). - Existing records with this tax rate that have not been completed will be marked as invalid, and you'll need to update them to use a different tax rate. - Completed records will not be affected by the change. A successful response does not get any content in return. For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage tax rates (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).",
	},
	'taxRates.get': {
		riskLevel: 'read',
		description:
			'Get the details of a specific tax rate based on the tax rate ID. The details include the tax rate name and percentage, as well as when the tax rate was added to your settings, and when it was last updated. For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage tax rates (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).',
	},
	'taxRates.list': {
		riskLevel: 'read',
		description:
			"Get available tax rates based on the provided query criteria. The API returns a maximum of 500 tax rates per request. The default page size is 100. The tax rates are sorted by the `created_at` date in reverse chronological order, and they're paginated. The page size, that is, the maximum number of tax rates returned per page is specified by the `limit` parameter. - If the number of results exceeds the page size, the response also returns a cursor for the next page under `next_page_token`. To get the next page of results, make a new request using that `next_page_token` value in `page_token`. - If the number of results is smaller than the page size, `next_page_token` is not returned. For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage tax rates (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).",
	},
	'taxRates.update': {
		riskLevel: 'write',
		description:
			'Update settings for a specific tax rate, based on its ID. This operation is not supported for externally managed tax rates (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings). For more details, see the guides: Manage accounting settings (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and Manage tax rates (https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).',
	},
	'teamMembers.assignDepartment': {
		riskLevel: 'destructive',
		description:
			'Assign a department to a specific team member. For more information, see the guides: Manage team members (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members) and Manage departments (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).',
	},
	'teamMembers.assignManager': {
		riskLevel: 'destructive',
		description:
			'Assign a manager to a specific team member. For more information, see the guides: Manage team members (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).',
	},
	'teamMembers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a specific member of your team. This action does not delete the person’s Revolut Business user account – it only removes them from your team. They will lose access to your Revolut Business account and team but can still log in to Revolut Business. Their user account will remain linked to any other teams and accounts it’s associated with. For more information, see the guides: Manage team members (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).',
	},
	'teamMembers.get': {
		riskLevel: 'read',
		description:
			'Get information about a specific team member by their ID. For more information, see the guides: Manage team members (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).',
	},
	'teamMembers.invite': {
		riskLevel: 'destructive',
		description:
			'Invite a new member to your business account. When you invite a new team member to your business account, an invitation is sent to their email address that you provided in this request. To join your business account, the new team member has to accept this invitation. For more information, see the guides: Manage team members (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).',
	},
	'teamMembers.list': {
		riskLevel: 'read',
		description:
			'Get information about all the team members of your business. The results are paginated and sorted by the `created_at` date in reverse chronological order. For more information, see the guides: Manage team members (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).',
	},
	'teamMembers.suspend': {
		riskLevel: 'destructive',
		description:
			'Suspend a specific team member, preventing them from accessing the business. To restore access, use the Unsuspend a team member operation. You cannot suspend the business owner. For more information, see the guides: Manage team members (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).',
	},
	'teamMembers.unassignDepartment': {
		riskLevel: 'destructive',
		description:
			'Remove the department assignment from a specific team member. For more information, see the guides: Manage team members (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).',
	},
	'teamMembers.unassignManager': {
		riskLevel: 'destructive',
		description:
			'Remove the manager assignment from a specific team member. For more information, see the guides: Manage team members (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).',
	},
	'teamMembers.unsuspend': {
		riskLevel: 'destructive',
		description:
			'Unsuspend a suspended team member, restoring their access to the business. You cannot unsuspend the business owner (the owner cannot be suspended). For more information, see the guides: Manage team members (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).',
	},
	'teamMembers.updateRole': {
		riskLevel: 'destructive',
		description:
			'Update the role assigned to a specific team member. You cannot modify the business owner or assign the owner role to another team member. For more information, see the guides: Manage team members (https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).',
	},
	'transactions.get': {
		riskLevel: 'read',
		description:
			"Retrieve the details of a specific transaction by the transaction's ID. The details can include, for example, cardholder details for card payments. Alternatively, you can retrieve a transaction by the request ID that was provided for this transaction at the time of its creation, for example, when you created a payment (https://developer.revolut.com/docs/api/business#create-payment). To do that, use the `GET /transactions` endpoint to retrieve a list of transactions (https://developer.revolut.com/docs/api/business#get-transactions) and provide the `request_id` and appropriate `from`/`to` values as filters. For more details, see the guides: Retrieve transactions (https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-transactions).",
	},
	'transactions.list': {
		riskLevel: 'read',
		description:
			"Retrieve the historical transactions based on the provided query criteria. The transactions are sorted by the `created_at` date in reverse chronological order, and they're paginated. The maximum number of transactions returned per page is specified by the `count` parameter. To get the next page of results, make a new request and use the `created_at` date from the last item of the previous page as the value for the `to` parameter. The API returns a maximum of 1,000 transactions per request. For more details, see the guides: Retrieve transactions (https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-transactions).",
	},
	'transfers.create': {
		riskLevel: 'destructive',
		description:
			'Move money between the Revolut accounts of the business in the same currency. The resulting transaction has the type `transfer`. For more information, see the guides: Send money (https://developer.revolut.com/docs/guides/manage-accounts/transfers/send-money).',
	},
	'transfers.listReasons': {
		riskLevel: 'read',
		description:
			'In order to initiate a transfer in certain currencies and countries, you must provide a transfer reason. With this endpoint you can retrieve all transfer reasons available to your business account per country and currency. After you retrieve the results, use the appropriate reason code in the `transfer_reason_code` field when making a transfer to a counterparty (https://developer.revolut.com/docs/api/business#create-payment) or creating a payout link (https://developer.revolut.com/docs/api/business#create-payout-link).',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a new webhook to receive event notifications to the specified URL. Provide a list of event types that you want to subscribe to and a URL for the webhook. Only HTTPS URLs are supported. For more information, see the guides: About webhooks (https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and Manage webhooks (https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#create-a-webhook).',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a specific webhook. A successful response does not get any content in return. For more information, see the guides: About webhooks (https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and Manage webhooks (https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#delete-a-webhook).',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Get the information about a specific webhook by ID. For more information, see the guides: About webhooks (https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and Manage webhooks (https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#retrieve-a-specific-webhook).',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Get the list of all your existing webhooks and their details. For more information, see the guides: About webhooks (https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and Manage webhooks (https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#retrieve-a-list-of-webhooks).',
	},
	'webhooks.listFailedEvents': {
		riskLevel: 'read',
		description:
			'Get the list of all your failed webhook events, or use the query parameters to filter the results. The events are sorted by the `created_at` date in reverse chronological order. The returned failed events are paginated. The maximum number of events returned per page is specified by the `limit` parameter. To get to the next page, make a new request and use the `created_at` date of the last event returned in the previous response. For more information, see the guides: About webhooks (https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and Manage webhooks (https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#retrieve-a-list-of-failed-webhook-events).',
	},
	'webhooks.rotateSecret': {
		riskLevel: 'destructive',
		description:
			'Rotate a signing secret for a specific webhook. For more information, see the guides: About webhooks (https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and Manage webhooks (https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#rotate-a-webhook-signing-secret).',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			"Update an existing webhook. Change the URL to which event notifications are sent or the list of event types to be notified about. You must specify at least one of these two. The fields that you don't specify are not updated. For more information, see the guides: About webhooks (https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and Manage webhooks (https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#update-a-webhook).",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof revolutbusinessEndpointsNested
>;
