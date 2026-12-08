// Generated with endpoints/operation-types.ts from BigCommerce's OpenAPI spec:
// one entry per operation in bigcommerce-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { bigcommerceSchemaEntry } from './openapi-schema';
import { createBigCommerceOperation as op } from './operations';

export const bigcommerceEndpointsNested = {
	abandonedCarts: {
		get: op('abandonedCarts.get'),
		getChannelSettings: op('abandonedCarts.getChannelSettings'),
		getGlobalSettings: op('abandonedCarts.getGlobalSettings'),
		updateChannelSettings: op('abandonedCarts.updateChannelSettings'),
		updateGlobalSettings: op('abandonedCarts.updateGlobalSettings'),
	},
	banners: {
		count: op('banners.count'),
		create: op('banners.create'),
		delete: op('banners.delete'),
		deleteAll: op('banners.deleteAll'),
		get: op('banners.get'),
		list: op('banners.list'),
		update: op('banners.update'),
	},
	blog: {
		countPosts: op('blog.countPosts'),
		createPosts: op('blog.createPosts'),
		deleteAllPosts: op('blog.deleteAllPosts'),
		deletePost: op('blog.deletePost'),
		getPost: op('blog.getPost'),
		listPosts: op('blog.listPosts'),
		listTags: op('blog.listTags'),
		updatePost: op('blog.updatePost'),
	},
	brands: {
		create: op('brands.create'),
		createImage: op('brands.createImage'),
		createMetafield: op('brands.createMetafield'),
		createMetafields: op('brands.createMetafields'),
		delete: op('brands.delete'),
		deleteImage: op('brands.deleteImage'),
		deleteMany: op('brands.deleteMany'),
		deleteManyMetafields: op('brands.deleteManyMetafields'),
		deleteMetafield: op('brands.deleteMetafield'),
		get: op('brands.get'),
		getMetafield: op('brands.getMetafield'),
		list: op('brands.list'),
		listAllMetafields: op('brands.listAllMetafields'),
		listMetafields: op('brands.listMetafields'),
		update: op('brands.update'),
		updateMetafield: op('brands.updateMetafield'),
		updateMetafields: op('brands.updateMetafields'),
	},
	carts: {
		addLineItems: op('carts.addLineItems'),
		create: op('carts.create'),
		createMetafield: op('carts.createMetafield'),
		createMetafields: op('carts.createMetafields'),
		createRedirectUrl: op('carts.createRedirectUrl'),
		delete: op('carts.delete'),
		deleteLineItem: op('carts.deleteLineItem'),
		deleteManyMetafields: op('carts.deleteManyMetafields'),
		deleteMetafield: op('carts.deleteMetafield'),
		get: op('carts.get'),
		getChannelSettings: op('carts.getChannelSettings'),
		getGlobalSettings: op('carts.getGlobalSettings'),
		getMetafield: op('carts.getMetafield'),
		listAllMetafields: op('carts.listAllMetafields'),
		listMetafields: op('carts.listMetafields'),
		update: op('carts.update'),
		updateChannelSettings: op('carts.updateChannelSettings'),
		updateGlobalSettings: op('carts.updateGlobalSettings'),
		updateLineItem: op('carts.updateLineItem'),
		updateMetafield: op('carts.updateMetafield'),
		updateMetafields: op('carts.updateMetafields'),
	},
	categories: {
		createImage: op('categories.createImage'),
		createMetafield: op('categories.createMetafield'),
		createMetafields: op('categories.createMetafields'),
		deleteImage: op('categories.deleteImage'),
		deleteManyMetafields: op('categories.deleteManyMetafields'),
		deleteMetafield: op('categories.deleteMetafield'),
		getMetafield: op('categories.getMetafield'),
		listAllMetafields: op('categories.listAllMetafields'),
		listMetafields: op('categories.listMetafields'),
		listSortOrders: op('categories.listSortOrders'),
		updateMetafield: op('categories.updateMetafield'),
		updateMetafields: op('categories.updateMetafields'),
		updateSortOrders: op('categories.updateSortOrders'),
	},
	channels: {
		create: op('channels.create'),
		createListings: op('channels.createListings'),
		createMenus: op('channels.createMenus'),
		createMetafield: op('channels.createMetafield'),
		createMetafields: op('channels.createMetafields'),
		createMultipleCurrencyAssignments: op(
			'channels.createMultipleCurrencyAssignments',
		),
		createSingleCurrencyAssignments: op(
			'channels.createSingleCurrencyAssignments',
		),
		createSite: op('channels.createSite'),
		deleteCheckoutUrl: op('channels.deleteCheckoutUrl'),
		deleteManyMetafields: op('channels.deleteManyMetafields'),
		deleteManySingleCurrencyAssignments: op(
			'channels.deleteManySingleCurrencyAssignments',
		),
		deleteMenus: op('channels.deleteMenus'),
		deleteMetafield: op('channels.deleteMetafield'),
		deleteSite: op('channels.deleteSite'),
		get: op('channels.get'),
		getActiveTheme: op('channels.getActiveTheme'),
		getListing: op('channels.getListing'),
		getMenus: op('channels.getMenus'),
		getMetafield: op('channels.getMetafield'),
		getSite: op('channels.getSite'),
		list: op('channels.list'),
		listAllCurrencyAssignments: op('channels.listAllCurrencyAssignments'),
		listAllMetafields: op('channels.listAllMetafields'),
		listListings: op('channels.listListings'),
		listMetafields: op('channels.listMetafields'),
		listSingleCurrencyAssignments: op('channels.listSingleCurrencyAssignments'),
		update: op('channels.update'),
		updateCheckoutUrl: op('channels.updateCheckoutUrl'),
		updateListings: op('channels.updateListings'),
		updateMetafield: op('channels.updateMetafield'),
		updateMetafields: op('channels.updateMetafields'),
		updateMultipleCurrencyAssignments: op(
			'channels.updateMultipleCurrencyAssignments',
		),
		updateSingleCurrencyAssignments: op(
			'channels.updateSingleCurrencyAssignments',
		),
		updateSite: op('channels.updateSite'),
	},
	checkouts: {
		addBillingAddress: op('checkouts.addBillingAddress'),
		addConsignment: op('checkouts.addConsignment'),
		addCoupon: op('checkouts.addCoupon'),
		addDiscount: op('checkouts.addDiscount'),
		addFees: op('checkouts.addFees'),
		createOrder: op('checkouts.createOrder'),
		createToken: op('checkouts.createToken'),
		deleteConsignment: op('checkouts.deleteConsignment'),
		deleteCoupon: op('checkouts.deleteCoupon'),
		deleteManyFees: op('checkouts.deleteManyFees'),
		get: op('checkouts.get'),
		getChannelSettings: op('checkouts.getChannelSettings'),
		getSettings: op('checkouts.getSettings'),
		update: op('checkouts.update'),
		updateBillingAddress: op('checkouts.updateBillingAddress'),
		updateChannelSettings: op('checkouts.updateChannelSettings'),
		updateConsignment: op('checkouts.updateConsignment'),
		updateFees: op('checkouts.updateFees'),
		updateSettings: op('checkouts.updateSettings'),
	},
	content: {
		createPageWidgets: op('content.createPageWidgets'),
		createPages: op('content.createPages'),
		createPlacement: op('content.createPlacement'),
		createScript: op('content.createScript'),
		createWidget: op('content.createWidget'),
		createWidgetTemplate: op('content.createWidgetTemplate'),
		deleteManyPages: op('content.deleteManyPages'),
		deletePage: op('content.deletePage'),
		deletePlacement: op('content.deletePlacement'),
		deleteScript: op('content.deleteScript'),
		deleteWidget: op('content.deleteWidget'),
		deleteWidgetTemplate: op('content.deleteWidgetTemplate'),
		getPage: op('content.getPage'),
		getPlacement: op('content.getPlacement'),
		getScript: op('content.getScript'),
		getWidget: op('content.getWidget'),
		getWidgetTemplate: op('content.getWidgetTemplate'),
		listPageWidgets: op('content.listPageWidgets'),
		listPages: op('content.listPages'),
		listPlacements: op('content.listPlacements'),
		listRegions: op('content.listRegions'),
		listScripts: op('content.listScripts'),
		listWidgetTemplates: op('content.listWidgetTemplates'),
		listWidgets: op('content.listWidgets'),
		previewWidget: op('content.previewWidget'),
		updatePage: op('content.updatePage'),
		updatePages: op('content.updatePages'),
		updatePlacement: op('content.updatePlacement'),
		updateScript: op('content.updateScript'),
		updateWidget: op('content.updateWidget'),
		updateWidgetTemplate: op('content.updateWidgetTemplate'),
	},
	countries: {
		count: op('countries.count'),
		countAllStates: op('countries.countAllStates'),
		countStates: op('countries.countStates'),
		get: op('countries.get'),
		getState: op('countries.getState'),
		list: op('countries.list'),
		listAllStates: op('countries.listAllStates'),
		listStates: op('countries.listStates'),
	},
	coupons: {
		count: op('coupons.count'),
		create: op('coupons.create'),
		delete: op('coupons.delete'),
		deleteAll: op('coupons.deleteAll'),
		list: op('coupons.list'),
		update: op('coupons.update'),
	},
	currencies: {
		create: op('currencies.create'),
		delete: op('currencies.delete'),
		deleteAll: op('currencies.deleteAll'),
		get: op('currencies.get'),
		list: op('currencies.list'),
		update: op('currencies.update'),
	},
	customerGroups: {
		count: op('customerGroups.count'),
		create: op('customerGroups.create'),
		delete: op('customerGroups.delete'),
		get: op('customerGroups.get'),
		list: op('customerGroups.list'),
		update: op('customerGroups.update'),
	},
	customers: {
		create: op('customers.create'),
		createAddresses: op('customers.createAddresses'),
		createAttributes: op('customers.createAttributes'),
		createManyMetafields: op('customers.createManyMetafields'),
		createMetafields: op('customers.createMetafields'),
		createSubscriber: op('customers.createSubscriber'),
		deleteMany: op('customers.deleteMany'),
		deleteManyAddresses: op('customers.deleteManyAddresses'),
		deleteManyAttributeValues: op('customers.deleteManyAttributeValues'),
		deleteManyAttributes: op('customers.deleteManyAttributes'),
		deleteManyMetafields: op('customers.deleteManyMetafields'),
		deleteManySubscribers: op('customers.deleteManySubscribers'),
		deleteMetafieldsId: op('customers.deleteMetafieldsId'),
		deleteSubscriber: op('customers.deleteSubscriber'),
		getConsent: op('customers.getConsent'),
		getMetafieldsId: op('customers.getMetafieldsId'),
		getSettings: op('customers.getSettings'),
		getSettingsChannel: op('customers.getSettingsChannel'),
		getSubscriber: op('customers.getSubscriber'),
		list: op('customers.list'),
		listAddresses: op('customers.listAddresses'),
		listAllMetafields: op('customers.listAllMetafields'),
		listAttributeValues: op('customers.listAttributeValues'),
		listAttributes: op('customers.listAttributes'),
		listFormFieldValues: op('customers.listFormFieldValues'),
		listMetafields: op('customers.listMetafields'),
		listStoredInstruments: op('customers.listStoredInstruments'),
		listSubscribers: op('customers.listSubscribers'),
		updateAddresses: op('customers.updateAddresses'),
		updateAttributes: op('customers.updateAttributes'),
		updateBatch: op('customers.updateBatch'),
		updateConsent: op('customers.updateConsent'),
		updateMetafield: op('customers.updateMetafield'),
		updateMetafields: op('customers.updateMetafields'),
		updateSettings: op('customers.updateSettings'),
		updateSettingsChannel: op('customers.updateSettingsChannel'),
		updateSubscriber: op('customers.updateSubscriber'),
		upsertAttributeValues: op('customers.upsertAttributeValues'),
		validateCredentials: op('customers.validateCredentials'),
	},
	giftCertificates: {
		create: op('giftCertificates.create'),
		delete: op('giftCertificates.delete'),
		deleteAll: op('giftCertificates.deleteAll'),
		get: op('giftCertificates.get'),
		list: op('giftCertificates.list'),
		update: op('giftCertificates.update'),
	},
	inventory: {
		adjustStock: op('inventory.adjustStock'),
		createLocationMetafield: op('inventory.createLocationMetafield'),
		createLocations: op('inventory.createLocations'),
		createLocationsMetafields: op('inventory.createLocationsMetafields'),
		deleteLocationMetafield: op('inventory.deleteLocationMetafield'),
		deleteManyLocations: op('inventory.deleteManyLocations'),
		deleteManyLocationsMetafields: op(
			'inventory.deleteManyLocationsMetafields',
		),
		getLocationMetafield: op('inventory.getLocationMetafield'),
		listItems: op('inventory.listItems'),
		listLocationItems: op('inventory.listLocationItems'),
		listLocationMetafields: op('inventory.listLocationMetafields'),
		listLocations: op('inventory.listLocations'),
		listLocationsMetafields: op('inventory.listLocationsMetafields'),
		setStock: op('inventory.setStock'),
		updateLocationItems: op('inventory.updateLocationItems'),
		updateLocationMetafield: op('inventory.updateLocationMetafield'),
		updateLocations: op('inventory.updateLocations'),
		updateLocationsMetafields: op('inventory.updateLocationsMetafields'),
	},
	marketing: {
		createAbandonedCartEmailTemplate: op(
			'marketing.createAbandonedCartEmailTemplate',
		),
		deleteAbandonedCartEmailTemplate: op(
			'marketing.deleteAbandonedCartEmailTemplate',
		),
		deleteEmailTemplateOverride: op('marketing.deleteEmailTemplateOverride'),
		getAbandonedCartEmailTemplate: op(
			'marketing.getAbandonedCartEmailTemplate',
		),
		getAbandonedCartEmailTemplateSettings: op(
			'marketing.getAbandonedCartEmailTemplateSettings',
		),
		getDefaultAbandonedCartEmailTemplate: op(
			'marketing.getDefaultAbandonedCartEmailTemplate',
		),
		getEmailTemplate: op('marketing.getEmailTemplate'),
		listAbandonedCartEmailTemplates: op(
			'marketing.listAbandonedCartEmailTemplates',
		),
		listEmailTemplates: op('marketing.listEmailTemplates'),
		updateAbandonedCartEmailTemplate: op(
			'marketing.updateAbandonedCartEmailTemplate',
		),
		updateAbandonedCartEmailTemplateSettings: op(
			'marketing.updateAbandonedCartEmailTemplateSettings',
		),
		updateEmailTemplate: op('marketing.updateEmailTemplate'),
	},
	orderStatuses: {
		getStatus: op('orderStatuses.getStatus'),
		list: op('orderStatuses.list'),
	},
	orders: {
		captureOrderPayment: op('orders.captureOrderPayment'),
		count: op('orders.count'),
		countShipments: op('orders.countShipments'),
		create: op('orders.create'),
		createMetafield: op('orders.createMetafield'),
		createMetafields: op('orders.createMetafields'),
		createPickup: op('orders.createPickup'),
		createShipments: op('orders.createShipments'),
		delete: op('orders.delete'),
		deleteAll: op('orders.deleteAll'),
		deleteManyMetafields: op('orders.deleteManyMetafields'),
		deleteManyShipments: op('orders.deleteManyShipments'),
		deleteMetafield: op('orders.deleteMetafield'),
		deletePickup: op('orders.deletePickup'),
		deleteShipment: op('orders.deleteShipment'),
		get: op('orders.get'),
		getChannelSettings: op('orders.getChannelSettings'),
		getGlobalSettings: op('orders.getGlobalSettings'),
		getMetafield: op('orders.getMetafield'),
		getPickup: op('orders.getPickup'),
		getProduct: op('orders.getProduct'),
		getRefund: op('orders.getRefund'),
		getShipment: op('orders.getShipment'),
		getShippingAddress: op('orders.getShippingAddress'),
		getStoreRefund: op('orders.getStoreRefund'),
		list: op('orders.list'),
		listAllMetafields: op('orders.listAllMetafields'),
		listConsignmentShippingQuotes: op('orders.listConsignmentShippingQuotes'),
		listConsignments: op('orders.listConsignments'),
		listCoupons: op('orders.listCoupons'),
		listFees: op('orders.listFees'),
		listMessages: op('orders.listMessages'),
		listMetafields: op('orders.listMetafields'),
		listProducts: op('orders.listProducts'),
		listRefunds: op('orders.listRefunds'),
		listShipments: op('orders.listShipments'),
		listShippingAddressShippingQuotes: op(
			'orders.listShippingAddressShippingQuotes',
		),
		listShippingAddresses: op('orders.listShippingAddresses'),
		listStoreRefunds: op('orders.listStoreRefunds'),
		listTaxes: op('orders.listTaxes'),
		listTransactions: op('orders.listTransactions'),
		quoteRefund: op('orders.quoteRefund'),
		refund: op('orders.refund'),
		update: op('orders.update'),
		updateChannelSettings: op('orders.updateChannelSettings'),
		updateGlobalSettings: op('orders.updateGlobalSettings'),
		updateMetafield: op('orders.updateMetafield'),
		updateMetafields: op('orders.updateMetafields'),
		updatePickup: op('orders.updatePickup'),
		updateShipment: op('orders.updateShipment'),
		updateShippingAddress: op('orders.updateShippingAddress'),
		voidOrderPayment: op('orders.voidOrderPayment'),
	},
	payments: {
		createAccessToken: op('payments.createAccessToken'),
		listMethods: op('payments.listMethods'),
	},
	pickup: {
		createMethods: op('pickup.createMethods'),
		deleteManyMethods: op('pickup.deleteManyMethods'),
		listMethods: op('pickup.listMethods'),
		listOptions: op('pickup.listOptions'),
		updateMethods: op('pickup.updateMethods'),
	},
	pricelists: {
		create: op('pricelists.create'),
		createPriceListAssignments: op('pricelists.createPriceListAssignments'),
		createPriceListRecords: op('pricelists.createPriceListRecords'),
		createPriceListsRecords: op('pricelists.createPriceListsRecords'),
		delete: op('pricelists.delete'),
		deleteAll: op('pricelists.deleteAll'),
		deleteManyPriceListAssignments: op(
			'pricelists.deleteManyPriceListAssignments',
		),
		deleteManyPriceListRecords: op('pricelists.deleteManyPriceListRecords'),
		deletePriceListRecord: op('pricelists.deletePriceListRecord'),
		get: op('pricelists.get'),
		getPriceListRecord: op('pricelists.getPriceListRecord'),
		getPriceListRecordsByVariantId: op(
			'pricelists.getPriceListRecordsByVariantId',
		),
		list: op('pricelists.list'),
		listListOfPriceListAssignments: op(
			'pricelists.listListOfPriceListAssignments',
		),
		listPriceListRecords: op('pricelists.listPriceListRecords'),
		setPriceListRecord: op('pricelists.setPriceListRecord'),
		update: op('pricelists.update'),
		upsertPriceListAssignment: op('pricelists.upsertPriceListAssignment'),
		upsertPriceListRecords: op('pricelists.upsertPriceListRecords'),
		upsertPriceListsRecords: op('pricelists.upsertPriceListsRecords'),
	},
	products: {
		create: op('products.create'),
		createBulkPricingRule: op('products.createBulkPricingRule'),
		createCategoryAssignments: op('products.createCategoryAssignments'),
		createChannelAssignments: op('products.createChannelAssignments'),
		createComplexRule: op('products.createComplexRule'),
		createCustomField: op('products.createCustomField'),
		createImage: op('products.createImage'),
		createMetafield: op('products.createMetafield'),
		createMetafields: op('products.createMetafields'),
		createModifier: op('products.createModifier'),
		createModifierImage: op('products.createModifierImage'),
		createModifierValue: op('products.createModifierValue'),
		createReview: op('products.createReview'),
		createVariant: op('products.createVariant'),
		createVariantImage: op('products.createVariantImage'),
		createVariantMetafield: op('products.createVariantMetafield'),
		createVariantOption: op('products.createVariantOption'),
		createVariantOptionValue: op('products.createVariantOptionValue'),
		createVideo: op('products.createVideo'),
		delete: op('products.delete'),
		deleteBulkPricingRule: op('products.deleteBulkPricingRule'),
		deleteComplexRule: op('products.deleteComplexRule'),
		deleteCustomField: op('products.deleteCustomField'),
		deleteImage: op('products.deleteImage'),
		deleteMany: op('products.deleteMany'),
		deleteManyCategoryAssignments: op('products.deleteManyCategoryAssignments'),
		deleteManyChannelAssignments: op('products.deleteManyChannelAssignments'),
		deleteManyMetafields: op('products.deleteManyMetafields'),
		deleteMetafield: op('products.deleteMetafield'),
		deleteModifier: op('products.deleteModifier'),
		deleteModifierValue: op('products.deleteModifierValue'),
		deleteReview: op('products.deleteReview'),
		deleteVariant: op('products.deleteVariant'),
		deleteVariantMetafield: op('products.deleteVariantMetafield'),
		deleteVariantOption: op('products.deleteVariantOption'),
		deleteVariantOptionValue: op('products.deleteVariantOptionValue'),
		deleteVideo: op('products.deleteVideo'),
		get: op('products.get'),
		getBulkPricingRule: op('products.getBulkPricingRule'),
		getComplexRule: op('products.getComplexRule'),
		getCustomField: op('products.getCustomField'),
		getImage: op('products.getImage'),
		getMetafield: op('products.getMetafield'),
		getModifier: op('products.getModifier'),
		getModifierValue: op('products.getModifierValue'),
		getReview: op('products.getReview'),
		getVariant: op('products.getVariant'),
		getVariantMetafield: op('products.getVariantMetafield'),
		getVariantOption: op('products.getVariantOption'),
		getVariantOptionValue: op('products.getVariantOptionValue'),
		getVideo: op('products.getVideo'),
		list: op('products.list'),
		listAllBulkPricingRules: op('products.listAllBulkPricingRules'),
		listAllMetafields: op('products.listAllMetafields'),
		listCategoryAssignments: op('products.listCategoryAssignments'),
		listChannelAssignments: op('products.listChannelAssignments'),
		listComplexRules: op('products.listComplexRules'),
		listCustomFields: op('products.listCustomFields'),
		listImages: op('products.listImages'),
		listMetafields: op('products.listMetafields'),
		listModifierValues: op('products.listModifierValues'),
		listModifiers: op('products.listModifiers'),
		listReviews: op('products.listReviews'),
		listVariantMetafields: op('products.listVariantMetafields'),
		listVariantOptionValues: op('products.listVariantOptionValues'),
		listVariantOptions: op('products.listVariantOptions'),
		listVariants: op('products.listVariants'),
		listVideos: op('products.listVideos'),
		update: op('products.update'),
		updateBatch: op('products.updateBatch'),
		updateBulkPricingRule: op('products.updateBulkPricingRule'),
		updateComplexRule: op('products.updateComplexRule'),
		updateCustomField: op('products.updateCustomField'),
		updateImage: op('products.updateImage'),
		updateMetafield: op('products.updateMetafield'),
		updateMetafields: op('products.updateMetafields'),
		updateModifier: op('products.updateModifier'),
		updateModifierValue: op('products.updateModifierValue'),
		updateReview: op('products.updateReview'),
		updateVariant: op('products.updateVariant'),
		updateVariantMetafield: op('products.updateVariantMetafield'),
		updateVariantOption: op('products.updateVariantOption'),
		updateVariantOptionValue: op('products.updateVariantOptionValue'),
		updateVideo: op('products.updateVideo'),
	},
	promotions: {
		archivePromotions: op('promotions.archivePromotions'),
		create: op('promotions.create'),
		createCode: op('promotions.createCode'),
		delete: op('promotions.delete'),
		deleteCouponCode: op('promotions.deleteCouponCode'),
		deleteCouponCodeByCode: op('promotions.deleteCouponCodeByCode'),
		deleteMany: op('promotions.deleteMany'),
		deleteManyCouponCodes: op('promotions.deleteManyCouponCodes'),
		generatePromotionCodesBatch: op('promotions.generatePromotionCodesBatch'),
		get: op('promotions.get'),
		getCouponCodeByCode: op('promotions.getCouponCodeByCode'),
		getGlobalSettings: op('promotions.getGlobalSettings'),
		getLatestTask: op('promotions.getLatestTask'),
		importPromotionCodes: op('promotions.importPromotionCodes'),
		list: op('promotions.list'),
		listCodes: op('promotions.listCodes'),
		reschedulePromotionCodes: op('promotions.reschedulePromotionCodes'),
		unarchivePromotions: op('promotions.unarchivePromotions'),
		update: op('promotions.update'),
		updateGlobalSettings: op('promotions.updateGlobalSettings'),
	},
	redirects: {
		create: op('redirects.create'),
		delete: op('redirects.delete'),
		update: op('redirects.update'),
	},
	segments: {
		addProfiles: op('segments.addProfiles'),
		create: op('segments.create'),
		deleteMany: op('segments.deleteMany'),
		list: op('segments.list'),
		listProfiles: op('segments.listProfiles'),
		removeProfiles: op('segments.removeProfiles'),
		updateMany: op('segments.updateMany'),
	},
	settings: {
		createFaviconImage: op('settings.createFaviconImage'),
		createLogoImage: op('settings.createLogoImage'),
		getAnalyticsProvider: op('settings.getAnalyticsProvider'),
		getCatalog: op('settings.getCatalog'),
		getInventory: op('settings.getInventory'),
		getLocale: op('settings.getLocale'),
		getLogo: op('settings.getLogo'),
		getRobotsTxt: op('settings.getRobotsTxt'),
		getStoreProfile: op('settings.getStoreProfile'),
		getStorefrontCategory: op('settings.getStorefrontCategory'),
		getStorefrontProduct: op('settings.getStorefrontProduct'),
		getStorefrontSearch: op('settings.getStorefrontSearch'),
		getStorefrontSecurity: op('settings.getStorefrontSecurity'),
		getStorefrontSeo: op('settings.getStorefrontSeo'),
		getStorefrontStatus: op('settings.getStorefrontStatus'),
		listAnalyticsProviders: op('settings.listAnalyticsProviders'),
		listAvailableFilters: op('settings.listAvailableFilters'),
		listEmailStatuses: op('settings.listEmailStatuses'),
		listEnabledSearchFilters: op('settings.listEnabledSearchFilters'),
		listFiltersContexts: op('settings.listFiltersContexts'),
		listInventoryNotifications: op('settings.listInventoryNotifications'),
		listMeasurementUnits: op('settings.listMeasurementUnits'),
		updateAnalyticsProvider: op('settings.updateAnalyticsProvider'),
		updateCatalog: op('settings.updateCatalog'),
		updateEmailStatuses: op('settings.updateEmailStatuses'),
		updateEnabledSearchFilters: op('settings.updateEnabledSearchFilters'),
		updateInventory: op('settings.updateInventory'),
		updateInventoryNotifications: op('settings.updateInventoryNotifications'),
		updateLocale: op('settings.updateLocale'),
		updateLogo: op('settings.updateLogo'),
		updateMeasurementUnits: op('settings.updateMeasurementUnits'),
		updateRobotsTxt: op('settings.updateRobotsTxt'),
		updateStoreProfile: op('settings.updateStoreProfile'),
		updateStorefrontCategory: op('settings.updateStorefrontCategory'),
		updateStorefrontProduct: op('settings.updateStorefrontProduct'),
		updateStorefrontSearch: op('settings.updateStorefrontSearch'),
		updateStorefrontSecurity: op('settings.updateStorefrontSecurity'),
		updateStorefrontSeo: op('settings.updateStorefrontSeo'),
		updateStorefrontStatus: op('settings.updateStorefrontStatus'),
		upsertFiltersContexts: op('settings.upsertFiltersContexts'),
	},
	shipping: {
		createCarrierConnection: op('shipping.createCarrierConnection'),
		createMethod: op('shipping.createMethod'),
		createZones: op('shipping.createZones'),
		deleteCarrierConnection: op('shipping.deleteCarrierConnection'),
		deleteCustomsInformation: op('shipping.deleteCustomsInformation'),
		deleteMethod: op('shipping.deleteMethod'),
		deleteZone: op('shipping.deleteZone'),
		getChannelSettings: op('shipping.getChannelSettings'),
		getCustomsInformation: op('shipping.getCustomsInformation'),
		getMethod: op('shipping.getMethod'),
		getSettings: op('shipping.getSettings'),
		getZone: op('shipping.getZone'),
		listZoneMethods: op('shipping.listZoneMethods'),
		listZones: op('shipping.listZones'),
		updateCarrierConnection: op('shipping.updateCarrierConnection'),
		updateChannelSettings: op('shipping.updateChannelSettings'),
		updateCustomsInformation: op('shipping.updateCustomsInformation'),
		updateMethod: op('shipping.updateMethod'),
		updateSettings: op('shipping.updateSettings'),
		updateZone: op('shipping.updateZone'),
	},
	shopperProfiles: {
		create: op('shopperProfiles.create'),
		delete: op('shopperProfiles.delete'),
		list: op('shopperProfiles.list'),
		listSegments: op('shopperProfiles.listSegments'),
	},
	sites: {
		create: op('sites.create'),
		createRoute: op('sites.createRoute'),
		delete: op('sites.delete'),
		deleteRoute: op('sites.deleteRoute'),
		get: op('sites.get'),
		getCertificate: op('sites.getCertificate'),
		getRoute: op('sites.getRoute'),
		list: op('sites.list'),
		listCertificates: op('sites.listCertificates'),
		listRoutes: op('sites.listRoutes'),
		update: op('sites.update'),
		updateRoute: op('sites.updateRoute'),
		updateRoutes: op('sites.updateRoutes'),
		upsertCertificate: op('sites.upsertCertificate'),
	},
	store: {
		createMetafields: op('store.createMetafields'),
		deleteManyMetafields: op('store.deleteManyMetafields'),
		deleteMetafield: op('store.deleteMetafield'),
		get: op('store.get'),
		getMetafield: op('store.getMetafield'),
		listMetafields: op('store.listMetafields'),
		listStaffActionLogs: op('store.listStaffActionLogs'),
		listSystemLogs: op('store.listSystemLogs'),
		updateMetafield: op('store.updateMetafield'),
		updateMetafields: op('store.updateMetafields'),
	},
	storefront: {
		createRedirectExportJob: op('storefront.createRedirectExportJob'),
		createRedirectImportJob: op('storefront.createRedirectImportJob'),
		deleteManyCustomTemplateAssociations: op(
			'storefront.deleteManyCustomTemplateAssociations',
		),
		deleteManyRedirects: op('storefront.deleteManyRedirects'),
		getRedirectExportDownload: op('storefront.getRedirectExportDownload'),
		listCustomTemplateAssociations: op(
			'storefront.listCustomTemplateAssociations',
		),
		listRedirectExportEvents: op('storefront.listRedirectExportEvents'),
		listRedirectImportEvents: op('storefront.listRedirectImportEvents'),
		listRedirectImportExportJobs: op('storefront.listRedirectImportExportJobs'),
		listRedirects: op('storefront.listRedirects'),
		upsertCustomTemplateAssociations: op(
			'storefront.upsertCustomTemplateAssociations',
		),
		upsertRedirects: op('storefront.upsertRedirects'),
	},
	storefrontTokens: {
		create: op('storefrontTokens.create'),
		createCustomerImpersonation: op(
			'storefrontTokens.createCustomerImpersonation',
		),
		createPrivate: op('storefrontTokens.createPrivate'),
		list: op('storefrontTokens.list'),
		listCustomerImpersonation: op('storefrontTokens.listCustomerImpersonation'),
		listPrivate: op('storefrontTokens.listPrivate'),
		revoke: op('storefrontTokens.revoke'),
		revokeAll: op('storefrontTokens.revokeAll'),
		revokeAllCustomerImpersonation: op(
			'storefrontTokens.revokeAllCustomerImpersonation',
		),
		revokeAllPrivate: op('storefrontTokens.revokeAllPrivate'),
		revokeByJti: op('storefrontTokens.revokeByJti'),
		revokeCustomerImpersonationByJti: op(
			'storefrontTokens.revokeCustomerImpersonationByJti',
		),
		revokePrivateByJti: op('storefrontTokens.revokePrivateByJti'),
	},
	summary: {
		getCatalog: op('summary.getCatalog'),
	},
	tax: {
		createClasses: op('tax.createClasses'),
		createProperties: op('tax.createProperties'),
		createRates: op('tax.createRates'),
		createZones: op('tax.createZones'),
		deleteManyClasses: op('tax.deleteManyClasses'),
		deleteManyCustomers: op('tax.deleteManyCustomers'),
		deleteManyProductProperties: op('tax.deleteManyProductProperties'),
		deleteManyProperties: op('tax.deleteManyProperties'),
		deleteManyRates: op('tax.deleteManyRates'),
		deleteManyZones: op('tax.deleteManyZones'),
		getSettings: op('tax.getSettings'),
		listCustomers: op('tax.listCustomers'),
		listProductsProperties: op('tax.listProductsProperties'),
		listProperties: op('tax.listProperties'),
		listRates: op('tax.listRates'),
		listZones: op('tax.listZones'),
		updateClasses: op('tax.updateClasses'),
		updateCustomers: op('tax.updateCustomers'),
		updateProductProperties: op('tax.updateProductProperties'),
		updateProperties: op('tax.updateProperties'),
		updateRates: op('tax.updateRates'),
		updateSettings: op('tax.updateSettings'),
		updateZones: op('tax.updateZones'),
		zoneCheck: op('tax.zoneCheck'),
	},
	taxClasses: {
		get: op('taxClasses.get'),
		list: op('taxClasses.list'),
	},
	themes: {
		activateStoreTheme: op('themes.activateStoreTheme'),
		deleteStore: op('themes.deleteStore'),
		downloadStore: op('themes.downloadStore'),
		get: op('themes.get'),
		getConfiguration: op('themes.getConfiguration'),
		getCustomTemplates: op('themes.getCustomTemplates'),
		getStoreJob: op('themes.getStoreJob'),
		list: op('themes.list'),
		uploadStoreTheme: op('themes.uploadStoreTheme'),
		validateConfiguration: op('themes.validateConfiguration'),
	},
	time: {
		getSystemTimestamp: op('time.getSystemTimestamp'),
	},
	trees: {
		createCategories: op('trees.createCategories'),
		deleteCategory: op('trees.deleteCategory'),
		deleteManyCategories: op('trees.deleteManyCategories'),
		getHierarchy: op('trees.getHierarchy'),
		list: op('trees.list'),
		listAllCategories: op('trees.listAllCategories'),
		updateCategories: op('trees.updateCategories'),
		upsertCategory: op('trees.upsertCategory'),
	},
	variants: {
		createMetafields: op('variants.createMetafields'),
		deleteManyMetafields: op('variants.deleteManyMetafields'),
		list: op('variants.list'),
		listMetafields: op('variants.listMetafields'),
		updateBatch: op('variants.updateBatch'),
		updateMetafields: op('variants.updateMetafields'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		getHooksAdmin: op('webhooks.getHooksAdmin'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
		updateHooksAdmin: op('webhooks.updateHooksAdmin'),
	},
	wishlists: {
		addItem: op('wishlists.addItem'),
		create: op('wishlists.create'),
		delete: op('wishlists.delete'),
		deleteItem: op('wishlists.deleteItem'),
		get: op('wishlists.get'),
		list: op('wishlists.list'),
		update: op('wishlists.update'),
	},
} as const;

export const bigcommerceEndpointSchemas = {
	'abandonedCarts.get': bigcommerceSchemaEntry('abandonedCarts.get'),
	'abandonedCarts.getChannelSettings': bigcommerceSchemaEntry(
		'abandonedCarts.getChannelSettings',
	),
	'abandonedCarts.getGlobalSettings': bigcommerceSchemaEntry(
		'abandonedCarts.getGlobalSettings',
	),
	'abandonedCarts.updateChannelSettings': bigcommerceSchemaEntry(
		'abandonedCarts.updateChannelSettings',
	),
	'abandonedCarts.updateGlobalSettings': bigcommerceSchemaEntry(
		'abandonedCarts.updateGlobalSettings',
	),
	'banners.create': bigcommerceSchemaEntry('banners.create'),
	'banners.delete': bigcommerceSchemaEntry('banners.delete'),
	'banners.deleteAll': bigcommerceSchemaEntry('banners.deleteAll'),
	'banners.get': bigcommerceSchemaEntry('banners.get'),
	'banners.count': bigcommerceSchemaEntry('banners.count'),
	'banners.list': bigcommerceSchemaEntry('banners.list'),
	'banners.update': bigcommerceSchemaEntry('banners.update'),
	'blog.createPosts': bigcommerceSchemaEntry('blog.createPosts'),
	'blog.deletePost': bigcommerceSchemaEntry('blog.deletePost'),
	'blog.deleteAllPosts': bigcommerceSchemaEntry('blog.deleteAllPosts'),
	'blog.getPost': bigcommerceSchemaEntry('blog.getPost'),
	'blog.listPosts': bigcommerceSchemaEntry('blog.listPosts'),
	'blog.countPosts': bigcommerceSchemaEntry('blog.countPosts'),
	'blog.listTags': bigcommerceSchemaEntry('blog.listTags'),
	'blog.updatePost': bigcommerceSchemaEntry('blog.updatePost'),
	'brands.create': bigcommerceSchemaEntry('brands.create'),
	'brands.createImage': bigcommerceSchemaEntry('brands.createImage'),
	'brands.createMetafield': bigcommerceSchemaEntry('brands.createMetafield'),
	'brands.createMetafields': bigcommerceSchemaEntry('brands.createMetafields'),
	'brands.delete': bigcommerceSchemaEntry('brands.delete'),
	'brands.deleteImage': bigcommerceSchemaEntry('brands.deleteImage'),
	'brands.deleteMetafield': bigcommerceSchemaEntry('brands.deleteMetafield'),
	'brands.deleteManyMetafields': bigcommerceSchemaEntry(
		'brands.deleteManyMetafields',
	),
	'brands.deleteMany': bigcommerceSchemaEntry('brands.deleteMany'),
	'brands.get': bigcommerceSchemaEntry('brands.get'),
	'brands.getMetafield': bigcommerceSchemaEntry('brands.getMetafield'),
	'brands.listMetafields': bigcommerceSchemaEntry('brands.listMetafields'),
	'brands.listAllMetafields': bigcommerceSchemaEntry(
		'brands.listAllMetafields',
	),
	'brands.list': bigcommerceSchemaEntry('brands.list'),
	'brands.update': bigcommerceSchemaEntry('brands.update'),
	'brands.updateMetafield': bigcommerceSchemaEntry('brands.updateMetafield'),
	'brands.updateMetafields': bigcommerceSchemaEntry('brands.updateMetafields'),
	'carts.addLineItems': bigcommerceSchemaEntry('carts.addLineItems'),
	'carts.create': bigcommerceSchemaEntry('carts.create'),
	'carts.createMetafield': bigcommerceSchemaEntry('carts.createMetafield'),
	'carts.createRedirectUrl': bigcommerceSchemaEntry('carts.createRedirectUrl'),
	'carts.createMetafields': bigcommerceSchemaEntry('carts.createMetafields'),
	'carts.delete': bigcommerceSchemaEntry('carts.delete'),
	'carts.deleteLineItem': bigcommerceSchemaEntry('carts.deleteLineItem'),
	'carts.deleteMetafield': bigcommerceSchemaEntry('carts.deleteMetafield'),
	'carts.deleteManyMetafields': bigcommerceSchemaEntry(
		'carts.deleteManyMetafields',
	),
	'carts.get': bigcommerceSchemaEntry('carts.get'),
	'carts.getMetafield': bigcommerceSchemaEntry('carts.getMetafield'),
	'carts.listMetafields': bigcommerceSchemaEntry('carts.listMetafields'),
	'carts.listAllMetafields': bigcommerceSchemaEntry('carts.listAllMetafields'),
	'carts.getChannelSettings': bigcommerceSchemaEntry(
		'carts.getChannelSettings',
	),
	'carts.getGlobalSettings': bigcommerceSchemaEntry('carts.getGlobalSettings'),
	'carts.update': bigcommerceSchemaEntry('carts.update'),
	'carts.updateLineItem': bigcommerceSchemaEntry('carts.updateLineItem'),
	'carts.updateMetafield': bigcommerceSchemaEntry('carts.updateMetafield'),
	'carts.updateMetafields': bigcommerceSchemaEntry('carts.updateMetafields'),
	'carts.updateChannelSettings': bigcommerceSchemaEntry(
		'carts.updateChannelSettings',
	),
	'carts.updateGlobalSettings': bigcommerceSchemaEntry(
		'carts.updateGlobalSettings',
	),
	'categories.createMetafields': bigcommerceSchemaEntry(
		'categories.createMetafields',
	),
	'categories.createImage': bigcommerceSchemaEntry('categories.createImage'),
	'categories.createMetafield': bigcommerceSchemaEntry(
		'categories.createMetafield',
	),
	'categories.deleteManyMetafields': bigcommerceSchemaEntry(
		'categories.deleteManyMetafields',
	),
	'categories.deleteImage': bigcommerceSchemaEntry('categories.deleteImage'),
	'categories.deleteMetafield': bigcommerceSchemaEntry(
		'categories.deleteMetafield',
	),
	'categories.listAllMetafields': bigcommerceSchemaEntry(
		'categories.listAllMetafields',
	),
	'categories.getMetafield': bigcommerceSchemaEntry('categories.getMetafield'),
	'categories.listMetafields': bigcommerceSchemaEntry(
		'categories.listMetafields',
	),
	'categories.listSortOrders': bigcommerceSchemaEntry(
		'categories.listSortOrders',
	),
	'categories.updateMetafields': bigcommerceSchemaEntry(
		'categories.updateMetafields',
	),
	'categories.updateMetafield': bigcommerceSchemaEntry(
		'categories.updateMetafield',
	),
	'categories.updateSortOrders': bigcommerceSchemaEntry(
		'categories.updateSortOrders',
	),
	'channels.create': bigcommerceSchemaEntry('channels.create'),
	'channels.createListings': bigcommerceSchemaEntry('channels.createListings'),
	'channels.createMenus': bigcommerceSchemaEntry('channels.createMenus'),
	'channels.createMetafield': bigcommerceSchemaEntry(
		'channels.createMetafield',
	),
	'channels.createSite': bigcommerceSchemaEntry('channels.createSite'),
	'channels.createMetafields': bigcommerceSchemaEntry(
		'channels.createMetafields',
	),
	'channels.createMultipleCurrencyAssignments': bigcommerceSchemaEntry(
		'channels.createMultipleCurrencyAssignments',
	),
	'channels.createSingleCurrencyAssignments': bigcommerceSchemaEntry(
		'channels.createSingleCurrencyAssignments',
	),
	'channels.deleteMenus': bigcommerceSchemaEntry('channels.deleteMenus'),
	'channels.deleteMetafield': bigcommerceSchemaEntry(
		'channels.deleteMetafield',
	),
	'channels.deleteSite': bigcommerceSchemaEntry('channels.deleteSite'),
	'channels.deleteManyMetafields': bigcommerceSchemaEntry(
		'channels.deleteManyMetafields',
	),
	'channels.deleteCheckoutUrl': bigcommerceSchemaEntry(
		'channels.deleteCheckoutUrl',
	),
	'channels.deleteManySingleCurrencyAssignments': bigcommerceSchemaEntry(
		'channels.deleteManySingleCurrencyAssignments',
	),
	'channels.get': bigcommerceSchemaEntry('channels.get'),
	'channels.listAllCurrencyAssignments': bigcommerceSchemaEntry(
		'channels.listAllCurrencyAssignments',
	),
	'channels.getActiveTheme': bigcommerceSchemaEntry('channels.getActiveTheme'),
	'channels.getListing': bigcommerceSchemaEntry('channels.getListing'),
	'channels.listListings': bigcommerceSchemaEntry('channels.listListings'),
	'channels.getMenus': bigcommerceSchemaEntry('channels.getMenus'),
	'channels.getMetafield': bigcommerceSchemaEntry('channels.getMetafield'),
	'channels.listMetafields': bigcommerceSchemaEntry('channels.listMetafields'),
	'channels.getSite': bigcommerceSchemaEntry('channels.getSite'),
	'channels.listAllMetafields': bigcommerceSchemaEntry(
		'channels.listAllMetafields',
	),
	'channels.listSingleCurrencyAssignments': bigcommerceSchemaEntry(
		'channels.listSingleCurrencyAssignments',
	),
	'channels.list': bigcommerceSchemaEntry('channels.list'),
	'channels.update': bigcommerceSchemaEntry('channels.update'),
	'channels.updateListings': bigcommerceSchemaEntry('channels.updateListings'),
	'channels.updateMetafield': bigcommerceSchemaEntry(
		'channels.updateMetafield',
	),
	'channels.updateSite': bigcommerceSchemaEntry('channels.updateSite'),
	'channels.updateMetafields': bigcommerceSchemaEntry(
		'channels.updateMetafields',
	),
	'channels.updateCheckoutUrl': bigcommerceSchemaEntry(
		'channels.updateCheckoutUrl',
	),
	'channels.updateMultipleCurrencyAssignments': bigcommerceSchemaEntry(
		'channels.updateMultipleCurrencyAssignments',
	),
	'channels.updateSingleCurrencyAssignments': bigcommerceSchemaEntry(
		'channels.updateSingleCurrencyAssignments',
	),
	'checkouts.addBillingAddress': bigcommerceSchemaEntry(
		'checkouts.addBillingAddress',
	),
	'checkouts.addConsignment': bigcommerceSchemaEntry(
		'checkouts.addConsignment',
	),
	'checkouts.addCoupon': bigcommerceSchemaEntry('checkouts.addCoupon'),
	'checkouts.addDiscount': bigcommerceSchemaEntry('checkouts.addDiscount'),
	'checkouts.addFees': bigcommerceSchemaEntry('checkouts.addFees'),
	'checkouts.createToken': bigcommerceSchemaEntry('checkouts.createToken'),
	'checkouts.createOrder': bigcommerceSchemaEntry('checkouts.createOrder'),
	'checkouts.deleteConsignment': bigcommerceSchemaEntry(
		'checkouts.deleteConsignment',
	),
	'checkouts.deleteCoupon': bigcommerceSchemaEntry('checkouts.deleteCoupon'),
	'checkouts.deleteManyFees': bigcommerceSchemaEntry(
		'checkouts.deleteManyFees',
	),
	'checkouts.get': bigcommerceSchemaEntry('checkouts.get'),
	'checkouts.getChannelSettings': bigcommerceSchemaEntry(
		'checkouts.getChannelSettings',
	),
	'checkouts.getSettings': bigcommerceSchemaEntry('checkouts.getSettings'),
	'checkouts.update': bigcommerceSchemaEntry('checkouts.update'),
	'checkouts.updateChannelSettings': bigcommerceSchemaEntry(
		'checkouts.updateChannelSettings',
	),
	'checkouts.updateBillingAddress': bigcommerceSchemaEntry(
		'checkouts.updateBillingAddress',
	),
	'checkouts.updateConsignment': bigcommerceSchemaEntry(
		'checkouts.updateConsignment',
	),
	'checkouts.updateSettings': bigcommerceSchemaEntry(
		'checkouts.updateSettings',
	),
	'checkouts.updateFees': bigcommerceSchemaEntry('checkouts.updateFees'),
	'content.createPageWidgets': bigcommerceSchemaEntry(
		'content.createPageWidgets',
	),
	'content.createPages': bigcommerceSchemaEntry('content.createPages'),
	'content.createPlacement': bigcommerceSchemaEntry('content.createPlacement'),
	'content.createScript': bigcommerceSchemaEntry('content.createScript'),
	'content.createWidget': bigcommerceSchemaEntry('content.createWidget'),
	'content.createWidgetTemplate': bigcommerceSchemaEntry(
		'content.createWidgetTemplate',
	),
	'content.deletePage': bigcommerceSchemaEntry('content.deletePage'),
	'content.deleteManyPages': bigcommerceSchemaEntry('content.deleteManyPages'),
	'content.deletePlacement': bigcommerceSchemaEntry('content.deletePlacement'),
	'content.deleteScript': bigcommerceSchemaEntry('content.deleteScript'),
	'content.deleteWidget': bigcommerceSchemaEntry('content.deleteWidget'),
	'content.deleteWidgetTemplate': bigcommerceSchemaEntry(
		'content.deleteWidgetTemplate',
	),
	'content.listRegions': bigcommerceSchemaEntry('content.listRegions'),
	'content.getPage': bigcommerceSchemaEntry('content.getPage'),
	'content.listPageWidgets': bigcommerceSchemaEntry('content.listPageWidgets'),
	'content.listPages': bigcommerceSchemaEntry('content.listPages'),
	'content.getPlacement': bigcommerceSchemaEntry('content.getPlacement'),
	'content.listPlacements': bigcommerceSchemaEntry('content.listPlacements'),
	'content.getScript': bigcommerceSchemaEntry('content.getScript'),
	'content.listScripts': bigcommerceSchemaEntry('content.listScripts'),
	'content.getWidget': bigcommerceSchemaEntry('content.getWidget'),
	'content.getWidgetTemplate': bigcommerceSchemaEntry(
		'content.getWidgetTemplate',
	),
	'content.listWidgetTemplates': bigcommerceSchemaEntry(
		'content.listWidgetTemplates',
	),
	'content.listWidgets': bigcommerceSchemaEntry('content.listWidgets'),
	'content.previewWidget': bigcommerceSchemaEntry('content.previewWidget'),
	'content.updatePage': bigcommerceSchemaEntry('content.updatePage'),
	'content.updatePages': bigcommerceSchemaEntry('content.updatePages'),
	'content.updatePlacement': bigcommerceSchemaEntry('content.updatePlacement'),
	'content.updateScript': bigcommerceSchemaEntry('content.updateScript'),
	'content.updateWidget': bigcommerceSchemaEntry('content.updateWidget'),
	'content.updateWidgetTemplate': bigcommerceSchemaEntry(
		'content.updateWidgetTemplate',
	),
	'countries.get': bigcommerceSchemaEntry('countries.get'),
	'countries.count': bigcommerceSchemaEntry('countries.count'),
	'countries.getState': bigcommerceSchemaEntry('countries.getState'),
	'countries.listStates': bigcommerceSchemaEntry('countries.listStates'),
	'countries.countStates': bigcommerceSchemaEntry('countries.countStates'),
	'countries.listAllStates': bigcommerceSchemaEntry('countries.listAllStates'),
	'countries.countAllStates': bigcommerceSchemaEntry(
		'countries.countAllStates',
	),
	'countries.list': bigcommerceSchemaEntry('countries.list'),
	'coupons.create': bigcommerceSchemaEntry('coupons.create'),
	'coupons.delete': bigcommerceSchemaEntry('coupons.delete'),
	'coupons.deleteAll': bigcommerceSchemaEntry('coupons.deleteAll'),
	'coupons.count': bigcommerceSchemaEntry('coupons.count'),
	'coupons.list': bigcommerceSchemaEntry('coupons.list'),
	'coupons.update': bigcommerceSchemaEntry('coupons.update'),
	'currencies.create': bigcommerceSchemaEntry('currencies.create'),
	'currencies.delete': bigcommerceSchemaEntry('currencies.delete'),
	'currencies.deleteAll': bigcommerceSchemaEntry('currencies.deleteAll'),
	'currencies.get': bigcommerceSchemaEntry('currencies.get'),
	'currencies.list': bigcommerceSchemaEntry('currencies.list'),
	'currencies.update': bigcommerceSchemaEntry('currencies.update'),
	'customerGroups.create': bigcommerceSchemaEntry('customerGroups.create'),
	'customerGroups.delete': bigcommerceSchemaEntry('customerGroups.delete'),
	'customerGroups.get': bigcommerceSchemaEntry('customerGroups.get'),
	'customerGroups.count': bigcommerceSchemaEntry('customerGroups.count'),
	'customerGroups.list': bigcommerceSchemaEntry('customerGroups.list'),
	'customerGroups.update': bigcommerceSchemaEntry('customerGroups.update'),
	'customers.create': bigcommerceSchemaEntry('customers.create'),
	'customers.createMetafields': bigcommerceSchemaEntry(
		'customers.createMetafields',
	),
	'customers.createAddresses': bigcommerceSchemaEntry(
		'customers.createAddresses',
	),
	'customers.createAttributes': bigcommerceSchemaEntry(
		'customers.createAttributes',
	),
	'customers.createManyMetafields': bigcommerceSchemaEntry(
		'customers.createManyMetafields',
	),
	'customers.createSubscriber': bigcommerceSchemaEntry(
		'customers.createSubscriber',
	),
	'customers.deleteMetafieldsId': bigcommerceSchemaEntry(
		'customers.deleteMetafieldsId',
	),
	'customers.deleteManyAddresses': bigcommerceSchemaEntry(
		'customers.deleteManyAddresses',
	),
	'customers.deleteManyAttributeValues': bigcommerceSchemaEntry(
		'customers.deleteManyAttributeValues',
	),
	'customers.deleteManyAttributes': bigcommerceSchemaEntry(
		'customers.deleteManyAttributes',
	),
	'customers.deleteManyMetafields': bigcommerceSchemaEntry(
		'customers.deleteManyMetafields',
	),
	'customers.deleteMany': bigcommerceSchemaEntry('customers.deleteMany'),
	'customers.deleteSubscriber': bigcommerceSchemaEntry(
		'customers.deleteSubscriber',
	),
	'customers.deleteManySubscribers': bigcommerceSchemaEntry(
		'customers.deleteManySubscribers',
	),
	'customers.listAllMetafields': bigcommerceSchemaEntry(
		'customers.listAllMetafields',
	),
	'customers.getConsent': bigcommerceSchemaEntry('customers.getConsent'),
	'customers.listStoredInstruments': bigcommerceSchemaEntry(
		'customers.listStoredInstruments',
	),
	'customers.listAddresses': bigcommerceSchemaEntry('customers.listAddresses'),
	'customers.listAttributeValues': bigcommerceSchemaEntry(
		'customers.listAttributeValues',
	),
	'customers.listAttributes': bigcommerceSchemaEntry(
		'customers.listAttributes',
	),
	'customers.listFormFieldValues': bigcommerceSchemaEntry(
		'customers.listFormFieldValues',
	),
	'customers.listMetafields': bigcommerceSchemaEntry(
		'customers.listMetafields',
	),
	'customers.getSettings': bigcommerceSchemaEntry('customers.getSettings'),
	'customers.getSettingsChannel': bigcommerceSchemaEntry(
		'customers.getSettingsChannel',
	),
	'customers.getMetafieldsId': bigcommerceSchemaEntry(
		'customers.getMetafieldsId',
	),
	'customers.getSubscriber': bigcommerceSchemaEntry('customers.getSubscriber'),
	'customers.listSubscribers': bigcommerceSchemaEntry(
		'customers.listSubscribers',
	),
	'customers.list': bigcommerceSchemaEntry('customers.list'),
	'customers.updateBatch': bigcommerceSchemaEntry('customers.updateBatch'),
	'customers.updateConsent': bigcommerceSchemaEntry('customers.updateConsent'),
	'customers.updateMetafield': bigcommerceSchemaEntry(
		'customers.updateMetafield',
	),
	'customers.updateAddresses': bigcommerceSchemaEntry(
		'customers.updateAddresses',
	),
	'customers.updateAttributes': bigcommerceSchemaEntry(
		'customers.updateAttributes',
	),
	'customers.updateMetafields': bigcommerceSchemaEntry(
		'customers.updateMetafields',
	),
	'customers.updateSettings': bigcommerceSchemaEntry(
		'customers.updateSettings',
	),
	'customers.updateSettingsChannel': bigcommerceSchemaEntry(
		'customers.updateSettingsChannel',
	),
	'customers.updateSubscriber': bigcommerceSchemaEntry(
		'customers.updateSubscriber',
	),
	'customers.upsertAttributeValues': bigcommerceSchemaEntry(
		'customers.upsertAttributeValues',
	),
	'customers.validateCredentials': bigcommerceSchemaEntry(
		'customers.validateCredentials',
	),
	'giftCertificates.create': bigcommerceSchemaEntry('giftCertificates.create'),
	'giftCertificates.delete': bigcommerceSchemaEntry('giftCertificates.delete'),
	'giftCertificates.deleteAll': bigcommerceSchemaEntry(
		'giftCertificates.deleteAll',
	),
	'giftCertificates.get': bigcommerceSchemaEntry('giftCertificates.get'),
	'giftCertificates.list': bigcommerceSchemaEntry('giftCertificates.list'),
	'giftCertificates.update': bigcommerceSchemaEntry('giftCertificates.update'),
	'inventory.adjustStock': bigcommerceSchemaEntry('inventory.adjustStock'),
	'inventory.createLocationMetafield': bigcommerceSchemaEntry(
		'inventory.createLocationMetafield',
	),
	'inventory.createLocations': bigcommerceSchemaEntry(
		'inventory.createLocations',
	),
	'inventory.createLocationsMetafields': bigcommerceSchemaEntry(
		'inventory.createLocationsMetafields',
	),
	'inventory.deleteLocationMetafield': bigcommerceSchemaEntry(
		'inventory.deleteLocationMetafield',
	),
	'inventory.deleteManyLocations': bigcommerceSchemaEntry(
		'inventory.deleteManyLocations',
	),
	'inventory.deleteManyLocationsMetafields': bigcommerceSchemaEntry(
		'inventory.deleteManyLocationsMetafields',
	),
	'inventory.listItems': bigcommerceSchemaEntry('inventory.listItems'),
	'inventory.listLocationItems': bigcommerceSchemaEntry(
		'inventory.listLocationItems',
	),
	'inventory.getLocationMetafield': bigcommerceSchemaEntry(
		'inventory.getLocationMetafield',
	),
	'inventory.listLocationMetafields': bigcommerceSchemaEntry(
		'inventory.listLocationMetafields',
	),
	'inventory.listLocations': bigcommerceSchemaEntry('inventory.listLocations'),
	'inventory.listLocationsMetafields': bigcommerceSchemaEntry(
		'inventory.listLocationsMetafields',
	),
	'inventory.setStock': bigcommerceSchemaEntry('inventory.setStock'),
	'inventory.updateLocationItems': bigcommerceSchemaEntry(
		'inventory.updateLocationItems',
	),
	'inventory.updateLocationMetafield': bigcommerceSchemaEntry(
		'inventory.updateLocationMetafield',
	),
	'inventory.updateLocations': bigcommerceSchemaEntry(
		'inventory.updateLocations',
	),
	'inventory.updateLocationsMetafields': bigcommerceSchemaEntry(
		'inventory.updateLocationsMetafields',
	),
	'marketing.createAbandonedCartEmailTemplate': bigcommerceSchemaEntry(
		'marketing.createAbandonedCartEmailTemplate',
	),
	'marketing.deleteAbandonedCartEmailTemplate': bigcommerceSchemaEntry(
		'marketing.deleteAbandonedCartEmailTemplate',
	),
	'marketing.deleteEmailTemplateOverride': bigcommerceSchemaEntry(
		'marketing.deleteEmailTemplateOverride',
	),
	'marketing.getAbandonedCartEmailTemplate': bigcommerceSchemaEntry(
		'marketing.getAbandonedCartEmailTemplate',
	),
	'marketing.getAbandonedCartEmailTemplateSettings': bigcommerceSchemaEntry(
		'marketing.getAbandonedCartEmailTemplateSettings',
	),
	'marketing.listAbandonedCartEmailTemplates': bigcommerceSchemaEntry(
		'marketing.listAbandonedCartEmailTemplates',
	),
	'marketing.getDefaultAbandonedCartEmailTemplate': bigcommerceSchemaEntry(
		'marketing.getDefaultAbandonedCartEmailTemplate',
	),
	'marketing.getEmailTemplate': bigcommerceSchemaEntry(
		'marketing.getEmailTemplate',
	),
	'marketing.listEmailTemplates': bigcommerceSchemaEntry(
		'marketing.listEmailTemplates',
	),
	'marketing.updateAbandonedCartEmailTemplate': bigcommerceSchemaEntry(
		'marketing.updateAbandonedCartEmailTemplate',
	),
	'marketing.updateAbandonedCartEmailTemplateSettings': bigcommerceSchemaEntry(
		'marketing.updateAbandonedCartEmailTemplateSettings',
	),
	'marketing.updateEmailTemplate': bigcommerceSchemaEntry(
		'marketing.updateEmailTemplate',
	),
	'orderStatuses.getStatus': bigcommerceSchemaEntry('orderStatuses.getStatus'),
	'orderStatuses.list': bigcommerceSchemaEntry('orderStatuses.list'),
	'orders.captureOrderPayment': bigcommerceSchemaEntry(
		'orders.captureOrderPayment',
	),
	'orders.create': bigcommerceSchemaEntry('orders.create'),
	'orders.createMetafield': bigcommerceSchemaEntry('orders.createMetafield'),
	'orders.createShipments': bigcommerceSchemaEntry('orders.createShipments'),
	'orders.createMetafields': bigcommerceSchemaEntry('orders.createMetafields'),
	'orders.createPickup': bigcommerceSchemaEntry('orders.createPickup'),
	'orders.delete': bigcommerceSchemaEntry('orders.delete'),
	'orders.deleteAll': bigcommerceSchemaEntry('orders.deleteAll'),
	'orders.deleteMetafield': bigcommerceSchemaEntry('orders.deleteMetafield'),
	'orders.deleteShipment': bigcommerceSchemaEntry('orders.deleteShipment'),
	'orders.deleteManyShipments': bigcommerceSchemaEntry(
		'orders.deleteManyShipments',
	),
	'orders.deleteManyMetafields': bigcommerceSchemaEntry(
		'orders.deleteManyMetafields',
	),
	'orders.deletePickup': bigcommerceSchemaEntry('orders.deletePickup'),
	'orders.get': bigcommerceSchemaEntry('orders.get'),
	'orders.getChannelSettings': bigcommerceSchemaEntry(
		'orders.getChannelSettings',
	),
	'orders.getGlobalSettings': bigcommerceSchemaEntry(
		'orders.getGlobalSettings',
	),
	'orders.listConsignmentShippingQuotes': bigcommerceSchemaEntry(
		'orders.listConsignmentShippingQuotes',
	),
	'orders.listConsignments': bigcommerceSchemaEntry('orders.listConsignments'),
	'orders.listCoupons': bigcommerceSchemaEntry('orders.listCoupons'),
	'orders.listFees': bigcommerceSchemaEntry('orders.listFees'),
	'orders.listMessages': bigcommerceSchemaEntry('orders.listMessages'),
	'orders.getMetafield': bigcommerceSchemaEntry('orders.getMetafield'),
	'orders.listMetafields': bigcommerceSchemaEntry('orders.listMetafields'),
	'orders.getProduct': bigcommerceSchemaEntry('orders.getProduct'),
	'orders.listProducts': bigcommerceSchemaEntry('orders.listProducts'),
	'orders.getShipment': bigcommerceSchemaEntry('orders.getShipment'),
	'orders.listShipments': bigcommerceSchemaEntry('orders.listShipments'),
	'orders.countShipments': bigcommerceSchemaEntry('orders.countShipments'),
	'orders.getShippingAddress': bigcommerceSchemaEntry(
		'orders.getShippingAddress',
	),
	'orders.listShippingAddressShippingQuotes': bigcommerceSchemaEntry(
		'orders.listShippingAddressShippingQuotes',
	),
	'orders.listShippingAddresses': bigcommerceSchemaEntry(
		'orders.listShippingAddresses',
	),
	'orders.listTaxes': bigcommerceSchemaEntry('orders.listTaxes'),
	'orders.listTransactions': bigcommerceSchemaEntry('orders.listTransactions'),
	'orders.count': bigcommerceSchemaEntry('orders.count'),
	'orders.listAllMetafields': bigcommerceSchemaEntry(
		'orders.listAllMetafields',
	),
	'orders.getPickup': bigcommerceSchemaEntry('orders.getPickup'),
	'orders.getRefund': bigcommerceSchemaEntry('orders.getRefund'),
	'orders.getStoreRefund': bigcommerceSchemaEntry('orders.getStoreRefund'),
	'orders.list': bigcommerceSchemaEntry('orders.list'),
	'orders.listRefunds': bigcommerceSchemaEntry('orders.listRefunds'),
	'orders.listStoreRefunds': bigcommerceSchemaEntry('orders.listStoreRefunds'),
	'orders.quoteRefund': bigcommerceSchemaEntry('orders.quoteRefund'),
	'orders.refund': bigcommerceSchemaEntry('orders.refund'),
	'orders.update': bigcommerceSchemaEntry('orders.update'),
	'orders.updateChannelSettings': bigcommerceSchemaEntry(
		'orders.updateChannelSettings',
	),
	'orders.updateGlobalSettings': bigcommerceSchemaEntry(
		'orders.updateGlobalSettings',
	),
	'orders.updateMetafield': bigcommerceSchemaEntry('orders.updateMetafield'),
	'orders.updateShipment': bigcommerceSchemaEntry('orders.updateShipment'),
	'orders.updateShippingAddress': bigcommerceSchemaEntry(
		'orders.updateShippingAddress',
	),
	'orders.updateMetafields': bigcommerceSchemaEntry('orders.updateMetafields'),
	'orders.updatePickup': bigcommerceSchemaEntry('orders.updatePickup'),
	'orders.voidOrderPayment': bigcommerceSchemaEntry('orders.voidOrderPayment'),
	'payments.createAccessToken': bigcommerceSchemaEntry(
		'payments.createAccessToken',
	),
	'payments.listMethods': bigcommerceSchemaEntry('payments.listMethods'),
	'pickup.createMethods': bigcommerceSchemaEntry('pickup.createMethods'),
	'pickup.deleteManyMethods': bigcommerceSchemaEntry(
		'pickup.deleteManyMethods',
	),
	'pickup.listMethods': bigcommerceSchemaEntry('pickup.listMethods'),
	'pickup.listOptions': bigcommerceSchemaEntry('pickup.listOptions'),
	'pickup.updateMethods': bigcommerceSchemaEntry('pickup.updateMethods'),
	'pricelists.create': bigcommerceSchemaEntry('pricelists.create'),
	'pricelists.createPriceListAssignments': bigcommerceSchemaEntry(
		'pricelists.createPriceListAssignments',
	),
	'pricelists.createPriceListRecords': bigcommerceSchemaEntry(
		'pricelists.createPriceListRecords',
	),
	'pricelists.createPriceListsRecords': bigcommerceSchemaEntry(
		'pricelists.createPriceListsRecords',
	),
	'pricelists.delete': bigcommerceSchemaEntry('pricelists.delete'),
	'pricelists.deleteAll': bigcommerceSchemaEntry('pricelists.deleteAll'),
	'pricelists.deleteManyPriceListAssignments': bigcommerceSchemaEntry(
		'pricelists.deleteManyPriceListAssignments',
	),
	'pricelists.deletePriceListRecord': bigcommerceSchemaEntry(
		'pricelists.deletePriceListRecord',
	),
	'pricelists.deleteManyPriceListRecords': bigcommerceSchemaEntry(
		'pricelists.deleteManyPriceListRecords',
	),
	'pricelists.get': bigcommerceSchemaEntry('pricelists.get'),
	'pricelists.listListOfPriceListAssignments': bigcommerceSchemaEntry(
		'pricelists.listListOfPriceListAssignments',
	),
	'pricelists.getPriceListRecord': bigcommerceSchemaEntry(
		'pricelists.getPriceListRecord',
	),
	'pricelists.listPriceListRecords': bigcommerceSchemaEntry(
		'pricelists.listPriceListRecords',
	),
	'pricelists.getPriceListRecordsByVariantId': bigcommerceSchemaEntry(
		'pricelists.getPriceListRecordsByVariantId',
	),
	'pricelists.list': bigcommerceSchemaEntry('pricelists.list'),
	'pricelists.setPriceListRecord': bigcommerceSchemaEntry(
		'pricelists.setPriceListRecord',
	),
	'pricelists.update': bigcommerceSchemaEntry('pricelists.update'),
	'pricelists.upsertPriceListAssignment': bigcommerceSchemaEntry(
		'pricelists.upsertPriceListAssignment',
	),
	'pricelists.upsertPriceListRecords': bigcommerceSchemaEntry(
		'pricelists.upsertPriceListRecords',
	),
	'pricelists.upsertPriceListsRecords': bigcommerceSchemaEntry(
		'pricelists.upsertPriceListsRecords',
	),
	'products.create': bigcommerceSchemaEntry('products.create'),
	'products.createBulkPricingRule': bigcommerceSchemaEntry(
		'products.createBulkPricingRule',
	),
	'products.createComplexRule': bigcommerceSchemaEntry(
		'products.createComplexRule',
	),
	'products.createCustomField': bigcommerceSchemaEntry(
		'products.createCustomField',
	),
	'products.createImage': bigcommerceSchemaEntry('products.createImage'),
	'products.createMetafield': bigcommerceSchemaEntry(
		'products.createMetafield',
	),
	'products.createModifier': bigcommerceSchemaEntry('products.createModifier'),
	'products.createModifierImage': bigcommerceSchemaEntry(
		'products.createModifierImage',
	),
	'products.createModifierValue': bigcommerceSchemaEntry(
		'products.createModifierValue',
	),
	'products.createReview': bigcommerceSchemaEntry('products.createReview'),
	'products.createVariant': bigcommerceSchemaEntry('products.createVariant'),
	'products.createVariantImage': bigcommerceSchemaEntry(
		'products.createVariantImage',
	),
	'products.createVariantMetafield': bigcommerceSchemaEntry(
		'products.createVariantMetafield',
	),
	'products.createVariantOption': bigcommerceSchemaEntry(
		'products.createVariantOption',
	),
	'products.createVariantOptionValue': bigcommerceSchemaEntry(
		'products.createVariantOptionValue',
	),
	'products.createVideo': bigcommerceSchemaEntry('products.createVideo'),
	'products.createCategoryAssignments': bigcommerceSchemaEntry(
		'products.createCategoryAssignments',
	),
	'products.createChannelAssignments': bigcommerceSchemaEntry(
		'products.createChannelAssignments',
	),
	'products.createMetafields': bigcommerceSchemaEntry(
		'products.createMetafields',
	),
	'products.delete': bigcommerceSchemaEntry('products.delete'),
	'products.deleteBulkPricingRule': bigcommerceSchemaEntry(
		'products.deleteBulkPricingRule',
	),
	'products.deleteMany': bigcommerceSchemaEntry('products.deleteMany'),
	'products.deleteComplexRule': bigcommerceSchemaEntry(
		'products.deleteComplexRule',
	),
	'products.deleteCustomField': bigcommerceSchemaEntry(
		'products.deleteCustomField',
	),
	'products.deleteImage': bigcommerceSchemaEntry('products.deleteImage'),
	'products.deleteMetafield': bigcommerceSchemaEntry(
		'products.deleteMetafield',
	),
	'products.deleteModifier': bigcommerceSchemaEntry('products.deleteModifier'),
	'products.deleteModifierValue': bigcommerceSchemaEntry(
		'products.deleteModifierValue',
	),
	'products.deleteReview': bigcommerceSchemaEntry('products.deleteReview'),
	'products.deleteVariant': bigcommerceSchemaEntry('products.deleteVariant'),
	'products.deleteVariantMetafield': bigcommerceSchemaEntry(
		'products.deleteVariantMetafield',
	),
	'products.deleteVariantOption': bigcommerceSchemaEntry(
		'products.deleteVariantOption',
	),
	'products.deleteVariantOptionValue': bigcommerceSchemaEntry(
		'products.deleteVariantOptionValue',
	),
	'products.deleteVideo': bigcommerceSchemaEntry('products.deleteVideo'),
	'products.deleteManyCategoryAssignments': bigcommerceSchemaEntry(
		'products.deleteManyCategoryAssignments',
	),
	'products.deleteManyChannelAssignments': bigcommerceSchemaEntry(
		'products.deleteManyChannelAssignments',
	),
	'products.deleteManyMetafields': bigcommerceSchemaEntry(
		'products.deleteManyMetafields',
	),
	'products.get': bigcommerceSchemaEntry('products.get'),
	'products.listAllBulkPricingRules': bigcommerceSchemaEntry(
		'products.listAllBulkPricingRules',
	),
	'products.getBulkPricingRule': bigcommerceSchemaEntry(
		'products.getBulkPricingRule',
	),
	'products.getComplexRule': bigcommerceSchemaEntry('products.getComplexRule'),
	'products.listComplexRules': bigcommerceSchemaEntry(
		'products.listComplexRules',
	),
	'products.getCustomField': bigcommerceSchemaEntry('products.getCustomField'),
	'products.listCustomFields': bigcommerceSchemaEntry(
		'products.listCustomFields',
	),
	'products.getImage': bigcommerceSchemaEntry('products.getImage'),
	'products.listImages': bigcommerceSchemaEntry('products.listImages'),
	'products.getMetafield': bigcommerceSchemaEntry('products.getMetafield'),
	'products.listMetafields': bigcommerceSchemaEntry('products.listMetafields'),
	'products.getModifier': bigcommerceSchemaEntry('products.getModifier'),
	'products.getModifierValue': bigcommerceSchemaEntry(
		'products.getModifierValue',
	),
	'products.listModifierValues': bigcommerceSchemaEntry(
		'products.listModifierValues',
	),
	'products.listModifiers': bigcommerceSchemaEntry('products.listModifiers'),
	'products.getReview': bigcommerceSchemaEntry('products.getReview'),
	'products.listReviews': bigcommerceSchemaEntry('products.listReviews'),
	'products.getVariant': bigcommerceSchemaEntry('products.getVariant'),
	'products.getVariantMetafield': bigcommerceSchemaEntry(
		'products.getVariantMetafield',
	),
	'products.listVariantMetafields': bigcommerceSchemaEntry(
		'products.listVariantMetafields',
	),
	'products.getVariantOption': bigcommerceSchemaEntry(
		'products.getVariantOption',
	),
	'products.getVariantOptionValue': bigcommerceSchemaEntry(
		'products.getVariantOptionValue',
	),
	'products.listVariantOptionValues': bigcommerceSchemaEntry(
		'products.listVariantOptionValues',
	),
	'products.listVariantOptions': bigcommerceSchemaEntry(
		'products.listVariantOptions',
	),
	'products.listVariants': bigcommerceSchemaEntry('products.listVariants'),
	'products.getVideo': bigcommerceSchemaEntry('products.getVideo'),
	'products.listVideos': bigcommerceSchemaEntry('products.listVideos'),
	'products.listCategoryAssignments': bigcommerceSchemaEntry(
		'products.listCategoryAssignments',
	),
	'products.listChannelAssignments': bigcommerceSchemaEntry(
		'products.listChannelAssignments',
	),
	'products.listAllMetafields': bigcommerceSchemaEntry(
		'products.listAllMetafields',
	),
	'products.list': bigcommerceSchemaEntry('products.list'),
	'products.update': bigcommerceSchemaEntry('products.update'),
	'products.updateBatch': bigcommerceSchemaEntry('products.updateBatch'),
	'products.updateBulkPricingRule': bigcommerceSchemaEntry(
		'products.updateBulkPricingRule',
	),
	'products.updateComplexRule': bigcommerceSchemaEntry(
		'products.updateComplexRule',
	),
	'products.updateCustomField': bigcommerceSchemaEntry(
		'products.updateCustomField',
	),
	'products.updateImage': bigcommerceSchemaEntry('products.updateImage'),
	'products.updateMetafield': bigcommerceSchemaEntry(
		'products.updateMetafield',
	),
	'products.updateModifier': bigcommerceSchemaEntry('products.updateModifier'),
	'products.updateModifierValue': bigcommerceSchemaEntry(
		'products.updateModifierValue',
	),
	'products.updateReview': bigcommerceSchemaEntry('products.updateReview'),
	'products.updateVariant': bigcommerceSchemaEntry('products.updateVariant'),
	'products.updateVariantMetafield': bigcommerceSchemaEntry(
		'products.updateVariantMetafield',
	),
	'products.updateVariantOption': bigcommerceSchemaEntry(
		'products.updateVariantOption',
	),
	'products.updateVariantOptionValue': bigcommerceSchemaEntry(
		'products.updateVariantOptionValue',
	),
	'products.updateVideo': bigcommerceSchemaEntry('products.updateVideo'),
	'products.updateMetafields': bigcommerceSchemaEntry(
		'products.updateMetafields',
	),
	'promotions.archivePromotions': bigcommerceSchemaEntry(
		'promotions.archivePromotions',
	),
	'promotions.create': bigcommerceSchemaEntry('promotions.create'),
	'promotions.createCode': bigcommerceSchemaEntry('promotions.createCode'),
	'promotions.delete': bigcommerceSchemaEntry('promotions.delete'),
	'promotions.deleteCouponCode': bigcommerceSchemaEntry(
		'promotions.deleteCouponCode',
	),
	'promotions.deleteCouponCodeByCode': bigcommerceSchemaEntry(
		'promotions.deleteCouponCodeByCode',
	),
	'promotions.deleteManyCouponCodes': bigcommerceSchemaEntry(
		'promotions.deleteManyCouponCodes',
	),
	'promotions.deleteMany': bigcommerceSchemaEntry('promotions.deleteMany'),
	'promotions.generatePromotionCodesBatch': bigcommerceSchemaEntry(
		'promotions.generatePromotionCodesBatch',
	),
	'promotions.get': bigcommerceSchemaEntry('promotions.get'),
	'promotions.getCouponCodeByCode': bigcommerceSchemaEntry(
		'promotions.getCouponCodeByCode',
	),
	'promotions.getGlobalSettings': bigcommerceSchemaEntry(
		'promotions.getGlobalSettings',
	),
	'promotions.getLatestTask': bigcommerceSchemaEntry(
		'promotions.getLatestTask',
	),
	'promotions.listCodes': bigcommerceSchemaEntry('promotions.listCodes'),
	'promotions.importPromotionCodes': bigcommerceSchemaEntry(
		'promotions.importPromotionCodes',
	),
	'promotions.list': bigcommerceSchemaEntry('promotions.list'),
	'promotions.reschedulePromotionCodes': bigcommerceSchemaEntry(
		'promotions.reschedulePromotionCodes',
	),
	'promotions.unarchivePromotions': bigcommerceSchemaEntry(
		'promotions.unarchivePromotions',
	),
	'promotions.update': bigcommerceSchemaEntry('promotions.update'),
	'promotions.updateGlobalSettings': bigcommerceSchemaEntry(
		'promotions.updateGlobalSettings',
	),
	'redirects.create': bigcommerceSchemaEntry('redirects.create'),
	'redirects.delete': bigcommerceSchemaEntry('redirects.delete'),
	'redirects.update': bigcommerceSchemaEntry('redirects.update'),
	'segments.create': bigcommerceSchemaEntry('segments.create'),
	'segments.deleteMany': bigcommerceSchemaEntry('segments.deleteMany'),
	'segments.removeProfiles': bigcommerceSchemaEntry('segments.removeProfiles'),
	'segments.listProfiles': bigcommerceSchemaEntry('segments.listProfiles'),
	'segments.list': bigcommerceSchemaEntry('segments.list'),
	'segments.addProfiles': bigcommerceSchemaEntry('segments.addProfiles'),
	'segments.updateMany': bigcommerceSchemaEntry('segments.updateMany'),
	'settings.createFaviconImage': bigcommerceSchemaEntry(
		'settings.createFaviconImage',
	),
	'settings.createLogoImage': bigcommerceSchemaEntry(
		'settings.createLogoImage',
	),
	'settings.getAnalyticsProvider': bigcommerceSchemaEntry(
		'settings.getAnalyticsProvider',
	),
	'settings.listAnalyticsProviders': bigcommerceSchemaEntry(
		'settings.listAnalyticsProviders',
	),
	'settings.listAvailableFilters': bigcommerceSchemaEntry(
		'settings.listAvailableFilters',
	),
	'settings.getCatalog': bigcommerceSchemaEntry('settings.getCatalog'),
	'settings.listEmailStatuses': bigcommerceSchemaEntry(
		'settings.listEmailStatuses',
	),
	'settings.listEnabledSearchFilters': bigcommerceSchemaEntry(
		'settings.listEnabledSearchFilters',
	),
	'settings.listFiltersContexts': bigcommerceSchemaEntry(
		'settings.listFiltersContexts',
	),
	'settings.getInventory': bigcommerceSchemaEntry('settings.getInventory'),
	'settings.listInventoryNotifications': bigcommerceSchemaEntry(
		'settings.listInventoryNotifications',
	),
	'settings.getLocale': bigcommerceSchemaEntry('settings.getLocale'),
	'settings.getLogo': bigcommerceSchemaEntry('settings.getLogo'),
	'settings.listMeasurementUnits': bigcommerceSchemaEntry(
		'settings.listMeasurementUnits',
	),
	'settings.getRobotsTxt': bigcommerceSchemaEntry('settings.getRobotsTxt'),
	'settings.getStoreProfile': bigcommerceSchemaEntry(
		'settings.getStoreProfile',
	),
	'settings.getStorefrontCategory': bigcommerceSchemaEntry(
		'settings.getStorefrontCategory',
	),
	'settings.getStorefrontProduct': bigcommerceSchemaEntry(
		'settings.getStorefrontProduct',
	),
	'settings.getStorefrontSearch': bigcommerceSchemaEntry(
		'settings.getStorefrontSearch',
	),
	'settings.getStorefrontSecurity': bigcommerceSchemaEntry(
		'settings.getStorefrontSecurity',
	),
	'settings.getStorefrontSeo': bigcommerceSchemaEntry(
		'settings.getStorefrontSeo',
	),
	'settings.getStorefrontStatus': bigcommerceSchemaEntry(
		'settings.getStorefrontStatus',
	),
	'settings.updateAnalyticsProvider': bigcommerceSchemaEntry(
		'settings.updateAnalyticsProvider',
	),
	'settings.updateCatalog': bigcommerceSchemaEntry('settings.updateCatalog'),
	'settings.updateEmailStatuses': bigcommerceSchemaEntry(
		'settings.updateEmailStatuses',
	),
	'settings.updateEnabledSearchFilters': bigcommerceSchemaEntry(
		'settings.updateEnabledSearchFilters',
	),
	'settings.updateInventory': bigcommerceSchemaEntry(
		'settings.updateInventory',
	),
	'settings.updateInventoryNotifications': bigcommerceSchemaEntry(
		'settings.updateInventoryNotifications',
	),
	'settings.updateLocale': bigcommerceSchemaEntry('settings.updateLocale'),
	'settings.updateLogo': bigcommerceSchemaEntry('settings.updateLogo'),
	'settings.updateMeasurementUnits': bigcommerceSchemaEntry(
		'settings.updateMeasurementUnits',
	),
	'settings.updateRobotsTxt': bigcommerceSchemaEntry(
		'settings.updateRobotsTxt',
	),
	'settings.updateStoreProfile': bigcommerceSchemaEntry(
		'settings.updateStoreProfile',
	),
	'settings.updateStorefrontCategory': bigcommerceSchemaEntry(
		'settings.updateStorefrontCategory',
	),
	'settings.updateStorefrontProduct': bigcommerceSchemaEntry(
		'settings.updateStorefrontProduct',
	),
	'settings.updateStorefrontSearch': bigcommerceSchemaEntry(
		'settings.updateStorefrontSearch',
	),
	'settings.updateStorefrontSecurity': bigcommerceSchemaEntry(
		'settings.updateStorefrontSecurity',
	),
	'settings.updateStorefrontSeo': bigcommerceSchemaEntry(
		'settings.updateStorefrontSeo',
	),
	'settings.updateStorefrontStatus': bigcommerceSchemaEntry(
		'settings.updateStorefrontStatus',
	),
	'settings.upsertFiltersContexts': bigcommerceSchemaEntry(
		'settings.upsertFiltersContexts',
	),
	'shipping.createCarrierConnection': bigcommerceSchemaEntry(
		'shipping.createCarrierConnection',
	),
	'shipping.createMethod': bigcommerceSchemaEntry('shipping.createMethod'),
	'shipping.createZones': bigcommerceSchemaEntry('shipping.createZones'),
	'shipping.deleteCarrierConnection': bigcommerceSchemaEntry(
		'shipping.deleteCarrierConnection',
	),
	'shipping.deleteCustomsInformation': bigcommerceSchemaEntry(
		'shipping.deleteCustomsInformation',
	),
	'shipping.deleteMethod': bigcommerceSchemaEntry('shipping.deleteMethod'),
	'shipping.deleteZone': bigcommerceSchemaEntry('shipping.deleteZone'),
	'shipping.getChannelSettings': bigcommerceSchemaEntry(
		'shipping.getChannelSettings',
	),
	'shipping.getCustomsInformation': bigcommerceSchemaEntry(
		'shipping.getCustomsInformation',
	),
	'shipping.getMethod': bigcommerceSchemaEntry('shipping.getMethod'),
	'shipping.getSettings': bigcommerceSchemaEntry('shipping.getSettings'),
	'shipping.getZone': bigcommerceSchemaEntry('shipping.getZone'),
	'shipping.listZoneMethods': bigcommerceSchemaEntry(
		'shipping.listZoneMethods',
	),
	'shipping.listZones': bigcommerceSchemaEntry('shipping.listZones'),
	'shipping.updateCarrierConnection': bigcommerceSchemaEntry(
		'shipping.updateCarrierConnection',
	),
	'shipping.updateChannelSettings': bigcommerceSchemaEntry(
		'shipping.updateChannelSettings',
	),
	'shipping.updateCustomsInformation': bigcommerceSchemaEntry(
		'shipping.updateCustomsInformation',
	),
	'shipping.updateMethod': bigcommerceSchemaEntry('shipping.updateMethod'),
	'shipping.updateSettings': bigcommerceSchemaEntry('shipping.updateSettings'),
	'shipping.updateZone': bigcommerceSchemaEntry('shipping.updateZone'),
	'shopperProfiles.create': bigcommerceSchemaEntry('shopperProfiles.create'),
	'shopperProfiles.delete': bigcommerceSchemaEntry('shopperProfiles.delete'),
	'shopperProfiles.listSegments': bigcommerceSchemaEntry(
		'shopperProfiles.listSegments',
	),
	'shopperProfiles.list': bigcommerceSchemaEntry('shopperProfiles.list'),
	'sites.create': bigcommerceSchemaEntry('sites.create'),
	'sites.createRoute': bigcommerceSchemaEntry('sites.createRoute'),
	'sites.delete': bigcommerceSchemaEntry('sites.delete'),
	'sites.deleteRoute': bigcommerceSchemaEntry('sites.deleteRoute'),
	'sites.get': bigcommerceSchemaEntry('sites.get'),
	'sites.getCertificate': bigcommerceSchemaEntry('sites.getCertificate'),
	'sites.getRoute': bigcommerceSchemaEntry('sites.getRoute'),
	'sites.listRoutes': bigcommerceSchemaEntry('sites.listRoutes'),
	'sites.listCertificates': bigcommerceSchemaEntry('sites.listCertificates'),
	'sites.list': bigcommerceSchemaEntry('sites.list'),
	'sites.update': bigcommerceSchemaEntry('sites.update'),
	'sites.updateRoute': bigcommerceSchemaEntry('sites.updateRoute'),
	'sites.updateRoutes': bigcommerceSchemaEntry('sites.updateRoutes'),
	'sites.upsertCertificate': bigcommerceSchemaEntry('sites.upsertCertificate'),
	'store.createMetafields': bigcommerceSchemaEntry('store.createMetafields'),
	'store.deleteMetafield': bigcommerceSchemaEntry('store.deleteMetafield'),
	'store.deleteManyMetafields': bigcommerceSchemaEntry(
		'store.deleteManyMetafields',
	),
	'store.get': bigcommerceSchemaEntry('store.get'),
	'store.getMetafield': bigcommerceSchemaEntry('store.getMetafield'),
	'store.listMetafields': bigcommerceSchemaEntry('store.listMetafields'),
	'store.listStaffActionLogs': bigcommerceSchemaEntry(
		'store.listStaffActionLogs',
	),
	'store.listSystemLogs': bigcommerceSchemaEntry('store.listSystemLogs'),
	'store.updateMetafield': bigcommerceSchemaEntry('store.updateMetafield'),
	'store.updateMetafields': bigcommerceSchemaEntry('store.updateMetafields'),
	'storefront.createRedirectExportJob': bigcommerceSchemaEntry(
		'storefront.createRedirectExportJob',
	),
	'storefront.createRedirectImportJob': bigcommerceSchemaEntry(
		'storefront.createRedirectImportJob',
	),
	'storefront.deleteManyCustomTemplateAssociations': bigcommerceSchemaEntry(
		'storefront.deleteManyCustomTemplateAssociations',
	),
	'storefront.deleteManyRedirects': bigcommerceSchemaEntry(
		'storefront.deleteManyRedirects',
	),
	'storefront.listCustomTemplateAssociations': bigcommerceSchemaEntry(
		'storefront.listCustomTemplateAssociations',
	),
	'storefront.getRedirectExportDownload': bigcommerceSchemaEntry(
		'storefront.getRedirectExportDownload',
	),
	'storefront.listRedirectExportEvents': bigcommerceSchemaEntry(
		'storefront.listRedirectExportEvents',
	),
	'storefront.listRedirectImportEvents': bigcommerceSchemaEntry(
		'storefront.listRedirectImportEvents',
	),
	'storefront.listRedirectImportExportJobs': bigcommerceSchemaEntry(
		'storefront.listRedirectImportExportJobs',
	),
	'storefront.listRedirects': bigcommerceSchemaEntry(
		'storefront.listRedirects',
	),
	'storefront.upsertCustomTemplateAssociations': bigcommerceSchemaEntry(
		'storefront.upsertCustomTemplateAssociations',
	),
	'storefront.upsertRedirects': bigcommerceSchemaEntry(
		'storefront.upsertRedirects',
	),
	'storefrontTokens.createPrivate': bigcommerceSchemaEntry(
		'storefrontTokens.createPrivate',
	),
	'storefrontTokens.create': bigcommerceSchemaEntry('storefrontTokens.create'),
	'storefrontTokens.createCustomerImpersonation': bigcommerceSchemaEntry(
		'storefrontTokens.createCustomerImpersonation',
	),
	'storefrontTokens.listCustomerImpersonation': bigcommerceSchemaEntry(
		'storefrontTokens.listCustomerImpersonation',
	),
	'storefrontTokens.listPrivate': bigcommerceSchemaEntry(
		'storefrontTokens.listPrivate',
	),
	'storefrontTokens.list': bigcommerceSchemaEntry('storefrontTokens.list'),
	'storefrontTokens.revokeAllCustomerImpersonation': bigcommerceSchemaEntry(
		'storefrontTokens.revokeAllCustomerImpersonation',
	),
	'storefrontTokens.revokeAllPrivate': bigcommerceSchemaEntry(
		'storefrontTokens.revokeAllPrivate',
	),
	'storefrontTokens.revokeAll': bigcommerceSchemaEntry(
		'storefrontTokens.revokeAll',
	),
	'storefrontTokens.revokeCustomerImpersonationByJti': bigcommerceSchemaEntry(
		'storefrontTokens.revokeCustomerImpersonationByJti',
	),
	'storefrontTokens.revokePrivateByJti': bigcommerceSchemaEntry(
		'storefrontTokens.revokePrivateByJti',
	),
	'storefrontTokens.revoke': bigcommerceSchemaEntry('storefrontTokens.revoke'),
	'storefrontTokens.revokeByJti': bigcommerceSchemaEntry(
		'storefrontTokens.revokeByJti',
	),
	'summary.getCatalog': bigcommerceSchemaEntry('summary.getCatalog'),
	'tax.createClasses': bigcommerceSchemaEntry('tax.createClasses'),
	'tax.createProperties': bigcommerceSchemaEntry('tax.createProperties'),
	'tax.createRates': bigcommerceSchemaEntry('tax.createRates'),
	'tax.createZones': bigcommerceSchemaEntry('tax.createZones'),
	'tax.deleteManyClasses': bigcommerceSchemaEntry('tax.deleteManyClasses'),
	'tax.deleteManyProductProperties': bigcommerceSchemaEntry(
		'tax.deleteManyProductProperties',
	),
	'tax.deleteManyCustomers': bigcommerceSchemaEntry('tax.deleteManyCustomers'),
	'tax.deleteManyProperties': bigcommerceSchemaEntry(
		'tax.deleteManyProperties',
	),
	'tax.deleteManyRates': bigcommerceSchemaEntry('tax.deleteManyRates'),
	'tax.deleteManyZones': bigcommerceSchemaEntry('tax.deleteManyZones'),
	'tax.listProductsProperties': bigcommerceSchemaEntry(
		'tax.listProductsProperties',
	),
	'tax.listCustomers': bigcommerceSchemaEntry('tax.listCustomers'),
	'tax.listProperties': bigcommerceSchemaEntry('tax.listProperties'),
	'tax.listRates': bigcommerceSchemaEntry('tax.listRates'),
	'tax.getSettings': bigcommerceSchemaEntry('tax.getSettings'),
	'tax.listZones': bigcommerceSchemaEntry('tax.listZones'),
	'tax.updateClasses': bigcommerceSchemaEntry('tax.updateClasses'),
	'tax.updateProductProperties': bigcommerceSchemaEntry(
		'tax.updateProductProperties',
	),
	'tax.updateCustomers': bigcommerceSchemaEntry('tax.updateCustomers'),
	'tax.updateProperties': bigcommerceSchemaEntry('tax.updateProperties'),
	'tax.updateRates': bigcommerceSchemaEntry('tax.updateRates'),
	'tax.updateSettings': bigcommerceSchemaEntry('tax.updateSettings'),
	'tax.updateZones': bigcommerceSchemaEntry('tax.updateZones'),
	'tax.zoneCheck': bigcommerceSchemaEntry('tax.zoneCheck'),
	'taxClasses.get': bigcommerceSchemaEntry('taxClasses.get'),
	'taxClasses.list': bigcommerceSchemaEntry('taxClasses.list'),
	'themes.activateStoreTheme': bigcommerceSchemaEntry(
		'themes.activateStoreTheme',
	),
	'themes.deleteStore': bigcommerceSchemaEntry('themes.deleteStore'),
	'themes.downloadStore': bigcommerceSchemaEntry('themes.downloadStore'),
	'themes.get': bigcommerceSchemaEntry('themes.get'),
	'themes.getStoreJob': bigcommerceSchemaEntry('themes.getStoreJob'),
	'themes.list': bigcommerceSchemaEntry('themes.list'),
	'themes.getConfiguration': bigcommerceSchemaEntry('themes.getConfiguration'),
	'themes.getCustomTemplates': bigcommerceSchemaEntry(
		'themes.getCustomTemplates',
	),
	'themes.uploadStoreTheme': bigcommerceSchemaEntry('themes.uploadStoreTheme'),
	'themes.validateConfiguration': bigcommerceSchemaEntry(
		'themes.validateConfiguration',
	),
	'time.getSystemTimestamp': bigcommerceSchemaEntry('time.getSystemTimestamp'),
	'trees.createCategories': bigcommerceSchemaEntry('trees.createCategories'),
	'trees.deleteCategory': bigcommerceSchemaEntry('trees.deleteCategory'),
	'trees.deleteManyCategories': bigcommerceSchemaEntry(
		'trees.deleteManyCategories',
	),
	'trees.listAllCategories': bigcommerceSchemaEntry('trees.listAllCategories'),
	'trees.getHierarchy': bigcommerceSchemaEntry('trees.getHierarchy'),
	'trees.list': bigcommerceSchemaEntry('trees.list'),
	'trees.updateCategories': bigcommerceSchemaEntry('trees.updateCategories'),
	'trees.upsertCategory': bigcommerceSchemaEntry('trees.upsertCategory'),
	'variants.createMetafields': bigcommerceSchemaEntry(
		'variants.createMetafields',
	),
	'variants.deleteManyMetafields': bigcommerceSchemaEntry(
		'variants.deleteManyMetafields',
	),
	'variants.listMetafields': bigcommerceSchemaEntry('variants.listMetafields'),
	'variants.list': bigcommerceSchemaEntry('variants.list'),
	'variants.updateBatch': bigcommerceSchemaEntry('variants.updateBatch'),
	'variants.updateMetafields': bigcommerceSchemaEntry(
		'variants.updateMetafields',
	),
	'webhooks.create': bigcommerceSchemaEntry('webhooks.create'),
	'webhooks.delete': bigcommerceSchemaEntry('webhooks.delete'),
	'webhooks.get': bigcommerceSchemaEntry('webhooks.get'),
	'webhooks.getHooksAdmin': bigcommerceSchemaEntry('webhooks.getHooksAdmin'),
	'webhooks.list': bigcommerceSchemaEntry('webhooks.list'),
	'webhooks.update': bigcommerceSchemaEntry('webhooks.update'),
	'webhooks.updateHooksAdmin': bigcommerceSchemaEntry(
		'webhooks.updateHooksAdmin',
	),
	'wishlists.addItem': bigcommerceSchemaEntry('wishlists.addItem'),
	'wishlists.create': bigcommerceSchemaEntry('wishlists.create'),
	'wishlists.delete': bigcommerceSchemaEntry('wishlists.delete'),
	'wishlists.deleteItem': bigcommerceSchemaEntry('wishlists.deleteItem'),
	'wishlists.get': bigcommerceSchemaEntry('wishlists.get'),
	'wishlists.list': bigcommerceSchemaEntry('wishlists.list'),
	'wishlists.update': bigcommerceSchemaEntry('wishlists.update'),
} satisfies RequiredPluginEndpointSchemas<typeof bigcommerceEndpointsNested>;

export const bigcommerceEndpointMeta = {
	'abandonedCarts.get': {
		riskLevel: 'read',
		description:
			'Get Abandoned Cart. BigCommerce GET /v3/abandoned-carts/{token}.',
	},
	'abandonedCarts.getChannelSettings': {
		riskLevel: 'read',
		description:
			'Get Channel Abandoned Cart Settings. BigCommerce GET /v3/abandoned-carts/settings/channels/{channel_id}.',
	},
	'abandonedCarts.getGlobalSettings': {
		riskLevel: 'read',
		description:
			'Get Global Abandoned Cart Settings. BigCommerce GET /v3/abandoned-carts/settings.',
	},
	'abandonedCarts.updateChannelSettings': {
		riskLevel: 'write',
		description:
			'Update Channel Abandoned Cart Settings. BigCommerce PUT /v3/abandoned-carts/settings/channels/{channel_id}.',
	},
	'abandonedCarts.updateGlobalSettings': {
		riskLevel: 'write',
		description:
			'Update Global Abandoned Cart Settings. BigCommerce PUT /v3/abandoned-carts/settings.',
	},
	'banners.create': {
		riskLevel: 'write',
		description: 'Create Banner. BigCommerce POST /v2/banners.',
	},
	'banners.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Banner. BigCommerce DELETE /v2/banners/{id}.',
	},
	'banners.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete All Banners. BigCommerce DELETE /v2/banners.',
	},
	'banners.get': {
		riskLevel: 'read',
		description: 'Get Banner. BigCommerce GET /v2/banners/{id}.',
	},
	'banners.count': {
		riskLevel: 'read',
		description:
			'Get Count of Store Banners. BigCommerce GET /v2/banners/count.',
	},
	'banners.list': {
		riskLevel: 'read',
		description: 'List Banners. BigCommerce GET /v2/banners.',
	},
	'banners.update': {
		riskLevel: 'write',
		description: 'Update Banner. BigCommerce PUT /v2/banners/{id}.',
	},
	'blog.createPosts': {
		riskLevel: 'write',
		description: 'Create Blog Post. BigCommerce POST /v2/blog/posts.',
	},
	'blog.deletePost': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Blog Post. BigCommerce DELETE /v2/blog/posts/{id}.',
	},
	'blog.deleteAllPosts': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Blog Posts. BigCommerce DELETE /v2/blog/posts.',
	},
	'blog.getPost': {
		riskLevel: 'read',
		description: 'Get Blog Post. BigCommerce GET /v2/blog/posts/{id}.',
	},
	'blog.listPosts': {
		riskLevel: 'read',
		description: 'List Blog Posts. BigCommerce GET /v2/blog/posts.',
	},
	'blog.countPosts': {
		riskLevel: 'read',
		description:
			'Get Count of Blog Posts. BigCommerce GET /v2/blog/posts/count.',
	},
	'blog.listTags': {
		riskLevel: 'read',
		description: 'List Blog Tags. BigCommerce GET /v2/blog/tags.',
	},
	'blog.updatePost': {
		riskLevel: 'write',
		description: 'Update Blog Post. BigCommerce PUT /v2/blog/posts/{id}.',
	},
	'brands.create': {
		riskLevel: 'write',
		description: 'Create Brand. BigCommerce POST /v3/catalog/brands.',
	},
	'brands.createImage': {
		riskLevel: 'write',
		description:
			'Create Brand Image. BigCommerce POST /v3/catalog/brands/{brand_id}/image.',
	},
	'brands.createMetafield': {
		riskLevel: 'write',
		description:
			'Create Brand Metafield. BigCommerce POST /v3/catalog/brands/{brand_id}/metafields.',
	},
	'brands.createMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/catalog/brands/metafields.',
	},
	'brands.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Brand. BigCommerce DELETE /v3/catalog/brands/{brand_id}.',
	},
	'brands.deleteImage': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Brand Image. BigCommerce DELETE /v3/catalog/brands/{brand_id}/image.',
	},
	'brands.deleteMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Brand Metafield. BigCommerce DELETE /v3/catalog/brands/{brand_id}/metafields/{metafield_id}.',
	},
	'brands.deleteManyMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/brands/metafields.',
	},
	'brands.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Brands. BigCommerce DELETE /v3/catalog/brands.',
	},
	'brands.get': {
		riskLevel: 'read',
		description: 'Get Brand. BigCommerce GET /v3/catalog/brands/{brand_id}.',
	},
	'brands.getMetafield': {
		riskLevel: 'read',
		description:
			'Get Brand Metafield. BigCommerce GET /v3/catalog/brands/{brand_id}/metafields/{metafield_id}.',
	},
	'brands.listMetafields': {
		riskLevel: 'read',
		description:
			'List Brand Metafields. BigCommerce GET /v3/catalog/brands/{brand_id}/metafields.',
	},
	'brands.listAllMetafields': {
		riskLevel: 'read',
		description:
			'List Multiple Brand Metafields. BigCommerce GET /v3/catalog/brands/metafields.',
	},
	'brands.list': {
		riskLevel: 'read',
		description: 'List Brands. BigCommerce GET /v3/catalog/brands.',
	},
	'brands.update': {
		riskLevel: 'write',
		description: 'Update Brand. BigCommerce PUT /v3/catalog/brands/{brand_id}.',
	},
	'brands.updateMetafield': {
		riskLevel: 'write',
		description:
			'Update Brand Metafield. BigCommerce PUT /v3/catalog/brands/{brand_id}/metafields/{metafield_id}.',
	},
	'brands.updateMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/catalog/brands/metafields.',
	},
	'carts.addLineItems': {
		riskLevel: 'write',
		description:
			'Add Cart Line Items. BigCommerce POST /v3/carts/{cartId}/items.',
	},
	'carts.create': {
		riskLevel: 'write',
		description: 'Create Cart. BigCommerce POST /v3/carts.',
	},
	'carts.createMetafield': {
		riskLevel: 'write',
		description:
			'Create Cart Metafield. BigCommerce POST /v3/carts/{cart_id}/metafields.',
	},
	'carts.createRedirectUrl': {
		riskLevel: 'write',
		description:
			'Create Cart Redirect URL. BigCommerce POST /v3/carts/{cartId}/redirect_urls.',
	},
	'carts.createMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/carts/metafields.',
	},
	'carts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Cart. BigCommerce DELETE /v3/carts/{cartId}.',
	},
	'carts.deleteLineItem': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Cart Line Item. BigCommerce DELETE /v3/carts/{cartId}/items/{itemId}.',
	},
	'carts.deleteMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Metafield. BigCommerce DELETE /v3/carts/{cart_id}/metafields/{metafield_id}.',
	},
	'carts.deleteManyMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/carts/metafields.',
	},
	'carts.get': {
		riskLevel: 'read',
		description: 'Get Cart. BigCommerce GET /v3/carts/{cartId}.',
	},
	'carts.getMetafield': {
		riskLevel: 'read',
		description:
			'Get Cart Metafield. BigCommerce GET /v3/carts/{cart_id}/metafields/{metafield_id}.',
	},
	'carts.listMetafields': {
		riskLevel: 'read',
		description:
			'List Cart Metafields. BigCommerce GET /v3/carts/{cart_id}/metafields.',
	},
	'carts.listAllMetafields': {
		riskLevel: 'read',
		description: 'List Cart Metafields. BigCommerce GET /v3/carts/metafields.',
	},
	'carts.getChannelSettings': {
		riskLevel: 'read',
		description:
			'Get Channel Cart Settings. BigCommerce GET /v3/carts/settings/channels/{channel_id}.',
	},
	'carts.getGlobalSettings': {
		riskLevel: 'read',
		description:
			'Get Global Cart Settings. BigCommerce GET /v3/carts/settings.',
	},
	'carts.update': {
		riskLevel: 'write',
		description: 'Update Cart. BigCommerce PUT /v3/carts/{cartId}.',
	},
	'carts.updateLineItem': {
		riskLevel: 'write',
		description:
			'Update Cart Line Item. BigCommerce PUT /v3/carts/{cartId}/items/{itemId}.',
	},
	'carts.updateMetafield': {
		riskLevel: 'write',
		description:
			'Update Cart Metafield. BigCommerce PUT /v3/carts/{cart_id}/metafields/{metafield_id}.',
	},
	'carts.updateMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/carts/metafields.',
	},
	'carts.updateChannelSettings': {
		riskLevel: 'write',
		description:
			'Update Channel Cart Settings. BigCommerce PUT /v3/carts/settings/channels/{channel_id}.',
	},
	'carts.updateGlobalSettings': {
		riskLevel: 'write',
		description:
			'Update Global Cart Settings. BigCommerce PUT /v3/carts/settings.',
	},
	'categories.createMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/catalog/categories/metafields.',
	},
	'categories.createImage': {
		riskLevel: 'write',
		description:
			'Create Category Image. BigCommerce POST /v3/catalog/categories/{category_id}/image.',
	},
	'categories.createMetafield': {
		riskLevel: 'write',
		description:
			'Create Category Metafield. BigCommerce POST /v3/catalog/categories/{category_id}/metafields.',
	},
	'categories.deleteManyMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/categories/metafields.',
	},
	'categories.deleteImage': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Category Image. BigCommerce DELETE /v3/catalog/categories/{category_id}/image.',
	},
	'categories.deleteMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Category Metafield. BigCommerce DELETE /v3/catalog/categories/{category_id}/metafields/{metafield_id}.',
	},
	'categories.listAllMetafields': {
		riskLevel: 'read',
		description:
			'List Multiple Category Metafields. BigCommerce GET /v3/catalog/categories/metafields.',
	},
	'categories.getMetafield': {
		riskLevel: 'read',
		description:
			'Get Category Metafield. BigCommerce GET /v3/catalog/categories/{category_id}/metafields/{metafield_id}.',
	},
	'categories.listMetafields': {
		riskLevel: 'read',
		description:
			'List Category Metafields. BigCommerce GET /v3/catalog/categories/{category_id}/metafields.',
	},
	'categories.listSortOrders': {
		riskLevel: 'read',
		description:
			'Get Product Sort Order. BigCommerce GET /v3/catalog/categories/{category_id}/products/sort-order.',
	},
	'categories.updateMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/catalog/categories/metafields.',
	},
	'categories.updateMetafield': {
		riskLevel: 'write',
		description:
			'Update Category Metafield. BigCommerce PUT /v3/catalog/categories/{category_id}/metafields/{metafield_id}.',
	},
	'categories.updateSortOrders': {
		riskLevel: 'write',
		description:
			'Update Product Sort Order. BigCommerce PUT /v3/catalog/categories/{category_id}/products/sort-order.',
	},
	'channels.create': {
		riskLevel: 'write',
		description: 'Create Channel. BigCommerce POST /v3/channels.',
	},
	'channels.createListings': {
		riskLevel: 'write',
		description:
			'Create Channel Listings. BigCommerce POST /v3/channels/{channel_id}/listings.',
	},
	'channels.createMenus': {
		riskLevel: 'write',
		description:
			'Create Channel Menus. BigCommerce POST /v3/channels/{channel_id}/channel-menus.',
	},
	'channels.createMetafield': {
		riskLevel: 'write',
		description:
			'Create Channel Metafield. BigCommerce POST /v3/channels/{channel_id}/metafields.',
	},
	'channels.createSite': {
		riskLevel: 'write',
		description:
			'Create Channel Site. BigCommerce POST /v3/channels/{channel_id}/site.',
	},
	'channels.createMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/channels/metafields.',
	},
	'channels.createMultipleCurrencyAssignments': {
		riskLevel: 'write',
		description:
			'Create Multiple Channels Currency Assignments. BigCommerce POST /v3/channels/currency-assignments.',
	},
	'channels.createSingleCurrencyAssignments': {
		riskLevel: 'write',
		description:
			'Create Channel Currency Assignments. BigCommerce POST /v3/channels/{channel_id}/currency-assignments.',
	},
	'channels.deleteMenus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Channel Menus. BigCommerce DELETE /v3/channels/{channel_id}/channel-menus.',
	},
	'channels.deleteMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Channel Metafield. BigCommerce DELETE /v3/channels/{channel_id}/metafields/{metafield_id}.',
	},
	'channels.deleteSite': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Channel Site. BigCommerce DELETE /v3/channels/{channel_id}/site.',
	},
	'channels.deleteManyMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/channels/metafields.',
	},
	'channels.deleteCheckoutUrl': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Siteʼs Checkout URL. BigCommerce DELETE /v3/channels/{channel_id}/site/checkout-url.',
	},
	'channels.deleteManySingleCurrencyAssignments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Channel Currency Assignments. BigCommerce DELETE /v3/channels/{channel_id}/currency-assignments.',
	},
	'channels.get': {
		riskLevel: 'read',
		description: 'Get Channel. BigCommerce GET /v3/channels/{channel_id}.',
	},
	'channels.listAllCurrencyAssignments': {
		riskLevel: 'read',
		description:
			'List Channels Currency Assignments. BigCommerce GET /v3/channels/currency-assignments.',
	},
	'channels.getActiveTheme': {
		riskLevel: 'read',
		description:
			'Get Channel Active Theme. BigCommerce GET /v3/channels/{channel_id}/active-theme.',
	},
	'channels.getListing': {
		riskLevel: 'read',
		description:
			'Get Channel Listing. BigCommerce GET /v3/channels/{channel_id}/listings/{listing_id}.',
	},
	'channels.listListings': {
		riskLevel: 'read',
		description:
			'List Channel Listings. BigCommerce GET /v3/channels/{channel_id}/listings.',
	},
	'channels.getMenus': {
		riskLevel: 'read',
		description:
			'List Channel Menus. BigCommerce GET /v3/channels/{channel_id}/channel-menus.',
	},
	'channels.getMetafield': {
		riskLevel: 'read',
		description:
			'Get Channel Metafield. BigCommerce GET /v3/channels/{channel_id}/metafields/{metafield_id}.',
	},
	'channels.listMetafields': {
		riskLevel: 'read',
		description:
			'List Channel Metafields. BigCommerce GET /v3/channels/{channel_id}/metafields.',
	},
	'channels.getSite': {
		riskLevel: 'read',
		description:
			'Get Channel Site. BigCommerce GET /v3/channels/{channel_id}/site.',
	},
	'channels.listAllMetafields': {
		riskLevel: 'read',
		description:
			'List Channel Metafields. BigCommerce GET /v3/channels/metafields.',
	},
	'channels.listSingleCurrencyAssignments': {
		riskLevel: 'read',
		description:
			'List Channel Currency Assignments. BigCommerce GET /v3/channels/{channel_id}/currency-assignments.',
	},
	'channels.list': {
		riskLevel: 'read',
		description: 'List Channels. BigCommerce GET /v3/channels.',
	},
	'channels.update': {
		riskLevel: 'write',
		description: 'Update Channel. BigCommerce PUT /v3/channels/{channel_id}.',
	},
	'channels.updateListings': {
		riskLevel: 'write',
		description:
			'Update Channel Listings. BigCommerce PUT /v3/channels/{channel_id}/listings.',
	},
	'channels.updateMetafield': {
		riskLevel: 'write',
		description:
			'Update Channel Metafield. BigCommerce PUT /v3/channels/{channel_id}/metafields/{metafield_id}.',
	},
	'channels.updateSite': {
		riskLevel: 'write',
		description:
			'Update Channel Site. BigCommerce PUT /v3/channels/{channel_id}/site.',
	},
	'channels.updateMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/channels/metafields.',
	},
	'channels.updateCheckoutUrl': {
		riskLevel: 'write',
		description:
			'Upsert Siteʼs Checkout URL. BigCommerce PUT /v3/channels/{channel_id}/site/checkout-url.',
	},
	'channels.updateMultipleCurrencyAssignments': {
		riskLevel: 'write',
		description:
			'Update Multiple Channels Currency Assignments. BigCommerce PUT /v3/channels/currency-assignments.',
	},
	'channels.updateSingleCurrencyAssignments': {
		riskLevel: 'write',
		description:
			'Update Channel Currency Assignments. BigCommerce PUT /v3/channels/{channel_id}/currency-assignments.',
	},
	'checkouts.addBillingAddress': {
		riskLevel: 'write',
		description:
			'Add Checkout Billing Address. BigCommerce POST /v3/checkouts/{checkoutId}/billing-address.',
	},
	'checkouts.addConsignment': {
		riskLevel: 'write',
		description:
			'Add Consignment to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/consignments.',
	},
	'checkouts.addCoupon': {
		riskLevel: 'write',
		description:
			'Add Coupon to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/coupons.',
	},
	'checkouts.addDiscount': {
		riskLevel: 'write',
		description:
			'Add Discount to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/discounts.',
	},
	'checkouts.addFees': {
		riskLevel: 'write',
		description:
			'Add Order Level Fees to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/fees.',
	},
	'checkouts.createToken': {
		riskLevel: 'write',
		description:
			'Create Checkout Token. BigCommerce POST /v3/checkouts/{checkoutId}/token.',
	},
	'checkouts.createOrder': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create Order. BigCommerce POST /v3/checkouts/{checkoutId}/orders.',
	},
	'checkouts.deleteConsignment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Checkout Consignment. BigCommerce DELETE /v3/checkouts/{checkoutId}/consignments/{consignmentId}.',
	},
	'checkouts.deleteCoupon': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Checkout Coupon. BigCommerce DELETE /v3/checkouts/{checkoutId}/coupons/{couponCode}.',
	},
	'checkouts.deleteManyFees': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Order Level Fees from Checkout. BigCommerce DELETE /v3/checkouts/{checkoutId}/fees.',
	},
	'checkouts.get': {
		riskLevel: 'read',
		description: 'Get Checkout. BigCommerce GET /v3/checkouts/{checkoutId}.',
	},
	'checkouts.getChannelSettings': {
		riskLevel: 'read',
		description:
			'Get Channel-Specific Checkout Settings. BigCommerce GET /v3/checkouts/settings/channels/{channelId}.',
	},
	'checkouts.getSettings': {
		riskLevel: 'read',
		description:
			'Get Checkout Settings. BigCommerce GET /v3/checkouts/settings.',
	},
	'checkouts.update': {
		riskLevel: 'write',
		description:
			'Update Customer Messages. BigCommerce PUT /v3/checkouts/{checkoutId}.',
	},
	'checkouts.updateChannelSettings': {
		riskLevel: 'write',
		description:
			'Update Channel-Specific Checkout Settings. BigCommerce PUT /v3/checkouts/settings/channels/{channelId}.',
	},
	'checkouts.updateBillingAddress': {
		riskLevel: 'write',
		description:
			'Update Checkout Billing Address. BigCommerce PUT /v3/checkouts/{checkoutId}/billing-address/{addressId}.',
	},
	'checkouts.updateConsignment': {
		riskLevel: 'write',
		description:
			'Update Checkout Consignment. BigCommerce PUT /v3/checkouts/{checkoutId}/consignments/{consignmentId}.',
	},
	'checkouts.updateSettings': {
		riskLevel: 'write',
		description:
			'Update Checkout Settings. BigCommerce PUT /v3/checkouts/settings.',
	},
	'checkouts.updateFees': {
		riskLevel: 'write',
		description:
			'Update Order Level Fees in Checkout. BigCommerce PUT /v3/checkouts/{checkoutId}/fees.',
	},
	'content.createPageWidgets': {
		riskLevel: 'write',
		description:
			'Publish or Overwrite Page Content. BigCommerce POST /v3/content/page-widgets.',
	},
	'content.createPages': {
		riskLevel: 'write',
		description: 'Create Pages. BigCommerce POST /v3/content/pages.',
	},
	'content.createPlacement': {
		riskLevel: 'write',
		description: 'Create Placement. BigCommerce POST /v3/content/placements.',
	},
	'content.createScript': {
		riskLevel: 'write',
		description: 'Create Script. BigCommerce POST /v3/content/scripts.',
	},
	'content.createWidget': {
		riskLevel: 'write',
		description: 'Create Widget. BigCommerce POST /v3/content/widgets.',
	},
	'content.createWidgetTemplate': {
		riskLevel: 'write',
		description:
			'Create Widget Template. BigCommerce POST /v3/content/widget-templates.',
	},
	'content.deletePage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Page. BigCommerce DELETE /v3/content/pages/{pageId}.',
	},
	'content.deleteManyPages': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Pages. BigCommerce DELETE /v3/content/pages.',
	},
	'content.deletePlacement': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Placement. BigCommerce DELETE /v3/content/placements/{uuid}.',
	},
	'content.deleteScript': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Script. BigCommerce DELETE /v3/content/scripts/{uuid}.',
	},
	'content.deleteWidget': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Widget. BigCommerce DELETE /v3/content/widgets/{uuid}.',
	},
	'content.deleteWidgetTemplate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Widget Template. BigCommerce DELETE /v3/content/widget-templates/{uuid}.',
	},
	'content.listRegions': {
		riskLevel: 'read',
		description: 'List Theme Regions. BigCommerce GET /v3/content/regions.',
	},
	'content.getPage': {
		riskLevel: 'read',
		description: 'Get Page. BigCommerce GET /v3/content/pages/{pageId}.',
	},
	'content.listPageWidgets': {
		riskLevel: 'read',
		description: 'Get Page Snapshot. BigCommerce GET /v3/content/page-widgets.',
	},
	'content.listPages': {
		riskLevel: 'read',
		description: 'List Pages. BigCommerce GET /v3/content/pages.',
	},
	'content.getPlacement': {
		riskLevel: 'read',
		description:
			'Get Placement. BigCommerce GET /v3/content/placements/{uuid}.',
	},
	'content.listPlacements': {
		riskLevel: 'read',
		description: 'List Placements. BigCommerce GET /v3/content/placements.',
	},
	'content.getScript': {
		riskLevel: 'read',
		description: 'Get Script. BigCommerce GET /v3/content/scripts/{uuid}.',
	},
	'content.listScripts': {
		riskLevel: 'read',
		description: 'List Scripts. BigCommerce GET /v3/content/scripts.',
	},
	'content.getWidget': {
		riskLevel: 'read',
		description: 'Get Widget. BigCommerce GET /v3/content/widgets/{uuid}.',
	},
	'content.getWidgetTemplate': {
		riskLevel: 'read',
		description:
			'Get Widget Template. BigCommerce GET /v3/content/widget-templates/{uuid}.',
	},
	'content.listWidgetTemplates': {
		riskLevel: 'read',
		description:
			'List Widget Templates. BigCommerce GET /v3/content/widget-templates.',
	},
	'content.listWidgets': {
		riskLevel: 'read',
		description: 'List Widgets. BigCommerce GET /v3/content/widgets.',
	},
	'content.previewWidget': {
		riskLevel: 'write',
		description:
			'Render Widget Template. BigCommerce POST /v3/content/widget-templates/{uuid}/preview.',
	},
	'content.updatePage': {
		riskLevel: 'write',
		description: 'Update Page. BigCommerce PUT /v3/content/pages/{pageId}.',
	},
	'content.updatePages': {
		riskLevel: 'write',
		description: 'Update Pages. BigCommerce PUT /v3/content/pages.',
	},
	'content.updatePlacement': {
		riskLevel: 'write',
		description:
			'Update Placement. BigCommerce PUT /v3/content/placements/{uuid}.',
	},
	'content.updateScript': {
		riskLevel: 'write',
		description: 'Update Script. BigCommerce PUT /v3/content/scripts/{uuid}.',
	},
	'content.updateWidget': {
		riskLevel: 'write',
		description: 'Update Widget. BigCommerce PUT /v3/content/widgets/{uuid}.',
	},
	'content.updateWidgetTemplate': {
		riskLevel: 'write',
		description:
			'Update Widget Template. BigCommerce PUT /v3/content/widget-templates/{uuid}.',
	},
	'countries.get': {
		riskLevel: 'read',
		description: 'Get Country. BigCommerce GET /v2/countries/{id}.',
	},
	'countries.count': {
		riskLevel: 'read',
		description: 'Get Count of Countries. BigCommerce GET /v2/countries/count.',
	},
	'countries.getState': {
		riskLevel: 'read',
		description:
			'Get Countryʼs State. BigCommerce GET /v2/countries/{country_id}/states/{id}.',
	},
	'countries.listStates': {
		riskLevel: 'read',
		description:
			'List Countryʼs States. BigCommerce GET /v2/countries/{country_id}/states.',
	},
	'countries.countStates': {
		riskLevel: 'read',
		description:
			'Get Count of Country’s States. BigCommerce GET /v2/countries/{country_id}/states/count.',
	},
	'countries.listAllStates': {
		riskLevel: 'read',
		description: 'List States. BigCommerce GET /v2/countries/states.',
	},
	'countries.countAllStates': {
		riskLevel: 'read',
		description:
			'Get Count of States. BigCommerce GET /v2/countries/states/count.',
	},
	'countries.list': {
		riskLevel: 'read',
		description: 'List Countries. BigCommerce GET /v2/countries.',
	},
	'coupons.create': {
		riskLevel: 'write',
		description: 'Create Coupon. BigCommerce POST /v2/coupons.',
	},
	'coupons.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Coupon. BigCommerce DELETE /v2/coupons/{id}.',
	},
	'coupons.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete All Coupons. BigCommerce DELETE /v2/coupons.',
	},
	'coupons.count': {
		riskLevel: 'read',
		description: 'Get Count of Coupons. BigCommerce GET /v2/coupons/count.',
	},
	'coupons.list': {
		riskLevel: 'read',
		description: 'List Coupons. BigCommerce GET /v2/coupons.',
	},
	'coupons.update': {
		riskLevel: 'write',
		description: 'Update Coupon. BigCommerce PUT /v2/coupons/{id}.',
	},
	'currencies.create': {
		riskLevel: 'write',
		description: 'Create Currency. BigCommerce POST /v2/currencies.',
	},
	'currencies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Currency. BigCommerce DELETE /v2/currencies/{id}.',
	},
	'currencies.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete All Currencies. BigCommerce DELETE /v2/currencies.',
	},
	'currencies.get': {
		riskLevel: 'read',
		description: 'Get Currency. BigCommerce GET /v2/currencies/{id}.',
	},
	'currencies.list': {
		riskLevel: 'read',
		description: 'List Currencies. BigCommerce GET /v2/currencies.',
	},
	'currencies.update': {
		riskLevel: 'write',
		description: 'Update Currency. BigCommerce PUT /v2/currencies/{id}.',
	},
	'customerGroups.create': {
		riskLevel: 'write',
		description: 'Create Customer Group. BigCommerce POST /v2/customer_groups.',
	},
	'customerGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Customer Group. BigCommerce DELETE /v2/customer_groups/{customer_group_id}.',
	},
	'customerGroups.get': {
		riskLevel: 'read',
		description:
			'Get Customer Group. BigCommerce GET /v2/customer_groups/{customer_group_id}.',
	},
	'customerGroups.count': {
		riskLevel: 'read',
		description:
			'Get Count of Customer Groups. BigCommerce GET /v2/customer_groups/count.',
	},
	'customerGroups.list': {
		riskLevel: 'read',
		description: 'List Customer Groups. BigCommerce GET /v2/customer_groups.',
	},
	'customerGroups.update': {
		riskLevel: 'write',
		description:
			'Update Customer Group. BigCommerce PUT /v2/customer_groups/{customer_group_id}.',
	},
	'customers.create': {
		riskLevel: 'write',
		description: 'Create Customers. BigCommerce POST /v3/customers.',
	},
	'customers.createMetafields': {
		riskLevel: 'write',
		description:
			'Create Customer Metafields. BigCommerce POST /v3/customers/{customerId}/metafields.',
	},
	'customers.createAddresses': {
		riskLevel: 'write',
		description:
			'Create Customer Address. BigCommerce POST /v3/customers/addresses.',
	},
	'customers.createAttributes': {
		riskLevel: 'write',
		description:
			'Create Customer Attribute. BigCommerce POST /v3/customers/attributes.',
	},
	'customers.createManyMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/customers/metafields.',
	},
	'customers.createSubscriber': {
		riskLevel: 'write',
		description:
			'Create Subscriber. BigCommerce POST /v3/customers/subscribers.',
	},
	'customers.deleteMetafieldsId': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Customer Metafield. BigCommerce DELETE /v3/customers/{customerId}/metafields/{metafieldId}.',
	},
	'customers.deleteManyAddresses': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Customer Address. BigCommerce DELETE /v3/customers/addresses.',
	},
	'customers.deleteManyAttributeValues': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Customer Attribute Values. BigCommerce DELETE /v3/customers/attribute-values.',
	},
	'customers.deleteManyAttributes': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Customer Attributes. BigCommerce DELETE /v3/customers/attributes.',
	},
	'customers.deleteManyMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/customers/metafields.',
	},
	'customers.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Customers. BigCommerce DELETE /v3/customers.',
	},
	'customers.deleteSubscriber': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Subscriber. BigCommerce DELETE /v3/customers/subscribers/{subscriber_id}.',
	},
	'customers.deleteManySubscribers': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Subscribers. BigCommerce DELETE /v3/customers/subscribers.',
	},
	'customers.listAllMetafields': {
		riskLevel: 'read',
		description:
			'List Customer Metafields. BigCommerce GET /v3/customers/metafields.',
	},
	'customers.getConsent': {
		riskLevel: 'read',
		description:
			'Get Customer Consent. BigCommerce GET /v3/customers/{customerId}/consent.',
	},
	'customers.listStoredInstruments': {
		riskLevel: 'read',
		description:
			'List Stored Instruments. BigCommerce GET /v3/customers/{customerId}/stored-instruments.',
	},
	'customers.listAddresses': {
		riskLevel: 'read',
		description:
			'List Customer Addresses. BigCommerce GET /v3/customers/addresses.',
	},
	'customers.listAttributeValues': {
		riskLevel: 'read',
		description:
			'List Customer Attribute Values. BigCommerce GET /v3/customers/attribute-values.',
	},
	'customers.listAttributes': {
		riskLevel: 'read',
		description:
			'List Customer Attributes. BigCommerce GET /v3/customers/attributes.',
	},
	'customers.listFormFieldValues': {
		riskLevel: 'read',
		description:
			'List Customer Form Field Values. BigCommerce GET /v3/customers/form-field-values.',
	},
	'customers.listMetafields': {
		riskLevel: 'read',
		description:
			'List Customer Metafields. BigCommerce GET /v3/customers/{customerId}/metafields.',
	},
	'customers.getSettings': {
		riskLevel: 'read',
		description:
			'Get Customer Settings. BigCommerce GET /v3/customers/settings.',
	},
	'customers.getSettingsChannel': {
		riskLevel: 'read',
		description:
			'Get Customer Settings per Channel. BigCommerce GET /v3/customers/settings/channels/{channel_id}.',
	},
	'customers.getMetafieldsId': {
		riskLevel: 'read',
		description:
			'Get Customer Metafield. BigCommerce GET /v3/customers/{customerId}/metafields/{metafieldId}.',
	},
	'customers.getSubscriber': {
		riskLevel: 'read',
		description:
			'Get Subscriber. BigCommerce GET /v3/customers/subscribers/{subscriber_id}.',
	},
	'customers.listSubscribers': {
		riskLevel: 'read',
		description: 'List Subscribers. BigCommerce GET /v3/customers/subscribers.',
	},
	'customers.list': {
		riskLevel: 'read',
		description: 'List Customers. BigCommerce GET /v3/customers.',
	},
	'customers.updateBatch': {
		riskLevel: 'write',
		description: 'Update Customers. BigCommerce PUT /v3/customers.',
	},
	'customers.updateConsent': {
		riskLevel: 'write',
		description:
			'Update Customer Consent. BigCommerce PUT /v3/customers/{customerId}/consent.',
	},
	'customers.updateMetafield': {
		riskLevel: 'write',
		description:
			'Update Metafield. BigCommerce PUT /v3/customers/{customerId}/metafields/{metafieldId}.',
	},
	'customers.updateAddresses': {
		riskLevel: 'write',
		description:
			'Update Customer Address. BigCommerce PUT /v3/customers/addresses.',
	},
	'customers.updateAttributes': {
		riskLevel: 'write',
		description:
			'Update Customer Attribute. BigCommerce PUT /v3/customers/attributes.',
	},
	'customers.updateMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/customers/metafields.',
	},
	'customers.updateSettings': {
		riskLevel: 'write',
		description:
			'Update Customer Settings. BigCommerce PUT /v3/customers/settings.',
	},
	'customers.updateSettingsChannel': {
		riskLevel: 'write',
		description:
			'Update Customer Settings per Channel. BigCommerce PUT /v3/customers/settings/channels/{channel_id}.',
	},
	'customers.updateSubscriber': {
		riskLevel: 'write',
		description:
			'Update Subscriber. BigCommerce PUT /v3/customers/subscribers/{subscriber_id}.',
	},
	'customers.upsertAttributeValues': {
		riskLevel: 'write',
		description:
			'Upsert Customer Attribute Values. BigCommerce PUT /v3/customers/attribute-values.',
	},
	'customers.validateCredentials': {
		riskLevel: 'write',
		description:
			'Validate Customer Credentials. BigCommerce POST /v3/customers/validate-credentials.',
	},
	'giftCertificates.create': {
		riskLevel: 'write',
		description:
			'Create Gift Certificate. BigCommerce POST /v2/gift_certificates.',
	},
	'giftCertificates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Gift Certificate. BigCommerce DELETE /v2/gift_certificates/{id}.',
	},
	'giftCertificates.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete All Gift Certificates. BigCommerce DELETE /v2/gift_certificates.',
	},
	'giftCertificates.get': {
		riskLevel: 'read',
		description:
			'Get Gift Certificate. BigCommerce GET /v2/gift_certificates/{id}.',
	},
	'giftCertificates.list': {
		riskLevel: 'read',
		description:
			'List Gift Certificates. BigCommerce GET /v2/gift_certificates.',
	},
	'giftCertificates.update': {
		riskLevel: 'write',
		description:
			'Update Gift Certificate. BigCommerce PUT /v2/gift_certificates/{id}.',
	},
	'inventory.adjustStock': {
		riskLevel: 'write',
		description:
			'Relative Adjustment. BigCommerce POST /v3/inventory/adjustments/relative.',
	},
	'inventory.createLocationMetafield': {
		riskLevel: 'write',
		description:
			'Create Metafield. BigCommerce POST /v3/inventory/locations/{location_id}/metafields.',
	},
	'inventory.createLocations': {
		riskLevel: 'write',
		description: 'Create Locations. BigCommerce POST /v3/inventory/locations.',
	},
	'inventory.createLocationsMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/inventory/locations/metafields.',
	},
	'inventory.deleteLocationMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Metafield. BigCommerce DELETE /v3/inventory/locations/{location_id}/metafields/{metafield_id}.',
	},
	'inventory.deleteManyLocations': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Locations. BigCommerce DELETE /v3/inventory/locations.',
	},
	'inventory.deleteManyLocationsMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/inventory/locations/metafields.',
	},
	'inventory.listItems': {
		riskLevel: 'read',
		description:
			'List Inventory at Locations. BigCommerce GET /v3/inventory/items.',
	},
	'inventory.listLocationItems': {
		riskLevel: 'read',
		description:
			'Get Inventory at Location. BigCommerce GET /v3/inventory/locations/{location_id}/items.',
	},
	'inventory.getLocationMetafield': {
		riskLevel: 'read',
		description:
			'Get Metafield. BigCommerce GET /v3/inventory/locations/{location_id}/metafields/{metafield_id}.',
	},
	'inventory.listLocationMetafields': {
		riskLevel: 'read',
		description:
			'List Metafields. BigCommerce GET /v3/inventory/locations/{location_id}/metafields.',
	},
	'inventory.listLocations': {
		riskLevel: 'read',
		description: 'List Locations. BigCommerce GET /v3/inventory/locations.',
	},
	'inventory.listLocationsMetafields': {
		riskLevel: 'read',
		description:
			'List Metafields. BigCommerce GET /v3/inventory/locations/metafields.',
	},
	'inventory.setStock': {
		riskLevel: 'write',
		description:
			'Absolute Adjustment. BigCommerce PUT /v3/inventory/adjustments/absolute.',
	},
	'inventory.updateLocationItems': {
		riskLevel: 'write',
		description:
			'Update Inventory Settings for Location. BigCommerce PUT /v3/inventory/locations/{location_id}/items.',
	},
	'inventory.updateLocationMetafield': {
		riskLevel: 'write',
		description:
			'Update Metafield. BigCommerce PUT /v3/inventory/locations/{location_id}/metafields/{metafield_id}.',
	},
	'inventory.updateLocations': {
		riskLevel: 'write',
		description: 'Update Locations. BigCommerce PUT /v3/inventory/locations.',
	},
	'inventory.updateLocationsMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/inventory/locations/metafields.',
	},
	'marketing.createAbandonedCartEmailTemplate': {
		riskLevel: 'write',
		description:
			'Create Abandoned Cart Email Template. BigCommerce POST /v3/marketing/abandoned-cart-emails.',
	},
	'marketing.deleteAbandonedCartEmailTemplate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Email Template. BigCommerce DELETE /v3/marketing/abandoned-cart-emails/{id}.',
	},
	'marketing.deleteEmailTemplateOverride': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Email Template Override. BigCommerce DELETE /v3/marketing/email-templates/{template-name}.',
	},
	'marketing.getAbandonedCartEmailTemplate': {
		riskLevel: 'read',
		description:
			'Get Email Template. BigCommerce GET /v3/marketing/abandoned-cart-emails/{id}.',
	},
	'marketing.getAbandonedCartEmailTemplateSettings': {
		riskLevel: 'read',
		description:
			'Get Email Template Settings. BigCommerce GET /v3/marketing/abandoned-cart-emails/settings.',
	},
	'marketing.listAbandonedCartEmailTemplates': {
		riskLevel: 'read',
		description:
			'List Abandoned Cart Email Templates. BigCommerce GET /v3/marketing/abandoned-cart-emails.',
	},
	'marketing.getDefaultAbandonedCartEmailTemplate': {
		riskLevel: 'read',
		description:
			'Get Default Email Template. BigCommerce GET /v3/marketing/abandoned-cart-emails/default.',
	},
	'marketing.getEmailTemplate': {
		riskLevel: 'read',
		description:
			'Get Email Template. BigCommerce GET /v3/marketing/email-templates/{template-name}.',
	},
	'marketing.listEmailTemplates': {
		riskLevel: 'read',
		description:
			'List Email Templates. BigCommerce GET /v3/marketing/email-templates.',
	},
	'marketing.updateAbandonedCartEmailTemplate': {
		riskLevel: 'write',
		description:
			'Update Email Template. BigCommerce PUT /v3/marketing/abandoned-cart-emails/{id}.',
	},
	'marketing.updateAbandonedCartEmailTemplateSettings': {
		riskLevel: 'write',
		description:
			'Update Email Template Settings. BigCommerce PUT /v3/marketing/abandoned-cart-emails/settings.',
	},
	'marketing.updateEmailTemplate': {
		riskLevel: 'write',
		description:
			'Update Template. BigCommerce PUT /v3/marketing/email-templates/{template-name}.',
	},
	'orderStatuses.getStatus': {
		riskLevel: 'read',
		description:
			'Get Single Order Status by ID. BigCommerce GET /v2/order_statuses/{status_id}.',
	},
	'orderStatuses.list': {
		riskLevel: 'read',
		description: 'List Order Statuses. BigCommerce GET /v2/order_statuses.',
	},
	'orders.captureOrderPayment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Capture Order Payment. BigCommerce POST /v3/orders/{order_id}/payment_actions/capture.',
	},
	'orders.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create Order. BigCommerce POST /v2/orders.',
	},
	'orders.createMetafield': {
		riskLevel: 'write',
		description:
			'Create Metafields. BigCommerce POST /v3/orders/{order_id}/metafields.',
	},
	'orders.createShipments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create Order Shipment. BigCommerce POST /v2/orders/{order_id}/shipments.',
	},
	'orders.createMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/orders/metafields.',
	},
	'orders.createPickup': {
		riskLevel: 'write',
		description: 'Create Pickups. BigCommerce POST /v3/orders/pickups.',
	},
	'orders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Archive Order. BigCommerce DELETE /v2/orders/{order_id}.',
	},
	'orders.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete All Orders. BigCommerce DELETE /v2/orders.',
	},
	'orders.deleteMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Metafield. BigCommerce DELETE /v3/orders/{order_id}/metafields/{metafield_id}.',
	},
	'orders.deleteShipment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Order Shipment. BigCommerce DELETE /v2/orders/{order_id}/shipments/{shipment_id}.',
	},
	'orders.deleteManyShipments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Order Shipments. BigCommerce DELETE /v2/orders/{order_id}/shipments.',
	},
	'orders.deleteManyMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/orders/metafields.',
	},
	'orders.deletePickup': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Pickups. BigCommerce DELETE /v3/orders/pickups.',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Get Order. BigCommerce GET /v2/orders/{order_id}.',
	},
	'orders.getChannelSettings': {
		riskLevel: 'read',
		description:
			'Get Channel Order Settings. BigCommerce GET /v3/orders/settings/channels/{channel_id}.',
	},
	'orders.getGlobalSettings': {
		riskLevel: 'read',
		description:
			'Get Global Order Settings. BigCommerce GET /v3/orders/settings.',
	},
	'orders.listConsignmentShippingQuotes': {
		riskLevel: 'read',
		description:
			'List Consignment Shipping Quotes. BigCommerce GET /v2/orders/{order_id}/consignments/shipping/{shipping_consignment_id}/shipping_quotes.',
	},
	'orders.listConsignments': {
		riskLevel: 'read',
		description:
			'List Consignments. BigCommerce GET /v2/orders/{order_id}/consignments.',
	},
	'orders.listCoupons': {
		riskLevel: 'read',
		description:
			'List Order Coupons. BigCommerce GET /v2/orders/{order_id}/coupons.',
	},
	'orders.listFees': {
		riskLevel: 'read',
		description: 'List Fees. BigCommerce GET /v2/orders/{order_id}/fees.',
	},
	'orders.listMessages': {
		riskLevel: 'read',
		description:
			'List Order Messages. BigCommerce GET /v2/orders/{order_id}/messages.',
	},
	'orders.getMetafield': {
		riskLevel: 'read',
		description:
			'Get Metafield. BigCommerce GET /v3/orders/{order_id}/metafields/{metafield_id}.',
	},
	'orders.listMetafields': {
		riskLevel: 'read',
		description:
			'List Order Metafields. BigCommerce GET /v3/orders/{order_id}/metafields.',
	},
	'orders.getProduct': {
		riskLevel: 'read',
		description:
			'Get Order Product. BigCommerce GET /v2/orders/{order_id}/products/{product_id}.',
	},
	'orders.listProducts': {
		riskLevel: 'read',
		description:
			'List Order Products. BigCommerce GET /v2/orders/{order_id}/products.',
	},
	'orders.getShipment': {
		riskLevel: 'read',
		description:
			'Get Shipment. BigCommerce GET /v2/orders/{order_id}/shipments/{shipment_id}.',
	},
	'orders.listShipments': {
		riskLevel: 'read',
		description:
			'List Order Shipments. BigCommerce GET /v2/orders/{order_id}/shipments.',
	},
	'orders.countShipments': {
		riskLevel: 'read',
		description:
			'Get Count of Order Shipments. BigCommerce GET /v2/orders/{order_id}/shipments/count.',
	},
	'orders.getShippingAddress': {
		riskLevel: 'read',
		description:
			'Get Shipping Address. BigCommerce GET /v2/orders/{order_id}/shipping_addresses/{id}.',
	},
	'orders.listShippingAddressShippingQuotes': {
		riskLevel: 'read',
		description:
			'List Order Shipping Quotes. BigCommerce GET /v2/orders/{order_id}/shipping_addresses/{shipping_address_id}/shipping_quotes.',
	},
	'orders.listShippingAddresses': {
		riskLevel: 'read',
		description:
			'List Order Shipping Addresses. BigCommerce GET /v2/orders/{order_id}/shipping_addresses.',
	},
	'orders.listTaxes': {
		riskLevel: 'read',
		description:
			'List Order Taxes. BigCommerce GET /v2/orders/{order_id}/taxes.',
	},
	'orders.listTransactions': {
		riskLevel: 'read',
		description:
			'List Transactions. BigCommerce GET /v3/orders/{order_id}/transactions.',
	},
	'orders.count': {
		riskLevel: 'read',
		description: 'Get Count of Orders. BigCommerce GET /v2/orders/count.',
	},
	'orders.listAllMetafields': {
		riskLevel: 'read',
		description:
			'List Order Metafields. BigCommerce GET /v3/orders/metafields.',
	},
	'orders.getPickup': {
		riskLevel: 'read',
		description: 'List Pickups. BigCommerce GET /v3/orders/pickups.',
	},
	'orders.getRefund': {
		riskLevel: 'read',
		description:
			'Get Order Refund. BigCommerce GET /v3/orders/{order_id}/payment_actions/refunds/{refund_id}.',
	},
	'orders.getStoreRefund': {
		riskLevel: 'read',
		description:
			'Get Refund. BigCommerce GET /v3/orders/payment_actions/refunds/{refund_id}.',
	},
	'orders.list': {
		riskLevel: 'read',
		description: 'List Orders. BigCommerce GET /v2/orders.',
	},
	'orders.listRefunds': {
		riskLevel: 'read',
		description:
			'List Refunds for Order. BigCommerce GET /v3/orders/{order_id}/payment_actions/refunds.',
	},
	'orders.listStoreRefunds': {
		riskLevel: 'read',
		description:
			'List Refunds. BigCommerce GET /v3/orders/payment_actions/refunds.',
	},
	'orders.quoteRefund': {
		riskLevel: 'read',
		description:
			'Create Refund Quote. BigCommerce POST /v3/orders/{order_id}/payment_actions/refund_quotes.',
	},
	'orders.refund': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create Refund. BigCommerce POST /v3/orders/{order_id}/payment_actions/refunds.',
	},
	'orders.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update Order. BigCommerce PUT /v2/orders/{order_id}.',
	},
	'orders.updateChannelSettings': {
		riskLevel: 'write',
		description:
			'Update Channel Order Settings. BigCommerce PUT /v3/orders/settings/channels/{channel_id}.',
	},
	'orders.updateGlobalSettings': {
		riskLevel: 'write',
		description:
			'Update Global Order Settings. BigCommerce PUT /v3/orders/settings.',
	},
	'orders.updateMetafield': {
		riskLevel: 'write',
		description:
			'Update Metafield. BigCommerce PUT /v3/orders/{order_id}/metafields/{metafield_id}.',
	},
	'orders.updateShipment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update Shipment. BigCommerce PUT /v2/orders/{order_id}/shipments/{shipment_id}.',
	},
	'orders.updateShippingAddress': {
		riskLevel: 'write',
		description:
			'Update Shipping Address. BigCommerce PUT /v2/orders/{order_id}/shipping_addresses/{id}.',
	},
	'orders.updateMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/orders/metafields.',
	},
	'orders.updatePickup': {
		riskLevel: 'write',
		description: 'Update Pickups. BigCommerce PUT /v3/orders/pickups.',
	},
	'orders.voidOrderPayment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Void. BigCommerce POST /v3/orders/{order_id}/payment_actions/void.',
	},
	'payments.createAccessToken': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create Payment Access Token. BigCommerce POST /v3/payments/access_tokens.',
	},
	'payments.listMethods': {
		riskLevel: 'read',
		description:
			'List Accepted Payment Methods. BigCommerce GET /v3/payments/methods.',
	},
	'pickup.createMethods': {
		riskLevel: 'write',
		description: 'Create Pickup Methods. BigCommerce POST /v3/pickup/methods.',
	},
	'pickup.deleteManyMethods': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Pickup Methods. BigCommerce DELETE /v3/pickup/methods.',
	},
	'pickup.listMethods': {
		riskLevel: 'read',
		description: 'List Pickup Methods. BigCommerce GET /v3/pickup/methods.',
	},
	'pickup.listOptions': {
		riskLevel: 'write',
		description:
			'Find Available Pickup Options. BigCommerce POST /v3/pickup/options.',
	},
	'pickup.updateMethods': {
		riskLevel: 'write',
		description: 'Update Pickup Methods. BigCommerce PUT /v3/pickup/methods.',
	},
	'pricelists.create': {
		riskLevel: 'write',
		description: 'Create Price List. BigCommerce POST /v3/pricelists.',
	},
	'pricelists.createPriceListAssignments': {
		riskLevel: 'write',
		description:
			'Create Price List Assignments. BigCommerce POST /v3/pricelists/assignments.',
	},
	'pricelists.createPriceListRecords': {
		riskLevel: 'write',
		description:
			'Create Price List Records. BigCommerce POST /v3/pricelists/{price_list_id}/records.',
	},
	'pricelists.createPriceListsRecords': {
		riskLevel: 'write',
		description:
			'Create Batch of Price Lists Records. BigCommerce POST /v3/pricelists/records.',
	},
	'pricelists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Price List. BigCommerce DELETE /v3/pricelists/{price_list_id}.',
	},
	'pricelists.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete All Price Lists. BigCommerce DELETE /v3/pricelists.',
	},
	'pricelists.deleteManyPriceListAssignments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Price List Assignments. BigCommerce DELETE /v3/pricelists/assignments.',
	},
	'pricelists.deletePriceListRecord': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Price Record by Currency Code. BigCommerce DELETE /v3/pricelists/{price_list_id}/records/{variant_id}/{currency_code}.',
	},
	'pricelists.deleteManyPriceListRecords': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Price List Record. BigCommerce DELETE /v3/pricelists/{price_list_id}/records.',
	},
	'pricelists.get': {
		riskLevel: 'read',
		description:
			'Get Price List. BigCommerce GET /v3/pricelists/{price_list_id}.',
	},
	'pricelists.listListOfPriceListAssignments': {
		riskLevel: 'read',
		description:
			'Get Price List Assignments. BigCommerce GET /v3/pricelists/assignments.',
	},
	'pricelists.getPriceListRecord': {
		riskLevel: 'read',
		description:
			'Get Price Record by Currency Code. BigCommerce GET /v3/pricelists/{price_list_id}/records/{variant_id}/{currency_code}.',
	},
	'pricelists.listPriceListRecords': {
		riskLevel: 'read',
		description:
			'List Price List Records. BigCommerce GET /v3/pricelists/{price_list_id}/records.',
	},
	'pricelists.getPriceListRecordsByVariantId': {
		riskLevel: 'read',
		description:
			'List Price Records by Variant. BigCommerce GET /v3/pricelists/{price_list_id}/records/{variant_id}.',
	},
	'pricelists.list': {
		riskLevel: 'read',
		description: 'List Price Lists. BigCommerce GET /v3/pricelists.',
	},
	'pricelists.setPriceListRecord': {
		riskLevel: 'write',
		description:
			'Set Price List Record by Currency Code. BigCommerce PUT /v3/pricelists/{price_list_id}/records/{variant_id}/{currency_code}.',
	},
	'pricelists.update': {
		riskLevel: 'write',
		description:
			'Update Price List. BigCommerce PUT /v3/pricelists/{price_list_id}.',
	},
	'pricelists.upsertPriceListAssignment': {
		riskLevel: 'write',
		description:
			'Upsert Price List Assignment. BigCommerce PUT /v3/pricelists/{price_list_id}/assignments.',
	},
	'pricelists.upsertPriceListRecords': {
		riskLevel: 'write',
		description:
			'Upsert Price List Records. BigCommerce PUT /v3/pricelists/{price_list_id}/records.',
	},
	'pricelists.upsertPriceListsRecords': {
		riskLevel: 'write',
		description:
			'Create or Update Batch of Price Lists Records. BigCommerce PUT /v3/pricelists/records.',
	},
	'products.create': {
		riskLevel: 'write',
		description: 'Create Product. BigCommerce POST /v3/catalog/products.',
	},
	'products.createBulkPricingRule': {
		riskLevel: 'write',
		description:
			'Create Bulk Pricing Rule. BigCommerce POST /v3/catalog/products/{product_id}/bulk-pricing-rules.',
	},
	'products.createComplexRule': {
		riskLevel: 'write',
		description:
			'Create Complex Rule. BigCommerce POST /v3/catalog/products/{product_id}/complex-rules.',
	},
	'products.createCustomField': {
		riskLevel: 'write',
		description:
			'Create Product Custom Field. BigCommerce POST /v3/catalog/products/{product_id}/custom-fields.',
	},
	'products.createImage': {
		riskLevel: 'write',
		description:
			'Create Product Image. BigCommerce POST /v3/catalog/products/{product_id}/images.',
	},
	'products.createMetafield': {
		riskLevel: 'write',
		description:
			'Create Product Metafield. BigCommerce POST /v3/catalog/products/{product_id}/metafields.',
	},
	'products.createModifier': {
		riskLevel: 'write',
		description:
			'Create Product Modifier. BigCommerce POST /v3/catalog/products/{product_id}/modifiers.',
	},
	'products.createModifierImage': {
		riskLevel: 'write',
		description:
			'Create Product Modifier Image. BigCommerce POST /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}/image.',
	},
	'products.createModifierValue': {
		riskLevel: 'write',
		description:
			'Create Product Modifier Value. BigCommerce POST /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values.',
	},
	'products.createReview': {
		riskLevel: 'write',
		description:
			'Create Product Review. BigCommerce POST /v3/catalog/products/{product_id}/reviews.',
	},
	'products.createVariant': {
		riskLevel: 'write',
		description:
			'Create Product Variant. BigCommerce POST /v3/catalog/products/{product_id}/variants.',
	},
	'products.createVariantImage': {
		riskLevel: 'write',
		description:
			'Create Product Variant Image. BigCommerce POST /v3/catalog/products/{product_id}/variants/{variant_id}/image.',
	},
	'products.createVariantMetafield': {
		riskLevel: 'write',
		description:
			'Create Product Variant Metafield. BigCommerce POST /v3/catalog/products/{product_id}/variants/{variant_id}/metafields.',
	},
	'products.createVariantOption': {
		riskLevel: 'write',
		description:
			'Create Product Variant Option. BigCommerce POST /v3/catalog/products/{product_id}/options.',
	},
	'products.createVariantOptionValue': {
		riskLevel: 'write',
		description:
			'Create Product Variant Option Value. BigCommerce POST /v3/catalog/products/{product_id}/options/{option_id}/values.',
	},
	'products.createVideo': {
		riskLevel: 'write',
		description:
			'Create Product Video. BigCommerce POST /v3/catalog/products/{product_id}/videos.',
	},
	'products.createCategoryAssignments': {
		riskLevel: 'write',
		description:
			'Create Products Category Assignments. BigCommerce PUT /v3/catalog/products/category-assignments.',
	},
	'products.createChannelAssignments': {
		riskLevel: 'write',
		description:
			'Create Products Channel Assignments. BigCommerce PUT /v3/catalog/products/channel-assignments.',
	},
	'products.createMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/catalog/products/metafields.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product. BigCommerce DELETE /v3/catalog/products/{product_id}.',
	},
	'products.deleteBulkPricingRule': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Bulk Pricing Rule. BigCommerce DELETE /v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}.',
	},
	'products.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Products. BigCommerce DELETE /v3/catalog/products.',
	},
	'products.deleteComplexRule': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Complex Rule. BigCommerce DELETE /v3/catalog/products/{product_id}/complex-rules/{complex_rule_id}.',
	},
	'products.deleteCustomField': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Custom Field. BigCommerce DELETE /v3/catalog/products/{product_id}/custom-fields/{custom_field_id}.',
	},
	'products.deleteImage': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Image. BigCommerce DELETE /v3/catalog/products/{product_id}/images/{image_id}.',
	},
	'products.deleteMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Metafield. BigCommerce DELETE /v3/catalog/products/{product_id}/metafields/{metafield_id}.',
	},
	'products.deleteModifier': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Modifier. BigCommerce DELETE /v3/catalog/products/{product_id}/modifiers/{modifier_id}.',
	},
	'products.deleteModifierValue': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Modifier Value. BigCommerce DELETE /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}.',
	},
	'products.deleteReview': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Review. BigCommerce DELETE /v3/catalog/products/{product_id}/reviews/{review_id}.',
	},
	'products.deleteVariant': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Variant. BigCommerce DELETE /v3/catalog/products/{product_id}/variants/{variant_id}.',
	},
	'products.deleteVariantMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Variant Metafield. BigCommerce DELETE /v3/catalog/products/{product_id}/variants/{variant_id}/metafields/{metafield_id}.',
	},
	'products.deleteVariantOption': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Variant Option. BigCommerce DELETE /v3/catalog/products/{product_id}/options/{option_id}.',
	},
	'products.deleteVariantOptionValue': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Variant Option Value. BigCommerce DELETE /v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}.',
	},
	'products.deleteVideo': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Video. BigCommerce DELETE /v3/catalog/products/{product_id}/videos/{id}.',
	},
	'products.deleteManyCategoryAssignments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Products Category Assignments. BigCommerce DELETE /v3/catalog/products/category-assignments.',
	},
	'products.deleteManyChannelAssignments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Products Channel Assignments. BigCommerce DELETE /v3/catalog/products/channel-assignments.',
	},
	'products.deleteManyMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/products/metafields.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Get Product. BigCommerce GET /v3/catalog/products/{product_id}.',
	},
	'products.listAllBulkPricingRules': {
		riskLevel: 'read',
		description:
			'List Bulk Pricing Rules. BigCommerce GET /v3/catalog/products/{product_id}/bulk-pricing-rules.',
	},
	'products.getBulkPricingRule': {
		riskLevel: 'read',
		description:
			'Get Bulk Pricing Rule. BigCommerce GET /v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}.',
	},
	'products.getComplexRule': {
		riskLevel: 'read',
		description:
			'Get Product Complex Rule. BigCommerce GET /v3/catalog/products/{product_id}/complex-rules/{complex_rule_id}.',
	},
	'products.listComplexRules': {
		riskLevel: 'read',
		description:
			'List Complex Rules. BigCommerce GET /v3/catalog/products/{product_id}/complex-rules.',
	},
	'products.getCustomField': {
		riskLevel: 'read',
		description:
			'Get Product Custom Field. BigCommerce GET /v3/catalog/products/{product_id}/custom-fields/{custom_field_id}.',
	},
	'products.listCustomFields': {
		riskLevel: 'read',
		description:
			'List Product Custom Fields. BigCommerce GET /v3/catalog/products/{product_id}/custom-fields.',
	},
	'products.getImage': {
		riskLevel: 'read',
		description:
			'Get Product Image. BigCommerce GET /v3/catalog/products/{product_id}/images/{image_id}.',
	},
	'products.listImages': {
		riskLevel: 'read',
		description:
			'List Product Images. BigCommerce GET /v3/catalog/products/{product_id}/images.',
	},
	'products.getMetafield': {
		riskLevel: 'read',
		description:
			'Get Product Metafield. BigCommerce GET /v3/catalog/products/{product_id}/metafields/{metafield_id}.',
	},
	'products.listMetafields': {
		riskLevel: 'read',
		description:
			'List Product Metafields. BigCommerce GET /v3/catalog/products/{product_id}/metafields.',
	},
	'products.getModifier': {
		riskLevel: 'read',
		description:
			'Get Product Modifier. BigCommerce GET /v3/catalog/products/{product_id}/modifiers/{modifier_id}.',
	},
	'products.getModifierValue': {
		riskLevel: 'read',
		description:
			'Get Product Modifier Value. BigCommerce GET /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}.',
	},
	'products.listModifierValues': {
		riskLevel: 'read',
		description:
			'List Product Modifier Values. BigCommerce GET /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values.',
	},
	'products.listModifiers': {
		riskLevel: 'read',
		description:
			'List Product Modifiers. BigCommerce GET /v3/catalog/products/{product_id}/modifiers.',
	},
	'products.getReview': {
		riskLevel: 'read',
		description:
			'Get Product Review. BigCommerce GET /v3/catalog/products/{product_id}/reviews/{review_id}.',
	},
	'products.listReviews': {
		riskLevel: 'read',
		description:
			'List Product Reviews. BigCommerce GET /v3/catalog/products/{product_id}/reviews.',
	},
	'products.getVariant': {
		riskLevel: 'read',
		description:
			'Get Product Variant. BigCommerce GET /v3/catalog/products/{product_id}/variants/{variant_id}.',
	},
	'products.getVariantMetafield': {
		riskLevel: 'read',
		description:
			'Get Product Variant Metafield. BigCommerce GET /v3/catalog/products/{product_id}/variants/{variant_id}/metafields/{metafield_id}.',
	},
	'products.listVariantMetafields': {
		riskLevel: 'read',
		description:
			'List Product Variant Metafields. BigCommerce GET /v3/catalog/products/{product_id}/variants/{variant_id}/metafields.',
	},
	'products.getVariantOption': {
		riskLevel: 'read',
		description:
			'Get Product Variant Option. BigCommerce GET /v3/catalog/products/{product_id}/options/{option_id}.',
	},
	'products.getVariantOptionValue': {
		riskLevel: 'read',
		description:
			'Get Product Variant Option Value. BigCommerce GET /v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}.',
	},
	'products.listVariantOptionValues': {
		riskLevel: 'read',
		description:
			'List Product Variant Option Values. BigCommerce GET /v3/catalog/products/{product_id}/options/{option_id}/values.',
	},
	'products.listVariantOptions': {
		riskLevel: 'read',
		description:
			'List Product Variant Options. BigCommerce GET /v3/catalog/products/{product_id}/options.',
	},
	'products.listVariants': {
		riskLevel: 'read',
		description:
			'List Product Variants. BigCommerce GET /v3/catalog/products/{product_id}/variants.',
	},
	'products.getVideo': {
		riskLevel: 'read',
		description:
			'Get Product Video. BigCommerce GET /v3/catalog/products/{product_id}/videos/{id}.',
	},
	'products.listVideos': {
		riskLevel: 'read',
		description:
			'List Product Videos. BigCommerce GET /v3/catalog/products/{product_id}/videos.',
	},
	'products.listCategoryAssignments': {
		riskLevel: 'read',
		description:
			'List Products Category Assignments. BigCommerce GET /v3/catalog/products/category-assignments.',
	},
	'products.listChannelAssignments': {
		riskLevel: 'read',
		description:
			'List Products Channel Assignments. BigCommerce GET /v3/catalog/products/channel-assignments.',
	},
	'products.listAllMetafields': {
		riskLevel: 'read',
		description:
			'List Multiple Product Metafields. BigCommerce GET /v3/catalog/products/metafields.',
	},
	'products.list': {
		riskLevel: 'read',
		description: 'List Products. BigCommerce GET /v3/catalog/products.',
	},
	'products.update': {
		riskLevel: 'write',
		description:
			'Update Product. BigCommerce PUT /v3/catalog/products/{product_id}.',
	},
	'products.updateBatch': {
		riskLevel: 'write',
		description:
			'Update Products (batch). BigCommerce PUT /v3/catalog/products.',
	},
	'products.updateBulkPricingRule': {
		riskLevel: 'write',
		description:
			'Update Bulk Pricing Rule. BigCommerce PUT /v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}.',
	},
	'products.updateComplexRule': {
		riskLevel: 'write',
		description:
			'Update Product Complex Rule. BigCommerce PUT /v3/catalog/products/{product_id}/complex-rules/{complex_rule_id}.',
	},
	'products.updateCustomField': {
		riskLevel: 'write',
		description:
			'Update Product Custom Field. BigCommerce PUT /v3/catalog/products/{product_id}/custom-fields/{custom_field_id}.',
	},
	'products.updateImage': {
		riskLevel: 'write',
		description:
			'Update Product Image. BigCommerce PUT /v3/catalog/products/{product_id}/images/{image_id}.',
	},
	'products.updateMetafield': {
		riskLevel: 'write',
		description:
			'Update Product Metafield. BigCommerce PUT /v3/catalog/products/{product_id}/metafields/{metafield_id}.',
	},
	'products.updateModifier': {
		riskLevel: 'write',
		description:
			'Update Product Modifier. BigCommerce PUT /v3/catalog/products/{product_id}/modifiers/{modifier_id}.',
	},
	'products.updateModifierValue': {
		riskLevel: 'write',
		description:
			'Update Product Modifier Value. BigCommerce PUT /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}.',
	},
	'products.updateReview': {
		riskLevel: 'write',
		description:
			'Update Product Review. BigCommerce PUT /v3/catalog/products/{product_id}/reviews/{review_id}.',
	},
	'products.updateVariant': {
		riskLevel: 'write',
		description:
			'Update Product Variant. BigCommerce PUT /v3/catalog/products/{product_id}/variants/{variant_id}.',
	},
	'products.updateVariantMetafield': {
		riskLevel: 'write',
		description:
			'Update Product Variant Metafields. BigCommerce PUT /v3/catalog/products/{product_id}/variants/{variant_id}/metafields/{metafield_id}.',
	},
	'products.updateVariantOption': {
		riskLevel: 'write',
		description:
			'Update Product Variant Option. BigCommerce PUT /v3/catalog/products/{product_id}/options/{option_id}.',
	},
	'products.updateVariantOptionValue': {
		riskLevel: 'write',
		description:
			'Update Product Variant Option Value. BigCommerce PUT /v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}.',
	},
	'products.updateVideo': {
		riskLevel: 'write',
		description:
			'Update Product Video. BigCommerce PUT /v3/catalog/products/{product_id}/videos/{id}.',
	},
	'products.updateMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/catalog/products/metafields.',
	},
	'promotions.archivePromotions': {
		riskLevel: 'write',
		description:
			'Archive Multiple Promotions. BigCommerce POST /v3/promotions/archive.',
	},
	'promotions.create': {
		riskLevel: 'write',
		description: 'Create Promotion. BigCommerce POST /v3/promotions.',
	},
	'promotions.createCode': {
		riskLevel: 'write',
		description:
			'Create Coupon Code. BigCommerce POST /v3/promotions/{promotion_id}/codes.',
	},
	'promotions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Promotion. BigCommerce DELETE /v3/promotions/{id}.',
	},
	'promotions.deleteCouponCode': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Coupon Code by ID. BigCommerce DELETE /v3/promotions/{promotion_id}/codes/{code_id}.',
	},
	'promotions.deleteCouponCodeByCode': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Coupon Code. BigCommerce DELETE /v3/promotions/codes.',
	},
	'promotions.deleteManyCouponCodes': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Coupon Codes. BigCommerce DELETE /v3/promotions/{promotion_id}/codes.',
	},
	'promotions.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Promotions. BigCommerce DELETE /v3/promotions.',
	},
	'promotions.generatePromotionCodesBatch': {
		riskLevel: 'write',
		description:
			'Generate Multiple Coupon Codes. BigCommerce POST /v3/promotions/{promotion_id}/codegen.',
	},
	'promotions.get': {
		riskLevel: 'read',
		description: 'Get Promotion. BigCommerce GET /v3/promotions/{id}.',
	},
	'promotions.getCouponCodeByCode': {
		riskLevel: 'read',
		description: 'Get Coupon Code. BigCommerce GET /v3/promotions/codes.',
	},
	'promotions.getGlobalSettings': {
		riskLevel: 'read',
		description:
			'Get Global Promotion Settings. BigCommerce GET /v3/promotions/settings.',
	},
	'promotions.getLatestTask': {
		riskLevel: 'read',
		description:
			'Get Latest Promotion Task. BigCommerce GET /v3/promotions/latest-task.',
	},
	'promotions.listCodes': {
		riskLevel: 'read',
		description:
			'List Coupon Codes. BigCommerce GET /v3/promotions/{promotion_id}/codes.',
	},
	'promotions.importPromotionCodes': {
		riskLevel: 'write',
		description:
			'Import Coupon Codes. BigCommerce POST /v3/promotions/{promotion_id}/import-codes.',
	},
	'promotions.list': {
		riskLevel: 'read',
		description: 'List Promotions. BigCommerce GET /v3/promotions.',
	},
	'promotions.reschedulePromotionCodes': {
		riskLevel: 'write',
		description:
			'Reschedule Multiple Coupon Codes. BigCommerce PUT /v3/promotions/{promotion_id}/reschedulecodes.',
	},
	'promotions.unarchivePromotions': {
		riskLevel: 'write',
		description:
			'Unarchive Multiple Promotions. BigCommerce POST /v3/promotions/unarchive.',
	},
	'promotions.update': {
		riskLevel: 'write',
		description: 'Update Promotion. BigCommerce PUT /v3/promotions/{id}.',
	},
	'promotions.updateGlobalSettings': {
		riskLevel: 'write',
		description:
			'Update Global Promotion Settings. BigCommerce PUT /v3/promotions/settings.',
	},
	'redirects.create': {
		riskLevel: 'write',
		description: 'Create Redirect. BigCommerce POST /v2/redirects.',
	},
	'redirects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Redirect. BigCommerce DELETE /v2/redirects/{id}.',
	},
	'redirects.update': {
		riskLevel: 'write',
		description: 'Update Redirect. BigCommerce PUT /v2/redirects/{id}.',
	},
	'segments.create': {
		riskLevel: 'write',
		description: 'Create Segments. BigCommerce POST /v3/segments.',
	},
	'segments.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Segments. BigCommerce DELETE /v3/segments.',
	},
	'segments.removeProfiles': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove Shopper Profiles from Segment. BigCommerce DELETE /v3/segments/{segmentId}/shopper-profiles.',
	},
	'segments.listProfiles': {
		riskLevel: 'read',
		description:
			'List Shopper Profiles in Segment. BigCommerce GET /v3/segments/{segmentId}/shopper-profiles.',
	},
	'segments.list': {
		riskLevel: 'read',
		description: 'List Segments. BigCommerce GET /v3/segments.',
	},
	'segments.addProfiles': {
		riskLevel: 'write',
		description:
			'Add Shopper Profiles to Segment. BigCommerce POST /v3/segments/{segmentId}/shopper-profiles.',
	},
	'segments.updateMany': {
		riskLevel: 'write',
		description: 'Update Segments. BigCommerce PUT /v3/segments.',
	},
	'settings.createFaviconImage': {
		riskLevel: 'write',
		description:
			'Create Favicon Image. BigCommerce POST /v3/settings/favicon/image.',
	},
	'settings.createLogoImage': {
		riskLevel: 'write',
		description: 'Create Logo Image. BigCommerce POST /v3/settings/logo/image.',
	},
	'settings.getAnalyticsProvider': {
		riskLevel: 'read',
		description:
			'Get Web Analytics Provider. BigCommerce GET /v3/settings/analytics/{id}.',
	},
	'settings.listAnalyticsProviders': {
		riskLevel: 'read',
		description:
			'List Web Analytics Providers. BigCommerce GET /v3/settings/analytics.',
	},
	'settings.listAvailableFilters': {
		riskLevel: 'read',
		description:
			'List Available Filters. BigCommerce GET /v3/settings/search/filters/available.',
	},
	'settings.getCatalog': {
		riskLevel: 'read',
		description: 'Get Catalog Settings. BigCommerce GET /v3/settings/catalog.',
	},
	'settings.listEmailStatuses': {
		riskLevel: 'read',
		description:
			'Get Transactional Email Settings. BigCommerce GET /v3/settings/email-statuses.',
	},
	'settings.listEnabledSearchFilters': {
		riskLevel: 'read',
		description:
			'List Enabled Filters. BigCommerce GET /v3/settings/search/filters.',
	},
	'settings.listFiltersContexts': {
		riskLevel: 'read',
		description:
			'List Contextual Filters. BigCommerce GET /v3/settings/search/filters/contexts.',
	},
	'settings.getInventory': {
		riskLevel: 'read',
		description:
			'Get Inventory Settings. BigCommerce GET /v3/settings/inventory.',
	},
	'settings.listInventoryNotifications': {
		riskLevel: 'read',
		description:
			'Get Inventory Notifications Settings. BigCommerce GET /v3/settings/inventory/notifications.',
	},
	'settings.getLocale': {
		riskLevel: 'read',
		description:
			'Get Locale Settings. BigCommerce GET /v3/settings/store/locale.',
	},
	'settings.getLogo': {
		riskLevel: 'read',
		description: 'Get Store Logo Settings. BigCommerce GET /v3/settings/logo.',
	},
	'settings.listMeasurementUnits': {
		riskLevel: 'read',
		description:
			'Get Units of Measurement Settings. BigCommerce GET /v3/settings/store/units-of-measurement.',
	},
	'settings.getRobotsTxt': {
		riskLevel: 'read',
		description:
			'Get Robots.txt Settings. BigCommerce GET /v3/settings/storefront/robotstxt.',
	},
	'settings.getStoreProfile': {
		riskLevel: 'read',
		description:
			'Get Store Profile Settings. BigCommerce GET /v3/settings/store/profile.',
	},
	'settings.getStorefrontCategory': {
		riskLevel: 'read',
		description:
			'Get Storefront Category Settings. BigCommerce GET /v3/settings/storefront/category.',
	},
	'settings.getStorefrontProduct': {
		riskLevel: 'read',
		description:
			'Get Storefront Product Settings. BigCommerce GET /v3/settings/storefront/product.',
	},
	'settings.getStorefrontSearch': {
		riskLevel: 'read',
		description:
			'Get Storefront Search Settings. BigCommerce GET /v3/settings/storefront/search.',
	},
	'settings.getStorefrontSecurity': {
		riskLevel: 'read',
		description:
			'Get Storefront Security Settings. BigCommerce GET /v3/settings/storefront/security.',
	},
	'settings.getStorefrontSeo': {
		riskLevel: 'read',
		description:
			'Get Storefront SEO Settings. BigCommerce GET /v3/settings/storefront/seo.',
	},
	'settings.getStorefrontStatus': {
		riskLevel: 'read',
		description:
			'Get Storefront Status. BigCommerce GET /v3/settings/storefront/status.',
	},
	'settings.updateAnalyticsProvider': {
		riskLevel: 'write',
		description:
			'Update Web Analytics Provider. BigCommerce PUT /v3/settings/analytics/{id}.',
	},
	'settings.updateCatalog': {
		riskLevel: 'write',
		description:
			'Update Catalog Settings. BigCommerce PUT /v3/settings/catalog.',
	},
	'settings.updateEmailStatuses': {
		riskLevel: 'write',
		description:
			'Update Transactional Email Settings. BigCommerce PUT /v3/settings/email-statuses.',
	},
	'settings.updateEnabledSearchFilters': {
		riskLevel: 'write',
		description:
			'Update Enabled Filters. BigCommerce PUT /v3/settings/search/filters.',
	},
	'settings.updateInventory': {
		riskLevel: 'write',
		description:
			'Update Inventory Settings. BigCommerce PUT /v3/settings/inventory.',
	},
	'settings.updateInventoryNotifications': {
		riskLevel: 'write',
		description:
			'Update Inventory Notifications Settings. BigCommerce PUT /v3/settings/inventory/notifications.',
	},
	'settings.updateLocale': {
		riskLevel: 'write',
		description:
			'Update Locale Settings. BigCommerce PUT /v3/settings/store/locale.',
	},
	'settings.updateLogo': {
		riskLevel: 'write',
		description:
			'Update Store Logo Settings. BigCommerce PUT /v3/settings/logo.',
	},
	'settings.updateMeasurementUnits': {
		riskLevel: 'write',
		description:
			'Update Units of Measurement Settings. BigCommerce PUT /v3/settings/store/units-of-measurement.',
	},
	'settings.updateRobotsTxt': {
		riskLevel: 'write',
		description:
			'Update Robots.txt Settings. BigCommerce PUT /v3/settings/storefront/robotstxt.',
	},
	'settings.updateStoreProfile': {
		riskLevel: 'write',
		description:
			'Update Store Profile Settings. BigCommerce PUT /v3/settings/store/profile.',
	},
	'settings.updateStorefrontCategory': {
		riskLevel: 'write',
		description:
			'Update Storefront Category Settings. BigCommerce PUT /v3/settings/storefront/category.',
	},
	'settings.updateStorefrontProduct': {
		riskLevel: 'write',
		description:
			'Update Storefront Product Settings. BigCommerce PUT /v3/settings/storefront/product.',
	},
	'settings.updateStorefrontSearch': {
		riskLevel: 'write',
		description:
			'Update Storefront Search Settings. BigCommerce PUT /v3/settings/storefront/search.',
	},
	'settings.updateStorefrontSecurity': {
		riskLevel: 'write',
		description:
			'Update Storefront Security Settings. BigCommerce PUT /v3/settings/storefront/security.',
	},
	'settings.updateStorefrontSeo': {
		riskLevel: 'write',
		description:
			'Update Storefront SEO Settings. BigCommerce PUT /v3/settings/storefront/seo.',
	},
	'settings.updateStorefrontStatus': {
		riskLevel: 'write',
		description:
			'Update Storefront Status. BigCommerce PUT /v3/settings/storefront/status.',
	},
	'settings.upsertFiltersContexts': {
		riskLevel: 'write',
		description:
			'Upsert Contextual Filters. BigCommerce PUT /v3/settings/search/filters/contexts.',
	},
	'shipping.createCarrierConnection': {
		riskLevel: 'write',
		description:
			'Create Carrier Connection. BigCommerce POST /v2/shipping/carrier/connection.',
	},
	'shipping.createMethod': {
		riskLevel: 'write',
		description:
			'Create Shipping Method. BigCommerce POST /v2/shipping/zones/{zone_id}/methods.',
	},
	'shipping.createZones': {
		riskLevel: 'write',
		description: 'Create Shipping Zone. BigCommerce POST /v2/shipping/zones.',
	},
	'shipping.deleteCarrierConnection': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Carrier Connection. BigCommerce DELETE /v2/shipping/carrier/connection.',
	},
	'shipping.deleteCustomsInformation': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Customs Information. BigCommerce DELETE /v3/shipping/products/customs-information.',
	},
	'shipping.deleteMethod': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Shipping Method. BigCommerce DELETE /v2/shipping/zones/{zone_id}/methods/{method_id}.',
	},
	'shipping.deleteZone': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Shipping Zone. BigCommerce DELETE /v2/shipping/zones/{id}.',
	},
	'shipping.getChannelSettings': {
		riskLevel: 'read',
		description:
			'Get Shipping Settings per Channel. BigCommerce GET /v3/shipping/settings/channels/{channel_id}.',
	},
	'shipping.getCustomsInformation': {
		riskLevel: 'read',
		description:
			'List Customs Information. BigCommerce GET /v3/shipping/products/customs-information.',
	},
	'shipping.getMethod': {
		riskLevel: 'read',
		description:
			'Get Shipping Method. BigCommerce GET /v2/shipping/zones/{zone_id}/methods/{method_id}.',
	},
	'shipping.getSettings': {
		riskLevel: 'read',
		description:
			'Get Shipping Settings. BigCommerce GET /v3/shipping/settings.',
	},
	'shipping.getZone': {
		riskLevel: 'read',
		description: 'Get Shipping Zone. BigCommerce GET /v2/shipping/zones/{id}.',
	},
	'shipping.listZoneMethods': {
		riskLevel: 'read',
		description:
			'List Shipping Methods in Zone. BigCommerce GET /v2/shipping/zones/{zone_id}/methods.',
	},
	'shipping.listZones': {
		riskLevel: 'read',
		description: 'List Shipping Zones. BigCommerce GET /v2/shipping/zones.',
	},
	'shipping.updateCarrierConnection': {
		riskLevel: 'write',
		description:
			'Update Carrier Connection. BigCommerce PUT /v2/shipping/carrier/connection.',
	},
	'shipping.updateChannelSettings': {
		riskLevel: 'write',
		description:
			'Update Shipping Settings per Channel. BigCommerce PUT /v3/shipping/settings/channels/{channel_id}.',
	},
	'shipping.updateCustomsInformation': {
		riskLevel: 'write',
		description:
			'Upsert Customs Information. BigCommerce PUT /v3/shipping/products/customs-information.',
	},
	'shipping.updateMethod': {
		riskLevel: 'write',
		description:
			'Update Shipping Method. BigCommerce PUT /v2/shipping/zones/{zone_id}/methods/{method_id}.',
	},
	'shipping.updateSettings': {
		riskLevel: 'write',
		description:
			'Update Shipping Settings. BigCommerce PUT /v3/shipping/settings.',
	},
	'shipping.updateZone': {
		riskLevel: 'write',
		description:
			'Update Shipping Zone. BigCommerce PUT /v2/shipping/zones/{id}.',
	},
	'shopperProfiles.create': {
		riskLevel: 'write',
		description:
			'Create Shopper Profiles. BigCommerce POST /v3/shopper-profiles.',
	},
	'shopperProfiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Shopper Profiles. BigCommerce DELETE /v3/shopper-profiles.',
	},
	'shopperProfiles.listSegments': {
		riskLevel: 'read',
		description:
			'List Segments for Shopper Profile. BigCommerce GET /v3/shopper-profiles/{shopperProfileId}/segments.',
	},
	'shopperProfiles.list': {
		riskLevel: 'read',
		description: 'List Shopper Profiles. BigCommerce GET /v3/shopper-profiles.',
	},
	'sites.create': {
		riskLevel: 'write',
		description: 'Create Site. BigCommerce POST /v3/sites.',
	},
	'sites.createRoute': {
		riskLevel: 'write',
		description:
			'Create Site Route. BigCommerce POST /v3/sites/{site_id}/routes.',
	},
	'sites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Site. BigCommerce DELETE /v3/sites/{site_id}.',
	},
	'sites.deleteRoute': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Site Route. BigCommerce DELETE /v3/sites/{site_id}/routes/{route_id}.',
	},
	'sites.get': {
		riskLevel: 'read',
		description: 'Get Site. BigCommerce GET /v3/sites/{site_id}.',
	},
	'sites.getCertificate': {
		riskLevel: 'read',
		description:
			'Get Site’s SSL TLS Certificate Information. BigCommerce GET /v3/sites/{site_id}/certificate.',
	},
	'sites.getRoute': {
		riskLevel: 'read',
		description:
			'Get Site Route. BigCommerce GET /v3/sites/{site_id}/routes/{route_id}.',
	},
	'sites.listRoutes': {
		riskLevel: 'read',
		description:
			'Get Site’s Routes. BigCommerce GET /v3/sites/{site_id}/routes.',
	},
	'sites.listCertificates': {
		riskLevel: 'read',
		description:
			'List Site Certificates. BigCommerce GET /v3/sites/certificates.',
	},
	'sites.list': {
		riskLevel: 'read',
		description: 'List Sites. BigCommerce GET /v3/sites.',
	},
	'sites.update': {
		riskLevel: 'write',
		description: 'Update Site. BigCommerce PUT /v3/sites/{site_id}.',
	},
	'sites.updateRoute': {
		riskLevel: 'write',
		description:
			'Update Site Route. BigCommerce PUT /v3/sites/{site_id}/routes/{route_id}.',
	},
	'sites.updateRoutes': {
		riskLevel: 'write',
		description:
			'Update Site’s Routes. BigCommerce PUT /v3/sites/{site_id}/routes.',
	},
	'sites.upsertCertificate': {
		riskLevel: 'write',
		description:
			'Upsert Site’s SSL TLS Certificate Information. BigCommerce PUT /v3/sites/{site_id}/certificate.',
	},
	'store.createMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/store/metafields.',
	},
	'store.deleteMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Metafield. BigCommerce DELETE /v3/store/metafields/{metafieldId}.',
	},
	'store.deleteManyMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/store/metafields.',
	},
	'store.get': {
		riskLevel: 'read',
		description: 'Get Store Information. BigCommerce GET /v2/store.',
	},
	'store.getMetafield': {
		riskLevel: 'read',
		description:
			'Get Store Metafield. BigCommerce GET /v3/store/metafields/{metafieldId}.',
	},
	'store.listMetafields': {
		riskLevel: 'read',
		description: 'List Store Metafields. BigCommerce GET /v3/store/metafields.',
	},
	'store.listStaffActionLogs': {
		riskLevel: 'read',
		description: 'List Staff Action Logs. BigCommerce GET /v3/store/stafflogs.',
	},
	'store.listSystemLogs': {
		riskLevel: 'read',
		description: 'List System Logs. BigCommerce GET /v3/store/systemlogs.',
	},
	'store.updateMetafield': {
		riskLevel: 'write',
		description:
			'Update Store Metafield. BigCommerce PUT /v3/store/metafields/{metafieldId}.',
	},
	'store.updateMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/store/metafields.',
	},
	'storefront.createRedirectExportJob': {
		riskLevel: 'write',
		description:
			'Create Redirects Export Job. BigCommerce POST /v3/storefront/redirects/imex/export.',
	},
	'storefront.createRedirectImportJob': {
		riskLevel: 'write',
		description:
			'Create Redirects Import Job. BigCommerce POST /v3/storefront/redirects/imex/import.',
	},
	'storefront.deleteManyCustomTemplateAssociations': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Custom Template Associations. BigCommerce DELETE /v3/storefront/custom-template-associations.',
	},
	'storefront.deleteManyRedirects': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Redirects. BigCommerce DELETE /v3/storefront/redirects.',
	},
	'storefront.listCustomTemplateAssociations': {
		riskLevel: 'read',
		description:
			'List Custom Template Associations. BigCommerce GET /v3/storefront/custom-template-associations.',
	},
	'storefront.getRedirectExportDownload': {
		riskLevel: 'read',
		description:
			'Download Redirect Export. BigCommerce GET /v3/storefront/redirects/imex/export/{uuid}/download.',
	},
	'storefront.listRedirectExportEvents': {
		riskLevel: 'read',
		description:
			'Open Redirect Export Event Stream. BigCommerce GET /v3/storefront/redirects/imex/export/{uuid}/events.',
	},
	'storefront.listRedirectImportEvents': {
		riskLevel: 'read',
		description:
			'Open Redirect Import Event Stream. BigCommerce GET /v3/storefront/redirects/imex/import/{uuid}/events.',
	},
	'storefront.listRedirectImportExportJobs': {
		riskLevel: 'read',
		description:
			'List Redirect Import-Export Jobs. BigCommerce GET /v3/storefront/redirects/imex/jobs.',
	},
	'storefront.listRedirects': {
		riskLevel: 'read',
		description: 'List Redirects. BigCommerce GET /v3/storefront/redirects.',
	},
	'storefront.upsertCustomTemplateAssociations': {
		riskLevel: 'write',
		description:
			'Upsert Custom Template Associations. BigCommerce PUT /v3/storefront/custom-template-associations.',
	},
	'storefront.upsertRedirects': {
		riskLevel: 'write',
		description: 'Upsert Redirects. BigCommerce PUT /v3/storefront/redirects.',
	},
	'storefrontTokens.createPrivate': {
		riskLevel: 'destructive',
		description:
			'Create a private API token. BigCommerce POST /v3/storefront/api-token-private.',
	},
	'storefrontTokens.create': {
		riskLevel: 'write',
		description: 'Create a token. BigCommerce POST /v3/storefront/api-token.',
	},
	'storefrontTokens.createCustomerImpersonation': {
		riskLevel: 'destructive',
		description:
			'Create a token. BigCommerce POST /v3/storefront/api-token-customer-impersonation.',
	},
	'storefrontTokens.listCustomerImpersonation': {
		riskLevel: 'read',
		description:
			'List customer impersonation tokens. BigCommerce GET /v3/storefront/api-token-customer-impersonation.',
	},
	'storefrontTokens.listPrivate': {
		riskLevel: 'read',
		description:
			'List private tokens. BigCommerce GET /v3/storefront/api-token-private.',
	},
	'storefrontTokens.list': {
		riskLevel: 'read',
		description: 'List tokens. BigCommerce GET /v3/storefront/api-token.',
	},
	'storefrontTokens.revokeAllCustomerImpersonation': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke all customer impersonation tokens. BigCommerce POST /v3/storefront/api-token-customer-impersonation/revoke-all.',
	},
	'storefrontTokens.revokeAllPrivate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke all private tokens. BigCommerce POST /v3/storefront/api-token-private/revoke-all.',
	},
	'storefrontTokens.revokeAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke all tokens. BigCommerce POST /v3/storefront/api-token/revoke-all.',
	},
	'storefrontTokens.revokeCustomerImpersonationByJti': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke a customer impersonation token by ID. BigCommerce DELETE /v3/storefront/api-token-customer-impersonation/{jti}.',
	},
	'storefrontTokens.revokePrivateByJti': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke a private token by ID. BigCommerce DELETE /v3/storefront/api-token-private/{jti}.',
	},
	'storefrontTokens.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke a token. BigCommerce DELETE /v3/storefront/api-token.',
	},
	'storefrontTokens.revokeByJti': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke a token by ID. BigCommerce DELETE /v3/storefront/api-token/{jti}.',
	},
	'summary.getCatalog': {
		riskLevel: 'read',
		description: 'Get Catalog Summary. BigCommerce GET /v3/catalog/summary.',
	},
	'tax.createClasses': {
		riskLevel: 'write',
		description: 'Create tax classes. BigCommerce POST /v3/tax/classes.',
	},
	'tax.createProperties': {
		riskLevel: 'write',
		description: 'Create Tax Properties. BigCommerce POST /v3/tax/properties.',
	},
	'tax.createRates': {
		riskLevel: 'write',
		description: 'Create Tax Rates. BigCommerce POST /v3/tax/rates.',
	},
	'tax.createZones': {
		riskLevel: 'write',
		description: 'Create Tax Zones. BigCommerce POST /v3/tax/zones.',
	},
	'tax.deleteManyClasses': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete tax classes. BigCommerce DELETE /v3/tax/classes.',
	},
	'tax.deleteManyProductProperties': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Tax Properties. BigCommerce DELETE /v3/tax/products/properties.',
	},
	'tax.deleteManyCustomers': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Tax Customers. BigCommerce DELETE /v3/tax/customers.',
	},
	'tax.deleteManyProperties': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Tax Properties. BigCommerce DELETE /v3/tax/properties.',
	},
	'tax.deleteManyRates': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Tax Rates. BigCommerce DELETE /v3/tax/rates.',
	},
	'tax.deleteManyZones': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Tax Zones. BigCommerce DELETE /v3/tax/zones.',
	},
	'tax.listProductsProperties': {
		riskLevel: 'read',
		description:
			'List Product Tax Properties. BigCommerce GET /v3/tax/products/properties.',
	},
	'tax.listCustomers': {
		riskLevel: 'read',
		description: 'List Tax Customers. BigCommerce GET /v3/tax/customers.',
	},
	'tax.listProperties': {
		riskLevel: 'read',
		description: 'List Tax Properties. BigCommerce GET /v3/tax/properties.',
	},
	'tax.listRates': {
		riskLevel: 'read',
		description: 'List Tax Rates. BigCommerce GET /v3/tax/rates.',
	},
	'tax.getSettings': {
		riskLevel: 'read',
		description: 'Get Tax Settings. BigCommerce GET /v3/tax/settings.',
	},
	'tax.listZones': {
		riskLevel: 'read',
		description: 'List Tax Zones. BigCommerce GET /v3/tax/zones.',
	},
	'tax.updateClasses': {
		riskLevel: 'write',
		description: 'Update tax classes. BigCommerce PUT /v3/tax/classes.',
	},
	'tax.updateProductProperties': {
		riskLevel: 'write',
		description:
			'Update Product Tax Properties. BigCommerce PUT /v3/tax/products/properties.',
	},
	'tax.updateCustomers': {
		riskLevel: 'write',
		description: 'Update Tax Customers. BigCommerce PUT /v3/tax/customers.',
	},
	'tax.updateProperties': {
		riskLevel: 'write',
		description: 'Update Tax Properties. BigCommerce PUT /v3/tax/properties.',
	},
	'tax.updateRates': {
		riskLevel: 'write',
		description: 'Update Tax Rates. BigCommerce PUT /v3/tax/rates.',
	},
	'tax.updateSettings': {
		riskLevel: 'write',
		description: 'Update Tax Settings. BigCommerce PUT /v3/tax/settings.',
	},
	'tax.updateZones': {
		riskLevel: 'write',
		description: 'Update Tax Zones. BigCommerce PUT /v3/tax/zones.',
	},
	'tax.zoneCheck': {
		riskLevel: 'write',
		description: 'Check Zone for Address. BigCommerce POST /v3/tax/zonecheck.',
	},
	'taxClasses.get': {
		riskLevel: 'read',
		description: 'Get Tax Class. BigCommerce GET /v2/tax_classes/{id}.',
	},
	'taxClasses.list': {
		riskLevel: 'read',
		description: 'List Tax Classes. BigCommerce GET /v2/tax_classes.',
	},
	'themes.activateStoreTheme': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Activate Theme. BigCommerce POST /v3/themes/actions/activate.',
	},
	'themes.deleteStore': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Theme. BigCommerce DELETE /v3/themes/{uuid}.',
	},
	'themes.downloadStore': {
		riskLevel: 'write',
		description:
			'Download Theme. BigCommerce POST /v3/themes/{uuid}/actions/download.',
	},
	'themes.get': {
		riskLevel: 'read',
		description: 'Get Theme. BigCommerce GET /v3/themes/{uuid}.',
	},
	'themes.getStoreJob': {
		riskLevel: 'read',
		description: 'Get Theme Job. BigCommerce GET /v3/themes/jobs/{job_id}.',
	},
	'themes.list': {
		riskLevel: 'read',
		description: 'List Themes. BigCommerce GET /v3/themes.',
	},
	'themes.getConfiguration': {
		riskLevel: 'read',
		description:
			'Get Theme Configuration. BigCommerce GET /v3/themes/{uuid}/configurations.',
	},
	'themes.getCustomTemplates': {
		riskLevel: 'read',
		description:
			'List Custom Templates. BigCommerce GET /v3/themes/custom-templates/{version_uuid}.',
	},
	'themes.uploadStoreTheme': {
		riskLevel: 'write',
		description: 'Upload Theme. BigCommerce POST /v3/themes.',
	},
	'themes.validateConfiguration': {
		riskLevel: 'write',
		description:
			'Validate Theme Configuration. BigCommerce POST /v3/themes/{uuid}/configurations/validate.',
	},
	'time.getSystemTimestamp': {
		riskLevel: 'read',
		description: 'Get System Timestamp. BigCommerce GET /v2/time.',
	},
	'trees.createCategories': {
		riskLevel: 'write',
		description:
			'Create Categories. BigCommerce POST /v3/catalog/trees/categories.',
	},
	'trees.deleteCategory': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Category Trees. BigCommerce DELETE /v3/catalog/trees.',
	},
	'trees.deleteManyCategories': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Categories. BigCommerce DELETE /v3/catalog/trees/categories.',
	},
	'trees.listAllCategories': {
		riskLevel: 'read',
		description:
			'List Categories. BigCommerce GET /v3/catalog/trees/categories.',
	},
	'trees.getHierarchy': {
		riskLevel: 'read',
		description:
			'Get Category Tree. BigCommerce GET /v3/catalog/trees/{tree_id}/categories.',
	},
	'trees.list': {
		riskLevel: 'read',
		description: 'List Category Trees. BigCommerce GET /v3/catalog/trees.',
	},
	'trees.updateCategories': {
		riskLevel: 'write',
		description:
			'Update Categories. BigCommerce PUT /v3/catalog/trees/categories.',
	},
	'trees.upsertCategory': {
		riskLevel: 'write',
		description: 'Upsert Category Trees. BigCommerce PUT /v3/catalog/trees.',
	},
	'variants.createMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/catalog/variants/metafields.',
	},
	'variants.deleteManyMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/variants/metafields.',
	},
	'variants.listMetafields': {
		riskLevel: 'read',
		description:
			'List Multiple Product Variant Metafields. BigCommerce GET /v3/catalog/variants/metafields.',
	},
	'variants.list': {
		riskLevel: 'read',
		description: 'List Variants. BigCommerce GET /v3/catalog/variants.',
	},
	'variants.updateBatch': {
		riskLevel: 'write',
		description:
			'Update Variants (batch). BigCommerce PUT /v3/catalog/variants.',
	},
	'variants.updateMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/catalog/variants/metafields.',
	},
	'webhooks.create': {
		riskLevel: 'write',
		description: 'Create Webhook. BigCommerce POST /v3/hooks.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Webhook. BigCommerce DELETE /v3/hooks/{webhook_id}.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get Webhook. BigCommerce GET /v3/hooks/{webhook_id}.',
	},
	'webhooks.getHooksAdmin': {
		riskLevel: 'read',
		description: 'Get Admin Info. BigCommerce GET /v3/hooks/admin.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List Webhooks. BigCommerce GET /v3/hooks.',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description: 'Update Webhook. BigCommerce PUT /v3/hooks/{webhook_id}.',
	},
	'webhooks.updateHooksAdmin': {
		riskLevel: 'write',
		description: 'Upsert Email Notifications. BigCommerce PUT /v3/hooks/admin.',
	},
	'wishlists.addItem': {
		riskLevel: 'write',
		description:
			'Add Wishlist Item. BigCommerce POST /v3/wishlists/{wishlist_id}/items.',
	},
	'wishlists.create': {
		riskLevel: 'write',
		description: 'Create Wishlist. BigCommerce POST /v3/wishlists.',
	},
	'wishlists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Wishlist. BigCommerce DELETE /v3/wishlists/{wishlist_id}.',
	},
	'wishlists.deleteItem': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Wishlist Item. BigCommerce DELETE /v3/wishlists/{wishlist_id}/items/{item_id}.',
	},
	'wishlists.get': {
		riskLevel: 'read',
		description: 'Get Wishlist. BigCommerce GET /v3/wishlists/{wishlist_id}.',
	},
	'wishlists.list': {
		riskLevel: 'read',
		description: 'List Wishlists. BigCommerce GET /v3/wishlists.',
	},
	'wishlists.update': {
		riskLevel: 'write',
		description:
			'Update Wishlist. BigCommerce PUT /v3/wishlists/{wishlist_id}.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof bigcommerceEndpointsNested
>;
