// Generated with endpoints/operation-types.ts from Lightspeed Retail's OpenAPI spec:
// one entry per operation in lightspeedretail-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { lightspeedretailSchemaEntry } from './openapi-schema';
import { createLightspeedRetailOperation as op } from './operations';

export const lightspeedretailEndpointsNested = {
	auditlogEvents: {
		list: op('auditlogEvents.list'),
	},
	brands: {
		create: op('brands.create'),
		delete: op('brands.delete'),
		get: op('brands.get'),
		list: op('brands.list'),
		update: op('brands.update'),
	},
	buttonLayouts: {
		get: op('buttonLayouts.get'),
		list: op('buttonLayouts.list'),
	},
	channelRequests: {
		get: op('channelRequests.get'),
		getsinglerequesttext: op('channelRequests.getsinglerequesttext'),
		list: op('channelRequests.list'),
	},
	channels: {
		list: op('channels.list'),
	},
	consignments: {
		create: op('consignments.create'),
		createBulk: op('consignments.createBulk'),
		createProducts: op('consignments.createProducts'),
		delete: op('consignments.delete'),
		deleteProducts: op('consignments.deleteProducts'),
		get: op('consignments.get'),
		list: op('consignments.list'),
		listProducts: op('consignments.listProducts'),
		listTotals: op('consignments.listTotals'),
		update: op('consignments.update'),
		updateProducts: op('consignments.updateProducts'),
	},
	customInventoryAdjustmentReasons: {
		create: op('customInventoryAdjustmentReasons.create'),
		list: op('customInventoryAdjustmentReasons.list'),
		update: op('customInventoryAdjustmentReasons.update'),
	},
	customerGroups: {
		create: op('customerGroups.create'),
		createCustomers: op('customerGroups.createCustomers'),
		deleteManyCustomers: op('customerGroups.deleteManyCustomers'),
		get: op('customerGroups.get'),
		list: op('customerGroups.list'),
		listCustomers: op('customerGroups.listCustomers'),
		update: op('customerGroups.update'),
	},
	customerTaxes: {
		createBulk: op('customerTaxes.createBulk'),
		list: op('customerTaxes.list'),
	},
	customers: {
		create: op('customers.create'),
		createAddresses: op('customers.createAddresses'),
		createContactChannels: op('customers.createContactChannels'),
		createContactChannelsDefault: op('customers.createContactChannelsDefault'),
		delete: op('customers.delete'),
		deleteAddresses: op('customers.deleteAddresses'),
		deleteContactChannels: op('customers.deleteContactChannels'),
		get: op('customers.get'),
		getAddresses: op('customers.getAddresses'),
		getContactChannels: op('customers.getContactChannels'),
		list: op('customers.list'),
		listAddresses: op('customers.listAddresses'),
		listContactChannels: op('customers.listContactChannels'),
		update: op('customers.update'),
		updateAddresses: op('customers.updateAddresses'),
		updateContactChannels: op('customers.updateContactChannels'),
		updatecustomercontactchannel: op('customers.updatecustomercontactchannel'),
	},
	discount: {
		create: op('discount.create'),
	},
	fulfillments: {
		createFulfill: op('fulfillments.createFulfill'),
		createPack: op('fulfillments.createPack'),
		createPick: op('fulfillments.createPick'),
		list: op('fulfillments.list'),
		listHistory: op('fulfillments.listHistory'),
		postfulfillsale: op('fulfillments.postfulfillsale'),
	},
	giftCards: {
		create: op('giftCards.create'),
		createTransactions: op('giftCards.createTransactions'),
		deleteById: op('giftCards.deleteById'),
		deleteByNumber: op('giftCards.deleteByNumber'),
		deleteTransactions: op('giftCards.deleteTransactions'),
		getById: op('giftCards.getById'),
		getByNumber: op('giftCards.getByNumber'),
		getTransactions: op('giftCards.getTransactions'),
		list: op('giftCards.list'),
	},
	inventory: {
		create: op('inventory.create'),
		createReorderPoints: op('inventory.createReorderPoints'),
		get: op('inventory.get'),
	},
	inventoryLevels: {
		create: op('inventoryLevels.create'),
		get: op('inventoryLevels.get'),
	},
	loyalty: {
		createAdjustmentsBulk: op('loyalty.createAdjustmentsBulk'),
	},
	outletTaxes: {
		list: op('outletTaxes.list'),
	},
	outlets: {
		get: op('outlets.get'),
		list: op('outlets.list'),
	},
	packingSlip: {
		get: op('packingSlip.get'),
	},
	partialPackingSlip: {
		create: op('partialPackingSlip.create'),
	},
	partner: {
		createBillingToken: op('partner.createBillingToken'),
		createBillingUpdateSubscriptionToken: op(
			'partner.createBillingUpdateSubscriptionToken',
		),
		getBillingSubscriptions: op('partner.getBillingSubscriptions'),
		getBillingToken: op('partner.getBillingToken'),
		listBillingSubscriptions: op('partner.listBillingSubscriptions'),
	},
	paymentTypes: {
		list: op('paymentTypes.list'),
	},
	priceBookProducts: {
		list: op('priceBookProducts.list'),
	},
	priceBooks: {
		create: op('priceBooks.create'),
		createProducts: op('priceBooks.createProducts'),
		deleteManyProducts: op('priceBooks.deleteManyProducts'),
		get: op('priceBooks.get'),
		list: op('priceBooks.list'),
		listProducts: op('priceBooks.listProducts'),
		replaceProducts: op('priceBooks.replaceProducts'),
		update: op('priceBooks.update'),
		updateProducts: op('priceBooks.updateProducts'),
	},
	productCategories: {
		createBulk: op('productCategories.createBulk'),
		deleteManyBulk: op('productCategories.deleteManyBulk'),
		list: op('productCategories.list'),
	},
	productFamilies: {
		create: op('productFamilies.create'),
		createImages: op('productFamilies.createImages'),
		createProducts: op('productFamilies.createProducts'),
		delete: op('productFamilies.delete'),
		deleteImages: op('productFamilies.deleteImages'),
		get: op('productFamilies.get'),
		update: op('productFamilies.update'),
	},
	productImages: {
		get: op('productImages.get'),
		update: op('productImages.update'),
	},
	productTypes: {
		get: op('productTypes.get'),
	},
	products: {
		createGenerateProductCodes: op('products.createGenerateProductCodes'),
		createImages: op('products.createImages'),
		delete: op('products.delete'),
		deleteImages: op('products.deleteImages'),
		get: op('products.get'),
		list: op('products.list'),
		listFamily: op('products.listFamily'),
		listPriceBookProducts: op('products.listPriceBookProducts'),
		update: op('products.update'),
	},
	promocode: {
		createBulkActive: op('promocode.createBulkActive'),
		deleteManyBulk: op('promocode.deleteManyBulk'),
	},
	promotions: {
		create: op('promotions.create'),
		get: op('promotions.get'),
		getPromocodes: op('promotions.getPromocodes'),
		list: op('promotions.list'),
		listProducts: op('promotions.listProducts'),
		listSearch: op('promotions.listSearch'),
		update: op('promotions.update'),
	},
	purchaseOrders: {
		get: op('purchaseOrders.get'),
		list: op('purchaseOrders.list'),
		listDeliveries: op('purchaseOrders.listDeliveries'),
		listDeliveriesLineItems: op('purchaseOrders.listDeliveriesLineItems'),
		listLineItems: op('purchaseOrders.listLineItems'),
	},
	quotes: {
		get: op('quotes.get'),
		list: op('quotes.list'),
	},
	registers: {
		close: op('registers.close'),
		get: op('registers.get'),
		list: op('registers.list'),
		listPaymentsSummary: op('registers.listPaymentsSummary'),
		open: op('registers.open'),
	},
	retailer: {
		get: op('retailer.get'),
	},
	sales: {
		create: op('sales.create'),
		get: op('sales.get'),
		list: op('sales.list'),
		return: op('sales.return'),
		update: op('sales.update'),
	},
	search: {
		list: op('search.list'),
	},
	securityEvents: {
		list: op('securityEvents.list'),
	},
	serialnumbers: {
		create: op('serialnumbers.create'),
		delete: op('serialnumbers.delete'),
		get: op('serialnumbers.get'),
		list: op('serialnumbers.list'),
	},
	serviceItems: {
		getCustomer: op('serviceItems.getCustomer'),
	},
	serviceStatuses: {
		create: op('serviceStatuses.create'),
		delete: op('serviceStatuses.delete'),
		get: op('serviceStatuses.get'),
		list: op('serviceStatuses.list'),
		update: op('serviceStatuses.update'),
	},
	services: {
		create: op('services.create'),
		get: op('services.get'),
		list: op('services.list'),
	},
	servicesAgenda: {
		getOutlet: op('servicesAgenda.getOutlet'),
	},
	shifts: {
		list: op('shifts.list'),
	},
	stockAdjustments: {
		create: op('stockAdjustments.create'),
		list: op('stockAdjustments.list'),
	},
	storeCredits: {
		createBalancesBulk: op('storeCredits.createBalancesBulk'),
		createBulk: op('storeCredits.createBulk'),
		createHold: op('storeCredits.createHold'),
		createHoldReverse: op('storeCredits.createHoldReverse'),
		createTransactions: op('storeCredits.createTransactions'),
		get: op('storeCredits.get'),
		list: op('storeCredits.list'),
		listBalance: op('storeCredits.listBalance'),
		listReport: op('storeCredits.listReport'),
	},
	suppliers: {
		create: op('suppliers.create'),
		delete: op('suppliers.delete'),
		get: op('suppliers.get'),
		list: op('suppliers.list'),
		update: op('suppliers.update'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		update: op('tags.update'),
	},
	taxes: {
		create: op('taxes.create'),
		get: op('taxes.get'),
		list: op('taxes.list'),
	},
	user: {
		list: op('user.list'),
	},
	users: {
		createBulk: op('users.createBulk'),
		delete: op('users.delete'),
		deleteManySessions: op('users.deleteManySessions'),
		get: op('users.get'),
		getSaleTotals: op('users.getSaleTotals'),
		list: op('users.list'),
	},
	variantAttributes: {
		create: op('variantAttributes.create'),
		delete: op('variantAttributes.delete'),
		get: op('variantAttributes.get'),
		list: op('variantAttributes.list'),
		update: op('variantAttributes.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
	workflows: {
		createCustomFields: op('workflows.createCustomFields'),
		createCustomFieldsValues: op('workflows.createCustomFieldsValues'),
		createRemoteRules: op('workflows.createRemoteRules'),
		createRules: op('workflows.createRules'),
		deleteCustomFields: op('workflows.deleteCustomFields'),
		deleteRemoteRules: op('workflows.deleteRemoteRules'),
		deleteRules: op('workflows.deleteRules'),
		listCustomFields: op('workflows.listCustomFields'),
		listCustomFieldsValues: op('workflows.listCustomFieldsValues'),
		listRemoteRules: op('workflows.listRemoteRules'),
		listRules: op('workflows.listRules'),
		updateCustomFields: op('workflows.updateCustomFields'),
	},
} as const;

export const lightspeedretailEndpointSchemas = {
	'auditlogEvents.list': lightspeedretailSchemaEntry('auditlogEvents.list'),
	'brands.create': lightspeedretailSchemaEntry('brands.create'),
	'brands.delete': lightspeedretailSchemaEntry('brands.delete'),
	'brands.get': lightspeedretailSchemaEntry('brands.get'),
	'brands.list': lightspeedretailSchemaEntry('brands.list'),
	'brands.update': lightspeedretailSchemaEntry('brands.update'),
	'buttonLayouts.get': lightspeedretailSchemaEntry('buttonLayouts.get'),
	'buttonLayouts.list': lightspeedretailSchemaEntry('buttonLayouts.list'),
	'channelRequests.get': lightspeedretailSchemaEntry('channelRequests.get'),
	'channelRequests.getsinglerequesttext': lightspeedretailSchemaEntry(
		'channelRequests.getsinglerequesttext',
	),
	'channelRequests.list': lightspeedretailSchemaEntry('channelRequests.list'),
	'channels.list': lightspeedretailSchemaEntry('channels.list'),
	'consignments.create': lightspeedretailSchemaEntry('consignments.create'),
	'consignments.createBulk': lightspeedretailSchemaEntry(
		'consignments.createBulk',
	),
	'consignments.createProducts': lightspeedretailSchemaEntry(
		'consignments.createProducts',
	),
	'consignments.delete': lightspeedretailSchemaEntry('consignments.delete'),
	'consignments.deleteProducts': lightspeedretailSchemaEntry(
		'consignments.deleteProducts',
	),
	'consignments.get': lightspeedretailSchemaEntry('consignments.get'),
	'consignments.list': lightspeedretailSchemaEntry('consignments.list'),
	'consignments.listProducts': lightspeedretailSchemaEntry(
		'consignments.listProducts',
	),
	'consignments.listTotals': lightspeedretailSchemaEntry(
		'consignments.listTotals',
	),
	'consignments.update': lightspeedretailSchemaEntry('consignments.update'),
	'consignments.updateProducts': lightspeedretailSchemaEntry(
		'consignments.updateProducts',
	),
	'customInventoryAdjustmentReasons.create': lightspeedretailSchemaEntry(
		'customInventoryAdjustmentReasons.create',
	),
	'customInventoryAdjustmentReasons.list': lightspeedretailSchemaEntry(
		'customInventoryAdjustmentReasons.list',
	),
	'customInventoryAdjustmentReasons.update': lightspeedretailSchemaEntry(
		'customInventoryAdjustmentReasons.update',
	),
	'customerGroups.create': lightspeedretailSchemaEntry('customerGroups.create'),
	'customerGroups.createCustomers': lightspeedretailSchemaEntry(
		'customerGroups.createCustomers',
	),
	'customerGroups.deleteManyCustomers': lightspeedretailSchemaEntry(
		'customerGroups.deleteManyCustomers',
	),
	'customerGroups.get': lightspeedretailSchemaEntry('customerGroups.get'),
	'customerGroups.list': lightspeedretailSchemaEntry('customerGroups.list'),
	'customerGroups.listCustomers': lightspeedretailSchemaEntry(
		'customerGroups.listCustomers',
	),
	'customerGroups.update': lightspeedretailSchemaEntry('customerGroups.update'),
	'customerTaxes.createBulk': lightspeedretailSchemaEntry(
		'customerTaxes.createBulk',
	),
	'customerTaxes.list': lightspeedretailSchemaEntry('customerTaxes.list'),
	'customers.create': lightspeedretailSchemaEntry('customers.create'),
	'customers.createAddresses': lightspeedretailSchemaEntry(
		'customers.createAddresses',
	),
	'customers.createContactChannels': lightspeedretailSchemaEntry(
		'customers.createContactChannels',
	),
	'customers.createContactChannelsDefault': lightspeedretailSchemaEntry(
		'customers.createContactChannelsDefault',
	),
	'customers.delete': lightspeedretailSchemaEntry('customers.delete'),
	'customers.deleteAddresses': lightspeedretailSchemaEntry(
		'customers.deleteAddresses',
	),
	'customers.deleteContactChannels': lightspeedretailSchemaEntry(
		'customers.deleteContactChannels',
	),
	'customers.get': lightspeedretailSchemaEntry('customers.get'),
	'customers.getAddresses': lightspeedretailSchemaEntry(
		'customers.getAddresses',
	),
	'customers.getContactChannels': lightspeedretailSchemaEntry(
		'customers.getContactChannels',
	),
	'customers.list': lightspeedretailSchemaEntry('customers.list'),
	'customers.listAddresses': lightspeedretailSchemaEntry(
		'customers.listAddresses',
	),
	'customers.listContactChannels': lightspeedretailSchemaEntry(
		'customers.listContactChannels',
	),
	'customers.update': lightspeedretailSchemaEntry('customers.update'),
	'customers.updateAddresses': lightspeedretailSchemaEntry(
		'customers.updateAddresses',
	),
	'customers.updateContactChannels': lightspeedretailSchemaEntry(
		'customers.updateContactChannels',
	),
	'customers.updatecustomercontactchannel': lightspeedretailSchemaEntry(
		'customers.updatecustomercontactchannel',
	),
	'discount.create': lightspeedretailSchemaEntry('discount.create'),
	'fulfillments.createFulfill': lightspeedretailSchemaEntry(
		'fulfillments.createFulfill',
	),
	'fulfillments.createPack': lightspeedretailSchemaEntry(
		'fulfillments.createPack',
	),
	'fulfillments.createPick': lightspeedretailSchemaEntry(
		'fulfillments.createPick',
	),
	'fulfillments.list': lightspeedretailSchemaEntry('fulfillments.list'),
	'fulfillments.listHistory': lightspeedretailSchemaEntry(
		'fulfillments.listHistory',
	),
	'fulfillments.postfulfillsale': lightspeedretailSchemaEntry(
		'fulfillments.postfulfillsale',
	),
	'giftCards.create': lightspeedretailSchemaEntry('giftCards.create'),
	'giftCards.createTransactions': lightspeedretailSchemaEntry(
		'giftCards.createTransactions',
	),
	'giftCards.deleteById': lightspeedretailSchemaEntry('giftCards.deleteById'),
	'giftCards.deleteByNumber': lightspeedretailSchemaEntry(
		'giftCards.deleteByNumber',
	),
	'giftCards.deleteTransactions': lightspeedretailSchemaEntry(
		'giftCards.deleteTransactions',
	),
	'giftCards.getById': lightspeedretailSchemaEntry('giftCards.getById'),
	'giftCards.getByNumber': lightspeedretailSchemaEntry('giftCards.getByNumber'),
	'giftCards.getTransactions': lightspeedretailSchemaEntry(
		'giftCards.getTransactions',
	),
	'giftCards.list': lightspeedretailSchemaEntry('giftCards.list'),
	'inventory.create': lightspeedretailSchemaEntry('inventory.create'),
	'inventory.createReorderPoints': lightspeedretailSchemaEntry(
		'inventory.createReorderPoints',
	),
	'inventory.get': lightspeedretailSchemaEntry('inventory.get'),
	'inventoryLevels.create': lightspeedretailSchemaEntry(
		'inventoryLevels.create',
	),
	'inventoryLevels.get': lightspeedretailSchemaEntry('inventoryLevels.get'),
	'loyalty.createAdjustmentsBulk': lightspeedretailSchemaEntry(
		'loyalty.createAdjustmentsBulk',
	),
	'outletTaxes.list': lightspeedretailSchemaEntry('outletTaxes.list'),
	'outlets.get': lightspeedretailSchemaEntry('outlets.get'),
	'outlets.list': lightspeedretailSchemaEntry('outlets.list'),
	'packingSlip.get': lightspeedretailSchemaEntry('packingSlip.get'),
	'partialPackingSlip.create': lightspeedretailSchemaEntry(
		'partialPackingSlip.create',
	),
	'partner.createBillingToken': lightspeedretailSchemaEntry(
		'partner.createBillingToken',
	),
	'partner.createBillingUpdateSubscriptionToken': lightspeedretailSchemaEntry(
		'partner.createBillingUpdateSubscriptionToken',
	),
	'partner.getBillingSubscriptions': lightspeedretailSchemaEntry(
		'partner.getBillingSubscriptions',
	),
	'partner.getBillingToken': lightspeedretailSchemaEntry(
		'partner.getBillingToken',
	),
	'partner.listBillingSubscriptions': lightspeedretailSchemaEntry(
		'partner.listBillingSubscriptions',
	),
	'paymentTypes.list': lightspeedretailSchemaEntry('paymentTypes.list'),
	'priceBookProducts.list': lightspeedretailSchemaEntry(
		'priceBookProducts.list',
	),
	'priceBooks.create': lightspeedretailSchemaEntry('priceBooks.create'),
	'priceBooks.createProducts': lightspeedretailSchemaEntry(
		'priceBooks.createProducts',
	),
	'priceBooks.deleteManyProducts': lightspeedretailSchemaEntry(
		'priceBooks.deleteManyProducts',
	),
	'priceBooks.get': lightspeedretailSchemaEntry('priceBooks.get'),
	'priceBooks.list': lightspeedretailSchemaEntry('priceBooks.list'),
	'priceBooks.listProducts': lightspeedretailSchemaEntry(
		'priceBooks.listProducts',
	),
	'priceBooks.replaceProducts': lightspeedretailSchemaEntry(
		'priceBooks.replaceProducts',
	),
	'priceBooks.update': lightspeedretailSchemaEntry('priceBooks.update'),
	'priceBooks.updateProducts': lightspeedretailSchemaEntry(
		'priceBooks.updateProducts',
	),
	'productCategories.createBulk': lightspeedretailSchemaEntry(
		'productCategories.createBulk',
	),
	'productCategories.deleteManyBulk': lightspeedretailSchemaEntry(
		'productCategories.deleteManyBulk',
	),
	'productCategories.list': lightspeedretailSchemaEntry(
		'productCategories.list',
	),
	'productFamilies.create': lightspeedretailSchemaEntry(
		'productFamilies.create',
	),
	'productFamilies.createImages': lightspeedretailSchemaEntry(
		'productFamilies.createImages',
	),
	'productFamilies.createProducts': lightspeedretailSchemaEntry(
		'productFamilies.createProducts',
	),
	'productFamilies.delete': lightspeedretailSchemaEntry(
		'productFamilies.delete',
	),
	'productFamilies.deleteImages': lightspeedretailSchemaEntry(
		'productFamilies.deleteImages',
	),
	'productFamilies.get': lightspeedretailSchemaEntry('productFamilies.get'),
	'productFamilies.update': lightspeedretailSchemaEntry(
		'productFamilies.update',
	),
	'productImages.get': lightspeedretailSchemaEntry('productImages.get'),
	'productImages.update': lightspeedretailSchemaEntry('productImages.update'),
	'productTypes.get': lightspeedretailSchemaEntry('productTypes.get'),
	'products.createGenerateProductCodes': lightspeedretailSchemaEntry(
		'products.createGenerateProductCodes',
	),
	'products.createImages': lightspeedretailSchemaEntry('products.createImages'),
	'products.delete': lightspeedretailSchemaEntry('products.delete'),
	'products.deleteImages': lightspeedretailSchemaEntry('products.deleteImages'),
	'products.get': lightspeedretailSchemaEntry('products.get'),
	'products.list': lightspeedretailSchemaEntry('products.list'),
	'products.listFamily': lightspeedretailSchemaEntry('products.listFamily'),
	'products.listPriceBookProducts': lightspeedretailSchemaEntry(
		'products.listPriceBookProducts',
	),
	'products.update': lightspeedretailSchemaEntry('products.update'),
	'promocode.createBulkActive': lightspeedretailSchemaEntry(
		'promocode.createBulkActive',
	),
	'promocode.deleteManyBulk': lightspeedretailSchemaEntry(
		'promocode.deleteManyBulk',
	),
	'promotions.create': lightspeedretailSchemaEntry('promotions.create'),
	'promotions.get': lightspeedretailSchemaEntry('promotions.get'),
	'promotions.getPromocodes': lightspeedretailSchemaEntry(
		'promotions.getPromocodes',
	),
	'promotions.list': lightspeedretailSchemaEntry('promotions.list'),
	'promotions.listProducts': lightspeedretailSchemaEntry(
		'promotions.listProducts',
	),
	'promotions.listSearch': lightspeedretailSchemaEntry('promotions.listSearch'),
	'promotions.update': lightspeedretailSchemaEntry('promotions.update'),
	'purchaseOrders.get': lightspeedretailSchemaEntry('purchaseOrders.get'),
	'purchaseOrders.list': lightspeedretailSchemaEntry('purchaseOrders.list'),
	'purchaseOrders.listDeliveries': lightspeedretailSchemaEntry(
		'purchaseOrders.listDeliveries',
	),
	'purchaseOrders.listDeliveriesLineItems': lightspeedretailSchemaEntry(
		'purchaseOrders.listDeliveriesLineItems',
	),
	'purchaseOrders.listLineItems': lightspeedretailSchemaEntry(
		'purchaseOrders.listLineItems',
	),
	'quotes.get': lightspeedretailSchemaEntry('quotes.get'),
	'quotes.list': lightspeedretailSchemaEntry('quotes.list'),
	'registers.close': lightspeedretailSchemaEntry('registers.close'),
	'registers.get': lightspeedretailSchemaEntry('registers.get'),
	'registers.list': lightspeedretailSchemaEntry('registers.list'),
	'registers.listPaymentsSummary': lightspeedretailSchemaEntry(
		'registers.listPaymentsSummary',
	),
	'registers.open': lightspeedretailSchemaEntry('registers.open'),
	'retailer.get': lightspeedretailSchemaEntry('retailer.get'),
	'sales.create': lightspeedretailSchemaEntry('sales.create'),
	'sales.get': lightspeedretailSchemaEntry('sales.get'),
	'sales.list': lightspeedretailSchemaEntry('sales.list'),
	'sales.return': lightspeedretailSchemaEntry('sales.return'),
	'sales.update': lightspeedretailSchemaEntry('sales.update'),
	'search.list': lightspeedretailSchemaEntry('search.list'),
	'securityEvents.list': lightspeedretailSchemaEntry('securityEvents.list'),
	'serialnumbers.create': lightspeedretailSchemaEntry('serialnumbers.create'),
	'serialnumbers.delete': lightspeedretailSchemaEntry('serialnumbers.delete'),
	'serialnumbers.get': lightspeedretailSchemaEntry('serialnumbers.get'),
	'serialnumbers.list': lightspeedretailSchemaEntry('serialnumbers.list'),
	'serviceItems.getCustomer': lightspeedretailSchemaEntry(
		'serviceItems.getCustomer',
	),
	'serviceStatuses.create': lightspeedretailSchemaEntry(
		'serviceStatuses.create',
	),
	'serviceStatuses.delete': lightspeedretailSchemaEntry(
		'serviceStatuses.delete',
	),
	'serviceStatuses.get': lightspeedretailSchemaEntry('serviceStatuses.get'),
	'serviceStatuses.list': lightspeedretailSchemaEntry('serviceStatuses.list'),
	'serviceStatuses.update': lightspeedretailSchemaEntry(
		'serviceStatuses.update',
	),
	'services.create': lightspeedretailSchemaEntry('services.create'),
	'services.get': lightspeedretailSchemaEntry('services.get'),
	'services.list': lightspeedretailSchemaEntry('services.list'),
	'servicesAgenda.getOutlet': lightspeedretailSchemaEntry(
		'servicesAgenda.getOutlet',
	),
	'shifts.list': lightspeedretailSchemaEntry('shifts.list'),
	'stockAdjustments.create': lightspeedretailSchemaEntry(
		'stockAdjustments.create',
	),
	'stockAdjustments.list': lightspeedretailSchemaEntry('stockAdjustments.list'),
	'storeCredits.createBalancesBulk': lightspeedretailSchemaEntry(
		'storeCredits.createBalancesBulk',
	),
	'storeCredits.createBulk': lightspeedretailSchemaEntry(
		'storeCredits.createBulk',
	),
	'storeCredits.createHold': lightspeedretailSchemaEntry(
		'storeCredits.createHold',
	),
	'storeCredits.createHoldReverse': lightspeedretailSchemaEntry(
		'storeCredits.createHoldReverse',
	),
	'storeCredits.createTransactions': lightspeedretailSchemaEntry(
		'storeCredits.createTransactions',
	),
	'storeCredits.get': lightspeedretailSchemaEntry('storeCredits.get'),
	'storeCredits.list': lightspeedretailSchemaEntry('storeCredits.list'),
	'storeCredits.listBalance': lightspeedretailSchemaEntry(
		'storeCredits.listBalance',
	),
	'storeCredits.listReport': lightspeedretailSchemaEntry(
		'storeCredits.listReport',
	),
	'suppliers.create': lightspeedretailSchemaEntry('suppliers.create'),
	'suppliers.delete': lightspeedretailSchemaEntry('suppliers.delete'),
	'suppliers.get': lightspeedretailSchemaEntry('suppliers.get'),
	'suppliers.list': lightspeedretailSchemaEntry('suppliers.list'),
	'suppliers.update': lightspeedretailSchemaEntry('suppliers.update'),
	'tags.create': lightspeedretailSchemaEntry('tags.create'),
	'tags.delete': lightspeedretailSchemaEntry('tags.delete'),
	'tags.get': lightspeedretailSchemaEntry('tags.get'),
	'tags.list': lightspeedretailSchemaEntry('tags.list'),
	'tags.update': lightspeedretailSchemaEntry('tags.update'),
	'taxes.create': lightspeedretailSchemaEntry('taxes.create'),
	'taxes.get': lightspeedretailSchemaEntry('taxes.get'),
	'taxes.list': lightspeedretailSchemaEntry('taxes.list'),
	'user.list': lightspeedretailSchemaEntry('user.list'),
	'users.createBulk': lightspeedretailSchemaEntry('users.createBulk'),
	'users.delete': lightspeedretailSchemaEntry('users.delete'),
	'users.deleteManySessions': lightspeedretailSchemaEntry(
		'users.deleteManySessions',
	),
	'users.get': lightspeedretailSchemaEntry('users.get'),
	'users.getSaleTotals': lightspeedretailSchemaEntry('users.getSaleTotals'),
	'users.list': lightspeedretailSchemaEntry('users.list'),
	'variantAttributes.create': lightspeedretailSchemaEntry(
		'variantAttributes.create',
	),
	'variantAttributes.delete': lightspeedretailSchemaEntry(
		'variantAttributes.delete',
	),
	'variantAttributes.get': lightspeedretailSchemaEntry('variantAttributes.get'),
	'variantAttributes.list': lightspeedretailSchemaEntry(
		'variantAttributes.list',
	),
	'variantAttributes.update': lightspeedretailSchemaEntry(
		'variantAttributes.update',
	),
	'webhooks.create': lightspeedretailSchemaEntry('webhooks.create'),
	'webhooks.delete': lightspeedretailSchemaEntry('webhooks.delete'),
	'webhooks.get': lightspeedretailSchemaEntry('webhooks.get'),
	'webhooks.list': lightspeedretailSchemaEntry('webhooks.list'),
	'webhooks.update': lightspeedretailSchemaEntry('webhooks.update'),
	'workflows.createCustomFields': lightspeedretailSchemaEntry(
		'workflows.createCustomFields',
	),
	'workflows.createCustomFieldsValues': lightspeedretailSchemaEntry(
		'workflows.createCustomFieldsValues',
	),
	'workflows.createRemoteRules': lightspeedretailSchemaEntry(
		'workflows.createRemoteRules',
	),
	'workflows.createRules': lightspeedretailSchemaEntry('workflows.createRules'),
	'workflows.deleteCustomFields': lightspeedretailSchemaEntry(
		'workflows.deleteCustomFields',
	),
	'workflows.deleteRemoteRules': lightspeedretailSchemaEntry(
		'workflows.deleteRemoteRules',
	),
	'workflows.deleteRules': lightspeedretailSchemaEntry('workflows.deleteRules'),
	'workflows.listCustomFields': lightspeedretailSchemaEntry(
		'workflows.listCustomFields',
	),
	'workflows.listCustomFieldsValues': lightspeedretailSchemaEntry(
		'workflows.listCustomFieldsValues',
	),
	'workflows.listRemoteRules': lightspeedretailSchemaEntry(
		'workflows.listRemoteRules',
	),
	'workflows.listRules': lightspeedretailSchemaEntry('workflows.listRules'),
	'workflows.updateCustomFields': lightspeedretailSchemaEntry(
		'workflows.updateCustomFields',
	),
} satisfies RequiredPluginEndpointSchemas<
	typeof lightspeedretailEndpointsNested
>;

export const lightspeedretailEndpointMeta = {
	'auditlogEvents.list': {
		riskLevel: 'read',
		description:
			'List audit events. Lightspeed Retail GET /api/2026-10/auditlog_events.',
	},
	'brands.create': {
		riskLevel: 'write',
		description: 'Create brand. Lightspeed Retail POST /api/2026-10/brands.',
	},
	'brands.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a single brand. Lightspeed Retail DELETE /api/2026-10/brands/{brand_id}.',
	},
	'brands.get': {
		riskLevel: 'read',
		description:
			'Get a single brand. Lightspeed Retail GET /api/2026-10/brands/{brand_id}.',
	},
	'brands.list': {
		riskLevel: 'read',
		description: 'List brands. Lightspeed Retail GET /api/2026-10/brands.',
	},
	'brands.update': {
		riskLevel: 'write',
		description:
			'Update a single brand. Lightspeed Retail PUT /api/2026-10/brands/{brand_id}.',
	},
	'buttonLayouts.get': {
		riskLevel: 'read',
		description:
			'Get a single button layout. Lightspeed Retail GET /api/2026-10/button_layouts/{id}.',
	},
	'buttonLayouts.list': {
		riskLevel: 'read',
		description:
			'List button layouts. Lightspeed Retail GET /api/2026-10/button_layouts.',
	},
	'channelRequests.get': {
		riskLevel: 'read',
		description:
			'Get a single request log. Lightspeed Retail GET /api/2026-10/channel_requests/{request_id}.',
	},
	'channelRequests.getsinglerequesttext': {
		riskLevel: 'read',
		description:
			'Get a single request log as text. Lightspeed Retail GET /api/2026-10/channel_requests/{request_id}.txt.',
	},
	'channelRequests.list': {
		riskLevel: 'read',
		description:
			'List request records. Lightspeed Retail GET /api/2026-10/channel_requests.',
	},
	'channels.list': {
		riskLevel: 'read',
		description:
			'List channel records. Lightspeed Retail GET /api/2026-10/channels.',
	},
	'consignments.create': {
		riskLevel: 'write',
		description:
			'Create a consignment. Lightspeed Retail POST /api/2026-10/consignments.',
	},
	'consignments.createBulk': {
		riskLevel: 'write',
		description:
			'Bulk update consignment products. Lightspeed Retail POST /api/2026-10/consignments/{consignment_id}/bulk.',
	},
	'consignments.createProducts': {
		riskLevel: 'write',
		description:
			'Add a product to a consignment. Lightspeed Retail POST /api/2026-10/consignments/{consignment_id}/products.',
	},
	'consignments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a consignment. Lightspeed Retail DELETE /api/2026-10/consignments/{consignment_id}.',
	},
	'consignments.deleteProducts': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an item from a consignment. Lightspeed Retail DELETE /api/2026-10/consignments/{consignment_id}/products/{id}.',
	},
	'consignments.get': {
		riskLevel: 'read',
		description:
			'Get a single consignment. Lightspeed Retail GET /api/2026-10/consignments/{consignment_id}.',
	},
	'consignments.list': {
		riskLevel: 'read',
		description:
			'List consignments. Lightspeed Retail GET /api/2026-10/consignments.',
	},
	'consignments.listProducts': {
		riskLevel: 'read',
		description:
			'List all products for a specific consignment. Lightspeed Retail GET /api/2026-10/consignments/{consignment_id}/products.',
	},
	'consignments.listTotals': {
		riskLevel: 'read',
		description:
			'Get consignment totals. Lightspeed Retail GET /api/2026-10/consignments/{consignment_id}/totals.',
	},
	'consignments.update': {
		riskLevel: 'write',
		description:
			'Update a consignment. Lightspeed Retail PUT /api/2026-10/consignments/{consignment_id}.',
	},
	'consignments.updateProducts': {
		riskLevel: 'write',
		description:
			'Update a product in a consignment. Lightspeed Retail PUT /api/2026-10/consignments/{consignment_id}/products/{id}.',
	},
	'customInventoryAdjustmentReasons.create': {
		riskLevel: 'write',
		description:
			'Create a custom inventory adjustment reason. Lightspeed Retail POST /api/2026-10/custom_inventory_adjustment_reasons.',
	},
	'customInventoryAdjustmentReasons.list': {
		riskLevel: 'read',
		description:
			'List custom inventory adjustment reasons. Lightspeed Retail GET /api/2026-10/custom_inventory_adjustment_reasons.',
	},
	'customInventoryAdjustmentReasons.update': {
		riskLevel: 'write',
		description:
			'Update a custom inventory adjustment reason. Lightspeed Retail PUT /api/2026-10/custom_inventory_adjustment_reasons/{custom-reason-id}.',
	},
	'customerGroups.create': {
		riskLevel: 'write',
		description:
			'Create new customer group. Lightspeed Retail POST /api/2026-10/customer_groups.',
	},
	'customerGroups.createCustomers': {
		riskLevel: 'write',
		description:
			'Add customers to customer group. Lightspeed Retail POST /api/2026-10/customer_groups/{customer_group_id}/customers.',
	},
	'customerGroups.deleteManyCustomers': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete customers from customer group. Lightspeed Retail DELETE /api/2026-10/customer_groups/{customer_group_id}/customers.',
	},
	'customerGroups.get': {
		riskLevel: 'read',
		description:
			'Get single customer group. Lightspeed Retail GET /api/2026-10/customer_groups/{id}.',
	},
	'customerGroups.list': {
		riskLevel: 'read',
		description:
			'List customer groups. Lightspeed Retail GET /api/2026-10/customer_groups.',
	},
	'customerGroups.listCustomers': {
		riskLevel: 'read',
		description:
			'Get customers for customer group. Lightspeed Retail GET /api/2026-10/customer_groups/{customer_group_id}/customers.',
	},
	'customerGroups.update': {
		riskLevel: 'write',
		description:
			'Update the given customer group. Lightspeed Retail PUT /api/2026-10/customer_groups/{id}.',
	},
	'customerTaxes.createBulk': {
		riskLevel: 'write',
		description:
			'Bulk update customer tax assignments. Lightspeed Retail POST /api/2026-10/customer_taxes/bulk.',
	},
	'customerTaxes.list': {
		riskLevel: 'read',
		description:
			'List customer tax assignments. Lightspeed Retail GET /api/2026-10/customer_taxes.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Create a new customer. Lightspeed Retail POST /api/2026-10/customers.',
	},
	'customers.createAddresses': {
		riskLevel: 'write',
		description:
			'Create a new address for a customer. Lightspeed Retail POST /api/2026-10/customers/{customer_id}/addresses.',
	},
	'customers.createContactChannels': {
		riskLevel: 'write',
		description:
			'Create a contact channel for a customer. Lightspeed Retail POST /api/2026-10/customers/{customer_id}/contact_channels.',
	},
	'customers.createContactChannelsDefault': {
		riskLevel: 'write',
		description:
			'Set the default contact channel. Lightspeed Retail POST /api/2026-10/customers/{customer_id}/contact_channels/default.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a customer. Lightspeed Retail DELETE /api/2026-10/customers/{id}.',
	},
	'customers.deleteAddresses': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an address. Lightspeed Retail DELETE /api/2026-10/customers/{customer_id}/addresses/{address_id}.',
	},
	'customers.deleteContactChannels': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a contact channel. Lightspeed Retail DELETE /api/2026-10/customers/{customer_id}/contact_channels/{contact_channel_id}.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'Get a single customer. Lightspeed Retail GET /api/2026-10/customers/{id}.',
	},
	'customers.getAddresses': {
		riskLevel: 'read',
		description:
			'Get a single address. Lightspeed Retail GET /api/2026-10/customers/{customer_id}/addresses/{address_id}.',
	},
	'customers.getContactChannels': {
		riskLevel: 'read',
		description:
			'Get a contact channel. Lightspeed Retail GET /api/2026-10/customers/{customer_id}/contact_channels/{contact_channel_id}.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'List customers. Lightspeed Retail GET /api/2026-10/customers.',
	},
	'customers.listAddresses': {
		riskLevel: 'read',
		description:
			'List all addresses for a customer. Lightspeed Retail GET /api/2026-10/customers/{customer_id}/addresses.',
	},
	'customers.listContactChannels': {
		riskLevel: 'read',
		description:
			'List contact channels for a customer. Lightspeed Retail GET /api/2026-10/customers/{customer_id}/contact_channels.',
	},
	'customers.update': {
		riskLevel: 'write',
		description:
			'Update a customer. Lightspeed Retail PUT /api/2026-10/customers/{id}.',
	},
	'customers.updateAddresses': {
		riskLevel: 'write',
		description:
			'Update an address. Lightspeed Retail PUT /api/2026-10/customers/{customer_id}/addresses/{address_id}.',
	},
	'customers.updateContactChannels': {
		riskLevel: 'write',
		description:
			'Replace all contact channels of a customer. Lightspeed Retail PUT /api/2026-10/customers/{customer_id}/contact_channels.',
	},
	'customers.updatecustomercontactchannel': {
		riskLevel: 'write',
		description:
			'Update a contact channel. Lightspeed Retail PUT /api/2026-10/customers/{customer_id}/contact_channels/{contact_channel_id}.',
	},
	'discount.create': {
		riskLevel: 'write',
		description:
			'Apply discounts to a sale object. Lightspeed Retail POST /api/2026-10/discount.',
	},
	'fulfillments.createFulfill': {
		riskLevel: 'write',
		description:
			'Fulfill line items within a sale. Lightspeed Retail POST /api/2026-10/fulfillments/{id}/fulfill.',
	},
	'fulfillments.createPack': {
		riskLevel: 'write',
		description:
			'Partial Pack line items within a sale. Lightspeed Retail POST /api/2026-10/fulfillments/{id}/pack.',
	},
	'fulfillments.createPick': {
		riskLevel: 'write',
		description:
			'Partial Pick line items within a sale. Lightspeed Retail POST /api/2026-10/fulfillments/{id}/pick.',
	},
	'fulfillments.list': {
		riskLevel: 'read',
		description:
			'Get Fulfillments Summary. Lightspeed Retail GET /api/2026-10/fulfillments.',
	},
	'fulfillments.listHistory': {
		riskLevel: 'read',
		description:
			'Get Fulfillment History. Lightspeed Retail GET /api/2026-10/fulfillments/{id}/history.',
	},
	'fulfillments.postfulfillsale': {
		riskLevel: 'write',
		description:
			'Fulfill a Sale. Lightspeed Retail POST /api/2026-10/fulfillments/fulfill.',
	},
	'giftCards.create': {
		riskLevel: 'write',
		description:
			'Create gift card. Lightspeed Retail POST /api/2026-10/gift_cards.',
	},
	'giftCards.createTransactions': {
		riskLevel: 'write',
		description:
			'Create a gift card transaction. Lightspeed Retail POST /api/2026-10/gift_cards/{card_number}/transactions.',
	},
	'giftCards.deleteById': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Void gift card by id. Lightspeed Retail DELETE /api/2026-10/gift_cards/by_id/{id}.',
	},
	'giftCards.deleteByNumber': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Void gift card by number. Lightspeed Retail DELETE /api/2026-10/gift_cards/by_number/{card_number}.',
	},
	'giftCards.deleteTransactions': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Reverse gift card transaction. Lightspeed Retail DELETE /api/2026-10/gift_cards/transactions/{transaction_id}.',
	},
	'giftCards.getById': {
		riskLevel: 'read',
		description:
			'Find gift card by id. Lightspeed Retail GET /api/2026-10/gift_cards/by_id/{id}.',
	},
	'giftCards.getByNumber': {
		riskLevel: 'read',
		description:
			'Find gift card by number. Lightspeed Retail GET /api/2026-10/gift_cards/by_number/{card_number}.',
	},
	'giftCards.getTransactions': {
		riskLevel: 'read',
		description:
			'Find gift card by transaction id. Lightspeed Retail GET /api/2026-10/gift_cards/transactions/{transaction_id}.',
	},
	'giftCards.list': {
		riskLevel: 'read',
		description:
			'List gift cards. Lightspeed Retail GET /api/2026-10/gift_cards.',
	},
	'inventory.create': {
		riskLevel: 'write',
		description:
			'List inventory records. Lightspeed Retail POST /api/2026-10/inventory.',
	},
	'inventory.createReorderPoints': {
		riskLevel: 'write',
		description:
			'Set reorder points. Lightspeed Retail POST /api/2026-10/inventory/reorder_points.',
	},
	'inventory.get': {
		riskLevel: 'read',
		description:
			'List inventory records for a single product. Lightspeed Retail GET /api/2026-10/inventory/{product_id}.',
	},
	'inventoryLevels.create': {
		riskLevel: 'write',
		description:
			'List inventory levels. Lightspeed Retail POST /api/2026-10/inventory_levels.',
	},
	'inventoryLevels.get': {
		riskLevel: 'read',
		description:
			'List inventory levels for a single product. Lightspeed Retail GET /api/2026-10/inventory_levels/{product_id}.',
	},
	'loyalty.createAdjustmentsBulk': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Perform a Loyalty Adjustment bulk operation. Lightspeed Retail POST /api/2026-10/loyalty/adjustments/bulk.',
	},
	'outletTaxes.list': {
		riskLevel: 'read',
		description:
			'List outlet product taxes. Lightspeed Retail GET /api/2026-10/outlet_taxes.',
	},
	'outlets.get': {
		riskLevel: 'read',
		description:
			'Get a single outlet. Lightspeed Retail GET /api/2026-10/outlets/{id}.',
	},
	'outlets.list': {
		riskLevel: 'read',
		description: 'List outlets. Lightspeed Retail GET /api/2026-10/outlets.',
	},
	'packingSlip.get': {
		riskLevel: 'read',
		description:
			'Render Packing Slip. Lightspeed Retail GET /api/2026-10/packing_slip/{pickListGroupID}.',
	},
	'partialPackingSlip.create': {
		riskLevel: 'write',
		description:
			'Render Partial Packing Slip. Lightspeed Retail POST /api/2026-10/partial_packing_slip/{pickListGroupID}.',
	},
	'partner.createBillingToken': {
		riskLevel: 'write',
		description:
			'Create a partner subscription token. Lightspeed Retail POST /api/2026-10/partner/billing/token.',
	},
	'partner.createBillingUpdateSubscriptionToken': {
		riskLevel: 'write',
		description:
			'Create a partner update subscription token. Lightspeed Retail POST /api/2026-10/partner/billing/update-subscription/token.',
	},
	'partner.getBillingSubscriptions': {
		riskLevel: 'read',
		description:
			'Get a partner subscription. Lightspeed Retail GET /api/2026-10/partner/billing/subscriptions/{subscription_id}.',
	},
	'partner.getBillingToken': {
		riskLevel: 'read',
		description:
			'Get subscription by token. Lightspeed Retail GET /api/2026-10/partner/billing/token/{partner_subscription_token}.',
	},
	'partner.listBillingSubscriptions': {
		riskLevel: 'read',
		description:
			'List partner subscriptions. Lightspeed Retail GET /api/2026-10/partner/billing/subscriptions.',
	},
	'paymentTypes.list': {
		riskLevel: 'read',
		description:
			'List payment types. Lightspeed Retail GET /api/2026-10/payment_types.',
	},
	'priceBookProducts.list': {
		riskLevel: 'read',
		description:
			'List price book products. Lightspeed Retail GET /api/2026-10/price_book_products.',
	},
	'priceBooks.create': {
		riskLevel: 'write',
		description:
			'Create a single price book. Lightspeed Retail POST /api/2026-10/price_books.',
	},
	'priceBooks.createProducts': {
		riskLevel: 'write',
		description:
			'Add the products to a price book. Lightspeed Retail POST /api/2026-10/price_books/{id}/products.',
	},
	'priceBooks.deleteManyProducts': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete some entries for a price book. Lightspeed Retail DELETE /api/2026-10/price_books/{id}/products.',
	},
	'priceBooks.get': {
		riskLevel: 'read',
		description:
			'Get a single price book. Lightspeed Retail GET /api/2026-10/price_books/{id}.',
	},
	'priceBooks.list': {
		riskLevel: 'read',
		description:
			'List price books. Lightspeed Retail GET /api/2026-10/price_books.',
	},
	'priceBooks.listProducts': {
		riskLevel: 'read',
		description:
			'List price book products per price book. Lightspeed Retail GET /api/2026-10/price_books/{id}/products.',
	},
	'priceBooks.replaceProducts': {
		riskLevel: 'write',
		description:
			'Update the products in a price book. Lightspeed Retail PUT /api/2026-10/price_books/{id}/products.',
	},
	'priceBooks.update': {
		riskLevel: 'write',
		description:
			'Update a single price book. Lightspeed Retail PUT /api/2026-10/price_books/{id}.',
	},
	'priceBooks.updateProducts': {
		riskLevel: 'write',
		description:
			'Update the products in a price book. Lightspeed Retail PATCH /api/2026-10/price_books/{id}/products.',
	},
	'productCategories.createBulk': {
		riskLevel: 'write',
		description:
			'Create and update a product category hierarchy. Lightspeed Retail POST /api/2026-10/product_categories/bulk.',
	},
	'productCategories.deleteManyBulk': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a list of product categories. Lightspeed Retail DELETE /api/2026-10/product_categories/bulk.',
	},
	'productCategories.list': {
		riskLevel: 'read',
		description:
			'List product categories. Lightspeed Retail GET /api/2026-10/product_categories.',
	},
	'productFamilies.create': {
		riskLevel: 'write',
		description:
			'Create product family. Lightspeed Retail POST /api/2026-10/product_families.',
	},
	'productFamilies.createImages': {
		riskLevel: 'write',
		description:
			'Add image to product family. Lightspeed Retail POST /api/2026-10/product_families/{id}/images.',
	},
	'productFamilies.createProducts': {
		riskLevel: 'write',
		description:
			'Add products to product family. Lightspeed Retail POST /api/2026-10/product_families/{id}/products.',
	},
	'productFamilies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete product family. Lightspeed Retail DELETE /api/2026-10/product_families/{id}.',
	},
	'productFamilies.deleteImages': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete product family image. Lightspeed Retail DELETE /api/2026-10/product_families/{id}/images/{image_id}.',
	},
	'productFamilies.get': {
		riskLevel: 'read',
		description:
			'Get product family by ID. Lightspeed Retail GET /api/2026-10/product_families/{id}.',
	},
	'productFamilies.update': {
		riskLevel: 'write',
		description:
			'Update product family. Lightspeed Retail PATCH /api/2026-10/product_families/{id}.',
	},
	'productImages.get': {
		riskLevel: 'read',
		description:
			'Get a single product image data. Lightspeed Retail GET /api/2026-10/product_images/{product_image_id}.',
	},
	'productImages.update': {
		riskLevel: 'write',
		description:
			'Set image position. Lightspeed Retail PUT /api/2026-10/product_images/{product_image_id}.',
	},
	'productTypes.get': {
		riskLevel: 'read',
		description:
			'Get a single product type. Lightspeed Retail GET /api/2026-10/product_types/{id}.',
	},
	'products.createGenerateProductCodes': {
		riskLevel: 'write',
		description:
			'Generate product codes. Lightspeed Retail POST /api/2026-10/products/generate_product_codes.',
	},
	'products.createImages': {
		riskLevel: 'write',
		description:
			'Add image to product. Lightspeed Retail POST /api/2026-10/products/{id}/images.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete product. Lightspeed Retail DELETE /api/2026-10/products/{id}.',
	},
	'products.deleteImages': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete product image. Lightspeed Retail DELETE /api/2026-10/products/{id}/images/{image_id}.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Get product by ID. Lightspeed Retail GET /api/2026-10/products/{id}.',
	},
	'products.list': {
		riskLevel: 'read',
		description: 'List products. Lightspeed Retail GET /api/2026-10/products.',
	},
	'products.listFamily': {
		riskLevel: 'read',
		description:
			'Get product family by product ID. Lightspeed Retail GET /api/2026-10/products/{id}/family.',
	},
	'products.listPriceBookProducts': {
		riskLevel: 'read',
		description:
			'Get a list of price books the given product is in. Lightspeed Retail GET /api/2026-10/products/{id}/price_book_products.',
	},
	'products.update': {
		riskLevel: 'write',
		description:
			'Update product. Lightspeed Retail PATCH /api/2026-10/products/{id}.',
	},
	'promocode.createBulkActive': {
		riskLevel: 'write',
		description:
			'Get the active status of promo codes. Lightspeed Retail POST /api/2026-10/promocode/bulk/active.',
	},
	'promocode.deleteManyBulk': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete promo codes. Lightspeed Retail DELETE /api/2026-10/promocode/bulk.',
	},
	'promotions.create': {
		riskLevel: 'write',
		description:
			'Create a promotion. Lightspeed Retail POST /api/2026-10/promotions.',
	},
	'promotions.get': {
		riskLevel: 'read',
		description:
			'Get a promotion by ID. Lightspeed Retail GET /api/2026-10/promotions/{id}.',
	},
	'promotions.getPromocodes': {
		riskLevel: 'read',
		description:
			'Get the promo codes for a promotion. Lightspeed Retail GET /api/2026-10/promotions/{id}/promocodes.',
	},
	'promotions.list': {
		riskLevel: 'read',
		description:
			'List promotions. Lightspeed Retail GET /api/2026-10/promotions.',
	},
	'promotions.listProducts': {
		riskLevel: 'read',
		description:
			'Get products for a promotion. Lightspeed Retail GET /api/2026-10/promotions/{id}/products.',
	},
	'promotions.listSearch': {
		riskLevel: 'read',
		description:
			'Search promotions. Lightspeed Retail GET /api/2026-10/promotions/search.',
	},
	'promotions.update': {
		riskLevel: 'write',
		description:
			'Update a promotion. Lightspeed Retail PUT /api/2026-10/promotions/{id}.',
	},
	'purchaseOrders.get': {
		riskLevel: 'read',
		description:
			'Get purchase order by ID. Lightspeed Retail GET /api/2026-10/purchase_orders/{purchase_order_id}.',
	},
	'purchaseOrders.list': {
		riskLevel: 'read',
		description:
			'List purchase orders. Lightspeed Retail GET /api/2026-10/purchase_orders.',
	},
	'purchaseOrders.listDeliveries': {
		riskLevel: 'read',
		description:
			'List purchase order deliveries. Lightspeed Retail GET /api/2026-10/purchase_orders/{purchase_order_id}/deliveries.',
	},
	'purchaseOrders.listDeliveriesLineItems': {
		riskLevel: 'read',
		description:
			'List purchase order delivery line items. Lightspeed Retail GET /api/2026-10/purchase_orders/{purchase_order_id}/deliveries/{delivery_id}/line_items.',
	},
	'purchaseOrders.listLineItems': {
		riskLevel: 'read',
		description:
			'List purchase order line items. Lightspeed Retail GET /api/2026-10/purchase_orders/{purchase_order_id}/line_items.',
	},
	'quotes.get': {
		riskLevel: 'read',
		description: 'Get Quote. Lightspeed Retail GET /api/2026-10/quotes/{id}.',
	},
	'quotes.list': {
		riskLevel: 'read',
		description: 'List Quotes. Lightspeed Retail GET /api/2026-10/quotes.',
	},
	'registers.close': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Close a single register. Lightspeed Retail PUT /api/2026-10/registers/{register_id}/actions/close.',
	},
	'registers.get': {
		riskLevel: 'read',
		description:
			'Get a single register. Lightspeed Retail GET /api/2026-10/registers/{id}.',
	},
	'registers.list': {
		riskLevel: 'read',
		description:
			'List registers. Lightspeed Retail GET /api/2026-10/registers.',
	},
	'registers.listPaymentsSummary': {
		riskLevel: 'read',
		description:
			'Get all the payments data associated with a single register. Lightspeed Retail GET /api/2026-10/registers/{id}/payments_summary.',
	},
	'registers.open': {
		riskLevel: 'write',
		description:
			'Open a single register. Lightspeed Retail PUT /api/2026-10/registers/{register_id}/actions/open.',
	},
	'retailer.get': {
		riskLevel: 'read',
		description:
			'Get information about this retailer. Lightspeed Retail GET /api/2026-10/retailer.',
	},
	'sales.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a sale. Lightspeed Retail POST /api/2026-10/sales.',
	},
	'sales.get': {
		riskLevel: 'read',
		description:
			'Get a single sale. Lightspeed Retail GET /api/2026-10/sales/{id}.',
	},
	'sales.list': {
		riskLevel: 'read',
		description: 'List Sales. Lightspeed Retail GET /api/2026-10/sales.',
	},
	'sales.return': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Return a sale. Lightspeed Retail POST /api/2026-10/sales/{id}/actions/return.',
	},
	'sales.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update a sale. Lightspeed Retail PUT /api/2026-10/sales/{id}.',
	},
	'search.list': {
		riskLevel: 'read',
		description:
			'Search for resources. Lightspeed Retail GET /api/2026-10/search.',
	},
	'securityEvents.list': {
		riskLevel: 'read',
		description:
			'List security events for current user. Lightspeed Retail GET /api/2026-10/security_events.',
	},
	'serialnumbers.create': {
		riskLevel: 'write',
		description:
			'Create a serial number. Lightspeed Retail POST /api/2026-10/serialnumbers.',
	},
	'serialnumbers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a serial number. Lightspeed Retail DELETE /api/2026-10/serialnumbers/{id}.',
	},
	'serialnumbers.get': {
		riskLevel: 'read',
		description:
			'Get a single serial number. Lightspeed Retail GET /api/2026-10/serialnumbers/{id}.',
	},
	'serialnumbers.list': {
		riskLevel: 'read',
		description:
			'List serial numbers. Lightspeed Retail GET /api/2026-10/serialnumbers.',
	},
	'serviceItems.getCustomer': {
		riskLevel: 'read',
		description:
			"List a customer's service items. Lightspeed Retail GET /api/2026-10/service_items/customer/{customer_id}.",
	},
	'serviceStatuses.create': {
		riskLevel: 'write',
		description:
			'Create a service status. Lightspeed Retail POST /api/2026-10/service_statuses.',
	},
	'serviceStatuses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a service status. Lightspeed Retail DELETE /api/2026-10/service_statuses/{id}.',
	},
	'serviceStatuses.get': {
		riskLevel: 'read',
		description:
			'Get a service status. Lightspeed Retail GET /api/2026-10/service_statuses/{id}.',
	},
	'serviceStatuses.list': {
		riskLevel: 'read',
		description:
			'List service statuses. Lightspeed Retail GET /api/2026-10/service_statuses.',
	},
	'serviceStatuses.update': {
		riskLevel: 'write',
		description:
			'Update a service status. Lightspeed Retail PATCH /api/2026-10/service_statuses/{id}.',
	},
	'services.create': {
		riskLevel: 'write',
		description:
			'Create a service order. Lightspeed Retail POST /api/2026-10/services.',
	},
	'services.get': {
		riskLevel: 'read',
		description:
			'Get service. Lightspeed Retail GET /api/2026-10/services/{id}.',
	},
	'services.list': {
		riskLevel: 'read',
		description: 'List services. Lightspeed Retail GET /api/2026-10/services.',
	},
	'servicesAgenda.getOutlet': {
		riskLevel: 'read',
		description:
			'Get services agenda by outlet. Lightspeed Retail GET /api/2026-10/services_agenda/outlet/{outlet_id}.',
	},
	'shifts.list': {
		riskLevel: 'read',
		description: 'List shifts. Lightspeed Retail GET /api/2026-10/shifts.',
	},
	'stockAdjustments.create': {
		riskLevel: 'write',
		description:
			'Create stock adjustments. Lightspeed Retail POST /api/2026-10/stock_adjustments.',
	},
	'stockAdjustments.list': {
		riskLevel: 'read',
		description:
			'List stock adjustments. Lightspeed Retail GET /api/2026-10/stock_adjustments.',
	},
	'storeCredits.createBalancesBulk': {
		riskLevel: 'read',
		description:
			'Bulk Store Credit customers balances. Lightspeed Retail POST /api/2026-10/store_credits/balances-bulk.',
	},
	'storeCredits.createBulk': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Bulk Store Credit customers. Lightspeed Retail POST /api/2026-10/store_credits/bulk.',
	},
	'storeCredits.createHold': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a store credit HOLD transaction. Lightspeed Retail POST /api/2026-10/store_credits/{customer_id}/hold.',
	},
	'storeCredits.createHoldReverse': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Reverse a store credit HOLD transaction. Lightspeed Retail POST /api/2026-10/store_credits/{customer_id}/hold/reverse.',
	},
	'storeCredits.createTransactions': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a store credit transaction. Lightspeed Retail POST /api/2026-10/store_credits/{customer_id}/transactions.',
	},
	'storeCredits.get': {
		riskLevel: 'read',
		description:
			'Store Credit operations and a balance of a customer. Lightspeed Retail GET /api/2026-10/store_credits/{customer_id}.',
	},
	'storeCredits.list': {
		riskLevel: 'read',
		description:
			'Get store credit usage for the store. Lightspeed Retail GET /api/2026-10/store_credits.',
	},
	'storeCredits.listBalance': {
		riskLevel: 'read',
		description:
			'Store Credit balance of a customer. Lightspeed Retail GET /api/2026-10/store_credits/{customer_id}/balance.',
	},
	'storeCredits.listReport': {
		riskLevel: 'read',
		description:
			'Store credit report. Lightspeed Retail GET /api/2026-10/store_credits/report.',
	},
	'suppliers.create': {
		riskLevel: 'write',
		description:
			'Create new supplier. Lightspeed Retail POST /api/2026-10/suppliers.',
	},
	'suppliers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a single supplier. Lightspeed Retail DELETE /api/2026-10/suppliers/{supplier_id}.',
	},
	'suppliers.get': {
		riskLevel: 'read',
		description:
			'Get a single supplier. Lightspeed Retail GET /api/2026-10/suppliers/{supplier_id}.',
	},
	'suppliers.list': {
		riskLevel: 'read',
		description:
			'List suppliers. Lightspeed Retail GET /api/2026-10/suppliers.',
	},
	'suppliers.update': {
		riskLevel: 'write',
		description:
			'Update a supplier. Lightspeed Retail PUT /api/2026-10/suppliers/{supplier_id}.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create tag. Lightspeed Retail POST /api/2026-10/tags.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a single tag. Lightspeed Retail DELETE /api/2026-10/tags/{tag_id}.',
	},
	'tags.get': {
		riskLevel: 'read',
		description:
			'Get a single tag. Lightspeed Retail GET /api/2026-10/tags/{tag_id}.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'List tags. Lightspeed Retail GET /api/2026-10/tags.',
	},
	'tags.update': {
		riskLevel: 'write',
		description:
			'Update a single tag. Lightspeed Retail PUT /api/2026-10/tags/{tag_id}.',
	},
	'taxes.create': {
		riskLevel: 'write',
		description: 'Create tax. Lightspeed Retail POST /api/2026-10/taxes.',
	},
	'taxes.get': {
		riskLevel: 'read',
		description:
			'Get a single tax. Lightspeed Retail GET /api/2026-10/taxes/{id}.',
	},
	'taxes.list': {
		riskLevel: 'read',
		description: 'List taxes. Lightspeed Retail GET /api/2026-10/taxes.',
	},
	'user.list': {
		riskLevel: 'read',
		description: 'Get current user. Lightspeed Retail GET /api/2026-10/user.',
	},
	'users.createBulk': {
		riskLevel: 'write',
		description:
			'Get multiple users by id. Lightspeed Retail POST /api/2026-10/users/bulk.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a single user. Lightspeed Retail DELETE /api/2026-10/users/{id}.',
	},
	'users.deleteManySessions': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete user sessions. Lightspeed Retail DELETE /api/2026-10/users/{id}/sessions.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Get a single user. Lightspeed Retail GET /api/2026-10/users/{id}.',
	},
	'users.getSaleTotals': {
		riskLevel: 'read',
		description:
			'Get the sales totals for a single user. Lightspeed Retail GET /api/2026-10/users/{id}/sale_totals.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users. Lightspeed Retail GET /api/2026-10/users.',
	},
	'variantAttributes.create': {
		riskLevel: 'write',
		description:
			'Create a Variant Attribute. Lightspeed Retail POST /api/2026-10/variant_attributes.',
	},
	'variantAttributes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a variant attribute. Lightspeed Retail DELETE /api/2026-10/variant_attributes/{attribute_id}.',
	},
	'variantAttributes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single Variant Attribute. Lightspeed Retail GET /api/2026-10/variant_attributes/{attribute_id}.',
	},
	'variantAttributes.list': {
		riskLevel: 'read',
		description:
			'Retrieve all Variant Attributes. Lightspeed Retail GET /api/2026-10/variant_attributes.',
	},
	'variantAttributes.update': {
		riskLevel: 'write',
		description:
			"Update a Variant Attribute's. Lightspeed Retail PUT /api/2026-10/variant_attributes/{attribute_id}.",
	},
	'webhooks.create': {
		riskLevel: 'write',
		description:
			'Create Webhook. Lightspeed Retail POST /api/2026-10/webhooks.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Webhook. Lightspeed Retail DELETE /api/2026-10/webhooks/{id}.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Get Webhook. Lightspeed Retail GET /api/2026-10/webhooks/{id}.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List webhooks. Lightspeed Retail GET /api/2026-10/webhooks.',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description:
			'Update Webhook. Lightspeed Retail PUT /api/2026-10/webhooks/{id}.',
	},
	'workflows.createCustomFields': {
		riskLevel: 'write',
		description:
			'Define a new custom field. Lightspeed Retail POST /api/2026-10/workflows/custom_fields.',
	},
	'workflows.createCustomFieldsValues': {
		riskLevel: 'write',
		description:
			'Set new custom field values. Lightspeed Retail POST /api/2026-10/workflows/custom_fields/values.',
	},
	'workflows.createRemoteRules': {
		riskLevel: 'write',
		description:
			'Create remote rule. Lightspeed Retail POST /api/2026-10/workflows/remote_rules.',
	},
	'workflows.createRules': {
		riskLevel: 'write',
		description:
			'Create rule. Lightspeed Retail POST /api/2026-10/workflows/rules.',
	},
	'workflows.deleteCustomFields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a custom field. Lightspeed Retail DELETE /api/2026-10/workflows/custom_fields/{id}.',
	},
	'workflows.deleteRemoteRules': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a remote rule. Lightspeed Retail DELETE /api/2026-10/workflows/remote_rules/{id}.',
	},
	'workflows.deleteRules': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a business rule. Lightspeed Retail DELETE /api/2026-10/workflows/rules/{id}.',
	},
	'workflows.listCustomFields': {
		riskLevel: 'read',
		description:
			'List custom field definitions. Lightspeed Retail GET /api/2026-10/workflows/custom_fields.',
	},
	'workflows.listCustomFieldsValues': {
		riskLevel: 'read',
		description:
			'List custom field values. Lightspeed Retail GET /api/2026-10/workflows/custom_fields/values.',
	},
	'workflows.listRemoteRules': {
		riskLevel: 'read',
		description:
			'List remote rules. Lightspeed Retail GET /api/2026-10/workflows/remote_rules.',
	},
	'workflows.listRules': {
		riskLevel: 'read',
		description:
			'List rules. Lightspeed Retail GET /api/2026-10/workflows/rules.',
	},
	'workflows.updateCustomFields': {
		riskLevel: 'write',
		description:
			'Update a custom field. Lightspeed Retail PUT /api/2026-10/workflows/custom_fields/{id}.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof lightspeedretailEndpointsNested
>;
