// Generated with endpoints/operation-types.ts from Zettle's OpenAPI spec:
// one entry per operation in zettle-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zettleSchemaEntry } from './openapi-schema';
import { createZettleOperation as op } from './operations';

export const zettleEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	finance: {
		getBalance: op('finance.getBalance'),
		getPayoutInfo: op('finance.getPayoutInfo'),
		listTransactions: op('finance.listTransactions'),
	},
	inventory: {
		getLocationBalance: op('inventory.getLocationBalance'),
		getProductBalance: op('inventory.getProductBalance'),
		getSelectedBalances: op('inventory.getSelectedBalances'),
		listLocations: op('inventory.listLocations'),
		listStock: op('inventory.listStock'),
		listTrackedProducts: op('inventory.listTrackedProducts'),
		setTracking: op('inventory.setTracking'),
		updateBalance: op('inventory.updateBalance'),
	},
	products: {
		create: op('products.create'),
		listCategories: op('products.listCategories'),
		update: op('products.update'),
	},
	purchases: {
		get: op('purchases.get'),
		list: op('purchases.list'),
	},
	subscriptions: {
		delete: op('subscriptions.delete'),
		list: op('subscriptions.list'),
	},
} as const;

export const zettleEndpointSchemas = {
	'account.get': zettleSchemaEntry('account.get'),
	'finance.getBalance': zettleSchemaEntry('finance.getBalance'),
	'finance.getPayoutInfo': zettleSchemaEntry('finance.getPayoutInfo'),
	'finance.listTransactions': zettleSchemaEntry('finance.listTransactions'),
	'inventory.getLocationBalance': zettleSchemaEntry(
		'inventory.getLocationBalance',
	),
	'inventory.getProductBalance': zettleSchemaEntry(
		'inventory.getProductBalance',
	),
	'inventory.getSelectedBalances': zettleSchemaEntry(
		'inventory.getSelectedBalances',
	),
	'inventory.listLocations': zettleSchemaEntry('inventory.listLocations'),
	'inventory.listStock': zettleSchemaEntry('inventory.listStock'),
	'inventory.listTrackedProducts': zettleSchemaEntry(
		'inventory.listTrackedProducts',
	),
	'inventory.setTracking': zettleSchemaEntry('inventory.setTracking'),
	'inventory.updateBalance': zettleSchemaEntry('inventory.updateBalance'),
	'products.create': zettleSchemaEntry('products.create'),
	'products.listCategories': zettleSchemaEntry('products.listCategories'),
	'products.update': zettleSchemaEntry('products.update'),
	'purchases.get': zettleSchemaEntry('purchases.get'),
	'purchases.list': zettleSchemaEntry('purchases.list'),
	'subscriptions.delete': zettleSchemaEntry('subscriptions.delete'),
	'subscriptions.list': zettleSchemaEntry('subscriptions.list'),
} satisfies RequiredPluginEndpointSchemas<typeof zettleEndpointsNested>;

export const zettleEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Get the user and organization identifiers associated with the current authorization.',
	},
	'finance.getBalance': {
		riskLevel: 'read',
		description:
			"Returns the balance in a merchant's preliminary or liquid account at a specific time.",
	},
	'finance.getPayoutInfo': {
		riskLevel: 'read',
		description:
			"Returns payout related information from a merchant's liquid account. A payout is a deposit made to a merchant's bank account or a PayPal Wallet for PayPal users. If the merchant's configuration has a minimum account balance, then the payout will deposit the account balance minus the minimum account balance.",
	},
	'finance.listTransactions': {
		riskLevel: 'read',
		description:
			"Returns all transactions or transactions of certain types from a merchant's preliminary or liquid account during a specific period.",
	},
	'inventory.getLocationBalance': {
		riskLevel: 'read',
		description:
			'List stock in a specific inventory. Pass nextCursor from the response to fetch the next page.',
	},
	'inventory.getProductBalance': {
		riskLevel: 'read',
		description:
			'Read one product’s variant balances in the selected inventory.',
	},
	'inventory.getSelectedBalances': {
		riskLevel: 'read',
		description: 'Read balances for specific products in an inventory.',
	},
	'inventory.listLocations': {
		riskLevel: 'read',
		description: 'List inventories for the authenticated organization.',
	},
	'inventory.listStock': {
		riskLevel: 'read',
		description:
			'List stock in all inventories. Pass nextCursor from the response to fetch the next page.',
	},
	'inventory.listTrackedProducts': {
		riskLevel: 'read',
		description:
			'List product identifiers with inventory tracking enabled. Pass nextCursor from the response to fetch the next page.',
	},
	'inventory.setTracking': {
		riskLevel: 'destructive',
		description:
			'Enable or disable inventory tracking for one or more products.',
	},
	'inventory.updateBalance': {
		riskLevel: 'destructive',
		description: 'Move stock between inventories.',
	},
	'products.create': {
		riskLevel: 'write',
		description:
			'Create a catalog product and variants using client-generated identifiers.',
	},
	'products.listCategories': {
		riskLevel: 'read',
		description: 'List all categories available to the authenticated merchant.',
	},
	'products.update': {
		riskLevel: 'write',
		description:
			'Merge the supplied fields into a product and return the updated product. Null removes supported optional fields.',
	},
	'purchases.get': {
		riskLevel: 'read',
		description:
			'Read the receipt and associated line items for one purchase identified by UUID.',
	},
	'purchases.list': {
		riskLevel: 'read',
		description:
			'List the merchant’s purchases within a date window. Use lastPurchaseHash for the next page.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the specified subscription and stop delivery to that destination.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'List active webhook subscriptions for this account. Signing keys are masked.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof zettleEndpointsNested>;
