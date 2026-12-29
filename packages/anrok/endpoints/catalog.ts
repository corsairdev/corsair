// Generated with endpoints/operation-types.ts from Anrok's OpenAPI spec:
// one entry per operation in anrok-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { anrokSchemaEntry } from './openapi-schema';
import { createAnrokOperation as op } from './operations';

export const anrokEndpointsNested = {
	address: {
		resolve: op('address.resolve'),
	},
	certificateRequests: {
		create: op('certificateRequests.create'),
	},
	certificates: {
		archive: op('certificates.archive'),
		create: op('certificates.create'),
		get: op('certificates.get'),
		list: op('certificates.list'),
	},
	customers: {
		create: op('customers.create'),
		get: op('customers.get'),
		list: op('customers.list'),
	},
	filings: {
		list: op('filings.list'),
		listTransactionIds: op('filings.listTransactionIds'),
		listTransactionsWithRates: op('filings.listTransactionsWithRates'),
		removeTransactions: op('filings.removeTransactions'),
	},
	productIdMappings: {
		add: op('productIdMappings.add'),
		list: op('productIdMappings.list'),
	},
	productTaxCategories: {
		list: op('productTaxCategories.list'),
	},
	products: {
		create: op('products.create'),
		get: op('products.get'),
		list: op('products.list'),
	},
	taxIds: {
		validate: op('taxIds.validate'),
	},
	transactions: {
		estimate: op('transactions.estimate'),
		get: op('transactions.get'),
		list: op('transactions.list'),
		negate: op('transactions.negate'),
		upsert: op('transactions.upsert'),
		void: op('transactions.void'),
	},
} as const;

export const anrokEndpointSchemas = {
	'address.resolve': anrokSchemaEntry('address.resolve'),
	'certificateRequests.create': anrokSchemaEntry('certificateRequests.create'),
	'certificates.archive': anrokSchemaEntry('certificates.archive'),
	'certificates.create': anrokSchemaEntry('certificates.create'),
	'certificates.get': anrokSchemaEntry('certificates.get'),
	'certificates.list': anrokSchemaEntry('certificates.list'),
	'customers.create': anrokSchemaEntry('customers.create'),
	'customers.get': anrokSchemaEntry('customers.get'),
	'customers.list': anrokSchemaEntry('customers.list'),
	'filings.list': anrokSchemaEntry('filings.list'),
	'filings.listTransactionIds': anrokSchemaEntry('filings.listTransactionIds'),
	'filings.listTransactionsWithRates': anrokSchemaEntry(
		'filings.listTransactionsWithRates',
	),
	'filings.removeTransactions': anrokSchemaEntry('filings.removeTransactions'),
	'productIdMappings.add': anrokSchemaEntry('productIdMappings.add'),
	'productIdMappings.list': anrokSchemaEntry('productIdMappings.list'),
	'productTaxCategories.list': anrokSchemaEntry('productTaxCategories.list'),
	'products.create': anrokSchemaEntry('products.create'),
	'products.get': anrokSchemaEntry('products.get'),
	'products.list': anrokSchemaEntry('products.list'),
	'taxIds.validate': anrokSchemaEntry('taxIds.validate'),
	'transactions.estimate': anrokSchemaEntry('transactions.estimate'),
	'transactions.get': anrokSchemaEntry('transactions.get'),
	'transactions.list': anrokSchemaEntry('transactions.list'),
	'transactions.negate': anrokSchemaEntry('transactions.negate'),
	'transactions.upsert': anrokSchemaEntry('transactions.upsert'),
	'transactions.void': anrokSchemaEntry('transactions.void'),
} satisfies RequiredPluginEndpointSchemas<typeof anrokEndpointsNested>;

