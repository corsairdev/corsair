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
		approveDesign: op('approvalSheets.approveDesign'),
		list: op('approvalSheets.list'),
		submitApprovalSheetBulkChanges: op(
			'approvalSheets.submitApprovalSheetBulkChanges',
		),
		submitApprovalSheetChanges: op('approvalSheets.submitApprovalSheetChanges'),
	},
	approvalSheetsV2: {
		downloadApprovalSheet: op('approvalSheetsV2.downloadApprovalSheet'),
		list: op('approvalSheetsV2.list'),
	},
	catalog: {
		getCategories: op('catalog.getCategories'),
		getCategoryById: op('catalog.getCategoryById'),
		getProduct: op('catalog.getProduct'),
		getProductSizeGuideById: op('catalog.getProductSizeGuideById'),
		getVariant: op('catalog.getVariant'),
		listProducts: op('catalog.listProducts'),
	},
	catalogV2: {
		getCategories: op('catalogV2.getCategories'),
		getCategoriesByProductId: op('catalogV2.getCategoriesByProductId'),
		getCategoryById: op('catalogV2.getCategoryById'),
		getMockupTemplatesByProductId: op(
			'catalogV2.getMockupTemplatesByProductId',
		),
		getProduct: op('catalogV2.getProduct'),
		getProductImagesById: op('catalogV2.getProductImagesById'),
		getProductPricesById: op('catalogV2.getProductPricesById'),
		getProductShippingCountriesById: op(
			'catalogV2.getProductShippingCountriesById',
		),
		getProductSizeGuideById: op('catalogV2.getProductSizeGuideById'),
		getProductStockAvailabilityById: op(
			'catalogV2.getProductStockAvailabilityById',
		),
		getProductVariantsById: op('catalogV2.getProductVariantsById'),
		getVariant: op('catalogV2.getVariant'),
		getVariantImagesById: op('catalogV2.getVariantImagesById'),
		getVariantPricesById: op('catalogV2.getVariantPricesById'),
		getVariantStockAvailabilityById: op(
			'catalogV2.getVariantStockAvailabilityById',
		),
		listProducts: op('catalogV2.listProducts'),
		retrieveMockupStylesByProductId: op(
			'catalogV2.retrieveMockupStylesByProductId',
		),
	},
	countries: {
		list: op('countries.list'),
	},
	countriesV2: {
		list: op('countriesV2.list'),
	},
	files: {
		create: op('files.create'),
		get: op('files.get'),
		threadColors: op('files.threadColors'),
	},
	filesV2: {
		create: op('filesV2.create'),
		get: op('filesV2.get'),
	},
	mockups: {
		createGeneratorTask: op('mockups.createGeneratorTask'),
		getPrintfiles: op('mockups.getPrintfiles'),
		getTask: op('mockups.getTask'),
		getTemplates: op('mockups.getTemplates'),
	},
	mockupsV2: {
		createMockupGeneratorTasks: op('mockupsV2.createMockupGeneratorTasks'),
		getMockupGeneratorTasks: op('mockupsV2.getMockupGeneratorTasks'),
	},
	orders: {
		cancel: op('orders.cancel'),
		confirm: op('orders.confirm'),
		create: op('orders.create'),
		estimateOrderCosts: op('orders.estimateOrderCosts'),
		get: op('orders.get'),
		list: op('orders.list'),
		update: op('orders.update'),
	},
	ordersV2: {
		cancel: op('ordersV2.cancel'),
		confirm: op('ordersV2.confirm'),
		create: op('ordersV2.create'),
		createItemByOrderId: op('ordersV2.createItemByOrderId'),
		createOrderEstimationTask: op('ordersV2.createOrderEstimationTask'),
		deleteItemById: op('ordersV2.deleteItemById'),
		get: op('ordersV2.get'),
		getInvoiceByOrderId: op('ordersV2.getInvoiceByOrderId'),
		getItemById: op('ordersV2.getItemById'),
		getItemsByOrderId: op('ordersV2.getItemsByOrderId'),
		getOrderEstimationTask: op('ordersV2.getOrderEstimationTask'),
		getShipments: op('ordersV2.getShipments'),
		list: op('ordersV2.list'),
		update: op('ordersV2.update'),
		updateItem: op('ordersV2.updateItem'),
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
	scopesV2: {
		list: op('scopesV2.list'),
	},
	shipping: {
		calculateRates: op('shipping.calculateRates'),
	},
	shippingV2: {
		calculateRates: op('shippingV2.calculateRates'),
	},
	stores: {
		changePackingSlip: op('stores.changePackingSlip'),
		get: op('stores.get'),
		list: op('stores.list'),
	},
	storesV2: {
		get: op('storesV2.get'),
		getReports: op('storesV2.getReports'),
		list: op('storesV2.list'),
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
	warehouseProductsV2: {
		get: op('warehouseProductsV2.get'),
		list: op('warehouseProductsV2.list'),
	},
	webhooks: {
		configure: op('webhooks.configure'),
		createWebhookEventConfiguration: op(
			'webhooks.createWebhookEventConfiguration',
		),
		disable: op('webhooks.disable'),
		disableWebhookEvent: op('webhooks.disableWebhookEvent'),
		get: op('webhooks.get'),
		getWebhookEventConfiguration: op('webhooks.getWebhookEventConfiguration'),
	},
	webhooksV1: {
		configure: op('webhooksV1.configure'),
		disable: op('webhooksV1.disable'),
		get: op('webhooksV1.get'),
	},
} as const;

export const printfulEndpointSchemas = {
	'approvalSheets.approveDesign': printfulSchemaEntry(
		'approvalSheets.approveDesign',
	),
	'approvalSheets.list': printfulSchemaEntry('approvalSheets.list'),
	'approvalSheets.submitApprovalSheetBulkChanges': printfulSchemaEntry(
		'approvalSheets.submitApprovalSheetBulkChanges',
	),
	'approvalSheets.submitApprovalSheetChanges': printfulSchemaEntry(
		'approvalSheets.submitApprovalSheetChanges',
	),
	'approvalSheetsV2.downloadApprovalSheet': printfulSchemaEntry(
		'approvalSheetsV2.downloadApprovalSheet',
	),
	'approvalSheetsV2.list': printfulSchemaEntry('approvalSheetsV2.list'),
	'catalog.getCategories': printfulSchemaEntry('catalog.getCategories'),
	'catalog.getCategoryById': printfulSchemaEntry('catalog.getCategoryById'),
	'catalog.getProduct': printfulSchemaEntry('catalog.getProduct'),
	'catalog.getProductSizeGuideById': printfulSchemaEntry(
		'catalog.getProductSizeGuideById',
	),
	'catalog.getVariant': printfulSchemaEntry('catalog.getVariant'),
	'catalog.listProducts': printfulSchemaEntry('catalog.listProducts'),
	'catalogV2.getCategories': printfulSchemaEntry('catalogV2.getCategories'),
	'catalogV2.getCategoriesByProductId': printfulSchemaEntry(
		'catalogV2.getCategoriesByProductId',
	),
	'catalogV2.getCategoryById': printfulSchemaEntry('catalogV2.getCategoryById'),
	'catalogV2.getMockupTemplatesByProductId': printfulSchemaEntry(
		'catalogV2.getMockupTemplatesByProductId',
	),
	'catalogV2.getProduct': printfulSchemaEntry('catalogV2.getProduct'),
	'catalogV2.getProductImagesById': printfulSchemaEntry(
		'catalogV2.getProductImagesById',
	),
	'catalogV2.getProductPricesById': printfulSchemaEntry(
		'catalogV2.getProductPricesById',
	),
	'catalogV2.getProductShippingCountriesById': printfulSchemaEntry(
		'catalogV2.getProductShippingCountriesById',
	),
	'catalogV2.getProductSizeGuideById': printfulSchemaEntry(
		'catalogV2.getProductSizeGuideById',
	),
	'catalogV2.getProductStockAvailabilityById': printfulSchemaEntry(
		'catalogV2.getProductStockAvailabilityById',
	),
	'catalogV2.getProductVariantsById': printfulSchemaEntry(
		'catalogV2.getProductVariantsById',
	),
	'catalogV2.getVariant': printfulSchemaEntry('catalogV2.getVariant'),
	'catalogV2.getVariantImagesById': printfulSchemaEntry(
		'catalogV2.getVariantImagesById',
	),
	'catalogV2.getVariantPricesById': printfulSchemaEntry(
		'catalogV2.getVariantPricesById',
	),
	'catalogV2.getVariantStockAvailabilityById': printfulSchemaEntry(
		'catalogV2.getVariantStockAvailabilityById',
	),
	'catalogV2.listProducts': printfulSchemaEntry('catalogV2.listProducts'),
	'catalogV2.retrieveMockupStylesByProductId': printfulSchemaEntry(
		'catalogV2.retrieveMockupStylesByProductId',
	),
	'countries.list': printfulSchemaEntry('countries.list'),
	'countriesV2.list': printfulSchemaEntry('countriesV2.list'),
	'files.create': printfulSchemaEntry('files.create'),
	'files.get': printfulSchemaEntry('files.get'),
	'files.threadColors': printfulSchemaEntry('files.threadColors'),
	'filesV2.create': printfulSchemaEntry('filesV2.create'),
	'filesV2.get': printfulSchemaEntry('filesV2.get'),
	'mockups.createGeneratorTask': printfulSchemaEntry(
		'mockups.createGeneratorTask',
	),
	'mockups.getPrintfiles': printfulSchemaEntry('mockups.getPrintfiles'),
	'mockups.getTask': printfulSchemaEntry('mockups.getTask'),
	'mockups.getTemplates': printfulSchemaEntry('mockups.getTemplates'),
	'mockupsV2.createMockupGeneratorTasks': printfulSchemaEntry(
		'mockupsV2.createMockupGeneratorTasks',
	),
	'mockupsV2.getMockupGeneratorTasks': printfulSchemaEntry(
		'mockupsV2.getMockupGeneratorTasks',
	),
	'orders.cancel': printfulSchemaEntry('orders.cancel'),
	'orders.confirm': printfulSchemaEntry('orders.confirm'),
	'orders.create': printfulSchemaEntry('orders.create'),
	'orders.estimateOrderCosts': printfulSchemaEntry('orders.estimateOrderCosts'),
	'orders.get': printfulSchemaEntry('orders.get'),
	'orders.list': printfulSchemaEntry('orders.list'),
	'orders.update': printfulSchemaEntry('orders.update'),
	'ordersV2.cancel': printfulSchemaEntry('ordersV2.cancel'),
	'ordersV2.confirm': printfulSchemaEntry('ordersV2.confirm'),
	'ordersV2.create': printfulSchemaEntry('ordersV2.create'),
	'ordersV2.createItemByOrderId': printfulSchemaEntry(
		'ordersV2.createItemByOrderId',
	),
	'ordersV2.createOrderEstimationTask': printfulSchemaEntry(
		'ordersV2.createOrderEstimationTask',
	),
	'ordersV2.deleteItemById': printfulSchemaEntry('ordersV2.deleteItemById'),
	'ordersV2.get': printfulSchemaEntry('ordersV2.get'),
	'ordersV2.getInvoiceByOrderId': printfulSchemaEntry(
		'ordersV2.getInvoiceByOrderId',
	),
	'ordersV2.getItemById': printfulSchemaEntry('ordersV2.getItemById'),
	'ordersV2.getItemsByOrderId': printfulSchemaEntry(
		'ordersV2.getItemsByOrderId',
	),
	'ordersV2.getOrderEstimationTask': printfulSchemaEntry(
		'ordersV2.getOrderEstimationTask',
	),
	'ordersV2.getShipments': printfulSchemaEntry('ordersV2.getShipments'),
	'ordersV2.list': printfulSchemaEntry('ordersV2.list'),
	'ordersV2.update': printfulSchemaEntry('ordersV2.update'),
	'ordersV2.updateItem': printfulSchemaEntry('ordersV2.updateItem'),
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
	'scopesV2.list': printfulSchemaEntry('scopesV2.list'),
	'shipping.calculateRates': printfulSchemaEntry('shipping.calculateRates'),
	'shippingV2.calculateRates': printfulSchemaEntry('shippingV2.calculateRates'),
	'stores.changePackingSlip': printfulSchemaEntry('stores.changePackingSlip'),
	'stores.get': printfulSchemaEntry('stores.get'),
	'stores.list': printfulSchemaEntry('stores.list'),
	'storesV2.get': printfulSchemaEntry('storesV2.get'),
	'storesV2.getReports': printfulSchemaEntry('storesV2.getReports'),
	'storesV2.list': printfulSchemaEntry('storesV2.list'),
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
	'warehouseProductsV2.get': printfulSchemaEntry('warehouseProductsV2.get'),
	'warehouseProductsV2.list': printfulSchemaEntry('warehouseProductsV2.list'),
	'webhooks.configure': printfulSchemaEntry('webhooks.configure'),
	'webhooks.createWebhookEventConfiguration': printfulSchemaEntry(
		'webhooks.createWebhookEventConfiguration',
	),
	'webhooks.disable': printfulSchemaEntry('webhooks.disable'),
	'webhooks.disableWebhookEvent': printfulSchemaEntry(
		'webhooks.disableWebhookEvent',
	),
	'webhooks.get': printfulSchemaEntry('webhooks.get'),
	'webhooks.getWebhookEventConfiguration': printfulSchemaEntry(
		'webhooks.getWebhookEventConfiguration',
	),
	'webhooksV1.configure': printfulSchemaEntry('webhooksV1.configure'),
	'webhooksV1.disable': printfulSchemaEntry('webhooksV1.disable'),
	'webhooksV1.get': printfulSchemaEntry('webhooksV1.get'),
} satisfies RequiredPluginEndpointSchemas<typeof printfulEndpointsNested>;

export const printfulEndpointMeta = {
	'approvalSheets.approveDesign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Approve a design. Printful POST /approval-sheets.',
	},
	'approvalSheets.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of approval sheets. Printful GET /approval-sheets.',
	},
	'approvalSheets.submitApprovalSheetBulkChanges': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Submit changes to an approval sheets in bulk. Printful POST /approval-sheets/bulk-changes.',
	},
	'approvalSheets.submitApprovalSheetChanges': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Submit changes to an approval sheet. Printful POST /approval-sheets/changes.',
	},
	'approvalSheetsV2.downloadApprovalSheet': {
		riskLevel: 'read',
		description:
			'Download approval sheet PDF. Printful GET /v2/approval-sheets/{confirm_hash}/download.',
	},
	'approvalSheetsV2.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of approval sheets. Printful GET /v2/approval-sheets.',
	},
	'catalog.getCategories': {
		riskLevel: 'read',
		description: 'Get Categories. Printful GET /categories.',
	},
	'catalog.getCategoryById': {
		riskLevel: 'read',
		description: 'Get Category. Printful GET /categories/{id}.',
	},
	'catalog.getProduct': {
		riskLevel: 'read',
		description: 'Get Product. Printful GET /products/{id}.',
	},
	'catalog.getProductSizeGuideById': {
		riskLevel: 'read',
		description: 'Get Product Size Guide. Printful GET /products/{id}/sizes.',
	},
	'catalog.getVariant': {
		riskLevel: 'read',
		description: 'Get Variant. Printful GET /products/variant/{id}.',
	},
	'catalog.listProducts': {
		riskLevel: 'read',
		description: 'Get Products. Printful GET /products.',
	},
	'catalogV2.getCategories': {
		riskLevel: 'read',
		description:
			'Retrieve a list of catalog categories. Printful GET /v2/catalog-categories.',
	},
	'catalogV2.getCategoriesByProductId': {
		riskLevel: 'read',
		description:
			'Retrieve a list of catalog product categories. Printful GET /v2/catalog-products/{id}/catalog-categories.',
	},
	'catalogV2.getCategoryById': {
		riskLevel: 'read',
		description:
			'Retrieve information about specific category. Printful GET /v2/catalog-categories/{id}.',
	},
	'catalogV2.getMockupTemplatesByProductId': {
		riskLevel: 'read',
		description:
			'Retrieve catalog product mockup templates. Printful GET /v2/catalog-products/{id}/mockup-templates.',
	},
	'catalogV2.getProduct': {
		riskLevel: 'read',
		description:
			'Retrieve a single catalog product. Printful GET /v2/catalog-products/{id}.',
	},
	'catalogV2.getProductImagesById': {
		riskLevel: 'read',
		description:
			'Retrieve blank images for a catalog product. Printful GET /v2/catalog-products/{id}/images.',
	},
	'catalogV2.getProductPricesById': {
		riskLevel: 'read',
		description:
			'Retrieve catalog product prices. Printful GET /v2/catalog-products/{id}/prices.',
	},
	'catalogV2.getProductShippingCountriesById': {
		riskLevel: 'read',
		description:
			'Retrieve the shipping countries for a Product. Printful GET /v2/catalog-products/{id}/shipping-countries.',
	},
	'catalogV2.getProductSizeGuideById': {
		riskLevel: 'read',
		description:
			'Retrieve size guide for a catalog product. Printful GET /v2/catalog-products/{id}/sizes.',
	},
	'catalogV2.getProductStockAvailabilityById': {
		riskLevel: 'read',
		description:
			'Retrieve catalog product stock availability. Printful GET /v2/catalog-products/{id}/availability.',
	},
	'catalogV2.getProductVariantsById': {
		riskLevel: 'read',
		description:
			'Retrieve information about catalog product variants. Printful GET /v2/catalog-products/{id}/catalog-variants.',
	},
	'catalogV2.getVariant': {
		riskLevel: 'read',
		description:
			'Retrieve information about specific catalog variant. Printful GET /v2/catalog-variants/{id}.',
	},
	'catalogV2.getVariantImagesById': {
		riskLevel: 'read',
		description:
			'Retrieve blank images for a catalog variant. Printful GET /v2/catalog-variants/{id}/images.',
	},
	'catalogV2.getVariantPricesById': {
		riskLevel: 'read',
		description:
			'Retrieve pricing information for the catalog variant. Printful GET /v2/catalog-variants/{id}/prices.',
	},
	'catalogV2.getVariantStockAvailabilityById': {
		riskLevel: 'read',
		description:
			'Retrieve catalog variant stock availability. Printful GET /v2/catalog-variants/{id}/availability.',
	},
	'catalogV2.listProducts': {
		riskLevel: 'read',
		description:
			'Retrieve a list of catalog products. Printful GET /v2/catalog-products.',
	},
	'catalogV2.retrieveMockupStylesByProductId': {
		riskLevel: 'read',
		description:
			'Retrieve catalog product mockup styles. Printful GET /v2/catalog-products/{id}/mockup-styles.',
	},
	'countries.list': {
		riskLevel: 'read',
		description: 'Retrieve country list. Printful GET /countries.',
	},
	'countriesV2.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of countries. Printful GET /v2/countries.',
	},
	'files.create': {
		riskLevel: 'write',
		description: 'Add a new file. Printful POST /files.',
	},
	'files.get': {
		riskLevel: 'read',
		description: 'Get file. Printful GET /files/{id}.',
	},
	'files.threadColors': {
		riskLevel: 'read',
		description:
			'Return available thread colors from provided image URL. Printful POST /files/thread-colors.',
	},
	'filesV2.create': {
		riskLevel: 'write',
		description: 'Add a new file. Printful POST /v2/files.',
	},
	'filesV2.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single file from the file library. Printful GET /v2/files/{id}.',
	},
	'mockups.createGeneratorTask': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a mockup generation task. Printful POST /mockup-generator/create-task/{id}.',
	},
	'mockups.getPrintfiles': {
		riskLevel: 'read',
		description:
			'Retrieve product variant printfiles. Printful GET /mockup-generator/printfiles/{id}.',
	},
	'mockups.getTask': {
		riskLevel: 'read',
		description:
			'Mockup generation task result. Printful GET /mockup-generator/task.',
	},
	'mockups.getTemplates': {
		riskLevel: 'read',
		description:
			'Layout templates. Printful GET /mockup-generator/templates/{id}.',
	},
	'mockupsV2.createMockupGeneratorTasks': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create Mockup Generator tasks. Printful POST /v2/mockup-tasks.',
	},
	'mockupsV2.getMockupGeneratorTasks': {
		riskLevel: 'read',
		description:
			'Retrieve Mockup Generator tasks. Printful GET /v2/mockup-tasks.',
	},
	'orders.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel an order. Printful DELETE /orders/{id}.',
	},
	'orders.confirm': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Confirm draft for fulfillment. Printful POST /orders/{id}/confirm.',
	},
	'orders.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a new order. Printful POST /orders.',
	},
	'orders.estimateOrderCosts': {
		riskLevel: 'read',
		description: 'Estimate order costs. Printful POST /orders/estimate-costs.',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Get order data. Printful GET /orders/{id}.',
	},
	'orders.list': {
		riskLevel: 'read',
		description: 'Get list of orders. Printful GET /orders.',
	},
	'orders.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update order data. Printful PUT /orders/{id}.',
	},
	'ordersV2.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an order. Printful DELETE /v2/orders/{order_id}.',
	},
	'ordersV2.confirm': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Confirm an order. Printful POST /v2/orders/{order_id}/confirmation.',
	},
	'ordersV2.create': {
		riskLevel: 'write',
		description: 'Create a new order. Printful POST /v2/orders.',
	},
	'ordersV2.createItemByOrderId': {
		riskLevel: 'write',
		description:
			'Create a new order item. Printful POST /v2/orders/{order_id}/order-items.',
	},
	'ordersV2.createOrderEstimationTask': {
		riskLevel: 'read',
		description:
			'Create a new order estimation task. Printful POST /v2/order-estimation-tasks.',
	},
	'ordersV2.deleteItemById': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Order Item. Printful DELETE /v2/orders/{order_id}/order-items/{order_item_id}.',
	},
	'ordersV2.get': {
		riskLevel: 'read',
		description: 'Retrieve a single order. Printful GET /v2/orders/{order_id}.',
	},
	'ordersV2.getInvoiceByOrderId': {
		riskLevel: 'read',
		description:
			'Retrieve an invoice. Printful GET /v2/orders/{order_id}/invoices.',
	},
	'ordersV2.getItemById': {
		riskLevel: 'read',
		description:
			'Retrieve a single order item. Printful GET /v2/orders/{order_id}/order-items/{order_item_id}.',
	},
	'ordersV2.getItemsByOrderId': {
		riskLevel: 'read',
		description:
			'Retrieve a list of order items. Printful GET /v2/orders/{order_id}/order-items.',
	},
	'ordersV2.getOrderEstimationTask': {
		riskLevel: 'read',
		description:
			'Retrieve an order estimation task. Printful GET /v2/order-estimation-tasks.',
	},
	'ordersV2.getShipments': {
		riskLevel: 'read',
		description:
			'Retrieve a list of shipments. Printful GET /v2/orders/{order_id}/shipments.',
	},
	'ordersV2.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of orders. Printful GET /v2/orders.',
	},
	'ordersV2.update': {
		riskLevel: 'write',
		description: 'Update an order. Printful PATCH /v2/orders/{order_id}.',
	},
	'ordersV2.updateItem': {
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
		riskLevel: 'write',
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
		description: 'Get scopes for token. Printful GET /oauth/scopes.',
	},
	'scopesV2.list': {
		riskLevel: 'read',
		description: 'Retrieve OAuth scopes. Printful GET /v2/oauth-scopes.',
	},
	'shipping.calculateRates': {
		riskLevel: 'read',
		description: 'Calculate shipping rates. Printful POST /shipping/rates.',
	},
	'shippingV2.calculateRates': {
		riskLevel: 'read',
		description: 'Calculate Shipping Rates. Printful POST /v2/shipping-rates.',
	},
	'stores.changePackingSlip': {
		riskLevel: 'write',
		description: 'Change packing slip. Printful POST /store/packing-slip.',
	},
	'stores.get': {
		riskLevel: 'read',
		description:
			'Get basic information about a store. Printful GET /stores/{id}.',
	},
	'stores.list': {
		riskLevel: 'read',
		description: 'Get basic information about stores. Printful GET /stores.',
	},
	'storesV2.get': {
		riskLevel: 'read',
		description: 'Retrieve a single store. Printful GET /v2/stores/{store_id}.',
	},
	'storesV2.getReports': {
		riskLevel: 'read',
		description:
			'Retrieve statistics for a single store. Printful GET /v2/stores/{store_id}/statistics.',
	},
	'storesV2.list': {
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
			'Get warehouse product data. Printful GET /warehouse/products/{id}.',
	},
	'warehouseProducts.list': {
		riskLevel: 'read',
		description:
			'Get a list of your warehouse products. Printful GET /warehouse/products.',
	},
	'warehouseProductsV2.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single warehouse product. Printful GET /v2/warehouse-products/{warehouse_product_id}.',
	},
	'warehouseProductsV2.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of warehouse products. Printful GET /v2/warehouse-products.',
	},
	'webhooks.configure': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Set up webhook configuration. Printful POST /v2/webhooks.',
	},
	'webhooks.createWebhookEventConfiguration': {
		riskLevel: 'write',
		description:
			'Set up event configuration. Printful POST /v2/webhooks/{eventType}.',
	},
	'webhooks.disable': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disable webhook support. Printful DELETE /v2/webhooks.',
	},
	'webhooks.disableWebhookEvent': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Disable support for event. Printful DELETE /v2/webhooks/{eventType}.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get webhook configuration. Printful GET /v2/webhooks.',
	},
	'webhooks.getWebhookEventConfiguration': {
		riskLevel: 'read',
		description:
			'Get event configuration. Printful GET /v2/webhooks/{eventType}.',
	},
	'webhooksV1.configure': {
		riskLevel: 'write',
		description: 'Set up webhook configuration. Printful POST /webhooks.',
	},
	'webhooksV1.disable': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disable webhook support. Printful DELETE /webhooks.',
	},
	'webhooksV1.get': {
		riskLevel: 'read',
		description: 'Get webhook configuration. Printful GET /webhooks.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof printfulEndpointsNested>;
