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
		getChannelAbandonedCartSettings: op(
			'abandonedCarts.getChannelAbandonedCartSettings',
		),
		getGlobalAbandonedCartSettings: op(
			'abandonedCarts.getGlobalAbandonedCartSettings',
		),
		updateChannelAbandonedCartSettings: op(
			'abandonedCarts.updateChannelAbandonedCartSettings',
		),
		updateGlobalAbandonedCartSettings: op(
			'abandonedCarts.updateGlobalAbandonedCartSettings',
		),
	},
	banners: {
		create: op('banners.create'),
		delete: op('banners.delete'),
		deleteV2: op('banners.deleteV2'),
		get: op('banners.get'),
		getBannersCount: op('banners.getBannersCount'),
		list: op('banners.list'),
		update: op('banners.update'),
	},
	blog: {
		createBlogPosts: op('blog.createBlogPosts'),
		deleteBlogPost: op('blog.deleteBlogPost'),
		deleteBlogPosts: op('blog.deleteBlogPosts'),
		getBlogPost: op('blog.getBlogPost'),
		getBlogPosts: op('blog.getBlogPosts'),
		getBlogPostsCount: op('blog.getBlogPostsCount'),
		getBlogTags: op('blog.getBlogTags'),
		updateBlogPost: op('blog.updateBlogPost'),
	},
	brands: {
		create: op('brands.create'),
		createBrandImage: op('brands.createBrandImage'),
		createBrandMetafield: op('brands.createBrandMetafield'),
		createBrandsMetafields: op('brands.createBrandsMetafields'),
		delete: op('brands.delete'),
		deleteBrandImage: op('brands.deleteBrandImage'),
		deleteBrandMetafield: op('brands.deleteBrandMetafield'),
		deleteBrandsMetafields: op('brands.deleteBrandsMetafields'),
		deleteV3: op('brands.deleteV3'),
		get: op('brands.get'),
		getBrandMetafield: op('brands.getBrandMetafield'),
		getBrandMetafields: op('brands.getBrandMetafields'),
		getBrandsMetafields: op('brands.getBrandsMetafields'),
		list: op('brands.list'),
		update: op('brands.update'),
		updateBrandMetafield: op('brands.updateBrandMetafield'),
		updateBrandsMetafields: op('brands.updateBrandsMetafields'),
	},
	carts: {
		addCartLineItems: op('carts.addCartLineItems'),
		create: op('carts.create'),
		createCartMetafield: op('carts.createCartMetafield'),
		createCartRedirectURL: op('carts.createCartRedirectURL'),
		createCartsMetafields: op('carts.createCartsMetafields'),
		delete: op('carts.delete'),
		deleteCartLineItem: op('carts.deleteCartLineItem'),
		deleteCartMetafield: op('carts.deleteCartMetafield'),
		deleteCartsMetafields: op('carts.deleteCartsMetafields'),
		get: op('carts.get'),
		getCartMetafield: op('carts.getCartMetafield'),
		getCartMetafields: op('carts.getCartMetafields'),
		getCartsMetafields: op('carts.getCartsMetafields'),
		getChannelCartSettings: op('carts.getChannelCartSettings'),
		getGlobalCartSettings: op('carts.getGlobalCartSettings'),
		update: op('carts.update'),
		updateCartLineItem: op('carts.updateCartLineItem'),
		updateCartMetafield: op('carts.updateCartMetafield'),
		updateCartsMetafields: op('carts.updateCartsMetafields'),
		updateChannelCartSettings: op('carts.updateChannelCartSettings'),
		updateGlobalCartSettings: op('carts.updateGlobalCartSettings'),
	},
	categories: {
		createCategoriesMetafields: op('categories.createCategoriesMetafields'),
		createCategoryImage: op('categories.createCategoryImage'),
		createCategoryMetafield: op('categories.createCategoryMetafield'),
		deleteCategoriesMetafields: op('categories.deleteCategoriesMetafields'),
		deleteCategoryImage: op('categories.deleteCategoryImage'),
		deleteCategoryMetafield: op('categories.deleteCategoryMetafield'),
		getCategoriesMetafields: op('categories.getCategoriesMetafields'),
		getCategoryMetafield: op('categories.getCategoryMetafield'),
		getCategoryMetafields: op('categories.getCategoryMetafields'),
		getCategorySortOrders: op('categories.getCategorySortOrders'),
		updateCategoriesMetafields: op('categories.updateCategoriesMetafields'),
		updateCategoryMetafield: op('categories.updateCategoryMetafield'),
		updateCategorySortOrders: op('categories.updateCategorySortOrders'),
	},
	channels: {
		create: op('channels.create'),
		createChannelListings: op('channels.createChannelListings'),
		createChannelMenus: op('channels.createChannelMenus'),
		createChannelMetafield: op('channels.createChannelMetafield'),
		createChannelSite: op('channels.createChannelSite'),
		createChannelsMetafields: op('channels.createChannelsMetafields'),
		createMultipleChannelsCurrencyAssignments: op(
			'channels.createMultipleChannelsCurrencyAssignments',
		),
		createSingleChannelCurrencyAssignments: op(
			'channels.createSingleChannelCurrencyAssignments',
		),
		deleteChannelMenus: op('channels.deleteChannelMenus'),
		deleteChannelMetafield: op('channels.deleteChannelMetafield'),
		deleteChannelSite: op('channels.deleteChannelSite'),
		deleteChannelsMetafields: op('channels.deleteChannelsMetafields'),
		deleteCheckoutUrl: op('channels.deleteCheckoutUrl'),
		deleteSingleChannelCurrencyAssignments: op(
			'channels.deleteSingleChannelCurrencyAssignments',
		),
		get: op('channels.get'),
		getAllCurrencyAssignments: op('channels.getAllCurrencyAssignments'),
		getChannelActiveTheme: op('channels.getChannelActiveTheme'),
		getChannelListing: op('channels.getChannelListing'),
		getChannelListings: op('channels.getChannelListings'),
		getChannelMenus: op('channels.getChannelMenus'),
		getChannelMetafield: op('channels.getChannelMetafield'),
		getChannelMetafields: op('channels.getChannelMetafields'),
		getChannelSite: op('channels.getChannelSite'),
		getChannelsMetafields: op('channels.getChannelsMetafields'),
		getSingleChannelCurrencyAssignments: op(
			'channels.getSingleChannelCurrencyAssignments',
		),
		list: op('channels.list'),
		update: op('channels.update'),
		updateChannelListings: op('channels.updateChannelListings'),
		updateChannelMetafield: op('channels.updateChannelMetafield'),
		updateChannelSite: op('channels.updateChannelSite'),
		updateChannelsMetafields: op('channels.updateChannelsMetafields'),
		updateCheckoutUrl: op('channels.updateCheckoutUrl'),
		updateMultipleChannelsCurrencyAssignments: op(
			'channels.updateMultipleChannelsCurrencyAssignments',
		),
		updateSingleChannelCurrencyAssignments: op(
			'channels.updateSingleChannelCurrencyAssignments',
		),
	},
	checkouts: {
		addCheckoutBillingAddress: op('checkouts.addCheckoutBillingAddress'),
		addCheckoutConsignment: op('checkouts.addCheckoutConsignment'),
		addCheckoutCoupon: op('checkouts.addCheckoutCoupon'),
		addCheckoutDiscount: op('checkouts.addCheckoutDiscount'),
		checkoutsFeesByCheckoutIdDelete: op(
			'checkouts.checkoutsFeesByCheckoutIdDelete',
		),
		checkoutsFeesByCheckoutIdPost: op(
			'checkouts.checkoutsFeesByCheckoutIdPost',
		),
		checkoutsFeesByCheckoutIdPut: op('checkouts.checkoutsFeesByCheckoutIdPut'),
		createCheckoutToken: op('checkouts.createCheckoutToken'),
		createOrder: op('checkouts.createOrder'),
		deleteCheckoutConsignment: op('checkouts.deleteCheckoutConsignment'),
		deleteCheckoutCoupon: op('checkouts.deleteCheckoutCoupon'),
		get: op('checkouts.get'),
		getChannelCheckoutSettings: op('checkouts.getChannelCheckoutSettings'),
		getCheckoutSettings: op('checkouts.getCheckoutSettings'),
		putChannelCheckoutSettings: op('checkouts.putChannelCheckoutSettings'),
		update: op('checkouts.update'),
		updateCheckoutBillingAddress: op('checkouts.updateCheckoutBillingAddress'),
		updateCheckoutConsignment: op('checkouts.updateCheckoutConsignment'),
		updateCheckoutSettings: op('checkouts.updateCheckoutSettings'),
	},
	content: {
		createPageWidgets: op('content.createPageWidgets'),
		createPages: op('content.createPages'),
		createPlacement: op('content.createPlacement'),
		createScript: op('content.createScript'),
		createWidget: op('content.createWidget'),
		createWidgetTemplate: op('content.createWidgetTemplate'),
		deletePage: op('content.deletePage'),
		deletePages: op('content.deletePages'),
		deletePlacement: op('content.deletePlacement'),
		deleteScript: op('content.deleteScript'),
		deleteWidget: op('content.deleteWidget'),
		deleteWidgetTemplate: op('content.deleteWidgetTemplate'),
		getContentRegions: op('content.getContentRegions'),
		getPage: op('content.getPage'),
		getPageWidgets: op('content.getPageWidgets'),
		getPages: op('content.getPages'),
		getPlacement: op('content.getPlacement'),
		getPlacements: op('content.getPlacements'),
		getScript: op('content.getScript'),
		getScripts: op('content.getScripts'),
		getWidget: op('content.getWidget'),
		getWidgetTemplate: op('content.getWidgetTemplate'),
		getWidgetTemplates: op('content.getWidgetTemplates'),
		getWidgets: op('content.getWidgets'),
		previewWidget: op('content.previewWidget'),
		updatePage: op('content.updatePage'),
		updatePages: op('content.updatePages'),
		updatePlacement: op('content.updatePlacement'),
		updateScript: op('content.updateScript'),
		updateWidget: op('content.updateWidget'),
		updateWidgetTemplate: op('content.updateWidgetTemplate'),
	},
	countries: {
		get: op('countries.get'),
		getCountriesCount: op('countries.getCountriesCount'),
		getCountryState: op('countries.getCountryState'),
		getCountryStates: op('countries.getCountryStates'),
		getCountryStatesCount: op('countries.getCountryStatesCount'),
		getStates: op('countries.getStates'),
		getStatesCount: op('countries.getStatesCount'),
		list: op('countries.list'),
	},
	coupons: {
		create: op('coupons.create'),
		delete: op('coupons.delete'),
		deleteV2: op('coupons.deleteV2'),
		getCouponsCount: op('coupons.getCouponsCount'),
		list: op('coupons.list'),
		update: op('coupons.update'),
	},
	currencies: {
		create: op('currencies.create'),
		delete: op('currencies.delete'),
		deleteV2: op('currencies.deleteV2'),
		get: op('currencies.get'),
		list: op('currencies.list'),
		update: op('currencies.update'),
	},
	customerGroups: {
		create: op('customerGroups.create'),
		delete: op('customerGroups.delete'),
		get: op('customerGroups.get'),
		getCustomerGroupsCount: op('customerGroups.getCustomerGroupsCount'),
		list: op('customerGroups.list'),
		update: op('customerGroups.update'),
	},
	customers: {
		create: op('customers.create'),
		createCustomerMetafields: op('customers.createCustomerMetafields'),
		createCustomersAddresses: op('customers.createCustomersAddresses'),
		createCustomersAttributes: op('customers.createCustomersAttributes'),
		createCustomersMetafields: op('customers.createCustomersMetafields'),
		createSubscriber: op('customers.createSubscriber'),
		delete: op('customers.delete'),
		deleteCustomerMetafieldsId: op('customers.deleteCustomerMetafieldsId'),
		deleteCustomersAddresses: op('customers.deleteCustomersAddresses'),
		deleteCustomersAttributeValues: op(
			'customers.deleteCustomersAttributeValues',
		),
		deleteCustomersAttributes: op('customers.deleteCustomersAttributes'),
		deleteCustomersMetafields: op('customers.deleteCustomersMetafields'),
		deleteSubscriber: op('customers.deleteSubscriber'),
		deleteSubscribers: op('customers.deleteSubscribers'),
		getAllCustomersMetafields: op('customers.getAllCustomersMetafields'),
		getCustomerConsent: op('customers.getCustomerConsent'),
		getCustomerStoredInstruments: op('customers.getCustomerStoredInstruments'),
		getCustomersAddresses: op('customers.getCustomersAddresses'),
		getCustomersAttributeValues: op('customers.getCustomersAttributeValues'),
		getCustomersAttributes: op('customers.getCustomersAttributes'),
		getCustomersFormFieldValues: op('customers.getCustomersFormFieldValues'),
		getCustomersMetafields: op('customers.getCustomersMetafields'),
		getCustomersSettings: op('customers.getCustomersSettings'),
		getCustomersSettingsChannel: op('customers.getCustomersSettingsChannel'),
		getMetafieldsCustomerId: op('customers.getMetafieldsCustomerId'),
		getSubscriber: op('customers.getSubscriber'),
		getSubscribers: op('customers.getSubscribers'),
		list: op('customers.list'),
		updateBatch: op('customers.updateBatch'),
		updateCustomerConsent: op('customers.updateCustomerConsent'),
		updateCustomerMetafield: op('customers.updateCustomerMetafield'),
		updateCustomersAddresses: op('customers.updateCustomersAddresses'),
		updateCustomersAttributes: op('customers.updateCustomersAttributes'),
		updateCustomersMetafields: op('customers.updateCustomersMetafields'),
		updateCustomersSettings: op('customers.updateCustomersSettings'),
		updateCustomersSettingsChannel: op(
			'customers.updateCustomersSettingsChannel',
		),
		updateSubscriber: op('customers.updateSubscriber'),
		upsertCustomersAttributeValues: op(
			'customers.upsertCustomersAttributeValues',
		),
		validateCustomerCredentials: op('customers.validateCustomerCredentials'),
	},
	giftCertificates: {
		create: op('giftCertificates.create'),
		delete: op('giftCertificates.delete'),
		deleteV2: op('giftCertificates.deleteV2'),
		get: op('giftCertificates.get'),
		list: op('giftCertificates.list'),
		update: op('giftCertificates.update'),
	},
	inventory: {
		createLocationMetafield: op('inventory.createLocationMetafield'),
		createLocations: op('inventory.createLocations'),
		createLocationsMetafields: op('inventory.createLocationsMetafields'),
		deleteLocationMetafield: op('inventory.deleteLocationMetafield'),
		deleteLocations: op('inventory.deleteLocations'),
		deleteLocationsMetafields: op('inventory.deleteLocationsMetafields'),
		getInventoryItems: op('inventory.getInventoryItems'),
		getLocationInventoryItems: op('inventory.getLocationInventoryItems'),
		getLocationMetafield: op('inventory.getLocationMetafield'),
		getLocationMetafields: op('inventory.getLocationMetafields'),
		getLocations: op('inventory.getLocations'),
		getLocationsMetafields: op('inventory.getLocationsMetafields'),
		postRelativeAdjustment: op('inventory.postRelativeAdjustment'),
		putAbsoluteAdjustment: op('inventory.putAbsoluteAdjustment'),
		putLocationInventoryItems: op('inventory.putLocationInventoryItems'),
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
		getAbandonedCartEmailTemplates: op(
			'marketing.getAbandonedCartEmailTemplates',
		),
		getDefaultAbandonedCartEmailTemplate: op(
			'marketing.getDefaultAbandonedCartEmailTemplate',
		),
		getEmailTemplate: op('marketing.getEmailTemplate'),
		getEmailTemplates: op('marketing.getEmailTemplates'),
		updateAbandonedCartEmailTemplate: op(
			'marketing.updateAbandonedCartEmailTemplate',
		),
		updateAbandonedCartEmailTemplateSettings: op(
			'marketing.updateAbandonedCartEmailTemplateSettings',
		),
		updateEmailTemplate: op('marketing.updateEmailTemplate'),
	},
	orderStatuses: {
		getOrderStatusesStatus: op('orderStatuses.getOrderStatusesStatus'),
		list: op('orderStatuses.list'),
	},
	orders: {
		captureOrderPayment: op('orders.captureOrderPayment'),
		create: op('orders.create'),
		createOrderMetafield: op('orders.createOrderMetafield'),
		createOrderRefund: op('orders.createOrderRefund'),
		createOrderRefundQuotes: op('orders.createOrderRefundQuotes'),
		createOrderShipments: op('orders.createOrderShipments'),
		createOrdersMetafields: op('orders.createOrdersMetafields'),
		delete: op('orders.delete'),
		deleteOrderMetafield: op('orders.deleteOrderMetafield'),
		deleteOrderShipment: op('orders.deleteOrderShipment'),
		deleteOrderShipments: op('orders.deleteOrderShipments'),
		deleteOrdersMetafields: op('orders.deleteOrdersMetafields'),
		deletePickup: op('orders.deletePickup'),
		deleteV2: op('orders.deleteV2'),
		get: op('orders.get'),
		getChannelOrderSettings: op('orders.getChannelOrderSettings'),
		getGlobalOrderSettings: op('orders.getGlobalOrderSettings'),
		getOrderConsignmentShippingQuotes: op(
			'orders.getOrderConsignmentShippingQuotes',
		),
		getOrderConsignments: op('orders.getOrderConsignments'),
		getOrderCoupons: op('orders.getOrderCoupons'),
		getOrderFees: op('orders.getOrderFees'),
		getOrderMessages: op('orders.getOrderMessages'),
		getOrderMetafield: op('orders.getOrderMetafield'),
		getOrderMetafields: op('orders.getOrderMetafields'),
		getOrderProduct: op('orders.getOrderProduct'),
		getOrderProducts: op('orders.getOrderProducts'),
		getOrderRefund: op('orders.getOrderRefund'),
		getOrderRefundById: op('orders.getOrderRefundById'),
		getOrderRefunds: op('orders.getOrderRefunds'),
		getOrderShipment: op('orders.getOrderShipment'),
		getOrderShipments: op('orders.getOrderShipments'),
		getOrderShipmentsCount: op('orders.getOrderShipmentsCount'),
		getOrderShippingAddress: op('orders.getOrderShippingAddress'),
		getOrderShippingAddressShippingQuotes: op(
			'orders.getOrderShippingAddressShippingQuotes',
		),
		getOrderShippingAddresses: op('orders.getOrderShippingAddresses'),
		getOrderTaxes: op('orders.getOrderTaxes'),
		getOrderTransactions: op('orders.getOrderTransactions'),
		getOrdersCount: op('orders.getOrdersCount'),
		getOrdersMetafields: op('orders.getOrdersMetafields'),
		getOrdersRefunds: op('orders.getOrdersRefunds'),
		getPickup: op('orders.getPickup'),
		list: op('orders.list'),
		postPickup: op('orders.postPickup'),
		putPickup: op('orders.putPickup'),
		update: op('orders.update'),
		updateChannelOrderSettings: op('orders.updateChannelOrderSettings'),
		updateGlobalOrderSettings: op('orders.updateGlobalOrderSettings'),
		updateOrderMetafield: op('orders.updateOrderMetafield'),
		updateOrderShipment: op('orders.updateOrderShipment'),
		updateOrderShippingAddress: op('orders.updateOrderShippingAddress'),
		updateOrdersMetafields: op('orders.updateOrdersMetafields'),
		voidOrderPayment: op('orders.voidOrderPayment'),
	},
	payments: {
		createPaymentAccessToken: op('payments.createPaymentAccessToken'),
		getPaymentMethods: op('payments.getPaymentMethods'),
	},
	pickup: {
		deletePickupMethods: op('pickup.deletePickupMethods'),
		getPickupMethods: op('pickup.getPickupMethods'),
		postPickupMethods: op('pickup.postPickupMethods'),
		postPickupOptions: op('pickup.postPickupOptions'),
		putPickupMethods: op('pickup.putPickupMethods'),
	},
	pricelists: {
		create: op('pricelists.create'),
		createPriceListAssignments: op('pricelists.createPriceListAssignments'),
		createPriceListRecords: op('pricelists.createPriceListRecords'),
		createPriceListsRecords: op('pricelists.createPriceListsRecords'),
		delete: op('pricelists.delete'),
		deletePriceListAssignments: op('pricelists.deletePriceListAssignments'),
		deletePriceListRecord: op('pricelists.deletePriceListRecord'),
		deletePriceListRecords: op('pricelists.deletePriceListRecords'),
		deleteV3: op('pricelists.deleteV3'),
		get: op('pricelists.get'),
		getListOfPriceListAssignments: op(
			'pricelists.getListOfPriceListAssignments',
		),
		getPriceListRecord: op('pricelists.getPriceListRecord'),
		getPriceListRecords: op('pricelists.getPriceListRecords'),
		getPriceListRecordsByVariantId: op(
			'pricelists.getPriceListRecordsByVariantId',
		),
		list: op('pricelists.list'),
		setPriceListRecord: op('pricelists.setPriceListRecord'),
		update: op('pricelists.update'),
		upsertPriceListAssignment: op('pricelists.upsertPriceListAssignment'),
		upsertPriceListRecords: op('pricelists.upsertPriceListRecords'),
		upsertPriceListsRecords: op('pricelists.upsertPriceListsRecords'),
	},
	products: {
		create: op('products.create'),
		createBulkPricingRule: op('products.createBulkPricingRule'),
		createProductComplexRule: op('products.createProductComplexRule'),
		createProductCustomField: op('products.createProductCustomField'),
		createProductImage: op('products.createProductImage'),
		createProductMetafield: op('products.createProductMetafield'),
		createProductModifier: op('products.createProductModifier'),
		createProductModifierImage: op('products.createProductModifierImage'),
		createProductModifierValue: op('products.createProductModifierValue'),
		createProductReview: op('products.createProductReview'),
		createProductVariant: op('products.createProductVariant'),
		createProductVariantImage: op('products.createProductVariantImage'),
		createProductVariantMetafield: op('products.createProductVariantMetafield'),
		createProductVariantOption: op('products.createProductVariantOption'),
		createProductVariantOptionValue: op(
			'products.createProductVariantOptionValue',
		),
		createProductVideo: op('products.createProductVideo'),
		createProductsCategoryAssignments: op(
			'products.createProductsCategoryAssignments',
		),
		createProductsChannelAssignments: op(
			'products.createProductsChannelAssignments',
		),
		createProductsMetafields: op('products.createProductsMetafields'),
		delete: op('products.delete'),
		deleteBulkPricingRule: op('products.deleteBulkPricingRule'),
		deleteProductComplexRule: op('products.deleteProductComplexRule'),
		deleteProductCustomField: op('products.deleteProductCustomField'),
		deleteProductImage: op('products.deleteProductImage'),
		deleteProductMetafield: op('products.deleteProductMetafield'),
		deleteProductModifier: op('products.deleteProductModifier'),
		deleteProductModifierValue: op('products.deleteProductModifierValue'),
		deleteProductReview: op('products.deleteProductReview'),
		deleteProductVariant: op('products.deleteProductVariant'),
		deleteProductVariantMetafield: op('products.deleteProductVariantMetafield'),
		deleteProductVariantOption: op('products.deleteProductVariantOption'),
		deleteProductVariantOptionValue: op(
			'products.deleteProductVariantOptionValue',
		),
		deleteProductVideo: op('products.deleteProductVideo'),
		deleteProductsCategoryAssignments: op(
			'products.deleteProductsCategoryAssignments',
		),
		deleteProductsChannelAssignments: op(
			'products.deleteProductsChannelAssignments',
		),
		deleteProductsMetafields: op('products.deleteProductsMetafields'),
		deleteV3: op('products.deleteV3'),
		get: op('products.get'),
		getAllBulkPricingRules: op('products.getAllBulkPricingRules'),
		getBulkPricingRule: op('products.getBulkPricingRule'),
		getProductComplexRule: op('products.getProductComplexRule'),
		getProductComplexRules: op('products.getProductComplexRules'),
		getProductCustomField: op('products.getProductCustomField'),
		getProductCustomFields: op('products.getProductCustomFields'),
		getProductImage: op('products.getProductImage'),
		getProductImages: op('products.getProductImages'),
		getProductMetafield: op('products.getProductMetafield'),
		getProductMetafields: op('products.getProductMetafields'),
		getProductModifier: op('products.getProductModifier'),
		getProductModifierValue: op('products.getProductModifierValue'),
		getProductModifierValues: op('products.getProductModifierValues'),
		getProductModifiers: op('products.getProductModifiers'),
		getProductReview: op('products.getProductReview'),
		getProductReviews: op('products.getProductReviews'),
		getProductVariant: op('products.getProductVariant'),
		getProductVariantMetafield: op('products.getProductVariantMetafield'),
		getProductVariantMetafields: op('products.getProductVariantMetafields'),
		getProductVariantOption: op('products.getProductVariantOption'),
		getProductVariantOptionValue: op('products.getProductVariantOptionValue'),
		getProductVariantOptionValues: op('products.getProductVariantOptionValues'),
		getProductVariantOptions: op('products.getProductVariantOptions'),
		getProductVariants: op('products.getProductVariants'),
		getProductVideo: op('products.getProductVideo'),
		getProductVideos: op('products.getProductVideos'),
		getProductsCategoryAssignments: op(
			'products.getProductsCategoryAssignments',
		),
		getProductsChannelAssignments: op('products.getProductsChannelAssignments'),
		getProductsMetafields: op('products.getProductsMetafields'),
		list: op('products.list'),
		update: op('products.update'),
		updateBatch: op('products.updateBatch'),
		updateBulkPricingRule: op('products.updateBulkPricingRule'),
		updateProductComplexRule: op('products.updateProductComplexRule'),
		updateProductCustomField: op('products.updateProductCustomField'),
		updateProductImage: op('products.updateProductImage'),
		updateProductMetafield: op('products.updateProductMetafield'),
		updateProductModifier: op('products.updateProductModifier'),
		updateProductModifierValue: op('products.updateProductModifierValue'),
		updateProductReview: op('products.updateProductReview'),
		updateProductVariant: op('products.updateProductVariant'),
		updateProductVariantMetafield: op('products.updateProductVariantMetafield'),
		updateProductVariantOption: op('products.updateProductVariantOption'),
		updateProductVariantOptionValue: op(
			'products.updateProductVariantOptionValue',
		),
		updateProductVideo: op('products.updateProductVideo'),
		updateProductsMetafields: op('products.updateProductsMetafields'),
	},
	promotions: {
		archivePromotions: op('promotions.archivePromotions'),
		create: op('promotions.create'),
		createPromotionCode: op('promotions.createPromotionCode'),
		delete: op('promotions.delete'),
		deleteCouponCode: op('promotions.deleteCouponCode'),
		deleteCouponCodeByCode: op('promotions.deleteCouponCodeByCode'),
		deleteCouponCodes: op('promotions.deleteCouponCodes'),
		deleteV3: op('promotions.deleteV3'),
		generatePromotionCodesBatch: op('promotions.generatePromotionCodesBatch'),
		get: op('promotions.get'),
		getCouponCodeByCode: op('promotions.getCouponCodeByCode'),
		getGlobalPromotionSettings: op('promotions.getGlobalPromotionSettings'),
		getLatestPromotionTask: op('promotions.getLatestPromotionTask'),
		getPromotionCodes: op('promotions.getPromotionCodes'),
		importPromotionCodes: op('promotions.importPromotionCodes'),
		list: op('promotions.list'),
		reschedulePromotionCodes: op('promotions.reschedulePromotionCodes'),
		unarchivePromotions: op('promotions.unarchivePromotions'),
		update: op('promotions.update'),
		updateGlobalPromotionSettings: op(
			'promotions.updateGlobalPromotionSettings',
		),
	},
	redirects: {
		create: op('redirects.create'),
		delete: op('redirects.delete'),
		update: op('redirects.update'),
	},
	segments: {
		deleteShopperProfile: op('segments.deleteShopperProfile'),
		deleteStoreSegment: op('segments.deleteStoreSegment'),
		getPaginatedSegmentsList: op('segments.getPaginatedSegmentsList'),
		getSegmentProfiles: op('segments.getSegmentProfiles'),
		postShopperProfile: op('segments.postShopperProfile'),
		putSegmentObjects: op('segments.putSegmentObjects'),
		segmentsPostRequest: op('segments.segmentsPostRequest'),
	},
	settings: {
		createSettingsFaviconImage: op('settings.createSettingsFaviconImage'),
		createSettingsLogoImage: op('settings.createSettingsLogoImage'),
		getAnalyticsProvider: op('settings.getAnalyticsProvider'),
		getAnalyticsProviders: op('settings.getAnalyticsProviders'),
		getSettingsAvailableFilters: op('settings.getSettingsAvailableFilters'),
		getSettingsCatalog: op('settings.getSettingsCatalog'),
		getSettingsEmailStatuses: op('settings.getSettingsEmailStatuses'),
		getSettingsEnabledSearchFilters: op(
			'settings.getSettingsEnabledSearchFilters',
		),
		getSettingsFiltersContexts: op('settings.getSettingsFiltersContexts'),
		getSettingsInventory: op('settings.getSettingsInventory'),
		getSettingsInventoryNotifications: op(
			'settings.getSettingsInventoryNotifications',
		),
		getSettingsLocale: op('settings.getSettingsLocale'),
		getSettingsLogo: op('settings.getSettingsLogo'),
		getSettingsMeasurementUnits: op('settings.getSettingsMeasurementUnits'),
		getSettingsRobotsTxt: op('settings.getSettingsRobotsTxt'),
		getSettingsStoreProfile: op('settings.getSettingsStoreProfile'),
		getSettingsStorefrontCategory: op('settings.getSettingsStorefrontCategory'),
		getSettingsStorefrontProduct: op('settings.getSettingsStorefrontProduct'),
		getSettingsStorefrontSearch: op('settings.getSettingsStorefrontSearch'),
		getSettingsStorefrontSecurity: op('settings.getSettingsStorefrontSecurity'),
		getSettingsStorefrontSeo: op('settings.getSettingsStorefrontSeo'),
		getSettingsStorefrontStatus: op('settings.getSettingsStorefrontStatus'),
		updateAnalyticsProvider: op('settings.updateAnalyticsProvider'),
		updateSettingsCatalog: op('settings.updateSettingsCatalog'),
		updateSettingsEmailStatuses: op('settings.updateSettingsEmailStatuses'),
		updateSettingsEnabledSearchFilters: op(
			'settings.updateSettingsEnabledSearchFilters',
		),
		updateSettingsInventory: op('settings.updateSettingsInventory'),
		updateSettingsInventoryNotifications: op(
			'settings.updateSettingsInventoryNotifications',
		),
		updateSettingsLocale: op('settings.updateSettingsLocale'),
		updateSettingsLogo: op('settings.updateSettingsLogo'),
		updateSettingsMeasurementUnits: op(
			'settings.updateSettingsMeasurementUnits',
		),
		updateSettingsRobotsTxt: op('settings.updateSettingsRobotsTxt'),
		updateSettingsStoreProfile: op('settings.updateSettingsStoreProfile'),
		updateSettingsStorefrontCategory: op(
			'settings.updateSettingsStorefrontCategory',
		),
		updateSettingsStorefrontProduct: op(
			'settings.updateSettingsStorefrontProduct',
		),
		updateSettingsStorefrontSearch: op(
			'settings.updateSettingsStorefrontSearch',
		),
		updateSettingsStorefrontSecurity: op(
			'settings.updateSettingsStorefrontSecurity',
		),
		updateSettingsStorefrontSeo: op('settings.updateSettingsStorefrontSeo'),
		updateSettingsStorefrontStatus: op(
			'settings.updateSettingsStorefrontStatus',
		),
		upsertSettingsFiltersContexts: op('settings.upsertSettingsFiltersContexts'),
	},
	shipping: {
		createCarrierConnection: op('shipping.createCarrierConnection'),
		createShippingMethod: op('shipping.createShippingMethod'),
		createShippingZones: op('shipping.createShippingZones'),
		deleteCarrierConnection: op('shipping.deleteCarrierConnection'),
		deleteCustomsInformation: op('shipping.deleteCustomsInformation'),
		deleteShippingMethod: op('shipping.deleteShippingMethod'),
		deleteShippingZone: op('shipping.deleteShippingZone'),
		getChannelShippingSettings: op('shipping.getChannelShippingSettings'),
		getCustomsInformation: op('shipping.getCustomsInformation'),
		getShippingMethod: op('shipping.getShippingMethod'),
		getShippingSettings: op('shipping.getShippingSettings'),
		getShippingZone: op('shipping.getShippingZone'),
		getShippingZoneMethods: op('shipping.getShippingZoneMethods'),
		getShippingZones: op('shipping.getShippingZones'),
		updateCarrierConnection: op('shipping.updateCarrierConnection'),
		updateChannelShippingSettings: op('shipping.updateChannelShippingSettings'),
		updateCustomsInformation: op('shipping.updateCustomsInformation'),
		updateShippingMethod: op('shipping.updateShippingMethod'),
		updateShippingSettings: op('shipping.updateShippingSettings'),
		updateShippingZone: op('shipping.updateShippingZone'),
	},
	shopperProfiles: {
		deleteStoreShopperProfile: op('shopperProfiles.deleteStoreShopperProfile'),
		getListShopperProfile: op('shopperProfiles.getListShopperProfile'),
		getShopperList: op('shopperProfiles.getShopperList'),
		shopperProfilesRequest: op('shopperProfiles.shopperProfilesRequest'),
	},
	sites: {
		create: op('sites.create'),
		createSiteRoute: op('sites.createSiteRoute'),
		delete: op('sites.delete'),
		deleteSiteRoute: op('sites.deleteSiteRoute'),
		get: op('sites.get'),
		getSiteCertificate: op('sites.getSiteCertificate'),
		getSiteRoute: op('sites.getSiteRoute'),
		getSiteRoutes: op('sites.getSiteRoutes'),
		getSitesCertificates: op('sites.getSitesCertificates'),
		list: op('sites.list'),
		update: op('sites.update'),
		updateSiteRoute: op('sites.updateSiteRoute'),
		updateSiteRoutes: op('sites.updateSiteRoutes'),
		upsertSiteCertificate: op('sites.upsertSiteCertificate'),
	},
	store: {
		createStoresMetafields: op('store.createStoresMetafields'),
		deleteStoreMetafield: op('store.deleteStoreMetafield'),
		deleteStoreMetafields: op('store.deleteStoreMetafields'),
		getStoreInformation: op('store.getStoreInformation'),
		getStoreMetafield: op('store.getStoreMetafield'),
		getStoreMetafields: op('store.getStoreMetafields'),
		getStoreStaffActionLogs: op('store.getStoreStaffActionLogs'),
		getStoreSystemLogs: op('store.getStoreSystemLogs'),
		updateStoreMetafield: op('store.updateStoreMetafield'),
		updateStoreMetafields: op('store.updateStoreMetafields'),
	},
	storefront: {
		createRedirectExportJob: op('storefront.createRedirectExportJob'),
		createRedirectImportJob: op('storefront.createRedirectImportJob'),
		deleteCustomTemplateAssociations: op(
			'storefront.deleteCustomTemplateAssociations',
		),
		deleteRedirects: op('storefront.deleteRedirects'),
		getCustomTemplateAssociations: op(
			'storefront.getCustomTemplateAssociations',
		),
		getRedirectExportDownload: op('storefront.getRedirectExportDownload'),
		getRedirectExportEvents: op('storefront.getRedirectExportEvents'),
		getRedirectImportEvents: op('storefront.getRedirectImportEvents'),
		getRedirectImportExportJobs: op('storefront.getRedirectImportExportJobs'),
		getRedirects: op('storefront.getRedirects'),
		upsertCustomTemplateAssociations: op(
			'storefront.upsertCustomTemplateAssociations',
		),
		upsertRedirects: op('storefront.upsertRedirects'),
	},
	storefrontTokens: {
		createPrivateToken: op('storefrontTokens.createPrivateToken'),
		createToken: op('storefrontTokens.createToken'),
		createTokenWithCustomerImpersonation: op(
			'storefrontTokens.createTokenWithCustomerImpersonation',
		),
		listCustomerImpersonationTokens: op(
			'storefrontTokens.listCustomerImpersonationTokens',
		),
		listPrivateTokens: op('storefrontTokens.listPrivateTokens'),
		listTokens: op('storefrontTokens.listTokens'),
		revokeAllCustomerImpersonationTokens: op(
			'storefrontTokens.revokeAllCustomerImpersonationTokens',
		),
		revokeAllPrivateTokens: op('storefrontTokens.revokeAllPrivateTokens'),
		revokeAllTokens: op('storefrontTokens.revokeAllTokens'),
		revokeCustomerImpersonationTokenByJti: op(
			'storefrontTokens.revokeCustomerImpersonationTokenByJti',
		),
		revokePrivateTokenByJti: op('storefrontTokens.revokePrivateTokenByJti'),
		revokeToken: op('storefrontTokens.revokeToken'),
		revokeTokenByJti: op('storefrontTokens.revokeTokenByJti'),
	},
	summary: {
		getCatalogSummary: op('summary.getCatalogSummary'),
	},
	tax: {
		createTaxProperties: op('tax.createTaxProperties'),
		createTaxRates: op('tax.createTaxRates'),
		createTaxZones: op('tax.createTaxZones'),
		deleteProductTaxProperties: op('tax.deleteProductTaxProperties'),
		deleteTaxCustomers: op('tax.deleteTaxCustomers'),
		deleteTaxProperties: op('tax.deleteTaxProperties'),
		deleteTaxRates: op('tax.deleteTaxRates'),
		deleteTaxZones: op('tax.deleteTaxZones'),
		getProductsTaxProperties: op('tax.getProductsTaxProperties'),
		getTaxCustomers: op('tax.getTaxCustomers'),
		getTaxProperties: op('tax.getTaxProperties'),
		getTaxRates: op('tax.getTaxRates'),
		getTaxSettings: op('tax.getTaxSettings'),
		getTaxZones: op('tax.getTaxZones'),
		taxClassBatchDelete: op('tax.taxClassBatchDelete'),
		taxClassBatchPost: op('tax.taxClassBatchPost'),
		taxClassBatchPut: op('tax.taxClassBatchPut'),
		updateProductTaxProperties: op('tax.updateProductTaxProperties'),
		updateTaxCustomers: op('tax.updateTaxCustomers'),
		updateTaxProperties: op('tax.updateTaxProperties'),
		updateTaxRates: op('tax.updateTaxRates'),
		updateTaxSettings: op('tax.updateTaxSettings'),
		updateTaxZones: op('tax.updateTaxZones'),
		zoneCheck: op('tax.zoneCheck'),
	},
	taxClasses: {
		getTaxClass: op('taxClasses.getTaxClass'),
		list: op('taxClasses.list'),
	},
	themes: {
		activateStoreTheme: op('themes.activateStoreTheme'),
		deleteStoreTheme: op('themes.deleteStoreTheme'),
		downloadStoreTheme: op('themes.downloadStoreTheme'),
		getStoreTheme: op('themes.getStoreTheme'),
		getStoreThemeJob: op('themes.getStoreThemeJob'),
		getStoreThemes: op('themes.getStoreThemes'),
		getThemeConfiguration: op('themes.getThemeConfiguration'),
		getThemeCustomTemplates: op('themes.getThemeCustomTemplates'),
		uploadStoreTheme: op('themes.uploadStoreTheme'),
		validateThemeConfiguration: op('themes.validateThemeConfiguration'),
	},
	time: {
		getSystemTimestamp: op('time.getSystemTimestamp'),
	},
	trees: {
		createCategories: op('trees.createCategories'),
		deleteCategoryTrees: op('trees.deleteCategoryTrees'),
		deleteTreeCategories: op('trees.deleteTreeCategories'),
		getAllCategories: op('trees.getAllCategories'),
		getCategoryTree: op('trees.getCategoryTree'),
		getCategoryTrees: op('trees.getCategoryTrees'),
		updateCategories: op('trees.updateCategories'),
		upsertCategoryTrees: op('trees.upsertCategoryTrees'),
	},
	variants: {
		createVariantsMetafields: op('variants.createVariantsMetafields'),
		deleteVariantsMetafields: op('variants.deleteVariantsMetafields'),
		getVariantsMetafields: op('variants.getVariantsMetafields'),
		list: op('variants.list'),
		updateVariantsBatch: op('variants.updateVariantsBatch'),
		updateVariantsMetafields: op('variants.updateVariantsMetafields'),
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
		addWishlistItem: op('wishlists.addWishlistItem'),
		create: op('wishlists.create'),
		delete: op('wishlists.delete'),
		deleteWishlistItem: op('wishlists.deleteWishlistItem'),
		get: op('wishlists.get'),
		list: op('wishlists.list'),
		update: op('wishlists.update'),
	},
} as const;

