// Generated with endpoints/operation-types.ts from Printful's OpenAPI spec:
// one entry per operation in printful-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { printfulSchemaEntry } from './openapi-schema';
import { createPrintfulOperation as op } from './operations';

export const printfulEndpointsNested = {
	approvalSheets: {
		download: op('approvalSheets.download'),
		list: op('approvalSheets.list'),
	},
	catalog: {
		getCategories: op('catalog.getCategories'),
		getCategory: op('catalog.getCategory'),
		getProduct: op('catalog.getProduct'),
		getProductAvailability: op('catalog.getProductAvailability'),
		getProductPrices: op('catalog.getProductPrices'),
		getSizeGuide: op('catalog.getSizeGuide'),
		getVariant: op('catalog.getVariant'),
		getVariantAvailability: op('catalog.getVariantAvailability'),
		getVariantPrices: op('catalog.getVariantPrices'),
		listMockupStyles: op('catalog.listMockupStyles'),
		listMockupTemplates: op('catalog.listMockupTemplates'),
		listProductCategories: op('catalog.listProductCategories'),
		listProductImages: op('catalog.listProductImages'),
		listProducts: op('catalog.listProducts'),
		listShippingCountries: op('catalog.listShippingCountries'),
		listVariantImages: op('catalog.listVariantImages'),
		listVariants: op('catalog.listVariants'),
	},
	countries: {
		list: op('countries.list'),
	},
	files: {
		create: op('files.create'),
		get: op('files.get'),
	},
	legacyApprovalSheets: {
		approveDesign: op('legacyApprovalSheets.approveDesign'),
		list: op('legacyApprovalSheets.list'),
		submitApprovalSheetBulkChanges: op(
			'legacyApprovalSheets.submitApprovalSheetBulkChanges',
		),
		submitApprovalSheetChanges: op(
			'legacyApprovalSheets.submitApprovalSheetChanges',
		),
	},
	legacyCatalog: {
		getCategories: op('legacyCatalog.getCategories'),
		getCategory: op('legacyCatalog.getCategory'),
		getProduct: op('legacyCatalog.getProduct'),
		getSizeGuide: op('legacyCatalog.getSizeGuide'),
		getVariant: op('legacyCatalog.getVariant'),
		listProducts: op('legacyCatalog.listProducts'),
	},
	legacyCountries: {
		list: op('legacyCountries.list'),
	},
	legacyFiles: {
		create: op('legacyFiles.create'),
		get: op('legacyFiles.get'),
		threadColors: op('legacyFiles.threadColors'),
	},
	legacyMockups: {
		createGeneratorTask: op('legacyMockups.createGeneratorTask'),
		getPrintfiles: op('legacyMockups.getPrintfiles'),
		getTask: op('legacyMockups.getTask'),
		getTemplates: op('legacyMockups.getTemplates'),
	},
	legacyOrders: {
		cancel: op('legacyOrders.cancel'),
		confirm: op('legacyOrders.confirm'),
		create: op('legacyOrders.create'),
		estimateCosts: op('legacyOrders.estimateCosts'),
		get: op('legacyOrders.get'),
		list: op('legacyOrders.list'),
		update: op('legacyOrders.update'),
	},
	legacyScopes: {
		list: op('legacyScopes.list'),
	},
	legacyShipping: {
		calculateRates: op('legacyShipping.calculateRates'),
	},
	legacyStores: {
		changePackingSlip: op('legacyStores.changePackingSlip'),
		get: op('legacyStores.get'),
		list: op('legacyStores.list'),
	},
	legacyWarehouseProducts: {
		get: op('legacyWarehouseProducts.get'),
		list: op('legacyWarehouseProducts.list'),
	},
	legacyWebhooks: {
		configure: op('legacyWebhooks.configure'),
		disable: op('legacyWebhooks.disable'),
		get: op('legacyWebhooks.get'),
	},
	mockups: {
		createTasks: op('mockups.createTasks'),
		listTasks: op('mockups.listTasks'),
	},
	orders: {
		cancel: op('orders.cancel'),
		confirm: op('orders.confirm'),
		create: op('orders.create'),
		createItem: op('orders.createItem'),
		deleteItem: op('orders.deleteItem'),
		estimateCosts: op('orders.estimateCosts'),
		get: op('orders.get'),
		getEstimation: op('orders.getEstimation'),
		getInvoice: op('orders.getInvoice'),
		getItem: op('orders.getItem'),
		list: op('orders.list'),
		listItems: op('orders.listItems'),
		listShipments: op('orders.listShipments'),
		update: op('orders.update'),
		updateItem: op('orders.updateItem'),
	},
	productTemplates: {
		delete: op('productTemplates.delete'),
		get: op('productTemplates.get'),
		list: op('productTemplates.list'),
	},
	products: {
		create: op('products.create'),
		createSyncVariant: op('products.createSyncVariant'),
		delete: op('products.delete'),
		deleteSyncVariant: op('products.deleteSyncVariant'),
		get: op('products.get'),
		getSyncVariantById: op('products.getSyncVariantById'),
		list: op('products.list'),
		update: op('products.update'),
		updateSyncVariant: op('products.updateSyncVariant'),
	},
	reports: {
		getStatistics: op('reports.getStatistics'),
	},
	scopes: {
		list: op('scopes.list'),
	},
	shipping: {
		calculateRates: op('shipping.calculateRates'),
	},
	stores: {
		get: op('stores.get'),
		getReports: op('stores.getReports'),
		list: op('stores.list'),
	},
	syncProducts: {
		delete: op('syncProducts.delete'),
		deleteStoreSyncVariant: op('syncProducts.deleteStoreSyncVariant'),
		get: op('syncProducts.get'),
		getStoreSyncVariantById: op('syncProducts.getStoreSyncVariantById'),
		list: op('syncProducts.list'),
		updateStoreSyncVariant: op('syncProducts.updateStoreSyncVariant'),
	},
	tax: {
		getTaxCountries: op('tax.getTaxCountries'),
	},
	warehouseProducts: {
		get: op('warehouseProducts.get'),
		list: op('warehouseProducts.list'),
	},
	webhooks: {
		configure: op('webhooks.configure'),
		configureEvent: op('webhooks.configureEvent'),
		disable: op('webhooks.disable'),
		disableEvent: op('webhooks.disableEvent'),
		get: op('webhooks.get'),
		getEvent: op('webhooks.getEvent'),
	},
} as const;