export const anrokEndpointMeta = {
	'address.resolve': {
		riskLevel: 'read',
		description:
			'Resolve a customer address to its normalized form for sales tax calculation, and compute its taxable jurisdiction(s). The address fields are provided at the top level of the request body. This endpoint uses the same address resolution that tax calculation relies on, so a successful response means the address would process on an invoice. Resolving international addresses to street-level is a premium feature. Please contact hello@anrok.com for more information to enable this on your seller account.',
	},
	'certificateRequests.create': {
		riskLevel: 'destructive',
		description:
			'Creates a customer certificate request and (by default) emails it to the customer contact. The recipient can upload their certificate via the returned `requestLink`. This endpoint is a premium feature. Please contact hello@anrok.com to enable the exemption certificate portal on your seller account.',
	},
	'certificates.archive': {
		riskLevel: 'destructive',
		description:
			'This endpoint is used to archive/invalidate a customer certificate.',
	},
	'certificates.create': {
		riskLevel: 'destructive',
		description:
			'This endpoint is used to create a new customer certificate in Anrok.',
	},
	'certificates.get': {
		riskLevel: 'read',
		description: 'Retrieves a customer certificate by its Anrok-assigned ID.',
	},
	'certificates.list': {
		riskLevel: 'read',
		description:
			'Lists customer certificates in Anrok. Results can be filtered by customer ID or status, and are returned in pages using cursor-based pagination.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Creates a new customer in Anrok, given a unique external Customer ID.',
	},
	'customers.get': {
		riskLevel: 'read',
		description: 'Retrieves a customer by its ID.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'Lists the customers on your seller account, in ascending customer ID order.',
	},
	'filings.list': {
		riskLevel: 'read',
		description:
			'Lists filings in Anrok. These can be filtered by the jurisdiction ID and the filing period end date. This endpoint is a premium feature. Please contact hello@anrok.com for more information to enable this on your seller account.',
	},
	'filings.listTransactionIds': {
		riskLevel: 'read',
		description:
			"Lists the IDs of the transactions included in a filing, ordered by the transaction's accounting date. This endpoint is a premium feature. Please contact hello@anrok.com for more information to enable this on your seller account.",
	},
	'filings.listTransactionsWithRates': {
		riskLevel: 'read',
		description:
			"Lists the transactions included in a filing, each with the conversion rate from the transaction currency to the filing currency. Rates may change until the filing has been finalized, so it's recommended to only use this endpoint after finalization. This endpoint is a premium feature. Please contact hello@anrok.com for more information to enable this on your seller account.",
	},
	'filings.removeTransactions': {
		riskLevel: 'destructive',
		description:
			"Removes the given transactions from a filing, identified by its jurisdiction ID and filing ID. Idempotent: transaction IDs that aren't currently associated with this filing (already removed, unknown, or associated with a different filing) are reported with a `notFound` error rather than failing the request, so retrying the same request is safe. A maximum of 100 transaction IDs may be removed per request. To remove more, make multiple requests.",
	},
	'productIdMappings.add': {
		riskLevel: 'destructive',
		description: 'Adds a product ID mapping for this integration.',
	},
	'productIdMappings.list': {
		riskLevel: 'read',
		description: 'Lists all Product ID mappings for this integration.',
	},
	'productTaxCategories.list': {
		riskLevel: 'read',
		description:
			'Lists all product tax categories (PTCs) that are available on the seller account. This includes the standard PTCs that Anrok has enabled for the seller as well as any custom PTCs that have been created on the seller account. The returned IDs may be used as the `taxCategoryId` when creating a product.',
	},
	'products.create': {
		riskLevel: 'destructive',
		description:
			"Creates a new product in Anrok, given a unique external ID and a product tax category (PTC) which determines the product's taxability in each jurisdiction.",
	},
	'products.get': {
		riskLevel: 'read',
		description:
			"Looks up a product in Anrok by its external ID. Returns the product's external ID, tax category, name, and description.",
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'Lists the products on your seller account, in descending order of creation time.',
	},
	'taxIds.validate': {
		riskLevel: 'read',
		description:
			'This endpoint is used to assist in the collection and validation of customer tax IDs.',
	},
	'transactions.estimate': {
		riskLevel: 'read',
		description:
			'Given the details of an invoice, calculate sales tax without saving the transaction in Anrok. Ephemeral transactions are not used by Anrok to file sales tax returns or monitor sales thresholds.',
	},
	'transactions.get': {
		riskLevel: 'read',
		description:
			'Retrieves the latest version of a single transaction by its ID. The response includes a `version` field identifying the latest version. Voided transactions do not include the body field.',
	},
	'transactions.list': {
		riskLevel: 'read',
		description:
			'Lists transactions in Anrok. These can be filtered by the time they were last modified or by the filing they are associated with. This endpoint is a premium feature. Please contact hello@anrok.com for more information to enable this on your seller account.',
	},
	'transactions.negate': {
		riskLevel: 'destructive',
		description:
			'Creates a new transaction that is the exact inverse of the given transaction. The sale prices and tax amounts will add up to zero.',
	},
	'transactions.upsert': {
		riskLevel: 'destructive',
		description:
			'Given the details of an invoice, calculate sales tax and save it as a transaction in Anrok. Saved transactions are used by Anrok to file sales tax returns and monitor sales thresholds.',
	},
	'transactions.void': {
		riskLevel: 'destructive',
		description:
			'Mark a previously-created transaction as void. It will no longer be included in returns or sales totals.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof anrokEndpointsNested>;