export const bigcommerceEndpointSchemas = {
	'abandonedCarts.get': bigcommerceSchemaEntry('abandonedCarts.get'),
	'abandonedCarts.getChannelAbandonedCartSettings': bigcommerceSchemaEntry(
		'abandonedCarts.getChannelAbandonedCartSettings',
	),
	'abandonedCarts.getGlobalAbandonedCartSettings': bigcommerceSchemaEntry(
		'abandonedCarts.getGlobalAbandonedCartSettings',
	),
	'abandonedCarts.updateChannelAbandonedCartSettings': bigcommerceSchemaEntry(
		'abandonedCarts.updateChannelAbandonedCartSettings',
	),
	'abandonedCarts.updateGlobalAbandonedCartSettings': bigcommerceSchemaEntry(
		'abandonedCarts.updateGlobalAbandonedCartSettings',
	),
	'banners.create': bigcommerceSchemaEntry('banners.create'),
	'banners.delete': bigcommerceSchemaEntry('banners.delete'),
	'banners.deleteV2': bigcommerceSchemaEntry('banners.deleteV2'),
	'banners.get': bigcommerceSchemaEntry('banners.get'),
	'banners.getBannersCount': bigcommerceSchemaEntry('banners.getBannersCount'),
	'banners.list': bigcommerceSchemaEntry('banners.list'),
	'banners.update': bigcommerceSchemaEntry('banners.update'),
	'blog.createBlogPosts': bigcommerceSchemaEntry('blog.createBlogPosts'),
	'blog.deleteBlogPost': bigcommerceSchemaEntry('blog.deleteBlogPost'),
	'blog.deleteBlogPosts': bigcommerceSchemaEntry('blog.deleteBlogPosts'),
	'blog.getBlogPost': bigcommerceSchemaEntry('blog.getBlogPost'),
	'blog.getBlogPosts': bigcommerceSchemaEntry('blog.getBlogPosts'),
	'blog.getBlogPostsCount': bigcommerceSchemaEntry('blog.getBlogPostsCount'),
	'blog.getBlogTags': bigcommerceSchemaEntry('blog.getBlogTags'),
	'blog.updateBlogPost': bigcommerceSchemaEntry('blog.updateBlogPost'),
	'brands.create': bigcommerceSchemaEntry('brands.create'),
	'brands.createBrandImage': bigcommerceSchemaEntry('brands.createBrandImage'),
	'brands.createBrandMetafield': bigcommerceSchemaEntry(
		'brands.createBrandMetafield',
	),
	'brands.createBrandsMetafields': bigcommerceSchemaEntry(
		'brands.createBrandsMetafields',
	),
	'brands.delete': bigcommerceSchemaEntry('brands.delete'),
	'brands.deleteBrandImage': bigcommerceSchemaEntry('brands.deleteBrandImage'),
	'brands.deleteBrandMetafield': bigcommerceSchemaEntry(
		'brands.deleteBrandMetafield',
	),
	'brands.deleteBrandsMetafields': bigcommerceSchemaEntry(
		'brands.deleteBrandsMetafields',
	),
	'brands.deleteV3': bigcommerceSchemaEntry('brands.deleteV3'),
	'brands.get': bigcommerceSchemaEntry('brands.get'),
	'brands.getBrandMetafield': bigcommerceSchemaEntry(
		'brands.getBrandMetafield',
	),
	'brands.getBrandMetafields': bigcommerceSchemaEntry(
		'brands.getBrandMetafields',
	),
	'brands.getBrandsMetafields': bigcommerceSchemaEntry(
		'brands.getBrandsMetafields',
	),
	'brands.list': bigcommerceSchemaEntry('brands.list'),
	'brands.update': bigcommerceSchemaEntry('brands.update'),
	'brands.updateBrandMetafield': bigcommerceSchemaEntry(
		'brands.updateBrandMetafield',
	),
	'brands.updateBrandsMetafields': bigcommerceSchemaEntry(
		'brands.updateBrandsMetafields',
	),
	'carts.addCartLineItems': bigcommerceSchemaEntry('carts.addCartLineItems'),
	'carts.create': bigcommerceSchemaEntry('carts.create'),
	'carts.createCartMetafield': bigcommerceSchemaEntry(
		'carts.createCartMetafield',
	),
	'carts.createCartRedirectURL': bigcommerceSchemaEntry(
		'carts.createCartRedirectURL',
	),
	'carts.createCartsMetafields': bigcommerceSchemaEntry(
		'carts.createCartsMetafields',
	),
	'carts.delete': bigcommerceSchemaEntry('carts.delete'),
	'carts.deleteCartLineItem': bigcommerceSchemaEntry(
		'carts.deleteCartLineItem',
	),
	'carts.deleteCartMetafield': bigcommerceSchemaEntry(
		'carts.deleteCartMetafield',
	),
	'carts.deleteCartsMetafields': bigcommerceSchemaEntry(
		'carts.deleteCartsMetafields',
	),
	'carts.get': bigcommerceSchemaEntry('carts.get'),
	'carts.getCartMetafield': bigcommerceSchemaEntry('carts.getCartMetafield'),
	'carts.getCartMetafields': bigcommerceSchemaEntry('carts.getCartMetafields'),
	'carts.getCartsMetafields': bigcommerceSchemaEntry(
		'carts.getCartsMetafields',
	),
	'carts.getChannelCartSettings': bigcommerceSchemaEntry(
		'carts.getChannelCartSettings',
	),
	'carts.getGlobalCartSettings': bigcommerceSchemaEntry(
		'carts.getGlobalCartSettings',
	),
	'carts.update': bigcommerceSchemaEntry('carts.update'),
	'carts.updateCartLineItem': bigcommerceSchemaEntry(
		'carts.updateCartLineItem',
	),
	'carts.updateCartMetafield': bigcommerceSchemaEntry(
		'carts.updateCartMetafield',
	),
	'carts.updateCartsMetafields': bigcommerceSchemaEntry(
		'carts.updateCartsMetafields',
	),
	'carts.updateChannelCartSettings': bigcommerceSchemaEntry(
		'carts.updateChannelCartSettings',
	),
	'carts.updateGlobalCartSettings': bigcommerceSchemaEntry(
		'carts.updateGlobalCartSettings',
	),
	'categories.createCategoriesMetafields': bigcommerceSchemaEntry(
		'categories.createCategoriesMetafields',
	),
	'categories.createCategoryImage': bigcommerceSchemaEntry(
		'categories.createCategoryImage',
	),
	'categories.createCategoryMetafield': bigcommerceSchemaEntry(
		'categories.createCategoryMetafield',
	),
	'categories.deleteCategoriesMetafields': bigcommerceSchemaEntry(
		'categories.deleteCategoriesMetafields',
	),
	'categories.deleteCategoryImage': bigcommerceSchemaEntry(
		'categories.deleteCategoryImage',
	),
	'categories.deleteCategoryMetafield': bigcommerceSchemaEntry(
		'categories.deleteCategoryMetafield',
	),
	'categories.getCategoriesMetafields': bigcommerceSchemaEntry(
		'categories.getCategoriesMetafields',
	),
	'categories.getCategoryMetafield': bigcommerceSchemaEntry(
		'categories.getCategoryMetafield',
	),
	'categories.getCategoryMetafields': bigcommerceSchemaEntry(
		'categories.getCategoryMetafields',
	),
	'categories.getCategorySortOrders': bigcommerceSchemaEntry(
		'categories.getCategorySortOrders',
	),
	'categories.updateCategoriesMetafields': bigcommerceSchemaEntry(
		'categories.updateCategoriesMetafields',
	),
	'categories.updateCategoryMetafield': bigcommerceSchemaEntry(
		'categories.updateCategoryMetafield',
	),
	'categories.updateCategorySortOrders': bigcommerceSchemaEntry(
		'categories.updateCategorySortOrders',
	),
	'channels.create': bigcommerceSchemaEntry('channels.create'),
	'channels.createChannelListings': bigcommerceSchemaEntry(
		'channels.createChannelListings',
	),
	'channels.createChannelMenus': bigcommerceSchemaEntry(
		'channels.createChannelMenus',
	),
	'channels.createChannelMetafield': bigcommerceSchemaEntry(
		'channels.createChannelMetafield',
	),
	'channels.createChannelSite': bigcommerceSchemaEntry(
		'channels.createChannelSite',
	),
	'channels.createChannelsMetafields': bigcommerceSchemaEntry(
		'channels.createChannelsMetafields',
	),
	'channels.createMultipleChannelsCurrencyAssignments': bigcommerceSchemaEntry(
		'channels.createMultipleChannelsCurrencyAssignments',
	),
	'channels.createSingleChannelCurrencyAssignments': bigcommerceSchemaEntry(
		'channels.createSingleChannelCurrencyAssignments',
	),
	'channels.deleteChannelMenus': bigcommerceSchemaEntry(
		'channels.deleteChannelMenus',
	),
	'channels.deleteChannelMetafield': bigcommerceSchemaEntry(
		'channels.deleteChannelMetafield',
	),
	'channels.deleteChannelSite': bigcommerceSchemaEntry(
		'channels.deleteChannelSite',
	),
	'channels.deleteChannelsMetafields': bigcommerceSchemaEntry(
		'channels.deleteChannelsMetafields',
	),
	'channels.deleteCheckoutUrl': bigcommerceSchemaEntry(
		'channels.deleteCheckoutUrl',
	),
	'channels.deleteSingleChannelCurrencyAssignments': bigcommerceSchemaEntry(
		'channels.deleteSingleChannelCurrencyAssignments',
	),
	'channels.get': bigcommerceSchemaEntry('channels.get'),
	'channels.getAllCurrencyAssignments': bigcommerceSchemaEntry(
		'channels.getAllCurrencyAssignments',
	),
	'channels.getChannelActiveTheme': bigcommerceSchemaEntry(
		'channels.getChannelActiveTheme',
	),
	'channels.getChannelListing': bigcommerceSchemaEntry(
		'channels.getChannelListing',
	),
	'channels.getChannelListings': bigcommerceSchemaEntry(
		'channels.getChannelListings',
	),
	'channels.getChannelMenus': bigcommerceSchemaEntry(
		'channels.getChannelMenus',
	),
	'channels.getChannelMetafield': bigcommerceSchemaEntry(
		'channels.getChannelMetafield',
	),
	'channels.getChannelMetafields': bigcommerceSchemaEntry(
		'channels.getChannelMetafields',
	),
	'channels.getChannelSite': bigcommerceSchemaEntry('channels.getChannelSite'),
	'channels.getChannelsMetafields': bigcommerceSchemaEntry(
		'channels.getChannelsMetafields',
	),
	'channels.getSingleChannelCurrencyAssignments': bigcommerceSchemaEntry(
		'channels.getSingleChannelCurrencyAssignments',
	),
	'channels.list': bigcommerceSchemaEntry('channels.list'),
	'channels.update': bigcommerceSchemaEntry('channels.update'),
	'channels.updateChannelListings': bigcommerceSchemaEntry(
		'channels.updateChannelListings',
	),
	'channels.updateChannelMetafield': bigcommerceSchemaEntry(
		'channels.updateChannelMetafield',
	),
	'channels.updateChannelSite': bigcommerceSchemaEntry(
		'channels.updateChannelSite',
	),
	'channels.updateChannelsMetafields': bigcommerceSchemaEntry(
		'channels.updateChannelsMetafields',
	),
	'channels.updateCheckoutUrl': bigcommerceSchemaEntry(
		'channels.updateCheckoutUrl',
	),
	'channels.updateMultipleChannelsCurrencyAssignments': bigcommerceSchemaEntry(
		'channels.updateMultipleChannelsCurrencyAssignments',
	),
	'channels.updateSingleChannelCurrencyAssignments': bigcommerceSchemaEntry(
		'channels.updateSingleChannelCurrencyAssignments',
	),
	'checkouts.addCheckoutBillingAddress': bigcommerceSchemaEntry(
		'checkouts.addCheckoutBillingAddress',
	),
	'checkouts.addCheckoutConsignment': bigcommerceSchemaEntry(
		'checkouts.addCheckoutConsignment',
	),
	'checkouts.addCheckoutCoupon': bigcommerceSchemaEntry(
		'checkouts.addCheckoutCoupon',
	),
	'checkouts.addCheckoutDiscount': bigcommerceSchemaEntry(
		'checkouts.addCheckoutDiscount',
	),
	'checkouts.checkoutsFeesByCheckoutIdDelete': bigcommerceSchemaEntry(
		'checkouts.checkoutsFeesByCheckoutIdDelete',
	),
	'checkouts.checkoutsFeesByCheckoutIdPost': bigcommerceSchemaEntry(
		'checkouts.checkoutsFeesByCheckoutIdPost',
	),
	'checkouts.checkoutsFeesByCheckoutIdPut': bigcommerceSchemaEntry(
		'checkouts.checkoutsFeesByCheckoutIdPut',
	),
	'checkouts.createCheckoutToken': bigcommerceSchemaEntry(
		'checkouts.createCheckoutToken',
	),
	'checkouts.createOrder': bigcommerceSchemaEntry('checkouts.createOrder'),
	'checkouts.deleteCheckoutConsignment': bigcommerceSchemaEntry(
		'checkouts.deleteCheckoutConsignment',
	),
	'checkouts.deleteCheckoutCoupon': bigcommerceSchemaEntry(
		'checkouts.deleteCheckoutCoupon',
	),
	'checkouts.get': bigcommerceSchemaEntry('checkouts.get'),
	'checkouts.getChannelCheckoutSettings': bigcommerceSchemaEntry(
		'checkouts.getChannelCheckoutSettings',
	),
	'checkouts.getCheckoutSettings': bigcommerceSchemaEntry(
		'checkouts.getCheckoutSettings',
	),
	'checkouts.putChannelCheckoutSettings': bigcommerceSchemaEntry(
		'checkouts.putChannelCheckoutSettings',
	),
	'checkouts.update': bigcommerceSchemaEntry('checkouts.update'),
	'checkouts.updateCheckoutBillingAddress': bigcommerceSchemaEntry(
		'checkouts.updateCheckoutBillingAddress',
	),
	'checkouts.updateCheckoutConsignment': bigcommerceSchemaEntry(
		'checkouts.updateCheckoutConsignment',
	),
	'checkouts.updateCheckoutSettings': bigcommerceSchemaEntry(
		'checkouts.updateCheckoutSettings',
	),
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
	'content.deletePages': bigcommerceSchemaEntry('content.deletePages'),
	'content.deletePlacement': bigcommerceSchemaEntry('content.deletePlacement'),
	'content.deleteScript': bigcommerceSchemaEntry('content.deleteScript'),
	'content.deleteWidget': bigcommerceSchemaEntry('content.deleteWidget'),
	'content.deleteWidgetTemplate': bigcommerceSchemaEntry(
		'content.deleteWidgetTemplate',
	),
	'content.getContentRegions': bigcommerceSchemaEntry(
		'content.getContentRegions',
	),
	'content.getPage': bigcommerceSchemaEntry('content.getPage'),
	'content.getPageWidgets': bigcommerceSchemaEntry('content.getPageWidgets'),
	'content.getPages': bigcommerceSchemaEntry('content.getPages'),
	'content.getPlacement': bigcommerceSchemaEntry('content.getPlacement'),
	'content.getPlacements': bigcommerceSchemaEntry('content.getPlacements'),
	'content.getScript': bigcommerceSchemaEntry('content.getScript'),
	'content.getScripts': bigcommerceSchemaEntry('content.getScripts'),
	'content.getWidget': bigcommerceSchemaEntry('content.getWidget'),
	'content.getWidgetTemplate': bigcommerceSchemaEntry(
		'content.getWidgetTemplate',
	),
	'content.getWidgetTemplates': bigcommerceSchemaEntry(
		'content.getWidgetTemplates',
	),
	'content.getWidgets': bigcommerceSchemaEntry('content.getWidgets'),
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
	'countries.getCountriesCount': bigcommerceSchemaEntry(
		'countries.getCountriesCount',
	),
	'countries.getCountryState': bigcommerceSchemaEntry(
		'countries.getCountryState',
	),
	'countries.getCountryStates': bigcommerceSchemaEntry(
		'countries.getCountryStates',
	),
	'countries.getCountryStatesCount': bigcommerceSchemaEntry(
		'countries.getCountryStatesCount',
	),
	'countries.getStates': bigcommerceSchemaEntry('countries.getStates'),
	'countries.getStatesCount': bigcommerceSchemaEntry(
		'countries.getStatesCount',
	),
	'countries.list': bigcommerceSchemaEntry('countries.list'),
	'coupons.create': bigcommerceSchemaEntry('coupons.create'),
	'coupons.delete': bigcommerceSchemaEntry('coupons.delete'),
	'coupons.deleteV2': bigcommerceSchemaEntry('coupons.deleteV2'),
	'coupons.getCouponsCount': bigcommerceSchemaEntry('coupons.getCouponsCount'),
	'coupons.list': bigcommerceSchemaEntry('coupons.list'),
	'coupons.update': bigcommerceSchemaEntry('coupons.update'),
	'currencies.create': bigcommerceSchemaEntry('currencies.create'),
	'currencies.delete': bigcommerceSchemaEntry('currencies.delete'),
	'currencies.deleteV2': bigcommerceSchemaEntry('currencies.deleteV2'),
	'currencies.get': bigcommerceSchemaEntry('currencies.get'),
	'currencies.list': bigcommerceSchemaEntry('currencies.list'),
	'currencies.update': bigcommerceSchemaEntry('currencies.update'),
	'customerGroups.create': bigcommerceSchemaEntry('customerGroups.create'),
	'customerGroups.delete': bigcommerceSchemaEntry('customerGroups.delete'),
	'customerGroups.get': bigcommerceSchemaEntry('customerGroups.get'),
	'customerGroups.getCustomerGroupsCount': bigcommerceSchemaEntry(
		'customerGroups.getCustomerGroupsCount',
	),
	'customerGroups.list': bigcommerceSchemaEntry('customerGroups.list'),
	'customerGroups.update': bigcommerceSchemaEntry('customerGroups.update'),
	'customers.create': bigcommerceSchemaEntry('customers.create'),
	'customers.createCustomerMetafields': bigcommerceSchemaEntry(
		'customers.createCustomerMetafields',
	),
	'customers.createCustomersAddresses': bigcommerceSchemaEntry(
		'customers.createCustomersAddresses',
	),
	'customers.createCustomersAttributes': bigcommerceSchemaEntry(
		'customers.createCustomersAttributes',
	),
	'customers.createCustomersMetafields': bigcommerceSchemaEntry(
		'customers.createCustomersMetafields',
	),
	'customers.createSubscriber': bigcommerceSchemaEntry(
		'customers.createSubscriber',
	),
	'customers.delete': bigcommerceSchemaEntry('customers.delete'),
	'customers.deleteCustomerMetafieldsId': bigcommerceSchemaEntry(
		'customers.deleteCustomerMetafieldsId',
	),
	'customers.deleteCustomersAddresses': bigcommerceSchemaEntry(
		'customers.deleteCustomersAddresses',
	),
	'customers.deleteCustomersAttributeValues': bigcommerceSchemaEntry(
		'customers.deleteCustomersAttributeValues',
	),
	'customers.deleteCustomersAttributes': bigcommerceSchemaEntry(
		'customers.deleteCustomersAttributes',
	),
	'customers.deleteCustomersMetafields': bigcommerceSchemaEntry(
		'customers.deleteCustomersMetafields',
	),
	'customers.deleteSubscriber': bigcommerceSchemaEntry(
		'customers.deleteSubscriber',
	),
	'customers.deleteSubscribers': bigcommerceSchemaEntry(
		'customers.deleteSubscribers',
	),
	'customers.getAllCustomersMetafields': bigcommerceSchemaEntry(
		'customers.getAllCustomersMetafields',
	),
	'customers.getCustomerConsent': bigcommerceSchemaEntry(
		'customers.getCustomerConsent',
	),
	'customers.getCustomerStoredInstruments': bigcommerceSchemaEntry(
		'customers.getCustomerStoredInstruments',
	),
	'customers.getCustomersAddresses': bigcommerceSchemaEntry(
		'customers.getCustomersAddresses',
	),
	'customers.getCustomersAttributeValues': bigcommerceSchemaEntry(
		'customers.getCustomersAttributeValues',
	),
	'customers.getCustomersAttributes': bigcommerceSchemaEntry(
		'customers.getCustomersAttributes',
	),
	'customers.getCustomersFormFieldValues': bigcommerceSchemaEntry(
		'customers.getCustomersFormFieldValues',
	),
	'customers.getCustomersMetafields': bigcommerceSchemaEntry(
		'customers.getCustomersMetafields',
	),
	'customers.getCustomersSettings': bigcommerceSchemaEntry(
		'customers.getCustomersSettings',
	),
	'customers.getCustomersSettingsChannel': bigcommerceSchemaEntry(
		'customers.getCustomersSettingsChannel',
	),
	'customers.getMetafieldsCustomerId': bigcommerceSchemaEntry(
		'customers.getMetafieldsCustomerId',
	),
	'customers.getSubscriber': bigcommerceSchemaEntry('customers.getSubscriber'),
	'customers.getSubscribers': bigcommerceSchemaEntry(
		'customers.getSubscribers',
	),
	'customers.list': bigcommerceSchemaEntry('customers.list'),
	'customers.updateBatch': bigcommerceSchemaEntry('customers.updateBatch'),
	'customers.updateCustomerConsent': bigcommerceSchemaEntry(
		'customers.updateCustomerConsent',
	),
	'customers.updateCustomerMetafield': bigcommerceSchemaEntry(
		'customers.updateCustomerMetafield',
	),
	'customers.updateCustomersAddresses': bigcommerceSchemaEntry(
		'customers.updateCustomersAddresses',
	),
	'customers.updateCustomersAttributes': bigcommerceSchemaEntry(
		'customers.updateCustomersAttributes',
	),
	'customers.updateCustomersMetafields': bigcommerceSchemaEntry(
		'customers.updateCustomersMetafields',
	),
	'customers.updateCustomersSettings': bigcommerceSchemaEntry(
		'customers.updateCustomersSettings',
	),
	'customers.updateCustomersSettingsChannel': bigcommerceSchemaEntry(
		'customers.updateCustomersSettingsChannel',
	),
	'customers.updateSubscriber': bigcommerceSchemaEntry(
		'customers.updateSubscriber',
	),
	'customers.upsertCustomersAttributeValues': bigcommerceSchemaEntry(
		'customers.upsertCustomersAttributeValues',
	),
	'customers.validateCustomerCredentials': bigcommerceSchemaEntry(
		'customers.validateCustomerCredentials',
	),
	'giftCertificates.create': bigcommerceSchemaEntry('giftCertificates.create'),
	'giftCertificates.delete': bigcommerceSchemaEntry('giftCertificates.delete'),
	'giftCertificates.deleteV2': bigcommerceSchemaEntry(
		'giftCertificates.deleteV2',
	),
	'giftCertificates.get': bigcommerceSchemaEntry('giftCertificates.get'),
	'giftCertificates.list': bigcommerceSchemaEntry('giftCertificates.list'),
	'giftCertificates.update': bigcommerceSchemaEntry('giftCertificates.update'),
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
	'inventory.deleteLocations': bigcommerceSchemaEntry(
		'inventory.deleteLocations',
	),
	'inventory.deleteLocationsMetafields': bigcommerceSchemaEntry(
		'inventory.deleteLocationsMetafields',
	),
	'inventory.getInventoryItems': bigcommerceSchemaEntry(
		'inventory.getInventoryItems',
	),
	'inventory.getLocationInventoryItems': bigcommerceSchemaEntry(
		'inventory.getLocationInventoryItems',
	),
	'inventory.getLocationMetafield': bigcommerceSchemaEntry(
		'inventory.getLocationMetafield',
	),
	'inventory.getLocationMetafields': bigcommerceSchemaEntry(
		'inventory.getLocationMetafields',
	),
	'inventory.getLocations': bigcommerceSchemaEntry('inventory.getLocations'),
	'inventory.getLocationsMetafields': bigcommerceSchemaEntry(
		'inventory.getLocationsMetafields',
	),
	'inventory.postRelativeAdjustment': bigcommerceSchemaEntry(
		'inventory.postRelativeAdjustment',
	),
	'inventory.putAbsoluteAdjustment': bigcommerceSchemaEntry(
		'inventory.putAbsoluteAdjustment',
	),
	'inventory.putLocationInventoryItems': bigcommerceSchemaEntry(
		'inventory.putLocationInventoryItems',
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
	'marketing.getAbandonedCartEmailTemplates': bigcommerceSchemaEntry(
		'marketing.getAbandonedCartEmailTemplates',
	),
	'marketing.getDefaultAbandonedCartEmailTemplate': bigcommerceSchemaEntry(
		'marketing.getDefaultAbandonedCartEmailTemplate',
	),
	'marketing.getEmailTemplate': bigcommerceSchemaEntry(
		'marketing.getEmailTemplate',
	),
	'marketing.getEmailTemplates': bigcommerceSchemaEntry(
		'marketing.getEmailTemplates',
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
	'orderStatuses.getOrderStatusesStatus': bigcommerceSchemaEntry(
		'orderStatuses.getOrderStatusesStatus',
	),
	'orderStatuses.list': bigcommerceSchemaEntry('orderStatuses.list'),
	'orders.captureOrderPayment': bigcommerceSchemaEntry(
		'orders.captureOrderPayment',
	),
	'orders.create': bigcommerceSchemaEntry('orders.create'),
	'orders.createOrderMetafield': bigcommerceSchemaEntry(
		'orders.createOrderMetafield',
	),
	'orders.createOrderRefund': bigcommerceSchemaEntry(
		'orders.createOrderRefund',
	),
	'orders.createOrderRefundQuotes': bigcommerceSchemaEntry(
		'orders.createOrderRefundQuotes',
	),
	'orders.createOrderShipments': bigcommerceSchemaEntry(
		'orders.createOrderShipments',
	),
	'orders.createOrdersMetafields': bigcommerceSchemaEntry(
		'orders.createOrdersMetafields',
	),
	'orders.delete': bigcommerceSchemaEntry('orders.delete'),
	'orders.deleteOrderMetafield': bigcommerceSchemaEntry(
		'orders.deleteOrderMetafield',
	),
	'orders.deleteOrderShipment': bigcommerceSchemaEntry(
		'orders.deleteOrderShipment',
	),
	'orders.deleteOrderShipments': bigcommerceSchemaEntry(
		'orders.deleteOrderShipments',
	),
	'orders.deleteOrdersMetafields': bigcommerceSchemaEntry(
		'orders.deleteOrdersMetafields',
	),
	'orders.deletePickup': bigcommerceSchemaEntry('orders.deletePickup'),
	'orders.deleteV2': bigcommerceSchemaEntry('orders.deleteV2'),
	'orders.get': bigcommerceSchemaEntry('orders.get'),
	'orders.getChannelOrderSettings': bigcommerceSchemaEntry(
		'orders.getChannelOrderSettings',
	),
	'orders.getGlobalOrderSettings': bigcommerceSchemaEntry(
		'orders.getGlobalOrderSettings',
	),
	'orders.getOrderConsignmentShippingQuotes': bigcommerceSchemaEntry(
		'orders.getOrderConsignmentShippingQuotes',
	),
	'orders.getOrderConsignments': bigcommerceSchemaEntry(
		'orders.getOrderConsignments',
	),
	'orders.getOrderCoupons': bigcommerceSchemaEntry('orders.getOrderCoupons'),
	'orders.getOrderFees': bigcommerceSchemaEntry('orders.getOrderFees'),
	'orders.getOrderMessages': bigcommerceSchemaEntry('orders.getOrderMessages'),
	'orders.getOrderMetafield': bigcommerceSchemaEntry(
		'orders.getOrderMetafield',
	),
	'orders.getOrderMetafields': bigcommerceSchemaEntry(
		'orders.getOrderMetafields',
	),
	'orders.getOrderProduct': bigcommerceSchemaEntry('orders.getOrderProduct'),
	'orders.getOrderProducts': bigcommerceSchemaEntry('orders.getOrderProducts'),
	'orders.getOrderRefund': bigcommerceSchemaEntry('orders.getOrderRefund'),
	'orders.getOrderRefundById': bigcommerceSchemaEntry(
		'orders.getOrderRefundById',
	),
	'orders.getOrderRefunds': bigcommerceSchemaEntry('orders.getOrderRefunds'),
	'orders.getOrderShipment': bigcommerceSchemaEntry('orders.getOrderShipment'),
	'orders.getOrderShipments': bigcommerceSchemaEntry(
		'orders.getOrderShipments',
	),
	'orders.getOrderShipmentsCount': bigcommerceSchemaEntry(
		'orders.getOrderShipmentsCount',
	),
	'orders.getOrderShippingAddress': bigcommerceSchemaEntry(
		'orders.getOrderShippingAddress',
	),
	'orders.getOrderShippingAddressShippingQuotes': bigcommerceSchemaEntry(
		'orders.getOrderShippingAddressShippingQuotes',
	),
	'orders.getOrderShippingAddresses': bigcommerceSchemaEntry(
		'orders.getOrderShippingAddresses',
	),
	'orders.getOrderTaxes': bigcommerceSchemaEntry('orders.getOrderTaxes'),
	'orders.getOrderTransactions': bigcommerceSchemaEntry(
		'orders.getOrderTransactions',
	),
	'orders.getOrdersCount': bigcommerceSchemaEntry('orders.getOrdersCount'),
	'orders.getOrdersMetafields': bigcommerceSchemaEntry(
		'orders.getOrdersMetafields',
	),
	'orders.getOrdersRefunds': bigcommerceSchemaEntry('orders.getOrdersRefunds'),
	'orders.getPickup': bigcommerceSchemaEntry('orders.getPickup'),
	'orders.list': bigcommerceSchemaEntry('orders.list'),
	'orders.postPickup': bigcommerceSchemaEntry('orders.postPickup'),
	'orders.putPickup': bigcommerceSchemaEntry('orders.putPickup'),
	'orders.update': bigcommerceSchemaEntry('orders.update'),
	'orders.updateChannelOrderSettings': bigcommerceSchemaEntry(
		'orders.updateChannelOrderSettings',
	),
	'orders.updateGlobalOrderSettings': bigcommerceSchemaEntry(
		'orders.updateGlobalOrderSettings',
	),
	'orders.updateOrderMetafield': bigcommerceSchemaEntry(
		'orders.updateOrderMetafield',
	),
	'orders.updateOrderShipment': bigcommerceSchemaEntry(
		'orders.updateOrderShipment',
	),
	'orders.updateOrderShippingAddress': bigcommerceSchemaEntry(
		'orders.updateOrderShippingAddress',
	),
	'orders.updateOrdersMetafields': bigcommerceSchemaEntry(
		'orders.updateOrdersMetafields',
	),
	'orders.voidOrderPayment': bigcommerceSchemaEntry('orders.voidOrderPayment'),
	'payments.createPaymentAccessToken': bigcommerceSchemaEntry(
		'payments.createPaymentAccessToken',
	),
	'payments.getPaymentMethods': bigcommerceSchemaEntry(
		'payments.getPaymentMethods',
	),
	'pickup.deletePickupMethods': bigcommerceSchemaEntry(
		'pickup.deletePickupMethods',
	),
	'pickup.getPickupMethods': bigcommerceSchemaEntry('pickup.getPickupMethods'),
	'pickup.postPickupMethods': bigcommerceSchemaEntry(
		'pickup.postPickupMethods',
	),
	'pickup.postPickupOptions': bigcommerceSchemaEntry(
		'pickup.postPickupOptions',
	),
	'pickup.putPickupMethods': bigcommerceSchemaEntry('pickup.putPickupMethods'),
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
	'pricelists.deletePriceListAssignments': bigcommerceSchemaEntry(
		'pricelists.deletePriceListAssignments',
	),
	'pricelists.deletePriceListRecord': bigcommerceSchemaEntry(
		'pricelists.deletePriceListRecord',
	),
	'pricelists.deletePriceListRecords': bigcommerceSchemaEntry(
		'pricelists.deletePriceListRecords',
	),
	'pricelists.deleteV3': bigcommerceSchemaEntry('pricelists.deleteV3'),
	'pricelists.get': bigcommerceSchemaEntry('pricelists.get'),
	'pricelists.getListOfPriceListAssignments': bigcommerceSchemaEntry(
		'pricelists.getListOfPriceListAssignments',
	),
	'pricelists.getPriceListRecord': bigcommerceSchemaEntry(
		'pricelists.getPriceListRecord',
	),
	'pricelists.getPriceListRecords': bigcommerceSchemaEntry(
		'pricelists.getPriceListRecords',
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
	'products.createProductComplexRule': bigcommerceSchemaEntry(
		'products.createProductComplexRule',
	),
	'products.createProductCustomField': bigcommerceSchemaEntry(
		'products.createProductCustomField',
	),
	'products.createProductImage': bigcommerceSchemaEntry(
		'products.createProductImage',
	),
	'products.createProductMetafield': bigcommerceSchemaEntry(
		'products.createProductMetafield',
	),
	'products.createProductModifier': bigcommerceSchemaEntry(
		'products.createProductModifier',
	),
	'products.createProductModifierImage': bigcommerceSchemaEntry(
		'products.createProductModifierImage',
	),
	'products.createProductModifierValue': bigcommerceSchemaEntry(
		'products.createProductModifierValue',
	),
	'products.createProductReview': bigcommerceSchemaEntry(
		'products.createProductReview',
	),
	'products.createProductVariant': bigcommerceSchemaEntry(
		'products.createProductVariant',
	),
	'products.createProductVariantImage': bigcommerceSchemaEntry(
		'products.createProductVariantImage',
	),
	'products.createProductVariantMetafield': bigcommerceSchemaEntry(
		'products.createProductVariantMetafield',
	),
	'products.createProductVariantOption': bigcommerceSchemaEntry(
		'products.createProductVariantOption',
	),
	'products.createProductVariantOptionValue': bigcommerceSchemaEntry(
		'products.createProductVariantOptionValue',
	),
	'products.createProductVideo': bigcommerceSchemaEntry(
		'products.createProductVideo',
	),
	'products.createProductsCategoryAssignments': bigcommerceSchemaEntry(
		'products.createProductsCategoryAssignments',
	),
	'products.createProductsChannelAssignments': bigcommerceSchemaEntry(
		'products.createProductsChannelAssignments',
	),
	'products.createProductsMetafields': bigcommerceSchemaEntry(
		'products.createProductsMetafields',
	),
	'products.delete': bigcommerceSchemaEntry('products.delete'),
	'products.deleteBulkPricingRule': bigcommerceSchemaEntry(
		'products.deleteBulkPricingRule',
	),
	'products.deleteProductComplexRule': bigcommerceSchemaEntry(
		'products.deleteProductComplexRule',
	),
	'products.deleteProductCustomField': bigcommerceSchemaEntry(
		'products.deleteProductCustomField',
	),
	'products.deleteProductImage': bigcommerceSchemaEntry(
		'products.deleteProductImage',
	),
	'products.deleteProductMetafield': bigcommerceSchemaEntry(
		'products.deleteProductMetafield',
	),
	'products.deleteProductModifier': bigcommerceSchemaEntry(
		'products.deleteProductModifier',
	),
	'products.deleteProductModifierValue': bigcommerceSchemaEntry(
		'products.deleteProductModifierValue',
	),
	'products.deleteProductReview': bigcommerceSchemaEntry(
		'products.deleteProductReview',
	),
	'products.deleteProductVariant': bigcommerceSchemaEntry(
		'products.deleteProductVariant',
	),
	'products.deleteProductVariantMetafield': bigcommerceSchemaEntry(
		'products.deleteProductVariantMetafield',
	),
	'products.deleteProductVariantOption': bigcommerceSchemaEntry(
		'products.deleteProductVariantOption',
	),
	'products.deleteProductVariantOptionValue': bigcommerceSchemaEntry(
		'products.deleteProductVariantOptionValue',
	),
	'products.deleteProductVideo': bigcommerceSchemaEntry(
		'products.deleteProductVideo',
	),
	'products.deleteProductsCategoryAssignments': bigcommerceSchemaEntry(
		'products.deleteProductsCategoryAssignments',
	),
	'products.deleteProductsChannelAssignments': bigcommerceSchemaEntry(
		'products.deleteProductsChannelAssignments',
	),
	'products.deleteProductsMetafields': bigcommerceSchemaEntry(
		'products.deleteProductsMetafields',
	),
	'products.deleteV3': bigcommerceSchemaEntry('products.deleteV3'),
	'products.get': bigcommerceSchemaEntry('products.get'),
	'products.getAllBulkPricingRules': bigcommerceSchemaEntry(
		'products.getAllBulkPricingRules',
	),
	'products.getBulkPricingRule': bigcommerceSchemaEntry(
		'products.getBulkPricingRule',
	),
	'products.getProductComplexRule': bigcommerceSchemaEntry(
		'products.getProductComplexRule',
	),
	'products.getProductComplexRules': bigcommerceSchemaEntry(
		'products.getProductComplexRules',
	),
	'products.getProductCustomField': bigcommerceSchemaEntry(
		'products.getProductCustomField',
	),
	'products.getProductCustomFields': bigcommerceSchemaEntry(
		'products.getProductCustomFields',
	),
	'products.getProductImage': bigcommerceSchemaEntry(
		'products.getProductImage',
	),
	'products.getProductImages': bigcommerceSchemaEntry(
		'products.getProductImages',
	),
	'products.getProductMetafield': bigcommerceSchemaEntry(
		'products.getProductMetafield',
	),
	'products.getProductMetafields': bigcommerceSchemaEntry(
		'products.getProductMetafields',
	),
	'products.getProductModifier': bigcommerceSchemaEntry(
		'products.getProductModifier',
	),
	'products.getProductModifierValue': bigcommerceSchemaEntry(
		'products.getProductModifierValue',
	),
	'products.getProductModifierValues': bigcommerceSchemaEntry(
		'products.getProductModifierValues',
	),
	'products.getProductModifiers': bigcommerceSchemaEntry(
		'products.getProductModifiers',
	),
	'products.getProductReview': bigcommerceSchemaEntry(
		'products.getProductReview',
	),
	'products.getProductReviews': bigcommerceSchemaEntry(
		'products.getProductReviews',
	),
	'products.getProductVariant': bigcommerceSchemaEntry(
		'products.getProductVariant',
	),
	'products.getProductVariantMetafield': bigcommerceSchemaEntry(
		'products.getProductVariantMetafield',
	),
	'products.getProductVariantMetafields': bigcommerceSchemaEntry(
		'products.getProductVariantMetafields',
	),
	'products.getProductVariantOption': bigcommerceSchemaEntry(
		'products.getProductVariantOption',
	),
	'products.getProductVariantOptionValue': bigcommerceSchemaEntry(
		'products.getProductVariantOptionValue',
	),
	'products.getProductVariantOptionValues': bigcommerceSchemaEntry(
		'products.getProductVariantOptionValues',
	),
	'products.getProductVariantOptions': bigcommerceSchemaEntry(
		'products.getProductVariantOptions',
	),
	'products.getProductVariants': bigcommerceSchemaEntry(
		'products.getProductVariants',
	),
	'products.getProductVideo': bigcommerceSchemaEntry(
		'products.getProductVideo',
	),
	'products.getProductVideos': bigcommerceSchemaEntry(
		'products.getProductVideos',
	),
	'products.getProductsCategoryAssignments': bigcommerceSchemaEntry(
		'products.getProductsCategoryAssignments',
	),
	'products.getProductsChannelAssignments': bigcommerceSchemaEntry(
		'products.getProductsChannelAssignments',
	),
	'products.getProductsMetafields': bigcommerceSchemaEntry(
		'products.getProductsMetafields',
	),
	'products.list': bigcommerceSchemaEntry('products.list'),
	'products.update': bigcommerceSchemaEntry('products.update'),
	'products.updateBatch': bigcommerceSchemaEntry('products.updateBatch'),
	'products.updateBulkPricingRule': bigcommerceSchemaEntry(
		'products.updateBulkPricingRule',
	),
	'products.updateProductComplexRule': bigcommerceSchemaEntry(
		'products.updateProductComplexRule',
	),
	'products.updateProductCustomField': bigcommerceSchemaEntry(
		'products.updateProductCustomField',
	),
	'products.updateProductImage': bigcommerceSchemaEntry(
		'products.updateProductImage',
	),
	'products.updateProductMetafield': bigcommerceSchemaEntry(
		'products.updateProductMetafield',
	),
	'products.updateProductModifier': bigcommerceSchemaEntry(
		'products.updateProductModifier',
	),
	'products.updateProductModifierValue': bigcommerceSchemaEntry(
		'products.updateProductModifierValue',
	),
	'products.updateProductReview': bigcommerceSchemaEntry(
		'products.updateProductReview',
	),
	'products.updateProductVariant': bigcommerceSchemaEntry(
		'products.updateProductVariant',
	),
	'products.updateProductVariantMetafield': bigcommerceSchemaEntry(
		'products.updateProductVariantMetafield',
	),
	'products.updateProductVariantOption': bigcommerceSchemaEntry(
		'products.updateProductVariantOption',
	),
	'products.updateProductVariantOptionValue': bigcommerceSchemaEntry(
		'products.updateProductVariantOptionValue',
	),
	'products.updateProductVideo': bigcommerceSchemaEntry(
		'products.updateProductVideo',
	),
	'products.updateProductsMetafields': bigcommerceSchemaEntry(
		'products.updateProductsMetafields',
	),
	'promotions.archivePromotions': bigcommerceSchemaEntry(
		'promotions.archivePromotions',
	),
	'promotions.create': bigcommerceSchemaEntry('promotions.create'),
	'promotions.createPromotionCode': bigcommerceSchemaEntry(
		'promotions.createPromotionCode',
	),
	'promotions.delete': bigcommerceSchemaEntry('promotions.delete'),
	'promotions.deleteCouponCode': bigcommerceSchemaEntry(
		'promotions.deleteCouponCode',
	),
	'promotions.deleteCouponCodeByCode': bigcommerceSchemaEntry(
		'promotions.deleteCouponCodeByCode',
	),
	'promotions.deleteCouponCodes': bigcommerceSchemaEntry(
		'promotions.deleteCouponCodes',
	),
	'promotions.deleteV3': bigcommerceSchemaEntry('promotions.deleteV3'),
	'promotions.generatePromotionCodesBatch': bigcommerceSchemaEntry(
		'promotions.generatePromotionCodesBatch',
	),
	'promotions.get': bigcommerceSchemaEntry('promotions.get'),
	'promotions.getCouponCodeByCode': bigcommerceSchemaEntry(
		'promotions.getCouponCodeByCode',
	),
	'promotions.getGlobalPromotionSettings': bigcommerceSchemaEntry(
		'promotions.getGlobalPromotionSettings',
	),
	'promotions.getLatestPromotionTask': bigcommerceSchemaEntry(
		'promotions.getLatestPromotionTask',
	),
	'promotions.getPromotionCodes': bigcommerceSchemaEntry(
		'promotions.getPromotionCodes',
	),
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
	'promotions.updateGlobalPromotionSettings': bigcommerceSchemaEntry(
		'promotions.updateGlobalPromotionSettings',
	),
	'redirects.create': bigcommerceSchemaEntry('redirects.create'),
	'redirects.delete': bigcommerceSchemaEntry('redirects.delete'),
	'redirects.update': bigcommerceSchemaEntry('redirects.update'),
	'segments.deleteShopperProfile': bigcommerceSchemaEntry(
		'segments.deleteShopperProfile',
	),
	'segments.deleteStoreSegment': bigcommerceSchemaEntry(
		'segments.deleteStoreSegment',
	),
	'segments.getPaginatedSegmentsList': bigcommerceSchemaEntry(
		'segments.getPaginatedSegmentsList',
	),
	'segments.getSegmentProfiles': bigcommerceSchemaEntry(
		'segments.getSegmentProfiles',
	),
	'segments.postShopperProfile': bigcommerceSchemaEntry(
		'segments.postShopperProfile',
	),
	'segments.putSegmentObjects': bigcommerceSchemaEntry(
		'segments.putSegmentObjects',
	),
	'segments.segmentsPostRequest': bigcommerceSchemaEntry(
		'segments.segmentsPostRequest',
	),
	'settings.createSettingsFaviconImage': bigcommerceSchemaEntry(
		'settings.createSettingsFaviconImage',
	),
	'settings.createSettingsLogoImage': bigcommerceSchemaEntry(
		'settings.createSettingsLogoImage',
	),
	'settings.getAnalyticsProvider': bigcommerceSchemaEntry(
		'settings.getAnalyticsProvider',
	),
	'settings.getAnalyticsProviders': bigcommerceSchemaEntry(
		'settings.getAnalyticsProviders',
	),
	'settings.getSettingsAvailableFilters': bigcommerceSchemaEntry(
		'settings.getSettingsAvailableFilters',
	),
	'settings.getSettingsCatalog': bigcommerceSchemaEntry(
		'settings.getSettingsCatalog',
	),
	'settings.getSettingsEmailStatuses': bigcommerceSchemaEntry(
		'settings.getSettingsEmailStatuses',
	),
	'settings.getSettingsEnabledSearchFilters': bigcommerceSchemaEntry(
		'settings.getSettingsEnabledSearchFilters',
	),
	'settings.getSettingsFiltersContexts': bigcommerceSchemaEntry(
		'settings.getSettingsFiltersContexts',
	),
	'settings.getSettingsInventory': bigcommerceSchemaEntry(
		'settings.getSettingsInventory',
	),
	'settings.getSettingsInventoryNotifications': bigcommerceSchemaEntry(
		'settings.getSettingsInventoryNotifications',
	),
	'settings.getSettingsLocale': bigcommerceSchemaEntry(
		'settings.getSettingsLocale',
	),
	'settings.getSettingsLogo': bigcommerceSchemaEntry(
		'settings.getSettingsLogo',
	),
	'settings.getSettingsMeasurementUnits': bigcommerceSchemaEntry(
		'settings.getSettingsMeasurementUnits',
	),
	'settings.getSettingsRobotsTxt': bigcommerceSchemaEntry(
		'settings.getSettingsRobotsTxt',
	),
	'settings.getSettingsStoreProfile': bigcommerceSchemaEntry(
		'settings.getSettingsStoreProfile',
	),
	'settings.getSettingsStorefrontCategory': bigcommerceSchemaEntry(
		'settings.getSettingsStorefrontCategory',
	),
	'settings.getSettingsStorefrontProduct': bigcommerceSchemaEntry(
		'settings.getSettingsStorefrontProduct',
	),
	'settings.getSettingsStorefrontSearch': bigcommerceSchemaEntry(
		'settings.getSettingsStorefrontSearch',
	),
	'settings.getSettingsStorefrontSecurity': bigcommerceSchemaEntry(
		'settings.getSettingsStorefrontSecurity',
	),
	'settings.getSettingsStorefrontSeo': bigcommerceSchemaEntry(
		'settings.getSettingsStorefrontSeo',
	),
	'settings.getSettingsStorefrontStatus': bigcommerceSchemaEntry(
		'settings.getSettingsStorefrontStatus',
	),
	'settings.updateAnalyticsProvider': bigcommerceSchemaEntry(
		'settings.updateAnalyticsProvider',
	),
	'settings.updateSettingsCatalog': bigcommerceSchemaEntry(
		'settings.updateSettingsCatalog',
	),
	'settings.updateSettingsEmailStatuses': bigcommerceSchemaEntry(
		'settings.updateSettingsEmailStatuses',
	),
	'settings.updateSettingsEnabledSearchFilters': bigcommerceSchemaEntry(
		'settings.updateSettingsEnabledSearchFilters',
	),
	'settings.updateSettingsInventory': bigcommerceSchemaEntry(
		'settings.updateSettingsInventory',
	),
	'settings.updateSettingsInventoryNotifications': bigcommerceSchemaEntry(
		'settings.updateSettingsInventoryNotifications',
	),
	'settings.updateSettingsLocale': bigcommerceSchemaEntry(
		'settings.updateSettingsLocale',
	),
	'settings.updateSettingsLogo': bigcommerceSchemaEntry(
		'settings.updateSettingsLogo',
	),
	'settings.updateSettingsMeasurementUnits': bigcommerceSchemaEntry(
		'settings.updateSettingsMeasurementUnits',
	),
	'settings.updateSettingsRobotsTxt': bigcommerceSchemaEntry(
		'settings.updateSettingsRobotsTxt',
	),
	'settings.updateSettingsStoreProfile': bigcommerceSchemaEntry(
		'settings.updateSettingsStoreProfile',
	),
	'settings.updateSettingsStorefrontCategory': bigcommerceSchemaEntry(
		'settings.updateSettingsStorefrontCategory',
	),
	'settings.updateSettingsStorefrontProduct': bigcommerceSchemaEntry(
		'settings.updateSettingsStorefrontProduct',
	),
	'settings.updateSettingsStorefrontSearch': bigcommerceSchemaEntry(
		'settings.updateSettingsStorefrontSearch',
	),
	'settings.updateSettingsStorefrontSecurity': bigcommerceSchemaEntry(
		'settings.updateSettingsStorefrontSecurity',
	),
	'settings.updateSettingsStorefrontSeo': bigcommerceSchemaEntry(
		'settings.updateSettingsStorefrontSeo',
	),
	'settings.updateSettingsStorefrontStatus': bigcommerceSchemaEntry(
		'settings.updateSettingsStorefrontStatus',
	),
	'settings.upsertSettingsFiltersContexts': bigcommerceSchemaEntry(
		'settings.upsertSettingsFiltersContexts',
	),
	'shipping.createCarrierConnection': bigcommerceSchemaEntry(
		'shipping.createCarrierConnection',
	),
	'shipping.createShippingMethod': bigcommerceSchemaEntry(
		'shipping.createShippingMethod',
	),
	'shipping.createShippingZones': bigcommerceSchemaEntry(
		'shipping.createShippingZones',
	),
	'shipping.deleteCarrierConnection': bigcommerceSchemaEntry(
		'shipping.deleteCarrierConnection',
	),
	'shipping.deleteCustomsInformation': bigcommerceSchemaEntry(
		'shipping.deleteCustomsInformation',
	),
	'shipping.deleteShippingMethod': bigcommerceSchemaEntry(
		'shipping.deleteShippingMethod',
	),
	'shipping.deleteShippingZone': bigcommerceSchemaEntry(
		'shipping.deleteShippingZone',
	),
	'shipping.getChannelShippingSettings': bigcommerceSchemaEntry(
		'shipping.getChannelShippingSettings',
	),
	'shipping.getCustomsInformation': bigcommerceSchemaEntry(
		'shipping.getCustomsInformation',
	),
	'shipping.getShippingMethod': bigcommerceSchemaEntry(
		'shipping.getShippingMethod',
	),
	'shipping.getShippingSettings': bigcommerceSchemaEntry(
		'shipping.getShippingSettings',
	),
	'shipping.getShippingZone': bigcommerceSchemaEntry(
		'shipping.getShippingZone',
	),
	'shipping.getShippingZoneMethods': bigcommerceSchemaEntry(
		'shipping.getShippingZoneMethods',
	),
	'shipping.getShippingZones': bigcommerceSchemaEntry(
		'shipping.getShippingZones',
	),
	'shipping.updateCarrierConnection': bigcommerceSchemaEntry(
		'shipping.updateCarrierConnection',
	),
	'shipping.updateChannelShippingSettings': bigcommerceSchemaEntry(
		'shipping.updateChannelShippingSettings',
	),
	'shipping.updateCustomsInformation': bigcommerceSchemaEntry(
		'shipping.updateCustomsInformation',
	),
	'shipping.updateShippingMethod': bigcommerceSchemaEntry(
		'shipping.updateShippingMethod',
	),
	'shipping.updateShippingSettings': bigcommerceSchemaEntry(
		'shipping.updateShippingSettings',
	),
	'shipping.updateShippingZone': bigcommerceSchemaEntry(
		'shipping.updateShippingZone',
	),
	'shopperProfiles.deleteStoreShopperProfile': bigcommerceSchemaEntry(
		'shopperProfiles.deleteStoreShopperProfile',
	),
	'shopperProfiles.getListShopperProfile': bigcommerceSchemaEntry(
		'shopperProfiles.getListShopperProfile',
	),
	'shopperProfiles.getShopperList': bigcommerceSchemaEntry(
		'shopperProfiles.getShopperList',
	),
	'shopperProfiles.shopperProfilesRequest': bigcommerceSchemaEntry(
		'shopperProfiles.shopperProfilesRequest',
	),
	'sites.create': bigcommerceSchemaEntry('sites.create'),
	'sites.createSiteRoute': bigcommerceSchemaEntry('sites.createSiteRoute'),
	'sites.delete': bigcommerceSchemaEntry('sites.delete'),
	'sites.deleteSiteRoute': bigcommerceSchemaEntry('sites.deleteSiteRoute'),
	'sites.get': bigcommerceSchemaEntry('sites.get'),
	'sites.getSiteCertificate': bigcommerceSchemaEntry(
		'sites.getSiteCertificate',
	),
	'sites.getSiteRoute': bigcommerceSchemaEntry('sites.getSiteRoute'),
	'sites.getSiteRoutes': bigcommerceSchemaEntry('sites.getSiteRoutes'),
	'sites.getSitesCertificates': bigcommerceSchemaEntry(
		'sites.getSitesCertificates',
	),
	'sites.list': bigcommerceSchemaEntry('sites.list'),
	'sites.update': bigcommerceSchemaEntry('sites.update'),
	'sites.updateSiteRoute': bigcommerceSchemaEntry('sites.updateSiteRoute'),
	'sites.updateSiteRoutes': bigcommerceSchemaEntry('sites.updateSiteRoutes'),
	'sites.upsertSiteCertificate': bigcommerceSchemaEntry(
		'sites.upsertSiteCertificate',
	),
	'store.createStoresMetafields': bigcommerceSchemaEntry(
		'store.createStoresMetafields',
	),
	'store.deleteStoreMetafield': bigcommerceSchemaEntry(
		'store.deleteStoreMetafield',
	),
	'store.deleteStoreMetafields': bigcommerceSchemaEntry(
		'store.deleteStoreMetafields',
	),
	'store.getStoreInformation': bigcommerceSchemaEntry(
		'store.getStoreInformation',
	),
	'store.getStoreMetafield': bigcommerceSchemaEntry('store.getStoreMetafield'),
	'store.getStoreMetafields': bigcommerceSchemaEntry(
		'store.getStoreMetafields',
	),
	'store.getStoreStaffActionLogs': bigcommerceSchemaEntry(
		'store.getStoreStaffActionLogs',
	),
	'store.getStoreSystemLogs': bigcommerceSchemaEntry(
		'store.getStoreSystemLogs',
	),
	'store.updateStoreMetafield': bigcommerceSchemaEntry(
		'store.updateStoreMetafield',
	),
	'store.updateStoreMetafields': bigcommerceSchemaEntry(
		'store.updateStoreMetafields',
	),
	'storefront.createRedirectExportJob': bigcommerceSchemaEntry(
		'storefront.createRedirectExportJob',
	),
	'storefront.createRedirectImportJob': bigcommerceSchemaEntry(
		'storefront.createRedirectImportJob',
	),
	'storefront.deleteCustomTemplateAssociations': bigcommerceSchemaEntry(
		'storefront.deleteCustomTemplateAssociations',
	),
	'storefront.deleteRedirects': bigcommerceSchemaEntry(
		'storefront.deleteRedirects',
	),
	'storefront.getCustomTemplateAssociations': bigcommerceSchemaEntry(
		'storefront.getCustomTemplateAssociations',
	),
	'storefront.getRedirectExportDownload': bigcommerceSchemaEntry(
		'storefront.getRedirectExportDownload',
	),
	'storefront.getRedirectExportEvents': bigcommerceSchemaEntry(
		'storefront.getRedirectExportEvents',
	),
	'storefront.getRedirectImportEvents': bigcommerceSchemaEntry(
		'storefront.getRedirectImportEvents',
	),
	'storefront.getRedirectImportExportJobs': bigcommerceSchemaEntry(
		'storefront.getRedirectImportExportJobs',
	),
	'storefront.getRedirects': bigcommerceSchemaEntry('storefront.getRedirects'),
	'storefront.upsertCustomTemplateAssociations': bigcommerceSchemaEntry(
		'storefront.upsertCustomTemplateAssociations',
	),
	'storefront.upsertRedirects': bigcommerceSchemaEntry(
		'storefront.upsertRedirects',
	),
	'storefrontTokens.createPrivateToken': bigcommerceSchemaEntry(
		'storefrontTokens.createPrivateToken',
	),
	'storefrontTokens.createToken': bigcommerceSchemaEntry(
		'storefrontTokens.createToken',
	),
	'storefrontTokens.createTokenWithCustomerImpersonation':
		bigcommerceSchemaEntry(
			'storefrontTokens.createTokenWithCustomerImpersonation',
		),
	'storefrontTokens.listCustomerImpersonationTokens': bigcommerceSchemaEntry(
		'storefrontTokens.listCustomerImpersonationTokens',
	),
	'storefrontTokens.listPrivateTokens': bigcommerceSchemaEntry(
		'storefrontTokens.listPrivateTokens',
	),
	'storefrontTokens.listTokens': bigcommerceSchemaEntry(
		'storefrontTokens.listTokens',
	),
	'storefrontTokens.revokeAllCustomerImpersonationTokens':
		bigcommerceSchemaEntry(
			'storefrontTokens.revokeAllCustomerImpersonationTokens',
		),
	'storefrontTokens.revokeAllPrivateTokens': bigcommerceSchemaEntry(
		'storefrontTokens.revokeAllPrivateTokens',
	),
	'storefrontTokens.revokeAllTokens': bigcommerceSchemaEntry(
		'storefrontTokens.revokeAllTokens',
	),
	'storefrontTokens.revokeCustomerImpersonationTokenByJti':
		bigcommerceSchemaEntry(
			'storefrontTokens.revokeCustomerImpersonationTokenByJti',
		),
	'storefrontTokens.revokePrivateTokenByJti': bigcommerceSchemaEntry(
		'storefrontTokens.revokePrivateTokenByJti',
	),
	'storefrontTokens.revokeToken': bigcommerceSchemaEntry(
		'storefrontTokens.revokeToken',
	),
	'storefrontTokens.revokeTokenByJti': bigcommerceSchemaEntry(
		'storefrontTokens.revokeTokenByJti',
	),
	'summary.getCatalogSummary': bigcommerceSchemaEntry(
		'summary.getCatalogSummary',
	),
	'tax.createTaxProperties': bigcommerceSchemaEntry('tax.createTaxProperties'),
	'tax.createTaxRates': bigcommerceSchemaEntry('tax.createTaxRates'),
	'tax.createTaxZones': bigcommerceSchemaEntry('tax.createTaxZones'),
	'tax.deleteProductTaxProperties': bigcommerceSchemaEntry(
		'tax.deleteProductTaxProperties',
	),
	'tax.deleteTaxCustomers': bigcommerceSchemaEntry('tax.deleteTaxCustomers'),
	'tax.deleteTaxProperties': bigcommerceSchemaEntry('tax.deleteTaxProperties'),
	'tax.deleteTaxRates': bigcommerceSchemaEntry('tax.deleteTaxRates'),
	'tax.deleteTaxZones': bigcommerceSchemaEntry('tax.deleteTaxZones'),
	'tax.getProductsTaxProperties': bigcommerceSchemaEntry(
		'tax.getProductsTaxProperties',
	),
	'tax.getTaxCustomers': bigcommerceSchemaEntry('tax.getTaxCustomers'),
	'tax.getTaxProperties': bigcommerceSchemaEntry('tax.getTaxProperties'),
	'tax.getTaxRates': bigcommerceSchemaEntry('tax.getTaxRates'),
	'tax.getTaxSettings': bigcommerceSchemaEntry('tax.getTaxSettings'),
	'tax.getTaxZones': bigcommerceSchemaEntry('tax.getTaxZones'),
	'tax.taxClassBatchDelete': bigcommerceSchemaEntry('tax.taxClassBatchDelete'),
	'tax.taxClassBatchPost': bigcommerceSchemaEntry('tax.taxClassBatchPost'),
	'tax.taxClassBatchPut': bigcommerceSchemaEntry('tax.taxClassBatchPut'),
	'tax.updateProductTaxProperties': bigcommerceSchemaEntry(
		'tax.updateProductTaxProperties',
	),
	'tax.updateTaxCustomers': bigcommerceSchemaEntry('tax.updateTaxCustomers'),
	'tax.updateTaxProperties': bigcommerceSchemaEntry('tax.updateTaxProperties'),
	'tax.updateTaxRates': bigcommerceSchemaEntry('tax.updateTaxRates'),
	'tax.updateTaxSettings': bigcommerceSchemaEntry('tax.updateTaxSettings'),
	'tax.updateTaxZones': bigcommerceSchemaEntry('tax.updateTaxZones'),
	'tax.zoneCheck': bigcommerceSchemaEntry('tax.zoneCheck'),
	'taxClasses.getTaxClass': bigcommerceSchemaEntry('taxClasses.getTaxClass'),
	'taxClasses.list': bigcommerceSchemaEntry('taxClasses.list'),
	'themes.activateStoreTheme': bigcommerceSchemaEntry(
		'themes.activateStoreTheme',
	),
	'themes.deleteStoreTheme': bigcommerceSchemaEntry('themes.deleteStoreTheme'),
	'themes.downloadStoreTheme': bigcommerceSchemaEntry(
		'themes.downloadStoreTheme',
	),
	'themes.getStoreTheme': bigcommerceSchemaEntry('themes.getStoreTheme'),
	'themes.getStoreThemeJob': bigcommerceSchemaEntry('themes.getStoreThemeJob'),
	'themes.getStoreThemes': bigcommerceSchemaEntry('themes.getStoreThemes'),
	'themes.getThemeConfiguration': bigcommerceSchemaEntry(
		'themes.getThemeConfiguration',
	),
	'themes.getThemeCustomTemplates': bigcommerceSchemaEntry(
		'themes.getThemeCustomTemplates',
	),
	'themes.uploadStoreTheme': bigcommerceSchemaEntry('themes.uploadStoreTheme'),
	'themes.validateThemeConfiguration': bigcommerceSchemaEntry(
		'themes.validateThemeConfiguration',
	),
	'time.getSystemTimestamp': bigcommerceSchemaEntry('time.getSystemTimestamp'),
	'trees.createCategories': bigcommerceSchemaEntry('trees.createCategories'),
	'trees.deleteCategoryTrees': bigcommerceSchemaEntry(
		'trees.deleteCategoryTrees',
	),
	'trees.deleteTreeCategories': bigcommerceSchemaEntry(
		'trees.deleteTreeCategories',
	),
	'trees.getAllCategories': bigcommerceSchemaEntry('trees.getAllCategories'),
	'trees.getCategoryTree': bigcommerceSchemaEntry('trees.getCategoryTree'),
	'trees.getCategoryTrees': bigcommerceSchemaEntry('trees.getCategoryTrees'),
	'trees.updateCategories': bigcommerceSchemaEntry('trees.updateCategories'),
	'trees.upsertCategoryTrees': bigcommerceSchemaEntry(
		'trees.upsertCategoryTrees',
	),
	'variants.createVariantsMetafields': bigcommerceSchemaEntry(
		'variants.createVariantsMetafields',
	),
	'variants.deleteVariantsMetafields': bigcommerceSchemaEntry(
		'variants.deleteVariantsMetafields',
	),
	'variants.getVariantsMetafields': bigcommerceSchemaEntry(
		'variants.getVariantsMetafields',
	),
	'variants.list': bigcommerceSchemaEntry('variants.list'),
	'variants.updateVariantsBatch': bigcommerceSchemaEntry(
		'variants.updateVariantsBatch',
	),
	'variants.updateVariantsMetafields': bigcommerceSchemaEntry(
		'variants.updateVariantsMetafields',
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
	'wishlists.addWishlistItem': bigcommerceSchemaEntry(
		'wishlists.addWishlistItem',
	),
	'wishlists.create': bigcommerceSchemaEntry('wishlists.create'),
	'wishlists.delete': bigcommerceSchemaEntry('wishlists.delete'),
	'wishlists.deleteWishlistItem': bigcommerceSchemaEntry(
		'wishlists.deleteWishlistItem',
	),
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
	'abandonedCarts.getChannelAbandonedCartSettings': {
		riskLevel: 'read',
		description:
			'Get Channel Abandoned Cart Settings. BigCommerce GET /v3/abandoned-carts/settings/channels/{channel_id}.',
	},
	'abandonedCarts.getGlobalAbandonedCartSettings': {
		riskLevel: 'read',
		description:
			'Get Global Abandoned Cart Settings. BigCommerce GET /v3/abandoned-carts/settings.',
	},
	'abandonedCarts.updateChannelAbandonedCartSettings': {
		riskLevel: 'write',
		description:
			'Update Channel Abandoned Cart Settings. BigCommerce PUT /v3/abandoned-carts/settings/channels/{channel_id}.',
	},
	'abandonedCarts.updateGlobalAbandonedCartSettings': {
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
	'banners.deleteV2': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete All Banners. BigCommerce DELETE /v2/banners.',
	},
	'banners.get': {
		riskLevel: 'read',
		description: 'Get Banner. BigCommerce GET /v2/banners/{id}.',
	},
	'banners.getBannersCount': {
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
	'blog.createBlogPosts': {
		riskLevel: 'write',
		description: 'Create Blog Post. BigCommerce POST /v2/blog/posts.',
	},
	'blog.deleteBlogPost': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Blog Post. BigCommerce DELETE /v2/blog/posts/{id}.',
	},
	'blog.deleteBlogPosts': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Blog Posts. BigCommerce DELETE /v2/blog/posts.',
	},
	'blog.getBlogPost': {
		riskLevel: 'read',
		description: 'Get Blog Post. BigCommerce GET /v2/blog/posts/{id}.',
	},
	'blog.getBlogPosts': {
		riskLevel: 'read',
		description: 'List Blog Posts. BigCommerce GET /v2/blog/posts.',
	},
	'blog.getBlogPostsCount': {
		riskLevel: 'read',
		description:
			'Get Count of Blog Posts. BigCommerce GET /v2/blog/posts/count.',
	},
	'blog.getBlogTags': {
		riskLevel: 'read',
		description: 'List Blog Tags. BigCommerce GET /v2/blog/tags.',
	},
	'blog.updateBlogPost': {
		riskLevel: 'write',
		description: 'Update Blog Post. BigCommerce PUT /v2/blog/posts/{id}.',
	},
	'brands.create': {
		riskLevel: 'write',
		description: 'Create Brand. BigCommerce POST /v3/catalog/brands.',
	},
	'brands.createBrandImage': {
		riskLevel: 'write',
		description:
			'Create Brand Image. BigCommerce POST /v3/catalog/brands/{brand_id}/image.',
	},
	'brands.createBrandMetafield': {
		riskLevel: 'write',
		description:
			'Create Brand Metafield. BigCommerce POST /v3/catalog/brands/{brand_id}/metafields.',
	},
	'brands.createBrandsMetafields': {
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
	'brands.deleteBrandImage': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Brand Image. BigCommerce DELETE /v3/catalog/brands/{brand_id}/image.',
	},
	'brands.deleteBrandMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Brand Metafield. BigCommerce DELETE /v3/catalog/brands/{brand_id}/metafields/{metafield_id}.',
	},
	'brands.deleteBrandsMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/brands/metafields.',
	},
	'brands.deleteV3': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Brands. BigCommerce DELETE /v3/catalog/brands.',
	},
	'brands.get': {
		riskLevel: 'read',
		description: 'Get Brand. BigCommerce GET /v3/catalog/brands/{brand_id}.',
	},
	'brands.getBrandMetafield': {
		riskLevel: 'read',
		description:
			'Get Brand Metafield. BigCommerce GET /v3/catalog/brands/{brand_id}/metafields/{metafield_id}.',
	},
	'brands.getBrandMetafields': {
		riskLevel: 'read',
		description:
			'List Brand Metafields. BigCommerce GET /v3/catalog/brands/{brand_id}/metafields.',
	},
	'brands.getBrandsMetafields': {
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
	'brands.updateBrandMetafield': {
		riskLevel: 'write',
		description:
			'Update Brand Metafield. BigCommerce PUT /v3/catalog/brands/{brand_id}/metafields/{metafield_id}.',
	},
	'brands.updateBrandsMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/catalog/brands/metafields.',
	},
	'carts.addCartLineItems': {
		riskLevel: 'write',
		description:
			'Add Cart Line Items. BigCommerce POST /v3/carts/{cartId}/items.',
	},
	'carts.create': {
		riskLevel: 'write',
		description: 'Create Cart. BigCommerce POST /v3/carts.',
	},
	'carts.createCartMetafield': {
		riskLevel: 'write',
		description:
			'Create Cart Metafield. BigCommerce POST /v3/carts/{cart_id}/metafields.',
	},
	'carts.createCartRedirectURL': {
		riskLevel: 'write',
		description:
			'Create Cart Redirect URL. BigCommerce POST /v3/carts/{cartId}/redirect_urls.',
	},
	'carts.createCartsMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/carts/metafields.',
	},
	'carts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Cart. BigCommerce DELETE /v3/carts/{cartId}.',
	},
	'carts.deleteCartLineItem': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Cart Line Item. BigCommerce DELETE /v3/carts/{cartId}/items/{itemId}.',
	},
	'carts.deleteCartMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Metafield. BigCommerce DELETE /v3/carts/{cart_id}/metafields/{metafield_id}.',
	},
	'carts.deleteCartsMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/carts/metafields.',
	},
	'carts.get': {
		riskLevel: 'read',
		description: 'Get Cart. BigCommerce GET /v3/carts/{cartId}.',
	},
	'carts.getCartMetafield': {
		riskLevel: 'read',
		description:
			'Get Cart Metafield. BigCommerce GET /v3/carts/{cart_id}/metafields/{metafield_id}.',
	},
	'carts.getCartMetafields': {
		riskLevel: 'read',
		description:
			'List Cart Metafields. BigCommerce GET /v3/carts/{cart_id}/metafields.',
	},
	'carts.getCartsMetafields': {
		riskLevel: 'read',
		description: 'List Cart Metafields. BigCommerce GET /v3/carts/metafields.',
	},
	'carts.getChannelCartSettings': {
		riskLevel: 'read',
		description:
			'Get Channel Cart Settings. BigCommerce GET /v3/carts/settings/channels/{channel_id}.',
	},
	'carts.getGlobalCartSettings': {
		riskLevel: 'read',
		description:
			'Get Global Cart Settings. BigCommerce GET /v3/carts/settings.',
	},
	'carts.update': {
		riskLevel: 'write',
		description: 'Update Cart. BigCommerce PUT /v3/carts/{cartId}.',
	},
	'carts.updateCartLineItem': {
		riskLevel: 'write',
		description:
			'Update Cart Line Item. BigCommerce PUT /v3/carts/{cartId}/items/{itemId}.',
	},
	'carts.updateCartMetafield': {
		riskLevel: 'write',
		description:
			'Update Cart Metafield. BigCommerce PUT /v3/carts/{cart_id}/metafields/{metafield_id}.',
	},
	'carts.updateCartsMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/carts/metafields.',
	},
	'carts.updateChannelCartSettings': {
		riskLevel: 'write',
		description:
			'Update Channel Cart Settings. BigCommerce PUT /v3/carts/settings/channels/{channel_id}.',
	},
	'carts.updateGlobalCartSettings': {
		riskLevel: 'write',
		description:
			'Update Global Cart Settings. BigCommerce PUT /v3/carts/settings.',
	},
	'categories.createCategoriesMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/catalog/categories/metafields.',
	},
	'categories.createCategoryImage': {
		riskLevel: 'write',
		description:
			'Create Category Image. BigCommerce POST /v3/catalog/categories/{category_id}/image.',
	},
	'categories.createCategoryMetafield': {
		riskLevel: 'write',
		description:
			'Create Category Metafield. BigCommerce POST /v3/catalog/categories/{category_id}/metafields.',
	},
	'categories.deleteCategoriesMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/categories/metafields.',
	},
	'categories.deleteCategoryImage': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Category Image. BigCommerce DELETE /v3/catalog/categories/{category_id}/image.',
	},
	'categories.deleteCategoryMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Category Metafield. BigCommerce DELETE /v3/catalog/categories/{category_id}/metafields/{metafield_id}.',
	},
	'categories.getCategoriesMetafields': {
		riskLevel: 'read',
		description:
			'List Multiple Category Metafields. BigCommerce GET /v3/catalog/categories/metafields.',
	},
	'categories.getCategoryMetafield': {
		riskLevel: 'read',
		description:
			'Get Category Metafield. BigCommerce GET /v3/catalog/categories/{category_id}/metafields/{metafield_id}.',
	},
	'categories.getCategoryMetafields': {
		riskLevel: 'read',
		description:
			'List Category Metafields. BigCommerce GET /v3/catalog/categories/{category_id}/metafields.',
	},
	'categories.getCategorySortOrders': {
		riskLevel: 'read',
		description:
			'Get Product Sort Order. BigCommerce GET /v3/catalog/categories/{category_id}/products/sort-order.',
	},
	'categories.updateCategoriesMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/catalog/categories/metafields.',
	},
	'categories.updateCategoryMetafield': {
		riskLevel: 'write',
		description:
			'Update Category Metafield. BigCommerce PUT /v3/catalog/categories/{category_id}/metafields/{metafield_id}.',
	},
	'categories.updateCategorySortOrders': {
		riskLevel: 'write',
		description:
			'Update Product Sort Order. BigCommerce PUT /v3/catalog/categories/{category_id}/products/sort-order.',
	},
	'channels.create': {
		riskLevel: 'write',
		description: 'Create Channel. BigCommerce POST /v3/channels.',
	},
	'channels.createChannelListings': {
		riskLevel: 'write',
		description:
			'Create Channel Listings. BigCommerce POST /v3/channels/{channel_id}/listings.',
	},
	'channels.createChannelMenus': {
		riskLevel: 'write',
		description:
			'Create Channel Menus. BigCommerce POST /v3/channels/{channel_id}/channel-menus.',
	},
	'channels.createChannelMetafield': {
		riskLevel: 'write',
		description:
			'Create Channel Metafield. BigCommerce POST /v3/channels/{channel_id}/metafields.',
	},
	'channels.createChannelSite': {
		riskLevel: 'write',
		description:
			'Create Channel Site. BigCommerce POST /v3/channels/{channel_id}/site.',
	},
	'channels.createChannelsMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/channels/metafields.',
	},
	'channels.createMultipleChannelsCurrencyAssignments': {
		riskLevel: 'write',
		description:
			'Create Multiple Channels Currency Assignments. BigCommerce POST /v3/channels/currency-assignments.',
	},
	'channels.createSingleChannelCurrencyAssignments': {
		riskLevel: 'write',
		description:
			'Create Channel Currency Assignments. BigCommerce POST /v3/channels/{channel_id}/currency-assignments.',
	},
	'channels.deleteChannelMenus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Channel Menus. BigCommerce DELETE /v3/channels/{channel_id}/channel-menus.',
	},
	'channels.deleteChannelMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Channel Metafield. BigCommerce DELETE /v3/channels/{channel_id}/metafields/{metafield_id}.',
	},
	'channels.deleteChannelSite': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Channel Site. BigCommerce DELETE /v3/channels/{channel_id}/site.',
	},
	'channels.deleteChannelsMetafields': {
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
	'channels.deleteSingleChannelCurrencyAssignments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Channel Currency Assignments. BigCommerce DELETE /v3/channels/{channel_id}/currency-assignments.',
	},
	'channels.get': {
		riskLevel: 'read',
		description: 'Get Channel. BigCommerce GET /v3/channels/{channel_id}.',
	},
	'channels.getAllCurrencyAssignments': {
		riskLevel: 'read',
		description:
			'List Channels Currency Assignments. BigCommerce GET /v3/channels/currency-assignments.',
	},
	'channels.getChannelActiveTheme': {
		riskLevel: 'read',
		description:
			'Get Channel Active Theme. BigCommerce GET /v3/channels/{channel_id}/active-theme.',
	},
	'channels.getChannelListing': {
		riskLevel: 'read',
		description:
			'Get Channel Listing. BigCommerce GET /v3/channels/{channel_id}/listings/{listing_id}.',
	},
	'channels.getChannelListings': {
		riskLevel: 'read',
		description:
			'List Channel Listings. BigCommerce GET /v3/channels/{channel_id}/listings.',
	},
	'channels.getChannelMenus': {
		riskLevel: 'read',
		description:
			'List Channel Menus. BigCommerce GET /v3/channels/{channel_id}/channel-menus.',
	},
	'channels.getChannelMetafield': {
		riskLevel: 'read',
		description:
			'Get Channel Metafield. BigCommerce GET /v3/channels/{channel_id}/metafields/{metafield_id}.',
	},
	'channels.getChannelMetafields': {
		riskLevel: 'read',
		description:
			'List Channel Metafields. BigCommerce GET /v3/channels/{channel_id}/metafields.',
	},
	'channels.getChannelSite': {
		riskLevel: 'read',
		description:
			'Get Channel Site. BigCommerce GET /v3/channels/{channel_id}/site.',
	},
	'channels.getChannelsMetafields': {
		riskLevel: 'read',
		description:
			'List Channel Metafields. BigCommerce GET /v3/channels/metafields.',
	},
	'channels.getSingleChannelCurrencyAssignments': {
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
	'channels.updateChannelListings': {
		riskLevel: 'write',
		description:
			'Update Channel Listings. BigCommerce PUT /v3/channels/{channel_id}/listings.',
	},
	'channels.updateChannelMetafield': {
		riskLevel: 'write',
		description:
			'Update Channel Metafield. BigCommerce PUT /v3/channels/{channel_id}/metafields/{metafield_id}.',
	},
	'channels.updateChannelSite': {
		riskLevel: 'write',
		description:
			'Update Channel Site. BigCommerce PUT /v3/channels/{channel_id}/site.',
	},
	'channels.updateChannelsMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/channels/metafields.',
	},
	'channels.updateCheckoutUrl': {
		riskLevel: 'write',
		description:
			'Upsert Siteʼs Checkout URL. BigCommerce PUT /v3/channels/{channel_id}/site/checkout-url.',
	},
	'channels.updateMultipleChannelsCurrencyAssignments': {
		riskLevel: 'write',
		description:
			'Update Multiple Channels Currency Assignments. BigCommerce PUT /v3/channels/currency-assignments.',
	},
	'channels.updateSingleChannelCurrencyAssignments': {
		riskLevel: 'write',
		description:
			'Update Channel Currency Assignments. BigCommerce PUT /v3/channels/{channel_id}/currency-assignments.',
	},
	'checkouts.addCheckoutBillingAddress': {
		riskLevel: 'write',
		description:
			'Add Checkout Billing Address. BigCommerce POST /v3/checkouts/{checkoutId}/billing-address.',
	},
	'checkouts.addCheckoutConsignment': {
		riskLevel: 'write',
		description:
			'Add Consignment to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/consignments.',
	},
	'checkouts.addCheckoutCoupon': {
		riskLevel: 'write',
		description:
			'Add Coupon to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/coupons.',
	},
	'checkouts.addCheckoutDiscount': {
		riskLevel: 'write',
		description:
			'Add Discount to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/discounts.',
	},
	'checkouts.checkoutsFeesByCheckoutIdDelete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Order Level Fees from Checkout. BigCommerce DELETE /v3/checkouts/{checkoutId}/fees.',
	},
	'checkouts.checkoutsFeesByCheckoutIdPost': {
		riskLevel: 'write',
		description:
			'Add Order Level Fees to Checkout. BigCommerce POST /v3/checkouts/{checkoutId}/fees.',
	},
	'checkouts.checkoutsFeesByCheckoutIdPut': {
		riskLevel: 'write',
		description:
			'Update Order Level Fees in Checkout. BigCommerce PUT /v3/checkouts/{checkoutId}/fees.',
	},
	'checkouts.createCheckoutToken': {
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
	'checkouts.deleteCheckoutConsignment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Checkout Consignment. BigCommerce DELETE /v3/checkouts/{checkoutId}/consignments/{consignmentId}.',
	},
	'checkouts.deleteCheckoutCoupon': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Checkout Coupon. BigCommerce DELETE /v3/checkouts/{checkoutId}/coupons/{couponCode}.',
	},
	'checkouts.get': {
		riskLevel: 'read',
		description: 'Get Checkout. BigCommerce GET /v3/checkouts/{checkoutId}.',
	},
	'checkouts.getChannelCheckoutSettings': {
		riskLevel: 'read',
		description:
			'Get Channel-Specific Checkout Settings. BigCommerce GET /v3/checkouts/settings/channels/{channelId}.',
	},
	'checkouts.getCheckoutSettings': {
		riskLevel: 'read',
		description:
			'Get Checkout Settings. BigCommerce GET /v3/checkouts/settings.',
	},
	'checkouts.putChannelCheckoutSettings': {
		riskLevel: 'write',
		description:
			'Update Channel-Specific Checkout Settings. BigCommerce PUT /v3/checkouts/settings/channels/{channelId}.',
	},
	'checkouts.update': {
		riskLevel: 'write',
		description:
			'Update Customer Messages. BigCommerce PUT /v3/checkouts/{checkoutId}.',
	},
	'checkouts.updateCheckoutBillingAddress': {
		riskLevel: 'write',
		description:
			'Update Checkout Billing Address. BigCommerce PUT /v3/checkouts/{checkoutId}/billing-address/{addressId}.',
	},
	'checkouts.updateCheckoutConsignment': {
		riskLevel: 'write',
		description:
			'Update Checkout Consignment. BigCommerce PUT /v3/checkouts/{checkoutId}/consignments/{consignmentId}.',
	},
	'checkouts.updateCheckoutSettings': {
		riskLevel: 'write',
		description:
			'Update Checkout Settings. BigCommerce PUT /v3/checkouts/settings.',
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
	'content.deletePages': {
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
	'content.getContentRegions': {
		riskLevel: 'read',
		description: 'List Theme Regions. BigCommerce GET /v3/content/regions.',
	},
	'content.getPage': {
		riskLevel: 'read',
		description: 'Get Page. BigCommerce GET /v3/content/pages/{pageId}.',
	},
	'content.getPageWidgets': {
		riskLevel: 'read',
		description: 'Get Page Snapshot. BigCommerce GET /v3/content/page-widgets.',
	},
	'content.getPages': {
		riskLevel: 'read',
		description: 'List Pages. BigCommerce GET /v3/content/pages.',
	},
	'content.getPlacement': {
		riskLevel: 'read',
		description:
			'Get Placement. BigCommerce GET /v3/content/placements/{uuid}.',
	},
	'content.getPlacements': {
		riskLevel: 'read',
		description: 'List Placements. BigCommerce GET /v3/content/placements.',
	},
	'content.getScript': {
		riskLevel: 'read',
		description: 'Get Script. BigCommerce GET /v3/content/scripts/{uuid}.',
	},
	'content.getScripts': {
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
	'content.getWidgetTemplates': {
		riskLevel: 'read',
		description:
			'List Widget Templates. BigCommerce GET /v3/content/widget-templates.',
	},
	'content.getWidgets': {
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
	'countries.getCountriesCount': {
		riskLevel: 'read',
		description: 'Get Count of Countries. BigCommerce GET /v2/countries/count.',
	},
	'countries.getCountryState': {
		riskLevel: 'read',
		description:
			'Get Countryʼs State. BigCommerce GET /v2/countries/{country_id}/states/{id}.',
	},
	'countries.getCountryStates': {
		riskLevel: 'read',
		description:
			'List Countryʼs States. BigCommerce GET /v2/countries/{country_id}/states.',
	},
	'countries.getCountryStatesCount': {
		riskLevel: 'read',
		description:
			'Get Count of Country’s States. BigCommerce GET /v2/countries/{country_id}/states/count.',
	},
	'countries.getStates': {
		riskLevel: 'read',
		description: 'List States. BigCommerce GET /v2/countries/states.',
	},
	'countries.getStatesCount': {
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
	'coupons.deleteV2': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete All Coupons. BigCommerce DELETE /v2/coupons.',
	},
	'coupons.getCouponsCount': {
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
	'currencies.deleteV2': {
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
	'customerGroups.getCustomerGroupsCount': {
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
	'customers.createCustomerMetafields': {
		riskLevel: 'write',
		description:
			'Create Customer Metafields. BigCommerce POST /v3/customers/{customerId}/metafields.',
	},
	'customers.createCustomersAddresses': {
		riskLevel: 'write',
		description:
			'Create Customer Address. BigCommerce POST /v3/customers/addresses.',
	},
	'customers.createCustomersAttributes': {
		riskLevel: 'write',
		description:
			'Create Customer Attribute. BigCommerce POST /v3/customers/attributes.',
	},
	'customers.createCustomersMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/customers/metafields.',
	},
	'customers.createSubscriber': {
		riskLevel: 'write',
		description:
			'Create Subscriber. BigCommerce POST /v3/customers/subscribers.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Customers. BigCommerce DELETE /v3/customers.',
	},
	'customers.deleteCustomerMetafieldsId': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Customer Metafield. BigCommerce DELETE /v3/customers/{customerId}/metafields/{metafieldId}.',
	},
	'customers.deleteCustomersAddresses': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Customer Address. BigCommerce DELETE /v3/customers/addresses.',
	},
	'customers.deleteCustomersAttributeValues': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Customer Attribute Values. BigCommerce DELETE /v3/customers/attribute-values.',
	},
	'customers.deleteCustomersAttributes': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Customer Attributes. BigCommerce DELETE /v3/customers/attributes.',
	},
	'customers.deleteCustomersMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/customers/metafields.',
	},
	'customers.deleteSubscriber': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Subscriber. BigCommerce DELETE /v3/customers/subscribers/{subscriber_id}.',
	},
	'customers.deleteSubscribers': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Subscribers. BigCommerce DELETE /v3/customers/subscribers.',
	},
	'customers.getAllCustomersMetafields': {
		riskLevel: 'read',
		description:
			'List Customer Metafields. BigCommerce GET /v3/customers/metafields.',
	},
	'customers.getCustomerConsent': {
		riskLevel: 'read',
		description:
			'Get Customer Consent. BigCommerce GET /v3/customers/{customerId}/consent.',
	},
	'customers.getCustomerStoredInstruments': {
		riskLevel: 'read',
		description:
			'List Stored Instruments. BigCommerce GET /v3/customers/{customerId}/stored-instruments.',
	},
	'customers.getCustomersAddresses': {
		riskLevel: 'read',
		description:
			'List Customer Addresses. BigCommerce GET /v3/customers/addresses.',
	},
	'customers.getCustomersAttributeValues': {
		riskLevel: 'read',
		description:
			'List Customer Attribute Values. BigCommerce GET /v3/customers/attribute-values.',
	},
	'customers.getCustomersAttributes': {
		riskLevel: 'read',
		description:
			'List Customer Attributes. BigCommerce GET /v3/customers/attributes.',
	},
	'customers.getCustomersFormFieldValues': {
		riskLevel: 'read',
		description:
			'List Customer Form Field Values. BigCommerce GET /v3/customers/form-field-values.',
	},
	'customers.getCustomersMetafields': {
		riskLevel: 'read',
		description:
			'List Customer Metafields. BigCommerce GET /v3/customers/{customerId}/metafields.',
	},
	'customers.getCustomersSettings': {
		riskLevel: 'read',
		description:
			'Get Customer Settings. BigCommerce GET /v3/customers/settings.',
	},
	'customers.getCustomersSettingsChannel': {
		riskLevel: 'read',
		description:
			'Get Customer Settings per Channel. BigCommerce GET /v3/customers/settings/channels/{channel_id}.',
	},
	'customers.getMetafieldsCustomerId': {
		riskLevel: 'read',
		description:
			'Get Customer Metafield. BigCommerce GET /v3/customers/{customerId}/metafields/{metafieldId}.',
	},
	'customers.getSubscriber': {
		riskLevel: 'read',
		description:
			'Get Subscriber. BigCommerce GET /v3/customers/subscribers/{subscriber_id}.',
	},
	'customers.getSubscribers': {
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
	'customers.updateCustomerConsent': {
		riskLevel: 'write',
		description:
			'Update Customer Consent. BigCommerce PUT /v3/customers/{customerId}/consent.',
	},
	'customers.updateCustomerMetafield': {
		riskLevel: 'write',
		description:
			'Update Metafield. BigCommerce PUT /v3/customers/{customerId}/metafields/{metafieldId}.',
	},
	'customers.updateCustomersAddresses': {
		riskLevel: 'write',
		description:
			'Update Customer Address. BigCommerce PUT /v3/customers/addresses.',
	},
	'customers.updateCustomersAttributes': {
		riskLevel: 'write',
		description:
			'Update Customer Attribute. BigCommerce PUT /v3/customers/attributes.',
	},
	'customers.updateCustomersMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/customers/metafields.',
	},
	'customers.updateCustomersSettings': {
		riskLevel: 'write',
		description:
			'Update Customer Settings. BigCommerce PUT /v3/customers/settings.',
	},
	'customers.updateCustomersSettingsChannel': {
		riskLevel: 'write',
		description:
			'Update Customer Settings per Channel. BigCommerce PUT /v3/customers/settings/channels/{channel_id}.',
	},
	'customers.updateSubscriber': {
		riskLevel: 'write',
		description:
			'Update Subscriber. BigCommerce PUT /v3/customers/subscribers/{subscriber_id}.',
	},
	'customers.upsertCustomersAttributeValues': {
		riskLevel: 'write',
		description:
			'Upsert Customer Attribute Values. BigCommerce PUT /v3/customers/attribute-values.',
	},
	'customers.validateCustomerCredentials': {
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
	'giftCertificates.deleteV2': {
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
	'inventory.deleteLocations': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Locations. BigCommerce DELETE /v3/inventory/locations.',
	},
	'inventory.deleteLocationsMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/inventory/locations/metafields.',
	},
	'inventory.getInventoryItems': {
		riskLevel: 'read',
		description:
			'List Inventory at Locations. BigCommerce GET /v3/inventory/items.',
	},
	'inventory.getLocationInventoryItems': {
		riskLevel: 'read',
		description:
			'Get Inventory at Location. BigCommerce GET /v3/inventory/locations/{location_id}/items.',
	},
	'inventory.getLocationMetafield': {
		riskLevel: 'read',
		description:
			'Get Metafield. BigCommerce GET /v3/inventory/locations/{location_id}/metafields/{metafield_id}.',
	},
	'inventory.getLocationMetafields': {
		riskLevel: 'read',
		description:
			'List Metafields. BigCommerce GET /v3/inventory/locations/{location_id}/metafields.',
	},
	'inventory.getLocations': {
		riskLevel: 'read',
		description: 'List Locations. BigCommerce GET /v3/inventory/locations.',
	},
	'inventory.getLocationsMetafields': {
		riskLevel: 'read',
		description:
			'List Metafields. BigCommerce GET /v3/inventory/locations/metafields.',
	},
	'inventory.postRelativeAdjustment': {
		riskLevel: 'write',
		description:
			'Relative Adjustment. BigCommerce POST /v3/inventory/adjustments/relative.',
	},
	'inventory.putAbsoluteAdjustment': {
		riskLevel: 'write',
		description:
			'Absolute Adjustment. BigCommerce PUT /v3/inventory/adjustments/absolute.',
	},
	'inventory.putLocationInventoryItems': {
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
	'marketing.getAbandonedCartEmailTemplates': {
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
	'marketing.getEmailTemplates': {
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
	'orderStatuses.getOrderStatusesStatus': {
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
	'orders.createOrderMetafield': {
		riskLevel: 'write',
		description:
			'Create Metafields. BigCommerce POST /v3/orders/{order_id}/metafields.',
	},
	'orders.createOrderRefund': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create Refund. BigCommerce POST /v3/orders/{order_id}/payment_actions/refunds.',
	},
	'orders.createOrderRefundQuotes': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create Refund Quote. BigCommerce POST /v3/orders/{order_id}/payment_actions/refund_quotes.',
	},
	'orders.createOrderShipments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create Order Shipment. BigCommerce POST /v2/orders/{order_id}/shipments.',
	},
	'orders.createOrdersMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/orders/metafields.',
	},
	'orders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Archive Order. BigCommerce DELETE /v2/orders/{order_id}.',
	},
	'orders.deleteOrderMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Metafield. BigCommerce DELETE /v3/orders/{order_id}/metafields/{metafield_id}.',
	},
	'orders.deleteOrderShipment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Order Shipment. BigCommerce DELETE /v2/orders/{order_id}/shipments/{shipment_id}.',
	},
	'orders.deleteOrderShipments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Order Shipments. BigCommerce DELETE /v2/orders/{order_id}/shipments.',
	},
	'orders.deleteOrdersMetafields': {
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
	'orders.deleteV2': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete All Orders. BigCommerce DELETE /v2/orders.',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Get Order. BigCommerce GET /v2/orders/{order_id}.',
	},
	'orders.getChannelOrderSettings': {
		riskLevel: 'read',
		description:
			'Get Channel Order Settings. BigCommerce GET /v3/orders/settings/channels/{channel_id}.',
	},
	'orders.getGlobalOrderSettings': {
		riskLevel: 'read',
		description:
			'Get Global Order Settings. BigCommerce GET /v3/orders/settings.',
	},
	'orders.getOrderConsignmentShippingQuotes': {
		riskLevel: 'read',
		description:
			'List Consignment Shipping Quotes. BigCommerce GET /v2/orders/{order_id}/consignments/shipping/{shipping_consignment_id}/shipping_quotes.',
	},
	'orders.getOrderConsignments': {
		riskLevel: 'read',
		description:
			'List Consignments. BigCommerce GET /v2/orders/{order_id}/consignments.',
	},
	'orders.getOrderCoupons': {
		riskLevel: 'read',
		description:
			'List Order Coupons. BigCommerce GET /v2/orders/{order_id}/coupons.',
	},
	'orders.getOrderFees': {
		riskLevel: 'read',
		description: 'List Fees. BigCommerce GET /v2/orders/{order_id}/fees.',
	},
	'orders.getOrderMessages': {
		riskLevel: 'read',
		description:
			'List Order Messages. BigCommerce GET /v2/orders/{order_id}/messages.',
	},
	'orders.getOrderMetafield': {
		riskLevel: 'read',
		description:
			'Get Metafield. BigCommerce GET /v3/orders/{order_id}/metafields/{metafield_id}.',
	},
	'orders.getOrderMetafields': {
		riskLevel: 'read',
		description:
			'List Order Metafields. BigCommerce GET /v3/orders/{order_id}/metafields.',
	},
	'orders.getOrderProduct': {
		riskLevel: 'read',
		description:
			'Get Order Product. BigCommerce GET /v2/orders/{order_id}/products/{product_id}.',
	},
	'orders.getOrderProducts': {
		riskLevel: 'read',
		description:
			'List Order Products. BigCommerce GET /v2/orders/{order_id}/products.',
	},
	'orders.getOrderRefund': {
		riskLevel: 'read',
		description:
			'Get Refund. BigCommerce GET /v3/orders/payment_actions/refunds/{refund_id}.',
	},
	'orders.getOrderRefundById': {
		riskLevel: 'read',
		description:
			'Get Order Refund. BigCommerce GET /v3/orders/{order_id}/payment_actions/refunds/{refund_id}.',
	},
	'orders.getOrderRefunds': {
		riskLevel: 'read',
		description:
			'List Refunds for Order. BigCommerce GET /v3/orders/{order_id}/payment_actions/refunds.',
	},
	'orders.getOrderShipment': {
		riskLevel: 'read',
		description:
			'Get Shipment. BigCommerce GET /v2/orders/{order_id}/shipments/{shipment_id}.',
	},
	'orders.getOrderShipments': {
		riskLevel: 'read',
		description:
			'List Order Shipments. BigCommerce GET /v2/orders/{order_id}/shipments.',
	},
	'orders.getOrderShipmentsCount': {
		riskLevel: 'read',
		description:
			'Get Count of Order Shipments. BigCommerce GET /v2/orders/{order_id}/shipments/count.',
	},
	'orders.getOrderShippingAddress': {
		riskLevel: 'read',
		description:
			'Get Shipping Address. BigCommerce GET /v2/orders/{order_id}/shipping_addresses/{id}.',
	},
	'orders.getOrderShippingAddressShippingQuotes': {
		riskLevel: 'read',
		description:
			'List Order Shipping Quotes. BigCommerce GET /v2/orders/{order_id}/shipping_addresses/{shipping_address_id}/shipping_quotes.',
	},
	'orders.getOrderShippingAddresses': {
		riskLevel: 'read',
		description:
			'List Order Shipping Addresses. BigCommerce GET /v2/orders/{order_id}/shipping_addresses.',
	},
	'orders.getOrderTaxes': {
		riskLevel: 'read',
		description:
			'List Order Taxes. BigCommerce GET /v2/orders/{order_id}/taxes.',
	},
	'orders.getOrderTransactions': {
		riskLevel: 'read',
		description:
			'List Transactions. BigCommerce GET /v3/orders/{order_id}/transactions.',
	},
	'orders.getOrdersCount': {
		riskLevel: 'read',
		description: 'Get Count of Orders. BigCommerce GET /v2/orders/count.',
	},
	'orders.getOrdersMetafields': {
		riskLevel: 'read',
		description:
			'List Order Metafields. BigCommerce GET /v3/orders/metafields.',
	},
	'orders.getOrdersRefunds': {
		riskLevel: 'read',
		description:
			'List Refunds. BigCommerce GET /v3/orders/payment_actions/refunds.',
	},
	'orders.getPickup': {
		riskLevel: 'read',
		description: 'List Pickups. BigCommerce GET /v3/orders/pickups.',
	},
	'orders.list': {
		riskLevel: 'read',
		description: 'List Orders. BigCommerce GET /v2/orders.',
	},
	'orders.postPickup': {
		riskLevel: 'write',
		description: 'Create Pickups. BigCommerce POST /v3/orders/pickups.',
	},
	'orders.putPickup': {
		riskLevel: 'write',
		description: 'Update Pickups. BigCommerce PUT /v3/orders/pickups.',
	},
	'orders.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update Order. BigCommerce PUT /v2/orders/{order_id}.',
	},
	'orders.updateChannelOrderSettings': {
		riskLevel: 'write',
		description:
			'Update Channel Order Settings. BigCommerce PUT /v3/orders/settings/channels/{channel_id}.',
	},
	'orders.updateGlobalOrderSettings': {
		riskLevel: 'write',
		description:
			'Update Global Order Settings. BigCommerce PUT /v3/orders/settings.',
	},
	'orders.updateOrderMetafield': {
		riskLevel: 'write',
		description:
			'Update Metafield. BigCommerce PUT /v3/orders/{order_id}/metafields/{metafield_id}.',
	},
	'orders.updateOrderShipment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update Shipment. BigCommerce PUT /v2/orders/{order_id}/shipments/{shipment_id}.',
	},
	'orders.updateOrderShippingAddress': {
		riskLevel: 'write',
		description:
			'Update Shipping Address. BigCommerce PUT /v2/orders/{order_id}/shipping_addresses/{id}.',
	},
	'orders.updateOrdersMetafields': {
		riskLevel: 'write',
		description:
			'Update Multiple Metafields. BigCommerce PUT /v3/orders/metafields.',
	},
	'orders.voidOrderPayment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Void. BigCommerce POST /v3/orders/{order_id}/payment_actions/void.',
	},
	'payments.createPaymentAccessToken': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create Payment Access Token. BigCommerce POST /v3/payments/access_tokens.',
	},
	'payments.getPaymentMethods': {
		riskLevel: 'read',
		description:
			'List Accepted Payment Methods. BigCommerce GET /v3/payments/methods.',
	},
	'pickup.deletePickupMethods': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Pickup Methods. BigCommerce DELETE /v3/pickup/methods.',
	},
	'pickup.getPickupMethods': {
		riskLevel: 'read',
		description: 'List Pickup Methods. BigCommerce GET /v3/pickup/methods.',
	},
	'pickup.postPickupMethods': {
		riskLevel: 'write',
		description: 'Create Pickup Methods. BigCommerce POST /v3/pickup/methods.',
	},
	'pickup.postPickupOptions': {
		riskLevel: 'write',
		description:
			'Find Available Pickup Options. BigCommerce POST /v3/pickup/options.',
	},
	'pickup.putPickupMethods': {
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
	'pricelists.deletePriceListAssignments': {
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
	'pricelists.deletePriceListRecords': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Price List Record. BigCommerce DELETE /v3/pricelists/{price_list_id}/records.',
	},
	'pricelists.deleteV3': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete All Price Lists. BigCommerce DELETE /v3/pricelists.',
	},
	'pricelists.get': {
		riskLevel: 'read',
		description:
			'Get Price List. BigCommerce GET /v3/pricelists/{price_list_id}.',
	},
	'pricelists.getListOfPriceListAssignments': {
		riskLevel: 'read',
		description:
			'Get Price List Assignments. BigCommerce GET /v3/pricelists/assignments.',
	},
	'pricelists.getPriceListRecord': {
		riskLevel: 'read',
		description:
			'Get Price Record by Currency Code. BigCommerce GET /v3/pricelists/{price_list_id}/records/{variant_id}/{currency_code}.',
	},
	'pricelists.getPriceListRecords': {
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
	'products.createProductComplexRule': {
		riskLevel: 'write',
		description:
			'Create Complex Rule. BigCommerce POST /v3/catalog/products/{product_id}/complex-rules.',
	},
	'products.createProductCustomField': {
		riskLevel: 'write',
		description:
			'Create Product Custom Field. BigCommerce POST /v3/catalog/products/{product_id}/custom-fields.',
	},
	'products.createProductImage': {
		riskLevel: 'write',
		description:
			'Create Product Image. BigCommerce POST /v3/catalog/products/{product_id}/images.',
	},
	'products.createProductMetafield': {
		riskLevel: 'write',
		description:
			'Create Product Metafield. BigCommerce POST /v3/catalog/products/{product_id}/metafields.',
	},
	'products.createProductModifier': {
		riskLevel: 'write',
		description:
			'Create Product Modifier. BigCommerce POST /v3/catalog/products/{product_id}/modifiers.',
	},
	'products.createProductModifierImage': {
		riskLevel: 'write',
		description:
			'Create Product Modifier Image. BigCommerce POST /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}/image.',
	},
	'products.createProductModifierValue': {
		riskLevel: 'write',
		description:
			'Create Product Modifier Value. BigCommerce POST /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values.',
	},
	'products.createProductReview': {
		riskLevel: 'write',
		description:
			'Create Product Review. BigCommerce POST /v3/catalog/products/{product_id}/reviews.',
	},
	'products.createProductVariant': {
		riskLevel: 'write',
		description:
			'Create Product Variant. BigCommerce POST /v3/catalog/products/{product_id}/variants.',
	},
	'products.createProductVariantImage': {
		riskLevel: 'write',
		description:
			'Create Product Variant Image. BigCommerce POST /v3/catalog/products/{product_id}/variants/{variant_id}/image.',
	},
	'products.createProductVariantMetafield': {
		riskLevel: 'write',
		description:
			'Create Product Variant Metafield. BigCommerce POST /v3/catalog/products/{product_id}/variants/{variant_id}/metafields.',
	},
	'products.createProductVariantOption': {
		riskLevel: 'write',
		description:
			'Create Product Variant Option. BigCommerce POST /v3/catalog/products/{product_id}/options.',
	},
	'products.createProductVariantOptionValue': {
		riskLevel: 'write',
		description:
			'Create Product Variant Option Value. BigCommerce POST /v3/catalog/products/{product_id}/options/{option_id}/values.',
	},
	'products.createProductVideo': {
		riskLevel: 'write',
		description:
			'Create Product Video. BigCommerce POST /v3/catalog/products/{product_id}/videos.',
	},
	'products.createProductsCategoryAssignments': {
		riskLevel: 'write',
		description:
			'Create Products Category Assignments. BigCommerce PUT /v3/catalog/products/category-assignments.',
	},
	'products.createProductsChannelAssignments': {
		riskLevel: 'write',
		description:
			'Create Products Channel Assignments. BigCommerce PUT /v3/catalog/products/channel-assignments.',
	},
	'products.createProductsMetafields': {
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
	'products.deleteProductComplexRule': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Complex Rule. BigCommerce DELETE /v3/catalog/products/{product_id}/complex-rules/{complex_rule_id}.',
	},
	'products.deleteProductCustomField': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Custom Field. BigCommerce DELETE /v3/catalog/products/{product_id}/custom-fields/{custom_field_id}.',
	},
	'products.deleteProductImage': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Image. BigCommerce DELETE /v3/catalog/products/{product_id}/images/{image_id}.',
	},
	'products.deleteProductMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Metafield. BigCommerce DELETE /v3/catalog/products/{product_id}/metafields/{metafield_id}.',
	},
	'products.deleteProductModifier': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Modifier. BigCommerce DELETE /v3/catalog/products/{product_id}/modifiers/{modifier_id}.',
	},
	'products.deleteProductModifierValue': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Modifier Value. BigCommerce DELETE /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}.',
	},
	'products.deleteProductReview': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Review. BigCommerce DELETE /v3/catalog/products/{product_id}/reviews/{review_id}.',
	},
	'products.deleteProductVariant': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Variant. BigCommerce DELETE /v3/catalog/products/{product_id}/variants/{variant_id}.',
	},
	'products.deleteProductVariantMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Variant Metafield. BigCommerce DELETE /v3/catalog/products/{product_id}/variants/{variant_id}/metafields/{metafield_id}.',
	},
	'products.deleteProductVariantOption': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Variant Option. BigCommerce DELETE /v3/catalog/products/{product_id}/options/{option_id}.',
	},
	'products.deleteProductVariantOptionValue': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Variant Option Value. BigCommerce DELETE /v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}.',
	},
	'products.deleteProductVideo': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Video. BigCommerce DELETE /v3/catalog/products/{product_id}/videos/{id}.',
	},
	'products.deleteProductsCategoryAssignments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Products Category Assignments. BigCommerce DELETE /v3/catalog/products/category-assignments.',
	},
	'products.deleteProductsChannelAssignments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Products Channel Assignments. BigCommerce DELETE /v3/catalog/products/channel-assignments.',
	},
	'products.deleteProductsMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/products/metafields.',
	},
	'products.deleteV3': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Products. BigCommerce DELETE /v3/catalog/products.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Get Product. BigCommerce GET /v3/catalog/products/{product_id}.',
	},
	'products.getAllBulkPricingRules': {
		riskLevel: 'read',
		description:
			'List Bulk Pricing Rules. BigCommerce GET /v3/catalog/products/{product_id}/bulk-pricing-rules.',
	},
	'products.getBulkPricingRule': {
		riskLevel: 'read',
		description:
			'Get Bulk Pricing Rule. BigCommerce GET /v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}.',
	},
	'products.getProductComplexRule': {
		riskLevel: 'read',
		description:
			'Get Product Complex Rule. BigCommerce GET /v3/catalog/products/{product_id}/complex-rules/{complex_rule_id}.',
	},
	'products.getProductComplexRules': {
		riskLevel: 'read',
		description:
			'List Complex Rules. BigCommerce GET /v3/catalog/products/{product_id}/complex-rules.',
	},
	'products.getProductCustomField': {
		riskLevel: 'read',
		description:
			'Get Product Custom Field. BigCommerce GET /v3/catalog/products/{product_id}/custom-fields/{custom_field_id}.',
	},
	'products.getProductCustomFields': {
		riskLevel: 'read',
		description:
			'List Product Custom Fields. BigCommerce GET /v3/catalog/products/{product_id}/custom-fields.',
	},
	'products.getProductImage': {
		riskLevel: 'read',
		description:
			'Get Product Image. BigCommerce GET /v3/catalog/products/{product_id}/images/{image_id}.',
	},
	'products.getProductImages': {
		riskLevel: 'read',
		description:
			'List Product Images. BigCommerce GET /v3/catalog/products/{product_id}/images.',
	},
	'products.getProductMetafield': {
		riskLevel: 'read',
		description:
			'Get Product Metafield. BigCommerce GET /v3/catalog/products/{product_id}/metafields/{metafield_id}.',
	},
	'products.getProductMetafields': {
		riskLevel: 'read',
		description:
			'List Product Metafields. BigCommerce GET /v3/catalog/products/{product_id}/metafields.',
	},
	'products.getProductModifier': {
		riskLevel: 'read',
		description:
			'Get Product Modifier. BigCommerce GET /v3/catalog/products/{product_id}/modifiers/{modifier_id}.',
	},
	'products.getProductModifierValue': {
		riskLevel: 'read',
		description:
			'Get Product Modifier Value. BigCommerce GET /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}.',
	},
	'products.getProductModifierValues': {
		riskLevel: 'read',
		description:
			'List Product Modifier Values. BigCommerce GET /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values.',
	},
	'products.getProductModifiers': {
		riskLevel: 'read',
		description:
			'List Product Modifiers. BigCommerce GET /v3/catalog/products/{product_id}/modifiers.',
	},
	'products.getProductReview': {
		riskLevel: 'read',
		description:
			'Get Product Review. BigCommerce GET /v3/catalog/products/{product_id}/reviews/{review_id}.',
	},
	'products.getProductReviews': {
		riskLevel: 'read',
		description:
			'List Product Reviews. BigCommerce GET /v3/catalog/products/{product_id}/reviews.',
	},
	'products.getProductVariant': {
		riskLevel: 'read',
		description:
			'Get Product Variant. BigCommerce GET /v3/catalog/products/{product_id}/variants/{variant_id}.',
	},
	'products.getProductVariantMetafield': {
		riskLevel: 'read',
		description:
			'Get Product Variant Metafield. BigCommerce GET /v3/catalog/products/{product_id}/variants/{variant_id}/metafields/{metafield_id}.',
	},
	'products.getProductVariantMetafields': {
		riskLevel: 'read',
		description:
			'List Product Variant Metafields. BigCommerce GET /v3/catalog/products/{product_id}/variants/{variant_id}/metafields.',
	},
	'products.getProductVariantOption': {
		riskLevel: 'read',
		description:
			'Get Product Variant Option. BigCommerce GET /v3/catalog/products/{product_id}/options/{option_id}.',
	},
	'products.getProductVariantOptionValue': {
		riskLevel: 'read',
		description:
			'Get Product Variant Option Value. BigCommerce GET /v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}.',
	},
	'products.getProductVariantOptionValues': {
		riskLevel: 'read',
		description:
			'List Product Variant Option Values. BigCommerce GET /v3/catalog/products/{product_id}/options/{option_id}/values.',
	},
	'products.getProductVariantOptions': {
		riskLevel: 'read',
		description:
			'List Product Variant Options. BigCommerce GET /v3/catalog/products/{product_id}/options.',
	},
	'products.getProductVariants': {
		riskLevel: 'read',
		description:
			'List Product Variants. BigCommerce GET /v3/catalog/products/{product_id}/variants.',
	},
	'products.getProductVideo': {
		riskLevel: 'read',
		description:
			'Get Product Video. BigCommerce GET /v3/catalog/products/{product_id}/videos/{id}.',
	},
	'products.getProductVideos': {
		riskLevel: 'read',
		description:
			'List Product Videos. BigCommerce GET /v3/catalog/products/{product_id}/videos.',
	},
	'products.getProductsCategoryAssignments': {
		riskLevel: 'read',
		description:
			'List Products Category Assignments. BigCommerce GET /v3/catalog/products/category-assignments.',
	},
	'products.getProductsChannelAssignments': {
		riskLevel: 'read',
		description:
			'List Products Channel Assignments. BigCommerce GET /v3/catalog/products/channel-assignments.',
	},
	'products.getProductsMetafields': {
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
	'products.updateProductComplexRule': {
		riskLevel: 'write',
		description:
			'Update Product Complex Rule. BigCommerce PUT /v3/catalog/products/{product_id}/complex-rules/{complex_rule_id}.',
	},
	'products.updateProductCustomField': {
		riskLevel: 'write',
		description:
			'Update Product Custom Field. BigCommerce PUT /v3/catalog/products/{product_id}/custom-fields/{custom_field_id}.',
	},
	'products.updateProductImage': {
		riskLevel: 'write',
		description:
			'Update Product Image. BigCommerce PUT /v3/catalog/products/{product_id}/images/{image_id}.',
	},
	'products.updateProductMetafield': {
		riskLevel: 'write',
		description:
			'Update Product Metafield. BigCommerce PUT /v3/catalog/products/{product_id}/metafields/{metafield_id}.',
	},
	'products.updateProductModifier': {
		riskLevel: 'write',
		description:
			'Update Product Modifier. BigCommerce PUT /v3/catalog/products/{product_id}/modifiers/{modifier_id}.',
	},
	'products.updateProductModifierValue': {
		riskLevel: 'write',
		description:
			'Update Product Modifier Value. BigCommerce PUT /v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}.',
	},
	'products.updateProductReview': {
		riskLevel: 'write',
		description:
			'Update Product Review. BigCommerce PUT /v3/catalog/products/{product_id}/reviews/{review_id}.',
	},
	'products.updateProductVariant': {
		riskLevel: 'write',
		description:
			'Update Product Variant. BigCommerce PUT /v3/catalog/products/{product_id}/variants/{variant_id}.',
	},
	'products.updateProductVariantMetafield': {
		riskLevel: 'write',
		description:
			'Update Product Variant Metafields. BigCommerce PUT /v3/catalog/products/{product_id}/variants/{variant_id}/metafields/{metafield_id}.',
	},
	'products.updateProductVariantOption': {
		riskLevel: 'write',
		description:
			'Update Product Variant Option. BigCommerce PUT /v3/catalog/products/{product_id}/options/{option_id}.',
	},
	'products.updateProductVariantOptionValue': {
		riskLevel: 'write',
		description:
			'Update Product Variant Option Value. BigCommerce PUT /v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}.',
	},
	'products.updateProductVideo': {
		riskLevel: 'write',
		description:
			'Update Product Video. BigCommerce PUT /v3/catalog/products/{product_id}/videos/{id}.',
	},
	'products.updateProductsMetafields': {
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
	'promotions.createPromotionCode': {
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
	'promotions.deleteCouponCodes': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Coupon Codes. BigCommerce DELETE /v3/promotions/{promotion_id}/codes.',
	},
	'promotions.deleteV3': {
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
	'promotions.getGlobalPromotionSettings': {
		riskLevel: 'read',
		description:
			'Get Global Promotion Settings. BigCommerce GET /v3/promotions/settings.',
	},
	'promotions.getLatestPromotionTask': {
		riskLevel: 'read',
		description:
			'Get Latest Promotion Task. BigCommerce GET /v3/promotions/latest-task.',
	},
	'promotions.getPromotionCodes': {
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
	'promotions.updateGlobalPromotionSettings': {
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
	'segments.deleteShopperProfile': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove Shopper Profiles from Segment. BigCommerce DELETE /v3/segments/{segmentId}/shopper-profiles.',
	},
	'segments.deleteStoreSegment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Segments. BigCommerce DELETE /v3/segments.',
	},
	'segments.getPaginatedSegmentsList': {
		riskLevel: 'read',
		description: 'List Segments. BigCommerce GET /v3/segments.',
	},
	'segments.getSegmentProfiles': {
		riskLevel: 'read',
		description:
			'List Shopper Profiles in Segment. BigCommerce GET /v3/segments/{segmentId}/shopper-profiles.',
	},
	'segments.postShopperProfile': {
		riskLevel: 'write',
		description:
			'Add Shopper Profiles to Segment. BigCommerce POST /v3/segments/{segmentId}/shopper-profiles.',
	},
	'segments.putSegmentObjects': {
		riskLevel: 'write',
		description: 'Update Segments. BigCommerce PUT /v3/segments.',
	},
	'segments.segmentsPostRequest': {
		riskLevel: 'write',
		description: 'Create Segments. BigCommerce POST /v3/segments.',
	},
	'settings.createSettingsFaviconImage': {
		riskLevel: 'write',
		description:
			'Create Favicon Image. BigCommerce POST /v3/settings/favicon/image.',
	},
	'settings.createSettingsLogoImage': {
		riskLevel: 'write',
		description: 'Create Logo Image. BigCommerce POST /v3/settings/logo/image.',
	},
	'settings.getAnalyticsProvider': {
		riskLevel: 'read',
		description:
			'Get Web Analytics Provider. BigCommerce GET /v3/settings/analytics/{id}.',
	},
	'settings.getAnalyticsProviders': {
		riskLevel: 'read',
		description:
			'List Web Analytics Providers. BigCommerce GET /v3/settings/analytics.',
	},
	'settings.getSettingsAvailableFilters': {
		riskLevel: 'read',
		description:
			'List Available Filters. BigCommerce GET /v3/settings/search/filters/available.',
	},
	'settings.getSettingsCatalog': {
		riskLevel: 'read',
		description: 'Get Catalog Settings. BigCommerce GET /v3/settings/catalog.',
	},
	'settings.getSettingsEmailStatuses': {
		riskLevel: 'read',
		description:
			'Get Transactional Email Settings. BigCommerce GET /v3/settings/email-statuses.',
	},
	'settings.getSettingsEnabledSearchFilters': {
		riskLevel: 'read',
		description:
			'List Enabled Filters. BigCommerce GET /v3/settings/search/filters.',
	},
	'settings.getSettingsFiltersContexts': {
		riskLevel: 'read',
		description:
			'List Contextual Filters. BigCommerce GET /v3/settings/search/filters/contexts.',
	},
	'settings.getSettingsInventory': {
		riskLevel: 'read',
		description:
			'Get Inventory Settings. BigCommerce GET /v3/settings/inventory.',
	},
	'settings.getSettingsInventoryNotifications': {
		riskLevel: 'read',
		description:
			'Get Inventory Notifications Settings. BigCommerce GET /v3/settings/inventory/notifications.',
	},
	'settings.getSettingsLocale': {
		riskLevel: 'read',
		description:
			'Get Locale Settings. BigCommerce GET /v3/settings/store/locale.',
	},
	'settings.getSettingsLogo': {
		riskLevel: 'read',
		description: 'Get Store Logo Settings. BigCommerce GET /v3/settings/logo.',
	},
	'settings.getSettingsMeasurementUnits': {
		riskLevel: 'read',
		description:
			'Get Units of Measurement Settings. BigCommerce GET /v3/settings/store/units-of-measurement.',
	},
	'settings.getSettingsRobotsTxt': {
		riskLevel: 'read',
		description:
			'Get Robots.txt Settings. BigCommerce GET /v3/settings/storefront/robotstxt.',
	},
	'settings.getSettingsStoreProfile': {
		riskLevel: 'read',
		description:
			'Get Store Profile Settings. BigCommerce GET /v3/settings/store/profile.',
	},
	'settings.getSettingsStorefrontCategory': {
		riskLevel: 'read',
		description:
			'Get Storefront Category Settings. BigCommerce GET /v3/settings/storefront/category.',
	},
	'settings.getSettingsStorefrontProduct': {
		riskLevel: 'read',
		description:
			'Get Storefront Product Settings. BigCommerce GET /v3/settings/storefront/product.',
	},
	'settings.getSettingsStorefrontSearch': {
		riskLevel: 'read',
		description:
			'Get Storefront Search Settings. BigCommerce GET /v3/settings/storefront/search.',
	},
	'settings.getSettingsStorefrontSecurity': {
		riskLevel: 'read',
		description:
			'Get Storefront Security Settings. BigCommerce GET /v3/settings/storefront/security.',
	},
	'settings.getSettingsStorefrontSeo': {
		riskLevel: 'read',
		description:
			'Get Storefront SEO Settings. BigCommerce GET /v3/settings/storefront/seo.',
	},
	'settings.getSettingsStorefrontStatus': {
		riskLevel: 'read',
		description:
			'Get Storefront Status. BigCommerce GET /v3/settings/storefront/status.',
	},
	'settings.updateAnalyticsProvider': {
		riskLevel: 'write',
		description:
			'Update Web Analytics Provider. BigCommerce PUT /v3/settings/analytics/{id}.',
	},
	'settings.updateSettingsCatalog': {
		riskLevel: 'write',
		description:
			'Update Catalog Settings. BigCommerce PUT /v3/settings/catalog.',
	},
	'settings.updateSettingsEmailStatuses': {
		riskLevel: 'write',
		description:
			'Update Transactional Email Settings. BigCommerce PUT /v3/settings/email-statuses.',
	},
	'settings.updateSettingsEnabledSearchFilters': {
		riskLevel: 'write',
		description:
			'Update Enabled Filters. BigCommerce PUT /v3/settings/search/filters.',
	},
	'settings.updateSettingsInventory': {
		riskLevel: 'write',
		description:
			'Update Inventory Settings. BigCommerce PUT /v3/settings/inventory.',
	},
	'settings.updateSettingsInventoryNotifications': {
		riskLevel: 'write',
		description:
			'Update Inventory Notifications Settings. BigCommerce PUT /v3/settings/inventory/notifications.',
	},
	'settings.updateSettingsLocale': {
		riskLevel: 'write',
		description:
			'Update Locale Settings. BigCommerce PUT /v3/settings/store/locale.',
	},
	'settings.updateSettingsLogo': {
		riskLevel: 'write',
		description:
			'Update Store Logo Settings. BigCommerce PUT /v3/settings/logo.',
	},
	'settings.updateSettingsMeasurementUnits': {
		riskLevel: 'write',
		description:
			'Update Units of Measurement Settings. BigCommerce PUT /v3/settings/store/units-of-measurement.',
	},
	'settings.updateSettingsRobotsTxt': {
		riskLevel: 'write',
		description:
			'Update Robots.txt Settings. BigCommerce PUT /v3/settings/storefront/robotstxt.',
	},
	'settings.updateSettingsStoreProfile': {
		riskLevel: 'write',
		description:
			'Update Store Profile Settings. BigCommerce PUT /v3/settings/store/profile.',
	},
	'settings.updateSettingsStorefrontCategory': {
		riskLevel: 'write',
		description:
			'Update Storefront Category Settings. BigCommerce PUT /v3/settings/storefront/category.',
	},
	'settings.updateSettingsStorefrontProduct': {
		riskLevel: 'write',
		description:
			'Update Storefront Product Settings. BigCommerce PUT /v3/settings/storefront/product.',
	},
	'settings.updateSettingsStorefrontSearch': {
		riskLevel: 'write',
		description:
			'Update Storefront Search Settings. BigCommerce PUT /v3/settings/storefront/search.',
	},
	'settings.updateSettingsStorefrontSecurity': {
		riskLevel: 'write',
		description:
			'Update Storefront Security Settings. BigCommerce PUT /v3/settings/storefront/security.',
	},
	'settings.updateSettingsStorefrontSeo': {
		riskLevel: 'write',
		description:
			'Update Storefront SEO Settings. BigCommerce PUT /v3/settings/storefront/seo.',
	},
	'settings.updateSettingsStorefrontStatus': {
		riskLevel: 'write',
		description:
			'Update Storefront Status. BigCommerce PUT /v3/settings/storefront/status.',
	},
	'settings.upsertSettingsFiltersContexts': {
		riskLevel: 'write',
		description:
			'Upsert Contextual Filters. BigCommerce PUT /v3/settings/search/filters/contexts.',
	},
	'shipping.createCarrierConnection': {
		riskLevel: 'write',
		description:
			'Create Carrier Connection. BigCommerce POST /v2/shipping/carrier/connection.',
	},
	'shipping.createShippingMethod': {
		riskLevel: 'write',
		description:
			'Create Shipping Method. BigCommerce POST /v2/shipping/zones/{zone_id}/methods.',
	},
	'shipping.createShippingZones': {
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
	'shipping.deleteShippingMethod': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Shipping Method. BigCommerce DELETE /v2/shipping/zones/{zone_id}/methods/{method_id}.',
	},
	'shipping.deleteShippingZone': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Shipping Zone. BigCommerce DELETE /v2/shipping/zones/{id}.',
	},
	'shipping.getChannelShippingSettings': {
		riskLevel: 'read',
		description:
			'Get Shipping Settings per Channel. BigCommerce GET /v3/shipping/settings/channels/{channel_id}.',
	},
	'shipping.getCustomsInformation': {
		riskLevel: 'read',
		description:
			'List Customs Information. BigCommerce GET /v3/shipping/products/customs-information.',
	},
	'shipping.getShippingMethod': {
		riskLevel: 'read',
		description:
			'Get Shipping Method. BigCommerce GET /v2/shipping/zones/{zone_id}/methods/{method_id}.',
	},
	'shipping.getShippingSettings': {
		riskLevel: 'read',
		description:
			'Get Shipping Settings. BigCommerce GET /v3/shipping/settings.',
	},
	'shipping.getShippingZone': {
		riskLevel: 'read',
		description: 'Get Shipping Zone. BigCommerce GET /v2/shipping/zones/{id}.',
	},
	'shipping.getShippingZoneMethods': {
		riskLevel: 'read',
		description:
			'List Shipping Methods in Zone. BigCommerce GET /v2/shipping/zones/{zone_id}/methods.',
	},
	'shipping.getShippingZones': {
		riskLevel: 'read',
		description: 'List Shipping Zones. BigCommerce GET /v2/shipping/zones.',
	},
	'shipping.updateCarrierConnection': {
		riskLevel: 'write',
		description:
			'Update Carrier Connection. BigCommerce PUT /v2/shipping/carrier/connection.',
	},
	'shipping.updateChannelShippingSettings': {
		riskLevel: 'write',
		description:
			'Update Shipping Settings per Channel. BigCommerce PUT /v3/shipping/settings/channels/{channel_id}.',
	},
	'shipping.updateCustomsInformation': {
		riskLevel: 'write',
		description:
			'Upsert Customs Information. BigCommerce PUT /v3/shipping/products/customs-information.',
	},
	'shipping.updateShippingMethod': {
		riskLevel: 'write',
		description:
			'Update Shipping Method. BigCommerce PUT /v2/shipping/zones/{zone_id}/methods/{method_id}.',
	},
	'shipping.updateShippingSettings': {
		riskLevel: 'write',
		description:
			'Update Shipping Settings. BigCommerce PUT /v3/shipping/settings.',
	},
	'shipping.updateShippingZone': {
		riskLevel: 'write',
		description:
			'Update Shipping Zone. BigCommerce PUT /v2/shipping/zones/{id}.',
	},
	'shopperProfiles.deleteStoreShopperProfile': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Shopper Profiles. BigCommerce DELETE /v3/shopper-profiles.',
	},
	'shopperProfiles.getListShopperProfile': {
		riskLevel: 'read',
		description:
			'List Segments for Shopper Profile. BigCommerce GET /v3/shopper-profiles/{shopperProfileId}/segments.',
	},
	'shopperProfiles.getShopperList': {
		riskLevel: 'read',
		description: 'List Shopper Profiles. BigCommerce GET /v3/shopper-profiles.',
	},
	'shopperProfiles.shopperProfilesRequest': {
		riskLevel: 'write',
		description:
			'Create Shopper Profiles. BigCommerce POST /v3/shopper-profiles.',
	},
	'sites.create': {
		riskLevel: 'write',
		description: 'Create Site. BigCommerce POST /v3/sites.',
	},
	'sites.createSiteRoute': {
		riskLevel: 'write',
		description:
			'Create Site Route. BigCommerce POST /v3/sites/{site_id}/routes.',
	},
	'sites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Site. BigCommerce DELETE /v3/sites/{site_id}.',
	},
	'sites.deleteSiteRoute': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Site Route. BigCommerce DELETE /v3/sites/{site_id}/routes/{route_id}.',
	},
	'sites.get': {
		riskLevel: 'read',
		description: 'Get Site. BigCommerce GET /v3/sites/{site_id}.',
	},
	'sites.getSiteCertificate': {
		riskLevel: 'read',
		description:
			'Get Site’s SSL TLS Certificate Information. BigCommerce GET /v3/sites/{site_id}/certificate.',
	},
	'sites.getSiteRoute': {
		riskLevel: 'read',
		description:
			'Get Site Route. BigCommerce GET /v3/sites/{site_id}/routes/{route_id}.',
	},
	'sites.getSiteRoutes': {
		riskLevel: 'read',
		description:
			'Get Site’s Routes. BigCommerce GET /v3/sites/{site_id}/routes.',
	},
	'sites.getSitesCertificates': {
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
	'sites.updateSiteRoute': {
		riskLevel: 'write',
		description:
			'Update Site Route. BigCommerce PUT /v3/sites/{site_id}/routes/{route_id}.',
	},
	'sites.updateSiteRoutes': {
		riskLevel: 'write',
		description:
			'Update Site’s Routes. BigCommerce PUT /v3/sites/{site_id}/routes.',
	},
	'sites.upsertSiteCertificate': {
		riskLevel: 'write',
		description:
			'Upsert Site’s SSL TLS Certificate Information. BigCommerce PUT /v3/sites/{site_id}/certificate.',
	},
	'store.createStoresMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/store/metafields.',
	},
	'store.deleteStoreMetafield': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Metafield. BigCommerce DELETE /v3/store/metafields/{metafieldId}.',
	},
	'store.deleteStoreMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/store/metafields.',
	},
	'store.getStoreInformation': {
		riskLevel: 'read',
		description: 'Get Store Information. BigCommerce GET /v2/store.',
	},
	'store.getStoreMetafield': {
		riskLevel: 'read',
		description:
			'Get Store Metafield. BigCommerce GET /v3/store/metafields/{metafieldId}.',
	},
	'store.getStoreMetafields': {
		riskLevel: 'read',
		description: 'List Store Metafields. BigCommerce GET /v3/store/metafields.',
	},
	'store.getStoreStaffActionLogs': {
		riskLevel: 'read',
		description: 'List Staff Action Logs. BigCommerce GET /v3/store/stafflogs.',
	},
	'store.getStoreSystemLogs': {
		riskLevel: 'read',
		description: 'List System Logs. BigCommerce GET /v3/store/systemlogs.',
	},
	'store.updateStoreMetafield': {
		riskLevel: 'write',
		description:
			'Update Store Metafield. BigCommerce PUT /v3/store/metafields/{metafieldId}.',
	},
	'store.updateStoreMetafields': {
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
	'storefront.deleteCustomTemplateAssociations': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Custom Template Associations. BigCommerce DELETE /v3/storefront/custom-template-associations.',
	},
	'storefront.deleteRedirects': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Redirects. BigCommerce DELETE /v3/storefront/redirects.',
	},
	'storefront.getCustomTemplateAssociations': {
		riskLevel: 'read',
		description:
			'List Custom Template Associations. BigCommerce GET /v3/storefront/custom-template-associations.',
	},
	'storefront.getRedirectExportDownload': {
		riskLevel: 'read',
		description:
			'Download Redirect Export. BigCommerce GET /v3/storefront/redirects/imex/export/{uuid}/download.',
	},
	'storefront.getRedirectExportEvents': {
		riskLevel: 'read',
		description:
			'Open Redirect Export Event Stream. BigCommerce GET /v3/storefront/redirects/imex/export/{uuid}/events.',
	},
	'storefront.getRedirectImportEvents': {
		riskLevel: 'read',
		description:
			'Open Redirect Import Event Stream. BigCommerce GET /v3/storefront/redirects/imex/import/{uuid}/events.',
	},
	'storefront.getRedirectImportExportJobs': {
		riskLevel: 'read',
		description:
			'List Redirect Import-Export Jobs. BigCommerce GET /v3/storefront/redirects/imex/jobs.',
	},
	'storefront.getRedirects': {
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
	'storefrontTokens.createPrivateToken': {
		riskLevel: 'write',
		description:
			'Create a private API token. BigCommerce POST /v3/storefront/api-token-private.',
	},
	'storefrontTokens.createToken': {
		riskLevel: 'write',
		description: 'Create a token. BigCommerce POST /v3/storefront/api-token.',
	},
	'storefrontTokens.createTokenWithCustomerImpersonation': {
		riskLevel: 'write',
		description:
			'Create a token. BigCommerce POST /v3/storefront/api-token-customer-impersonation.',
	},
	'storefrontTokens.listCustomerImpersonationTokens': {
		riskLevel: 'read',
		description:
			'List customer impersonation tokens. BigCommerce GET /v3/storefront/api-token-customer-impersonation.',
	},
	'storefrontTokens.listPrivateTokens': {
		riskLevel: 'read',
		description:
			'List private tokens. BigCommerce GET /v3/storefront/api-token-private.',
	},
	'storefrontTokens.listTokens': {
		riskLevel: 'read',
		description: 'List tokens. BigCommerce GET /v3/storefront/api-token.',
	},
	'storefrontTokens.revokeAllCustomerImpersonationTokens': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke all customer impersonation tokens. BigCommerce POST /v3/storefront/api-token-customer-impersonation/revoke-all.',
	},
	'storefrontTokens.revokeAllPrivateTokens': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke all private tokens. BigCommerce POST /v3/storefront/api-token-private/revoke-all.',
	},
	'storefrontTokens.revokeAllTokens': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke all tokens. BigCommerce POST /v3/storefront/api-token/revoke-all.',
	},
	'storefrontTokens.revokeCustomerImpersonationTokenByJti': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke a customer impersonation token by ID. BigCommerce DELETE /v3/storefront/api-token-customer-impersonation/{jti}.',
	},
	'storefrontTokens.revokePrivateTokenByJti': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke a private token by ID. BigCommerce DELETE /v3/storefront/api-token-private/{jti}.',
	},
	'storefrontTokens.revokeToken': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke a token. BigCommerce DELETE /v3/storefront/api-token.',
	},
	'storefrontTokens.revokeTokenByJti': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke a token by ID. BigCommerce DELETE /v3/storefront/api-token/{jti}.',
	},
	'summary.getCatalogSummary': {
		riskLevel: 'read',
		description: 'Get Catalog Summary. BigCommerce GET /v3/catalog/summary.',
	},
	'tax.createTaxProperties': {
		riskLevel: 'write',
		description: 'Create Tax Properties. BigCommerce POST /v3/tax/properties.',
	},
	'tax.createTaxRates': {
		riskLevel: 'write',
		description: 'Create Tax Rates. BigCommerce POST /v3/tax/rates.',
	},
	'tax.createTaxZones': {
		riskLevel: 'write',
		description: 'Create Tax Zones. BigCommerce POST /v3/tax/zones.',
	},
	'tax.deleteProductTaxProperties': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Product Tax Properties. BigCommerce DELETE /v3/tax/products/properties.',
	},
	'tax.deleteTaxCustomers': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Tax Customers. BigCommerce DELETE /v3/tax/customers.',
	},
	'tax.deleteTaxProperties': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Tax Properties. BigCommerce DELETE /v3/tax/properties.',
	},
	'tax.deleteTaxRates': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Tax Rates. BigCommerce DELETE /v3/tax/rates.',
	},
	'tax.deleteTaxZones': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Tax Zones. BigCommerce DELETE /v3/tax/zones.',
	},
	'tax.getProductsTaxProperties': {
		riskLevel: 'read',
		description:
			'List Product Tax Properties. BigCommerce GET /v3/tax/products/properties.',
	},
	'tax.getTaxCustomers': {
		riskLevel: 'read',
		description: 'List Tax Customers. BigCommerce GET /v3/tax/customers.',
	},
	'tax.getTaxProperties': {
		riskLevel: 'read',
		description: 'List Tax Properties. BigCommerce GET /v3/tax/properties.',
	},
	'tax.getTaxRates': {
		riskLevel: 'read',
		description: 'List Tax Rates. BigCommerce GET /v3/tax/rates.',
	},
	'tax.getTaxSettings': {
		riskLevel: 'read',
		description: 'Get Tax Settings. BigCommerce GET /v3/tax/settings.',
	},
	'tax.getTaxZones': {
		riskLevel: 'read',
		description: 'List Tax Zones. BigCommerce GET /v3/tax/zones.',
	},
	'tax.taxClassBatchDelete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete tax classes. BigCommerce DELETE /v3/tax/classes.',
	},
	'tax.taxClassBatchPost': {
		riskLevel: 'write',
		description: 'Create tax classes. BigCommerce POST /v3/tax/classes.',
	},
	'tax.taxClassBatchPut': {
		riskLevel: 'write',
		description: 'Update tax classes. BigCommerce PUT /v3/tax/classes.',
	},
	'tax.updateProductTaxProperties': {
		riskLevel: 'write',
		description:
			'Update Product Tax Properties. BigCommerce PUT /v3/tax/products/properties.',
	},
	'tax.updateTaxCustomers': {
		riskLevel: 'write',
		description: 'Update Tax Customers. BigCommerce PUT /v3/tax/customers.',
	},
	'tax.updateTaxProperties': {
		riskLevel: 'write',
		description: 'Update Tax Properties. BigCommerce PUT /v3/tax/properties.',
	},
	'tax.updateTaxRates': {
		riskLevel: 'write',
		description: 'Update Tax Rates. BigCommerce PUT /v3/tax/rates.',
	},
	'tax.updateTaxSettings': {
		riskLevel: 'write',
		description: 'Update Tax Settings. BigCommerce PUT /v3/tax/settings.',
	},
	'tax.updateTaxZones': {
		riskLevel: 'write',
		description: 'Update Tax Zones. BigCommerce PUT /v3/tax/zones.',
	},
	'tax.zoneCheck': {
		riskLevel: 'write',
		description: 'Check Zone for Address. BigCommerce POST /v3/tax/zonecheck.',
	},
	'taxClasses.getTaxClass': {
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
	'themes.deleteStoreTheme': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Theme. BigCommerce DELETE /v3/themes/{uuid}.',
	},
	'themes.downloadStoreTheme': {
		riskLevel: 'write',
		description:
			'Download Theme. BigCommerce POST /v3/themes/{uuid}/actions/download.',
	},
	'themes.getStoreTheme': {
		riskLevel: 'read',
		description: 'Get Theme. BigCommerce GET /v3/themes/{uuid}.',
	},
	'themes.getStoreThemeJob': {
		riskLevel: 'read',
		description: 'Get Theme Job. BigCommerce GET /v3/themes/jobs/{job_id}.',
	},
	'themes.getStoreThemes': {
		riskLevel: 'read',
		description: 'List Themes. BigCommerce GET /v3/themes.',
	},
	'themes.getThemeConfiguration': {
		riskLevel: 'read',
		description:
			'Get Theme Configuration. BigCommerce GET /v3/themes/{uuid}/configurations.',
	},
	'themes.getThemeCustomTemplates': {
		riskLevel: 'read',
		description:
			'List Custom Templates. BigCommerce GET /v3/themes/custom-templates/{version_uuid}.',
	},
	'themes.uploadStoreTheme': {
		riskLevel: 'write',
		description: 'Upload Theme. BigCommerce POST /v3/themes.',
	},
	'themes.validateThemeConfiguration': {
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
	'trees.deleteCategoryTrees': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Category Trees. BigCommerce DELETE /v3/catalog/trees.',
	},
	'trees.deleteTreeCategories': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Categories. BigCommerce DELETE /v3/catalog/trees/categories.',
	},
	'trees.getAllCategories': {
		riskLevel: 'read',
		description:
			'List Categories. BigCommerce GET /v3/catalog/trees/categories.',
	},
	'trees.getCategoryTree': {
		riskLevel: 'read',
		description:
			'Get Category Tree. BigCommerce GET /v3/catalog/trees/{tree_id}/categories.',
	},
	'trees.getCategoryTrees': {
		riskLevel: 'read',
		description: 'List Category Trees. BigCommerce GET /v3/catalog/trees.',
	},
	'trees.updateCategories': {
		riskLevel: 'write',
		description:
			'Update Categories. BigCommerce PUT /v3/catalog/trees/categories.',
	},
	'trees.upsertCategoryTrees': {
		riskLevel: 'write',
		description: 'Upsert Category Trees. BigCommerce PUT /v3/catalog/trees.',
	},
	'variants.createVariantsMetafields': {
		riskLevel: 'write',
		description:
			'Create Multiple Metafields. BigCommerce POST /v3/catalog/variants/metafields.',
	},
	'variants.deleteVariantsMetafields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Multiple Metafields. BigCommerce DELETE /v3/catalog/variants/metafields.',
	},
	'variants.getVariantsMetafields': {
		riskLevel: 'read',
		description:
			'List Multiple Product Variant Metafields. BigCommerce GET /v3/catalog/variants/metafields.',
	},
	'variants.list': {
		riskLevel: 'read',
		description: 'List Variants. BigCommerce GET /v3/catalog/variants.',
	},
	'variants.updateVariantsBatch': {
		riskLevel: 'write',
		description:
			'Update Variants (batch). BigCommerce PUT /v3/catalog/variants.',
	},
	'variants.updateVariantsMetafields': {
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
	'wishlists.addWishlistItem': {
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
	'wishlists.deleteWishlistItem': {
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