export const printfulEndpointSchemas = {
	'approvalSheets.download': printfulSchemaEntry('approvalSheets.download'),
	'approvalSheets.list': printfulSchemaEntry('approvalSheets.list'),
	'catalog.getCategories': printfulSchemaEntry('catalog.getCategories'),
	'catalog.getCategory': printfulSchemaEntry('catalog.getCategory'),
	'catalog.getProduct': printfulSchemaEntry('catalog.getProduct'),
	'catalog.getProductAvailability': printfulSchemaEntry(
		'catalog.getProductAvailability',
	),
	'catalog.getProductPrices': printfulSchemaEntry('catalog.getProductPrices'),
	'catalog.getSizeGuide': printfulSchemaEntry('catalog.getSizeGuide'),
	'catalog.getVariant': printfulSchemaEntry('catalog.getVariant'),
	'catalog.getVariantAvailability': printfulSchemaEntry(
		'catalog.getVariantAvailability',
	),
	'catalog.getVariantPrices': printfulSchemaEntry('catalog.getVariantPrices'),
	'catalog.listMockupStyles': printfulSchemaEntry('catalog.listMockupStyles'),
	'catalog.listMockupTemplates': printfulSchemaEntry(
		'catalog.listMockupTemplates',
	),
	'catalog.listProductCategories': printfulSchemaEntry(
		'catalog.listProductCategories',
	),
	'catalog.listProductImages': printfulSchemaEntry('catalog.listProductImages'),
	'catalog.listProducts': printfulSchemaEntry('catalog.listProducts'),
	'catalog.listShippingCountries': printfulSchemaEntry(
		'catalog.listShippingCountries',
	),
	'catalog.listVariantImages': printfulSchemaEntry('catalog.listVariantImages'),
	'catalog.listVariants': printfulSchemaEntry('catalog.listVariants'),
	'countries.list': printfulSchemaEntry('countries.list'),
	'files.create': printfulSchemaEntry('files.create'),
	'files.get': printfulSchemaEntry('files.get'),
	'legacyApprovalSheets.approveDesign': printfulSchemaEntry(
		'legacyApprovalSheets.approveDesign',
	),
	'legacyApprovalSheets.list': printfulSchemaEntry('legacyApprovalSheets.list'),
	'legacyApprovalSheets.submitApprovalSheetBulkChanges': printfulSchemaEntry(
		'legacyApprovalSheets.submitApprovalSheetBulkChanges',
	),
	'legacyApprovalSheets.submitApprovalSheetChanges': printfulSchemaEntry(
		'legacyApprovalSheets.submitApprovalSheetChanges',
	),
	'legacyCatalog.getCategories': printfulSchemaEntry(
		'legacyCatalog.getCategories',
	),
	'legacyCatalog.getCategory': printfulSchemaEntry('legacyCatalog.getCategory'),
	'legacyCatalog.getProduct': printfulSchemaEntry('legacyCatalog.getProduct'),
	'legacyCatalog.getSizeGuide': printfulSchemaEntry(
		'legacyCatalog.getSizeGuide',
	),
	'legacyCatalog.getVariant': printfulSchemaEntry('legacyCatalog.getVariant'),
	'legacyCatalog.listProducts': printfulSchemaEntry(
		'legacyCatalog.listProducts',
	),
	'legacyCountries.list': printfulSchemaEntry('legacyCountries.list'),
	'legacyFiles.create': printfulSchemaEntry('legacyFiles.create'),
	'legacyFiles.get': printfulSchemaEntry('legacyFiles.get'),
	'legacyFiles.threadColors': printfulSchemaEntry('legacyFiles.threadColors'),
	'legacyMockups.createGeneratorTask': printfulSchemaEntry(
		'legacyMockups.createGeneratorTask',
	),
	'legacyMockups.getPrintfiles': printfulSchemaEntry(
		'legacyMockups.getPrintfiles',
	),
	'legacyMockups.getTask': printfulSchemaEntry('legacyMockups.getTask'),
	'legacyMockups.getTemplates': printfulSchemaEntry(
		'legacyMockups.getTemplates',
	),
	'legacyOrders.cancel': printfulSchemaEntry('legacyOrders.cancel'),
	'legacyOrders.confirm': printfulSchemaEntry('legacyOrders.confirm'),
	'legacyOrders.create': printfulSchemaEntry('legacyOrders.create'),
	'legacyOrders.estimateCosts': printfulSchemaEntry(
		'legacyOrders.estimateCosts',
	),
	'legacyOrders.get': printfulSchemaEntry('legacyOrders.get'),
	'legacyOrders.list': printfulSchemaEntry('legacyOrders.list'),
	'legacyOrders.update': printfulSchemaEntry('legacyOrders.update'),
	'legacyScopes.list': printfulSchemaEntry('legacyScopes.list'),
	'legacyShipping.calculateRates': printfulSchemaEntry(
		'legacyShipping.calculateRates',
	),
	'legacyStores.changePackingSlip': printfulSchemaEntry(
		'legacyStores.changePackingSlip',
	),
	'legacyStores.get': printfulSchemaEntry('legacyStores.get'),
	'legacyStores.list': printfulSchemaEntry('legacyStores.list'),
	'legacyWarehouseProducts.get': printfulSchemaEntry(
		'legacyWarehouseProducts.get',
	),
	'legacyWarehouseProducts.list': printfulSchemaEntry(
		'legacyWarehouseProducts.list',
	),
	'legacyWebhooks.configure': printfulSchemaEntry('legacyWebhooks.configure'),
	'legacyWebhooks.disable': printfulSchemaEntry('legacyWebhooks.disable'),
	'legacyWebhooks.get': printfulSchemaEntry('legacyWebhooks.get'),
	'mockups.createTasks': printfulSchemaEntry('mockups.createTasks'),
	'mockups.listTasks': printfulSchemaEntry('mockups.listTasks'),
	'orders.cancel': printfulSchemaEntry('orders.cancel'),
	'orders.confirm': printfulSchemaEntry('orders.confirm'),
	'orders.create': printfulSchemaEntry('orders.create'),
	'orders.createItem': printfulSchemaEntry('orders.createItem'),
	'orders.deleteItem': printfulSchemaEntry('orders.deleteItem'),
	'orders.estimateCosts': printfulSchemaEntry('orders.estimateCosts'),
	'orders.get': printfulSchemaEntry('orders.get'),
	'orders.getEstimation': printfulSchemaEntry('orders.getEstimation'),
	'orders.getInvoice': printfulSchemaEntry('orders.getInvoice'),
	'orders.getItem': printfulSchemaEntry('orders.getItem'),
	'orders.list': printfulSchemaEntry('orders.list'),
	'orders.listItems': printfulSchemaEntry('orders.listItems'),
	'orders.listShipments': printfulSchemaEntry('orders.listShipments'),
	'orders.update': printfulSchemaEntry('orders.update'),
	'orders.updateItem': printfulSchemaEntry('orders.updateItem'),
	'productTemplates.delete': printfulSchemaEntry('productTemplates.delete'),
	'productTemplates.get': printfulSchemaEntry('productTemplates.get'),
	'productTemplates.list': printfulSchemaEntry('productTemplates.list'),
	'products.create': printfulSchemaEntry('products.create'),
	'products.createSyncVariant': printfulSchemaEntry(
		'products.createSyncVariant',
	),
	'products.delete': printfulSchemaEntry('products.delete'),
	'products.deleteSyncVariant': printfulSchemaEntry(
		'products.deleteSyncVariant',
	),
	'products.get': printfulSchemaEntry('products.get'),
	'products.getSyncVariantById': printfulSchemaEntry(
		'products.getSyncVariantById',
	),
	'products.list': printfulSchemaEntry('products.list'),
	'products.update': printfulSchemaEntry('products.update'),
	'products.updateSyncVariant': printfulSchemaEntry(
		'products.updateSyncVariant',
	),
	'reports.getStatistics': printfulSchemaEntry('reports.getStatistics'),
	'scopes.list': printfulSchemaEntry('scopes.list'),
	'shipping.calculateRates': printfulSchemaEntry('shipping.calculateRates'),
	'stores.get': printfulSchemaEntry('stores.get'),
	'stores.getReports': printfulSchemaEntry('stores.getReports'),
	'stores.list': printfulSchemaEntry('stores.list'),
	'syncProducts.delete': printfulSchemaEntry('syncProducts.delete'),
	'syncProducts.deleteStoreSyncVariant': printfulSchemaEntry(
		'syncProducts.deleteStoreSyncVariant',
	),
	'syncProducts.get': printfulSchemaEntry('syncProducts.get'),
	'syncProducts.getStoreSyncVariantById': printfulSchemaEntry(
		'syncProducts.getStoreSyncVariantById',
	),
	'syncProducts.list': printfulSchemaEntry('syncProducts.list'),
	'syncProducts.updateStoreSyncVariant': printfulSchemaEntry(
		'syncProducts.updateStoreSyncVariant',
	),
	'tax.getTaxCountries': printfulSchemaEntry('tax.getTaxCountries'),
	'warehouseProducts.get': printfulSchemaEntry('warehouseProducts.get'),
	'warehouseProducts.list': printfulSchemaEntry('warehouseProducts.list'),
	'webhooks.configure': printfulSchemaEntry('webhooks.configure'),
	'webhooks.configureEvent': printfulSchemaEntry('webhooks.configureEvent'),
	'webhooks.disable': printfulSchemaEntry('webhooks.disable'),
	'webhooks.disableEvent': printfulSchemaEntry('webhooks.disableEvent'),
	'webhooks.get': printfulSchemaEntry('webhooks.get'),
	'webhooks.getEvent': printfulSchemaEntry('webhooks.getEvent'),
} satisfies RequiredPluginEndpointSchemas<typeof printfulEndpointsNested>;

export const printfulEndpointMeta = {
	'approvalSheets.download': {
		riskLevel: 'read',
		description:
			'Download approval sheet PDF. Printful GET /v2/approval-sheets/{confirm_hash}/download.',
	},
	'approvalSheets.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of approval sheets. Printful GET /v2/approval-sheets.',
	},
	'catalog.getCategories': {
		riskLevel: 'read',
		description:
			'Retrieve a list of catalog categories. Printful GET /v2/catalog-categories.',
	},
	'catalog.getCategory': {
		riskLevel: 'read',
		description:
			'Retrieve information about specific category. Printful GET /v2/catalog-categories/{id}.',
	},
	'catalog.getProduct': {
		riskLevel: 'read',
		description:
			'Retrieve a single catalog product. Printful GET /v2/catalog-products/{id}.',
	},
	'catalog.getProductAvailability': {
		riskLevel: 'read',
		description:
			'Retrieve catalog product stock availability. Printful GET /v2/catalog-products/{id}/availability.',
	},
	'catalog.getProductPrices': {
		riskLevel: 'read',
		description:
			'Retrieve catalog product prices. Printful GET /v2/catalog-products/{id}/prices.',
	},
	'catalog.getSizeGuide': {
		riskLevel: 'read',
		description:
			'Retrieve size guide for a catalog product. Printful GET /v2/catalog-products/{id}/sizes.',
	},
	'catalog.getVariant': {
		riskLevel: 'read',
		description:
			'Retrieve information about specific catalog variant. Printful GET /v2/catalog-variants/{id}.',
	},
	'catalog.getVariantAvailability': {
		riskLevel: 'read',
		description:
			'Retrieve catalog variant stock availability. Printful GET /v2/catalog-variants/{id}/availability.',
	},
	'catalog.getVariantPrices': {
		riskLevel: 'read',
		description:
			'Retrieve pricing information for the catalog variant. Printful GET /v2/catalog-variants/{id}/prices.',
	},
	'catalog.listMockupStyles': {
		riskLevel: 'read',
		description:
			'Retrieve catalog product mockup styles. Printful GET /v2/catalog-products/{id}/mockup-styles.',
	},
	'catalog.listMockupTemplates': {
		riskLevel: 'read',
		description:
			'Retrieve catalog product mockup templates. Printful GET /v2/catalog-products/{id}/mockup-templates.',
	},
	'catalog.listProductCategories': {
		riskLevel: 'read',
		description:
			'Retrieve a list of catalog product categories. Printful GET /v2/catalog-products/{id}/catalog-categories.',
	},
	'catalog.listProductImages': {
		riskLevel: 'read',
		description:
			'Retrieve blank images for a catalog product. Printful GET /v2/catalog-products/{id}/images.',
	},
	'catalog.listProducts': {
		riskLevel: 'read',
		description:
			'Retrieve a list of catalog products. Printful GET /v2/catalog-products.',
	},
	'catalog.listShippingCountries': {
		riskLevel: 'read',
		description:
			'Retrieve the shipping countries for a Product. Printful GET /v2/catalog-products/{id}/shipping-countries.',
	},
	'catalog.listVariantImages': {
		riskLevel: 'read',
		description:
			'Retrieve blank images for a catalog variant. Printful GET /v2/catalog-variants/{id}/images.',
	},
	'catalog.listVariants': {
		riskLevel: 'read',
		description:
			'Retrieve information about catalog product variants. Printful GET /v2/catalog-products/{id}/catalog-variants.',
	},
	'countries.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of countries. Printful GET /v2/countries.',
	},
	'files.create': {
		riskLevel: 'write',
		description: 'Add a new file. Printful POST /v2/files.',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single file from the file library. Printful GET /v2/files/{id}.',
	},
	'legacyApprovalSheets.approveDesign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Approve a design. Printful POST /approval-sheets.',
	},
	'legacyApprovalSheets.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of approval sheets. Printful GET /approval-sheets.',
	},
	'legacyApprovalSheets.submitApprovalSheetBulkChanges': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Submit changes to an approval sheets in bulk. Printful POST /approval-sheets/bulk-changes.',
	},
	'legacyApprovalSheets.submitApprovalSheetChanges': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Submit changes to an approval sheet. Printful POST /approval-sheets/changes.',
	},
	'legacyCatalog.getCategories': {
		riskLevel: 'read',
		description: 'Get Categories. Printful GET /categories.',
	},
	'legacyCatalog.getCategory': {
		riskLevel: 'read',
		description: 'Get Category. Printful GET /categories/{id}.',
	},
	'legacyCatalog.getProduct': {
		riskLevel: 'read',
		description: 'Get Product. Printful GET /products/{id}.',
	},
	'legacyCatalog.getSizeGuide': {
		riskLevel: 'read',
		description: 'Get Product Size Guide. Printful GET /products/{id}/sizes.',
	},
	'legacyCatalog.getVariant': {
		riskLevel: 'read',
		description: 'Get Variant. Printful GET /products/variant/{id}.',
	},
	'legacyCatalog.listProducts': {
		riskLevel: 'read',
		description: 'Get Products. Printful GET /products.',
	},
	'legacyCountries.list': {
		riskLevel: 'read',
		description: 'Retrieve country list. Printful GET /countries.',
	},
	'legacyFiles.create': {
		riskLevel: 'write',
		description: 'Add a new file. Printful POST /files.',
	},
	'legacyFiles.get': {
		riskLevel: 'read',
		description: 'Get file. Printful GET /files/{id}.',
	},
	'legacyFiles.threadColors': {
		riskLevel: 'read',
		description:
			'Return available thread colors from provided image URL. Printful POST /files/thread-colors.',
	},
	'legacyMockups.createGeneratorTask': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a mockup generation task. Printful POST /mockup-generator/create-task/{id}.',
	},
	'legacyMockups.getPrintfiles': {
		riskLevel: 'read',
		description:
			'Retrieve product variant printfiles. Printful GET /mockup-generator/printfiles/{id}.',
	},
	'legacyMockups.getTask': {
		riskLevel: 'read',
		description:
			'Mockup generation task result. Printful GET /mockup-generator/task.',
	},
	'legacyMockups.getTemplates': {
		riskLevel: 'read',
		description:
			'Layout templates. Printful GET /mockup-generator/templates/{id}.',
	},
	'legacyOrders.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel an order. Printful DELETE /orders/{id}.',
	},
	'legacyOrders.confirm': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Confirm draft for fulfillment. Printful POST /orders/{id}/confirm.',
	},
	'legacyOrders.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a new order. Printful POST /orders.',
	},
	'legacyOrders.estimateCosts': {
		riskLevel: 'read',
		description: 'Estimate order costs. Printful POST /orders/estimate-costs.',
	},
	'legacyOrders.get': {
		riskLevel: 'read',
		description: 'Get order data. Printful GET /orders/{id}.',
	},
	'legacyOrders.list': {
		riskLevel: 'read',
		description: 'Get list of orders. Printful GET /orders.',
	},
	'legacyOrders.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update order data. Printful PUT /orders/{id}.',
	},
	'legacyScopes.list': {
		riskLevel: 'read',
		description: 'Get scopes for token. Printful GET /oauth/scopes.',
	},
	'legacyShipping.calculateRates': {
		riskLevel: 'read',
		description: 'Calculate shipping rates. Printful POST /shipping/rates.',
	},
	'legacyStores.changePackingSlip': {
		riskLevel: 'write',
		description: 'Change packing slip. Printful POST /store/packing-slip.',
	},
	'legacyStores.get': {
		riskLevel: 'read',
		description:
			'Get basic information about a store. Printful GET /stores/{id}.',
	},
	'legacyStores.list': {
		riskLevel: 'read',
		description: 'Get basic information about stores. Printful GET /stores.',
	},
	'legacyWarehouseProducts.get': {
		riskLevel: 'read',
		description:
			'Get warehouse product data. Printful GET /warehouse/products/{id}.',
	},
	'legacyWarehouseProducts.list': {
		riskLevel: 'read',
		description:
			'Get a list of your warehouse products. Printful GET /warehouse/products.',
	},
	'legacyWebhooks.configure': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Set up webhook configuration. Printful POST /webhooks.',
	},
	'legacyWebhooks.disable': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disable webhook support. Printful DELETE /webhooks.',
	},
	'legacyWebhooks.get': {
		riskLevel: 'read',
		description: 'Get webhook configuration. Printful GET /webhooks.',
	},
	'mockups.createTasks': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create Mockup Generator tasks. Printful POST /v2/mockup-tasks.',
	},
	'mockups.listTasks': {
		riskLevel: 'read',
		description:
			'Retrieve Mockup Generator tasks. Printful GET /v2/mockup-tasks.',
	},
	'orders.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an order. Printful DELETE /v2/orders/{order_id}.',
	},
	'orders.confirm': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Confirm an order. Printful POST /v2/orders/{order_id}/confirmation.',
	},
	'orders.create': {
		riskLevel: 'write',
		description: 'Create a new order. Printful POST /v2/orders.',
	},
	'orders.createItem': {
		riskLevel: 'write',
		description:
			'Create a new order item. Printful POST /v2/orders/{order_id}/order-items.',
	},
	'orders.deleteItem': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Order Item. Printful DELETE /v2/orders/{order_id}/order-items/{order_item_id}.',
	},
	'orders.estimateCosts': {
		riskLevel: 'read',
		description:
			'Create a new order estimation task. Printful POST /v2/order-estimation-tasks.',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Retrieve a single order. Printful GET /v2/orders/{order_id}.',
	},
	'orders.getEstimation': {
		riskLevel: 'read',
		description:
			'Retrieve an order estimation task. Printful GET /v2/order-estimation-tasks.',
	},
	'orders.getInvoice': {
		riskLevel: 'read',
		description:
			'Retrieve an invoice. Printful GET /v2/orders/{order_id}/invoices.',
	},
	'orders.getItem': {
		riskLevel: 'read',
		description:
			'Retrieve a single order item. Printful GET /v2/orders/{order_id}/order-items/{order_item_id}.',
	},
	'orders.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of orders. Printful GET /v2/orders.',
	},
	'orders.listItems': {
		riskLevel: 'read',
		description:
			'Retrieve a list of order items. Printful GET /v2/orders/{order_id}/order-items.',
	},
	'orders.listShipments': {
		riskLevel: 'read',
		description:
			'Retrieve a list of shipments. Printful GET /v2/orders/{order_id}/shipments.',
	},
	'orders.update': {
		riskLevel: 'write',
		description: 'Update an order. Printful PATCH /v2/orders/{order_id}.',
	},
	'orders.updateItem': {
		riskLevel: 'write',
		description:
			'Update an order item. Printful PATCH /v2/orders/{order_id}/order-items/{order_item_id}.',
	},
	'productTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete product template. Printful DELETE /product-templates/{id}.',
	},
	'productTemplates.get': {
		riskLevel: 'read',
		description: 'Get product template. Printful GET /product-templates/{id}.',
	},
	'productTemplates.list': {
		riskLevel: 'read',
		description: 'Get product template list. Printful GET /product-templates.',
	},
	'products.create': {
		riskLevel: 'write',
		description: 'Create a new Sync Product. Printful POST /store/products.',
	},
	'products.createSyncVariant': {
		riskLevel: 'write',
		description:
			'Create a new Sync Variant. Printful POST /store/products/{id}/variants.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Sync Product. Printful DELETE /store/products/{id}.',
	},
	'products.deleteSyncVariant': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Sync Variant. Printful DELETE /store/variants/{id}.',
	},
	'products.get': {
		riskLevel: 'read',
		description: 'Get a Sync Product. Printful GET /store/products/{id}.',
	},
	'products.getSyncVariantById': {
		riskLevel: 'read',
		description: 'Get a Sync Variant. Printful GET /store/variants/{id}.',
	},
	'products.list': {
		riskLevel: 'read',
		description: 'Get Sync Products. Printful GET /store/products.',
	},
	'products.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Modify a Sync Product. Printful PUT /store/products/{id}.',
	},
	'products.updateSyncVariant': {
		riskLevel: 'write',
		description: 'Modify a Sync Variant. Printful PUT /store/variants/{id}.',
	},
	'reports.getStatistics': {
		riskLevel: 'read',
		description: 'Get statistics. Printful GET /reports/statistics.',
	},
	'scopes.list': {
		riskLevel: 'read',
		description: 'Retrieve OAuth scopes. Printful GET /v2/oauth-scopes.',
	},
	'shipping.calculateRates': {
		riskLevel: 'read',
		description: 'Calculate Shipping Rates. Printful POST /v2/shipping-rates.',
	},
	'stores.get': {
		riskLevel: 'read',
		description: 'Retrieve a single store. Printful GET /v2/stores/{store_id}.',
	},
	'stores.getReports': {
		riskLevel: 'read',
		description:
			'Retrieve statistics for a single store. Printful GET /v2/stores/{store_id}/statistics.',
	},
	'stores.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of stores. Printful GET /v2/stores.',
	},
	'syncProducts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Sync Product. Printful DELETE /sync/products/{id}.',
	},
	'syncProducts.deleteStoreSyncVariant': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Sync Variant. Printful DELETE /sync/variant/{id}.',
	},
	'syncProducts.get': {
		riskLevel: 'read',
		description: 'Get a Sync Product. Printful GET /sync/products/{id}.',
	},
	'syncProducts.getStoreSyncVariantById': {
		riskLevel: 'read',
		description: 'Get a Sync Variant. Printful GET /sync/variant/{id}.',
	},
	'syncProducts.list': {
		riskLevel: 'read',
		description: 'Get list of Sync Products. Printful GET /sync/products.',
	},
	'syncProducts.updateStoreSyncVariant': {
		riskLevel: 'write',
		description: 'Modify a Sync Variant. Printful PUT /sync/variant/{id}.',
	},
	'tax.getTaxCountries': {
		riskLevel: 'read',
		description:
			'Get a list of countries for tax calculation. Printful GET /tax/countries.',
	},
	'warehouseProducts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single warehouse product. Printful GET /v2/warehouse-products/{warehouse_product_id}.',
	},
	'warehouseProducts.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of warehouse products. Printful GET /v2/warehouse-products.',
	},
	'webhooks.configure': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Set up webhook configuration. Printful POST /v2/webhooks.',
	},
	'webhooks.configureEvent': {
		riskLevel: 'write',
		description:
			'Set up event configuration. Printful POST /v2/webhooks/{eventType}.',
	},
	'webhooks.disable': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disable webhook support. Printful DELETE /v2/webhooks.',
	},
	'webhooks.disableEvent': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Disable support for event. Printful DELETE /v2/webhooks/{eventType}.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get webhook configuration. Printful GET /v2/webhooks.',
	},
	'webhooks.getEvent': {
		riskLevel: 'read',
		description:
			'Get event configuration. Printful GET /v2/webhooks/{eventType}.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof printfulEndpointsNested>;
