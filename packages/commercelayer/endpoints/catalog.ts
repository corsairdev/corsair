// Generated with endpoints/operation-types.ts from Commercelayer's OpenAPI spec:
// one entry per operation in commercelayer-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { commercelayerSchemaEntry } from './openapi-schema';
import { createCommercelayerOperation as op } from './operations';

export const commercelayerEndpointsNested = {
	addresses: {
		create: op('addresses.create'),
		delete: op('addresses.delete'),
		get: op('addresses.get'),
		getGeocoder: op('addresses.getGeocoder'),
		list: op('addresses.list'),
		listEventStores: op('addresses.listEventStores'),
		listEvents: op('addresses.listEvents'),
		listTags: op('addresses.listTags'),
		update: op('addresses.update'),
	},
	adjustments: {
		create: op('adjustments.create'),
		delete: op('adjustments.delete'),
		get: op('adjustments.get'),
		list: op('adjustments.list'),
		listEventStores: op('adjustments.listEventStores'),
		update: op('adjustments.update'),
	},
	adyenGateways: {
		create: op('adyenGateways.create'),
		delete: op('adyenGateways.delete'),
		get: op('adyenGateways.get'),
		list: op('adyenGateways.list'),
		listEventStores: op('adyenGateways.listEventStores'),
		update: op('adyenGateways.update'),
	},
	adyenPayments: {
		create: op('adyenPayments.create'),
		delete: op('adyenPayments.delete'),
		get: op('adyenPayments.get'),
		getOrder: op('adyenPayments.getOrder'),
		list: op('adyenPayments.list'),
		listEventStores: op('adyenPayments.listEventStores'),
		update: op('adyenPayments.update'),
	},
	application: {
		get: op('application.get'),
	},
	attachments: {
		create: op('attachments.create'),
		delete: op('attachments.delete'),
		get: op('attachments.get'),
		list: op('attachments.list'),
		listEventStores: op('attachments.listEventStores'),
		update: op('attachments.update'),
	},
	authorizations: {
		get: op('authorizations.get'),
		getOrder: op('authorizations.getOrder'),
		list: op('authorizations.list'),
		listAttachments: op('authorizations.listAttachments'),
		listEventStores: op('authorizations.listEventStores'),
		listEvents: op('authorizations.listEvents'),
		update: op('authorizations.update'),
	},
	avalaraAccounts: {
		create: op('avalaraAccounts.create'),
		delete: op('avalaraAccounts.delete'),
		get: op('avalaraAccounts.get'),
		list: op('avalaraAccounts.list'),
		listAttachments: op('avalaraAccounts.listAttachments'),
		listEventStores: op('avalaraAccounts.listEventStores'),
		listEvents: op('avalaraAccounts.listEvents'),
		listMarkets: op('avalaraAccounts.listMarkets'),
		listTaxCategories: op('avalaraAccounts.listTaxCategories'),
		update: op('avalaraAccounts.update'),
	},
	axerveGateways: {
		create: op('axerveGateways.create'),
		delete: op('axerveGateways.delete'),
		get: op('axerveGateways.get'),
		list: op('axerveGateways.list'),
		listEventStores: op('axerveGateways.listEventStores'),
		update: op('axerveGateways.update'),
	},
	axervePayments: {
		create: op('axervePayments.create'),
		delete: op('axervePayments.delete'),
		get: op('axervePayments.get'),
		getOrder: op('axervePayments.getOrder'),
		list: op('axervePayments.list'),
		listEventStores: op('axervePayments.listEventStores'),
		update: op('axervePayments.update'),
	},
	billingInfoValidationRules: {
		create: op('billingInfoValidationRules.create'),
		delete: op('billingInfoValidationRules.delete'),
		get: op('billingInfoValidationRules.get'),
		getMarket: op('billingInfoValidationRules.getMarket'),
		list: op('billingInfoValidationRules.list'),
		listAttachments: op('billingInfoValidationRules.listAttachments'),
		listEventStores: op('billingInfoValidationRules.listEventStores'),
		update: op('billingInfoValidationRules.update'),
	},
	bingGeocoders: {
		create: op('bingGeocoders.create'),
		delete: op('bingGeocoders.delete'),
		get: op('bingGeocoders.get'),
		list: op('bingGeocoders.list'),
		listAddresses: op('bingGeocoders.listAddresses'),
		listAttachments: op('bingGeocoders.listAttachments'),
		listEventStores: op('bingGeocoders.listEventStores'),
		listMarkets: op('bingGeocoders.listMarkets'),
		update: op('bingGeocoders.update'),
	},
	braintreeGateways: {
		create: op('braintreeGateways.create'),
		delete: op('braintreeGateways.delete'),
		get: op('braintreeGateways.get'),
		list: op('braintreeGateways.list'),
		listEventStores: op('braintreeGateways.listEventStores'),
		update: op('braintreeGateways.update'),
	},
	braintreePayments: {
		create: op('braintreePayments.create'),
		delete: op('braintreePayments.delete'),
		get: op('braintreePayments.get'),
		getOrder: op('braintreePayments.getOrder'),
		list: op('braintreePayments.list'),
		listEventStores: op('braintreePayments.listEventStores'),
		update: op('braintreePayments.update'),
	},
	bundles: {
		create: op('bundles.create'),
		delete: op('bundles.delete'),
		get: op('bundles.get'),
		getMarket: op('bundles.getMarket'),
		getSkuList: op('bundles.getSkuList'),
		list: op('bundles.list'),
		listAttachments: op('bundles.listAttachments'),
		listEventStores: op('bundles.listEventStores'),
		listEvents: op('bundles.listEvents'),
		listSkus: op('bundles.listSkus'),
		listTags: op('bundles.listTags'),
		update: op('bundles.update'),
	},
	buyXPayYPromotions: {
		create: op('buyXPayYPromotions.create'),
		delete: op('buyXPayYPromotions.delete'),
		get: op('buyXPayYPromotions.get'),
		getCouponCodesPromotionRule: op(
			'buyXPayYPromotions.getCouponCodesPromotionRule',
		),
		getCustomPromotionRule: op('buyXPayYPromotions.getCustomPromotionRule'),
		getMarket: op('buyXPayYPromotions.getMarket'),
		getOrderAmountPromotionRule: op(
			'buyXPayYPromotions.getOrderAmountPromotionRule',
		),
		getSkuList: op('buyXPayYPromotions.getSkuList'),
		getSkuListPromotionRule: op('buyXPayYPromotions.getSkuListPromotionRule'),
		list: op('buyXPayYPromotions.list'),
		listAttachments: op('buyXPayYPromotions.listAttachments'),
		listCoupons: op('buyXPayYPromotions.listCoupons'),
		listEventStores: op('buyXPayYPromotions.listEventStores'),
		listEvents: op('buyXPayYPromotions.listEvents'),
		listSkus: op('buyXPayYPromotions.listSkus'),
		listTags: op('buyXPayYPromotions.listTags'),
		update: op('buyXPayYPromotions.update'),
	},
	captures: {
		get: op('captures.get'),
		getOrder: op('captures.getOrder'),
		getReferenceAuthorization: op('captures.getReferenceAuthorization'),
		getReturn: op('captures.getReturn'),
		list: op('captures.list'),
		listAttachments: op('captures.listAttachments'),
		listEventStores: op('captures.listEventStores'),
		listEvents: op('captures.listEvents'),
		update: op('captures.update'),
	},
	carrierAccounts: {
		create: op('carrierAccounts.create'),
		delete: op('carrierAccounts.delete'),
		get: op('carrierAccounts.get'),
		getMarket: op('carrierAccounts.getMarket'),
		list: op('carrierAccounts.list'),
		listAttachments: op('carrierAccounts.listAttachments'),
		listEventStores: op('carrierAccounts.listEventStores'),
		update: op('carrierAccounts.update'),
	},
	checkoutComGateways: {
		create: op('checkoutComGateways.create'),
		delete: op('checkoutComGateways.delete'),
		get: op('checkoutComGateways.get'),
		list: op('checkoutComGateways.list'),
		listEventStores: op('checkoutComGateways.listEventStores'),
		update: op('checkoutComGateways.update'),
	},
	checkoutComPayments: {
		create: op('checkoutComPayments.create'),
		delete: op('checkoutComPayments.delete'),
		get: op('checkoutComPayments.get'),
		getOrder: op('checkoutComPayments.getOrder'),
		list: op('checkoutComPayments.list'),
		listEventStores: op('checkoutComPayments.listEventStores'),
		update: op('checkoutComPayments.update'),
	},
	cleanups: {
		create: op('cleanups.create'),
		delete: op('cleanups.delete'),
		get: op('cleanups.get'),
		list: op('cleanups.list'),
		listEventStores: op('cleanups.listEventStores'),
		listEvents: op('cleanups.listEvents'),
		update: op('cleanups.update'),
	},
	couponCodesPromotionRules: {
		create: op('couponCodesPromotionRules.create'),
		delete: op('couponCodesPromotionRules.delete'),
		get: op('couponCodesPromotionRules.get'),
		list: op('couponCodesPromotionRules.list'),
		listCoupons: op('couponCodesPromotionRules.listCoupons'),
		listEventStores: op('couponCodesPromotionRules.listEventStores'),
		update: op('couponCodesPromotionRules.update'),
	},
	couponRecipients: {
		create: op('couponRecipients.create'),
		delete: op('couponRecipients.delete'),
		get: op('couponRecipients.get'),
		getCustomer: op('couponRecipients.getCustomer'),
		list: op('couponRecipients.list'),
		listAttachments: op('couponRecipients.listAttachments'),
		listEventStores: op('couponRecipients.listEventStores'),
		update: op('couponRecipients.update'),
	},
	coupons: {
		create: op('coupons.create'),
		delete: op('coupons.delete'),
		get: op('coupons.get'),
		getCouponRecipient: op('coupons.getCouponRecipient'),
		getPromotionRule: op('coupons.getPromotionRule'),
		list: op('coupons.list'),
		listEventStores: op('coupons.listEventStores'),
		listEvents: op('coupons.listEvents'),
		listTags: op('coupons.listTags'),
		update: op('coupons.update'),
	},
	customPromotionRules: {
		create: op('customPromotionRules.create'),
		delete: op('customPromotionRules.delete'),
		get: op('customPromotionRules.get'),
		list: op('customPromotionRules.list'),
		listEventStores: op('customPromotionRules.listEventStores'),
		update: op('customPromotionRules.update'),
	},
	customerAddresses: {
		create: op('customerAddresses.create'),
		delete: op('customerAddresses.delete'),
		get: op('customerAddresses.get'),
		getAddress: op('customerAddresses.getAddress'),
		getCustomer: op('customerAddresses.getCustomer'),
		list: op('customerAddresses.list'),
		listEventStores: op('customerAddresses.listEventStores'),
		listEvents: op('customerAddresses.listEvents'),
		update: op('customerAddresses.update'),
	},
	customerGroups: {
		create: op('customerGroups.create'),
		delete: op('customerGroups.delete'),
		get: op('customerGroups.get'),
		list: op('customerGroups.list'),
		listAttachments: op('customerGroups.listAttachments'),
		listCustomers: op('customerGroups.listCustomers'),
		listEventStores: op('customerGroups.listEventStores'),
		listMarkets: op('customerGroups.listMarkets'),
		update: op('customerGroups.update'),
	},
	customerPasswordResets: {
		create: op('customerPasswordResets.create'),
		delete: op('customerPasswordResets.delete'),
		get: op('customerPasswordResets.get'),
		getCustomer: op('customerPasswordResets.getCustomer'),
		list: op('customerPasswordResets.list'),
		listEventStores: op('customerPasswordResets.listEventStores'),
		listEvents: op('customerPasswordResets.listEvents'),
		update: op('customerPasswordResets.update'),
	},
	customerPaymentSources: {
		create: op('customerPaymentSources.create'),
		delete: op('customerPaymentSources.delete'),
		get: op('customerPaymentSources.get'),
		getCustomer: op('customerPaymentSources.getCustomer'),
		list: op('customerPaymentSources.list'),
		listEventStores: op('customerPaymentSources.listEventStores'),
		update: op('customerPaymentSources.update'),
	},
	customerSubscriptions: {
		create: op('customerSubscriptions.create'),
		delete: op('customerSubscriptions.delete'),
		get: op('customerSubscriptions.get'),
		getCustomer: op('customerSubscriptions.getCustomer'),
		list: op('customerSubscriptions.list'),
		listEventStores: op('customerSubscriptions.listEventStores'),
		listEvents: op('customerSubscriptions.listEvents'),
		update: op('customerSubscriptions.update'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		getCustomerGroup: op('customers.getCustomerGroup'),
		getJwtCustomer: op('customers.getJwtCustomer'),
		list: op('customers.list'),
		listAttachments: op('customers.listAttachments'),
		listCustomerAddresses: op('customers.listCustomerAddresses'),
		listCustomerSubscriptions: op('customers.listCustomerSubscriptions'),
		listEventStores: op('customers.listEventStores'),
		listEvents: op('customers.listEvents'),
		listJwtMarkets: op('customers.listJwtMarkets'),
		listJwtStockLocations: op('customers.listJwtStockLocations'),
		listOrderSubscriptions: op('customers.listOrderSubscriptions'),
		listOrders: op('customers.listOrders'),
		listPaymentSessions: op('customers.listPaymentSessions'),
		listPaymentWallets: op('customers.listPaymentWallets'),
		listSkuLists: op('customers.listSkuLists'),
		listTags: op('customers.listTags'),
		update: op('customers.update'),
	},
	deliveryLeadTimes: {
		create: op('deliveryLeadTimes.create'),
		delete: op('deliveryLeadTimes.delete'),
		get: op('deliveryLeadTimes.get'),
		getShippingMethod: op('deliveryLeadTimes.getShippingMethod'),
		getStockLocation: op('deliveryLeadTimes.getStockLocation'),
		list: op('deliveryLeadTimes.list'),
		listAttachments: op('deliveryLeadTimes.listAttachments'),
		listEventStores: op('deliveryLeadTimes.listEventStores'),
		update: op('deliveryLeadTimes.update'),
	},
	discountEngineItems: {
		get: op('discountEngineItems.get'),
		getDiscountEngine: op('discountEngineItems.getDiscountEngine'),
		getOrder: op('discountEngineItems.getOrder'),
		list: op('discountEngineItems.list'),
		listEventStores: op('discountEngineItems.listEventStores'),
	},
	discountEngines: {
		get: op('discountEngines.get'),
		list: op('discountEngines.list'),
		listAttachments: op('discountEngines.listAttachments'),
		listDiscountEngineItems: op('discountEngines.listDiscountEngineItems'),
		listEventStores: op('discountEngines.listEventStores'),
		listMarkets: op('discountEngines.listMarkets'),
	},
	easypostPickups: {
		create: op('easypostPickups.create'),
		delete: op('easypostPickups.delete'),
		get: op('easypostPickups.get'),
		getShipment: op('easypostPickups.getShipment'),
		list: op('easypostPickups.list'),
		listEventStores: op('easypostPickups.listEventStores'),
		listEvents: op('easypostPickups.listEvents'),
		listParcels: op('easypostPickups.listParcels'),
		update: op('easypostPickups.update'),
	},
	eventCallbacks: {
		get: op('eventCallbacks.get'),
		getWebhook: op('eventCallbacks.getWebhook'),
		list: op('eventCallbacks.list'),
		listEventStores: op('eventCallbacks.listEventStores'),
	},
	eventStores: {
		get: op('eventStores.get'),
	},
	events: {
		get: op('events.get'),
		list: op('events.list'),
		listEventStores: op('events.listEventStores'),
		listLastEventCallbacks: op('events.listLastEventCallbacks'),
		listWebhooks: op('events.listWebhooks'),
		update: op('events.update'),
	},
	exports: {
		create: op('exports.create'),
		delete: op('exports.delete'),
		download: op('exports.download'),
		get: op('exports.get'),
		list: op('exports.list'),
		listEventStores: op('exports.listEventStores'),
		listEvents: op('exports.listEvents'),
		update: op('exports.update'),
	},
	externalGateways: {
		create: op('externalGateways.create'),
		delete: op('externalGateways.delete'),
		get: op('externalGateways.get'),
		list: op('externalGateways.list'),
		listEventStores: op('externalGateways.listEventStores'),
		update: op('externalGateways.update'),
	},
	externalPayments: {
		create: op('externalPayments.create'),
		delete: op('externalPayments.delete'),
		get: op('externalPayments.get'),
		getOrder: op('externalPayments.getOrder'),
		getWallet: op('externalPayments.getWallet'),
		list: op('externalPayments.list'),
		listEventStores: op('externalPayments.listEventStores'),
		update: op('externalPayments.update'),
	},
	externalPromotions: {
		create: op('externalPromotions.create'),
		delete: op('externalPromotions.delete'),
		get: op('externalPromotions.get'),
		getCouponCodesPromotionRule: op(
			'externalPromotions.getCouponCodesPromotionRule',
		),
		getCustomPromotionRule: op('externalPromotions.getCustomPromotionRule'),
		getMarket: op('externalPromotions.getMarket'),
		getOrderAmountPromotionRule: op(
			'externalPromotions.getOrderAmountPromotionRule',
		),
		getSkuList: op('externalPromotions.getSkuList'),
		getSkuListPromotionRule: op('externalPromotions.getSkuListPromotionRule'),
		list: op('externalPromotions.list'),
		listAttachments: op('externalPromotions.listAttachments'),
		listCoupons: op('externalPromotions.listCoupons'),
		listEventStores: op('externalPromotions.listEventStores'),
		listEvents: op('externalPromotions.listEvents'),
		listSkus: op('externalPromotions.listSkus'),
		listTags: op('externalPromotions.listTags'),
		update: op('externalPromotions.update'),
	},
	externalTaxCalculators: {
		create: op('externalTaxCalculators.create'),
		delete: op('externalTaxCalculators.delete'),
		get: op('externalTaxCalculators.get'),
		list: op('externalTaxCalculators.list'),
		listAttachments: op('externalTaxCalculators.listAttachments'),
		listEventStores: op('externalTaxCalculators.listEventStores'),
		listEvents: op('externalTaxCalculators.listEvents'),
		listMarkets: op('externalTaxCalculators.listMarkets'),
		update: op('externalTaxCalculators.update'),
	},
	fixedAmountPromotions: {
		create: op('fixedAmountPromotions.create'),
		delete: op('fixedAmountPromotions.delete'),
		get: op('fixedAmountPromotions.get'),
		getCouponCodesPromotionRule: op(
			'fixedAmountPromotions.getCouponCodesPromotionRule',
		),
		getCustomPromotionRule: op('fixedAmountPromotions.getCustomPromotionRule'),
		getMarket: op('fixedAmountPromotions.getMarket'),
		getOrderAmountPromotionRule: op(
			'fixedAmountPromotions.getOrderAmountPromotionRule',
		),
		getSkuList: op('fixedAmountPromotions.getSkuList'),
		getSkuListPromotionRule: op(
			'fixedAmountPromotions.getSkuListPromotionRule',
		),
		list: op('fixedAmountPromotions.list'),
		listAttachments: op('fixedAmountPromotions.listAttachments'),
		listCoupons: op('fixedAmountPromotions.listCoupons'),
		listEventStores: op('fixedAmountPromotions.listEventStores'),
		listEvents: op('fixedAmountPromotions.listEvents'),
		listSkus: op('fixedAmountPromotions.listSkus'),
		listTags: op('fixedAmountPromotions.listTags'),
		update: op('fixedAmountPromotions.update'),
	},
	fixedPricePromotions: {
		create: op('fixedPricePromotions.create'),
		delete: op('fixedPricePromotions.delete'),
		get: op('fixedPricePromotions.get'),
		getCouponCodesPromotionRule: op(
			'fixedPricePromotions.getCouponCodesPromotionRule',
		),
		getCustomPromotionRule: op('fixedPricePromotions.getCustomPromotionRule'),
		getMarket: op('fixedPricePromotions.getMarket'),
		getOrderAmountPromotionRule: op(
			'fixedPricePromotions.getOrderAmountPromotionRule',
		),
		getSkuList: op('fixedPricePromotions.getSkuList'),
		getSkuListPromotionRule: op('fixedPricePromotions.getSkuListPromotionRule'),
		list: op('fixedPricePromotions.list'),
		listAttachments: op('fixedPricePromotions.listAttachments'),
		listCoupons: op('fixedPricePromotions.listCoupons'),
		listEventStores: op('fixedPricePromotions.listEventStores'),
		listEvents: op('fixedPricePromotions.listEvents'),
		listSkus: op('fixedPricePromotions.listSkus'),
		listTags: op('fixedPricePromotions.listTags'),
		update: op('fixedPricePromotions.update'),
	},
	flexPromotions: {
		create: op('flexPromotions.create'),
		delete: op('flexPromotions.delete'),
		get: op('flexPromotions.get'),
		getCouponCodesPromotionRule: op(
			'flexPromotions.getCouponCodesPromotionRule',
		),
		list: op('flexPromotions.list'),
		listAttachments: op('flexPromotions.listAttachments'),
		listCoupons: op('flexPromotions.listCoupons'),
		listEventStores: op('flexPromotions.listEventStores'),
		listEvents: op('flexPromotions.listEvents'),
		listTags: op('flexPromotions.listTags'),
		update: op('flexPromotions.update'),
	},
	freeGiftPromotions: {
		create: op('freeGiftPromotions.create'),
		delete: op('freeGiftPromotions.delete'),
		get: op('freeGiftPromotions.get'),
		getCouponCodesPromotionRule: op(
			'freeGiftPromotions.getCouponCodesPromotionRule',
		),
		getCustomPromotionRule: op('freeGiftPromotions.getCustomPromotionRule'),
		getMarket: op('freeGiftPromotions.getMarket'),
		getOrderAmountPromotionRule: op(
			'freeGiftPromotions.getOrderAmountPromotionRule',
		),
		getSkuList: op('freeGiftPromotions.getSkuList'),
		getSkuListPromotionRule: op('freeGiftPromotions.getSkuListPromotionRule'),
		list: op('freeGiftPromotions.list'),
		listAttachments: op('freeGiftPromotions.listAttachments'),
		listCoupons: op('freeGiftPromotions.listCoupons'),
		listEventStores: op('freeGiftPromotions.listEventStores'),
		listEvents: op('freeGiftPromotions.listEvents'),
		listSkus: op('freeGiftPromotions.listSkus'),
		listTags: op('freeGiftPromotions.listTags'),
		update: op('freeGiftPromotions.update'),
	},
	freeShippingPromotions: {
		create: op('freeShippingPromotions.create'),
		delete: op('freeShippingPromotions.delete'),
		get: op('freeShippingPromotions.get'),
		getCouponCodesPromotionRule: op(
			'freeShippingPromotions.getCouponCodesPromotionRule',
		),
		getCustomPromotionRule: op('freeShippingPromotions.getCustomPromotionRule'),
		getMarket: op('freeShippingPromotions.getMarket'),
		getOrderAmountPromotionRule: op(
			'freeShippingPromotions.getOrderAmountPromotionRule',
		),
		getSkuList: op('freeShippingPromotions.getSkuList'),
		getSkuListPromotionRule: op(
			'freeShippingPromotions.getSkuListPromotionRule',
		),
		list: op('freeShippingPromotions.list'),
		listAttachments: op('freeShippingPromotions.listAttachments'),
		listCoupons: op('freeShippingPromotions.listCoupons'),
		listEventStores: op('freeShippingPromotions.listEventStores'),
		listEvents: op('freeShippingPromotions.listEvents'),
		listTags: op('freeShippingPromotions.listTags'),
		update: op('freeShippingPromotions.update'),
	},
	geocoders: {
		get: op('geocoders.get'),
		list: op('geocoders.list'),
		listAddresses: op('geocoders.listAddresses'),
		listAttachments: op('geocoders.listAttachments'),
		listEventStores: op('geocoders.listEventStores'),
		listMarkets: op('geocoders.listMarkets'),
	},
	giftCardRecipients: {
		create: op('giftCardRecipients.create'),
		delete: op('giftCardRecipients.delete'),
		get: op('giftCardRecipients.get'),
		getCustomer: op('giftCardRecipients.getCustomer'),
		list: op('giftCardRecipients.list'),
		listAttachments: op('giftCardRecipients.listAttachments'),
		listEventStores: op('giftCardRecipients.listEventStores'),
		update: op('giftCardRecipients.update'),
	},
	giftCards: {
		create: op('giftCards.create'),
		delete: op('giftCards.delete'),
		get: op('giftCards.get'),
		getGiftCardRecipient: op('giftCards.getGiftCardRecipient'),
		getMarket: op('giftCards.getMarket'),
		list: op('giftCards.list'),
		listAttachments: op('giftCards.listAttachments'),
		listEventStores: op('giftCards.listEventStores'),
		listEvents: op('giftCards.listEvents'),
		listTags: op('giftCards.listTags'),
		update: op('giftCards.update'),
	},
	googleGeocoders: {
		create: op('googleGeocoders.create'),
		delete: op('googleGeocoders.delete'),
		get: op('googleGeocoders.get'),
		list: op('googleGeocoders.list'),
		listAddresses: op('googleGeocoders.listAddresses'),
		listAttachments: op('googleGeocoders.listAttachments'),
		listEventStores: op('googleGeocoders.listEventStores'),
		listMarkets: op('googleGeocoders.listMarkets'),
		update: op('googleGeocoders.update'),
	},
	imports: {
		create: op('imports.create'),
		delete: op('imports.delete'),
		download: op('imports.download'),
		get: op('imports.get'),
		list: op('imports.list'),
		listEventStores: op('imports.listEventStores'),
		listEvents: op('imports.listEvents'),
		update: op('imports.update'),
	},
	inStockSubscriptions: {
		create: op('inStockSubscriptions.create'),
		delete: op('inStockSubscriptions.delete'),
		get: op('inStockSubscriptions.get'),
		getCustomer: op('inStockSubscriptions.getCustomer'),
		getMarket: op('inStockSubscriptions.getMarket'),
		getSku: op('inStockSubscriptions.getSku'),
		list: op('inStockSubscriptions.list'),
		listEventStores: op('inStockSubscriptions.listEventStores'),
		listEvents: op('inStockSubscriptions.listEvents'),
		update: op('inStockSubscriptions.update'),
	},
	inventoryModels: {
		create: op('inventoryModels.create'),
		delete: op('inventoryModels.delete'),
		get: op('inventoryModels.get'),
		list: op('inventoryModels.list'),
		listAttachments: op('inventoryModels.listAttachments'),
		listEventStores: op('inventoryModels.listEventStores'),
		listInventoryReturnLocations: op(
			'inventoryModels.listInventoryReturnLocations',
		),
		listInventoryStockLocations: op(
			'inventoryModels.listInventoryStockLocations',
		),
		update: op('inventoryModels.update'),
	},
	inventoryReturnLocations: {
		create: op('inventoryReturnLocations.create'),
		delete: op('inventoryReturnLocations.delete'),
		get: op('inventoryReturnLocations.get'),
		getInventoryModel: op('inventoryReturnLocations.getInventoryModel'),
		getStockLocation: op('inventoryReturnLocations.getStockLocation'),
		list: op('inventoryReturnLocations.list'),
		listEventStores: op('inventoryReturnLocations.listEventStores'),
		update: op('inventoryReturnLocations.update'),
	},
	inventoryStockLocations: {
		create: op('inventoryStockLocations.create'),
		delete: op('inventoryStockLocations.delete'),
		get: op('inventoryStockLocations.get'),
		getInventoryModel: op('inventoryStockLocations.getInventoryModel'),
		getStockLocation: op('inventoryStockLocations.getStockLocation'),
		list: op('inventoryStockLocations.list'),
		listEventStores: op('inventoryStockLocations.listEventStores'),
		update: op('inventoryStockLocations.update'),
	},
	klarnaGateways: {
		create: op('klarnaGateways.create'),
		delete: op('klarnaGateways.delete'),
		get: op('klarnaGateways.get'),
		list: op('klarnaGateways.list'),
		listEventStores: op('klarnaGateways.listEventStores'),
		update: op('klarnaGateways.update'),
	},
	klarnaPayments: {
		create: op('klarnaPayments.create'),
		delete: op('klarnaPayments.delete'),
		get: op('klarnaPayments.get'),
		getOrder: op('klarnaPayments.getOrder'),
		list: op('klarnaPayments.list'),
		listEventStores: op('klarnaPayments.listEventStores'),
		update: op('klarnaPayments.update'),
	},
	lineItemOptions: {
		create: op('lineItemOptions.create'),
		delete: op('lineItemOptions.delete'),
		get: op('lineItemOptions.get'),
		getLineItem: op('lineItemOptions.getLineItem'),
		getSkuOption: op('lineItemOptions.getSkuOption'),
		list: op('lineItemOptions.list'),
		listEventStores: op('lineItemOptions.listEventStores'),
		listEvents: op('lineItemOptions.listEvents'),
		listTags: op('lineItemOptions.listTags'),
		update: op('lineItemOptions.update'),
	},
	lineItems: {
		create: op('lineItems.create'),
		delete: op('lineItems.delete'),
		get: op('lineItems.get'),
		getOrder: op('lineItems.getOrder'),
		list: op('lineItems.list'),
		listAttachments: op('lineItems.listAttachments'),
		listEventStores: op('lineItems.listEventStores'),
		listEvents: op('lineItems.listEvents'),
		listLineItemOptions: op('lineItems.listLineItemOptions'),
		listNotifications: op('lineItems.listNotifications'),
		listStockLineItems: op('lineItems.listStockLineItems'),
		listStockReservations: op('lineItems.listStockReservations'),
		listStockTransfers: op('lineItems.listStockTransfers'),
		listTags: op('lineItems.listTags'),
		update: op('lineItems.update'),
	},
	links: {
		create: op('links.create'),
		delete: op('links.delete'),
		get: op('links.get'),
		list: op('links.list'),
		listEventStores: op('links.listEventStores'),
		listEvents: op('links.listEvents'),
		update: op('links.update'),
	},
	manualGateways: {
		create: op('manualGateways.create'),
		delete: op('manualGateways.delete'),
		get: op('manualGateways.get'),
		list: op('manualGateways.list'),
		listEventStores: op('manualGateways.listEventStores'),
		update: op('manualGateways.update'),
	},
	manualTaxCalculators: {
		create: op('manualTaxCalculators.create'),
		delete: op('manualTaxCalculators.delete'),
		get: op('manualTaxCalculators.get'),
		list: op('manualTaxCalculators.list'),
		listAttachments: op('manualTaxCalculators.listAttachments'),
		listEventStores: op('manualTaxCalculators.listEventStores'),
		listEvents: op('manualTaxCalculators.listEvents'),
		listMarkets: op('manualTaxCalculators.listMarkets'),
		listTaxRules: op('manualTaxCalculators.listTaxRules'),
		update: op('manualTaxCalculators.update'),
	},
	markets: {
		create: op('markets.create'),
		delete: op('markets.delete'),
		get: op('markets.get'),
		getBasePriceList: op('markets.getBasePriceList'),
		getCustomerGroup: op('markets.getCustomerGroup'),
		getDefaultShippingMethod: op('markets.getDefaultShippingMethod'),
		getDiscountEngine: op('markets.getDiscountEngine'),
		getGeocoder: op('markets.getGeocoder'),
		getInventoryModel: op('markets.getInventoryModel'),
		getMerchant: op('markets.getMerchant'),
		getPriceList: op('markets.getPriceList'),
		list: op('markets.list'),
		listAttachments: op('markets.listAttachments'),
		listEventStores: op('markets.listEventStores'),
		listPaymentRules: op('markets.listPaymentRules'),
		listPriceListSchedulers: op('markets.listPriceListSchedulers'),
		listStores: op('markets.listStores'),
		update: op('markets.update'),
	},
	merchants: {
		create: op('merchants.create'),
		delete: op('merchants.delete'),
		get: op('merchants.get'),
		getAddress: op('merchants.getAddress'),
		list: op('merchants.list'),
		listAttachments: op('merchants.listAttachments'),
		listEventStores: op('merchants.listEventStores'),
		update: op('merchants.update'),
	},
	notifications: {
		create: op('notifications.create'),
		delete: op('notifications.delete'),
		get: op('notifications.get'),
		list: op('notifications.list'),
		listEventStores: op('notifications.listEventStores'),
		update: op('notifications.update'),
	},
	orderAmountPromotionRules: {
		create: op('orderAmountPromotionRules.create'),
		delete: op('orderAmountPromotionRules.delete'),
		get: op('orderAmountPromotionRules.get'),
		list: op('orderAmountPromotionRules.list'),
		listEventStores: op('orderAmountPromotionRules.listEventStores'),
		update: op('orderAmountPromotionRules.update'),
	},
	orderCopies: {
		create: op('orderCopies.create'),
		delete: op('orderCopies.delete'),
		get: op('orderCopies.get'),
		getSourceOrder: op('orderCopies.getSourceOrder'),
		getTargetOrder: op('orderCopies.getTargetOrder'),
		list: op('orderCopies.list'),
		listEventStores: op('orderCopies.listEventStores'),
		listEvents: op('orderCopies.listEvents'),
		update: op('orderCopies.update'),
	},
	orderFactories: {
		get: op('orderFactories.get'),
		getSourceOrder: op('orderFactories.getSourceOrder'),
		getTargetOrder: op('orderFactories.getTargetOrder'),
		list: op('orderFactories.list'),
		listEventStores: op('orderFactories.listEventStores'),
		listEvents: op('orderFactories.listEvents'),
	},
	orderSubscriptionItems: {
		create: op('orderSubscriptionItems.create'),
		delete: op('orderSubscriptionItems.delete'),
		get: op('orderSubscriptionItems.get'),
		getOrderSubscription: op('orderSubscriptionItems.getOrderSubscription'),
		getSourceLineItem: op('orderSubscriptionItems.getSourceLineItem'),
		list: op('orderSubscriptionItems.list'),
		listEventStores: op('orderSubscriptionItems.listEventStores'),
		update: op('orderSubscriptionItems.update'),
	},
	orderSubscriptions: {
		create: op('orderSubscriptions.create'),
		delete: op('orderSubscriptions.delete'),
		get: op('orderSubscriptions.get'),
		getCustomer: op('orderSubscriptions.getCustomer'),
		getMarket: op('orderSubscriptions.getMarket'),
		getPaymentSetting: op('orderSubscriptions.getPaymentSetting'),
		getPaymentWallet: op('orderSubscriptions.getPaymentWallet'),
		getSourceOrder: op('orderSubscriptions.getSourceOrder'),
		getSubscriptionModel: op('orderSubscriptions.getSubscriptionModel'),
		list: op('orderSubscriptions.list'),
		listEventStores: op('orderSubscriptions.listEventStores'),
		listEvents: op('orderSubscriptions.listEvents'),
		listOrderCopies: op('orderSubscriptions.listOrderCopies'),
		listOrderFactories: op('orderSubscriptions.listOrderFactories'),
		listOrderSubscriptionItems: op(
			'orderSubscriptions.listOrderSubscriptionItems',
		),
		listOrders: op('orderSubscriptions.listOrders'),
		listRecurringOrderCopies: op('orderSubscriptions.listRecurringOrderCopies'),
		listResourceErrors: op('orderSubscriptions.listResourceErrors'),
		listTags: op('orderSubscriptions.listTags'),
		update: op('orderSubscriptions.update'),
	},
	orderValidationRules: {
		get: op('orderValidationRules.get'),
		getMarket: op('orderValidationRules.getMarket'),
		list: op('orderValidationRules.list'),
		listAttachments: op('orderValidationRules.listAttachments'),
		listEventStores: op('orderValidationRules.listEventStores'),
	},
	orders: {
		create: op('orders.create'),
		delete: op('orders.delete'),
		get: op('orders.get'),
		getBillingAddress: op('orders.getBillingAddress'),
		getCustomer: op('orders.getCustomer'),
		getDefaultShippingMethod: op('orders.getDefaultShippingMethod'),
		getDiscountEngineItem: op('orders.getDiscountEngineItem'),
		getMarket: op('orders.getMarket'),
		getOrderSubscription: op('orders.getOrderSubscription'),
		getShippingAddress: op('orders.getShippingAddress'),
		getStore: op('orders.getStore'),
		list: op('orders.list'),
		listAttachments: op('orders.listAttachments'),
		listAvailableFreeBundles: op('orders.listAvailableFreeBundles'),
		listAvailableFreeSkus: op('orders.listAvailableFreeSkus'),
		listEventStores: op('orders.listEventStores'),
		listEvents: op('orders.listEvents'),
		listLineItemOptions: op('orders.listLineItemOptions'),
		listLineItems: op('orders.listLineItems'),
		listLinks: op('orders.listLinks'),
		listNotifications: op('orders.listNotifications'),
		listOrderCopies: op('orders.listOrderCopies'),
		listOrderFactories: op('orders.listOrderFactories'),
		listOrderSubscriptions: op('orders.listOrderSubscriptions'),
		listPaymentAuthorizations: op('orders.listPaymentAuthorizations'),
		listPaymentCaptures: op('orders.listPaymentCaptures'),
		listPaymentRefunds: op('orders.listPaymentRefunds'),
		listPaymentSessions: op('orders.listPaymentSessions'),
		listPaymentVoids: op('orders.listPaymentVoids'),
		listRecurringOrderCopies: op('orders.listRecurringOrderCopies'),
		listResourceErrors: op('orders.listResourceErrors'),
		listShipments: op('orders.listShipments'),
		listStockLineItems: op('orders.listStockLineItems'),
		listStockReservations: op('orders.listStockReservations'),
		listStockTransfers: op('orders.listStockTransfers'),
		listTags: op('orders.listTags'),
		update: op('orders.update'),
	},
	organization: {
		get: op('organization.get'),
		listEventStores: op('organization.listEventStores'),
	},
	packages: {
		create: op('packages.create'),
		delete: op('packages.delete'),
		get: op('packages.get'),
		getStockLocation: op('packages.getStockLocation'),
		list: op('packages.list'),
		listAttachments: op('packages.listAttachments'),
		listEventStores: op('packages.listEventStores'),
		listParcels: op('packages.listParcels'),
		update: op('packages.update'),
	},
	parcelLineItems: {
		create: op('parcelLineItems.create'),
		delete: op('parcelLineItems.delete'),
		get: op('parcelLineItems.get'),
		getParcel: op('parcelLineItems.getParcel'),
		getStockLineItem: op('parcelLineItems.getStockLineItem'),
		list: op('parcelLineItems.list'),
		listEventStores: op('parcelLineItems.listEventStores'),
		update: op('parcelLineItems.update'),
	},
	parcels: {
		create: op('parcels.create'),
		delete: op('parcels.delete'),
		get: op('parcels.get'),
		getPackage: op('parcels.getPackage'),
		getShipment: op('parcels.getShipment'),
		list: op('parcels.list'),
		listAttachments: op('parcels.listAttachments'),
		listEventStores: op('parcels.listEventStores'),
		listEvents: op('parcels.listEvents'),
		listParcelLineItems: op('parcels.listParcelLineItems'),
		update: op('parcels.update'),
	},
	paymentAuthorizations: {
		create: op('paymentAuthorizations.create'),
		delete: op('paymentAuthorizations.delete'),
		get: op('paymentAuthorizations.get'),
		getOrder: op('paymentAuthorizations.getOrder'),
		getPaymentSession: op('paymentAuthorizations.getPaymentSession'),
		getPaymentVoid: op('paymentAuthorizations.getPaymentVoid'),
		list: op('paymentAuthorizations.list'),
		listAttachments: op('paymentAuthorizations.listAttachments'),
		listEventStores: op('paymentAuthorizations.listEventStores'),
		listEvents: op('paymentAuthorizations.listEvents'),
		listPaymentCaptures: op('paymentAuthorizations.listPaymentCaptures'),
		update: op('paymentAuthorizations.update'),
	},
	paymentCaptures: {
		create: op('paymentCaptures.create'),
		delete: op('paymentCaptures.delete'),
		get: op('paymentCaptures.get'),
		getOrder: op('paymentCaptures.getOrder'),
		getPaymentAuthorization: op('paymentCaptures.getPaymentAuthorization'),
		getPaymentSession: op('paymentCaptures.getPaymentSession'),
		list: op('paymentCaptures.list'),
		listAttachments: op('paymentCaptures.listAttachments'),
		listEventStores: op('paymentCaptures.listEventStores'),
		listEvents: op('paymentCaptures.listEvents'),
		listPaymentRefunds: op('paymentCaptures.listPaymentRefunds'),
		update: op('paymentCaptures.update'),
	},
	paymentGateways: {
		get: op('paymentGateways.get'),
		list: op('paymentGateways.list'),
		listEventStores: op('paymentGateways.listEventStores'),
	},
	paymentLinks: {
		create: op('paymentLinks.create'),
		delete: op('paymentLinks.delete'),
		get: op('paymentLinks.get'),
		getBillingAddress: op('paymentLinks.getBillingAddress'),
		getOrder: op('paymentLinks.getOrder'),
		getPaymentSession: op('paymentLinks.getPaymentSession'),
		getPaymentSetting: op('paymentLinks.getPaymentSetting'),
		list: op('paymentLinks.list'),
		listAttachments: op('paymentLinks.listAttachments'),
		listEventStores: op('paymentLinks.listEventStores'),
		listEvents: op('paymentLinks.listEvents'),
		update: op('paymentLinks.update'),
	},
	paymentMethods: {
		create: op('paymentMethods.create'),
		delete: op('paymentMethods.delete'),
		get: op('paymentMethods.get'),
		getMarket: op('paymentMethods.getMarket'),
		getStore: op('paymentMethods.getStore'),
		list: op('paymentMethods.list'),
		listAttachments: op('paymentMethods.listAttachments'),
		listEventStores: op('paymentMethods.listEventStores'),
		update: op('paymentMethods.update'),
	},
	paymentOptions: {
		create: op('paymentOptions.create'),
		delete: op('paymentOptions.delete'),
		get: op('paymentOptions.get'),
		getOrder: op('paymentOptions.getOrder'),
		list: op('paymentOptions.list'),
		listAttachments: op('paymentOptions.listAttachments'),
		listEventStores: op('paymentOptions.listEventStores'),
		update: op('paymentOptions.update'),
	},
	paymentRefunds: {
		create: op('paymentRefunds.create'),
		delete: op('paymentRefunds.delete'),
		get: op('paymentRefunds.get'),
		getOrder: op('paymentRefunds.getOrder'),
		getPaymentCapture: op('paymentRefunds.getPaymentCapture'),
		getPaymentSession: op('paymentRefunds.getPaymentSession'),
		getReturn: op('paymentRefunds.getReturn'),
		list: op('paymentRefunds.list'),
		listAttachments: op('paymentRefunds.listAttachments'),
		listEventStores: op('paymentRefunds.listEventStores'),
		listEvents: op('paymentRefunds.listEvents'),
		update: op('paymentRefunds.update'),
	},
	paymentRules: {
		create: op('paymentRules.create'),
		delete: op('paymentRules.delete'),
		get: op('paymentRules.get'),
		list: op('paymentRules.list'),
		listEventStores: op('paymentRules.listEventStores'),
		update: op('paymentRules.update'),
	},
	paymentSessions: {
		create: op('paymentSessions.create'),
		delete: op('paymentSessions.delete'),
		get: op('paymentSessions.get'),
		getOrder: op('paymentSessions.getOrder'),
		getPaymentAuthorization: op('paymentSessions.getPaymentAuthorization'),
		getPaymentVoid: op('paymentSessions.getPaymentVoid'),
		getPaymentWallet: op('paymentSessions.getPaymentWallet'),
		list: op('paymentSessions.list'),
		listAttachments: op('paymentSessions.listAttachments'),
		listEventStores: op('paymentSessions.listEventStores'),
		listEvents: op('paymentSessions.listEvents'),
		listPaymentCaptures: op('paymentSessions.listPaymentCaptures'),
		listPaymentRefunds: op('paymentSessions.listPaymentRefunds'),
		listPaymentTransactions: op('paymentSessions.listPaymentTransactions'),
		update: op('paymentSessions.update'),
	},
	paymentSettingAdyens: {
		create: op('paymentSettingAdyens.create'),
		delete: op('paymentSettingAdyens.delete'),
		get: op('paymentSettingAdyens.get'),
		list: op('paymentSettingAdyens.list'),
		listEventStores: op('paymentSettingAdyens.listEventStores'),
		listEvents: op('paymentSettingAdyens.listEvents'),
		listOrderSubscriptions: op('paymentSettingAdyens.listOrderSubscriptions'),
		listPaymentLinks: op('paymentSettingAdyens.listPaymentLinks'),
		listPaymentSessions: op('paymentSettingAdyens.listPaymentSessions'),
		listPaymentTransactions: op('paymentSettingAdyens.listPaymentTransactions'),
		listPaymentWallets: op('paymentSettingAdyens.listPaymentWallets'),
		update: op('paymentSettingAdyens.update'),
	},
	paymentSettingBraintrees: {
		create: op('paymentSettingBraintrees.create'),
		delete: op('paymentSettingBraintrees.delete'),
		get: op('paymentSettingBraintrees.get'),
		list: op('paymentSettingBraintrees.list'),
		listEventStores: op('paymentSettingBraintrees.listEventStores'),
		listEvents: op('paymentSettingBraintrees.listEvents'),
		listOrderSubscriptions: op(
			'paymentSettingBraintrees.listOrderSubscriptions',
		),
		listPaymentLinks: op('paymentSettingBraintrees.listPaymentLinks'),
		listPaymentSessions: op('paymentSettingBraintrees.listPaymentSessions'),
		listPaymentTransactions: op(
			'paymentSettingBraintrees.listPaymentTransactions',
		),
		listPaymentWallets: op('paymentSettingBraintrees.listPaymentWallets'),
		update: op('paymentSettingBraintrees.update'),
	},
	paymentSettingCheckoutComs: {
		create: op('paymentSettingCheckoutComs.create'),
		delete: op('paymentSettingCheckoutComs.delete'),
		get: op('paymentSettingCheckoutComs.get'),
		list: op('paymentSettingCheckoutComs.list'),
		listEventStores: op('paymentSettingCheckoutComs.listEventStores'),
		listEvents: op('paymentSettingCheckoutComs.listEvents'),
		listOrderSubscriptions: op(
			'paymentSettingCheckoutComs.listOrderSubscriptions',
		),
		listPaymentLinks: op('paymentSettingCheckoutComs.listPaymentLinks'),
		listPaymentSessions: op('paymentSettingCheckoutComs.listPaymentSessions'),
		listPaymentTransactions: op(
			'paymentSettingCheckoutComs.listPaymentTransactions',
		),
		listPaymentWallets: op('paymentSettingCheckoutComs.listPaymentWallets'),
		update: op('paymentSettingCheckoutComs.update'),
	},
	paymentSettingExternals: {
		create: op('paymentSettingExternals.create'),
		delete: op('paymentSettingExternals.delete'),
		get: op('paymentSettingExternals.get'),
		list: op('paymentSettingExternals.list'),
		listEventStores: op('paymentSettingExternals.listEventStores'),
		listEvents: op('paymentSettingExternals.listEvents'),
		listOrderSubscriptions: op(
			'paymentSettingExternals.listOrderSubscriptions',
		),
		listPaymentLinks: op('paymentSettingExternals.listPaymentLinks'),
		listPaymentSessions: op('paymentSettingExternals.listPaymentSessions'),
		listPaymentTransactions: op(
			'paymentSettingExternals.listPaymentTransactions',
		),
		listPaymentWallets: op('paymentSettingExternals.listPaymentWallets'),
		update: op('paymentSettingExternals.update'),
	},
	paymentSettingGiftCards: {
		create: op('paymentSettingGiftCards.create'),
		delete: op('paymentSettingGiftCards.delete'),
		get: op('paymentSettingGiftCards.get'),
		list: op('paymentSettingGiftCards.list'),
		listEventStores: op('paymentSettingGiftCards.listEventStores'),
		listEvents: op('paymentSettingGiftCards.listEvents'),
		listOrderSubscriptions: op(
			'paymentSettingGiftCards.listOrderSubscriptions',
		),
		listPaymentLinks: op('paymentSettingGiftCards.listPaymentLinks'),
		listPaymentSessions: op('paymentSettingGiftCards.listPaymentSessions'),
		listPaymentTransactions: op(
			'paymentSettingGiftCards.listPaymentTransactions',
		),
		listPaymentWallets: op('paymentSettingGiftCards.listPaymentWallets'),
		update: op('paymentSettingGiftCards.update'),
	},
	paymentSettingManuals: {
		create: op('paymentSettingManuals.create'),
		delete: op('paymentSettingManuals.delete'),
		get: op('paymentSettingManuals.get'),
		list: op('paymentSettingManuals.list'),
		listEventStores: op('paymentSettingManuals.listEventStores'),
		listEvents: op('paymentSettingManuals.listEvents'),
		listOrderSubscriptions: op('paymentSettingManuals.listOrderSubscriptions'),
		listPaymentLinks: op('paymentSettingManuals.listPaymentLinks'),
		listPaymentSessions: op('paymentSettingManuals.listPaymentSessions'),
		listPaymentTransactions: op(
			'paymentSettingManuals.listPaymentTransactions',
		),
		listPaymentWallets: op('paymentSettingManuals.listPaymentWallets'),
		update: op('paymentSettingManuals.update'),
	},
	paymentSettingPaypals: {
		create: op('paymentSettingPaypals.create'),
		delete: op('paymentSettingPaypals.delete'),
		get: op('paymentSettingPaypals.get'),
		list: op('paymentSettingPaypals.list'),
		listEventStores: op('paymentSettingPaypals.listEventStores'),
		listEvents: op('paymentSettingPaypals.listEvents'),
		listOrderSubscriptions: op('paymentSettingPaypals.listOrderSubscriptions'),
		listPaymentLinks: op('paymentSettingPaypals.listPaymentLinks'),
		listPaymentSessions: op('paymentSettingPaypals.listPaymentSessions'),
		listPaymentTransactions: op(
			'paymentSettingPaypals.listPaymentTransactions',
		),
		listPaymentWallets: op('paymentSettingPaypals.listPaymentWallets'),
		update: op('paymentSettingPaypals.update'),
	},
	paymentSettingStripes: {
		create: op('paymentSettingStripes.create'),
		delete: op('paymentSettingStripes.delete'),
		get: op('paymentSettingStripes.get'),
		list: op('paymentSettingStripes.list'),
		listEventStores: op('paymentSettingStripes.listEventStores'),
		listEvents: op('paymentSettingStripes.listEvents'),
		listOrderSubscriptions: op('paymentSettingStripes.listOrderSubscriptions'),
		listPaymentLinks: op('paymentSettingStripes.listPaymentLinks'),
		listPaymentSessions: op('paymentSettingStripes.listPaymentSessions'),
		listPaymentTransactions: op(
			'paymentSettingStripes.listPaymentTransactions',
		),
		listPaymentWallets: op('paymentSettingStripes.listPaymentWallets'),
		update: op('paymentSettingStripes.update'),
	},
	paymentSettings: {
		get: op('paymentSettings.get'),
		list: op('paymentSettings.list'),
		listEventStores: op('paymentSettings.listEventStores'),
		listEvents: op('paymentSettings.listEvents'),
		listOrderSubscriptions: op('paymentSettings.listOrderSubscriptions'),
		listPaymentLinks: op('paymentSettings.listPaymentLinks'),
		listPaymentSessions: op('paymentSettings.listPaymentSessions'),
		listPaymentTransactions: op('paymentSettings.listPaymentTransactions'),
		listPaymentWallets: op('paymentSettings.listPaymentWallets'),
	},
	paymentTransactions: {
		get: op('paymentTransactions.get'),
		getOrder: op('paymentTransactions.getOrder'),
		getPaymentSession: op('paymentTransactions.getPaymentSession'),
		list: op('paymentTransactions.list'),
		listAttachments: op('paymentTransactions.listAttachments'),
		listEventStores: op('paymentTransactions.listEventStores'),
		listEvents: op('paymentTransactions.listEvents'),
	},
	paymentVoids: {
		create: op('paymentVoids.create'),
		delete: op('paymentVoids.delete'),
		get: op('paymentVoids.get'),
		getOrder: op('paymentVoids.getOrder'),
		getPaymentAuthorization: op('paymentVoids.getPaymentAuthorization'),
		getPaymentSession: op('paymentVoids.getPaymentSession'),
		list: op('paymentVoids.list'),
		listAttachments: op('paymentVoids.listAttachments'),
		listEventStores: op('paymentVoids.listEventStores'),
		listEvents: op('paymentVoids.listEvents'),
		update: op('paymentVoids.update'),
	},
	paymentWallets: {
		create: op('paymentWallets.create'),
		delete: op('paymentWallets.delete'),
		get: op('paymentWallets.get'),
		getCustomer: op('paymentWallets.getCustomer'),
		getPaymentSetting: op('paymentWallets.getPaymentSetting'),
		list: op('paymentWallets.list'),
		listAttachments: op('paymentWallets.listAttachments'),
		listEventStores: op('paymentWallets.listEventStores'),
		listEvents: op('paymentWallets.listEvents'),
		listOrderSubscriptions: op('paymentWallets.listOrderSubscriptions'),
		listPaymentSessions: op('paymentWallets.listPaymentSessions'),
		update: op('paymentWallets.update'),
	},
	paypalGateways: {
		create: op('paypalGateways.create'),
		delete: op('paypalGateways.delete'),
		get: op('paypalGateways.get'),
		list: op('paypalGateways.list'),
		listEventStores: op('paypalGateways.listEventStores'),
		update: op('paypalGateways.update'),
	},
	paypalPayments: {
		create: op('paypalPayments.create'),
		delete: op('paypalPayments.delete'),
		get: op('paypalPayments.get'),
		getOrder: op('paypalPayments.getOrder'),
		list: op('paypalPayments.list'),
		listEventStores: op('paypalPayments.listEventStores'),
		update: op('paypalPayments.update'),
	},
	percentageDiscountPromotions: {
		create: op('percentageDiscountPromotions.create'),
		delete: op('percentageDiscountPromotions.delete'),
		get: op('percentageDiscountPromotions.get'),
		getCouponCodesPromotionRule: op(
			'percentageDiscountPromotions.getCouponCodesPromotionRule',
		),
		getCustomPromotionRule: op(
			'percentageDiscountPromotions.getCustomPromotionRule',
		),
		getMarket: op('percentageDiscountPromotions.getMarket'),
		getOrderAmountPromotionRule: op(
			'percentageDiscountPromotions.getOrderAmountPromotionRule',
		),
		getSkuList: op('percentageDiscountPromotions.getSkuList'),
		getSkuListPromotionRule: op(
			'percentageDiscountPromotions.getSkuListPromotionRule',
		),
		list: op('percentageDiscountPromotions.list'),
		listAttachments: op('percentageDiscountPromotions.listAttachments'),
		listCoupons: op('percentageDiscountPromotions.listCoupons'),
		listEventStores: op('percentageDiscountPromotions.listEventStores'),
		listEvents: op('percentageDiscountPromotions.listEvents'),
		listSkus: op('percentageDiscountPromotions.listSkus'),
		listTags: op('percentageDiscountPromotions.listTags'),
		update: op('percentageDiscountPromotions.update'),
	},
	pickups: {
		get: op('pickups.get'),
		getShipment: op('pickups.getShipment'),
		list: op('pickups.list'),
		listEventStores: op('pickups.listEventStores'),
		listEvents: op('pickups.listEvents'),
		listParcels: op('pickups.listParcels'),
	},
	priceFrequencyTiers: {
		create: op('priceFrequencyTiers.create'),
		delete: op('priceFrequencyTiers.delete'),
		get: op('priceFrequencyTiers.get'),
		getPrice: op('priceFrequencyTiers.getPrice'),
		list: op('priceFrequencyTiers.list'),
		listAttachments: op('priceFrequencyTiers.listAttachments'),
		listEventStores: op('priceFrequencyTiers.listEventStores'),
		listEvents: op('priceFrequencyTiers.listEvents'),
		update: op('priceFrequencyTiers.update'),
	},
	priceListSchedulers: {
		create: op('priceListSchedulers.create'),
		delete: op('priceListSchedulers.delete'),
		get: op('priceListSchedulers.get'),
		getMarket: op('priceListSchedulers.getMarket'),
		getPriceList: op('priceListSchedulers.getPriceList'),
		list: op('priceListSchedulers.list'),
		listEventStores: op('priceListSchedulers.listEventStores'),
		listEvents: op('priceListSchedulers.listEvents'),
		update: op('priceListSchedulers.update'),
	},
	priceLists: {
		create: op('priceLists.create'),
		delete: op('priceLists.delete'),
		get: op('priceLists.get'),
		list: op('priceLists.list'),
		listAttachments: op('priceLists.listAttachments'),
		listEventStores: op('priceLists.listEventStores'),
		listPriceListSchedulers: op('priceLists.listPriceListSchedulers'),
		listPrices: op('priceLists.listPrices'),
		update: op('priceLists.update'),
	},
	priceTiers: {
		get: op('priceTiers.get'),
		getPrice: op('priceTiers.getPrice'),
		list: op('priceTiers.list'),
		listAttachments: op('priceTiers.listAttachments'),
		listEventStores: op('priceTiers.listEventStores'),
	},
	priceVolumeTiers: {
		create: op('priceVolumeTiers.create'),
		delete: op('priceVolumeTiers.delete'),
		get: op('priceVolumeTiers.get'),
		getPrice: op('priceVolumeTiers.getPrice'),
		list: op('priceVolumeTiers.list'),
		listAttachments: op('priceVolumeTiers.listAttachments'),
		listEventStores: op('priceVolumeTiers.listEventStores'),
		listEvents: op('priceVolumeTiers.listEvents'),
		update: op('priceVolumeTiers.update'),
	},
	prices: {
		create: op('prices.create'),
		delete: op('prices.delete'),
		get: op('prices.get'),
		getJwtCustomer: op('prices.getJwtCustomer'),
		getPriceList: op('prices.getPriceList'),
		getSku: op('prices.getSku'),
		list: op('prices.list'),
		listAttachments: op('prices.listAttachments'),
		listEventStores: op('prices.listEventStores'),
		listJwtMarkets: op('prices.listJwtMarkets'),
		listJwtStockLocations: op('prices.listJwtStockLocations'),
		listPriceFrequencyTiers: op('prices.listPriceFrequencyTiers'),
		listPriceTiers: op('prices.listPriceTiers'),
		listPriceVolumeTiers: op('prices.listPriceVolumeTiers'),
		update: op('prices.update'),
	},
	promotionRules: {
		get: op('promotionRules.get'),
		list: op('promotionRules.list'),
		listEventStores: op('promotionRules.listEventStores'),
	},
	promotions: {
		get: op('promotions.get'),
		getCouponCodesPromotionRule: op('promotions.getCouponCodesPromotionRule'),
		getCustomPromotionRule: op('promotions.getCustomPromotionRule'),
		getMarket: op('promotions.getMarket'),
		getOrderAmountPromotionRule: op('promotions.getOrderAmountPromotionRule'),
		getSkuList: op('promotions.getSkuList'),
		getSkuListPromotionRule: op('promotions.getSkuListPromotionRule'),
		list: op('promotions.list'),
		listAttachments: op('promotions.listAttachments'),
		listCoupons: op('promotions.listCoupons'),
		listEventStores: op('promotions.listEventStores'),
		listEvents: op('promotions.listEvents'),
		listTags: op('promotions.listTags'),
	},
	recurringOrderCopies: {
		create: op('recurringOrderCopies.create'),
		delete: op('recurringOrderCopies.delete'),
		get: op('recurringOrderCopies.get'),
		getOrderSubscription: op('recurringOrderCopies.getOrderSubscription'),
		getSourceOrder: op('recurringOrderCopies.getSourceOrder'),
		getTargetOrder: op('recurringOrderCopies.getTargetOrder'),
		list: op('recurringOrderCopies.list'),
		listEventStores: op('recurringOrderCopies.listEventStores'),
		listEvents: op('recurringOrderCopies.listEvents'),
		update: op('recurringOrderCopies.update'),
	},
	refunds: {
		get: op('refunds.get'),
		getOrder: op('refunds.getOrder'),
		getReferenceCapture: op('refunds.getReferenceCapture'),
		getReturn: op('refunds.getReturn'),
		list: op('refunds.list'),
		listAttachments: op('refunds.listAttachments'),
		listEventStores: op('refunds.listEventStores'),
		listEvents: op('refunds.listEvents'),
		update: op('refunds.update'),
	},
	reservedStocks: {
		get: op('reservedStocks.get'),
		getSku: op('reservedStocks.getSku'),
		getStockItem: op('reservedStocks.getStockItem'),
		list: op('reservedStocks.list'),
		listEventStores: op('reservedStocks.listEventStores'),
		listStockReservations: op('reservedStocks.listStockReservations'),
	},
	resourceErrors: {
		get: op('resourceErrors.get'),
		list: op('resourceErrors.list'),
		listEventStores: op('resourceErrors.listEventStores'),
	},
	returnLineItems: {
		create: op('returnLineItems.create'),
		delete: op('returnLineItems.delete'),
		get: op('returnLineItems.get'),
		getLineItem: op('returnLineItems.getLineItem'),
		getReturn: op('returnLineItems.getReturn'),
		list: op('returnLineItems.list'),
		listEventStores: op('returnLineItems.listEventStores'),
		update: op('returnLineItems.update'),
	},
	returns: {
		create: op('returns.create'),
		delete: op('returns.delete'),
		get: op('returns.get'),
		getCustomer: op('returns.getCustomer'),
		getDestinationAddress: op('returns.getDestinationAddress'),
		getOrder: op('returns.getOrder'),
		getOriginAddress: op('returns.getOriginAddress'),
		getStockLocation: op('returns.getStockLocation'),
		list: op('returns.list'),
		listAttachments: op('returns.listAttachments'),
		listEventStores: op('returns.listEventStores'),
		listEvents: op('returns.listEvents'),
		listPaymentRefunds: op('returns.listPaymentRefunds'),
		listResourceErrors: op('returns.listResourceErrors'),
		listReturnLineItems: op('returns.listReturnLineItems'),
		listTags: op('returns.listTags'),
		update: op('returns.update'),
	},
	satispayGateways: {
		create: op('satispayGateways.create'),
		delete: op('satispayGateways.delete'),
		get: op('satispayGateways.get'),
		list: op('satispayGateways.list'),
		listEventStores: op('satispayGateways.listEventStores'),
		update: op('satispayGateways.update'),
	},
	satispayPayments: {
		create: op('satispayPayments.create'),
		delete: op('satispayPayments.delete'),
		get: op('satispayPayments.get'),
		getOrder: op('satispayPayments.getOrder'),
		list: op('satispayPayments.list'),
		listEventStores: op('satispayPayments.listEventStores'),
		update: op('satispayPayments.update'),
	},
	shipmentLineItems: {
		get: op('shipmentLineItems.get'),
		getLineItem: op('shipmentLineItems.getLineItem'),
		getShipment: op('shipmentLineItems.getShipment'),
		getSku: op('shipmentLineItems.getSku'),
		getStockItem: op('shipmentLineItems.getStockItem'),
		getStockReservation: op('shipmentLineItems.getStockReservation'),
		list: op('shipmentLineItems.list'),
		listEventStores: op('shipmentLineItems.listEventStores'),
	},
	shipments: {
		create: op('shipments.create'),
		delete: op('shipments.delete'),
		get: op('shipments.get'),
		getDeliveryLeadTime: op('shipments.getDeliveryLeadTime'),
		getInventoryStockLocation: op('shipments.getInventoryStockLocation'),
		getOrder: op('shipments.getOrder'),
		getOriginAddress: op('shipments.getOriginAddress'),
		getPickup: op('shipments.getPickup'),
		getShippingAddress: op('shipments.getShippingAddress'),
		getShippingCategory: op('shipments.getShippingCategory'),
		getShippingMethod: op('shipments.getShippingMethod'),
		getStockLocation: op('shipments.getStockLocation'),
		list: op('shipments.list'),
		listAttachments: op('shipments.listAttachments'),
		listAvailableShippingMethods: op('shipments.listAvailableShippingMethods'),
		listCarrierAccounts: op('shipments.listCarrierAccounts'),
		listEventStores: op('shipments.listEventStores'),
		listEvents: op('shipments.listEvents'),
		listLineItems: op('shipments.listLineItems'),
		listParcels: op('shipments.listParcels'),
		listStockLineItems: op('shipments.listStockLineItems'),
		listStockTransfers: op('shipments.listStockTransfers'),
		listTags: op('shipments.listTags'),
		update: op('shipments.update'),
	},
	shippingCategories: {
		create: op('shippingCategories.create'),
		delete: op('shippingCategories.delete'),
		get: op('shippingCategories.get'),
		list: op('shippingCategories.list'),
		listAttachments: op('shippingCategories.listAttachments'),
		listEventStores: op('shippingCategories.listEventStores'),
		listSkus: op('shippingCategories.listSkus'),
		update: op('shippingCategories.update'),
	},
	shippingMethodTiers: {
		get: op('shippingMethodTiers.get'),
		getShippingMethod: op('shippingMethodTiers.getShippingMethod'),
		list: op('shippingMethodTiers.list'),
		listAttachments: op('shippingMethodTiers.listAttachments'),
		listEventStores: op('shippingMethodTiers.listEventStores'),
	},
	shippingMethods: {
		create: op('shippingMethods.create'),
		delete: op('shippingMethods.delete'),
		get: op('shippingMethods.get'),
		getDeliveryLeadTimeForShipment: op(
			'shippingMethods.getDeliveryLeadTimeForShipment',
		),
		getMarket: op('shippingMethods.getMarket'),
		getShippingCategory: op('shippingMethods.getShippingCategory'),
		getShippingZone: op('shippingMethods.getShippingZone'),
		getStockLocation: op('shippingMethods.getStockLocation'),
		list: op('shippingMethods.list'),
		listAttachments: op('shippingMethods.listAttachments'),
		listEventStores: op('shippingMethods.listEventStores'),
		listEvents: op('shippingMethods.listEvents'),
		listNotifications: op('shippingMethods.listNotifications'),
		listShippingMethodTiers: op('shippingMethods.listShippingMethodTiers'),
		listShippingWeightTiers: op('shippingMethods.listShippingWeightTiers'),
		listTags: op('shippingMethods.listTags'),
		update: op('shippingMethods.update'),
	},
	shippingWeightTiers: {
		create: op('shippingWeightTiers.create'),
		delete: op('shippingWeightTiers.delete'),
		get: op('shippingWeightTiers.get'),
		getShippingMethod: op('shippingWeightTiers.getShippingMethod'),
		list: op('shippingWeightTiers.list'),
		listAttachments: op('shippingWeightTiers.listAttachments'),
		listEventStores: op('shippingWeightTiers.listEventStores'),
		listEvents: op('shippingWeightTiers.listEvents'),
		update: op('shippingWeightTiers.update'),
	},
	shippingZones: {
		create: op('shippingZones.create'),
		delete: op('shippingZones.delete'),
		get: op('shippingZones.get'),
		list: op('shippingZones.list'),
		listAttachments: op('shippingZones.listAttachments'),
		listEventStores: op('shippingZones.listEventStores'),
		update: op('shippingZones.update'),
	},
	skuListItems: {
		create: op('skuListItems.create'),
		delete: op('skuListItems.delete'),
		get: op('skuListItems.get'),
		getSku: op('skuListItems.getSku'),
		getSkuList: op('skuListItems.getSkuList'),
		list: op('skuListItems.list'),
		listEventStores: op('skuListItems.listEventStores'),
		update: op('skuListItems.update'),
	},
	skuListPromotionRules: {
		create: op('skuListPromotionRules.create'),
		delete: op('skuListPromotionRules.delete'),
		get: op('skuListPromotionRules.get'),
		getSkuList: op('skuListPromotionRules.getSkuList'),
		list: op('skuListPromotionRules.list'),
		listEventStores: op('skuListPromotionRules.listEventStores'),
		listSkus: op('skuListPromotionRules.listSkus'),
		update: op('skuListPromotionRules.update'),
	},
	skuLists: {
		create: op('skuLists.create'),
		delete: op('skuLists.delete'),
		get: op('skuLists.get'),
		getCustomer: op('skuLists.getCustomer'),
		list: op('skuLists.list'),
		listAttachments: op('skuLists.listAttachments'),
		listBundles: op('skuLists.listBundles'),
		listEventStores: op('skuLists.listEventStores'),
		listLinks: op('skuLists.listLinks'),
		listSkuListItems: op('skuLists.listSkuListItems'),
		listSkus: op('skuLists.listSkus'),
		update: op('skuLists.update'),
	},
	skuOptions: {
		create: op('skuOptions.create'),
		delete: op('skuOptions.delete'),
		get: op('skuOptions.get'),
		getMarket: op('skuOptions.getMarket'),
		list: op('skuOptions.list'),
		listAttachments: op('skuOptions.listAttachments'),
		listEventStores: op('skuOptions.listEventStores'),
		listEvents: op('skuOptions.listEvents'),
		listTags: op('skuOptions.listTags'),
		update: op('skuOptions.update'),
	},
	skus: {
		create: op('skus.create'),
		delete: op('skus.delete'),
		get: op('skus.get'),
		getJwtCustomer: op('skus.getJwtCustomer'),
		getShippingCategory: op('skus.getShippingCategory'),
		list: op('skus.list'),
		listAttachments: op('skus.listAttachments'),
		listDeliveryLeadTimes: op('skus.listDeliveryLeadTimes'),
		listEventStores: op('skus.listEventStores'),
		listEvents: op('skus.listEvents'),
		listJwtMarkets: op('skus.listJwtMarkets'),
		listJwtStockLocations: op('skus.listJwtStockLocations'),
		listLinks: op('skus.listLinks'),
		listPrices: op('skus.listPrices'),
		listSkuListItems: op('skus.listSkuListItems'),
		listSkuLists: op('skus.listSkuLists'),
		listSkuOptions: op('skus.listSkuOptions'),
		listStockItems: op('skus.listStockItems'),
		listStockReservations: op('skus.listStockReservations'),
		listTags: op('skus.listTags'),
		update: op('skus.update'),
	},
	stockItems: {
		create: op('stockItems.create'),
		delete: op('stockItems.delete'),
		get: op('stockItems.get'),
		getReservedStock: op('stockItems.getReservedStock'),
		getSku: op('stockItems.getSku'),
		getStockLocation: op('stockItems.getStockLocation'),
		list: op('stockItems.list'),
		listAttachments: op('stockItems.listAttachments'),
		listEventStores: op('stockItems.listEventStores'),
		listStockReservations: op('stockItems.listStockReservations'),
		update: op('stockItems.update'),
	},
	stockLineItems: {
		create: op('stockLineItems.create'),
		delete: op('stockLineItems.delete'),
		get: op('stockLineItems.get'),
		getLineItem: op('stockLineItems.getLineItem'),
		getShipment: op('stockLineItems.getShipment'),
		getSku: op('stockLineItems.getSku'),
		getStockItem: op('stockLineItems.getStockItem'),
		getStockReservation: op('stockLineItems.getStockReservation'),
		list: op('stockLineItems.list'),
		listEventStores: op('stockLineItems.listEventStores'),
		update: op('stockLineItems.update'),
	},
	stockLocations: {
		create: op('stockLocations.create'),
		delete: op('stockLocations.delete'),
		get: op('stockLocations.get'),
		getAddress: op('stockLocations.getAddress'),
		list: op('stockLocations.list'),
		listAttachments: op('stockLocations.listAttachments'),
		listEventStores: op('stockLocations.listEventStores'),
		listInventoryReturnLocations: op(
			'stockLocations.listInventoryReturnLocations',
		),
		listInventoryStockLocations: op(
			'stockLocations.listInventoryStockLocations',
		),
		listStockItems: op('stockLocations.listStockItems'),
		listStockTransfers: op('stockLocations.listStockTransfers'),
		listStores: op('stockLocations.listStores'),
		update: op('stockLocations.update'),
	},
	stockReservations: {
		create: op('stockReservations.create'),
		delete: op('stockReservations.delete'),
		get: op('stockReservations.get'),
		getLineItem: op('stockReservations.getLineItem'),
		getOrder: op('stockReservations.getOrder'),
		getReservedStock: op('stockReservations.getReservedStock'),
		getSku: op('stockReservations.getSku'),
		getStockItem: op('stockReservations.getStockItem'),
		getStockLineItem: op('stockReservations.getStockLineItem'),
		getStockTransfer: op('stockReservations.getStockTransfer'),
		list: op('stockReservations.list'),
		listEventStores: op('stockReservations.listEventStores'),
		update: op('stockReservations.update'),
	},
	stockTransfers: {
		create: op('stockTransfers.create'),
		delete: op('stockTransfers.delete'),
		get: op('stockTransfers.get'),
		getDestinationStockLocation: op(
			'stockTransfers.getDestinationStockLocation',
		),
		getLineItem: op('stockTransfers.getLineItem'),
		getOriginStockLocation: op('stockTransfers.getOriginStockLocation'),
		getShipment: op('stockTransfers.getShipment'),
		getSku: op('stockTransfers.getSku'),
		getStockReservation: op('stockTransfers.getStockReservation'),
		list: op('stockTransfers.list'),
		listAttachments: op('stockTransfers.listAttachments'),
		listEventStores: op('stockTransfers.listEventStores'),
		listEvents: op('stockTransfers.listEvents'),
		update: op('stockTransfers.update'),
	},
	stores: {
		create: op('stores.create'),
		delete: op('stores.delete'),
		get: op('stores.get'),
		getMarket: op('stores.getMarket'),
		getMerchant: op('stores.getMerchant'),
		getStockLocation: op('stores.getStockLocation'),
		list: op('stores.list'),
		listEventStores: op('stores.listEventStores'),
		listEvents: op('stores.listEvents'),
		listOrders: op('stores.listOrders'),
		update: op('stores.update'),
	},
	stripeGateways: {
		create: op('stripeGateways.create'),
		delete: op('stripeGateways.delete'),
		get: op('stripeGateways.get'),
		list: op('stripeGateways.list'),
		listEventStores: op('stripeGateways.listEventStores'),
		update: op('stripeGateways.update'),
	},
	stripePayments: {
		create: op('stripePayments.create'),
		delete: op('stripePayments.delete'),
		get: op('stripePayments.get'),
		getOrder: op('stripePayments.getOrder'),
		list: op('stripePayments.list'),
		listEventStores: op('stripePayments.listEventStores'),
		update: op('stripePayments.update'),
	},
	stripeTaxAccounts: {
		create: op('stripeTaxAccounts.create'),
		delete: op('stripeTaxAccounts.delete'),
		get: op('stripeTaxAccounts.get'),
		list: op('stripeTaxAccounts.list'),
		listAttachments: op('stripeTaxAccounts.listAttachments'),
		listEventStores: op('stripeTaxAccounts.listEventStores'),
		listEvents: op('stripeTaxAccounts.listEvents'),
		listMarkets: op('stripeTaxAccounts.listMarkets'),
		listTaxCategories: op('stripeTaxAccounts.listTaxCategories'),
		update: op('stripeTaxAccounts.update'),
	},
	subscriptionModels: {
		create: op('subscriptionModels.create'),
		delete: op('subscriptionModels.delete'),
		get: op('subscriptionModels.get'),
		list: op('subscriptionModels.list'),
		listAttachments: op('subscriptionModels.listAttachments'),
		listEventStores: op('subscriptionModels.listEventStores'),
		listMarkets: op('subscriptionModels.listMarkets'),
		listOrderSubscriptions: op('subscriptionModels.listOrderSubscriptions'),
		update: op('subscriptionModels.update'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		listEventStores: op('tags.listEventStores'),
		update: op('tags.update'),
	},
	talonOneAccounts: {
		create: op('talonOneAccounts.create'),
		delete: op('talonOneAccounts.delete'),
		get: op('talonOneAccounts.get'),
		list: op('talonOneAccounts.list'),
		listAttachments: op('talonOneAccounts.listAttachments'),
		listDiscountEngineItems: op('talonOneAccounts.listDiscountEngineItems'),
		listEventStores: op('talonOneAccounts.listEventStores'),
		listMarkets: op('talonOneAccounts.listMarkets'),
		update: op('talonOneAccounts.update'),
	},
	taxCalculators: {
		get: op('taxCalculators.get'),
		list: op('taxCalculators.list'),
		listAttachments: op('taxCalculators.listAttachments'),
		listEventStores: op('taxCalculators.listEventStores'),
		listEvents: op('taxCalculators.listEvents'),
		listMarkets: op('taxCalculators.listMarkets'),
	},
	taxCategories: {
		create: op('taxCategories.create'),
		delete: op('taxCategories.delete'),
		get: op('taxCategories.get'),
		getSku: op('taxCategories.getSku'),
		list: op('taxCategories.list'),
		listAttachments: op('taxCategories.listAttachments'),
		listEventStores: op('taxCategories.listEventStores'),
		update: op('taxCategories.update'),
	},
	taxRules: {
		create: op('taxRules.create'),
		delete: op('taxRules.delete'),
		get: op('taxRules.get'),
		getManualTaxCalculator: op('taxRules.getManualTaxCalculator'),
		list: op('taxRules.list'),
		listEventStores: op('taxRules.listEventStores'),
		update: op('taxRules.update'),
	},
	taxjarAccounts: {
		create: op('taxjarAccounts.create'),
		delete: op('taxjarAccounts.delete'),
		get: op('taxjarAccounts.get'),
		list: op('taxjarAccounts.list'),
		listAttachments: op('taxjarAccounts.listAttachments'),
		listEventStores: op('taxjarAccounts.listEventStores'),
		listEvents: op('taxjarAccounts.listEvents'),
		listMarkets: op('taxjarAccounts.listMarkets'),
		listTaxCategories: op('taxjarAccounts.listTaxCategories'),
		update: op('taxjarAccounts.update'),
	},
	transactions: {
		get: op('transactions.get'),
		getOrder: op('transactions.getOrder'),
		list: op('transactions.list'),
		listAttachments: op('transactions.listAttachments'),
		listEventStores: op('transactions.listEventStores'),
		listEvents: op('transactions.listEvents'),
	},
	vertexAccounts: {
		create: op('vertexAccounts.create'),
		delete: op('vertexAccounts.delete'),
		get: op('vertexAccounts.get'),
		list: op('vertexAccounts.list'),
		listAttachments: op('vertexAccounts.listAttachments'),
		listEventStores: op('vertexAccounts.listEventStores'),
		listEvents: op('vertexAccounts.listEvents'),
		listMarkets: op('vertexAccounts.listMarkets'),
		update: op('vertexAccounts.update'),
	},
	voids: {
		get: op('voids.get'),
		getOrder: op('voids.getOrder'),
		getReferenceAuthorization: op('voids.getReferenceAuthorization'),
		list: op('voids.list'),
		listAttachments: op('voids.listAttachments'),
		listEventStores: op('voids.listEventStores'),
		listEvents: op('voids.listEvents'),
		update: op('voids.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		listEventStores: op('webhooks.listEventStores'),
		listLastEventCallbacks: op('webhooks.listLastEventCallbacks'),
		update: op('webhooks.update'),
	},
	wireTransfers: {
		create: op('wireTransfers.create'),
		delete: op('wireTransfers.delete'),
		get: op('wireTransfers.get'),
		getOrder: op('wireTransfers.getOrder'),
		list: op('wireTransfers.list'),
		listEventStores: op('wireTransfers.listEventStores'),
		update: op('wireTransfers.update'),
	},
} as const;

export const commercelayerEndpointSchemas = {
	'addresses.create': commercelayerSchemaEntry('addresses.create'),
	'addresses.delete': commercelayerSchemaEntry('addresses.delete'),
	'addresses.get': commercelayerSchemaEntry('addresses.get'),
	'addresses.getGeocoder': commercelayerSchemaEntry('addresses.getGeocoder'),
	'addresses.list': commercelayerSchemaEntry('addresses.list'),
	'addresses.listEventStores': commercelayerSchemaEntry(
		'addresses.listEventStores',
	),
	'addresses.listEvents': commercelayerSchemaEntry('addresses.listEvents'),
	'addresses.listTags': commercelayerSchemaEntry('addresses.listTags'),
	'addresses.update': commercelayerSchemaEntry('addresses.update'),
	'adjustments.create': commercelayerSchemaEntry('adjustments.create'),
	'adjustments.delete': commercelayerSchemaEntry('adjustments.delete'),
	'adjustments.get': commercelayerSchemaEntry('adjustments.get'),
	'adjustments.list': commercelayerSchemaEntry('adjustments.list'),
	'adjustments.listEventStores': commercelayerSchemaEntry(
		'adjustments.listEventStores',
	),
	'adjustments.update': commercelayerSchemaEntry('adjustments.update'),
	'adyenGateways.create': commercelayerSchemaEntry('adyenGateways.create'),
	'adyenGateways.delete': commercelayerSchemaEntry('adyenGateways.delete'),
	'adyenGateways.get': commercelayerSchemaEntry('adyenGateways.get'),
	'adyenGateways.list': commercelayerSchemaEntry('adyenGateways.list'),
	'adyenGateways.listEventStores': commercelayerSchemaEntry(
		'adyenGateways.listEventStores',
	),
	'adyenGateways.update': commercelayerSchemaEntry('adyenGateways.update'),
	'adyenPayments.create': commercelayerSchemaEntry('adyenPayments.create'),
	'adyenPayments.delete': commercelayerSchemaEntry('adyenPayments.delete'),
	'adyenPayments.get': commercelayerSchemaEntry('adyenPayments.get'),
	'adyenPayments.getOrder': commercelayerSchemaEntry('adyenPayments.getOrder'),
	'adyenPayments.list': commercelayerSchemaEntry('adyenPayments.list'),
	'adyenPayments.listEventStores': commercelayerSchemaEntry(
		'adyenPayments.listEventStores',
	),
	'adyenPayments.update': commercelayerSchemaEntry('adyenPayments.update'),
	'application.get': commercelayerSchemaEntry('application.get'),
	'attachments.create': commercelayerSchemaEntry('attachments.create'),
	'attachments.delete': commercelayerSchemaEntry('attachments.delete'),
	'attachments.get': commercelayerSchemaEntry('attachments.get'),
	'attachments.list': commercelayerSchemaEntry('attachments.list'),
	'attachments.listEventStores': commercelayerSchemaEntry(
		'attachments.listEventStores',
	),
	'attachments.update': commercelayerSchemaEntry('attachments.update'),
	'authorizations.get': commercelayerSchemaEntry('authorizations.get'),
	'authorizations.getOrder': commercelayerSchemaEntry(
		'authorizations.getOrder',
	),
	'authorizations.list': commercelayerSchemaEntry('authorizations.list'),
	'authorizations.listAttachments': commercelayerSchemaEntry(
		'authorizations.listAttachments',
	),
	'authorizations.listEventStores': commercelayerSchemaEntry(
		'authorizations.listEventStores',
	),
	'authorizations.listEvents': commercelayerSchemaEntry(
		'authorizations.listEvents',
	),
	'authorizations.update': commercelayerSchemaEntry('authorizations.update'),
	'avalaraAccounts.create': commercelayerSchemaEntry('avalaraAccounts.create'),
	'avalaraAccounts.delete': commercelayerSchemaEntry('avalaraAccounts.delete'),
	'avalaraAccounts.get': commercelayerSchemaEntry('avalaraAccounts.get'),
	'avalaraAccounts.list': commercelayerSchemaEntry('avalaraAccounts.list'),
	'avalaraAccounts.listAttachments': commercelayerSchemaEntry(
		'avalaraAccounts.listAttachments',
	),
	'avalaraAccounts.listEventStores': commercelayerSchemaEntry(
		'avalaraAccounts.listEventStores',
	),
	'avalaraAccounts.listEvents': commercelayerSchemaEntry(
		'avalaraAccounts.listEvents',
	),
	'avalaraAccounts.listMarkets': commercelayerSchemaEntry(
		'avalaraAccounts.listMarkets',
	),
	'avalaraAccounts.listTaxCategories': commercelayerSchemaEntry(
		'avalaraAccounts.listTaxCategories',
	),
	'avalaraAccounts.update': commercelayerSchemaEntry('avalaraAccounts.update'),
	'axerveGateways.create': commercelayerSchemaEntry('axerveGateways.create'),
	'axerveGateways.delete': commercelayerSchemaEntry('axerveGateways.delete'),
	'axerveGateways.get': commercelayerSchemaEntry('axerveGateways.get'),
	'axerveGateways.list': commercelayerSchemaEntry('axerveGateways.list'),
	'axerveGateways.listEventStores': commercelayerSchemaEntry(
		'axerveGateways.listEventStores',
	),
	'axerveGateways.update': commercelayerSchemaEntry('axerveGateways.update'),
	'axervePayments.create': commercelayerSchemaEntry('axervePayments.create'),
	'axervePayments.delete': commercelayerSchemaEntry('axervePayments.delete'),
	'axervePayments.get': commercelayerSchemaEntry('axervePayments.get'),
	'axervePayments.getOrder': commercelayerSchemaEntry(
		'axervePayments.getOrder',
	),
	'axervePayments.list': commercelayerSchemaEntry('axervePayments.list'),
	'axervePayments.listEventStores': commercelayerSchemaEntry(
		'axervePayments.listEventStores',
	),
	'axervePayments.update': commercelayerSchemaEntry('axervePayments.update'),
	'billingInfoValidationRules.create': commercelayerSchemaEntry(
		'billingInfoValidationRules.create',
	),
	'billingInfoValidationRules.delete': commercelayerSchemaEntry(
		'billingInfoValidationRules.delete',
	),
	'billingInfoValidationRules.get': commercelayerSchemaEntry(
		'billingInfoValidationRules.get',
	),
	'billingInfoValidationRules.getMarket': commercelayerSchemaEntry(
		'billingInfoValidationRules.getMarket',
	),
	'billingInfoValidationRules.list': commercelayerSchemaEntry(
		'billingInfoValidationRules.list',
	),
	'billingInfoValidationRules.listAttachments': commercelayerSchemaEntry(
		'billingInfoValidationRules.listAttachments',
	),
	'billingInfoValidationRules.listEventStores': commercelayerSchemaEntry(
		'billingInfoValidationRules.listEventStores',
	),
	'billingInfoValidationRules.update': commercelayerSchemaEntry(
		'billingInfoValidationRules.update',
	),
	'bingGeocoders.create': commercelayerSchemaEntry('bingGeocoders.create'),
	'bingGeocoders.delete': commercelayerSchemaEntry('bingGeocoders.delete'),
	'bingGeocoders.get': commercelayerSchemaEntry('bingGeocoders.get'),
	'bingGeocoders.list': commercelayerSchemaEntry('bingGeocoders.list'),
	'bingGeocoders.listAddresses': commercelayerSchemaEntry(
		'bingGeocoders.listAddresses',
	),
	'bingGeocoders.listAttachments': commercelayerSchemaEntry(
		'bingGeocoders.listAttachments',
	),
	'bingGeocoders.listEventStores': commercelayerSchemaEntry(
		'bingGeocoders.listEventStores',
	),
	'bingGeocoders.listMarkets': commercelayerSchemaEntry(
		'bingGeocoders.listMarkets',
	),
	'bingGeocoders.update': commercelayerSchemaEntry('bingGeocoders.update'),
	'braintreeGateways.create': commercelayerSchemaEntry(
		'braintreeGateways.create',
	),
	'braintreeGateways.delete': commercelayerSchemaEntry(
		'braintreeGateways.delete',
	),
	'braintreeGateways.get': commercelayerSchemaEntry('braintreeGateways.get'),
	'braintreeGateways.list': commercelayerSchemaEntry('braintreeGateways.list'),
	'braintreeGateways.listEventStores': commercelayerSchemaEntry(
		'braintreeGateways.listEventStores',
	),
	'braintreeGateways.update': commercelayerSchemaEntry(
		'braintreeGateways.update',
	),
	'braintreePayments.create': commercelayerSchemaEntry(
		'braintreePayments.create',
	),
	'braintreePayments.delete': commercelayerSchemaEntry(
		'braintreePayments.delete',
	),
	'braintreePayments.get': commercelayerSchemaEntry('braintreePayments.get'),
	'braintreePayments.getOrder': commercelayerSchemaEntry(
		'braintreePayments.getOrder',
	),
	'braintreePayments.list': commercelayerSchemaEntry('braintreePayments.list'),
	'braintreePayments.listEventStores': commercelayerSchemaEntry(
		'braintreePayments.listEventStores',
	),
	'braintreePayments.update': commercelayerSchemaEntry(
		'braintreePayments.update',
	),
	'bundles.create': commercelayerSchemaEntry('bundles.create'),
	'bundles.delete': commercelayerSchemaEntry('bundles.delete'),
	'bundles.get': commercelayerSchemaEntry('bundles.get'),
	'bundles.getMarket': commercelayerSchemaEntry('bundles.getMarket'),
	'bundles.getSkuList': commercelayerSchemaEntry('bundles.getSkuList'),
	'bundles.list': commercelayerSchemaEntry('bundles.list'),
	'bundles.listAttachments': commercelayerSchemaEntry(
		'bundles.listAttachments',
	),
	'bundles.listEventStores': commercelayerSchemaEntry(
		'bundles.listEventStores',
	),
	'bundles.listEvents': commercelayerSchemaEntry('bundles.listEvents'),
	'bundles.listSkus': commercelayerSchemaEntry('bundles.listSkus'),
	'bundles.listTags': commercelayerSchemaEntry('bundles.listTags'),
	'bundles.update': commercelayerSchemaEntry('bundles.update'),
	'buyXPayYPromotions.create': commercelayerSchemaEntry(
		'buyXPayYPromotions.create',
	),
	'buyXPayYPromotions.delete': commercelayerSchemaEntry(
		'buyXPayYPromotions.delete',
	),
	'buyXPayYPromotions.get': commercelayerSchemaEntry('buyXPayYPromotions.get'),
	'buyXPayYPromotions.getCouponCodesPromotionRule': commercelayerSchemaEntry(
		'buyXPayYPromotions.getCouponCodesPromotionRule',
	),
	'buyXPayYPromotions.getCustomPromotionRule': commercelayerSchemaEntry(
		'buyXPayYPromotions.getCustomPromotionRule',
	),
	'buyXPayYPromotions.getMarket': commercelayerSchemaEntry(
		'buyXPayYPromotions.getMarket',
	),
	'buyXPayYPromotions.getOrderAmountPromotionRule': commercelayerSchemaEntry(
		'buyXPayYPromotions.getOrderAmountPromotionRule',
	),
	'buyXPayYPromotions.getSkuList': commercelayerSchemaEntry(
		'buyXPayYPromotions.getSkuList',
	),
	'buyXPayYPromotions.getSkuListPromotionRule': commercelayerSchemaEntry(
		'buyXPayYPromotions.getSkuListPromotionRule',
	),
	'buyXPayYPromotions.list': commercelayerSchemaEntry(
		'buyXPayYPromotions.list',
	),
	'buyXPayYPromotions.listAttachments': commercelayerSchemaEntry(
		'buyXPayYPromotions.listAttachments',
	),
	'buyXPayYPromotions.listCoupons': commercelayerSchemaEntry(
		'buyXPayYPromotions.listCoupons',
	),
	'buyXPayYPromotions.listEventStores': commercelayerSchemaEntry(
		'buyXPayYPromotions.listEventStores',
	),
	'buyXPayYPromotions.listEvents': commercelayerSchemaEntry(
		'buyXPayYPromotions.listEvents',
	),
	'buyXPayYPromotions.listSkus': commercelayerSchemaEntry(
		'buyXPayYPromotions.listSkus',
	),
	'buyXPayYPromotions.listTags': commercelayerSchemaEntry(
		'buyXPayYPromotions.listTags',
	),
	'buyXPayYPromotions.update': commercelayerSchemaEntry(
		'buyXPayYPromotions.update',
	),
	'captures.get': commercelayerSchemaEntry('captures.get'),
	'captures.getOrder': commercelayerSchemaEntry('captures.getOrder'),
	'captures.getReferenceAuthorization': commercelayerSchemaEntry(
		'captures.getReferenceAuthorization',
	),
	'captures.getReturn': commercelayerSchemaEntry('captures.getReturn'),
	'captures.list': commercelayerSchemaEntry('captures.list'),
	'captures.listAttachments': commercelayerSchemaEntry(
		'captures.listAttachments',
	),
	'captures.listEventStores': commercelayerSchemaEntry(
		'captures.listEventStores',
	),
	'captures.listEvents': commercelayerSchemaEntry('captures.listEvents'),
	'captures.update': commercelayerSchemaEntry('captures.update'),
	'carrierAccounts.create': commercelayerSchemaEntry('carrierAccounts.create'),
	'carrierAccounts.delete': commercelayerSchemaEntry('carrierAccounts.delete'),
	'carrierAccounts.get': commercelayerSchemaEntry('carrierAccounts.get'),
	'carrierAccounts.getMarket': commercelayerSchemaEntry(
		'carrierAccounts.getMarket',
	),
	'carrierAccounts.list': commercelayerSchemaEntry('carrierAccounts.list'),
	'carrierAccounts.listAttachments': commercelayerSchemaEntry(
		'carrierAccounts.listAttachments',
	),
	'carrierAccounts.listEventStores': commercelayerSchemaEntry(
		'carrierAccounts.listEventStores',
	),
	'carrierAccounts.update': commercelayerSchemaEntry('carrierAccounts.update'),
	'checkoutComGateways.create': commercelayerSchemaEntry(
		'checkoutComGateways.create',
	),
	'checkoutComGateways.delete': commercelayerSchemaEntry(
		'checkoutComGateways.delete',
	),
	'checkoutComGateways.get': commercelayerSchemaEntry(
		'checkoutComGateways.get',
	),
	'checkoutComGateways.list': commercelayerSchemaEntry(
		'checkoutComGateways.list',
	),
	'checkoutComGateways.listEventStores': commercelayerSchemaEntry(
		'checkoutComGateways.listEventStores',
	),
	'checkoutComGateways.update': commercelayerSchemaEntry(
		'checkoutComGateways.update',
	),
	'checkoutComPayments.create': commercelayerSchemaEntry(
		'checkoutComPayments.create',
	),
	'checkoutComPayments.delete': commercelayerSchemaEntry(
		'checkoutComPayments.delete',
	),
	'checkoutComPayments.get': commercelayerSchemaEntry(
		'checkoutComPayments.get',
	),
	'checkoutComPayments.getOrder': commercelayerSchemaEntry(
		'checkoutComPayments.getOrder',
	),
	'checkoutComPayments.list': commercelayerSchemaEntry(
		'checkoutComPayments.list',
	),
	'checkoutComPayments.listEventStores': commercelayerSchemaEntry(
		'checkoutComPayments.listEventStores',
	),
	'checkoutComPayments.update': commercelayerSchemaEntry(
		'checkoutComPayments.update',
	),
	'cleanups.create': commercelayerSchemaEntry('cleanups.create'),
	'cleanups.delete': commercelayerSchemaEntry('cleanups.delete'),
	'cleanups.get': commercelayerSchemaEntry('cleanups.get'),
	'cleanups.list': commercelayerSchemaEntry('cleanups.list'),
	'cleanups.listEventStores': commercelayerSchemaEntry(
		'cleanups.listEventStores',
	),
	'cleanups.listEvents': commercelayerSchemaEntry('cleanups.listEvents'),
	'cleanups.update': commercelayerSchemaEntry('cleanups.update'),
	'couponCodesPromotionRules.create': commercelayerSchemaEntry(
		'couponCodesPromotionRules.create',
	),
	'couponCodesPromotionRules.delete': commercelayerSchemaEntry(
		'couponCodesPromotionRules.delete',
	),
	'couponCodesPromotionRules.get': commercelayerSchemaEntry(
		'couponCodesPromotionRules.get',
	),
	'couponCodesPromotionRules.list': commercelayerSchemaEntry(
		'couponCodesPromotionRules.list',
	),
	'couponCodesPromotionRules.listCoupons': commercelayerSchemaEntry(
		'couponCodesPromotionRules.listCoupons',
	),
	'couponCodesPromotionRules.listEventStores': commercelayerSchemaEntry(
		'couponCodesPromotionRules.listEventStores',
	),
	'couponCodesPromotionRules.update': commercelayerSchemaEntry(
		'couponCodesPromotionRules.update',
	),
	'couponRecipients.create': commercelayerSchemaEntry(
		'couponRecipients.create',
	),
	'couponRecipients.delete': commercelayerSchemaEntry(
		'couponRecipients.delete',
	),
	'couponRecipients.get': commercelayerSchemaEntry('couponRecipients.get'),
	'couponRecipients.getCustomer': commercelayerSchemaEntry(
		'couponRecipients.getCustomer',
	),
	'couponRecipients.list': commercelayerSchemaEntry('couponRecipients.list'),
	'couponRecipients.listAttachments': commercelayerSchemaEntry(
		'couponRecipients.listAttachments',
	),
	'couponRecipients.listEventStores': commercelayerSchemaEntry(
		'couponRecipients.listEventStores',
	),
	'couponRecipients.update': commercelayerSchemaEntry(
		'couponRecipients.update',
	),
	'coupons.create': commercelayerSchemaEntry('coupons.create'),
	'coupons.delete': commercelayerSchemaEntry('coupons.delete'),
	'coupons.get': commercelayerSchemaEntry('coupons.get'),
	'coupons.getCouponRecipient': commercelayerSchemaEntry(
		'coupons.getCouponRecipient',
	),
	'coupons.getPromotionRule': commercelayerSchemaEntry(
		'coupons.getPromotionRule',
	),
	'coupons.list': commercelayerSchemaEntry('coupons.list'),
	'coupons.listEventStores': commercelayerSchemaEntry(
		'coupons.listEventStores',
	),
	'coupons.listEvents': commercelayerSchemaEntry('coupons.listEvents'),
	'coupons.listTags': commercelayerSchemaEntry('coupons.listTags'),
	'coupons.update': commercelayerSchemaEntry('coupons.update'),
	'customPromotionRules.create': commercelayerSchemaEntry(
		'customPromotionRules.create',
	),
	'customPromotionRules.delete': commercelayerSchemaEntry(
		'customPromotionRules.delete',
	),
	'customPromotionRules.get': commercelayerSchemaEntry(
		'customPromotionRules.get',
	),
	'customPromotionRules.list': commercelayerSchemaEntry(
		'customPromotionRules.list',
	),
	'customPromotionRules.listEventStores': commercelayerSchemaEntry(
		'customPromotionRules.listEventStores',
	),
	'customPromotionRules.update': commercelayerSchemaEntry(
		'customPromotionRules.update',
	),
	'customerAddresses.create': commercelayerSchemaEntry(
		'customerAddresses.create',
	),
	'customerAddresses.delete': commercelayerSchemaEntry(
		'customerAddresses.delete',
	),
	'customerAddresses.get': commercelayerSchemaEntry('customerAddresses.get'),
	'customerAddresses.getAddress': commercelayerSchemaEntry(
		'customerAddresses.getAddress',
	),
	'customerAddresses.getCustomer': commercelayerSchemaEntry(
		'customerAddresses.getCustomer',
	),
	'customerAddresses.list': commercelayerSchemaEntry('customerAddresses.list'),
	'customerAddresses.listEventStores': commercelayerSchemaEntry(
		'customerAddresses.listEventStores',
	),
	'customerAddresses.listEvents': commercelayerSchemaEntry(
		'customerAddresses.listEvents',
	),
	'customerAddresses.update': commercelayerSchemaEntry(
		'customerAddresses.update',
	),
	'customerGroups.create': commercelayerSchemaEntry('customerGroups.create'),
	'customerGroups.delete': commercelayerSchemaEntry('customerGroups.delete'),
	'customerGroups.get': commercelayerSchemaEntry('customerGroups.get'),
	'customerGroups.list': commercelayerSchemaEntry('customerGroups.list'),
	'customerGroups.listAttachments': commercelayerSchemaEntry(
		'customerGroups.listAttachments',
	),
	'customerGroups.listCustomers': commercelayerSchemaEntry(
		'customerGroups.listCustomers',
	),
	'customerGroups.listEventStores': commercelayerSchemaEntry(
		'customerGroups.listEventStores',
	),
	'customerGroups.listMarkets': commercelayerSchemaEntry(
		'customerGroups.listMarkets',
	),
	'customerGroups.update': commercelayerSchemaEntry('customerGroups.update'),
	'customerPasswordResets.create': commercelayerSchemaEntry(
		'customerPasswordResets.create',
	),
	'customerPasswordResets.delete': commercelayerSchemaEntry(
		'customerPasswordResets.delete',
	),
	'customerPasswordResets.get': commercelayerSchemaEntry(
		'customerPasswordResets.get',
	),
	'customerPasswordResets.getCustomer': commercelayerSchemaEntry(
		'customerPasswordResets.getCustomer',
	),
	'customerPasswordResets.list': commercelayerSchemaEntry(
		'customerPasswordResets.list',
	),
	'customerPasswordResets.listEventStores': commercelayerSchemaEntry(
		'customerPasswordResets.listEventStores',
	),
	'customerPasswordResets.listEvents': commercelayerSchemaEntry(
		'customerPasswordResets.listEvents',
	),
	'customerPasswordResets.update': commercelayerSchemaEntry(
		'customerPasswordResets.update',
	),
	'customerPaymentSources.create': commercelayerSchemaEntry(
		'customerPaymentSources.create',
	),
	'customerPaymentSources.delete': commercelayerSchemaEntry(
		'customerPaymentSources.delete',
	),
	'customerPaymentSources.get': commercelayerSchemaEntry(
		'customerPaymentSources.get',
	),
	'customerPaymentSources.getCustomer': commercelayerSchemaEntry(
		'customerPaymentSources.getCustomer',
	),
	'customerPaymentSources.list': commercelayerSchemaEntry(
		'customerPaymentSources.list',
	),
	'customerPaymentSources.listEventStores': commercelayerSchemaEntry(
		'customerPaymentSources.listEventStores',
	),
	'customerPaymentSources.update': commercelayerSchemaEntry(
		'customerPaymentSources.update',
	),
	'customerSubscriptions.create': commercelayerSchemaEntry(
		'customerSubscriptions.create',
	),
	'customerSubscriptions.delete': commercelayerSchemaEntry(
		'customerSubscriptions.delete',
	),
	'customerSubscriptions.get': commercelayerSchemaEntry(
		'customerSubscriptions.get',
	),
	'customerSubscriptions.getCustomer': commercelayerSchemaEntry(
		'customerSubscriptions.getCustomer',
	),
	'customerSubscriptions.list': commercelayerSchemaEntry(
		'customerSubscriptions.list',
	),
	'customerSubscriptions.listEventStores': commercelayerSchemaEntry(
		'customerSubscriptions.listEventStores',
	),
	'customerSubscriptions.listEvents': commercelayerSchemaEntry(
		'customerSubscriptions.listEvents',
	),
	'customerSubscriptions.update': commercelayerSchemaEntry(
		'customerSubscriptions.update',
	),
	'customers.create': commercelayerSchemaEntry('customers.create'),
	'customers.delete': commercelayerSchemaEntry('customers.delete'),
	'customers.get': commercelayerSchemaEntry('customers.get'),
	'customers.getCustomerGroup': commercelayerSchemaEntry(
		'customers.getCustomerGroup',
	),
	'customers.getJwtCustomer': commercelayerSchemaEntry(
		'customers.getJwtCustomer',
	),
	'customers.list': commercelayerSchemaEntry('customers.list'),
	'customers.listAttachments': commercelayerSchemaEntry(
		'customers.listAttachments',
	),
	'customers.listCustomerAddresses': commercelayerSchemaEntry(
		'customers.listCustomerAddresses',
	),
	'customers.listCustomerSubscriptions': commercelayerSchemaEntry(
		'customers.listCustomerSubscriptions',
	),
	'customers.listEventStores': commercelayerSchemaEntry(
		'customers.listEventStores',
	),
	'customers.listEvents': commercelayerSchemaEntry('customers.listEvents'),
	'customers.listJwtMarkets': commercelayerSchemaEntry(
		'customers.listJwtMarkets',
	),
	'customers.listJwtStockLocations': commercelayerSchemaEntry(
		'customers.listJwtStockLocations',
	),
	'customers.listOrderSubscriptions': commercelayerSchemaEntry(
		'customers.listOrderSubscriptions',
	),
	'customers.listOrders': commercelayerSchemaEntry('customers.listOrders'),
	'customers.listPaymentSessions': commercelayerSchemaEntry(
		'customers.listPaymentSessions',
	),
	'customers.listPaymentWallets': commercelayerSchemaEntry(
		'customers.listPaymentWallets',
	),
	'customers.listSkuLists': commercelayerSchemaEntry('customers.listSkuLists'),
	'customers.listTags': commercelayerSchemaEntry('customers.listTags'),
	'customers.update': commercelayerSchemaEntry('customers.update'),
	'deliveryLeadTimes.create': commercelayerSchemaEntry(
		'deliveryLeadTimes.create',
	),
	'deliveryLeadTimes.delete': commercelayerSchemaEntry(
		'deliveryLeadTimes.delete',
	),
	'deliveryLeadTimes.get': commercelayerSchemaEntry('deliveryLeadTimes.get'),
	'deliveryLeadTimes.getShippingMethod': commercelayerSchemaEntry(
		'deliveryLeadTimes.getShippingMethod',
	),
	'deliveryLeadTimes.getStockLocation': commercelayerSchemaEntry(
		'deliveryLeadTimes.getStockLocation',
	),
	'deliveryLeadTimes.list': commercelayerSchemaEntry('deliveryLeadTimes.list'),
	'deliveryLeadTimes.listAttachments': commercelayerSchemaEntry(
		'deliveryLeadTimes.listAttachments',
	),
	'deliveryLeadTimes.listEventStores': commercelayerSchemaEntry(
		'deliveryLeadTimes.listEventStores',
	),
	'deliveryLeadTimes.update': commercelayerSchemaEntry(
		'deliveryLeadTimes.update',
	),
	'discountEngineItems.get': commercelayerSchemaEntry(
		'discountEngineItems.get',
	),
	'discountEngineItems.getDiscountEngine': commercelayerSchemaEntry(
		'discountEngineItems.getDiscountEngine',
	),
	'discountEngineItems.getOrder': commercelayerSchemaEntry(
		'discountEngineItems.getOrder',
	),
	'discountEngineItems.list': commercelayerSchemaEntry(
		'discountEngineItems.list',
	),
	'discountEngineItems.listEventStores': commercelayerSchemaEntry(
		'discountEngineItems.listEventStores',
	),
	'discountEngines.get': commercelayerSchemaEntry('discountEngines.get'),
	'discountEngines.list': commercelayerSchemaEntry('discountEngines.list'),
	'discountEngines.listAttachments': commercelayerSchemaEntry(
		'discountEngines.listAttachments',
	),
	'discountEngines.listDiscountEngineItems': commercelayerSchemaEntry(
		'discountEngines.listDiscountEngineItems',
	),
	'discountEngines.listEventStores': commercelayerSchemaEntry(
		'discountEngines.listEventStores',
	),
	'discountEngines.listMarkets': commercelayerSchemaEntry(
		'discountEngines.listMarkets',
	),
	'easypostPickups.create': commercelayerSchemaEntry('easypostPickups.create'),
	'easypostPickups.delete': commercelayerSchemaEntry('easypostPickups.delete'),
	'easypostPickups.get': commercelayerSchemaEntry('easypostPickups.get'),
	'easypostPickups.getShipment': commercelayerSchemaEntry(
		'easypostPickups.getShipment',
	),
	'easypostPickups.list': commercelayerSchemaEntry('easypostPickups.list'),
	'easypostPickups.listEventStores': commercelayerSchemaEntry(
		'easypostPickups.listEventStores',
	),
	'easypostPickups.listEvents': commercelayerSchemaEntry(
		'easypostPickups.listEvents',
	),
	'easypostPickups.listParcels': commercelayerSchemaEntry(
		'easypostPickups.listParcels',
	),
	'easypostPickups.update': commercelayerSchemaEntry('easypostPickups.update'),
	'eventCallbacks.get': commercelayerSchemaEntry('eventCallbacks.get'),
	'eventCallbacks.getWebhook': commercelayerSchemaEntry(
		'eventCallbacks.getWebhook',
	),
	'eventCallbacks.list': commercelayerSchemaEntry('eventCallbacks.list'),
	'eventCallbacks.listEventStores': commercelayerSchemaEntry(
		'eventCallbacks.listEventStores',
	),
	'eventStores.get': commercelayerSchemaEntry('eventStores.get'),
	'events.get': commercelayerSchemaEntry('events.get'),
	'events.list': commercelayerSchemaEntry('events.list'),
	'events.listEventStores': commercelayerSchemaEntry('events.listEventStores'),
	'events.listLastEventCallbacks': commercelayerSchemaEntry(
		'events.listLastEventCallbacks',
	),
	'events.listWebhooks': commercelayerSchemaEntry('events.listWebhooks'),
	'events.update': commercelayerSchemaEntry('events.update'),
	'exports.create': commercelayerSchemaEntry('exports.create'),
	'exports.delete': commercelayerSchemaEntry('exports.delete'),
	'exports.download': commercelayerSchemaEntry('exports.download'),
	'exports.get': commercelayerSchemaEntry('exports.get'),
	'exports.list': commercelayerSchemaEntry('exports.list'),
	'exports.listEventStores': commercelayerSchemaEntry(
		'exports.listEventStores',
	),
	'exports.listEvents': commercelayerSchemaEntry('exports.listEvents'),
	'exports.update': commercelayerSchemaEntry('exports.update'),
	'externalGateways.create': commercelayerSchemaEntry(
		'externalGateways.create',
	),
	'externalGateways.delete': commercelayerSchemaEntry(
		'externalGateways.delete',
	),
	'externalGateways.get': commercelayerSchemaEntry('externalGateways.get'),
	'externalGateways.list': commercelayerSchemaEntry('externalGateways.list'),
	'externalGateways.listEventStores': commercelayerSchemaEntry(
		'externalGateways.listEventStores',
	),
	'externalGateways.update': commercelayerSchemaEntry(
		'externalGateways.update',
	),
	'externalPayments.create': commercelayerSchemaEntry(
		'externalPayments.create',
	),
	'externalPayments.delete': commercelayerSchemaEntry(
		'externalPayments.delete',
	),
	'externalPayments.get': commercelayerSchemaEntry('externalPayments.get'),
	'externalPayments.getOrder': commercelayerSchemaEntry(
		'externalPayments.getOrder',
	),
	'externalPayments.getWallet': commercelayerSchemaEntry(
		'externalPayments.getWallet',
	),
	'externalPayments.list': commercelayerSchemaEntry('externalPayments.list'),
	'externalPayments.listEventStores': commercelayerSchemaEntry(
		'externalPayments.listEventStores',
	),
	'externalPayments.update': commercelayerSchemaEntry(
		'externalPayments.update',
	),
	'externalPromotions.create': commercelayerSchemaEntry(
		'externalPromotions.create',
	),
	'externalPromotions.delete': commercelayerSchemaEntry(
		'externalPromotions.delete',
	),
	'externalPromotions.get': commercelayerSchemaEntry('externalPromotions.get'),
	'externalPromotions.getCouponCodesPromotionRule': commercelayerSchemaEntry(
		'externalPromotions.getCouponCodesPromotionRule',
	),
	'externalPromotions.getCustomPromotionRule': commercelayerSchemaEntry(
		'externalPromotions.getCustomPromotionRule',
	),
	'externalPromotions.getMarket': commercelayerSchemaEntry(
		'externalPromotions.getMarket',
	),
	'externalPromotions.getOrderAmountPromotionRule': commercelayerSchemaEntry(
		'externalPromotions.getOrderAmountPromotionRule',
	),
	'externalPromotions.getSkuList': commercelayerSchemaEntry(
		'externalPromotions.getSkuList',
	),
	'externalPromotions.getSkuListPromotionRule': commercelayerSchemaEntry(
		'externalPromotions.getSkuListPromotionRule',
	),
	'externalPromotions.list': commercelayerSchemaEntry(
		'externalPromotions.list',
	),
	'externalPromotions.listAttachments': commercelayerSchemaEntry(
		'externalPromotions.listAttachments',
	),
	'externalPromotions.listCoupons': commercelayerSchemaEntry(
		'externalPromotions.listCoupons',
	),
	'externalPromotions.listEventStores': commercelayerSchemaEntry(
		'externalPromotions.listEventStores',
	),
	'externalPromotions.listEvents': commercelayerSchemaEntry(
		'externalPromotions.listEvents',
	),
	'externalPromotions.listSkus': commercelayerSchemaEntry(
		'externalPromotions.listSkus',
	),
	'externalPromotions.listTags': commercelayerSchemaEntry(
		'externalPromotions.listTags',
	),
	'externalPromotions.update': commercelayerSchemaEntry(
		'externalPromotions.update',
	),
	'externalTaxCalculators.create': commercelayerSchemaEntry(
		'externalTaxCalculators.create',
	),
	'externalTaxCalculators.delete': commercelayerSchemaEntry(
		'externalTaxCalculators.delete',
	),
	'externalTaxCalculators.get': commercelayerSchemaEntry(
		'externalTaxCalculators.get',
	),
	'externalTaxCalculators.list': commercelayerSchemaEntry(
		'externalTaxCalculators.list',
	),
	'externalTaxCalculators.listAttachments': commercelayerSchemaEntry(
		'externalTaxCalculators.listAttachments',
	),
	'externalTaxCalculators.listEventStores': commercelayerSchemaEntry(
		'externalTaxCalculators.listEventStores',
	),
	'externalTaxCalculators.listEvents': commercelayerSchemaEntry(
		'externalTaxCalculators.listEvents',
	),
	'externalTaxCalculators.listMarkets': commercelayerSchemaEntry(
		'externalTaxCalculators.listMarkets',
	),
	'externalTaxCalculators.update': commercelayerSchemaEntry(
		'externalTaxCalculators.update',
	),
	'fixedAmountPromotions.create': commercelayerSchemaEntry(
		'fixedAmountPromotions.create',
	),
	'fixedAmountPromotions.delete': commercelayerSchemaEntry(
		'fixedAmountPromotions.delete',
	),
	'fixedAmountPromotions.get': commercelayerSchemaEntry(
		'fixedAmountPromotions.get',
	),
	'fixedAmountPromotions.getCouponCodesPromotionRule': commercelayerSchemaEntry(
		'fixedAmountPromotions.getCouponCodesPromotionRule',
	),
	'fixedAmountPromotions.getCustomPromotionRule': commercelayerSchemaEntry(
		'fixedAmountPromotions.getCustomPromotionRule',
	),
	'fixedAmountPromotions.getMarket': commercelayerSchemaEntry(
		'fixedAmountPromotions.getMarket',
	),
	'fixedAmountPromotions.getOrderAmountPromotionRule': commercelayerSchemaEntry(
		'fixedAmountPromotions.getOrderAmountPromotionRule',
	),
	'fixedAmountPromotions.getSkuList': commercelayerSchemaEntry(
		'fixedAmountPromotions.getSkuList',
	),
	'fixedAmountPromotions.getSkuListPromotionRule': commercelayerSchemaEntry(
		'fixedAmountPromotions.getSkuListPromotionRule',
	),
	'fixedAmountPromotions.list': commercelayerSchemaEntry(
		'fixedAmountPromotions.list',
	),
	'fixedAmountPromotions.listAttachments': commercelayerSchemaEntry(
		'fixedAmountPromotions.listAttachments',
	),
	'fixedAmountPromotions.listCoupons': commercelayerSchemaEntry(
		'fixedAmountPromotions.listCoupons',
	),
	'fixedAmountPromotions.listEventStores': commercelayerSchemaEntry(
		'fixedAmountPromotions.listEventStores',
	),
	'fixedAmountPromotions.listEvents': commercelayerSchemaEntry(
		'fixedAmountPromotions.listEvents',
	),
	'fixedAmountPromotions.listSkus': commercelayerSchemaEntry(
		'fixedAmountPromotions.listSkus',
	),
	'fixedAmountPromotions.listTags': commercelayerSchemaEntry(
		'fixedAmountPromotions.listTags',
	),
	'fixedAmountPromotions.update': commercelayerSchemaEntry(
		'fixedAmountPromotions.update',
	),
	'fixedPricePromotions.create': commercelayerSchemaEntry(
		'fixedPricePromotions.create',
	),
	'fixedPricePromotions.delete': commercelayerSchemaEntry(
		'fixedPricePromotions.delete',
	),
	'fixedPricePromotions.get': commercelayerSchemaEntry(
		'fixedPricePromotions.get',
	),
	'fixedPricePromotions.getCouponCodesPromotionRule': commercelayerSchemaEntry(
		'fixedPricePromotions.getCouponCodesPromotionRule',
	),
	'fixedPricePromotions.getCustomPromotionRule': commercelayerSchemaEntry(
		'fixedPricePromotions.getCustomPromotionRule',
	),
	'fixedPricePromotions.getMarket': commercelayerSchemaEntry(
		'fixedPricePromotions.getMarket',
	),
	'fixedPricePromotions.getOrderAmountPromotionRule': commercelayerSchemaEntry(
		'fixedPricePromotions.getOrderAmountPromotionRule',
	),
	'fixedPricePromotions.getSkuList': commercelayerSchemaEntry(
		'fixedPricePromotions.getSkuList',
	),
	'fixedPricePromotions.getSkuListPromotionRule': commercelayerSchemaEntry(
		'fixedPricePromotions.getSkuListPromotionRule',
	),
	'fixedPricePromotions.list': commercelayerSchemaEntry(
		'fixedPricePromotions.list',
	),
	'fixedPricePromotions.listAttachments': commercelayerSchemaEntry(
		'fixedPricePromotions.listAttachments',
	),
	'fixedPricePromotions.listCoupons': commercelayerSchemaEntry(
		'fixedPricePromotions.listCoupons',
	),
	'fixedPricePromotions.listEventStores': commercelayerSchemaEntry(
		'fixedPricePromotions.listEventStores',
	),
	'fixedPricePromotions.listEvents': commercelayerSchemaEntry(
		'fixedPricePromotions.listEvents',
	),
	'fixedPricePromotions.listSkus': commercelayerSchemaEntry(
		'fixedPricePromotions.listSkus',
	),
	'fixedPricePromotions.listTags': commercelayerSchemaEntry(
		'fixedPricePromotions.listTags',
	),
	'fixedPricePromotions.update': commercelayerSchemaEntry(
		'fixedPricePromotions.update',
	),
	'flexPromotions.create': commercelayerSchemaEntry('flexPromotions.create'),
	'flexPromotions.delete': commercelayerSchemaEntry('flexPromotions.delete'),
	'flexPromotions.get': commercelayerSchemaEntry('flexPromotions.get'),
	'flexPromotions.getCouponCodesPromotionRule': commercelayerSchemaEntry(
		'flexPromotions.getCouponCodesPromotionRule',
	),
	'flexPromotions.list': commercelayerSchemaEntry('flexPromotions.list'),
	'flexPromotions.listAttachments': commercelayerSchemaEntry(
		'flexPromotions.listAttachments',
	),
	'flexPromotions.listCoupons': commercelayerSchemaEntry(
		'flexPromotions.listCoupons',
	),
	'flexPromotions.listEventStores': commercelayerSchemaEntry(
		'flexPromotions.listEventStores',
	),
	'flexPromotions.listEvents': commercelayerSchemaEntry(
		'flexPromotions.listEvents',
	),
	'flexPromotions.listTags': commercelayerSchemaEntry(
		'flexPromotions.listTags',
	),
	'flexPromotions.update': commercelayerSchemaEntry('flexPromotions.update'),
	'freeGiftPromotions.create': commercelayerSchemaEntry(
		'freeGiftPromotions.create',
	),
	'freeGiftPromotions.delete': commercelayerSchemaEntry(
		'freeGiftPromotions.delete',
	),
	'freeGiftPromotions.get': commercelayerSchemaEntry('freeGiftPromotions.get'),
	'freeGiftPromotions.getCouponCodesPromotionRule': commercelayerSchemaEntry(
		'freeGiftPromotions.getCouponCodesPromotionRule',
	),
	'freeGiftPromotions.getCustomPromotionRule': commercelayerSchemaEntry(
		'freeGiftPromotions.getCustomPromotionRule',
	),
	'freeGiftPromotions.getMarket': commercelayerSchemaEntry(
		'freeGiftPromotions.getMarket',
	),
	'freeGiftPromotions.getOrderAmountPromotionRule': commercelayerSchemaEntry(
		'freeGiftPromotions.getOrderAmountPromotionRule',
	),
	'freeGiftPromotions.getSkuList': commercelayerSchemaEntry(
		'freeGiftPromotions.getSkuList',
	),
	'freeGiftPromotions.getSkuListPromotionRule': commercelayerSchemaEntry(
		'freeGiftPromotions.getSkuListPromotionRule',
	),
	'freeGiftPromotions.list': commercelayerSchemaEntry(
		'freeGiftPromotions.list',
	),
	'freeGiftPromotions.listAttachments': commercelayerSchemaEntry(
		'freeGiftPromotions.listAttachments',
	),
	'freeGiftPromotions.listCoupons': commercelayerSchemaEntry(
		'freeGiftPromotions.listCoupons',
	),
	'freeGiftPromotions.listEventStores': commercelayerSchemaEntry(
		'freeGiftPromotions.listEventStores',
	),
	'freeGiftPromotions.listEvents': commercelayerSchemaEntry(
		'freeGiftPromotions.listEvents',
	),
	'freeGiftPromotions.listSkus': commercelayerSchemaEntry(
		'freeGiftPromotions.listSkus',
	),
	'freeGiftPromotions.listTags': commercelayerSchemaEntry(
		'freeGiftPromotions.listTags',
	),
	'freeGiftPromotions.update': commercelayerSchemaEntry(
		'freeGiftPromotions.update',
	),
	'freeShippingPromotions.create': commercelayerSchemaEntry(
		'freeShippingPromotions.create',
	),
	'freeShippingPromotions.delete': commercelayerSchemaEntry(
		'freeShippingPromotions.delete',
	),
	'freeShippingPromotions.get': commercelayerSchemaEntry(
		'freeShippingPromotions.get',
	),
	'freeShippingPromotions.getCouponCodesPromotionRule':
		commercelayerSchemaEntry(
			'freeShippingPromotions.getCouponCodesPromotionRule',
		),
	'freeShippingPromotions.getCustomPromotionRule': commercelayerSchemaEntry(
		'freeShippingPromotions.getCustomPromotionRule',
	),
	'freeShippingPromotions.getMarket': commercelayerSchemaEntry(
		'freeShippingPromotions.getMarket',
	),
	'freeShippingPromotions.getOrderAmountPromotionRule':
		commercelayerSchemaEntry(
			'freeShippingPromotions.getOrderAmountPromotionRule',
		),
	'freeShippingPromotions.getSkuList': commercelayerSchemaEntry(
		'freeShippingPromotions.getSkuList',
	),
	'freeShippingPromotions.getSkuListPromotionRule': commercelayerSchemaEntry(
		'freeShippingPromotions.getSkuListPromotionRule',
	),
	'freeShippingPromotions.list': commercelayerSchemaEntry(
		'freeShippingPromotions.list',
	),
	'freeShippingPromotions.listAttachments': commercelayerSchemaEntry(
		'freeShippingPromotions.listAttachments',
	),
	'freeShippingPromotions.listCoupons': commercelayerSchemaEntry(
		'freeShippingPromotions.listCoupons',
	),
	'freeShippingPromotions.listEventStores': commercelayerSchemaEntry(
		'freeShippingPromotions.listEventStores',
	),
	'freeShippingPromotions.listEvents': commercelayerSchemaEntry(
		'freeShippingPromotions.listEvents',
	),
	'freeShippingPromotions.listTags': commercelayerSchemaEntry(
		'freeShippingPromotions.listTags',
	),
	'freeShippingPromotions.update': commercelayerSchemaEntry(
		'freeShippingPromotions.update',
	),
	'geocoders.get': commercelayerSchemaEntry('geocoders.get'),
	'geocoders.list': commercelayerSchemaEntry('geocoders.list'),
	'geocoders.listAddresses': commercelayerSchemaEntry(
		'geocoders.listAddresses',
	),
	'geocoders.listAttachments': commercelayerSchemaEntry(
		'geocoders.listAttachments',
	),
	'geocoders.listEventStores': commercelayerSchemaEntry(
		'geocoders.listEventStores',
	),
	'geocoders.listMarkets': commercelayerSchemaEntry('geocoders.listMarkets'),
	'giftCardRecipients.create': commercelayerSchemaEntry(
		'giftCardRecipients.create',
	),
	'giftCardRecipients.delete': commercelayerSchemaEntry(
		'giftCardRecipients.delete',
	),
	'giftCardRecipients.get': commercelayerSchemaEntry('giftCardRecipients.get'),
	'giftCardRecipients.getCustomer': commercelayerSchemaEntry(
		'giftCardRecipients.getCustomer',
	),
	'giftCardRecipients.list': commercelayerSchemaEntry(
		'giftCardRecipients.list',
	),
	'giftCardRecipients.listAttachments': commercelayerSchemaEntry(
		'giftCardRecipients.listAttachments',
	),
	'giftCardRecipients.listEventStores': commercelayerSchemaEntry(
		'giftCardRecipients.listEventStores',
	),
	'giftCardRecipients.update': commercelayerSchemaEntry(
		'giftCardRecipients.update',
	),
	'giftCards.create': commercelayerSchemaEntry('giftCards.create'),
	'giftCards.delete': commercelayerSchemaEntry('giftCards.delete'),
	'giftCards.get': commercelayerSchemaEntry('giftCards.get'),
	'giftCards.getGiftCardRecipient': commercelayerSchemaEntry(
		'giftCards.getGiftCardRecipient',
	),
	'giftCards.getMarket': commercelayerSchemaEntry('giftCards.getMarket'),
	'giftCards.list': commercelayerSchemaEntry('giftCards.list'),
	'giftCards.listAttachments': commercelayerSchemaEntry(
		'giftCards.listAttachments',
	),
	'giftCards.listEventStores': commercelayerSchemaEntry(
		'giftCards.listEventStores',
	),
	'giftCards.listEvents': commercelayerSchemaEntry('giftCards.listEvents'),
	'giftCards.listTags': commercelayerSchemaEntry('giftCards.listTags'),
	'giftCards.update': commercelayerSchemaEntry('giftCards.update'),
	'googleGeocoders.create': commercelayerSchemaEntry('googleGeocoders.create'),
	'googleGeocoders.delete': commercelayerSchemaEntry('googleGeocoders.delete'),
	'googleGeocoders.get': commercelayerSchemaEntry('googleGeocoders.get'),
	'googleGeocoders.list': commercelayerSchemaEntry('googleGeocoders.list'),
	'googleGeocoders.listAddresses': commercelayerSchemaEntry(
		'googleGeocoders.listAddresses',
	),
	'googleGeocoders.listAttachments': commercelayerSchemaEntry(
		'googleGeocoders.listAttachments',
	),
	'googleGeocoders.listEventStores': commercelayerSchemaEntry(
		'googleGeocoders.listEventStores',
	),
	'googleGeocoders.listMarkets': commercelayerSchemaEntry(
		'googleGeocoders.listMarkets',
	),
	'googleGeocoders.update': commercelayerSchemaEntry('googleGeocoders.update'),
	'imports.create': commercelayerSchemaEntry('imports.create'),
	'imports.delete': commercelayerSchemaEntry('imports.delete'),
	'imports.download': commercelayerSchemaEntry('imports.download'),
	'imports.get': commercelayerSchemaEntry('imports.get'),
	'imports.list': commercelayerSchemaEntry('imports.list'),
	'imports.listEventStores': commercelayerSchemaEntry(
		'imports.listEventStores',
	),
	'imports.listEvents': commercelayerSchemaEntry('imports.listEvents'),
	'imports.update': commercelayerSchemaEntry('imports.update'),
	'inStockSubscriptions.create': commercelayerSchemaEntry(
		'inStockSubscriptions.create',
	),
	'inStockSubscriptions.delete': commercelayerSchemaEntry(
		'inStockSubscriptions.delete',
	),
	'inStockSubscriptions.get': commercelayerSchemaEntry(
		'inStockSubscriptions.get',
	),
	'inStockSubscriptions.getCustomer': commercelayerSchemaEntry(
		'inStockSubscriptions.getCustomer',
	),
	'inStockSubscriptions.getMarket': commercelayerSchemaEntry(
		'inStockSubscriptions.getMarket',
	),
	'inStockSubscriptions.getSku': commercelayerSchemaEntry(
		'inStockSubscriptions.getSku',
	),
	'inStockSubscriptions.list': commercelayerSchemaEntry(
		'inStockSubscriptions.list',
	),
	'inStockSubscriptions.listEventStores': commercelayerSchemaEntry(
		'inStockSubscriptions.listEventStores',
	),
	'inStockSubscriptions.listEvents': commercelayerSchemaEntry(
		'inStockSubscriptions.listEvents',
	),
	'inStockSubscriptions.update': commercelayerSchemaEntry(
		'inStockSubscriptions.update',
	),
	'inventoryModels.create': commercelayerSchemaEntry('inventoryModels.create'),
	'inventoryModels.delete': commercelayerSchemaEntry('inventoryModels.delete'),
	'inventoryModels.get': commercelayerSchemaEntry('inventoryModels.get'),
	'inventoryModels.list': commercelayerSchemaEntry('inventoryModels.list'),
	'inventoryModels.listAttachments': commercelayerSchemaEntry(
		'inventoryModels.listAttachments',
	),
	'inventoryModels.listEventStores': commercelayerSchemaEntry(
		'inventoryModels.listEventStores',
	),
	'inventoryModels.listInventoryReturnLocations': commercelayerSchemaEntry(
		'inventoryModels.listInventoryReturnLocations',
	),
	'inventoryModels.listInventoryStockLocations': commercelayerSchemaEntry(
		'inventoryModels.listInventoryStockLocations',
	),
	'inventoryModels.update': commercelayerSchemaEntry('inventoryModels.update'),
	'inventoryReturnLocations.create': commercelayerSchemaEntry(
		'inventoryReturnLocations.create',
	),
	'inventoryReturnLocations.delete': commercelayerSchemaEntry(
		'inventoryReturnLocations.delete',
	),
	'inventoryReturnLocations.get': commercelayerSchemaEntry(
		'inventoryReturnLocations.get',
	),
	'inventoryReturnLocations.getInventoryModel': commercelayerSchemaEntry(
		'inventoryReturnLocations.getInventoryModel',
	),
	'inventoryReturnLocations.getStockLocation': commercelayerSchemaEntry(
		'inventoryReturnLocations.getStockLocation',
	),
	'inventoryReturnLocations.list': commercelayerSchemaEntry(
		'inventoryReturnLocations.list',
	),
	'inventoryReturnLocations.listEventStores': commercelayerSchemaEntry(
		'inventoryReturnLocations.listEventStores',
	),
	'inventoryReturnLocations.update': commercelayerSchemaEntry(
		'inventoryReturnLocations.update',
	),
	'inventoryStockLocations.create': commercelayerSchemaEntry(
		'inventoryStockLocations.create',
	),
	'inventoryStockLocations.delete': commercelayerSchemaEntry(
		'inventoryStockLocations.delete',
	),
	'inventoryStockLocations.get': commercelayerSchemaEntry(
		'inventoryStockLocations.get',
	),
	'inventoryStockLocations.getInventoryModel': commercelayerSchemaEntry(
		'inventoryStockLocations.getInventoryModel',
	),
	'inventoryStockLocations.getStockLocation': commercelayerSchemaEntry(
		'inventoryStockLocations.getStockLocation',
	),
	'inventoryStockLocations.list': commercelayerSchemaEntry(
		'inventoryStockLocations.list',
	),
	'inventoryStockLocations.listEventStores': commercelayerSchemaEntry(
		'inventoryStockLocations.listEventStores',
	),
	'inventoryStockLocations.update': commercelayerSchemaEntry(
		'inventoryStockLocations.update',
	),
	'klarnaGateways.create': commercelayerSchemaEntry('klarnaGateways.create'),
	'klarnaGateways.delete': commercelayerSchemaEntry('klarnaGateways.delete'),
	'klarnaGateways.get': commercelayerSchemaEntry('klarnaGateways.get'),
	'klarnaGateways.list': commercelayerSchemaEntry('klarnaGateways.list'),
	'klarnaGateways.listEventStores': commercelayerSchemaEntry(
		'klarnaGateways.listEventStores',
	),
	'klarnaGateways.update': commercelayerSchemaEntry('klarnaGateways.update'),
	'klarnaPayments.create': commercelayerSchemaEntry('klarnaPayments.create'),
	'klarnaPayments.delete': commercelayerSchemaEntry('klarnaPayments.delete'),
	'klarnaPayments.get': commercelayerSchemaEntry('klarnaPayments.get'),
	'klarnaPayments.getOrder': commercelayerSchemaEntry(
		'klarnaPayments.getOrder',
	),
	'klarnaPayments.list': commercelayerSchemaEntry('klarnaPayments.list'),
	'klarnaPayments.listEventStores': commercelayerSchemaEntry(
		'klarnaPayments.listEventStores',
	),
	'klarnaPayments.update': commercelayerSchemaEntry('klarnaPayments.update'),
	'lineItemOptions.create': commercelayerSchemaEntry('lineItemOptions.create'),
	'lineItemOptions.delete': commercelayerSchemaEntry('lineItemOptions.delete'),
	'lineItemOptions.get': commercelayerSchemaEntry('lineItemOptions.get'),
	'lineItemOptions.getLineItem': commercelayerSchemaEntry(
		'lineItemOptions.getLineItem',
	),
	'lineItemOptions.getSkuOption': commercelayerSchemaEntry(
		'lineItemOptions.getSkuOption',
	),
	'lineItemOptions.list': commercelayerSchemaEntry('lineItemOptions.list'),
	'lineItemOptions.listEventStores': commercelayerSchemaEntry(
		'lineItemOptions.listEventStores',
	),
	'lineItemOptions.listEvents': commercelayerSchemaEntry(
		'lineItemOptions.listEvents',
	),
	'lineItemOptions.listTags': commercelayerSchemaEntry(
		'lineItemOptions.listTags',
	),
	'lineItemOptions.update': commercelayerSchemaEntry('lineItemOptions.update'),
	'lineItems.create': commercelayerSchemaEntry('lineItems.create'),
	'lineItems.delete': commercelayerSchemaEntry('lineItems.delete'),
	'lineItems.get': commercelayerSchemaEntry('lineItems.get'),
	'lineItems.getOrder': commercelayerSchemaEntry('lineItems.getOrder'),
	'lineItems.list': commercelayerSchemaEntry('lineItems.list'),
	'lineItems.listAttachments': commercelayerSchemaEntry(
		'lineItems.listAttachments',
	),
	'lineItems.listEventStores': commercelayerSchemaEntry(
		'lineItems.listEventStores',
	),
	'lineItems.listEvents': commercelayerSchemaEntry('lineItems.listEvents'),
	'lineItems.listLineItemOptions': commercelayerSchemaEntry(
		'lineItems.listLineItemOptions',
	),
	'lineItems.listNotifications': commercelayerSchemaEntry(
		'lineItems.listNotifications',
	),
	'lineItems.listStockLineItems': commercelayerSchemaEntry(
		'lineItems.listStockLineItems',
	),
	'lineItems.listStockReservations': commercelayerSchemaEntry(
		'lineItems.listStockReservations',
	),
	'lineItems.listStockTransfers': commercelayerSchemaEntry(
		'lineItems.listStockTransfers',
	),
	'lineItems.listTags': commercelayerSchemaEntry('lineItems.listTags'),
	'lineItems.update': commercelayerSchemaEntry('lineItems.update'),
	'links.create': commercelayerSchemaEntry('links.create'),
	'links.delete': commercelayerSchemaEntry('links.delete'),
	'links.get': commercelayerSchemaEntry('links.get'),
	'links.list': commercelayerSchemaEntry('links.list'),
	'links.listEventStores': commercelayerSchemaEntry('links.listEventStores'),
	'links.listEvents': commercelayerSchemaEntry('links.listEvents'),
	'links.update': commercelayerSchemaEntry('links.update'),
	'manualGateways.create': commercelayerSchemaEntry('manualGateways.create'),
	'manualGateways.delete': commercelayerSchemaEntry('manualGateways.delete'),
	'manualGateways.get': commercelayerSchemaEntry('manualGateways.get'),
	'manualGateways.list': commercelayerSchemaEntry('manualGateways.list'),
	'manualGateways.listEventStores': commercelayerSchemaEntry(
		'manualGateways.listEventStores',
	),
	'manualGateways.update': commercelayerSchemaEntry('manualGateways.update'),
	'manualTaxCalculators.create': commercelayerSchemaEntry(
		'manualTaxCalculators.create',
	),
	'manualTaxCalculators.delete': commercelayerSchemaEntry(
		'manualTaxCalculators.delete',
	),
	'manualTaxCalculators.get': commercelayerSchemaEntry(
		'manualTaxCalculators.get',
	),
	'manualTaxCalculators.list': commercelayerSchemaEntry(
		'manualTaxCalculators.list',
	),
	'manualTaxCalculators.listAttachments': commercelayerSchemaEntry(
		'manualTaxCalculators.listAttachments',
	),
	'manualTaxCalculators.listEventStores': commercelayerSchemaEntry(
		'manualTaxCalculators.listEventStores',
	),
	'manualTaxCalculators.listEvents': commercelayerSchemaEntry(
		'manualTaxCalculators.listEvents',
	),
	'manualTaxCalculators.listMarkets': commercelayerSchemaEntry(
		'manualTaxCalculators.listMarkets',
	),
	'manualTaxCalculators.listTaxRules': commercelayerSchemaEntry(
		'manualTaxCalculators.listTaxRules',
	),
	'manualTaxCalculators.update': commercelayerSchemaEntry(
		'manualTaxCalculators.update',
	),
	'markets.create': commercelayerSchemaEntry('markets.create'),
	'markets.delete': commercelayerSchemaEntry('markets.delete'),
	'markets.get': commercelayerSchemaEntry('markets.get'),
	'markets.getBasePriceList': commercelayerSchemaEntry(
		'markets.getBasePriceList',
	),
	'markets.getCustomerGroup': commercelayerSchemaEntry(
		'markets.getCustomerGroup',
	),
	'markets.getDefaultShippingMethod': commercelayerSchemaEntry(
		'markets.getDefaultShippingMethod',
	),
	'markets.getDiscountEngine': commercelayerSchemaEntry(
		'markets.getDiscountEngine',
	),
	'markets.getGeocoder': commercelayerSchemaEntry('markets.getGeocoder'),
	'markets.getInventoryModel': commercelayerSchemaEntry(
		'markets.getInventoryModel',
	),
	'markets.getMerchant': commercelayerSchemaEntry('markets.getMerchant'),
	'markets.getPriceList': commercelayerSchemaEntry('markets.getPriceList'),
	'markets.list': commercelayerSchemaEntry('markets.list'),
	'markets.listAttachments': commercelayerSchemaEntry(
		'markets.listAttachments',
	),
	'markets.listEventStores': commercelayerSchemaEntry(
		'markets.listEventStores',
	),
	'markets.listPaymentRules': commercelayerSchemaEntry(
		'markets.listPaymentRules',
	),
	'markets.listPriceListSchedulers': commercelayerSchemaEntry(
		'markets.listPriceListSchedulers',
	),
	'markets.listStores': commercelayerSchemaEntry('markets.listStores'),
	'markets.update': commercelayerSchemaEntry('markets.update'),
	'merchants.create': commercelayerSchemaEntry('merchants.create'),
	'merchants.delete': commercelayerSchemaEntry('merchants.delete'),
	'merchants.get': commercelayerSchemaEntry('merchants.get'),
	'merchants.getAddress': commercelayerSchemaEntry('merchants.getAddress'),
	'merchants.list': commercelayerSchemaEntry('merchants.list'),
	'merchants.listAttachments': commercelayerSchemaEntry(
		'merchants.listAttachments',
	),
	'merchants.listEventStores': commercelayerSchemaEntry(
		'merchants.listEventStores',
	),
	'merchants.update': commercelayerSchemaEntry('merchants.update'),
	'notifications.create': commercelayerSchemaEntry('notifications.create'),
	'notifications.delete': commercelayerSchemaEntry('notifications.delete'),
	'notifications.get': commercelayerSchemaEntry('notifications.get'),
	'notifications.list': commercelayerSchemaEntry('notifications.list'),
	'notifications.listEventStores': commercelayerSchemaEntry(
		'notifications.listEventStores',
	),
	'notifications.update': commercelayerSchemaEntry('notifications.update'),
	'orderAmountPromotionRules.create': commercelayerSchemaEntry(
		'orderAmountPromotionRules.create',
	),
	'orderAmountPromotionRules.delete': commercelayerSchemaEntry(
		'orderAmountPromotionRules.delete',
	),
	'orderAmountPromotionRules.get': commercelayerSchemaEntry(
		'orderAmountPromotionRules.get',
	),
	'orderAmountPromotionRules.list': commercelayerSchemaEntry(
		'orderAmountPromotionRules.list',
	),
	'orderAmountPromotionRules.listEventStores': commercelayerSchemaEntry(
		'orderAmountPromotionRules.listEventStores',
	),
	'orderAmountPromotionRules.update': commercelayerSchemaEntry(
		'orderAmountPromotionRules.update',
	),
	'orderCopies.create': commercelayerSchemaEntry('orderCopies.create'),
	'orderCopies.delete': commercelayerSchemaEntry('orderCopies.delete'),
	'orderCopies.get': commercelayerSchemaEntry('orderCopies.get'),
	'orderCopies.getSourceOrder': commercelayerSchemaEntry(
		'orderCopies.getSourceOrder',
	),
	'orderCopies.getTargetOrder': commercelayerSchemaEntry(
		'orderCopies.getTargetOrder',
	),
	'orderCopies.list': commercelayerSchemaEntry('orderCopies.list'),
	'orderCopies.listEventStores': commercelayerSchemaEntry(
		'orderCopies.listEventStores',
	),
	'orderCopies.listEvents': commercelayerSchemaEntry('orderCopies.listEvents'),
	'orderCopies.update': commercelayerSchemaEntry('orderCopies.update'),
	'orderFactories.get': commercelayerSchemaEntry('orderFactories.get'),
	'orderFactories.getSourceOrder': commercelayerSchemaEntry(
		'orderFactories.getSourceOrder',
	),
	'orderFactories.getTargetOrder': commercelayerSchemaEntry(
		'orderFactories.getTargetOrder',
	),
	'orderFactories.list': commercelayerSchemaEntry('orderFactories.list'),
	'orderFactories.listEventStores': commercelayerSchemaEntry(
		'orderFactories.listEventStores',
	),
	'orderFactories.listEvents': commercelayerSchemaEntry(
		'orderFactories.listEvents',
	),
	'orderSubscriptionItems.create': commercelayerSchemaEntry(
		'orderSubscriptionItems.create',
	),
	'orderSubscriptionItems.delete': commercelayerSchemaEntry(
		'orderSubscriptionItems.delete',
	),
	'orderSubscriptionItems.get': commercelayerSchemaEntry(
		'orderSubscriptionItems.get',
	),
	'orderSubscriptionItems.getOrderSubscription': commercelayerSchemaEntry(
		'orderSubscriptionItems.getOrderSubscription',
	),
	'orderSubscriptionItems.getSourceLineItem': commercelayerSchemaEntry(
		'orderSubscriptionItems.getSourceLineItem',
	),
	'orderSubscriptionItems.list': commercelayerSchemaEntry(
		'orderSubscriptionItems.list',
	),
	'orderSubscriptionItems.listEventStores': commercelayerSchemaEntry(
		'orderSubscriptionItems.listEventStores',
	),
	'orderSubscriptionItems.update': commercelayerSchemaEntry(
		'orderSubscriptionItems.update',
	),
	'orderSubscriptions.create': commercelayerSchemaEntry(
		'orderSubscriptions.create',
	),
	'orderSubscriptions.delete': commercelayerSchemaEntry(
		'orderSubscriptions.delete',
	),
	'orderSubscriptions.get': commercelayerSchemaEntry('orderSubscriptions.get'),
	'orderSubscriptions.getCustomer': commercelayerSchemaEntry(
		'orderSubscriptions.getCustomer',
	),
	'orderSubscriptions.getMarket': commercelayerSchemaEntry(
		'orderSubscriptions.getMarket',
	),
	'orderSubscriptions.getPaymentSetting': commercelayerSchemaEntry(
		'orderSubscriptions.getPaymentSetting',
	),
	'orderSubscriptions.getPaymentWallet': commercelayerSchemaEntry(
		'orderSubscriptions.getPaymentWallet',
	),
	'orderSubscriptions.getSourceOrder': commercelayerSchemaEntry(
		'orderSubscriptions.getSourceOrder',
	),
	'orderSubscriptions.getSubscriptionModel': commercelayerSchemaEntry(
		'orderSubscriptions.getSubscriptionModel',
	),
	'orderSubscriptions.list': commercelayerSchemaEntry(
		'orderSubscriptions.list',
	),
	'orderSubscriptions.listEventStores': commercelayerSchemaEntry(
		'orderSubscriptions.listEventStores',
	),
	'orderSubscriptions.listEvents': commercelayerSchemaEntry(
		'orderSubscriptions.listEvents',
	),
	'orderSubscriptions.listOrderCopies': commercelayerSchemaEntry(
		'orderSubscriptions.listOrderCopies',
	),
	'orderSubscriptions.listOrderFactories': commercelayerSchemaEntry(
		'orderSubscriptions.listOrderFactories',
	),
	'orderSubscriptions.listOrderSubscriptionItems': commercelayerSchemaEntry(
		'orderSubscriptions.listOrderSubscriptionItems',
	),
	'orderSubscriptions.listOrders': commercelayerSchemaEntry(
		'orderSubscriptions.listOrders',
	),
	'orderSubscriptions.listRecurringOrderCopies': commercelayerSchemaEntry(
		'orderSubscriptions.listRecurringOrderCopies',
	),
	'orderSubscriptions.listResourceErrors': commercelayerSchemaEntry(
		'orderSubscriptions.listResourceErrors',
	),
	'orderSubscriptions.listTags': commercelayerSchemaEntry(
		'orderSubscriptions.listTags',
	),
	'orderSubscriptions.update': commercelayerSchemaEntry(
		'orderSubscriptions.update',
	),
	'orderValidationRules.get': commercelayerSchemaEntry(
		'orderValidationRules.get',
	),
	'orderValidationRules.getMarket': commercelayerSchemaEntry(
		'orderValidationRules.getMarket',
	),
	'orderValidationRules.list': commercelayerSchemaEntry(
		'orderValidationRules.list',
	),
	'orderValidationRules.listAttachments': commercelayerSchemaEntry(
		'orderValidationRules.listAttachments',
	),
	'orderValidationRules.listEventStores': commercelayerSchemaEntry(
		'orderValidationRules.listEventStores',
	),
	'orders.create': commercelayerSchemaEntry('orders.create'),
	'orders.delete': commercelayerSchemaEntry('orders.delete'),
	'orders.get': commercelayerSchemaEntry('orders.get'),
	'orders.getBillingAddress': commercelayerSchemaEntry(
		'orders.getBillingAddress',
	),
	'orders.getCustomer': commercelayerSchemaEntry('orders.getCustomer'),
	'orders.getDefaultShippingMethod': commercelayerSchemaEntry(
		'orders.getDefaultShippingMethod',
	),
	'orders.getDiscountEngineItem': commercelayerSchemaEntry(
		'orders.getDiscountEngineItem',
	),
	'orders.getMarket': commercelayerSchemaEntry('orders.getMarket'),
	'orders.getOrderSubscription': commercelayerSchemaEntry(
		'orders.getOrderSubscription',
	),
	'orders.getShippingAddress': commercelayerSchemaEntry(
		'orders.getShippingAddress',
	),
	'orders.getStore': commercelayerSchemaEntry('orders.getStore'),
	'orders.list': commercelayerSchemaEntry('orders.list'),
	'orders.listAttachments': commercelayerSchemaEntry('orders.listAttachments'),
	'orders.listAvailableFreeBundles': commercelayerSchemaEntry(
		'orders.listAvailableFreeBundles',
	),
	'orders.listAvailableFreeSkus': commercelayerSchemaEntry(
		'orders.listAvailableFreeSkus',
	),
	'orders.listEventStores': commercelayerSchemaEntry('orders.listEventStores'),
	'orders.listEvents': commercelayerSchemaEntry('orders.listEvents'),
	'orders.listLineItemOptions': commercelayerSchemaEntry(
		'orders.listLineItemOptions',
	),
	'orders.listLineItems': commercelayerSchemaEntry('orders.listLineItems'),
	'orders.listLinks': commercelayerSchemaEntry('orders.listLinks'),
	'orders.listNotifications': commercelayerSchemaEntry(
		'orders.listNotifications',
	),
	'orders.listOrderCopies': commercelayerSchemaEntry('orders.listOrderCopies'),
	'orders.listOrderFactories': commercelayerSchemaEntry(
		'orders.listOrderFactories',
	),
	'orders.listOrderSubscriptions': commercelayerSchemaEntry(
		'orders.listOrderSubscriptions',
	),
	'orders.listPaymentAuthorizations': commercelayerSchemaEntry(
		'orders.listPaymentAuthorizations',
	),
	'orders.listPaymentCaptures': commercelayerSchemaEntry(
		'orders.listPaymentCaptures',
	),
	'orders.listPaymentRefunds': commercelayerSchemaEntry(
		'orders.listPaymentRefunds',
	),
	'orders.listPaymentSessions': commercelayerSchemaEntry(
		'orders.listPaymentSessions',
	),
	'orders.listPaymentVoids': commercelayerSchemaEntry(
		'orders.listPaymentVoids',
	),
	'orders.listRecurringOrderCopies': commercelayerSchemaEntry(
		'orders.listRecurringOrderCopies',
	),
	'orders.listResourceErrors': commercelayerSchemaEntry(
		'orders.listResourceErrors',
	),
	'orders.listShipments': commercelayerSchemaEntry('orders.listShipments'),
	'orders.listStockLineItems': commercelayerSchemaEntry(
		'orders.listStockLineItems',
	),
	'orders.listStockReservations': commercelayerSchemaEntry(
		'orders.listStockReservations',
	),
	'orders.listStockTransfers': commercelayerSchemaEntry(
		'orders.listStockTransfers',
	),
	'orders.listTags': commercelayerSchemaEntry('orders.listTags'),
	'orders.update': commercelayerSchemaEntry('orders.update'),
	'organization.get': commercelayerSchemaEntry('organization.get'),
	'organization.listEventStores': commercelayerSchemaEntry(
		'organization.listEventStores',
	),
	'packages.create': commercelayerSchemaEntry('packages.create'),
	'packages.delete': commercelayerSchemaEntry('packages.delete'),
	'packages.get': commercelayerSchemaEntry('packages.get'),
	'packages.getStockLocation': commercelayerSchemaEntry(
		'packages.getStockLocation',
	),
	'packages.list': commercelayerSchemaEntry('packages.list'),
	'packages.listAttachments': commercelayerSchemaEntry(
		'packages.listAttachments',
	),
	'packages.listEventStores': commercelayerSchemaEntry(
		'packages.listEventStores',
	),
	'packages.listParcels': commercelayerSchemaEntry('packages.listParcels'),
	'packages.update': commercelayerSchemaEntry('packages.update'),
	'parcelLineItems.create': commercelayerSchemaEntry('parcelLineItems.create'),
	'parcelLineItems.delete': commercelayerSchemaEntry('parcelLineItems.delete'),
	'parcelLineItems.get': commercelayerSchemaEntry('parcelLineItems.get'),
	'parcelLineItems.getParcel': commercelayerSchemaEntry(
		'parcelLineItems.getParcel',
	),
	'parcelLineItems.getStockLineItem': commercelayerSchemaEntry(
		'parcelLineItems.getStockLineItem',
	),
	'parcelLineItems.list': commercelayerSchemaEntry('parcelLineItems.list'),
	'parcelLineItems.listEventStores': commercelayerSchemaEntry(
		'parcelLineItems.listEventStores',
	),
	'parcelLineItems.update': commercelayerSchemaEntry('parcelLineItems.update'),
	'parcels.create': commercelayerSchemaEntry('parcels.create'),
	'parcels.delete': commercelayerSchemaEntry('parcels.delete'),
	'parcels.get': commercelayerSchemaEntry('parcels.get'),
	'parcels.getPackage': commercelayerSchemaEntry('parcels.getPackage'),
	'parcels.getShipment': commercelayerSchemaEntry('parcels.getShipment'),
	'parcels.list': commercelayerSchemaEntry('parcels.list'),
	'parcels.listAttachments': commercelayerSchemaEntry(
		'parcels.listAttachments',
	),
	'parcels.listEventStores': commercelayerSchemaEntry(
		'parcels.listEventStores',
	),
	'parcels.listEvents': commercelayerSchemaEntry('parcels.listEvents'),
	'parcels.listParcelLineItems': commercelayerSchemaEntry(
		'parcels.listParcelLineItems',
	),
	'parcels.update': commercelayerSchemaEntry('parcels.update'),
	'paymentAuthorizations.create': commercelayerSchemaEntry(
		'paymentAuthorizations.create',
	),
	'paymentAuthorizations.delete': commercelayerSchemaEntry(
		'paymentAuthorizations.delete',
	),
	'paymentAuthorizations.get': commercelayerSchemaEntry(
		'paymentAuthorizations.get',
	),
	'paymentAuthorizations.getOrder': commercelayerSchemaEntry(
		'paymentAuthorizations.getOrder',
	),
	'paymentAuthorizations.getPaymentSession': commercelayerSchemaEntry(
		'paymentAuthorizations.getPaymentSession',
	),
	'paymentAuthorizations.getPaymentVoid': commercelayerSchemaEntry(
		'paymentAuthorizations.getPaymentVoid',
	),
	'paymentAuthorizations.list': commercelayerSchemaEntry(
		'paymentAuthorizations.list',
	),
	'paymentAuthorizations.listAttachments': commercelayerSchemaEntry(
		'paymentAuthorizations.listAttachments',
	),
	'paymentAuthorizations.listEventStores': commercelayerSchemaEntry(
		'paymentAuthorizations.listEventStores',
	),
	'paymentAuthorizations.listEvents': commercelayerSchemaEntry(
		'paymentAuthorizations.listEvents',
	),
	'paymentAuthorizations.listPaymentCaptures': commercelayerSchemaEntry(
		'paymentAuthorizations.listPaymentCaptures',
	),
	'paymentAuthorizations.update': commercelayerSchemaEntry(
		'paymentAuthorizations.update',
	),
	'paymentCaptures.create': commercelayerSchemaEntry('paymentCaptures.create'),
	'paymentCaptures.delete': commercelayerSchemaEntry('paymentCaptures.delete'),
	'paymentCaptures.get': commercelayerSchemaEntry('paymentCaptures.get'),
	'paymentCaptures.getOrder': commercelayerSchemaEntry(
		'paymentCaptures.getOrder',
	),
	'paymentCaptures.getPaymentAuthorization': commercelayerSchemaEntry(
		'paymentCaptures.getPaymentAuthorization',
	),
	'paymentCaptures.getPaymentSession': commercelayerSchemaEntry(
		'paymentCaptures.getPaymentSession',
	),
	'paymentCaptures.list': commercelayerSchemaEntry('paymentCaptures.list'),
	'paymentCaptures.listAttachments': commercelayerSchemaEntry(
		'paymentCaptures.listAttachments',
	),
	'paymentCaptures.listEventStores': commercelayerSchemaEntry(
		'paymentCaptures.listEventStores',
	),
	'paymentCaptures.listEvents': commercelayerSchemaEntry(
		'paymentCaptures.listEvents',
	),
	'paymentCaptures.listPaymentRefunds': commercelayerSchemaEntry(
		'paymentCaptures.listPaymentRefunds',
	),
	'paymentCaptures.update': commercelayerSchemaEntry('paymentCaptures.update'),
	'paymentGateways.get': commercelayerSchemaEntry('paymentGateways.get'),
	'paymentGateways.list': commercelayerSchemaEntry('paymentGateways.list'),
	'paymentGateways.listEventStores': commercelayerSchemaEntry(
		'paymentGateways.listEventStores',
	),
	'paymentLinks.create': commercelayerSchemaEntry('paymentLinks.create'),
	'paymentLinks.delete': commercelayerSchemaEntry('paymentLinks.delete'),
	'paymentLinks.get': commercelayerSchemaEntry('paymentLinks.get'),
	'paymentLinks.getBillingAddress': commercelayerSchemaEntry(
		'paymentLinks.getBillingAddress',
	),
	'paymentLinks.getOrder': commercelayerSchemaEntry('paymentLinks.getOrder'),
	'paymentLinks.getPaymentSession': commercelayerSchemaEntry(
		'paymentLinks.getPaymentSession',
	),
	'paymentLinks.getPaymentSetting': commercelayerSchemaEntry(
		'paymentLinks.getPaymentSetting',
	),
	'paymentLinks.list': commercelayerSchemaEntry('paymentLinks.list'),
	'paymentLinks.listAttachments': commercelayerSchemaEntry(
		'paymentLinks.listAttachments',
	),
	'paymentLinks.listEventStores': commercelayerSchemaEntry(
		'paymentLinks.listEventStores',
	),
	'paymentLinks.listEvents': commercelayerSchemaEntry(
		'paymentLinks.listEvents',
	),
	'paymentLinks.update': commercelayerSchemaEntry('paymentLinks.update'),
	'paymentMethods.create': commercelayerSchemaEntry('paymentMethods.create'),
	'paymentMethods.delete': commercelayerSchemaEntry('paymentMethods.delete'),
	'paymentMethods.get': commercelayerSchemaEntry('paymentMethods.get'),
	'paymentMethods.getMarket': commercelayerSchemaEntry(
		'paymentMethods.getMarket',
	),
	'paymentMethods.getStore': commercelayerSchemaEntry(
		'paymentMethods.getStore',
	),
	'paymentMethods.list': commercelayerSchemaEntry('paymentMethods.list'),
	'paymentMethods.listAttachments': commercelayerSchemaEntry(
		'paymentMethods.listAttachments',
	),
	'paymentMethods.listEventStores': commercelayerSchemaEntry(
		'paymentMethods.listEventStores',
	),
	'paymentMethods.update': commercelayerSchemaEntry('paymentMethods.update'),
	'paymentOptions.create': commercelayerSchemaEntry('paymentOptions.create'),
	'paymentOptions.delete': commercelayerSchemaEntry('paymentOptions.delete'),
	'paymentOptions.get': commercelayerSchemaEntry('paymentOptions.get'),
	'paymentOptions.getOrder': commercelayerSchemaEntry(
		'paymentOptions.getOrder',
	),
	'paymentOptions.list': commercelayerSchemaEntry('paymentOptions.list'),
	'paymentOptions.listAttachments': commercelayerSchemaEntry(
		'paymentOptions.listAttachments',
	),
	'paymentOptions.listEventStores': commercelayerSchemaEntry(
		'paymentOptions.listEventStores',
	),
	'paymentOptions.update': commercelayerSchemaEntry('paymentOptions.update'),
	'paymentRefunds.create': commercelayerSchemaEntry('paymentRefunds.create'),
	'paymentRefunds.delete': commercelayerSchemaEntry('paymentRefunds.delete'),
	'paymentRefunds.get': commercelayerSchemaEntry('paymentRefunds.get'),
	'paymentRefunds.getOrder': commercelayerSchemaEntry(
		'paymentRefunds.getOrder',
	),
	'paymentRefunds.getPaymentCapture': commercelayerSchemaEntry(
		'paymentRefunds.getPaymentCapture',
	),
	'paymentRefunds.getPaymentSession': commercelayerSchemaEntry(
		'paymentRefunds.getPaymentSession',
	),
	'paymentRefunds.getReturn': commercelayerSchemaEntry(
		'paymentRefunds.getReturn',
	),
	'paymentRefunds.list': commercelayerSchemaEntry('paymentRefunds.list'),
	'paymentRefunds.listAttachments': commercelayerSchemaEntry(
		'paymentRefunds.listAttachments',
	),
	'paymentRefunds.listEventStores': commercelayerSchemaEntry(
		'paymentRefunds.listEventStores',
	),
	'paymentRefunds.listEvents': commercelayerSchemaEntry(
		'paymentRefunds.listEvents',
	),
	'paymentRefunds.update': commercelayerSchemaEntry('paymentRefunds.update'),
	'paymentRules.create': commercelayerSchemaEntry('paymentRules.create'),
	'paymentRules.delete': commercelayerSchemaEntry('paymentRules.delete'),
	'paymentRules.get': commercelayerSchemaEntry('paymentRules.get'),
	'paymentRules.list': commercelayerSchemaEntry('paymentRules.list'),
	'paymentRules.listEventStores': commercelayerSchemaEntry(
		'paymentRules.listEventStores',
	),
	'paymentRules.update': commercelayerSchemaEntry('paymentRules.update'),
	'paymentSessions.create': commercelayerSchemaEntry('paymentSessions.create'),
	'paymentSessions.delete': commercelayerSchemaEntry('paymentSessions.delete'),
	'paymentSessions.get': commercelayerSchemaEntry('paymentSessions.get'),
	'paymentSessions.getOrder': commercelayerSchemaEntry(
		'paymentSessions.getOrder',
	),
	'paymentSessions.getPaymentAuthorization': commercelayerSchemaEntry(
		'paymentSessions.getPaymentAuthorization',
	),
	'paymentSessions.getPaymentVoid': commercelayerSchemaEntry(
		'paymentSessions.getPaymentVoid',
	),
	'paymentSessions.getPaymentWallet': commercelayerSchemaEntry(
		'paymentSessions.getPaymentWallet',
	),
	'paymentSessions.list': commercelayerSchemaEntry('paymentSessions.list'),
	'paymentSessions.listAttachments': commercelayerSchemaEntry(
		'paymentSessions.listAttachments',
	),
	'paymentSessions.listEventStores': commercelayerSchemaEntry(
		'paymentSessions.listEventStores',
	),
	'paymentSessions.listEvents': commercelayerSchemaEntry(
		'paymentSessions.listEvents',
	),
	'paymentSessions.listPaymentCaptures': commercelayerSchemaEntry(
		'paymentSessions.listPaymentCaptures',
	),
	'paymentSessions.listPaymentRefunds': commercelayerSchemaEntry(
		'paymentSessions.listPaymentRefunds',
	),
	'paymentSessions.listPaymentTransactions': commercelayerSchemaEntry(
		'paymentSessions.listPaymentTransactions',
	),
	'paymentSessions.update': commercelayerSchemaEntry('paymentSessions.update'),
	'paymentSettingAdyens.create': commercelayerSchemaEntry(
		'paymentSettingAdyens.create',
	),
	'paymentSettingAdyens.delete': commercelayerSchemaEntry(
		'paymentSettingAdyens.delete',
	),
	'paymentSettingAdyens.get': commercelayerSchemaEntry(
		'paymentSettingAdyens.get',
	),
	'paymentSettingAdyens.list': commercelayerSchemaEntry(
		'paymentSettingAdyens.list',
	),
	'paymentSettingAdyens.listEventStores': commercelayerSchemaEntry(
		'paymentSettingAdyens.listEventStores',
	),
	'paymentSettingAdyens.listEvents': commercelayerSchemaEntry(
		'paymentSettingAdyens.listEvents',
	),
	'paymentSettingAdyens.listOrderSubscriptions': commercelayerSchemaEntry(
		'paymentSettingAdyens.listOrderSubscriptions',
	),
	'paymentSettingAdyens.listPaymentLinks': commercelayerSchemaEntry(
		'paymentSettingAdyens.listPaymentLinks',
	),
	'paymentSettingAdyens.listPaymentSessions': commercelayerSchemaEntry(
		'paymentSettingAdyens.listPaymentSessions',
	),
	'paymentSettingAdyens.listPaymentTransactions': commercelayerSchemaEntry(
		'paymentSettingAdyens.listPaymentTransactions',
	),
	'paymentSettingAdyens.listPaymentWallets': commercelayerSchemaEntry(
		'paymentSettingAdyens.listPaymentWallets',
	),
	'paymentSettingAdyens.update': commercelayerSchemaEntry(
		'paymentSettingAdyens.update',
	),
	'paymentSettingBraintrees.create': commercelayerSchemaEntry(
		'paymentSettingBraintrees.create',
	),
	'paymentSettingBraintrees.delete': commercelayerSchemaEntry(
		'paymentSettingBraintrees.delete',
	),
	'paymentSettingBraintrees.get': commercelayerSchemaEntry(
		'paymentSettingBraintrees.get',
	),
	'paymentSettingBraintrees.list': commercelayerSchemaEntry(
		'paymentSettingBraintrees.list',
	),
	'paymentSettingBraintrees.listEventStores': commercelayerSchemaEntry(
		'paymentSettingBraintrees.listEventStores',
	),
	'paymentSettingBraintrees.listEvents': commercelayerSchemaEntry(
		'paymentSettingBraintrees.listEvents',
	),
	'paymentSettingBraintrees.listOrderSubscriptions': commercelayerSchemaEntry(
		'paymentSettingBraintrees.listOrderSubscriptions',
	),
	'paymentSettingBraintrees.listPaymentLinks': commercelayerSchemaEntry(
		'paymentSettingBraintrees.listPaymentLinks',
	),
	'paymentSettingBraintrees.listPaymentSessions': commercelayerSchemaEntry(
		'paymentSettingBraintrees.listPaymentSessions',
	),
	'paymentSettingBraintrees.listPaymentTransactions': commercelayerSchemaEntry(
		'paymentSettingBraintrees.listPaymentTransactions',
	),
	'paymentSettingBraintrees.listPaymentWallets': commercelayerSchemaEntry(
		'paymentSettingBraintrees.listPaymentWallets',
	),
	'paymentSettingBraintrees.update': commercelayerSchemaEntry(
		'paymentSettingBraintrees.update',
	),
	'paymentSettingCheckoutComs.create': commercelayerSchemaEntry(
		'paymentSettingCheckoutComs.create',
	),
	'paymentSettingCheckoutComs.delete': commercelayerSchemaEntry(
		'paymentSettingCheckoutComs.delete',
	),
	'paymentSettingCheckoutComs.get': commercelayerSchemaEntry(
		'paymentSettingCheckoutComs.get',
	),
	'paymentSettingCheckoutComs.list': commercelayerSchemaEntry(
		'paymentSettingCheckoutComs.list',
	),
	'paymentSettingCheckoutComs.listEventStores': commercelayerSchemaEntry(
		'paymentSettingCheckoutComs.listEventStores',
	),
	'paymentSettingCheckoutComs.listEvents': commercelayerSchemaEntry(
		'paymentSettingCheckoutComs.listEvents',
	),
	'paymentSettingCheckoutComs.listOrderSubscriptions': commercelayerSchemaEntry(
		'paymentSettingCheckoutComs.listOrderSubscriptions',
	),
	'paymentSettingCheckoutComs.listPaymentLinks': commercelayerSchemaEntry(
		'paymentSettingCheckoutComs.listPaymentLinks',
	),
	'paymentSettingCheckoutComs.listPaymentSessions': commercelayerSchemaEntry(
		'paymentSettingCheckoutComs.listPaymentSessions',
	),
	'paymentSettingCheckoutComs.listPaymentTransactions':
		commercelayerSchemaEntry(
			'paymentSettingCheckoutComs.listPaymentTransactions',
		),
	'paymentSettingCheckoutComs.listPaymentWallets': commercelayerSchemaEntry(
		'paymentSettingCheckoutComs.listPaymentWallets',
	),
	'paymentSettingCheckoutComs.update': commercelayerSchemaEntry(
		'paymentSettingCheckoutComs.update',
	),
	'paymentSettingExternals.create': commercelayerSchemaEntry(
		'paymentSettingExternals.create',
	),
	'paymentSettingExternals.delete': commercelayerSchemaEntry(
		'paymentSettingExternals.delete',
	),
	'paymentSettingExternals.get': commercelayerSchemaEntry(
		'paymentSettingExternals.get',
	),
	'paymentSettingExternals.list': commercelayerSchemaEntry(
		'paymentSettingExternals.list',
	),
	'paymentSettingExternals.listEventStores': commercelayerSchemaEntry(
		'paymentSettingExternals.listEventStores',
	),
	'paymentSettingExternals.listEvents': commercelayerSchemaEntry(
		'paymentSettingExternals.listEvents',
	),
	'paymentSettingExternals.listOrderSubscriptions': commercelayerSchemaEntry(
		'paymentSettingExternals.listOrderSubscriptions',
	),
	'paymentSettingExternals.listPaymentLinks': commercelayerSchemaEntry(
		'paymentSettingExternals.listPaymentLinks',
	),
	'paymentSettingExternals.listPaymentSessions': commercelayerSchemaEntry(
		'paymentSettingExternals.listPaymentSessions',
	),
	'paymentSettingExternals.listPaymentTransactions': commercelayerSchemaEntry(
		'paymentSettingExternals.listPaymentTransactions',
	),
	'paymentSettingExternals.listPaymentWallets': commercelayerSchemaEntry(
		'paymentSettingExternals.listPaymentWallets',
	),
	'paymentSettingExternals.update': commercelayerSchemaEntry(
		'paymentSettingExternals.update',
	),
	'paymentSettingGiftCards.create': commercelayerSchemaEntry(
		'paymentSettingGiftCards.create',
	),
	'paymentSettingGiftCards.delete': commercelayerSchemaEntry(
		'paymentSettingGiftCards.delete',
	),
	'paymentSettingGiftCards.get': commercelayerSchemaEntry(
		'paymentSettingGiftCards.get',
	),
	'paymentSettingGiftCards.list': commercelayerSchemaEntry(
		'paymentSettingGiftCards.list',
	),
	'paymentSettingGiftCards.listEventStores': commercelayerSchemaEntry(
		'paymentSettingGiftCards.listEventStores',
	),
	'paymentSettingGiftCards.listEvents': commercelayerSchemaEntry(
		'paymentSettingGiftCards.listEvents',
	),
	'paymentSettingGiftCards.listOrderSubscriptions': commercelayerSchemaEntry(
		'paymentSettingGiftCards.listOrderSubscriptions',
	),
	'paymentSettingGiftCards.listPaymentLinks': commercelayerSchemaEntry(
		'paymentSettingGiftCards.listPaymentLinks',
	),
	'paymentSettingGiftCards.listPaymentSessions': commercelayerSchemaEntry(
		'paymentSettingGiftCards.listPaymentSessions',
	),
	'paymentSettingGiftCards.listPaymentTransactions': commercelayerSchemaEntry(
		'paymentSettingGiftCards.listPaymentTransactions',
	),
	'paymentSettingGiftCards.listPaymentWallets': commercelayerSchemaEntry(
		'paymentSettingGiftCards.listPaymentWallets',
	),
	'paymentSettingGiftCards.update': commercelayerSchemaEntry(
		'paymentSettingGiftCards.update',
	),
	'paymentSettingManuals.create': commercelayerSchemaEntry(
		'paymentSettingManuals.create',
	),
	'paymentSettingManuals.delete': commercelayerSchemaEntry(
		'paymentSettingManuals.delete',
	),
	'paymentSettingManuals.get': commercelayerSchemaEntry(
		'paymentSettingManuals.get',
	),
	'paymentSettingManuals.list': commercelayerSchemaEntry(
		'paymentSettingManuals.list',
	),
	'paymentSettingManuals.listEventStores': commercelayerSchemaEntry(
		'paymentSettingManuals.listEventStores',
	),
	'paymentSettingManuals.listEvents': commercelayerSchemaEntry(
		'paymentSettingManuals.listEvents',
	),
	'paymentSettingManuals.listOrderSubscriptions': commercelayerSchemaEntry(
		'paymentSettingManuals.listOrderSubscriptions',
	),
	'paymentSettingManuals.listPaymentLinks': commercelayerSchemaEntry(
		'paymentSettingManuals.listPaymentLinks',
	),
	'paymentSettingManuals.listPaymentSessions': commercelayerSchemaEntry(
		'paymentSettingManuals.listPaymentSessions',
	),
	'paymentSettingManuals.listPaymentTransactions': commercelayerSchemaEntry(
		'paymentSettingManuals.listPaymentTransactions',
	),
	'paymentSettingManuals.listPaymentWallets': commercelayerSchemaEntry(
		'paymentSettingManuals.listPaymentWallets',
	),
	'paymentSettingManuals.update': commercelayerSchemaEntry(
		'paymentSettingManuals.update',
	),
	'paymentSettingPaypals.create': commercelayerSchemaEntry(
		'paymentSettingPaypals.create',
	),
	'paymentSettingPaypals.delete': commercelayerSchemaEntry(
		'paymentSettingPaypals.delete',
	),
	'paymentSettingPaypals.get': commercelayerSchemaEntry(
		'paymentSettingPaypals.get',
	),
	'paymentSettingPaypals.list': commercelayerSchemaEntry(
		'paymentSettingPaypals.list',
	),
	'paymentSettingPaypals.listEventStores': commercelayerSchemaEntry(
		'paymentSettingPaypals.listEventStores',
	),
	'paymentSettingPaypals.listEvents': commercelayerSchemaEntry(
		'paymentSettingPaypals.listEvents',
	),
	'paymentSettingPaypals.listOrderSubscriptions': commercelayerSchemaEntry(
		'paymentSettingPaypals.listOrderSubscriptions',
	),
	'paymentSettingPaypals.listPaymentLinks': commercelayerSchemaEntry(
		'paymentSettingPaypals.listPaymentLinks',
	),
	'paymentSettingPaypals.listPaymentSessions': commercelayerSchemaEntry(
		'paymentSettingPaypals.listPaymentSessions',
	),
	'paymentSettingPaypals.listPaymentTransactions': commercelayerSchemaEntry(
		'paymentSettingPaypals.listPaymentTransactions',
	),
	'paymentSettingPaypals.listPaymentWallets': commercelayerSchemaEntry(
		'paymentSettingPaypals.listPaymentWallets',
	),
	'paymentSettingPaypals.update': commercelayerSchemaEntry(
		'paymentSettingPaypals.update',
	),
	'paymentSettingStripes.create': commercelayerSchemaEntry(
		'paymentSettingStripes.create',
	),
	'paymentSettingStripes.delete': commercelayerSchemaEntry(
		'paymentSettingStripes.delete',
	),
	'paymentSettingStripes.get': commercelayerSchemaEntry(
		'paymentSettingStripes.get',
	),
	'paymentSettingStripes.list': commercelayerSchemaEntry(
		'paymentSettingStripes.list',
	),
	'paymentSettingStripes.listEventStores': commercelayerSchemaEntry(
		'paymentSettingStripes.listEventStores',
	),
	'paymentSettingStripes.listEvents': commercelayerSchemaEntry(
		'paymentSettingStripes.listEvents',
	),
	'paymentSettingStripes.listOrderSubscriptions': commercelayerSchemaEntry(
		'paymentSettingStripes.listOrderSubscriptions',
	),
	'paymentSettingStripes.listPaymentLinks': commercelayerSchemaEntry(
		'paymentSettingStripes.listPaymentLinks',
	),
	'paymentSettingStripes.listPaymentSessions': commercelayerSchemaEntry(
		'paymentSettingStripes.listPaymentSessions',
	),
	'paymentSettingStripes.listPaymentTransactions': commercelayerSchemaEntry(
		'paymentSettingStripes.listPaymentTransactions',
	),
	'paymentSettingStripes.listPaymentWallets': commercelayerSchemaEntry(
		'paymentSettingStripes.listPaymentWallets',
	),
	'paymentSettingStripes.update': commercelayerSchemaEntry(
		'paymentSettingStripes.update',
	),
	'paymentSettings.get': commercelayerSchemaEntry('paymentSettings.get'),
	'paymentSettings.list': commercelayerSchemaEntry('paymentSettings.list'),
	'paymentSettings.listEventStores': commercelayerSchemaEntry(
		'paymentSettings.listEventStores',
	),
	'paymentSettings.listEvents': commercelayerSchemaEntry(
		'paymentSettings.listEvents',
	),
	'paymentSettings.listOrderSubscriptions': commercelayerSchemaEntry(
		'paymentSettings.listOrderSubscriptions',
	),
	'paymentSettings.listPaymentLinks': commercelayerSchemaEntry(
		'paymentSettings.listPaymentLinks',
	),
	'paymentSettings.listPaymentSessions': commercelayerSchemaEntry(
		'paymentSettings.listPaymentSessions',
	),
	'paymentSettings.listPaymentTransactions': commercelayerSchemaEntry(
		'paymentSettings.listPaymentTransactions',
	),
	'paymentSettings.listPaymentWallets': commercelayerSchemaEntry(
		'paymentSettings.listPaymentWallets',
	),
	'paymentTransactions.get': commercelayerSchemaEntry(
		'paymentTransactions.get',
	),
	'paymentTransactions.getOrder': commercelayerSchemaEntry(
		'paymentTransactions.getOrder',
	),
	'paymentTransactions.getPaymentSession': commercelayerSchemaEntry(
		'paymentTransactions.getPaymentSession',
	),
	'paymentTransactions.list': commercelayerSchemaEntry(
		'paymentTransactions.list',
	),
	'paymentTransactions.listAttachments': commercelayerSchemaEntry(
		'paymentTransactions.listAttachments',
	),
	'paymentTransactions.listEventStores': commercelayerSchemaEntry(
		'paymentTransactions.listEventStores',
	),
	'paymentTransactions.listEvents': commercelayerSchemaEntry(
		'paymentTransactions.listEvents',
	),
	'paymentVoids.create': commercelayerSchemaEntry('paymentVoids.create'),
	'paymentVoids.delete': commercelayerSchemaEntry('paymentVoids.delete'),
	'paymentVoids.get': commercelayerSchemaEntry('paymentVoids.get'),
	'paymentVoids.getOrder': commercelayerSchemaEntry('paymentVoids.getOrder'),
	'paymentVoids.getPaymentAuthorization': commercelayerSchemaEntry(
		'paymentVoids.getPaymentAuthorization',
	),
	'paymentVoids.getPaymentSession': commercelayerSchemaEntry(
		'paymentVoids.getPaymentSession',
	),
	'paymentVoids.list': commercelayerSchemaEntry('paymentVoids.list'),
	'paymentVoids.listAttachments': commercelayerSchemaEntry(
		'paymentVoids.listAttachments',
	),
	'paymentVoids.listEventStores': commercelayerSchemaEntry(
		'paymentVoids.listEventStores',
	),
	'paymentVoids.listEvents': commercelayerSchemaEntry(
		'paymentVoids.listEvents',
	),
	'paymentVoids.update': commercelayerSchemaEntry('paymentVoids.update'),
	'paymentWallets.create': commercelayerSchemaEntry('paymentWallets.create'),
	'paymentWallets.delete': commercelayerSchemaEntry('paymentWallets.delete'),
	'paymentWallets.get': commercelayerSchemaEntry('paymentWallets.get'),
	'paymentWallets.getCustomer': commercelayerSchemaEntry(
		'paymentWallets.getCustomer',
	),
	'paymentWallets.getPaymentSetting': commercelayerSchemaEntry(
		'paymentWallets.getPaymentSetting',
	),
	'paymentWallets.list': commercelayerSchemaEntry('paymentWallets.list'),
	'paymentWallets.listAttachments': commercelayerSchemaEntry(
		'paymentWallets.listAttachments',
	),
	'paymentWallets.listEventStores': commercelayerSchemaEntry(
		'paymentWallets.listEventStores',
	),
	'paymentWallets.listEvents': commercelayerSchemaEntry(
		'paymentWallets.listEvents',
	),
	'paymentWallets.listOrderSubscriptions': commercelayerSchemaEntry(
		'paymentWallets.listOrderSubscriptions',
	),
	'paymentWallets.listPaymentSessions': commercelayerSchemaEntry(
		'paymentWallets.listPaymentSessions',
	),
	'paymentWallets.update': commercelayerSchemaEntry('paymentWallets.update'),
	'paypalGateways.create': commercelayerSchemaEntry('paypalGateways.create'),
	'paypalGateways.delete': commercelayerSchemaEntry('paypalGateways.delete'),
	'paypalGateways.get': commercelayerSchemaEntry('paypalGateways.get'),
	'paypalGateways.list': commercelayerSchemaEntry('paypalGateways.list'),
	'paypalGateways.listEventStores': commercelayerSchemaEntry(
		'paypalGateways.listEventStores',
	),
	'paypalGateways.update': commercelayerSchemaEntry('paypalGateways.update'),
	'paypalPayments.create': commercelayerSchemaEntry('paypalPayments.create'),
	'paypalPayments.delete': commercelayerSchemaEntry('paypalPayments.delete'),
	'paypalPayments.get': commercelayerSchemaEntry('paypalPayments.get'),
	'paypalPayments.getOrder': commercelayerSchemaEntry(
		'paypalPayments.getOrder',
	),
	'paypalPayments.list': commercelayerSchemaEntry('paypalPayments.list'),
	'paypalPayments.listEventStores': commercelayerSchemaEntry(
		'paypalPayments.listEventStores',
	),
	'paypalPayments.update': commercelayerSchemaEntry('paypalPayments.update'),
	'percentageDiscountPromotions.create': commercelayerSchemaEntry(
		'percentageDiscountPromotions.create',
	),
	'percentageDiscountPromotions.delete': commercelayerSchemaEntry(
		'percentageDiscountPromotions.delete',
	),
	'percentageDiscountPromotions.get': commercelayerSchemaEntry(
		'percentageDiscountPromotions.get',
	),
	'percentageDiscountPromotions.getCouponCodesPromotionRule':
		commercelayerSchemaEntry(
			'percentageDiscountPromotions.getCouponCodesPromotionRule',
		),
	'percentageDiscountPromotions.getCustomPromotionRule':
		commercelayerSchemaEntry(
			'percentageDiscountPromotions.getCustomPromotionRule',
		),
	'percentageDiscountPromotions.getMarket': commercelayerSchemaEntry(
		'percentageDiscountPromotions.getMarket',
	),
	'percentageDiscountPromotions.getOrderAmountPromotionRule':
		commercelayerSchemaEntry(
			'percentageDiscountPromotions.getOrderAmountPromotionRule',
		),
	'percentageDiscountPromotions.getSkuList': commercelayerSchemaEntry(
		'percentageDiscountPromotions.getSkuList',
	),
	'percentageDiscountPromotions.getSkuListPromotionRule':
		commercelayerSchemaEntry(
			'percentageDiscountPromotions.getSkuListPromotionRule',
		),
	'percentageDiscountPromotions.list': commercelayerSchemaEntry(
		'percentageDiscountPromotions.list',
	),
	'percentageDiscountPromotions.listAttachments': commercelayerSchemaEntry(
		'percentageDiscountPromotions.listAttachments',
	),
	'percentageDiscountPromotions.listCoupons': commercelayerSchemaEntry(
		'percentageDiscountPromotions.listCoupons',
	),
	'percentageDiscountPromotions.listEventStores': commercelayerSchemaEntry(
		'percentageDiscountPromotions.listEventStores',
	),
	'percentageDiscountPromotions.listEvents': commercelayerSchemaEntry(
		'percentageDiscountPromotions.listEvents',
	),
	'percentageDiscountPromotions.listSkus': commercelayerSchemaEntry(
		'percentageDiscountPromotions.listSkus',
	),
	'percentageDiscountPromotions.listTags': commercelayerSchemaEntry(
		'percentageDiscountPromotions.listTags',
	),
	'percentageDiscountPromotions.update': commercelayerSchemaEntry(
		'percentageDiscountPromotions.update',
	),
	'pickups.get': commercelayerSchemaEntry('pickups.get'),
	'pickups.getShipment': commercelayerSchemaEntry('pickups.getShipment'),
	'pickups.list': commercelayerSchemaEntry('pickups.list'),
	'pickups.listEventStores': commercelayerSchemaEntry(
		'pickups.listEventStores',
	),
	'pickups.listEvents': commercelayerSchemaEntry('pickups.listEvents'),
	'pickups.listParcels': commercelayerSchemaEntry('pickups.listParcels'),
	'priceFrequencyTiers.create': commercelayerSchemaEntry(
		'priceFrequencyTiers.create',
	),
	'priceFrequencyTiers.delete': commercelayerSchemaEntry(
		'priceFrequencyTiers.delete',
	),
	'priceFrequencyTiers.get': commercelayerSchemaEntry(
		'priceFrequencyTiers.get',
	),
	'priceFrequencyTiers.getPrice': commercelayerSchemaEntry(
		'priceFrequencyTiers.getPrice',
	),
	'priceFrequencyTiers.list': commercelayerSchemaEntry(
		'priceFrequencyTiers.list',
	),
	'priceFrequencyTiers.listAttachments': commercelayerSchemaEntry(
		'priceFrequencyTiers.listAttachments',
	),
	'priceFrequencyTiers.listEventStores': commercelayerSchemaEntry(
		'priceFrequencyTiers.listEventStores',
	),
	'priceFrequencyTiers.listEvents': commercelayerSchemaEntry(
		'priceFrequencyTiers.listEvents',
	),
	'priceFrequencyTiers.update': commercelayerSchemaEntry(
		'priceFrequencyTiers.update',
	),
	'priceListSchedulers.create': commercelayerSchemaEntry(
		'priceListSchedulers.create',
	),
	'priceListSchedulers.delete': commercelayerSchemaEntry(
		'priceListSchedulers.delete',
	),
	'priceListSchedulers.get': commercelayerSchemaEntry(
		'priceListSchedulers.get',
	),
	'priceListSchedulers.getMarket': commercelayerSchemaEntry(
		'priceListSchedulers.getMarket',
	),
	'priceListSchedulers.getPriceList': commercelayerSchemaEntry(
		'priceListSchedulers.getPriceList',
	),
	'priceListSchedulers.list': commercelayerSchemaEntry(
		'priceListSchedulers.list',
	),
	'priceListSchedulers.listEventStores': commercelayerSchemaEntry(
		'priceListSchedulers.listEventStores',
	),
	'priceListSchedulers.listEvents': commercelayerSchemaEntry(
		'priceListSchedulers.listEvents',
	),
	'priceListSchedulers.update': commercelayerSchemaEntry(
		'priceListSchedulers.update',
	),
	'priceLists.create': commercelayerSchemaEntry('priceLists.create'),
	'priceLists.delete': commercelayerSchemaEntry('priceLists.delete'),
	'priceLists.get': commercelayerSchemaEntry('priceLists.get'),
	'priceLists.list': commercelayerSchemaEntry('priceLists.list'),
	'priceLists.listAttachments': commercelayerSchemaEntry(
		'priceLists.listAttachments',
	),
	'priceLists.listEventStores': commercelayerSchemaEntry(
		'priceLists.listEventStores',
	),
	'priceLists.listPriceListSchedulers': commercelayerSchemaEntry(
		'priceLists.listPriceListSchedulers',
	),
	'priceLists.listPrices': commercelayerSchemaEntry('priceLists.listPrices'),
	'priceLists.update': commercelayerSchemaEntry('priceLists.update'),
	'priceTiers.get': commercelayerSchemaEntry('priceTiers.get'),
	'priceTiers.getPrice': commercelayerSchemaEntry('priceTiers.getPrice'),
	'priceTiers.list': commercelayerSchemaEntry('priceTiers.list'),
	'priceTiers.listAttachments': commercelayerSchemaEntry(
		'priceTiers.listAttachments',
	),
	'priceTiers.listEventStores': commercelayerSchemaEntry(
		'priceTiers.listEventStores',
	),
	'priceVolumeTiers.create': commercelayerSchemaEntry(
		'priceVolumeTiers.create',
	),
	'priceVolumeTiers.delete': commercelayerSchemaEntry(
		'priceVolumeTiers.delete',
	),
	'priceVolumeTiers.get': commercelayerSchemaEntry('priceVolumeTiers.get'),
	'priceVolumeTiers.getPrice': commercelayerSchemaEntry(
		'priceVolumeTiers.getPrice',
	),
	'priceVolumeTiers.list': commercelayerSchemaEntry('priceVolumeTiers.list'),
	'priceVolumeTiers.listAttachments': commercelayerSchemaEntry(
		'priceVolumeTiers.listAttachments',
	),
	'priceVolumeTiers.listEventStores': commercelayerSchemaEntry(
		'priceVolumeTiers.listEventStores',
	),
	'priceVolumeTiers.listEvents': commercelayerSchemaEntry(
		'priceVolumeTiers.listEvents',
	),
	'priceVolumeTiers.update': commercelayerSchemaEntry(
		'priceVolumeTiers.update',
	),
	'prices.create': commercelayerSchemaEntry('prices.create'),
	'prices.delete': commercelayerSchemaEntry('prices.delete'),
	'prices.get': commercelayerSchemaEntry('prices.get'),
	'prices.getJwtCustomer': commercelayerSchemaEntry('prices.getJwtCustomer'),
	'prices.getPriceList': commercelayerSchemaEntry('prices.getPriceList'),
	'prices.getSku': commercelayerSchemaEntry('prices.getSku'),
	'prices.list': commercelayerSchemaEntry('prices.list'),
	'prices.listAttachments': commercelayerSchemaEntry('prices.listAttachments'),
	'prices.listEventStores': commercelayerSchemaEntry('prices.listEventStores'),
	'prices.listJwtMarkets': commercelayerSchemaEntry('prices.listJwtMarkets'),
	'prices.listJwtStockLocations': commercelayerSchemaEntry(
		'prices.listJwtStockLocations',
	),
	'prices.listPriceFrequencyTiers': commercelayerSchemaEntry(
		'prices.listPriceFrequencyTiers',
	),
	'prices.listPriceTiers': commercelayerSchemaEntry('prices.listPriceTiers'),
	'prices.listPriceVolumeTiers': commercelayerSchemaEntry(
		'prices.listPriceVolumeTiers',
	),
	'prices.update': commercelayerSchemaEntry('prices.update'),
	'promotionRules.get': commercelayerSchemaEntry('promotionRules.get'),
	'promotionRules.list': commercelayerSchemaEntry('promotionRules.list'),
	'promotionRules.listEventStores': commercelayerSchemaEntry(
		'promotionRules.listEventStores',
	),
	'promotions.get': commercelayerSchemaEntry('promotions.get'),
	'promotions.getCouponCodesPromotionRule': commercelayerSchemaEntry(
		'promotions.getCouponCodesPromotionRule',
	),
	'promotions.getCustomPromotionRule': commercelayerSchemaEntry(
		'promotions.getCustomPromotionRule',
	),
	'promotions.getMarket': commercelayerSchemaEntry('promotions.getMarket'),
	'promotions.getOrderAmountPromotionRule': commercelayerSchemaEntry(
		'promotions.getOrderAmountPromotionRule',
	),
	'promotions.getSkuList': commercelayerSchemaEntry('promotions.getSkuList'),
	'promotions.getSkuListPromotionRule': commercelayerSchemaEntry(
		'promotions.getSkuListPromotionRule',
	),
	'promotions.list': commercelayerSchemaEntry('promotions.list'),
	'promotions.listAttachments': commercelayerSchemaEntry(
		'promotions.listAttachments',
	),
	'promotions.listCoupons': commercelayerSchemaEntry('promotions.listCoupons'),
	'promotions.listEventStores': commercelayerSchemaEntry(
		'promotions.listEventStores',
	),
	'promotions.listEvents': commercelayerSchemaEntry('promotions.listEvents'),
	'promotions.listTags': commercelayerSchemaEntry('promotions.listTags'),
	'recurringOrderCopies.create': commercelayerSchemaEntry(
		'recurringOrderCopies.create',
	),
	'recurringOrderCopies.delete': commercelayerSchemaEntry(
		'recurringOrderCopies.delete',
	),
	'recurringOrderCopies.get': commercelayerSchemaEntry(
		'recurringOrderCopies.get',
	),
	'recurringOrderCopies.getOrderSubscription': commercelayerSchemaEntry(
		'recurringOrderCopies.getOrderSubscription',
	),
	'recurringOrderCopies.getSourceOrder': commercelayerSchemaEntry(
		'recurringOrderCopies.getSourceOrder',
	),
	'recurringOrderCopies.getTargetOrder': commercelayerSchemaEntry(
		'recurringOrderCopies.getTargetOrder',
	),
	'recurringOrderCopies.list': commercelayerSchemaEntry(
		'recurringOrderCopies.list',
	),
	'recurringOrderCopies.listEventStores': commercelayerSchemaEntry(
		'recurringOrderCopies.listEventStores',
	),
	'recurringOrderCopies.listEvents': commercelayerSchemaEntry(
		'recurringOrderCopies.listEvents',
	),
	'recurringOrderCopies.update': commercelayerSchemaEntry(
		'recurringOrderCopies.update',
	),
	'refunds.get': commercelayerSchemaEntry('refunds.get'),
	'refunds.getOrder': commercelayerSchemaEntry('refunds.getOrder'),
	'refunds.getReferenceCapture': commercelayerSchemaEntry(
		'refunds.getReferenceCapture',
	),
	'refunds.getReturn': commercelayerSchemaEntry('refunds.getReturn'),
	'refunds.list': commercelayerSchemaEntry('refunds.list'),
	'refunds.listAttachments': commercelayerSchemaEntry(
		'refunds.listAttachments',
	),
	'refunds.listEventStores': commercelayerSchemaEntry(
		'refunds.listEventStores',
	),
	'refunds.listEvents': commercelayerSchemaEntry('refunds.listEvents'),
	'refunds.update': commercelayerSchemaEntry('refunds.update'),
	'reservedStocks.get': commercelayerSchemaEntry('reservedStocks.get'),
	'reservedStocks.getSku': commercelayerSchemaEntry('reservedStocks.getSku'),
	'reservedStocks.getStockItem': commercelayerSchemaEntry(
		'reservedStocks.getStockItem',
	),
	'reservedStocks.list': commercelayerSchemaEntry('reservedStocks.list'),
	'reservedStocks.listEventStores': commercelayerSchemaEntry(
		'reservedStocks.listEventStores',
	),
	'reservedStocks.listStockReservations': commercelayerSchemaEntry(
		'reservedStocks.listStockReservations',
	),
	'resourceErrors.get': commercelayerSchemaEntry('resourceErrors.get'),
	'resourceErrors.list': commercelayerSchemaEntry('resourceErrors.list'),
	'resourceErrors.listEventStores': commercelayerSchemaEntry(
		'resourceErrors.listEventStores',
	),
	'returnLineItems.create': commercelayerSchemaEntry('returnLineItems.create'),
	'returnLineItems.delete': commercelayerSchemaEntry('returnLineItems.delete'),
	'returnLineItems.get': commercelayerSchemaEntry('returnLineItems.get'),
	'returnLineItems.getLineItem': commercelayerSchemaEntry(
		'returnLineItems.getLineItem',
	),
	'returnLineItems.getReturn': commercelayerSchemaEntry(
		'returnLineItems.getReturn',
	),
	'returnLineItems.list': commercelayerSchemaEntry('returnLineItems.list'),
	'returnLineItems.listEventStores': commercelayerSchemaEntry(
		'returnLineItems.listEventStores',
	),
	'returnLineItems.update': commercelayerSchemaEntry('returnLineItems.update'),
	'returns.create': commercelayerSchemaEntry('returns.create'),
	'returns.delete': commercelayerSchemaEntry('returns.delete'),
	'returns.get': commercelayerSchemaEntry('returns.get'),
	'returns.getCustomer': commercelayerSchemaEntry('returns.getCustomer'),
	'returns.getDestinationAddress': commercelayerSchemaEntry(
		'returns.getDestinationAddress',
	),
	'returns.getOrder': commercelayerSchemaEntry('returns.getOrder'),
	'returns.getOriginAddress': commercelayerSchemaEntry(
		'returns.getOriginAddress',
	),
	'returns.getStockLocation': commercelayerSchemaEntry(
		'returns.getStockLocation',
	),
	'returns.list': commercelayerSchemaEntry('returns.list'),
	'returns.listAttachments': commercelayerSchemaEntry(
		'returns.listAttachments',
	),
	'returns.listEventStores': commercelayerSchemaEntry(
		'returns.listEventStores',
	),
	'returns.listEvents': commercelayerSchemaEntry('returns.listEvents'),
	'returns.listPaymentRefunds': commercelayerSchemaEntry(
		'returns.listPaymentRefunds',
	),
	'returns.listResourceErrors': commercelayerSchemaEntry(
		'returns.listResourceErrors',
	),
	'returns.listReturnLineItems': commercelayerSchemaEntry(
		'returns.listReturnLineItems',
	),
	'returns.listTags': commercelayerSchemaEntry('returns.listTags'),
	'returns.update': commercelayerSchemaEntry('returns.update'),
	'satispayGateways.create': commercelayerSchemaEntry(
		'satispayGateways.create',
	),
	'satispayGateways.delete': commercelayerSchemaEntry(
		'satispayGateways.delete',
	),
	'satispayGateways.get': commercelayerSchemaEntry('satispayGateways.get'),
	'satispayGateways.list': commercelayerSchemaEntry('satispayGateways.list'),
	'satispayGateways.listEventStores': commercelayerSchemaEntry(
		'satispayGateways.listEventStores',
	),
	'satispayGateways.update': commercelayerSchemaEntry(
		'satispayGateways.update',
	),
	'satispayPayments.create': commercelayerSchemaEntry(
		'satispayPayments.create',
	),
	'satispayPayments.delete': commercelayerSchemaEntry(
		'satispayPayments.delete',
	),
	'satispayPayments.get': commercelayerSchemaEntry('satispayPayments.get'),
	'satispayPayments.getOrder': commercelayerSchemaEntry(
		'satispayPayments.getOrder',
	),
	'satispayPayments.list': commercelayerSchemaEntry('satispayPayments.list'),
	'satispayPayments.listEventStores': commercelayerSchemaEntry(
		'satispayPayments.listEventStores',
	),
	'satispayPayments.update': commercelayerSchemaEntry(
		'satispayPayments.update',
	),
	'shipmentLineItems.get': commercelayerSchemaEntry('shipmentLineItems.get'),
	'shipmentLineItems.getLineItem': commercelayerSchemaEntry(
		'shipmentLineItems.getLineItem',
	),
	'shipmentLineItems.getShipment': commercelayerSchemaEntry(
		'shipmentLineItems.getShipment',
	),
	'shipmentLineItems.getSku': commercelayerSchemaEntry(
		'shipmentLineItems.getSku',
	),
	'shipmentLineItems.getStockItem': commercelayerSchemaEntry(
		'shipmentLineItems.getStockItem',
	),
	'shipmentLineItems.getStockReservation': commercelayerSchemaEntry(
		'shipmentLineItems.getStockReservation',
	),
	'shipmentLineItems.list': commercelayerSchemaEntry('shipmentLineItems.list'),
	'shipmentLineItems.listEventStores': commercelayerSchemaEntry(
		'shipmentLineItems.listEventStores',
	),
	'shipments.create': commercelayerSchemaEntry('shipments.create'),
	'shipments.delete': commercelayerSchemaEntry('shipments.delete'),
	'shipments.get': commercelayerSchemaEntry('shipments.get'),
	'shipments.getDeliveryLeadTime': commercelayerSchemaEntry(
		'shipments.getDeliveryLeadTime',
	),
	'shipments.getInventoryStockLocation': commercelayerSchemaEntry(
		'shipments.getInventoryStockLocation',
	),
	'shipments.getOrder': commercelayerSchemaEntry('shipments.getOrder'),
	'shipments.getOriginAddress': commercelayerSchemaEntry(
		'shipments.getOriginAddress',
	),
	'shipments.getPickup': commercelayerSchemaEntry('shipments.getPickup'),
	'shipments.getShippingAddress': commercelayerSchemaEntry(
		'shipments.getShippingAddress',
	),
	'shipments.getShippingCategory': commercelayerSchemaEntry(
		'shipments.getShippingCategory',
	),
	'shipments.getShippingMethod': commercelayerSchemaEntry(
		'shipments.getShippingMethod',
	),
	'shipments.getStockLocation': commercelayerSchemaEntry(
		'shipments.getStockLocation',
	),
	'shipments.list': commercelayerSchemaEntry('shipments.list'),
	'shipments.listAttachments': commercelayerSchemaEntry(
		'shipments.listAttachments',
	),
	'shipments.listAvailableShippingMethods': commercelayerSchemaEntry(
		'shipments.listAvailableShippingMethods',
	),
	'shipments.listCarrierAccounts': commercelayerSchemaEntry(
		'shipments.listCarrierAccounts',
	),
	'shipments.listEventStores': commercelayerSchemaEntry(
		'shipments.listEventStores',
	),
	'shipments.listEvents': commercelayerSchemaEntry('shipments.listEvents'),
	'shipments.listLineItems': commercelayerSchemaEntry(
		'shipments.listLineItems',
	),
	'shipments.listParcels': commercelayerSchemaEntry('shipments.listParcels'),
	'shipments.listStockLineItems': commercelayerSchemaEntry(
		'shipments.listStockLineItems',
	),
	'shipments.listStockTransfers': commercelayerSchemaEntry(
		'shipments.listStockTransfers',
	),
	'shipments.listTags': commercelayerSchemaEntry('shipments.listTags'),
	'shipments.update': commercelayerSchemaEntry('shipments.update'),
	'shippingCategories.create': commercelayerSchemaEntry(
		'shippingCategories.create',
	),
	'shippingCategories.delete': commercelayerSchemaEntry(
		'shippingCategories.delete',
	),
	'shippingCategories.get': commercelayerSchemaEntry('shippingCategories.get'),
	'shippingCategories.list': commercelayerSchemaEntry(
		'shippingCategories.list',
	),
	'shippingCategories.listAttachments': commercelayerSchemaEntry(
		'shippingCategories.listAttachments',
	),
	'shippingCategories.listEventStores': commercelayerSchemaEntry(
		'shippingCategories.listEventStores',
	),
	'shippingCategories.listSkus': commercelayerSchemaEntry(
		'shippingCategories.listSkus',
	),
	'shippingCategories.update': commercelayerSchemaEntry(
		'shippingCategories.update',
	),
	'shippingMethodTiers.get': commercelayerSchemaEntry(
		'shippingMethodTiers.get',
	),
	'shippingMethodTiers.getShippingMethod': commercelayerSchemaEntry(
		'shippingMethodTiers.getShippingMethod',
	),
	'shippingMethodTiers.list': commercelayerSchemaEntry(
		'shippingMethodTiers.list',
	),
	'shippingMethodTiers.listAttachments': commercelayerSchemaEntry(
		'shippingMethodTiers.listAttachments',
	),
	'shippingMethodTiers.listEventStores': commercelayerSchemaEntry(
		'shippingMethodTiers.listEventStores',
	),
	'shippingMethods.create': commercelayerSchemaEntry('shippingMethods.create'),
	'shippingMethods.delete': commercelayerSchemaEntry('shippingMethods.delete'),
	'shippingMethods.get': commercelayerSchemaEntry('shippingMethods.get'),
	'shippingMethods.getDeliveryLeadTimeForShipment': commercelayerSchemaEntry(
		'shippingMethods.getDeliveryLeadTimeForShipment',
	),
	'shippingMethods.getMarket': commercelayerSchemaEntry(
		'shippingMethods.getMarket',
	),
	'shippingMethods.getShippingCategory': commercelayerSchemaEntry(
		'shippingMethods.getShippingCategory',
	),
	'shippingMethods.getShippingZone': commercelayerSchemaEntry(
		'shippingMethods.getShippingZone',
	),
	'shippingMethods.getStockLocation': commercelayerSchemaEntry(
		'shippingMethods.getStockLocation',
	),
	'shippingMethods.list': commercelayerSchemaEntry('shippingMethods.list'),
	'shippingMethods.listAttachments': commercelayerSchemaEntry(
		'shippingMethods.listAttachments',
	),
	'shippingMethods.listEventStores': commercelayerSchemaEntry(
		'shippingMethods.listEventStores',
	),
	'shippingMethods.listEvents': commercelayerSchemaEntry(
		'shippingMethods.listEvents',
	),
	'shippingMethods.listNotifications': commercelayerSchemaEntry(
		'shippingMethods.listNotifications',
	),
	'shippingMethods.listShippingMethodTiers': commercelayerSchemaEntry(
		'shippingMethods.listShippingMethodTiers',
	),
	'shippingMethods.listShippingWeightTiers': commercelayerSchemaEntry(
		'shippingMethods.listShippingWeightTiers',
	),
	'shippingMethods.listTags': commercelayerSchemaEntry(
		'shippingMethods.listTags',
	),
	'shippingMethods.update': commercelayerSchemaEntry('shippingMethods.update'),
	'shippingWeightTiers.create': commercelayerSchemaEntry(
		'shippingWeightTiers.create',
	),
	'shippingWeightTiers.delete': commercelayerSchemaEntry(
		'shippingWeightTiers.delete',
	),
	'shippingWeightTiers.get': commercelayerSchemaEntry(
		'shippingWeightTiers.get',
	),
	'shippingWeightTiers.getShippingMethod': commercelayerSchemaEntry(
		'shippingWeightTiers.getShippingMethod',
	),
	'shippingWeightTiers.list': commercelayerSchemaEntry(
		'shippingWeightTiers.list',
	),
	'shippingWeightTiers.listAttachments': commercelayerSchemaEntry(
		'shippingWeightTiers.listAttachments',
	),
	'shippingWeightTiers.listEventStores': commercelayerSchemaEntry(
		'shippingWeightTiers.listEventStores',
	),
	'shippingWeightTiers.listEvents': commercelayerSchemaEntry(
		'shippingWeightTiers.listEvents',
	),
	'shippingWeightTiers.update': commercelayerSchemaEntry(
		'shippingWeightTiers.update',
	),
	'shippingZones.create': commercelayerSchemaEntry('shippingZones.create'),
	'shippingZones.delete': commercelayerSchemaEntry('shippingZones.delete'),
	'shippingZones.get': commercelayerSchemaEntry('shippingZones.get'),
	'shippingZones.list': commercelayerSchemaEntry('shippingZones.list'),
	'shippingZones.listAttachments': commercelayerSchemaEntry(
		'shippingZones.listAttachments',
	),
	'shippingZones.listEventStores': commercelayerSchemaEntry(
		'shippingZones.listEventStores',
	),
	'shippingZones.update': commercelayerSchemaEntry('shippingZones.update'),
	'skuListItems.create': commercelayerSchemaEntry('skuListItems.create'),
	'skuListItems.delete': commercelayerSchemaEntry('skuListItems.delete'),
	'skuListItems.get': commercelayerSchemaEntry('skuListItems.get'),
	'skuListItems.getSku': commercelayerSchemaEntry('skuListItems.getSku'),
	'skuListItems.getSkuList': commercelayerSchemaEntry(
		'skuListItems.getSkuList',
	),
	'skuListItems.list': commercelayerSchemaEntry('skuListItems.list'),
	'skuListItems.listEventStores': commercelayerSchemaEntry(
		'skuListItems.listEventStores',
	),
	'skuListItems.update': commercelayerSchemaEntry('skuListItems.update'),
	'skuListPromotionRules.create': commercelayerSchemaEntry(
		'skuListPromotionRules.create',
	),
	'skuListPromotionRules.delete': commercelayerSchemaEntry(
		'skuListPromotionRules.delete',
	),
	'skuListPromotionRules.get': commercelayerSchemaEntry(
		'skuListPromotionRules.get',
	),
	'skuListPromotionRules.getSkuList': commercelayerSchemaEntry(
		'skuListPromotionRules.getSkuList',
	),
	'skuListPromotionRules.list': commercelayerSchemaEntry(
		'skuListPromotionRules.list',
	),
	'skuListPromotionRules.listEventStores': commercelayerSchemaEntry(
		'skuListPromotionRules.listEventStores',
	),
	'skuListPromotionRules.listSkus': commercelayerSchemaEntry(
		'skuListPromotionRules.listSkus',
	),
	'skuListPromotionRules.update': commercelayerSchemaEntry(
		'skuListPromotionRules.update',
	),
	'skuLists.create': commercelayerSchemaEntry('skuLists.create'),
	'skuLists.delete': commercelayerSchemaEntry('skuLists.delete'),
	'skuLists.get': commercelayerSchemaEntry('skuLists.get'),
	'skuLists.getCustomer': commercelayerSchemaEntry('skuLists.getCustomer'),
	'skuLists.list': commercelayerSchemaEntry('skuLists.list'),
	'skuLists.listAttachments': commercelayerSchemaEntry(
		'skuLists.listAttachments',
	),
	'skuLists.listBundles': commercelayerSchemaEntry('skuLists.listBundles'),
	'skuLists.listEventStores': commercelayerSchemaEntry(
		'skuLists.listEventStores',
	),
	'skuLists.listLinks': commercelayerSchemaEntry('skuLists.listLinks'),
	'skuLists.listSkuListItems': commercelayerSchemaEntry(
		'skuLists.listSkuListItems',
	),
	'skuLists.listSkus': commercelayerSchemaEntry('skuLists.listSkus'),
	'skuLists.update': commercelayerSchemaEntry('skuLists.update'),
	'skuOptions.create': commercelayerSchemaEntry('skuOptions.create'),
	'skuOptions.delete': commercelayerSchemaEntry('skuOptions.delete'),
	'skuOptions.get': commercelayerSchemaEntry('skuOptions.get'),
	'skuOptions.getMarket': commercelayerSchemaEntry('skuOptions.getMarket'),
	'skuOptions.list': commercelayerSchemaEntry('skuOptions.list'),
	'skuOptions.listAttachments': commercelayerSchemaEntry(
		'skuOptions.listAttachments',
	),
	'skuOptions.listEventStores': commercelayerSchemaEntry(
		'skuOptions.listEventStores',
	),
	'skuOptions.listEvents': commercelayerSchemaEntry('skuOptions.listEvents'),
	'skuOptions.listTags': commercelayerSchemaEntry('skuOptions.listTags'),
	'skuOptions.update': commercelayerSchemaEntry('skuOptions.update'),
	'skus.create': commercelayerSchemaEntry('skus.create'),
	'skus.delete': commercelayerSchemaEntry('skus.delete'),
	'skus.get': commercelayerSchemaEntry('skus.get'),
	'skus.getJwtCustomer': commercelayerSchemaEntry('skus.getJwtCustomer'),
	'skus.getShippingCategory': commercelayerSchemaEntry(
		'skus.getShippingCategory',
	),
	'skus.list': commercelayerSchemaEntry('skus.list'),
	'skus.listAttachments': commercelayerSchemaEntry('skus.listAttachments'),
	'skus.listDeliveryLeadTimes': commercelayerSchemaEntry(
		'skus.listDeliveryLeadTimes',
	),
	'skus.listEventStores': commercelayerSchemaEntry('skus.listEventStores'),
	'skus.listEvents': commercelayerSchemaEntry('skus.listEvents'),
	'skus.listJwtMarkets': commercelayerSchemaEntry('skus.listJwtMarkets'),
	'skus.listJwtStockLocations': commercelayerSchemaEntry(
		'skus.listJwtStockLocations',
	),
	'skus.listLinks': commercelayerSchemaEntry('skus.listLinks'),
	'skus.listPrices': commercelayerSchemaEntry('skus.listPrices'),
	'skus.listSkuListItems': commercelayerSchemaEntry('skus.listSkuListItems'),
	'skus.listSkuLists': commercelayerSchemaEntry('skus.listSkuLists'),
	'skus.listSkuOptions': commercelayerSchemaEntry('skus.listSkuOptions'),
	'skus.listStockItems': commercelayerSchemaEntry('skus.listStockItems'),
	'skus.listStockReservations': commercelayerSchemaEntry(
		'skus.listStockReservations',
	),
	'skus.listTags': commercelayerSchemaEntry('skus.listTags'),
	'skus.update': commercelayerSchemaEntry('skus.update'),
	'stockItems.create': commercelayerSchemaEntry('stockItems.create'),
	'stockItems.delete': commercelayerSchemaEntry('stockItems.delete'),
	'stockItems.get': commercelayerSchemaEntry('stockItems.get'),
	'stockItems.getReservedStock': commercelayerSchemaEntry(
		'stockItems.getReservedStock',
	),
	'stockItems.getSku': commercelayerSchemaEntry('stockItems.getSku'),
	'stockItems.getStockLocation': commercelayerSchemaEntry(
		'stockItems.getStockLocation',
	),
	'stockItems.list': commercelayerSchemaEntry('stockItems.list'),
	'stockItems.listAttachments': commercelayerSchemaEntry(
		'stockItems.listAttachments',
	),
	'stockItems.listEventStores': commercelayerSchemaEntry(
		'stockItems.listEventStores',
	),
	'stockItems.listStockReservations': commercelayerSchemaEntry(
		'stockItems.listStockReservations',
	),
	'stockItems.update': commercelayerSchemaEntry('stockItems.update'),
	'stockLineItems.create': commercelayerSchemaEntry('stockLineItems.create'),
	'stockLineItems.delete': commercelayerSchemaEntry('stockLineItems.delete'),
	'stockLineItems.get': commercelayerSchemaEntry('stockLineItems.get'),
	'stockLineItems.getLineItem': commercelayerSchemaEntry(
		'stockLineItems.getLineItem',
	),
	'stockLineItems.getShipment': commercelayerSchemaEntry(
		'stockLineItems.getShipment',
	),
	'stockLineItems.getSku': commercelayerSchemaEntry('stockLineItems.getSku'),
	'stockLineItems.getStockItem': commercelayerSchemaEntry(
		'stockLineItems.getStockItem',
	),
	'stockLineItems.getStockReservation': commercelayerSchemaEntry(
		'stockLineItems.getStockReservation',
	),
	'stockLineItems.list': commercelayerSchemaEntry('stockLineItems.list'),
	'stockLineItems.listEventStores': commercelayerSchemaEntry(
		'stockLineItems.listEventStores',
	),
	'stockLineItems.update': commercelayerSchemaEntry('stockLineItems.update'),
	'stockLocations.create': commercelayerSchemaEntry('stockLocations.create'),
	'stockLocations.delete': commercelayerSchemaEntry('stockLocations.delete'),
	'stockLocations.get': commercelayerSchemaEntry('stockLocations.get'),
	'stockLocations.getAddress': commercelayerSchemaEntry(
		'stockLocations.getAddress',
	),
	'stockLocations.list': commercelayerSchemaEntry('stockLocations.list'),
	'stockLocations.listAttachments': commercelayerSchemaEntry(
		'stockLocations.listAttachments',
	),
	'stockLocations.listEventStores': commercelayerSchemaEntry(
		'stockLocations.listEventStores',
	),
	'stockLocations.listInventoryReturnLocations': commercelayerSchemaEntry(
		'stockLocations.listInventoryReturnLocations',
	),
	'stockLocations.listInventoryStockLocations': commercelayerSchemaEntry(
		'stockLocations.listInventoryStockLocations',
	),
	'stockLocations.listStockItems': commercelayerSchemaEntry(
		'stockLocations.listStockItems',
	),
	'stockLocations.listStockTransfers': commercelayerSchemaEntry(
		'stockLocations.listStockTransfers',
	),
	'stockLocations.listStores': commercelayerSchemaEntry(
		'stockLocations.listStores',
	),
	'stockLocations.update': commercelayerSchemaEntry('stockLocations.update'),
	'stockReservations.create': commercelayerSchemaEntry(
		'stockReservations.create',
	),
	'stockReservations.delete': commercelayerSchemaEntry(
		'stockReservations.delete',
	),
	'stockReservations.get': commercelayerSchemaEntry('stockReservations.get'),
	'stockReservations.getLineItem': commercelayerSchemaEntry(
		'stockReservations.getLineItem',
	),
	'stockReservations.getOrder': commercelayerSchemaEntry(
		'stockReservations.getOrder',
	),
	'stockReservations.getReservedStock': commercelayerSchemaEntry(
		'stockReservations.getReservedStock',
	),
	'stockReservations.getSku': commercelayerSchemaEntry(
		'stockReservations.getSku',
	),
	'stockReservations.getStockItem': commercelayerSchemaEntry(
		'stockReservations.getStockItem',
	),
	'stockReservations.getStockLineItem': commercelayerSchemaEntry(
		'stockReservations.getStockLineItem',
	),
	'stockReservations.getStockTransfer': commercelayerSchemaEntry(
		'stockReservations.getStockTransfer',
	),
	'stockReservations.list': commercelayerSchemaEntry('stockReservations.list'),
	'stockReservations.listEventStores': commercelayerSchemaEntry(
		'stockReservations.listEventStores',
	),
	'stockReservations.update': commercelayerSchemaEntry(
		'stockReservations.update',
	),
	'stockTransfers.create': commercelayerSchemaEntry('stockTransfers.create'),
	'stockTransfers.delete': commercelayerSchemaEntry('stockTransfers.delete'),
	'stockTransfers.get': commercelayerSchemaEntry('stockTransfers.get'),
	'stockTransfers.getDestinationStockLocation': commercelayerSchemaEntry(
		'stockTransfers.getDestinationStockLocation',
	),
	'stockTransfers.getLineItem': commercelayerSchemaEntry(
		'stockTransfers.getLineItem',
	),
	'stockTransfers.getOriginStockLocation': commercelayerSchemaEntry(
		'stockTransfers.getOriginStockLocation',
	),
	'stockTransfers.getShipment': commercelayerSchemaEntry(
		'stockTransfers.getShipment',
	),
	'stockTransfers.getSku': commercelayerSchemaEntry('stockTransfers.getSku'),
	'stockTransfers.getStockReservation': commercelayerSchemaEntry(
		'stockTransfers.getStockReservation',
	),
	'stockTransfers.list': commercelayerSchemaEntry('stockTransfers.list'),
	'stockTransfers.listAttachments': commercelayerSchemaEntry(
		'stockTransfers.listAttachments',
	),
	'stockTransfers.listEventStores': commercelayerSchemaEntry(
		'stockTransfers.listEventStores',
	),
	'stockTransfers.listEvents': commercelayerSchemaEntry(
		'stockTransfers.listEvents',
	),
	'stockTransfers.update': commercelayerSchemaEntry('stockTransfers.update'),
	'stores.create': commercelayerSchemaEntry('stores.create'),
	'stores.delete': commercelayerSchemaEntry('stores.delete'),
	'stores.get': commercelayerSchemaEntry('stores.get'),
	'stores.getMarket': commercelayerSchemaEntry('stores.getMarket'),
	'stores.getMerchant': commercelayerSchemaEntry('stores.getMerchant'),
	'stores.getStockLocation': commercelayerSchemaEntry(
		'stores.getStockLocation',
	),
	'stores.list': commercelayerSchemaEntry('stores.list'),
	'stores.listEventStores': commercelayerSchemaEntry('stores.listEventStores'),
	'stores.listEvents': commercelayerSchemaEntry('stores.listEvents'),
	'stores.listOrders': commercelayerSchemaEntry('stores.listOrders'),
	'stores.update': commercelayerSchemaEntry('stores.update'),
	'stripeGateways.create': commercelayerSchemaEntry('stripeGateways.create'),
	'stripeGateways.delete': commercelayerSchemaEntry('stripeGateways.delete'),
	'stripeGateways.get': commercelayerSchemaEntry('stripeGateways.get'),
	'stripeGateways.list': commercelayerSchemaEntry('stripeGateways.list'),
	'stripeGateways.listEventStores': commercelayerSchemaEntry(
		'stripeGateways.listEventStores',
	),
	'stripeGateways.update': commercelayerSchemaEntry('stripeGateways.update'),
	'stripePayments.create': commercelayerSchemaEntry('stripePayments.create'),
	'stripePayments.delete': commercelayerSchemaEntry('stripePayments.delete'),
	'stripePayments.get': commercelayerSchemaEntry('stripePayments.get'),
	'stripePayments.getOrder': commercelayerSchemaEntry(
		'stripePayments.getOrder',
	),
	'stripePayments.list': commercelayerSchemaEntry('stripePayments.list'),
	'stripePayments.listEventStores': commercelayerSchemaEntry(
		'stripePayments.listEventStores',
	),
	'stripePayments.update': commercelayerSchemaEntry('stripePayments.update'),
	'stripeTaxAccounts.create': commercelayerSchemaEntry(
		'stripeTaxAccounts.create',
	),
	'stripeTaxAccounts.delete': commercelayerSchemaEntry(
		'stripeTaxAccounts.delete',
	),
	'stripeTaxAccounts.get': commercelayerSchemaEntry('stripeTaxAccounts.get'),
	'stripeTaxAccounts.list': commercelayerSchemaEntry('stripeTaxAccounts.list'),
	'stripeTaxAccounts.listAttachments': commercelayerSchemaEntry(
		'stripeTaxAccounts.listAttachments',
	),
	'stripeTaxAccounts.listEventStores': commercelayerSchemaEntry(
		'stripeTaxAccounts.listEventStores',
	),
	'stripeTaxAccounts.listEvents': commercelayerSchemaEntry(
		'stripeTaxAccounts.listEvents',
	),
	'stripeTaxAccounts.listMarkets': commercelayerSchemaEntry(
		'stripeTaxAccounts.listMarkets',
	),
	'stripeTaxAccounts.listTaxCategories': commercelayerSchemaEntry(
		'stripeTaxAccounts.listTaxCategories',
	),
	'stripeTaxAccounts.update': commercelayerSchemaEntry(
		'stripeTaxAccounts.update',
	),
	'subscriptionModels.create': commercelayerSchemaEntry(
		'subscriptionModels.create',
	),
	'subscriptionModels.delete': commercelayerSchemaEntry(
		'subscriptionModels.delete',
	),
	'subscriptionModels.get': commercelayerSchemaEntry('subscriptionModels.get'),
	'subscriptionModels.list': commercelayerSchemaEntry(
		'subscriptionModels.list',
	),
	'subscriptionModels.listAttachments': commercelayerSchemaEntry(
		'subscriptionModels.listAttachments',
	),
	'subscriptionModels.listEventStores': commercelayerSchemaEntry(
		'subscriptionModels.listEventStores',
	),
	'subscriptionModels.listMarkets': commercelayerSchemaEntry(
		'subscriptionModels.listMarkets',
	),
	'subscriptionModels.listOrderSubscriptions': commercelayerSchemaEntry(
		'subscriptionModels.listOrderSubscriptions',
	),
	'subscriptionModels.update': commercelayerSchemaEntry(
		'subscriptionModels.update',
	),
	'tags.create': commercelayerSchemaEntry('tags.create'),
	'tags.delete': commercelayerSchemaEntry('tags.delete'),
	'tags.get': commercelayerSchemaEntry('tags.get'),
	'tags.list': commercelayerSchemaEntry('tags.list'),
	'tags.listEventStores': commercelayerSchemaEntry('tags.listEventStores'),
	'tags.update': commercelayerSchemaEntry('tags.update'),
	'talonOneAccounts.create': commercelayerSchemaEntry(
		'talonOneAccounts.create',
	),
	'talonOneAccounts.delete': commercelayerSchemaEntry(
		'talonOneAccounts.delete',
	),
	'talonOneAccounts.get': commercelayerSchemaEntry('talonOneAccounts.get'),
	'talonOneAccounts.list': commercelayerSchemaEntry('talonOneAccounts.list'),
	'talonOneAccounts.listAttachments': commercelayerSchemaEntry(
		'talonOneAccounts.listAttachments',
	),
	'talonOneAccounts.listDiscountEngineItems': commercelayerSchemaEntry(
		'talonOneAccounts.listDiscountEngineItems',
	),
	'talonOneAccounts.listEventStores': commercelayerSchemaEntry(
		'talonOneAccounts.listEventStores',
	),
	'talonOneAccounts.listMarkets': commercelayerSchemaEntry(
		'talonOneAccounts.listMarkets',
	),
	'talonOneAccounts.update': commercelayerSchemaEntry(
		'talonOneAccounts.update',
	),
	'taxCalculators.get': commercelayerSchemaEntry('taxCalculators.get'),
	'taxCalculators.list': commercelayerSchemaEntry('taxCalculators.list'),
	'taxCalculators.listAttachments': commercelayerSchemaEntry(
		'taxCalculators.listAttachments',
	),
	'taxCalculators.listEventStores': commercelayerSchemaEntry(
		'taxCalculators.listEventStores',
	),
	'taxCalculators.listEvents': commercelayerSchemaEntry(
		'taxCalculators.listEvents',
	),
	'taxCalculators.listMarkets': commercelayerSchemaEntry(
		'taxCalculators.listMarkets',
	),
	'taxCategories.create': commercelayerSchemaEntry('taxCategories.create'),
	'taxCategories.delete': commercelayerSchemaEntry('taxCategories.delete'),
	'taxCategories.get': commercelayerSchemaEntry('taxCategories.get'),
	'taxCategories.getSku': commercelayerSchemaEntry('taxCategories.getSku'),
	'taxCategories.list': commercelayerSchemaEntry('taxCategories.list'),
	'taxCategories.listAttachments': commercelayerSchemaEntry(
		'taxCategories.listAttachments',
	),
	'taxCategories.listEventStores': commercelayerSchemaEntry(
		'taxCategories.listEventStores',
	),
	'taxCategories.update': commercelayerSchemaEntry('taxCategories.update'),
	'taxRules.create': commercelayerSchemaEntry('taxRules.create'),
	'taxRules.delete': commercelayerSchemaEntry('taxRules.delete'),
	'taxRules.get': commercelayerSchemaEntry('taxRules.get'),
	'taxRules.getManualTaxCalculator': commercelayerSchemaEntry(
		'taxRules.getManualTaxCalculator',
	),
	'taxRules.list': commercelayerSchemaEntry('taxRules.list'),
	'taxRules.listEventStores': commercelayerSchemaEntry(
		'taxRules.listEventStores',
	),
	'taxRules.update': commercelayerSchemaEntry('taxRules.update'),
	'taxjarAccounts.create': commercelayerSchemaEntry('taxjarAccounts.create'),
	'taxjarAccounts.delete': commercelayerSchemaEntry('taxjarAccounts.delete'),
	'taxjarAccounts.get': commercelayerSchemaEntry('taxjarAccounts.get'),
	'taxjarAccounts.list': commercelayerSchemaEntry('taxjarAccounts.list'),
	'taxjarAccounts.listAttachments': commercelayerSchemaEntry(
		'taxjarAccounts.listAttachments',
	),
	'taxjarAccounts.listEventStores': commercelayerSchemaEntry(
		'taxjarAccounts.listEventStores',
	),
	'taxjarAccounts.listEvents': commercelayerSchemaEntry(
		'taxjarAccounts.listEvents',
	),
	'taxjarAccounts.listMarkets': commercelayerSchemaEntry(
		'taxjarAccounts.listMarkets',
	),
	'taxjarAccounts.listTaxCategories': commercelayerSchemaEntry(
		'taxjarAccounts.listTaxCategories',
	),
	'taxjarAccounts.update': commercelayerSchemaEntry('taxjarAccounts.update'),
	'transactions.get': commercelayerSchemaEntry('transactions.get'),
	'transactions.getOrder': commercelayerSchemaEntry('transactions.getOrder'),
	'transactions.list': commercelayerSchemaEntry('transactions.list'),
	'transactions.listAttachments': commercelayerSchemaEntry(
		'transactions.listAttachments',
	),
	'transactions.listEventStores': commercelayerSchemaEntry(
		'transactions.listEventStores',
	),
	'transactions.listEvents': commercelayerSchemaEntry(
		'transactions.listEvents',
	),
	'vertexAccounts.create': commercelayerSchemaEntry('vertexAccounts.create'),
	'vertexAccounts.delete': commercelayerSchemaEntry('vertexAccounts.delete'),
	'vertexAccounts.get': commercelayerSchemaEntry('vertexAccounts.get'),
	'vertexAccounts.list': commercelayerSchemaEntry('vertexAccounts.list'),
	'vertexAccounts.listAttachments': commercelayerSchemaEntry(
		'vertexAccounts.listAttachments',
	),
	'vertexAccounts.listEventStores': commercelayerSchemaEntry(
		'vertexAccounts.listEventStores',
	),
	'vertexAccounts.listEvents': commercelayerSchemaEntry(
		'vertexAccounts.listEvents',
	),
	'vertexAccounts.listMarkets': commercelayerSchemaEntry(
		'vertexAccounts.listMarkets',
	),
	'vertexAccounts.update': commercelayerSchemaEntry('vertexAccounts.update'),
	'voids.get': commercelayerSchemaEntry('voids.get'),
	'voids.getOrder': commercelayerSchemaEntry('voids.getOrder'),
	'voids.getReferenceAuthorization': commercelayerSchemaEntry(
		'voids.getReferenceAuthorization',
	),
	'voids.list': commercelayerSchemaEntry('voids.list'),
	'voids.listAttachments': commercelayerSchemaEntry('voids.listAttachments'),
	'voids.listEventStores': commercelayerSchemaEntry('voids.listEventStores'),
	'voids.listEvents': commercelayerSchemaEntry('voids.listEvents'),
	'voids.update': commercelayerSchemaEntry('voids.update'),
	'webhooks.create': commercelayerSchemaEntry('webhooks.create'),
	'webhooks.delete': commercelayerSchemaEntry('webhooks.delete'),
	'webhooks.get': commercelayerSchemaEntry('webhooks.get'),
	'webhooks.list': commercelayerSchemaEntry('webhooks.list'),
	'webhooks.listEventStores': commercelayerSchemaEntry(
		'webhooks.listEventStores',
	),
	'webhooks.listLastEventCallbacks': commercelayerSchemaEntry(
		'webhooks.listLastEventCallbacks',
	),
	'webhooks.update': commercelayerSchemaEntry('webhooks.update'),
	'wireTransfers.create': commercelayerSchemaEntry('wireTransfers.create'),
	'wireTransfers.delete': commercelayerSchemaEntry('wireTransfers.delete'),
	'wireTransfers.get': commercelayerSchemaEntry('wireTransfers.get'),
	'wireTransfers.getOrder': commercelayerSchemaEntry('wireTransfers.getOrder'),
	'wireTransfers.list': commercelayerSchemaEntry('wireTransfers.list'),
	'wireTransfers.listEventStores': commercelayerSchemaEntry(
		'wireTransfers.listEventStores',
	),
	'wireTransfers.update': commercelayerSchemaEntry('wireTransfers.update'),
} satisfies RequiredPluginEndpointSchemas<typeof commercelayerEndpointsNested>;

export const commercelayerEndpointMeta = {
	'addresses.create': {
		riskLevel: 'write',
		description:
			'Create an address. Attributes: business, first_name, last_name, company, line_1 (required), line_2, city (required), zip_code, state_code, country_code (required), phone (required), email, notes, lat, lng, billing_info, reference, reference_origin and 1 more. Relationships: geocoder, tags.',
	},
	'addresses.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an address: Commerce Layer removes it for good (there is no undo).',
	},
	'addresses.get': {
		riskLevel: 'read',
		description:
			'Retrieve an address. Returns business, first_name, last_name, company, full_name, line_1, line_2, city, zip_code, state_code, country_code, phone, full_address, name and 10 more; include any of geocoder, events, tags, event_stores.',
	},
	'addresses.getGeocoder': {
		riskLevel: 'read',
		description:
			'Retrieve the geocoder associated to the address. The geocoder of an address, as one geocoder record (include and fields as geocoders.get takes them).',
	},
	'addresses.list': {
		riskLevel: 'read',
		description:
			'List all addresses. Each address has business, first_name, last_name, company, full_name, line_1, line_2, city, zip_code, state_code, country_code, phone, full_address, name and 10 more. Relationships to include: geocoder, events, tags, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'addresses.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the address. The event stores of an address, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'addresses.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the address. The events of an address, as event records: page, filter and sort them as events.list does.',
	},
	'addresses.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the address. The tags of an address, as tag records: page, filter and sort them as tags.list does.',
	},
	'addresses.update': {
		riskLevel: 'write',
		description:
			'Update an address. Attributes: business, first_name, last_name, company, line_1, line_2, city, zip_code, state_code, country_code, phone, email, notes, lat, lng, billing_info, reference, reference_origin and 1 more. Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: geocoder, tags.',
	},
	'adjustments.create': {
		riskLevel: 'destructive',
		description:
			'Create an adjustment. Attributes: name (required), currency_code (required), amount_cents (required), distribute_discount, reference, reference_origin, metadata. Adds a fixed amount (positive or negative) to the orders it is linked to.',
	},
	'adjustments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an adjustment: Commerce Layer removes it for good (there is no undo).',
	},
	'adjustments.get': {
		riskLevel: 'read',
		description:
			'Retrieve an adjustment. Returns name, currency_code, amount_cents, amount_float, formatted_amount, distribute_discount; include any of event_stores.',
	},
	'adjustments.list': {
		riskLevel: 'read',
		description:
			'List all adjustments. Each adjustment has name, currency_code, amount_cents, amount_float, formatted_amount, distribute_discount. Relationships to include: event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'adjustments.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the adjustment. The event stores of an adjustment, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'adjustments.update': {
		riskLevel: 'destructive',
		description:
			'Update an adjustment. Attributes: name, currency_code, amount_cents, distribute_discount, reference, reference_origin, metadata. Adds a fixed amount (positive or negative) to the orders it is linked to.',
	},
	'adyenGateways.create': {
		riskLevel: 'destructive',
		description:
			"Create an adyen gateway. Attributes: name (required), force_payments, idempotency_window_mins, reference, reference_origin, metadata, merchant_account (required), api_key (required), public_key, live_url_prefix, api_version, async_api, partial_payments, order_expiration_mins, native_customer_payment_sources, webhook_endpoint_secret, token_webhook_endpoint_secret. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (check the credentials against the payment gateway's APIs). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'adyenGateways.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an adyen gateway: Commerce Layer removes it for good (there is no undo).',
	},
	'adyenGateways.get': {
		riskLevel: 'read',
		description:
			'Retrieve an adyen gateway. Returns name, force_payments, idempotency_window_mins, credential_keys, disabled_at, live_url_prefix, api_version, async_api, partial_payments, order_expiration_mins, native_customer_payment_sources, webhook_endpoint_id, webhook_endpoint_url; include any of event_stores.',
	},
	'adyenGateways.list': {
		riskLevel: 'read',
		description:
			'List all adyen gateways. Each adyen gateway has name, force_payments, idempotency_window_mins, credential_keys, disabled_at, live_url_prefix, api_version, async_api, partial_payments, order_expiration_mins, native_customer_payment_sources, webhook_endpoint_id, webhook_endpoint_url. Relationships to include: event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'adyenGateways.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the adyen gateway. The event stores of an adyen gateway, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'adyenGateways.update': {
		riskLevel: 'destructive',
		description:
			"Update an adyen gateway. Attributes: name, force_payments, idempotency_window_mins, reference, reference_origin, metadata, merchant_account, api_key, public_key, live_url_prefix, api_version, async_api, partial_payments, order_expiration_mins, native_customer_payment_sources, webhook_endpoint_secret, token_webhook_endpoint_secret. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (check the credentials against the payment gateway's APIs); _update_webhooks (create or sync the gateway webhook, adopting any webhook already pointing to the gateway URL, and refresh its secret); _refresh_webhook_secrets (refresh the gateway webhook endpoint secret). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'adyenPayments.create': {
		riskLevel: 'write',
		description:
			'Create an adyen payment. Attributes: reference, reference_origin, metadata. Relationships: order (required).',
	},
	'adyenPayments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an adyen payment: Commerce Layer removes it for good (there is no undo).',
	},
	'adyenPayments.get': {
		riskLevel: 'read',
		description:
			'Retrieve an adyen payment. Returns public_key, payment_methods, payment_request_data, payment_request_details, payment_response, mismatched_amounts, balance, expires_at, closed_at, payment_instrument; include any of order, event_stores.',
	},
	'adyenPayments.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the adyen payment. The order of an adyen payment, as one order record (include and fields as orders.get takes them).',
	},
	'adyenPayments.list': {
		riskLevel: 'read',
		description:
			'List all adyen payments. Each adyen payment has public_key, payment_methods, payment_request_data, payment_request_details, payment_response, mismatched_amounts, balance, expires_at, closed_at, payment_instrument. Relationships to include: order, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'adyenPayments.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the adyen payment. The event stores of an adyen payment, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'adyenPayments.update': {
		riskLevel: 'destructive',
		description:
			"Update an adyen payment. Attributes: payment_request_data, payment_request_details, reference, reference_origin, metadata. Actions (send true): _authorize (authorize the payment); _details (send additional details the payment request); _balance (if you want retrieve the balance remaining on a shopper's gift card). Relationships: order. _authorize authorizes the payment with Adyen.",
	},
	'application.get': {
		riskLevel: 'read',
		description:
			'Returns the API credentials the plugin is using (the integration): its name, kind and scope. Returns name, kind, public_access, redirect_uri, scopes.',
	},
	'attachments.create': {
		riskLevel: 'write',
		description:
			'Create an attachment. Attributes: name (required), description, url, reference, reference_origin, metadata. Relationships: attachable (required).',
	},
	'attachments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an attachment: Commerce Layer removes it for good (there is no undo).',
	},
	'attachments.get': {
		riskLevel: 'read',
		description:
			'Retrieve an attachment. Returns name, description, url; include any of attachable, event_stores.',
	},
	'attachments.list': {
		riskLevel: 'read',
		description:
			'List all attachments. Each attachment has name, description, url. Relationships to include: attachable, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'attachments.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the attachment. The event stores of an attachment, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'attachments.update': {
		riskLevel: 'write',
		description:
			'Update an attachment. Attributes: name, description, url, reference, reference_origin, metadata. Relationships: attachable.',
	},
	'authorizations.get': {
		riskLevel: 'read',
		description:
			'Retrieve an authorization. Returns number, type, payment_method_type, currency_code, amount_cents, amount_float, formatted_amount, succeeded, message, error_code, error_detail, token, gateway_transaction_id, additional_data and 14 more; include any of order, payment_source, attachments, events, event_stores.',
	},
	'authorizations.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the authorization. The order of an authorization, as one order record (include and fields as orders.get takes them).',
	},
	'authorizations.list': {
		riskLevel: 'read',
		description:
			'List all authorizations. Each authorization has number, type, payment_method_type, currency_code, amount_cents, amount_float, formatted_amount, succeeded, message, error_code, error_detail, token, gateway_transaction_id, additional_data and 14 more. Relationships to include: order, payment_source, attachments, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'authorizations.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the authorization. The attachments of an authorization, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'authorizations.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the authorization. The event stores of an authorization, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'authorizations.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the authorization. The events of an authorization, as event records: page, filter and sort them as events.list does.',
	},
	'authorizations.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update an authorization. Attributes: succeeded, reference, reference_origin, metadata. Actions (send true): _forward (forward a stuck transaction to succeeded and update associated order states accordingly); _capture (create a capture for this authorization); _capture_amount_cents (as a value in cents if you want to overwrite the amount to be captured); _void (create a void for this authorization); _cancel (void a succeeded authorization of a pending order (which is left unpaid)). _capture takes the authorized money; _void releases it; _forward marks it succeeded.',
	},
	'avalaraAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create an avalara account. Attributes: name (required), reference, reference_origin, metadata, username (required), password (required), company_code (required), commit_invoice, ddp, pass_tax_exemption_code. Relationships: tax_categories. Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses).',
	},
	'avalaraAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an avalara account: Commerce Layer removes it for good (there is no undo).',
	},
	'avalaraAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve an avalara account. Returns name, type, username, company_code, commit_invoice, ddp, pass_tax_exemption_code; include any of markets, attachments, events, event_stores, tax_categories.',
	},
	'avalaraAccounts.list': {
		riskLevel: 'read',
		description:
			'List all avalara accounts. Each avalara account has name, type, username, company_code, commit_invoice, ddp, pass_tax_exemption_code. Relationships to include: markets, attachments, events, event_stores, tax_categories. Sorts by any attribute above (`-created_at`).',
	},
	'avalaraAccounts.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the avalara account. The attachments of an avalara account, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'avalaraAccounts.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the avalara account. The event stores of an avalara account, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'avalaraAccounts.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the avalara account. The events of an avalara account, as event records: page, filter and sort them as events.list does.',
	},
	'avalaraAccounts.listMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the markets associated to the avalara account. The markets of an avalara account, as market records: page, filter and sort them as markets.list does.',
	},
	'avalaraAccounts.listTaxCategories': {
		riskLevel: 'read',
		description:
			'Retrieve the tax categories associated to the avalara account. The tax categories of an avalara account, as tax category records: page, filter and sort them as taxCategories.list does.',
	},
	'avalaraAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Update an avalara account. Attributes: name, reference, reference_origin, metadata, username, password, company_code, commit_invoice, ddp, pass_tax_exemption_code. Relationships: tax_categories. Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses).',
	},
	'axerveGateways.create': {
		riskLevel: 'destructive',
		description:
			"Create an axerve gateway. Attributes: name (required), force_payments, idempotency_window_mins, reference, reference_origin, metadata, login (required), api_key (required). Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'axerveGateways.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an axerve gateway: Commerce Layer removes it for good (there is no undo).',
	},
	'axerveGateways.get': {
		riskLevel: 'read',
		description:
			'Retrieve an axerve gateway. Returns name, force_payments, idempotency_window_mins, credential_keys, disabled_at, login, webhook_endpoint_url; include any of event_stores.',
	},
	'axerveGateways.list': {
		riskLevel: 'read',
		description:
			'List all axerve gateways. Each axerve gateway has name, force_payments, idempotency_window_mins, credential_keys, disabled_at, login, webhook_endpoint_url. Relationships to include: event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'axerveGateways.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the axerve gateway. The event stores of an axerve gateway, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'axerveGateways.update': {
		riskLevel: 'destructive',
		description:
			"Update an axerve gateway. Attributes: name, force_payments, idempotency_window_mins, reference, reference_origin, metadata, login, api_key. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'axervePayments.create': {
		riskLevel: 'write',
		description:
			'Create an axerve payment. Attributes: return_url (required), client_ip, buyer_details, request_token, reference, reference_origin, metadata. Relationships: order (required).',
	},
	'axervePayments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an axerve payment: Commerce Layer removes it for good (there is no undo).',
	},
	'axervePayments.get': {
		riskLevel: 'read',
		description:
			'Retrieve an axerve payment. Returns login, return_url, payment_request_data, client_ip, buyer_details, request_token, mismatched_amounts, payment_instrument; include any of order, event_stores.',
	},
	'axervePayments.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the axerve payment. The order of an axerve payment, as one order record (include and fields as orders.get takes them).',
	},
	'axervePayments.list': {
		riskLevel: 'read',
		description:
			'List all axerve payments. Each axerve payment has login, return_url, payment_request_data, client_ip, buyer_details, request_token, mismatched_amounts, payment_instrument. Relationships to include: order, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'axervePayments.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the axerve payment. The event stores of an axerve payment, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'axervePayments.update': {
		riskLevel: 'write',
		description:
			'Update an axerve payment. Attributes: payment_request_data, reference, reference_origin, metadata. Actions (send true): _update (update the payment with fresh order data). Relationships: order.',
	},
	'billingInfoValidationRules.create': {
		riskLevel: 'write',
		description:
			'Create a billing info validation rule. Attributes: reference, reference_origin, metadata. Relationships: market (required).',
	},
	'billingInfoValidationRules.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a billing info validation rule: Commerce Layer removes it for good (there is no undo).',
	},
	'billingInfoValidationRules.get': {
		riskLevel: 'read',
		description:
			'Retrieve a billing info validation rule. Returns type; include any of market, attachments, event_stores.',
	},
	'billingInfoValidationRules.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the billing info validation rule. The market of a billing info validation rule, as one market record (include and fields as markets.get takes them).',
	},
	'billingInfoValidationRules.list': {
		riskLevel: 'read',
		description:
			'List all billing info validation rules. Each billing info validation rule has type. Relationships to include: market, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'billingInfoValidationRules.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the billing info validation rule. The attachments of a billing info validation rule, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'billingInfoValidationRules.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the billing info validation rule. The event stores of a billing info validation rule, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'billingInfoValidationRules.update': {
		riskLevel: 'write',
		description:
			'Update a billing info validation rule. Attributes: reference, reference_origin, metadata. Relationships: market.',
	},
	'bingGeocoders.create': {
		riskLevel: 'destructive',
		description:
			'Create a bing geocoder. Attributes: name (required), reference, reference_origin, metadata, key (required). Stores a third-party credential that Commerce Layer uses (and that service bills) on every call it makes for the organization.',
	},
	'bingGeocoders.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a bing geocoder: Commerce Layer removes it for good (there is no undo).',
	},
	'bingGeocoders.get': {
		riskLevel: 'read',
		description:
			'Retrieve a bing geocoder. Returns name, type; include any of markets, addresses, attachments, event_stores.',
	},
	'bingGeocoders.list': {
		riskLevel: 'read',
		description:
			'List all bing geocoders. Each bing geocoder has name, type. Relationships to include: markets, addresses, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'bingGeocoders.listAddresses': {
		riskLevel: 'read',
		description:
			'Retrieve the addresses associated to the bing geocoder. The addresses of a bing geocoder, as address records: page, filter and sort them as addresses.list does.',
	},
	'bingGeocoders.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the bing geocoder. The attachments of a bing geocoder, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'bingGeocoders.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the bing geocoder. The event stores of a bing geocoder, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'bingGeocoders.listMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the markets associated to the bing geocoder. The markets of a bing geocoder, as market records: page, filter and sort them as markets.list does.',
	},
	'bingGeocoders.update': {
		riskLevel: 'destructive',
		description:
			'Update a bing geocoder. Attributes: name, reference, reference_origin, metadata, key. Stores a third-party credential that Commerce Layer uses (and that service bills) on every call it makes for the organization.',
	},
	'braintreeGateways.create': {
		riskLevel: 'destructive',
		description:
			"Create a braintree gateway. Attributes: name (required), force_payments, idempotency_window_mins, reference, reference_origin, metadata, merchant_account_id (required), merchant_id (required), public_key (required), private_key (required), descriptor_name, descriptor_phone, descriptor_url. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (check the credentials against the payment gateway's APIs). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'braintreeGateways.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a braintree gateway: Commerce Layer removes it for good (there is no undo).',
	},
	'braintreeGateways.get': {
		riskLevel: 'read',
		description:
			'Retrieve a braintree gateway. Returns name, force_payments, idempotency_window_mins, credential_keys, disabled_at, descriptor_name, descriptor_phone, descriptor_url, webhook_endpoint_url; include any of event_stores.',
	},
	'braintreeGateways.list': {
		riskLevel: 'read',
		description:
			'List all braintree gateways. Each braintree gateway has name, force_payments, idempotency_window_mins, credential_keys, disabled_at, descriptor_name, descriptor_phone, descriptor_url, webhook_endpoint_url. Relationships to include: event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'braintreeGateways.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the braintree gateway. The event stores of a braintree gateway, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'braintreeGateways.update': {
		riskLevel: 'destructive',
		description:
			"Update a braintree gateway. Attributes: name, force_payments, idempotency_window_mins, reference, reference_origin, metadata, merchant_account_id, merchant_id, public_key, private_key, descriptor_name, descriptor_phone, descriptor_url. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (check the credentials against the payment gateway's APIs). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'braintreePayments.create': {
		riskLevel: 'write',
		description:
			'Create a braintree payment. Attributes: payment_id, local, options, reference, reference_origin, metadata. Relationships: order (required).',
	},
	'braintreePayments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a braintree payment: Commerce Layer removes it for good (there is no undo).',
	},
	'braintreePayments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a braintree payment. Returns payment_id, local, options, payment_instrument; include any of order, event_stores.',
	},
	'braintreePayments.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the braintree payment. The order of a braintree payment, as one order record (include and fields as orders.get takes them).',
	},
	'braintreePayments.list': {
		riskLevel: 'read',
		description:
			'List all braintree payments. Each braintree payment has payment_id, local, options, payment_instrument. Relationships to include: order, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'braintreePayments.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the braintree payment. The event stores of a braintree payment, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'braintreePayments.update': {
		riskLevel: 'write',
		description:
			'Update a braintree payment. Attributes: payment_method_nonce, payment_id, local, options, reference, reference_origin, metadata. Relationships: order.',
	},
	'bundles.create': {
		riskLevel: 'destructive',
		description:
			'Create a bundle. Attributes: code (required), name (required), currency_code, description, image_url, price_amount_cents, compare_at_amount_cents, reference, reference_origin, metadata. Actions (send true): _compute_price_amount (compute the price_amount_cents as the sum of the prices of the bundle SKUs for the market); _compute_compare_at_amount (compute the compare_at_amount_cents as the sum of the prices of the bundle SKUs for the market). Relationships: market, sku_list (required), tags. Changes what customers pay: prices and price lists apply to every new order in the markets that use them.',
	},
	'bundles.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a bundle: Commerce Layer removes it for good (there is no undo).',
	},
	'bundles.get': {
		riskLevel: 'read',
		description:
			'Retrieve a bundle. Returns code, name, currency_code, description, image_url, do_not_ship, do_not_track, price_amount_cents, price_amount_float, formatted_price_amount, compare_at_amount_cents, compare_at_amount_float, formatted_compare_at_amount, skus_count; include any of market, sku_list, skus, attachments, events, tags, event_stores.',
	},
	'bundles.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the bundle. The market of a bundle, as one market record (include and fields as markets.get takes them).',
	},
	'bundles.getSkuList': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list associated to the bundle. The sku list of a bundle, as one sku list record (include and fields as skuLists.get takes them).',
	},
	'bundles.list': {
		riskLevel: 'read',
		description:
			'List all bundles. Each bundle has code, name, currency_code, description, image_url, do_not_ship, do_not_track, price_amount_cents, price_amount_float, formatted_price_amount, compare_at_amount_cents, compare_at_amount_float, formatted_compare_at_amount, skus_count. Relationships to include: market, sku_list, skus, attachments, events, tags, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'bundles.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the bundle. The attachments of a bundle, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'bundles.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the bundle. The event stores of a bundle, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'bundles.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the bundle. The events of a bundle, as event records: page, filter and sort them as events.list does.',
	},
	'bundles.listSkus': {
		riskLevel: 'read',
		description:
			'Retrieve the skus associated to the bundle. The skus of a bundle, as sku records: page, filter and sort them as skus.list does.',
	},
	'bundles.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the bundle. The tags of a bundle, as tag records: page, filter and sort them as tags.list does.',
	},
	'bundles.update': {
		riskLevel: 'destructive',
		description:
			'Update a bundle. Attributes: code, name, currency_code, description, image_url, price_amount_cents, compare_at_amount_cents, reference, reference_origin, metadata. Actions (send true): _compute_price_amount (compute the price_amount_cents as the sum of the prices of the bundle SKUs for the market); _compute_compare_at_amount (compute the compare_at_amount_cents as the sum of the prices of the bundle SKUs for the market). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: tags. Changes what customers pay: prices and price lists apply to every new order in the markets that use them.',
	},
	'buyXPayYPromotions.create': {
		riskLevel: 'destructive',
		description:
			'Create a buy x pay y promotion. Attributes: name (required), currency_code, exclusive, priority, starts_at (required), expires_at (required), total_usage_limit, reference, reference_origin, metadata, x (required), y (required), cheapest_free. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: market, sku_list (required), tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'buyXPayYPromotions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a buy x pay y promotion: Commerce Layer removes it for good (there is no undo).',
	},
	'buyXPayYPromotions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a buy x pay y promotion. Returns name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 4 more; include any of market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores, skus.',
	},
	'buyXPayYPromotions.getCouponCodesPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the coupon codes promotion rule associated to the buy x pay y promotion. The coupon codes promotion rule of a buy x pay y promotion, as one coupon codes promotion rule record (include and fields as couponCodesPromotionRules.get takes them).',
	},
	'buyXPayYPromotions.getCustomPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the custom promotion rule associated to the buy x pay y promotion. The custom promotion rule of a buy x pay y promotion, as one custom promotion rule record (include and fields as customPromotionRules.get takes them).',
	},
	'buyXPayYPromotions.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the buy x pay y promotion. The market of a buy x pay y promotion, as one market record (include and fields as markets.get takes them).',
	},
	'buyXPayYPromotions.getOrderAmountPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the order amount promotion rule associated to the buy x pay y promotion. The order amount promotion rule of a buy x pay y promotion, as one order amount promotion rule record (include and fields as orderAmountPromotionRules.get takes them).',
	},
	'buyXPayYPromotions.getSkuList': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list associated to the buy x pay y promotion. The sku list of a buy x pay y promotion, as one sku list record (include and fields as skuLists.get takes them).',
	},
	'buyXPayYPromotions.getSkuListPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list promotion rule associated to the buy x pay y promotion. The sku list promotion rule of a buy x pay y promotion, as one sku list promotion rule record (include and fields as skuListPromotionRules.get takes them).',
	},
	'buyXPayYPromotions.list': {
		riskLevel: 'read',
		description:
			'List all buy x pay y promotions. Each buy x pay y promotion has name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 4 more. Relationships to include: market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores, skus. Sorts by any attribute above (`-created_at`).',
	},
	'buyXPayYPromotions.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the buy x pay y promotion. The attachments of a buy x pay y promotion, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'buyXPayYPromotions.listCoupons': {
		riskLevel: 'read',
		description:
			'Retrieve the coupons associated to the buy x pay y promotion. The coupons of a buy x pay y promotion, as coupon records: page, filter and sort them as coupons.list does.',
	},
	'buyXPayYPromotions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the buy x pay y promotion. The event stores of a buy x pay y promotion, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'buyXPayYPromotions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the buy x pay y promotion. The events of a buy x pay y promotion, as event records: page, filter and sort them as events.list does.',
	},
	'buyXPayYPromotions.listSkus': {
		riskLevel: 'read',
		description:
			'Retrieve the skus associated to the buy x pay y promotion. The skus of a buy x pay y promotion, as sku records: page, filter and sort them as skus.list does.',
	},
	'buyXPayYPromotions.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the buy x pay y promotion. The tags of a buy x pay y promotion, as tag records: page, filter and sort them as tags.list does.',
	},
	'buyXPayYPromotions.update': {
		riskLevel: 'destructive',
		description:
			'Update a buy x pay y promotion. Attributes: name, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, reference, reference_origin, metadata, x, y, cheapest_free. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: market, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'captures.get': {
		riskLevel: 'read',
		description:
			'Retrieve a capture. Returns number, type, payment_method_type, currency_code, amount_cents, amount_float, formatted_amount, succeeded, message, error_code, error_detail, token, gateway_transaction_id, additional_data and 6 more; include any of order, payment_source, attachments, events, event_stores, reference_authorization, return.',
	},
	'captures.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the capture. The order of a capture, as one order record (include and fields as orders.get takes them).',
	},
	'captures.getReferenceAuthorization': {
		riskLevel: 'read',
		description:
			'Retrieve the reference authorization associated to the capture. The reference authorization of a capture, as one authorization record (include and fields as authorizations.get takes them).',
	},
	'captures.getReturn': {
		riskLevel: 'read',
		description:
			'Retrieve the return associated to the capture. The return of a capture, as one return record (include and fields as returns.get takes them).',
	},
	'captures.list': {
		riskLevel: 'read',
		description:
			'List all captures. Each capture has number, type, payment_method_type, currency_code, amount_cents, amount_float, formatted_amount, succeeded, message, error_code, error_detail, token, gateway_transaction_id, additional_data and 6 more. Relationships to include: order, payment_source, attachments, events, event_stores, reference_authorization, return. Sorts by any attribute above (`-created_at`).',
	},
	'captures.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the capture. The attachments of a capture, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'captures.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the capture. The event stores of a capture, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'captures.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the capture. The events of a capture, as event records: page, filter and sort them as events.list does.',
	},
	'captures.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update a capture. Attributes: succeeded, reference, reference_origin, metadata. Actions (send true): _forward (forward a stuck transaction to succeeded and update associated order states accordingly); _refund (create a refund for this capture); _refund_amount_cents (as a value in cents if you want to overwrite the amount to be refunded); _cancel (refund a succeeded capture of a pending order (which is left unpaid)). _refund sends money back to the customer (all, or _refund_amount_cents); _forward marks it succeeded.',
	},
	'carrierAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a carrier account. Attributes: name (required), easypost_type (required), credentials (required), reference, reference_origin, metadata. Relationships: market. Stores a third-party credential that Commerce Layer uses (and that service bills) on every call it makes for the organization.',
	},
	'carrierAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a carrier account: Commerce Layer removes it for good (there is no undo).',
	},
	'carrierAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a carrier account. Returns name, easypost_type, easypost_id; include any of market, attachments, event_stores.',
	},
	'carrierAccounts.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the carrier account. The market of a carrier account, as one market record (include and fields as markets.get takes them).',
	},
	'carrierAccounts.list': {
		riskLevel: 'read',
		description:
			'List all carrier accounts. Each carrier account has name, easypost_type, easypost_id. Relationships to include: market, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'carrierAccounts.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the carrier account. The attachments of a carrier account, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'carrierAccounts.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the carrier account. The event stores of a carrier account, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'carrierAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Update a carrier account. Attributes: name, easypost_type, credentials, reference, reference_origin, metadata. Relationships: market. Stores a third-party credential that Commerce Layer uses (and that service bills) on every call it makes for the organization.',
	},
	'checkoutComGateways.create': {
		riskLevel: 'destructive',
		description:
			"Create a checkout.com gateway. Attributes: name (required), force_payments, idempotency_window_mins, reference, reference_origin, metadata, secret_key (required), public_key (required). Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (check the credentials against the payment gateway's APIs). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'checkoutComGateways.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a checkout.com gateway: Commerce Layer removes it for good (there is no undo).',
	},
	'checkoutComGateways.get': {
		riskLevel: 'read',
		description:
			'Retrieve a checkout.com gateway. Returns name, force_payments, idempotency_window_mins, credential_keys, disabled_at, webhook_endpoint_id, webhook_endpoint_url; include any of event_stores.',
	},
	'checkoutComGateways.list': {
		riskLevel: 'read',
		description:
			'List all checkout.com gateways. Each checkout com gateway has name, force_payments, idempotency_window_mins, credential_keys, disabled_at, webhook_endpoint_id, webhook_endpoint_url. Relationships to include: event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'checkoutComGateways.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the checkout.com gateway. The event stores of a checkout com gateway, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'checkoutComGateways.update': {
		riskLevel: 'destructive',
		description:
			"Update a checkout.com gateway. Attributes: name, force_payments, idempotency_window_mins, reference, reference_origin, metadata, secret_key, public_key. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (check the credentials against the payment gateway's APIs); _update_webhooks (sync the gateway webhook endpoint subscribed event topics); _refresh_webhook_secrets (refresh the gateway webhook endpoint secret). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'checkoutComPayments.create': {
		riskLevel: 'write',
		description:
			'Create a checkout.com payment. Attributes: token (required), success_url (required), failure_url (required), reference, reference_origin, metadata. Relationships: order (required).',
	},
	'checkoutComPayments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a checkout.com payment: Commerce Layer removes it for good (there is no undo).',
	},
	'checkoutComPayments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a checkout.com payment. Returns public_key, token, success_url, failure_url, source_id, customer_token, redirect_uri, payment_response, mismatched_amounts, payment_instrument; include any of order, event_stores.',
	},
	'checkoutComPayments.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the checkout.com payment. The order of a checkout com payment, as one order record (include and fields as orders.get takes them).',
	},
	'checkoutComPayments.list': {
		riskLevel: 'read',
		description:
			'List all checkout.com payments. Each checkout com payment has public_key, token, success_url, failure_url, source_id, customer_token, redirect_uri, payment_response, mismatched_amounts, payment_instrument. Relationships to include: order, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'checkoutComPayments.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the checkout.com payment. The event stores of a checkout com payment, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'checkoutComPayments.update': {
		riskLevel: 'write',
		description:
			'Update a checkout.com payment. Attributes: token, reference, reference_origin, metadata. Actions (send true): _details (send additional details the payment request (i.e); _refresh (refresh all the pending transactions, can be used as webhooks fallback logic). Relationships: order.',
	},
	'cleanups.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a cleanup. Attributes: resource_type (required), filters, dry_run, reference, reference_origin, metadata. Deletes every resource of the type that matches the filters, in bulk; Commerce Layer cannot restore them.',
	},
	'cleanups.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a cleanup: Commerce Layer removes it for good (there is no undo).',
	},
	'cleanups.get': {
		riskLevel: 'read',
		description:
			'Retrieve a cleanup. Returns resource_type, status, started_at, completed_at, interrupted_at, filters, records_count, errors_count, processed_count, errors_log, dry_run; include any of events, event_stores.',
	},
	'cleanups.list': {
		riskLevel: 'read',
		description:
			'List all cleanups. Each cleanup has resource_type, status, started_at, completed_at, interrupted_at, filters, records_count, errors_count, processed_count, errors_log, dry_run. Relationships to include: events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'cleanups.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the cleanup. The event stores of a cleanup, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'cleanups.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the cleanup. The events of a cleanup, as event records: page, filter and sort them as events.list does.',
	},
	'cleanups.update': {
		riskLevel: 'write',
		description:
			"Update a cleanup. Attributes: reference, reference_origin, metadata. Actions (send true): _interrupt (mark status as 'interrupted').",
	},
	'couponCodesPromotionRules.create': {
		riskLevel: 'destructive',
		description:
			'Create a coupon codes promotion rule. Attributes: reference, reference_origin, metadata. Relationships: promotion (required), coupons. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'couponCodesPromotionRules.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a coupon codes promotion rule: Commerce Layer removes it for good (there is no undo).',
	},
	'couponCodesPromotionRules.get': {
		riskLevel: 'read',
		description:
			'Retrieve a coupon codes promotion rule. Returns type; include any of promotion, event_stores, coupons.',
	},
	'couponCodesPromotionRules.list': {
		riskLevel: 'read',
		description:
			'List all coupon codes promotion rules. Each coupon codes promotion rule has type. Relationships to include: promotion, event_stores, coupons. Sorts by any attribute above (`-created_at`).',
	},
	'couponCodesPromotionRules.listCoupons': {
		riskLevel: 'read',
		description:
			'Retrieve the coupons associated to the coupon codes promotion rule. The coupons of a coupon codes promotion rule, as coupon records: page, filter and sort them as coupons.list does.',
	},
	'couponCodesPromotionRules.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the coupon codes promotion rule. The event stores of a coupon codes promotion rule, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'couponCodesPromotionRules.update': {
		riskLevel: 'destructive',
		description:
			'Update a coupon codes promotion rule. Attributes: reference, reference_origin, metadata. Relationships: promotion, coupons. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'couponRecipients.create': {
		riskLevel: 'write',
		description:
			'Create a coupon recipient. Attributes: email (required), first_name, last_name, reference, reference_origin, metadata. Relationships: customer.',
	},
	'couponRecipients.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a coupon recipient: Commerce Layer removes it for good (there is no undo).',
	},
	'couponRecipients.get': {
		riskLevel: 'read',
		description:
			'Retrieve a coupon recipient. Returns email, first_name, last_name; include any of customer, event_stores, attachments.',
	},
	'couponRecipients.getCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the customer associated to the coupon recipient. The customer of a coupon recipient, as one customer record (include and fields as customers.get takes them).',
	},
	'couponRecipients.list': {
		riskLevel: 'read',
		description:
			'List all coupon recipients. Each coupon recipient has email, first_name, last_name. Relationships to include: customer, event_stores, attachments. Sorts by any attribute above (`-created_at`).',
	},
	'couponRecipients.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the coupon recipient. The attachments of a coupon recipient, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'couponRecipients.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the coupon recipient. The event stores of a coupon recipient, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'couponRecipients.update': {
		riskLevel: 'write',
		description:
			'Update a coupon recipient. Attributes: email, first_name, last_name, reference, reference_origin, metadata. Relationships: customer.',
	},
	'coupons.create': {
		riskLevel: 'destructive',
		description:
			'Create a coupon. Attributes: code (required), customer_single_use, usage_limit, recipient_email, expires_at, reference, reference_origin, metadata. Relationships: promotion_rule (required), coupon_recipient, tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'coupons.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a coupon: Commerce Layer removes it for good (there is no undo).',
	},
	'coupons.get': {
		riskLevel: 'read',
		description:
			'Retrieve a coupon. Returns code, customer_single_use, usage_limit, usage_count, recipient_email, expires_at; include any of promotion_rule, coupon_recipient, events, tags, event_stores.',
	},
	'coupons.getCouponRecipient': {
		riskLevel: 'read',
		description:
			'Retrieve the coupon recipient associated to the coupon. The coupon recipient of a coupon, as one coupon recipient record (include and fields as couponRecipients.get takes them).',
	},
	'coupons.getPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the promotion rule associated to the coupon. The promotion rule of a coupon, as one coupon codes promotion rule record (include and fields as couponCodesPromotionRules.get takes them).',
	},
	'coupons.list': {
		riskLevel: 'read',
		description:
			'List all coupons. Each coupon has code, customer_single_use, usage_limit, usage_count, recipient_email, expires_at. Relationships to include: promotion_rule, coupon_recipient, events, tags, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'coupons.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the coupon. The event stores of a coupon, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'coupons.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the coupon. The events of a coupon, as event records: page, filter and sort them as events.list does.',
	},
	'coupons.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the coupon. The tags of a coupon, as tag records: page, filter and sort them as tags.list does.',
	},
	'coupons.update': {
		riskLevel: 'destructive',
		description:
			'Update a coupon. Attributes: code, customer_single_use, usage_limit, recipient_email, expires_at, reference, reference_origin, metadata. Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: promotion_rule, coupon_recipient, tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'customPromotionRules.create': {
		riskLevel: 'destructive',
		description:
			'Create a custom promotion rule. Attributes: reference, reference_origin, metadata, filters. Relationships: promotion (required). Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'customPromotionRules.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a custom promotion rule: Commerce Layer removes it for good (there is no undo).',
	},
	'customPromotionRules.get': {
		riskLevel: 'read',
		description:
			'Retrieve a custom promotion rule. Returns type, filters; include any of promotion, event_stores.',
	},
	'customPromotionRules.list': {
		riskLevel: 'read',
		description:
			'List all custom promotion rules. Each custom promotion rule has type, filters. Relationships to include: promotion, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'customPromotionRules.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the custom promotion rule. The event stores of a custom promotion rule, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'customPromotionRules.update': {
		riskLevel: 'destructive',
		description:
			'Update a custom promotion rule. Attributes: reference, reference_origin, metadata, filters. Relationships: promotion. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'customerAddresses.create': {
		riskLevel: 'write',
		description:
			'Create a customer address. Attributes: customer_email (required), reference, reference_origin, metadata. Relationships: customer (required), address (required).',
	},
	'customerAddresses.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a customer address: Commerce Layer removes it for good (there is no undo).',
	},
	'customerAddresses.get': {
		riskLevel: 'read',
		description:
			'Retrieve a customer address. Returns name, customer_email; include any of customer, address, events, event_stores.',
	},
	'customerAddresses.getAddress': {
		riskLevel: 'read',
		description:
			'Retrieve the address associated to the customer address. The address of a customer address, as one address record (include and fields as addresses.get takes them).',
	},
	'customerAddresses.getCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the customer associated to the customer address. The customer of a customer address, as one customer record (include and fields as customers.get takes them).',
	},
	'customerAddresses.list': {
		riskLevel: 'read',
		description:
			'List all customer addresses. Each customer address has name, customer_email. Relationships to include: customer, address, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'customerAddresses.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the customer address. The event stores of a customer address, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'customerAddresses.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the customer address. The events of a customer address, as event records: page, filter and sort them as events.list does.',
	},
	'customerAddresses.update': {
		riskLevel: 'write',
		description:
			'Update a customer address. Attributes: reference, reference_origin, metadata. Relationships: customer, address.',
	},
	'customerGroups.create': {
		riskLevel: 'write',
		description:
			'Create a customer group. Attributes: name (required), code, reference, reference_origin, metadata.',
	},
	'customerGroups.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a customer group: Commerce Layer removes it for good (there is no undo).',
	},
	'customerGroups.get': {
		riskLevel: 'read',
		description:
			'Retrieve a customer group. Returns name, code; include any of customers, markets, attachments, event_stores.',
	},
	'customerGroups.list': {
		riskLevel: 'read',
		description:
			'List all customer groups. Each customer group has name, code. Relationships to include: customers, markets, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'customerGroups.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the customer group. The attachments of a customer group, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'customerGroups.listCustomers': {
		riskLevel: 'read',
		description:
			'Retrieve the customers associated to the customer group. The customers of a customer group, as customer records: page, filter and sort them as customers.list does.',
	},
	'customerGroups.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the customer group. The event stores of a customer group, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'customerGroups.listMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the markets associated to the customer group. The markets of a customer group, as market records: page, filter and sort them as markets.list does.',
	},
	'customerGroups.update': {
		riskLevel: 'write',
		description:
			'Update a customer group. Attributes: name, code, reference, reference_origin, metadata.',
	},
	'customerPasswordResets.create': {
		riskLevel: 'write',
		description:
			'Create a customer password reset. Attributes: customer_email (required), reference, reference_origin, metadata.',
	},
	'customerPasswordResets.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a customer password reset: Commerce Layer removes it for good (there is no undo).',
	},
	'customerPasswordResets.get': {
		riskLevel: 'read',
		description:
			'Retrieve a customer password reset. Returns customer_email, reset_password_at; include any of customer, events, event_stores.',
	},
	'customerPasswordResets.getCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the customer associated to the customer password reset. The customer of a customer password reset, as one customer record (include and fields as customers.get takes them).',
	},
	'customerPasswordResets.list': {
		riskLevel: 'read',
		description:
			'List all customer password resets. Each customer password reset has customer_email, reset_password_at. Relationships to include: customer, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'customerPasswordResets.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the customer password reset. The event stores of a customer password reset, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'customerPasswordResets.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the customer password reset. The events of a customer password reset, as event records: page, filter and sort them as events.list does.',
	},
	'customerPasswordResets.update': {
		riskLevel: 'destructive',
		description:
			"Update a customer password reset. Attributes: customer_password, reference, reference_origin, metadata. Actions (send true): _reset_password_token (send the 'reset_password_token' that you got on create when updating the customer password). Sets the customer's new password (with the reset token the customer received).",
	},
	'customerPaymentSources.create': {
		riskLevel: 'write',
		description:
			'Create a customer payment source. Attributes: customer_token, payment_source_token, reference, reference_origin, metadata. Relationships: customer (required), payment_source.',
	},
	'customerPaymentSources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a customer payment source: Commerce Layer removes it for good (there is no undo).',
	},
	'customerPaymentSources.get': {
		riskLevel: 'read',
		description:
			'Retrieve a customer payment source. Returns name, customer_token, payment_source_token; include any of customer, payment_source, event_stores.',
	},
	'customerPaymentSources.getCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the customer associated to the customer payment source. The customer of a customer payment source, as one customer record (include and fields as customers.get takes them).',
	},
	'customerPaymentSources.list': {
		riskLevel: 'read',
		description:
			'List all customer payment sources. Each customer payment source has name, customer_token, payment_source_token. Relationships to include: customer, payment_source, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'customerPaymentSources.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the customer payment source. The event stores of a customer payment source, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'customerPaymentSources.update': {
		riskLevel: 'write',
		description:
			'Update a customer payment source. Attributes: customer_token, payment_source_token, reference, reference_origin, metadata. Relationships: customer, payment_source.',
	},
	'customerSubscriptions.create': {
		riskLevel: 'write',
		description:
			'Create a customer subscription. Attributes: customer_email (required), reference (required), reference_origin, metadata.',
	},
	'customerSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a customer subscription: Commerce Layer removes it for good (there is no undo).',
	},
	'customerSubscriptions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a customer subscription. Returns customer_email; include any of customer, events, event_stores.',
	},
	'customerSubscriptions.getCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the customer associated to the customer subscription. The customer of a customer subscription, as one customer record (include and fields as customers.get takes them).',
	},
	'customerSubscriptions.list': {
		riskLevel: 'read',
		description:
			'List all customer subscriptions. Each customer subscription has customer_email. Relationships to include: customer, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'customerSubscriptions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the customer subscription. The event stores of a customer subscription, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'customerSubscriptions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the customer subscription. The events of a customer subscription, as event records: page, filter and sort them as events.list does.',
	},
	'customerSubscriptions.update': {
		riskLevel: 'write',
		description:
			'Update a customer subscription. Attributes: reference, reference_origin, metadata.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Create a customer. Attributes: email (required), password, shopper_reference, profile_id, tax_exemption_code, reference, reference_origin, metadata. Relationships: customer_group, tags.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a customer: Commerce Layer removes it for good (there is no undo).',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a customer. Returns email, status, has_password, total_orders_count, shopper_reference, profile_id, tax_exemption_code, jwt_custom_claim, anonymization_info, anonymization_status; include any of customer_group, customer_addresses, customer_subscriptions, orders, order_subscriptions, sku_lists, payment_sessions, payment_wallets, attachments, events, tags, jwt_customer, jwt_markets, jwt_stock_locations and 1 more.',
	},
	'customers.getCustomerGroup': {
		riskLevel: 'read',
		description:
			'Retrieve the customer group associated to the customer. The customer group of a customer, as one customer group record (include and fields as customerGroups.get takes them).',
	},
	'customers.getJwtCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the jwt customer associated to the customer. The jwt customer of a customer, as one customer record (include and fields as customers.get takes them).',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'List all customers. Each customer has email, status, has_password, total_orders_count, shopper_reference, profile_id, tax_exemption_code, jwt_custom_claim, anonymization_info, anonymization_status. Relationships to include: customer_group, customer_addresses, customer_subscriptions, orders, order_subscriptions, sku_lists, payment_sessions, payment_wallets, attachments, events, tags, jwt_customer, jwt_markets, jwt_stock_locations and 1 more. Sorts by any attribute above (`-created_at`).',
	},
	'customers.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the customer. The attachments of a customer, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'customers.listCustomerAddresses': {
		riskLevel: 'read',
		description:
			'Retrieve the customer addresses associated to the customer. The customer addresses of a customer, as customer address records: page, filter and sort them as customerAddresses.list does.',
	},
	'customers.listCustomerSubscriptions': {
		riskLevel: 'read',
		description:
			'Retrieve the customer subscriptions associated to the customer. The customer subscriptions of a customer, as customer subscription records: page, filter and sort them as customerSubscriptions.list does.',
	},
	'customers.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the customer. The event stores of a customer, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'customers.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the customer. The events of a customer, as event records: page, filter and sort them as events.list does.',
	},
	'customers.listJwtMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the jwt markets associated to the customer. The jwt markets of a customer, as market records: page, filter and sort them as markets.list does.',
	},
	'customers.listJwtStockLocations': {
		riskLevel: 'read',
		description:
			'Retrieve the jwt stock locations associated to the customer. The jwt stock locations of a customer, as stock location records: page, filter and sort them as stockLocations.list does.',
	},
	'customers.listOrderSubscriptions': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscriptions associated to the customer. The order subscriptions of a customer, as order subscription records: page, filter and sort them as orderSubscriptions.list does.',
	},
	'customers.listOrders': {
		riskLevel: 'read',
		description:
			'Retrieve the orders associated to the customer. The orders of a customer, as order records: page, filter and sort them as orders.list does.',
	},
	'customers.listPaymentSessions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment sessions associated to the customer. The payment sessions of a customer, as payment session records: page, filter and sort them as paymentSessions.list does.',
	},
	'customers.listPaymentWallets': {
		riskLevel: 'read',
		description:
			'Retrieve the payment wallets associated to the customer. The payment wallets of a customer, as payment wallet records: page, filter and sort them as paymentWallets.list does.',
	},
	'customers.listSkuLists': {
		riskLevel: 'read',
		description:
			'Retrieve the sku lists associated to the customer. The sku lists of a customer, as sku list records: page, filter and sort them as skuLists.list does.',
	},
	'customers.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the customer. The tags of a customer, as tag records: page, filter and sort them as tags.list does.',
	},
	'customers.update': {
		riskLevel: 'destructive',
		description:
			"Update a customer. Attributes: email, password, shopper_reference, profile_id, tax_exemption_code, reference, reference_origin, metadata. Actions (send true): _request_anonymization (trigger anonymization); _cancel_anonymization (trigger a cancellation of anonymization). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: customer_group, tags. A new email or password is what the customer signs in with (X38); _request_anonymization starts erasing the customer's personal data.",
	},
	'deliveryLeadTimes.create': {
		riskLevel: 'write',
		description:
			'Create a delivery lead time. Attributes: min_hours (required), max_hours (required), reference, reference_origin, metadata. Relationships: stock_location (required), shipping_method (required).',
	},
	'deliveryLeadTimes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a delivery lead time: Commerce Layer removes it for good (there is no undo).',
	},
	'deliveryLeadTimes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a delivery lead time. Returns min_hours, max_hours, min_days, max_days; include any of stock_location, shipping_method, attachments, event_stores.',
	},
	'deliveryLeadTimes.getShippingMethod': {
		riskLevel: 'read',
		description:
			'Retrieve the shipping method associated to the delivery lead time. The shipping method of a delivery lead time, as one shipping method record (include and fields as shippingMethods.get takes them).',
	},
	'deliveryLeadTimes.getStockLocation': {
		riskLevel: 'read',
		description:
			'Retrieve the stock location associated to the delivery lead time. The stock location of a delivery lead time, as one stock location record (include and fields as stockLocations.get takes them).',
	},
	'deliveryLeadTimes.list': {
		riskLevel: 'read',
		description:
			'List all delivery lead times. Each delivery lead time has min_hours, max_hours, min_days, max_days. Relationships to include: stock_location, shipping_method, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'deliveryLeadTimes.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the delivery lead time. The attachments of a delivery lead time, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'deliveryLeadTimes.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the delivery lead time. The event stores of a delivery lead time, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'deliveryLeadTimes.update': {
		riskLevel: 'write',
		description:
			'Update a delivery lead time. Attributes: min_hours, max_hours, reference, reference_origin, metadata. Relationships: stock_location, shipping_method.',
	},
	'discountEngineItems.get': {
		riskLevel: 'read',
		description:
			'Retrieve a discount engine item. Returns body; include any of discount_engine, order, event_stores.',
	},
	'discountEngineItems.getDiscountEngine': {
		riskLevel: 'read',
		description:
			'Retrieve the discount engine associated to the discount engine item. The discount engine of a discount engine item, as one discount engine record (include and fields as discountEngines.get takes them).',
	},
	'discountEngineItems.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the discount engine item. The order of a discount engine item, as one order record (include and fields as orders.get takes them).',
	},
	'discountEngineItems.list': {
		riskLevel: 'read',
		description:
			'List all discount engine items. Each discount engine item has body. Relationships to include: discount_engine, order, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'discountEngineItems.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the discount engine item. The event stores of a discount engine item, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'discountEngines.get': {
		riskLevel: 'read',
		description:
			'Retrieve a discount engine. Returns name, type, manage_gift_cards, options; include any of markets, discount_engine_items, attachments, event_stores.',
	},
	'discountEngines.list': {
		riskLevel: 'read',
		description:
			'List all discount engines. Each discount engine has name, type, manage_gift_cards, options. Relationships to include: markets, discount_engine_items, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'discountEngines.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the discount engine. The attachments of a discount engine, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'discountEngines.listDiscountEngineItems': {
		riskLevel: 'read',
		description:
			'Retrieve the discount engine items associated to the discount engine. The discount engine items of a discount engine, as discount engine item records: page, filter and sort them as discountEngineItems.list does.',
	},
	'discountEngines.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the discount engine. The event stores of a discount engine, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'discountEngines.listMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the markets associated to the discount engine. The markets of a discount engine, as market records: page, filter and sort them as markets.list does.',
	},
	'easypostPickups.create': {
		riskLevel: 'write',
		description:
			'Create an easypost pickup. Attributes: reference, reference_origin, metadata, instructions, min_datetime (required), max_datetime (required). Relationships: shipment (required).',
	},
	'easypostPickups.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an easypost pickup: Commerce Layer removes it for good (there is no undo).',
	},
	'easypostPickups.get': {
		riskLevel: 'read',
		description:
			'Retrieve an easypost pickup. Returns type, status, internal_id, selected_rate_id, rates, instructions, min_datetime, max_datetime, purchase_started_at, purchase_completed_at; include any of shipment, parcels, events, event_stores.',
	},
	'easypostPickups.getShipment': {
		riskLevel: 'read',
		description:
			'Retrieve the shipment associated to the easypost pickup. The shipment of an easypost pickup, as one shipment record (include and fields as shipments.get takes them).',
	},
	'easypostPickups.list': {
		riskLevel: 'read',
		description:
			'List all easypost pickups. Each easypost pickup has type, status, internal_id, selected_rate_id, rates, instructions, min_datetime, max_datetime, purchase_started_at, purchase_completed_at. Relationships to include: shipment, parcels, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'easypostPickups.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the easypost pickup. The event stores of an easypost pickup, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'easypostPickups.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the easypost pickup. The events of an easypost pickup, as event records: page, filter and sort them as events.list does.',
	},
	'easypostPickups.listParcels': {
		riskLevel: 'read',
		description:
			'Retrieve the parcels associated to the easypost pickup. The parcels of an easypost pickup, as parcel records: page, filter and sort them as parcels.list does.',
	},
	'easypostPickups.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update an easypost pickup. Attributes: reference, reference_origin, metadata, selected_rate_id. Actions (send true): _purchase (purchase this pick up with the selected rate). Relationships: shipment. _purchase books and pays for the carrier pickup.',
	},
	'eventCallbacks.get': {
		riskLevel: 'read',
		description:
			'Retrieve an event callback. Returns callback_url, payload, response_code, response_message; include any of webhook, event_stores.',
	},
	'eventCallbacks.getWebhook': {
		riskLevel: 'read',
		description:
			'Retrieve the webhook associated to the event callback. The webhook of an event callback, as one webhook record (include and fields as webhooks.get takes them).',
	},
	'eventCallbacks.list': {
		riskLevel: 'read',
		description:
			'List all event callbacks. Each event callback has callback_url, payload, response_code, response_message. Relationships to include: webhook, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'eventCallbacks.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the event callback. The event stores of an event callback, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'eventStores.get': {
		riskLevel: 'read',
		description:
			'Retrieve an event store. Returns resource_type, resource_id, event, payload, who.',
	},
	'events.get': {
		riskLevel: 'read',
		description:
			'Retrieve an event. Returns name; include any of webhooks, last_event_callbacks, event_stores.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'List all events. Each event has name. Relationships to include: webhooks, last_event_callbacks, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'events.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the event. The event stores of an event, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'events.listLastEventCallbacks': {
		riskLevel: 'read',
		description:
			'Retrieve the last event callbacks associated to the event. The last event callbacks of an event, as event callback records: page, filter and sort them as eventCallbacks.list does.',
	},
	'events.listWebhooks': {
		riskLevel: 'read',
		description:
			'Retrieve the webhooks associated to the event. The webhooks of an event, as webhook records: page, filter and sort them as webhooks.list does.',
	},
	'events.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update an event. Attributes: reference, reference_origin, metadata. Actions (send true): _trigger (force webhooks execution for this event). _trigger sends the event to its webhooks again: every subscriber acts on it a second time.',
	},
	'exports.create': {
		riskLevel: 'write',
		description:
			'Create an export. Attributes: resource_type (required), format, includes, fields, filters, dry_data, jwt_filters, reference, reference_origin, metadata.',
	},
	'exports.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an export: Commerce Layer removes it for good (there is no undo).',
	},
	'exports.download': {
		riskLevel: 'read',
		description:
			"Download the export file. Reads the export (status must be completed), fetches its gzipped file from Commerce Layer's storage on the server and returns the text (JSON or CSV) with its size, up to 5 MB uncompressed; the 5-minute storage link itself is never returned.",
	},
	'exports.get': {
		riskLevel: 'read',
		description:
			'Retrieve an export. Returns resource_type, format, status, includes, fields, filters, dry_data, jwt_filters, started_at, completed_at, estimated_completion_at, interrupted_at, records_count, processed_count and 2 more; include any of events, event_stores.',
	},
	'exports.list': {
		riskLevel: 'read',
		description:
			'List all exports. Each export has resource_type, format, status, includes, fields, filters, dry_data, jwt_filters, started_at, completed_at, estimated_completion_at, interrupted_at, records_count, processed_count and 2 more. Relationships to include: events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'exports.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the export. The event stores of an export, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'exports.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the export. The events of an export, as event records: page, filter and sort them as events.list does.',
	},
	'exports.update': {
		riskLevel: 'write',
		description:
			"Update an export. Attributes: reference, reference_origin, metadata. Actions (send true): _start (restart an 'interrupted' export); _interrupt (mark status as 'interrupted').",
	},
	'externalGateways.create': {
		riskLevel: 'destructive',
		description:
			"Create an external gateway. Attributes: name (required), force_payments, idempotency_window_mins, reference, reference_origin, metadata, external_includes, authorize_url, capture_url, void_url, refund_url, token_url. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured. Commerce Layer sends order data to the URLs set here and acts on their answers (prices, validations, payments, promotions or taxes), signed with a shared secret the plugin leaves out of answers.",
	},
	'externalGateways.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an external gateway: Commerce Layer removes it for good (there is no undo).',
	},
	'externalGateways.get': {
		riskLevel: 'read',
		description:
			'Retrieve an external gateway. Returns name, force_payments, idempotency_window_mins, credential_keys, disabled_at, circuit_state, circuit_failure_count, external_includes, authorize_url, capture_url, void_url, refund_url, token_url; include any of event_stores.',
	},
	'externalGateways.list': {
		riskLevel: 'read',
		description:
			'List all external gateways. Each external gateway has name, force_payments, idempotency_window_mins, credential_keys, disabled_at, circuit_state, circuit_failure_count, external_includes, authorize_url, capture_url, void_url, refund_url, token_url. Relationships to include: event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'externalGateways.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the external gateway. The event stores of an external gateway, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'externalGateways.update': {
		riskLevel: 'destructive',
		description:
			"Update an external gateway. Attributes: name, force_payments, idempotency_window_mins, reference, reference_origin, metadata, external_includes, authorize_url, capture_url, void_url, refund_url, token_url. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _reset_circuit (reset the circuit breaker associated to this resource to 'closed' state and zero failures count). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured. Commerce Layer sends order data to the URLs set here and acts on their answers (prices, validations, payments, promotions or taxes), signed with a shared secret the plugin leaves out of answers.",
	},
	'externalPayments.create': {
		riskLevel: 'write',
		description:
			'Create an external payment. Attributes: payment_source_token (required), options, reference, reference_origin, metadata. Relationships: order (required).',
	},
	'externalPayments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an external payment: Commerce Layer removes it for good (there is no undo).',
	},
	'externalPayments.get': {
		riskLevel: 'read',
		description:
			'Retrieve an external payment. Returns payment_source_token, options, payment_instrument; include any of order, wallet, event_stores.',
	},
	'externalPayments.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the external payment. The order of an external payment, as one order record (include and fields as orders.get takes them).',
	},
	'externalPayments.getWallet': {
		riskLevel: 'read',
		description:
			'Retrieve the wallet associated to the external payment. The wallet of an external payment, as one customer payment source record (include and fields as customerPaymentSources.get takes them).',
	},
	'externalPayments.list': {
		riskLevel: 'read',
		description:
			'List all external payments. Each external payment has payment_source_token, options, payment_instrument. Relationships to include: order, wallet, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'externalPayments.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the external payment. The event stores of an external payment, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'externalPayments.update': {
		riskLevel: 'write',
		description:
			'Update an external payment. Attributes: options, reference, reference_origin, metadata. Relationships: order.',
	},
	'externalPromotions.create': {
		riskLevel: 'destructive',
		description:
			'Create an external promotion. Attributes: name (required), currency_code, exclusive, priority, starts_at (required), expires_at (required), total_usage_limit, reference, reference_origin, metadata, external_includes, promotion_url (required). Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: market, sku_list, tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it. Commerce Layer sends order data to the URLs set here and acts on their answers (prices, validations, payments, promotions or taxes), signed with a shared secret the plugin leaves out of answers.',
	},
	'externalPromotions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an external promotion: Commerce Layer removes it for good (there is no undo).',
	},
	'externalPromotions.get': {
		riskLevel: 'read',
		description:
			'Retrieve an external promotion. Returns name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 5 more; include any of market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores, skus.',
	},
	'externalPromotions.getCouponCodesPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the coupon codes promotion rule associated to the external promotion. The coupon codes promotion rule of an external promotion, as one coupon codes promotion rule record (include and fields as couponCodesPromotionRules.get takes them).',
	},
	'externalPromotions.getCustomPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the custom promotion rule associated to the external promotion. The custom promotion rule of an external promotion, as one custom promotion rule record (include and fields as customPromotionRules.get takes them).',
	},
	'externalPromotions.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the external promotion. The market of an external promotion, as one market record (include and fields as markets.get takes them).',
	},
	'externalPromotions.getOrderAmountPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the order amount promotion rule associated to the external promotion. The order amount promotion rule of an external promotion, as one order amount promotion rule record (include and fields as orderAmountPromotionRules.get takes them).',
	},
	'externalPromotions.getSkuList': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list associated to the external promotion. The sku list of an external promotion, as one sku list record (include and fields as skuLists.get takes them).',
	},
	'externalPromotions.getSkuListPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list promotion rule associated to the external promotion. The sku list promotion rule of an external promotion, as one sku list promotion rule record (include and fields as skuListPromotionRules.get takes them).',
	},
	'externalPromotions.list': {
		riskLevel: 'read',
		description:
			'List all external promotions. Each external promotion has name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 5 more. Relationships to include: market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores, skus. Sorts by any attribute above (`-created_at`).',
	},
	'externalPromotions.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the external promotion. The attachments of an external promotion, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'externalPromotions.listCoupons': {
		riskLevel: 'read',
		description:
			'Retrieve the coupons associated to the external promotion. The coupons of an external promotion, as coupon records: page, filter and sort them as coupons.list does.',
	},
	'externalPromotions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the external promotion. The event stores of an external promotion, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'externalPromotions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the external promotion. The events of an external promotion, as event records: page, filter and sort them as events.list does.',
	},
	'externalPromotions.listSkus': {
		riskLevel: 'read',
		description:
			'Retrieve the skus associated to the external promotion. The skus of an external promotion, as sku records: page, filter and sort them as skus.list does.',
	},
	'externalPromotions.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the external promotion. The tags of an external promotion, as tag records: page, filter and sort them as tags.list does.',
	},
	'externalPromotions.update': {
		riskLevel: 'destructive',
		description:
			"Update an external promotion. Attributes: name, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, reference, reference_origin, metadata, external_includes, promotion_url. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _reset_circuit (reset the circuit breaker associated to this resource to 'closed' state and zero failures count). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: market, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it. Commerce Layer sends order data to the URLs set here and acts on their answers (prices, validations, payments, promotions or taxes), signed with a shared secret the plugin leaves out of answers.",
	},
	'externalTaxCalculators.create': {
		riskLevel: 'destructive',
		description:
			'Create an external tax calculator. Attributes: name (required), reference, reference_origin, metadata, external_includes, tax_calculator_url (required). Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses). Commerce Layer sends order data to the URLs set here and acts on their answers (prices, validations, payments, promotions or taxes), signed with a shared secret the plugin leaves out of answers.',
	},
	'externalTaxCalculators.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an external tax calculator: Commerce Layer removes it for good (there is no undo).',
	},
	'externalTaxCalculators.get': {
		riskLevel: 'read',
		description:
			'Retrieve an external tax calculator. Returns name, type, circuit_state, circuit_failure_count, external_includes, tax_calculator_url; include any of markets, attachments, events, event_stores.',
	},
	'externalTaxCalculators.list': {
		riskLevel: 'read',
		description:
			'List all external tax calculators. Each external tax calculator has name, type, circuit_state, circuit_failure_count, external_includes, tax_calculator_url. Relationships to include: markets, attachments, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'externalTaxCalculators.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the external tax calculator. The attachments of an external tax calculator, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'externalTaxCalculators.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the external tax calculator. The event stores of an external tax calculator, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'externalTaxCalculators.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the external tax calculator. The events of an external tax calculator, as event records: page, filter and sort them as events.list does.',
	},
	'externalTaxCalculators.listMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the markets associated to the external tax calculator. The markets of an external tax calculator, as market records: page, filter and sort them as markets.list does.',
	},
	'externalTaxCalculators.update': {
		riskLevel: 'destructive',
		description:
			"Update an external tax calculator. Attributes: name, reference, reference_origin, metadata, external_includes, tax_calculator_url. Actions (send true): _reset_circuit (reset the circuit breaker associated to this resource to 'closed' state and zero failures count). Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses). Commerce Layer sends order data to the URLs set here and acts on their answers (prices, validations, payments, promotions or taxes), signed with a shared secret the plugin leaves out of answers.",
	},
	'fixedAmountPromotions.create': {
		riskLevel: 'destructive',
		description:
			'Create a fixed amount promotion. Attributes: name (required), currency_code, exclusive, priority, starts_at (required), expires_at (required), total_usage_limit, reference, reference_origin, metadata, fixed_amount_cents (required). Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: market, sku_list, tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'fixedAmountPromotions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a fixed amount promotion: Commerce Layer removes it for good (there is no undo).',
	},
	'fixedAmountPromotions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a fixed amount promotion. Returns name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 4 more; include any of market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores, skus.',
	},
	'fixedAmountPromotions.getCouponCodesPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the coupon codes promotion rule associated to the fixed amount promotion. The coupon codes promotion rule of a fixed amount promotion, as one coupon codes promotion rule record (include and fields as couponCodesPromotionRules.get takes them).',
	},
	'fixedAmountPromotions.getCustomPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the custom promotion rule associated to the fixed amount promotion. The custom promotion rule of a fixed amount promotion, as one custom promotion rule record (include and fields as customPromotionRules.get takes them).',
	},
	'fixedAmountPromotions.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the fixed amount promotion. The market of a fixed amount promotion, as one market record (include and fields as markets.get takes them).',
	},
	'fixedAmountPromotions.getOrderAmountPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the order amount promotion rule associated to the fixed amount promotion. The order amount promotion rule of a fixed amount promotion, as one order amount promotion rule record (include and fields as orderAmountPromotionRules.get takes them).',
	},
	'fixedAmountPromotions.getSkuList': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list associated to the fixed amount promotion. The sku list of a fixed amount promotion, as one sku list record (include and fields as skuLists.get takes them).',
	},
	'fixedAmountPromotions.getSkuListPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list promotion rule associated to the fixed amount promotion. The sku list promotion rule of a fixed amount promotion, as one sku list promotion rule record (include and fields as skuListPromotionRules.get takes them).',
	},
	'fixedAmountPromotions.list': {
		riskLevel: 'read',
		description:
			'List all fixed amount promotions. Each fixed amount promotion has name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 4 more. Relationships to include: market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores, skus. Sorts by any attribute above (`-created_at`).',
	},
	'fixedAmountPromotions.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the fixed amount promotion. The attachments of a fixed amount promotion, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'fixedAmountPromotions.listCoupons': {
		riskLevel: 'read',
		description:
			'Retrieve the coupons associated to the fixed amount promotion. The coupons of a fixed amount promotion, as coupon records: page, filter and sort them as coupons.list does.',
	},
	'fixedAmountPromotions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the fixed amount promotion. The event stores of a fixed amount promotion, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'fixedAmountPromotions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the fixed amount promotion. The events of a fixed amount promotion, as event records: page, filter and sort them as events.list does.',
	},
	'fixedAmountPromotions.listSkus': {
		riskLevel: 'read',
		description:
			'Retrieve the skus associated to the fixed amount promotion. The skus of a fixed amount promotion, as sku records: page, filter and sort them as skus.list does.',
	},
	'fixedAmountPromotions.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the fixed amount promotion. The tags of a fixed amount promotion, as tag records: page, filter and sort them as tags.list does.',
	},
	'fixedAmountPromotions.update': {
		riskLevel: 'destructive',
		description:
			'Update a fixed amount promotion. Attributes: name, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, reference, reference_origin, metadata, fixed_amount_cents. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: market, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'fixedPricePromotions.create': {
		riskLevel: 'destructive',
		description:
			'Create a fixed price promotion. Attributes: name (required), currency_code, exclusive, priority, starts_at (required), expires_at (required), total_usage_limit, reference, reference_origin, metadata, fixed_amount_cents (required). Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: market, sku_list (required), tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'fixedPricePromotions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a fixed price promotion: Commerce Layer removes it for good (there is no undo).',
	},
	'fixedPricePromotions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a fixed price promotion. Returns name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 4 more; include any of market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores, skus.',
	},
	'fixedPricePromotions.getCouponCodesPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the coupon codes promotion rule associated to the fixed price promotion. The coupon codes promotion rule of a fixed price promotion, as one coupon codes promotion rule record (include and fields as couponCodesPromotionRules.get takes them).',
	},
	'fixedPricePromotions.getCustomPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the custom promotion rule associated to the fixed price promotion. The custom promotion rule of a fixed price promotion, as one custom promotion rule record (include and fields as customPromotionRules.get takes them).',
	},
	'fixedPricePromotions.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the fixed price promotion. The market of a fixed price promotion, as one market record (include and fields as markets.get takes them).',
	},
	'fixedPricePromotions.getOrderAmountPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the order amount promotion rule associated to the fixed price promotion. The order amount promotion rule of a fixed price promotion, as one order amount promotion rule record (include and fields as orderAmountPromotionRules.get takes them).',
	},
	'fixedPricePromotions.getSkuList': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list associated to the fixed price promotion. The sku list of a fixed price promotion, as one sku list record (include and fields as skuLists.get takes them).',
	},
	'fixedPricePromotions.getSkuListPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list promotion rule associated to the fixed price promotion. The sku list promotion rule of a fixed price promotion, as one sku list promotion rule record (include and fields as skuListPromotionRules.get takes them).',
	},
	'fixedPricePromotions.list': {
		riskLevel: 'read',
		description:
			'List all fixed price promotions. Each fixed price promotion has name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 4 more. Relationships to include: market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores, skus. Sorts by any attribute above (`-created_at`).',
	},
	'fixedPricePromotions.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the fixed price promotion. The attachments of a fixed price promotion, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'fixedPricePromotions.listCoupons': {
		riskLevel: 'read',
		description:
			'Retrieve the coupons associated to the fixed price promotion. The coupons of a fixed price promotion, as coupon records: page, filter and sort them as coupons.list does.',
	},
	'fixedPricePromotions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the fixed price promotion. The event stores of a fixed price promotion, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'fixedPricePromotions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the fixed price promotion. The events of a fixed price promotion, as event records: page, filter and sort them as events.list does.',
	},
	'fixedPricePromotions.listSkus': {
		riskLevel: 'read',
		description:
			'Retrieve the skus associated to the fixed price promotion. The skus of a fixed price promotion, as sku records: page, filter and sort them as skus.list does.',
	},
	'fixedPricePromotions.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the fixed price promotion. The tags of a fixed price promotion, as tag records: page, filter and sort them as tags.list does.',
	},
	'fixedPricePromotions.update': {
		riskLevel: 'destructive',
		description:
			'Update a fixed price promotion. Attributes: name, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, reference, reference_origin, metadata, fixed_amount_cents. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: market, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'flexPromotions.create': {
		riskLevel: 'destructive',
		description:
			'Create a flex promotion. Attributes: name (required), exclusive, priority, starts_at (required), expires_at (required), total_usage_limit, rules (required), reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'flexPromotions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a flex promotion: Commerce Layer removes it for good (there is no undo).',
	},
	'flexPromotions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a flex promotion. Returns name, type, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, active, status, rules, rule_outcomes, disabled_at, resource_payload; include any of coupon_codes_promotion_rule, coupons, attachments, events, tags, event_stores.',
	},
	'flexPromotions.getCouponCodesPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the coupon codes promotion rule associated to the flex promotion. The coupon codes promotion rule of a flex promotion, as one coupon codes promotion rule record (include and fields as couponCodesPromotionRules.get takes them).',
	},
	'flexPromotions.list': {
		riskLevel: 'read',
		description:
			'List all flex promotions. Each flex promotion has name, type, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, active, status, rules, rule_outcomes, disabled_at, resource_payload. Relationships to include: coupon_codes_promotion_rule, coupons, attachments, events, tags, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'flexPromotions.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the flex promotion. The attachments of a flex promotion, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'flexPromotions.listCoupons': {
		riskLevel: 'read',
		description:
			'Retrieve the coupons associated to the flex promotion. The coupons of a flex promotion, as coupon records: page, filter and sort them as coupons.list does.',
	},
	'flexPromotions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the flex promotion. The event stores of a flex promotion, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'flexPromotions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the flex promotion. The events of a flex promotion, as event records: page, filter and sort them as events.list does.',
	},
	'flexPromotions.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the flex promotion. The tags of a flex promotion, as tag records: page, filter and sort them as tags.list does.',
	},
	'flexPromotions.update': {
		riskLevel: 'destructive',
		description:
			'Update a flex promotion. Attributes: name, exclusive, priority, starts_at, expires_at, total_usage_limit, rules, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: coupon_codes_promotion_rule, tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'freeGiftPromotions.create': {
		riskLevel: 'destructive',
		description:
			'Create a free gift promotion. Attributes: name (required), currency_code, exclusive, priority, starts_at (required), expires_at (required), total_usage_limit, reference, reference_origin, metadata, max_quantity. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: market, sku_list (required), tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'freeGiftPromotions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a free gift promotion: Commerce Layer removes it for good (there is no undo).',
	},
	'freeGiftPromotions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a free gift promotion. Returns name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 2 more; include any of market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores, skus.',
	},
	'freeGiftPromotions.getCouponCodesPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the coupon codes promotion rule associated to the free gift promotion. The coupon codes promotion rule of a free gift promotion, as one coupon codes promotion rule record (include and fields as couponCodesPromotionRules.get takes them).',
	},
	'freeGiftPromotions.getCustomPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the custom promotion rule associated to the free gift promotion. The custom promotion rule of a free gift promotion, as one custom promotion rule record (include and fields as customPromotionRules.get takes them).',
	},
	'freeGiftPromotions.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the free gift promotion. The market of a free gift promotion, as one market record (include and fields as markets.get takes them).',
	},
	'freeGiftPromotions.getOrderAmountPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the order amount promotion rule associated to the free gift promotion. The order amount promotion rule of a free gift promotion, as one order amount promotion rule record (include and fields as orderAmountPromotionRules.get takes them).',
	},
	'freeGiftPromotions.getSkuList': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list associated to the free gift promotion. The sku list of a free gift promotion, as one sku list record (include and fields as skuLists.get takes them).',
	},
	'freeGiftPromotions.getSkuListPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list promotion rule associated to the free gift promotion. The sku list promotion rule of a free gift promotion, as one sku list promotion rule record (include and fields as skuListPromotionRules.get takes them).',
	},
	'freeGiftPromotions.list': {
		riskLevel: 'read',
		description:
			'List all free gift promotions. Each free gift promotion has name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 2 more. Relationships to include: market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores, skus. Sorts by any attribute above (`-created_at`).',
	},
	'freeGiftPromotions.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the free gift promotion. The attachments of a free gift promotion, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'freeGiftPromotions.listCoupons': {
		riskLevel: 'read',
		description:
			'Retrieve the coupons associated to the free gift promotion. The coupons of a free gift promotion, as coupon records: page, filter and sort them as coupons.list does.',
	},
	'freeGiftPromotions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the free gift promotion. The event stores of a free gift promotion, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'freeGiftPromotions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the free gift promotion. The events of a free gift promotion, as event records: page, filter and sort them as events.list does.',
	},
	'freeGiftPromotions.listSkus': {
		riskLevel: 'read',
		description:
			'Retrieve the skus associated to the free gift promotion. The skus of a free gift promotion, as sku records: page, filter and sort them as skus.list does.',
	},
	'freeGiftPromotions.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the free gift promotion. The tags of a free gift promotion, as tag records: page, filter and sort them as tags.list does.',
	},
	'freeGiftPromotions.update': {
		riskLevel: 'destructive',
		description:
			'Update a free gift promotion. Attributes: name, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, reference, reference_origin, metadata, max_quantity. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: market, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'freeShippingPromotions.create': {
		riskLevel: 'destructive',
		description:
			'Create a free shipping promotion. Attributes: name (required), currency_code, exclusive, priority, starts_at (required), expires_at (required), total_usage_limit, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: market, sku_list, tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'freeShippingPromotions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a free shipping promotion: Commerce Layer removes it for good (there is no undo).',
	},
	'freeShippingPromotions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a free shipping promotion. Returns name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 1 more; include any of market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores.',
	},
	'freeShippingPromotions.getCouponCodesPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the coupon codes promotion rule associated to the free shipping promotion. The coupon codes promotion rule of a free shipping promotion, as one coupon codes promotion rule record (include and fields as couponCodesPromotionRules.get takes them).',
	},
	'freeShippingPromotions.getCustomPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the custom promotion rule associated to the free shipping promotion. The custom promotion rule of a free shipping promotion, as one custom promotion rule record (include and fields as customPromotionRules.get takes them).',
	},
	'freeShippingPromotions.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the free shipping promotion. The market of a free shipping promotion, as one market record (include and fields as markets.get takes them).',
	},
	'freeShippingPromotions.getOrderAmountPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the order amount promotion rule associated to the free shipping promotion. The order amount promotion rule of a free shipping promotion, as one order amount promotion rule record (include and fields as orderAmountPromotionRules.get takes them).',
	},
	'freeShippingPromotions.getSkuList': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list associated to the free shipping promotion. The sku list of a free shipping promotion, as one sku list record (include and fields as skuLists.get takes them).',
	},
	'freeShippingPromotions.getSkuListPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list promotion rule associated to the free shipping promotion. The sku list promotion rule of a free shipping promotion, as one sku list promotion rule record (include and fields as skuListPromotionRules.get takes them).',
	},
	'freeShippingPromotions.list': {
		riskLevel: 'read',
		description:
			'List all free shipping promotions. Each free shipping promotion has name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 1 more. Relationships to include: market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'freeShippingPromotions.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the free shipping promotion. The attachments of a free shipping promotion, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'freeShippingPromotions.listCoupons': {
		riskLevel: 'read',
		description:
			'Retrieve the coupons associated to the free shipping promotion. The coupons of a free shipping promotion, as coupon records: page, filter and sort them as coupons.list does.',
	},
	'freeShippingPromotions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the free shipping promotion. The event stores of a free shipping promotion, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'freeShippingPromotions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the free shipping promotion. The events of a free shipping promotion, as event records: page, filter and sort them as events.list does.',
	},
	'freeShippingPromotions.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the free shipping promotion. The tags of a free shipping promotion, as tag records: page, filter and sort them as tags.list does.',
	},
	'freeShippingPromotions.update': {
		riskLevel: 'destructive',
		description:
			'Update a free shipping promotion. Attributes: name, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: market, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'geocoders.get': {
		riskLevel: 'read',
		description:
			'Retrieve a geocoder. Returns name, type; include any of markets, addresses, attachments, event_stores.',
	},
	'geocoders.list': {
		riskLevel: 'read',
		description:
			'List all geocoders. Each geocoder has name, type. Relationships to include: markets, addresses, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'geocoders.listAddresses': {
		riskLevel: 'read',
		description:
			'Retrieve the addresses associated to the geocoder. The addresses of a geocoder, as address records: page, filter and sort them as addresses.list does.',
	},
	'geocoders.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the geocoder. The attachments of a geocoder, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'geocoders.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the geocoder. The event stores of a geocoder, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'geocoders.listMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the markets associated to the geocoder. The markets of a geocoder, as market records: page, filter and sort them as markets.list does.',
	},
	'giftCardRecipients.create': {
		riskLevel: 'write',
		description:
			'Create a gift card recipient. Attributes: email (required), first_name, last_name, reference, reference_origin, metadata. Relationships: customer.',
	},
	'giftCardRecipients.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a gift card recipient: Commerce Layer removes it for good (there is no undo).',
	},
	'giftCardRecipients.get': {
		riskLevel: 'read',
		description:
			'Retrieve a gift card recipient. Returns email, first_name, last_name; include any of customer, event_stores, attachments.',
	},
	'giftCardRecipients.getCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the customer associated to the gift card recipient. The customer of a gift card recipient, as one customer record (include and fields as customers.get takes them).',
	},
	'giftCardRecipients.list': {
		riskLevel: 'read',
		description:
			'List all gift card recipients. Each gift card recipient has email, first_name, last_name. Relationships to include: customer, event_stores, attachments. Sorts by any attribute above (`-created_at`).',
	},
	'giftCardRecipients.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the gift card recipient. The attachments of a gift card recipient, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'giftCardRecipients.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the gift card recipient. The event stores of a gift card recipient, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'giftCardRecipients.update': {
		riskLevel: 'write',
		description:
			'Update a gift card recipient. Attributes: email, first_name, last_name, reference, reference_origin, metadata. Relationships: customer.',
	},
	'giftCards.create': {
		riskLevel: 'destructive',
		description:
			'Create a gift card. Attributes: code, currency_code, balance_cents (required), balance_max_cents, single_use, rechargeable, distribute_discount, image_url, expires_at, recipient_email, reference, reference_origin, metadata. Relationships: market, gift_card_recipient, tags. A gift card is spendable value: whoever has its code can pay with its balance.',
	},
	'giftCards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a gift card: Commerce Layer removes it for good (there is no undo).',
	},
	'giftCards.get': {
		riskLevel: 'read',
		description:
			'Retrieve a gift card. Returns status, code, currency_code, initial_balance_cents, initial_balance_float, formatted_initial_balance, balance_cents, balance_float, formatted_balance, balance_max_cents, balance_max_float, formatted_balance_max, balance_log, usage_log and 6 more; include any of market, gift_card_recipient, attachments, events, tags, event_stores.',
	},
	'giftCards.getGiftCardRecipient': {
		riskLevel: 'read',
		description:
			'Retrieve the gift card recipient associated to the gift card. The gift card recipient of a gift card, as one gift card recipient record (include and fields as giftCardRecipients.get takes them).',
	},
	'giftCards.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the gift card. The market of a gift card, as one market record (include and fields as markets.get takes them).',
	},
	'giftCards.list': {
		riskLevel: 'read',
		description:
			'List all gift cards. Each gift card has status, code, currency_code, initial_balance_cents, initial_balance_float, formatted_initial_balance, balance_cents, balance_float, formatted_balance, balance_max_cents, balance_max_float, formatted_balance_max, balance_log, usage_log and 6 more. Relationships to include: market, gift_card_recipient, attachments, events, tags, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'giftCards.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the gift card. The attachments of a gift card, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'giftCards.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the gift card. The event stores of a gift card, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'giftCards.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the gift card. The events of a gift card, as event records: page, filter and sort them as events.list does.',
	},
	'giftCards.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the gift card. The tags of a gift card, as tag records: page, filter and sort them as tags.list does.',
	},
	'giftCards.update': {
		riskLevel: 'destructive',
		description:
			'Update a gift card. Attributes: currency_code, balance_cents, balance_max_cents, single_use, rechargeable, distribute_discount, image_url, expires_at, recipient_email, reference, reference_origin, metadata. Actions (send true): _purchase (confirm a draft gift card); _activate (activate a gift card); _deactivate (deactivate a gift card); _balance_change_cents (the balance change, in cents). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: market, gift_card_recipient, tags. A gift card is spendable value: whoever has its code can pay with its balance.',
	},
	'googleGeocoders.create': {
		riskLevel: 'destructive',
		description:
			'Create a google geocoder. Attributes: name (required), reference, reference_origin, metadata, api_key (required). Stores a third-party credential that Commerce Layer uses (and that service bills) on every call it makes for the organization.',
	},
	'googleGeocoders.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a google geocoder: Commerce Layer removes it for good (there is no undo).',
	},
	'googleGeocoders.get': {
		riskLevel: 'read',
		description:
			'Retrieve a google geocoder. Returns name, type; include any of markets, addresses, attachments, event_stores.',
	},
	'googleGeocoders.list': {
		riskLevel: 'read',
		description:
			'List all google geocoders. Each google geocoder has name, type. Relationships to include: markets, addresses, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'googleGeocoders.listAddresses': {
		riskLevel: 'read',
		description:
			'Retrieve the addresses associated to the google geocoder. The addresses of a google geocoder, as address records: page, filter and sort them as addresses.list does.',
	},
	'googleGeocoders.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the google geocoder. The attachments of a google geocoder, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'googleGeocoders.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the google geocoder. The event stores of a google geocoder, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'googleGeocoders.listMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the markets associated to the google geocoder. The markets of a google geocoder, as market records: page, filter and sort them as markets.list does.',
	},
	'googleGeocoders.update': {
		riskLevel: 'destructive',
		description:
			'Update a google geocoder. Attributes: name, reference, reference_origin, metadata, api_key. Stores a third-party credential that Commerce Layer uses (and that service bills) on every call it makes for the organization.',
	},
	'imports.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create an import. Attributes: resource_type (required), format, parent_resource_id, inputs (required), skip_errors, reference, reference_origin, metadata. Creates or updates up to 10,000 records of the type in one go, overwriting existing ones by id.',
	},
	'imports.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an import: Commerce Layer removes it for good (there is no undo).',
	},
	'imports.download': {
		riskLevel: 'read',
		description:
			"Download the import file. Reads the import (status must be completed), fetches its gzipped file from Commerce Layer's storage on the server and returns the text (JSON or CSV) with its size, up to 5 MB uncompressed; the 5-minute storage link itself is never returned.",
	},
	'imports.get': {
		riskLevel: 'read',
		description:
			'Retrieve an import. Returns resource_type, format, parent_resource_id, status, started_at, completed_at, interrupted_at, inputs, inputs_size, errors_count, warnings_count, processed_count, errors_log, warnings_log and 1 more; include any of events, event_stores.',
	},
	'imports.list': {
		riskLevel: 'read',
		description:
			'List all imports. Each import has resource_type, format, parent_resource_id, status, started_at, completed_at, interrupted_at, inputs, inputs_size, errors_count, warnings_count, processed_count, errors_log, warnings_log and 1 more. Relationships to include: events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'imports.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the import. The event stores of an import, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'imports.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the import. The events of an import, as event records: page, filter and sort them as events.list does.',
	},
	'imports.update': {
		riskLevel: 'write',
		description:
			"Update an import. Attributes: reference, reference_origin, metadata. Actions (send true): _interrupt (mark status as 'interrupted').",
	},
	'inStockSubscriptions.create': {
		riskLevel: 'write',
		description:
			'Create an in stock subscription. Attributes: customer_email, sku_code, stock_threshold, reference, reference_origin, metadata. Relationships: market (required), customer (required), sku (required).',
	},
	'inStockSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an in stock subscription: Commerce Layer removes it for good (there is no undo).',
	},
	'inStockSubscriptions.get': {
		riskLevel: 'read',
		description:
			'Retrieve an in stock subscription. Returns status, customer_email, sku_code, stock_threshold; include any of market, customer, sku, events, event_stores.',
	},
	'inStockSubscriptions.getCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the customer associated to the in stock subscription. The customer of an in stock subscription, as one customer record (include and fields as customers.get takes them).',
	},
	'inStockSubscriptions.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the in stock subscription. The market of an in stock subscription, as one market record (include and fields as markets.get takes them).',
	},
	'inStockSubscriptions.getSku': {
		riskLevel: 'read',
		description:
			'Retrieve the sku associated to the in stock subscription. The sku of an in stock subscription, as one sku record (include and fields as skus.get takes them).',
	},
	'inStockSubscriptions.list': {
		riskLevel: 'read',
		description:
			'List all in stock subscriptions. Each in stock subscription has status, customer_email, sku_code, stock_threshold. Relationships to include: market, customer, sku, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'inStockSubscriptions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the in stock subscription. The event stores of an in stock subscription, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'inStockSubscriptions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the in stock subscription. The events of an in stock subscription, as event records: page, filter and sort them as events.list does.',
	},
	'inStockSubscriptions.update': {
		riskLevel: 'write',
		description:
			'Update an in stock subscription. Attributes: sku_code, stock_threshold, reference, reference_origin, metadata. Actions (send true): _activate (activate an inactive subscription); _deactivate (dactivate an active subscription). Relationships: market, customer, sku.',
	},
	'inventoryModels.create': {
		riskLevel: 'write',
		description:
			'Create an inventory model. Attributes: name (required), strategy, stock_locations_cutoff, stock_reservation_cutoff, put_stock_transfers_on_hold, manual_stock_decrement, reference, reference_origin, metadata.',
	},
	'inventoryModels.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an inventory model: Commerce Layer removes it for good (there is no undo).',
	},
	'inventoryModels.get': {
		riskLevel: 'read',
		description:
			'Retrieve an inventory model. Returns name, strategy, stock_locations_cutoff, stock_reservation_cutoff, put_stock_transfers_on_hold, manual_stock_decrement; include any of inventory_stock_locations, inventory_return_locations, attachments, event_stores.',
	},
	'inventoryModels.list': {
		riskLevel: 'read',
		description:
			'List all inventory models. Each inventory model has name, strategy, stock_locations_cutoff, stock_reservation_cutoff, put_stock_transfers_on_hold, manual_stock_decrement. Relationships to include: inventory_stock_locations, inventory_return_locations, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'inventoryModels.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the inventory model. The attachments of an inventory model, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'inventoryModels.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the inventory model. The event stores of an inventory model, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'inventoryModels.listInventoryReturnLocations': {
		riskLevel: 'read',
		description:
			'Retrieve the inventory return locations associated to the inventory model. The inventory return locations of an inventory model, as inventory return location records: page, filter and sort them as inventoryReturnLocations.list does.',
	},
	'inventoryModels.listInventoryStockLocations': {
		riskLevel: 'read',
		description:
			'Retrieve the inventory stock locations associated to the inventory model. The inventory stock locations of an inventory model, as inventory stock location records: page, filter and sort them as inventoryStockLocations.list does.',
	},
	'inventoryModels.update': {
		riskLevel: 'write',
		description:
			'Update an inventory model. Attributes: name, strategy, stock_locations_cutoff, stock_reservation_cutoff, put_stock_transfers_on_hold, manual_stock_decrement, reference, reference_origin, metadata.',
	},
	'inventoryReturnLocations.create': {
		riskLevel: 'write',
		description:
			'Create an inventory return location. Attributes: priority (required), reference, reference_origin, metadata. Relationships: stock_location (required), inventory_model (required).',
	},
	'inventoryReturnLocations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an inventory return location: Commerce Layer removes it for good (there is no undo).',
	},
	'inventoryReturnLocations.get': {
		riskLevel: 'read',
		description:
			'Retrieve an inventory return location. Returns priority; include any of stock_location, inventory_model, event_stores.',
	},
	'inventoryReturnLocations.getInventoryModel': {
		riskLevel: 'read',
		description:
			'Retrieve the inventory model associated to the inventory return location. The inventory model of an inventory return location, as one inventory model record (include and fields as inventoryModels.get takes them).',
	},
	'inventoryReturnLocations.getStockLocation': {
		riskLevel: 'read',
		description:
			'Retrieve the stock location associated to the inventory return location. The stock location of an inventory return location, as one stock location record (include and fields as stockLocations.get takes them).',
	},
	'inventoryReturnLocations.list': {
		riskLevel: 'read',
		description:
			'List all inventory return locations. Each inventory return location has priority. Relationships to include: stock_location, inventory_model, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'inventoryReturnLocations.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the inventory return location. The event stores of an inventory return location, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'inventoryReturnLocations.update': {
		riskLevel: 'write',
		description:
			'Update an inventory return location. Attributes: priority, reference, reference_origin, metadata. Relationships: stock_location, inventory_model.',
	},
	'inventoryStockLocations.create': {
		riskLevel: 'write',
		description:
			'Create an inventory stock location. Attributes: priority (required), on_hold, reference, reference_origin, metadata. Relationships: stock_location (required), inventory_model (required).',
	},
	'inventoryStockLocations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an inventory stock location: Commerce Layer removes it for good (there is no undo).',
	},
	'inventoryStockLocations.get': {
		riskLevel: 'read',
		description:
			'Retrieve an inventory stock location. Returns priority, on_hold; include any of stock_location, inventory_model, event_stores.',
	},
	'inventoryStockLocations.getInventoryModel': {
		riskLevel: 'read',
		description:
			'Retrieve the inventory model associated to the inventory stock location. The inventory model of an inventory stock location, as one inventory model record (include and fields as inventoryModels.get takes them).',
	},
	'inventoryStockLocations.getStockLocation': {
		riskLevel: 'read',
		description:
			'Retrieve the stock location associated to the inventory stock location. The stock location of an inventory stock location, as one stock location record (include and fields as stockLocations.get takes them).',
	},
	'inventoryStockLocations.list': {
		riskLevel: 'read',
		description:
			'List all inventory stock locations. Each inventory stock location has priority, on_hold. Relationships to include: stock_location, inventory_model, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'inventoryStockLocations.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the inventory stock location. The event stores of an inventory stock location, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'inventoryStockLocations.update': {
		riskLevel: 'write',
		description:
			'Update an inventory stock location. Attributes: priority, on_hold, reference, reference_origin, metadata. Relationships: stock_location, inventory_model.',
	},
	'klarnaGateways.create': {
		riskLevel: 'destructive',
		description:
			"Create a klarna gateway. Attributes: name (required), force_payments, idempotency_window_mins, reference, reference_origin, metadata, country_code (required), api_key (required), api_secret (required). Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'klarnaGateways.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a klarna gateway: Commerce Layer removes it for good (there is no undo).',
	},
	'klarnaGateways.get': {
		riskLevel: 'read',
		description:
			'Retrieve a klarna gateway. Returns name, force_payments, idempotency_window_mins, credential_keys, disabled_at; include any of event_stores.',
	},
	'klarnaGateways.list': {
		riskLevel: 'read',
		description:
			'List all klarna gateways. Each klarna gateway has name, force_payments, idempotency_window_mins, credential_keys, disabled_at. Relationships to include: event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'klarnaGateways.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the klarna gateway. The event stores of a klarna gateway, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'klarnaGateways.update': {
		riskLevel: 'destructive',
		description:
			"Update a klarna gateway. Attributes: name, force_payments, idempotency_window_mins, reference, reference_origin, metadata, country_code, api_key, api_secret. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'klarnaPayments.create': {
		riskLevel: 'write',
		description:
			'Create a klarna payment. Attributes: reference, reference_origin, metadata. Relationships: order (required).',
	},
	'klarnaPayments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a klarna payment: Commerce Layer removes it for good (there is no undo).',
	},
	'klarnaPayments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a klarna payment. Returns session_id, payment_methods, mismatched_amounts, payment_instrument; include any of order, event_stores.',
	},
	'klarnaPayments.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the klarna payment. The order of a klarna payment, as one order record (include and fields as orders.get takes them).',
	},
	'klarnaPayments.list': {
		riskLevel: 'read',
		description:
			'List all klarna payments. Each klarna payment has session_id, payment_methods, mismatched_amounts, payment_instrument. Relationships to include: order, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'klarnaPayments.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the klarna payment. The event stores of a klarna payment, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'klarnaPayments.update': {
		riskLevel: 'write',
		description:
			'Update a klarna payment. Attributes: auth_token, reference, reference_origin, metadata. Actions (send true): _update (update the payment session with fresh order data). Relationships: order.',
	},
	'lineItemOptions.create': {
		riskLevel: 'write',
		description:
			'Create a line item option. Attributes: name, quantity (required), unit_amount_cents, options (required), reference, reference_origin, metadata. Relationships: line_item (required), sku_option (required), tags.',
	},
	'lineItemOptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a line item option: Commerce Layer removes it for good (there is no undo).',
	},
	'lineItemOptions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a line item option. Returns name, quantity, currency_code, unit_amount_cents, unit_amount_float, formatted_unit_amount, total_amount_cents, total_amount_float, formatted_total_amount, delay_hours, delay_days, options; include any of line_item, sku_option, events, tags, event_stores.',
	},
	'lineItemOptions.getLineItem': {
		riskLevel: 'read',
		description:
			'Retrieve the line item associated to the line item option. The line item of a line item option, as one line item record (include and fields as lineItems.get takes them).',
	},
	'lineItemOptions.getSkuOption': {
		riskLevel: 'read',
		description:
			'Retrieve the sku option associated to the line item option. The sku option of a line item option, as one sku option record (include and fields as skuOptions.get takes them).',
	},
	'lineItemOptions.list': {
		riskLevel: 'read',
		description:
			'List all line item options. Each line item option has name, quantity, currency_code, unit_amount_cents, unit_amount_float, formatted_unit_amount, total_amount_cents, total_amount_float, formatted_total_amount, delay_hours, delay_days, options. Relationships to include: line_item, sku_option, events, tags, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'lineItemOptions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the line item option. The event stores of a line item option, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'lineItemOptions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the line item option. The events of a line item option, as event records: page, filter and sort them as events.list does.',
	},
	'lineItemOptions.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the line item option. The tags of a line item option, as tag records: page, filter and sort them as tags.list does.',
	},
	'lineItemOptions.update': {
		riskLevel: 'write',
		description:
			'Update a line item option. Attributes: name, quantity, unit_amount_cents, options, reference, reference_origin, metadata. Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: sku_option, tags.',
	},
	'lineItems.create': {
		riskLevel: 'write',
		description:
			"Create a line item. Attributes: sku_code, bundle_code, quantity (required), unit_amount_cents, compare_at_amount_cents, name, image_url, item_type, frequency, reference, reference_origin, metadata. Actions (send true): _external_price (when creating or updating a new line item, set this attribute to '1' if you want to inject the unit_amount_cents price from an external source); _update_quantity (when creating a new line item, set this attribute to '1' if you want to update the line item quantity (if present) instead of creating a new line item for the same SKU); _reserve_stock (reserve the stock for the line item's SKUs quantity); _reset_restocked_quantity (reset the quantity restocked by a return or by an order/shipment cancel). Relationships: order (required), item, tags.",
	},
	'lineItems.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a line item: Commerce Layer removes it for good (there is no undo).',
	},
	'lineItems.get': {
		riskLevel: 'read',
		description:
			'Retrieve a line item. Returns sku_code, bundle_code, quantity, _external_price, currency_code, unit_amount_cents, unit_amount_float, formatted_unit_amount, compare_at_amount_cents, compare_at_amount_float, formatted_compare_at_amount, options_amount_cents, options_amount_float, formatted_options_amount and 20 more; include any of order, item, sku, bundle, adjustment, gift_card, shipment, line_item_options, stock_reservations, stock_line_items, stock_transfers, attachments, notifications, events and 2 more.',
	},
	'lineItems.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the line item. The order of a line item, as one order record (include and fields as orders.get takes them).',
	},
	'lineItems.list': {
		riskLevel: 'read',
		description:
			'List all line items. Each line item has sku_code, bundle_code, quantity, _external_price, currency_code, unit_amount_cents, unit_amount_float, formatted_unit_amount, compare_at_amount_cents, compare_at_amount_float, formatted_compare_at_amount, options_amount_cents, options_amount_float, formatted_options_amount and 20 more. Relationships to include: order, item, sku, bundle, adjustment, gift_card, shipment, line_item_options, stock_reservations, stock_line_items, stock_transfers, attachments, notifications, events and 2 more. Sorts by any attribute above (`-created_at`).',
	},
	'lineItems.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the line item. The attachments of a line item, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'lineItems.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the line item. The event stores of a line item, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'lineItems.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the line item. The events of a line item, as event records: page, filter and sort them as events.list does.',
	},
	'lineItems.listLineItemOptions': {
		riskLevel: 'read',
		description:
			'Retrieve the line item options associated to the line item. The line item options of a line item, as line item option records: page, filter and sort them as lineItemOptions.list does.',
	},
	'lineItems.listNotifications': {
		riskLevel: 'read',
		description:
			'Retrieve the notifications associated to the line item. The notifications of a line item, as notification records: page, filter and sort them as notifications.list does.',
	},
	'lineItems.listStockLineItems': {
		riskLevel: 'read',
		description:
			'Retrieve the stock line items associated to the line item. The stock line items of a line item, as stock line item records: page, filter and sort them as stockLineItems.list does.',
	},
	'lineItems.listStockReservations': {
		riskLevel: 'read',
		description:
			'Retrieve the stock reservations associated to the line item. The stock reservations of a line item, as stock reservation records: page, filter and sort them as stockReservations.list does.',
	},
	'lineItems.listStockTransfers': {
		riskLevel: 'read',
		description:
			'Retrieve the stock transfers associated to the line item. The stock transfers of a line item, as stock transfer records: page, filter and sort them as stockTransfers.list does.',
	},
	'lineItems.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the line item. The tags of a line item, as tag records: page, filter and sort them as tags.list does.',
	},
	'lineItems.update': {
		riskLevel: 'write',
		description:
			"Update a line item. Attributes: sku_code, bundle_code, quantity, unit_amount_cents, compare_at_amount_cents, options_amount_cents, name, image_url, frequency, reference, reference_origin, metadata. Actions (send true): _external_price (when creating or updating a new line item, set this attribute to '1' if you want to inject the unit_amount_cents price from an external source); _reserve_stock (reserve the stock for the line item's SKUs quantity); _reset_restocked_quantity (reset the quantity restocked by a return or by an order/shipment cancel); _reset_circuit (reset the circuit breaker associated to this resource to 'closed' state and zero failures count). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: tags.",
	},
	'links.create': {
		riskLevel: 'destructive',
		description:
			"Create a link. Attributes: name (required), client_id (required), scope (required), starts_at, expires_at, domain, item_type, params, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: item (required). The url is a public link that opens the market or item list with the link's own sales-channel access for whoever has it, until it expires.",
	},
	'links.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a link: Commerce Layer removes it for good (there is no undo).',
	},
	'links.get': {
		riskLevel: 'read',
		description:
			'Retrieve a link. Returns name, client_id, scope, starts_at, expires_at, active, status, domain, url, item_type, params, disabled_at; include any of item, events, event_stores.',
	},
	'links.list': {
		riskLevel: 'read',
		description:
			'List all links. Each link has name, client_id, scope, starts_at, expires_at, active, status, domain, url, item_type, params, disabled_at. Relationships to include: item, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'links.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the link. The event stores of a link, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'links.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the link. The events of a link, as event records: page, filter and sort them as events.list does.',
	},
	'links.update': {
		riskLevel: 'destructive',
		description:
			"Update a link. Attributes: name, client_id, scope, starts_at, expires_at, domain, params, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: item. The url is a public link that opens the market or item list with the link's own sales-channel access for whoever has it, until it expires.",
	},
	'manualGateways.create': {
		riskLevel: 'destructive',
		description:
			"Create a manual gateway. Attributes: name (required), force_payments, idempotency_window_mins, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'manualGateways.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a manual gateway: Commerce Layer removes it for good (there is no undo).',
	},
	'manualGateways.get': {
		riskLevel: 'read',
		description:
			'Retrieve a manual gateway. Returns name, force_payments, idempotency_window_mins, credential_keys, disabled_at; include any of event_stores.',
	},
	'manualGateways.list': {
		riskLevel: 'read',
		description:
			'List all manual gateways. Each manual gateway has name, force_payments, idempotency_window_mins, credential_keys, disabled_at. Relationships to include: event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'manualGateways.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the manual gateway. The event stores of a manual gateway, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'manualGateways.update': {
		riskLevel: 'destructive',
		description:
			"Update a manual gateway. Attributes: name, force_payments, idempotency_window_mins, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'manualTaxCalculators.create': {
		riskLevel: 'destructive',
		description:
			'Create a manual tax calculator. Attributes: name (required), reference, reference_origin, metadata. Relationships: tax_rules. Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses).',
	},
	'manualTaxCalculators.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a manual tax calculator: Commerce Layer removes it for good (there is no undo).',
	},
	'manualTaxCalculators.get': {
		riskLevel: 'read',
		description:
			'Retrieve a manual tax calculator. Returns name, type; include any of markets, attachments, events, event_stores, tax_rules.',
	},
	'manualTaxCalculators.list': {
		riskLevel: 'read',
		description:
			'List all manual tax calculators. Each manual tax calculator has name, type. Relationships to include: markets, attachments, events, event_stores, tax_rules. Sorts by any attribute above (`-created_at`).',
	},
	'manualTaxCalculators.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the manual tax calculator. The attachments of a manual tax calculator, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'manualTaxCalculators.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the manual tax calculator. The event stores of a manual tax calculator, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'manualTaxCalculators.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the manual tax calculator. The events of a manual tax calculator, as event records: page, filter and sort them as events.list does.',
	},
	'manualTaxCalculators.listMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the markets associated to the manual tax calculator. The markets of a manual tax calculator, as market records: page, filter and sort them as markets.list does.',
	},
	'manualTaxCalculators.listTaxRules': {
		riskLevel: 'read',
		description:
			'Retrieve the tax rules associated to the manual tax calculator. The tax rules of a manual tax calculator, as tax rule records: page, filter and sort them as taxRules.list does.',
	},
	'manualTaxCalculators.update': {
		riskLevel: 'destructive',
		description:
			'Update a manual tax calculator. Attributes: name, reference, reference_origin, metadata. Relationships: tax_rules. Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses).',
	},
	'markets.create': {
		riskLevel: 'destructive',
		description:
			'Create a market. Attributes: name (required), code, payment_setting_ids, facebook_pixel_id, checkout_url, external_prices_url, external_order_validation_url, shipping_cost_cutoff, external_includes, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: merchant (required), price_list (required), inventory_model (required), discount_engine, tax_calculator, customer_group, geocoder, default_shipping_method. A market decides the price list, inventory, checkout URL and customer group for its orders, and can send every order to external price and validation URLs, signed with a shared secret the plugin leaves out of answers.',
	},
	'markets.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a market: Commerce Layer removes it for good (there is no undo).',
	},
	'markets.get': {
		riskLevel: 'read',
		description:
			'Retrieve a market. Returns number, name, code, payment_setting_ids, facebook_pixel_id, checkout_url, external_prices_url, external_order_validation_url, private, shipping_cost_cutoff, disabled_at, external_includes; include any of merchant, price_list, base_price_list, inventory_model, discount_engine, tax_calculator, customer_group, geocoder, default_shipping_method, stores, price_list_schedulers, payment_rules, attachments, event_stores.',
	},
	'markets.getBasePriceList': {
		riskLevel: 'read',
		description:
			'Retrieve the base price list associated to the market. The base price list of a market, as one price list record (include and fields as priceLists.get takes them).',
	},
	'markets.getCustomerGroup': {
		riskLevel: 'read',
		description:
			'Retrieve the customer group associated to the market. The customer group of a market, as one customer group record (include and fields as customerGroups.get takes them).',
	},
	'markets.getDefaultShippingMethod': {
		riskLevel: 'read',
		description:
			'Retrieve the default shipping method associated to the market. The default shipping method of a market, as one shipping method record (include and fields as shippingMethods.get takes them).',
	},
	'markets.getDiscountEngine': {
		riskLevel: 'read',
		description:
			'Retrieve the discount engine associated to the market. The discount engine of a market, as one discount engine record (include and fields as discountEngines.get takes them).',
	},
	'markets.getGeocoder': {
		riskLevel: 'read',
		description:
			'Retrieve the geocoder associated to the market. The geocoder of a market, as one geocoder record (include and fields as geocoders.get takes them).',
	},
	'markets.getInventoryModel': {
		riskLevel: 'read',
		description:
			'Retrieve the inventory model associated to the market. The inventory model of a market, as one inventory model record (include and fields as inventoryModels.get takes them).',
	},
	'markets.getMerchant': {
		riskLevel: 'read',
		description:
			'Retrieve the merchant associated to the market. The merchant of a market, as one merchant record (include and fields as merchants.get takes them).',
	},
	'markets.getPriceList': {
		riskLevel: 'read',
		description:
			'Retrieve the price list associated to the market. The price list of a market, as one price list record (include and fields as priceLists.get takes them).',
	},
	'markets.list': {
		riskLevel: 'read',
		description:
			'List all markets. Each market has number, name, code, payment_setting_ids, facebook_pixel_id, checkout_url, external_prices_url, external_order_validation_url, private, shipping_cost_cutoff, disabled_at, external_includes. Relationships to include: merchant, price_list, base_price_list, inventory_model, discount_engine, tax_calculator, customer_group, geocoder, default_shipping_method, stores, price_list_schedulers, payment_rules, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'markets.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the market. The attachments of a market, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'markets.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the market. The event stores of a market, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'markets.listPaymentRules': {
		riskLevel: 'read',
		description:
			'Retrieve the payment rules associated to the market. The payment rules of a market, as payment rule records: page, filter and sort them as paymentRules.list does.',
	},
	'markets.listPriceListSchedulers': {
		riskLevel: 'read',
		description:
			'Retrieve the price list schedulers associated to the market. The price list schedulers of a market, as price list scheduler records: page, filter and sort them as priceListSchedulers.list does.',
	},
	'markets.listStores': {
		riskLevel: 'read',
		description:
			'Retrieve the stores associated to the market. The stores of a market, as store records: page, filter and sort them as stores.list does.',
	},
	'markets.update': {
		riskLevel: 'destructive',
		description:
			'Update a market. Attributes: name, code, payment_setting_ids, facebook_pixel_id, checkout_url, external_prices_url, external_order_validation_url, shipping_cost_cutoff, external_includes, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: merchant, price_list, inventory_model, discount_engine, tax_calculator, customer_group, geocoder, default_shipping_method. A market decides the price list, inventory, checkout URL and customer group for its orders, and can send every order to external price and validation URLs, signed with a shared secret the plugin leaves out of answers.',
	},
	'merchants.create': {
		riskLevel: 'write',
		description:
			'Create a merchant. Attributes: name (required), reference, reference_origin, metadata. Relationships: address (required).',
	},
	'merchants.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a merchant: Commerce Layer removes it for good (there is no undo).',
	},
	'merchants.get': {
		riskLevel: 'read',
		description:
			'Retrieve a merchant. Returns name; include any of address, attachments, event_stores.',
	},
	'merchants.getAddress': {
		riskLevel: 'read',
		description:
			'Retrieve the address associated to the merchant. The address of a merchant, as one address record (include and fields as addresses.get takes them).',
	},
	'merchants.list': {
		riskLevel: 'read',
		description:
			'List all merchants. Each merchant has name. Relationships to include: address, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'merchants.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the merchant. The attachments of a merchant, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'merchants.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the merchant. The event stores of a merchant, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'merchants.update': {
		riskLevel: 'write',
		description:
			'Update a merchant. Attributes: name, reference, reference_origin, metadata. Relationships: address.',
	},
	'notifications.create': {
		riskLevel: 'write',
		description:
			'Create a notification. Attributes: name (required), flash, body, reference, reference_origin, metadata. Relationships: notifiable (required).',
	},
	'notifications.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a notification: Commerce Layer removes it for good (there is no undo).',
	},
	'notifications.get': {
		riskLevel: 'read',
		description:
			'Retrieve a notification. Returns name, flash, body; include any of notifiable, event_stores.',
	},
	'notifications.list': {
		riskLevel: 'read',
		description:
			'List all notifications. Each notification has name, flash, body. Relationships to include: notifiable, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'notifications.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the notification. The event stores of a notification, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'notifications.update': {
		riskLevel: 'write',
		description:
			'Update a notification. Attributes: name, flash, body, reference, reference_origin, metadata. Relationships: notifiable.',
	},
	'orderAmountPromotionRules.create': {
		riskLevel: 'destructive',
		description:
			'Create an order amount promotion rule. Attributes: reference, reference_origin, metadata, order_amount_cents, use_subtotal. Relationships: promotion (required). Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'orderAmountPromotionRules.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an order amount promotion rule: Commerce Layer removes it for good (there is no undo).',
	},
	'orderAmountPromotionRules.get': {
		riskLevel: 'read',
		description:
			'Retrieve an order amount promotion rule. Returns type, order_amount_cents, order_amount_float, formatted_order_amount, use_subtotal; include any of promotion, event_stores.',
	},
	'orderAmountPromotionRules.list': {
		riskLevel: 'read',
		description:
			'List all order amount promotion rules. Each order amount promotion rule has type, order_amount_cents, order_amount_float, formatted_order_amount, use_subtotal. Relationships to include: promotion, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'orderAmountPromotionRules.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the order amount promotion rule. The event stores of an order amount promotion rule, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'orderAmountPromotionRules.update': {
		riskLevel: 'destructive',
		description:
			'Update an order amount promotion rule. Attributes: reference, reference_origin, metadata, order_amount_cents, use_subtotal. Relationships: promotion. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'orderCopies.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create an order copy. Attributes: place_target_order, reference, reference_origin, metadata, cancel_source_order, apply_promotions, skip_errors, ignore_invalid_coupon. Relationships: source_order (required). Copies an order; place_target_order places the copy (charging its payment source) and cancel_source_order cancels the original.',
	},
	'orderCopies.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an order copy: Commerce Layer removes it for good (there is no undo).',
	},
	'orderCopies.get': {
		riskLevel: 'read',
		description:
			'Retrieve an order copy. Returns type, status, started_at, completed_at, failed_at, errors_log, errors_count, place_target_order, cancel_source_order, apply_promotions, skip_errors, ignore_invalid_coupon; include any of source_order, target_order, events, event_stores.',
	},
	'orderCopies.getSourceOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the source order associated to the order copy. The source order of an order copy, as one order record (include and fields as orders.get takes them).',
	},
	'orderCopies.getTargetOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the target order associated to the order copy. The target order of an order copy, as one order record (include and fields as orders.get takes them).',
	},
	'orderCopies.list': {
		riskLevel: 'read',
		description:
			'List all order copies. Each order copy has type, status, started_at, completed_at, failed_at, errors_log, errors_count, place_target_order, cancel_source_order, apply_promotions, skip_errors, ignore_invalid_coupon. Relationships to include: source_order, target_order, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'orderCopies.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the order copy. The event stores of an order copy, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'orderCopies.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the order copy. The events of an order copy, as event records: page, filter and sort them as events.list does.',
	},
	'orderCopies.update': {
		riskLevel: 'write',
		description:
			'Update an order copy. Attributes: reference, reference_origin, metadata.',
	},
	'orderFactories.get': {
		riskLevel: 'read',
		description:
			'Retrieve an order factory. Returns type, status, started_at, completed_at, failed_at, errors_log, errors_count, place_target_order; include any of source_order, target_order, events, event_stores.',
	},
	'orderFactories.getSourceOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the source order associated to the order factory. The source order of an order factory, as one order record (include and fields as orders.get takes them).',
	},
	'orderFactories.getTargetOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the target order associated to the order factory. The target order of an order factory, as one order record (include and fields as orders.get takes them).',
	},
	'orderFactories.list': {
		riskLevel: 'read',
		description:
			'List all order factories. Each order factory has type, status, started_at, completed_at, failed_at, errors_log, errors_count, place_target_order. Relationships to include: source_order, target_order, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'orderFactories.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the order factory. The event stores of an order factory, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'orderFactories.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the order factory. The events of an order factory, as event records: page, filter and sort them as events.list does.',
	},
	'orderSubscriptionItems.create': {
		riskLevel: 'destructive',
		description:
			'Create an order subscription item. Attributes: sku_code, bundle_code, quantity (required), unit_amount_cents, reference, reference_origin, metadata. Relationships: order_subscription (required), item (required), sku, bundle, adjustment. Changes what every future run of the subscription orders and charges.',
	},
	'orderSubscriptionItems.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an order subscription item: Commerce Layer removes it for good (there is no undo).',
	},
	'orderSubscriptionItems.get': {
		riskLevel: 'read',
		description:
			'Retrieve an order subscription item. Returns sku_code, bundle_code, quantity, unit_amount_cents, unit_amount_float, formatted_unit_amount, total_amount_cents, total_amount_float, formatted_total_amount; include any of order_subscription, item, sku, bundle, adjustment, source_line_item, event_stores.',
	},
	'orderSubscriptionItems.getOrderSubscription': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscription associated to the order subscription item. The order subscription of an order subscription item, as one order subscription record (include and fields as orderSubscriptions.get takes them).',
	},
	'orderSubscriptionItems.getSourceLineItem': {
		riskLevel: 'read',
		description:
			'Retrieve the source line item associated to the order subscription item. The source line item of an order subscription item, as one line item record (include and fields as lineItems.get takes them).',
	},
	'orderSubscriptionItems.list': {
		riskLevel: 'read',
		description:
			'List all order subscription items. Each order subscription item has sku_code, bundle_code, quantity, unit_amount_cents, unit_amount_float, formatted_unit_amount, total_amount_cents, total_amount_float, formatted_total_amount. Relationships to include: order_subscription, item, sku, bundle, adjustment, source_line_item, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'orderSubscriptionItems.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the order subscription item. The event stores of an order subscription item, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'orderSubscriptionItems.update': {
		riskLevel: 'destructive',
		description:
			'Update an order subscription item. Attributes: sku_code, bundle_code, quantity, unit_amount_cents, reference, reference_origin, metadata. Changes what every future run of the subscription orders and charges.',
	},
	'orderSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			"Create an order subscription. Attributes: frequency (required), activate_by_source_order, place_target_order, renewal_alert_period, starts_at, expires_at, gift_card_code, reference, reference_origin, metadata. Relationships: market, source_order (required), payment_wallet, payment_setting, tags. Charges the customer's saved payment method on every run, on the subscription's schedule.",
	},
	'orderSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an order subscription: Commerce Layer removes it for good (there is no undo).',
	},
	'orderSubscriptions.get': {
		riskLevel: 'read',
		description:
			'Retrieve an order subscription. Returns number, status, frequency, activate_by_source_order, place_target_order, renewal_alert_period, customer_email, starts_at, expires_at, last_run_at, next_run_at, occurrencies, errors_count, succeeded_on_last_run and 1 more; include any of market, subscription_model, source_order, customer, payment_wallet, payment_setting, order_subscription_items, order_factories, order_copies, recurring_order_copies, orders, resource_errors, events, tags and 1 more.',
	},
	'orderSubscriptions.getCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the customer associated to the order subscription. The customer of an order subscription, as one customer record (include and fields as customers.get takes them).',
	},
	'orderSubscriptions.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the order subscription. The market of an order subscription, as one market record (include and fields as markets.get takes them).',
	},
	'orderSubscriptions.getPaymentSetting': {
		riskLevel: 'read',
		description:
			'Retrieve the payment setting associated to the order subscription. The payment setting of an order subscription, as one payment setting record (include and fields as paymentSettings.get takes them).',
	},
	'orderSubscriptions.getPaymentWallet': {
		riskLevel: 'read',
		description:
			'Retrieve the payment wallet associated to the order subscription. The payment wallet of an order subscription, as one payment wallet record (include and fields as paymentWallets.get takes them).',
	},
	'orderSubscriptions.getSourceOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the source order associated to the order subscription. The source order of an order subscription, as one order record (include and fields as orders.get takes them).',
	},
	'orderSubscriptions.getSubscriptionModel': {
		riskLevel: 'read',
		description:
			'Retrieve the subscription model associated to the order subscription. The subscription model of an order subscription, as one subscription model record (include and fields as subscriptionModels.get takes them).',
	},
	'orderSubscriptions.list': {
		riskLevel: 'read',
		description:
			'List all order subscriptions. Each order subscription has number, status, frequency, activate_by_source_order, place_target_order, renewal_alert_period, customer_email, starts_at, expires_at, last_run_at, next_run_at, occurrencies, errors_count, succeeded_on_last_run and 1 more. Relationships to include: market, subscription_model, source_order, customer, payment_wallet, payment_setting, order_subscription_items, order_factories, order_copies, recurring_order_copies, orders, resource_errors, events, tags and 1 more. Sorts by any attribute above (`-created_at`).',
	},
	'orderSubscriptions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the order subscription. The event stores of an order subscription, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'orderSubscriptions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the order subscription. The events of an order subscription, as event records: page, filter and sort them as events.list does.',
	},
	'orderSubscriptions.listOrderCopies': {
		riskLevel: 'read',
		description:
			'Retrieve the order copies associated to the order subscription. The order copies of an order subscription, as order copy records: page, filter and sort them as orderCopies.list does.',
	},
	'orderSubscriptions.listOrderFactories': {
		riskLevel: 'read',
		description:
			'Retrieve the order factories associated to the order subscription. The order factories of an order subscription, as order factory records: page, filter and sort them as orderFactories.list does.',
	},
	'orderSubscriptions.listOrderSubscriptionItems': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscription items associated to the order subscription. The order subscription items of an order subscription, as order subscription item records: page, filter and sort them as orderSubscriptionItems.list does.',
	},
	'orderSubscriptions.listOrders': {
		riskLevel: 'read',
		description:
			'Retrieve the orders associated to the order subscription. The orders of an order subscription, as order records: page, filter and sort them as orders.list does.',
	},
	'orderSubscriptions.listRecurringOrderCopies': {
		riskLevel: 'read',
		description:
			'Retrieve the recurring order copies associated to the order subscription. The recurring order copies of an order subscription, as recurring order copy records: page, filter and sort them as recurringOrderCopies.list does.',
	},
	'orderSubscriptions.listResourceErrors': {
		riskLevel: 'read',
		description:
			'Retrieve the resource errors associated to the order subscription. The resource errors of an order subscription, as resource error records: page, filter and sort them as resourceErrors.list does.',
	},
	'orderSubscriptions.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the order subscription. The tags of an order subscription, as tag records: page, filter and sort them as tags.list does.',
	},
	'orderSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			"Update an order subscription. Attributes: frequency, activate_by_source_order, place_target_order, renewal_alert_period, expires_at, next_run_at, gift_card_code, reference, reference_origin, metadata. Actions (send true): _activate (mark this subscription as active); _deactivate (mark this subscription as inactive); _cancel (mark this subscription as cancelled); _convert (convert a manual subscription to an automatic one). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: payment_wallet, payment_setting, tags. Charges the customer's saved payment method on every run, on the subscription's schedule.",
	},
	'orderValidationRules.get': {
		riskLevel: 'read',
		description:
			'Retrieve an order validation rule. Returns type; include any of market, attachments, event_stores.',
	},
	'orderValidationRules.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the order validation rule. The market of an order validation rule, as one market record (include and fields as markets.get takes them).',
	},
	'orderValidationRules.list': {
		riskLevel: 'read',
		description:
			'List all order validation rules. Each order validation rule has type. Relationships to include: market, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'orderValidationRules.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the order validation rule. The attachments of an order validation rule, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'orderValidationRules.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the order validation rule. The event stores of an order validation rule, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'orders.create': {
		riskLevel: 'write',
		description:
			'Create an order. Attributes: number, affiliate_code, autorefresh, place_async, guest, customer_email, customer_password, language_code, freight_taxable, adjustment_taxable, gift_card_taxable, shipping_country_code_lock, coupon_code, cart_url, return_url, terms_url, privacy_url, expires_at and 4 more. Relationships: market, customer, shipping_address, billing_address, store, tags.',
	},
	'orders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an order: Commerce Layer removes it for good (there is no undo).',
	},
	'orders.get': {
		riskLevel: 'read',
		description:
			'Retrieve an order. Returns number, affiliate_code, autorefresh, place_async, status, payment_status, fulfillment_status, guest, editable, customer_email, customer_type, language_code, currency_code, tax_included and 89 more; include any of market, customer, shipping_address, billing_address, store, default_shipping_method, available_payment_settings, available_free_skus, available_free_bundles, discount_engine_item, line_items, line_item_options, payment_sessions, stock_reservations and 20 more.',
	},
	'orders.getBillingAddress': {
		riskLevel: 'read',
		description:
			'Retrieve the billing address associated to the order. The billing address of an order, as one address record (include and fields as addresses.get takes them).',
	},
	'orders.getCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the customer associated to the order. The customer of an order, as one customer record (include and fields as customers.get takes them).',
	},
	'orders.getDefaultShippingMethod': {
		riskLevel: 'read',
		description:
			'Retrieve the default shipping method associated to the order. The default shipping method of an order, as one shipping method record (include and fields as shippingMethods.get takes them).',
	},
	'orders.getDiscountEngineItem': {
		riskLevel: 'read',
		description:
			'Retrieve the discount engine item associated to the order. The discount engine item of an order, as one discount engine item record (include and fields as discountEngineItems.get takes them).',
	},
	'orders.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the order. The market of an order, as one market record (include and fields as markets.get takes them).',
	},
	'orders.getOrderSubscription': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscription associated to the order. The order subscription of an order, as one order subscription record (include and fields as orderSubscriptions.get takes them).',
	},
	'orders.getShippingAddress': {
		riskLevel: 'read',
		description:
			'Retrieve the shipping address associated to the order. The shipping address of an order, as one address record (include and fields as addresses.get takes them).',
	},
	'orders.getStore': {
		riskLevel: 'read',
		description:
			'Retrieve the store associated to the order. The store of an order, as one store record (include and fields as stores.get takes them).',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			'List all orders. Each order has number, affiliate_code, autorefresh, place_async, status, payment_status, fulfillment_status, guest, editable, customer_email, customer_type, language_code, currency_code, tax_included and 89 more. Relationships to include: market, customer, shipping_address, billing_address, store, default_shipping_method, available_payment_settings, available_free_skus, available_free_bundles, discount_engine_item, line_items, line_item_options, payment_sessions, stock_reservations and 20 more. Sorts by any attribute above (`-created_at`).',
	},
	'orders.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the order. The attachments of an order, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'orders.listAvailableFreeBundles': {
		riskLevel: 'read',
		description:
			'Retrieve the available free bundles associated to the order. The available free bundles of an order, as bundle records: page, filter and sort them as bundles.list does.',
	},
	'orders.listAvailableFreeSkus': {
		riskLevel: 'read',
		description:
			'Retrieve the available free skus associated to the order. The available free skus of an order, as sku records: page, filter and sort them as skus.list does.',
	},
	'orders.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the order. The event stores of an order, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'orders.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the order. The events of an order, as event records: page, filter and sort them as events.list does.',
	},
	'orders.listLineItemOptions': {
		riskLevel: 'read',
		description:
			'Retrieve the line item options associated to the order. The line item options of an order, as line item option records: page, filter and sort them as lineItemOptions.list does.',
	},
	'orders.listLineItems': {
		riskLevel: 'read',
		description:
			'Retrieve the line items associated to the order. The line items of an order, as line item records: page, filter and sort them as lineItems.list does.',
	},
	'orders.listLinks': {
		riskLevel: 'read',
		description:
			'Retrieve the links associated to the order. The links of an order, as link records: page, filter and sort them as links.list does.',
	},
	'orders.listNotifications': {
		riskLevel: 'read',
		description:
			'Retrieve the notifications associated to the order. The notifications of an order, as notification records: page, filter and sort them as notifications.list does.',
	},
	'orders.listOrderCopies': {
		riskLevel: 'read',
		description:
			'Retrieve the order copies associated to the order. The order copies of an order, as order copy records: page, filter and sort them as orderCopies.list does.',
	},
	'orders.listOrderFactories': {
		riskLevel: 'read',
		description:
			'Retrieve the order factories associated to the order. The order factories of an order, as order factory records: page, filter and sort them as orderFactories.list does.',
	},
	'orders.listOrderSubscriptions': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscriptions associated to the order. The order subscriptions of an order, as order subscription records: page, filter and sort them as orderSubscriptions.list does.',
	},
	'orders.listPaymentAuthorizations': {
		riskLevel: 'read',
		description:
			'Retrieve the payment authorizations associated to the order. The payment authorizations of an order, as payment authorization records: page, filter and sort them as paymentAuthorizations.list does.',
	},
	'orders.listPaymentCaptures': {
		riskLevel: 'read',
		description:
			'Retrieve the payment captures associated to the order. The payment captures of an order, as payment capture records: page, filter and sort them as paymentCaptures.list does.',
	},
	'orders.listPaymentRefunds': {
		riskLevel: 'read',
		description:
			'Retrieve the payment refunds associated to the order. The payment refunds of an order, as payment refund records: page, filter and sort them as paymentRefunds.list does.',
	},
	'orders.listPaymentSessions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment sessions associated to the order. The payment sessions of an order, as payment session records: page, filter and sort them as paymentSessions.list does.',
	},
	'orders.listPaymentVoids': {
		riskLevel: 'read',
		description:
			'Retrieve the payment voids associated to the order. The payment voids of an order, as payment void records: page, filter and sort them as paymentVoids.list does.',
	},
	'orders.listRecurringOrderCopies': {
		riskLevel: 'read',
		description:
			'Retrieve the recurring order copies associated to the order. The recurring order copies of an order, as recurring order copy records: page, filter and sort them as recurringOrderCopies.list does.',
	},
	'orders.listResourceErrors': {
		riskLevel: 'read',
		description:
			'Retrieve the resource errors associated to the order. The resource errors of an order, as resource error records: page, filter and sort them as resourceErrors.list does.',
	},
	'orders.listShipments': {
		riskLevel: 'read',
		description:
			'Retrieve the shipments associated to the order. The shipments of an order, as shipment records: page, filter and sort them as shipments.list does.',
	},
	'orders.listStockLineItems': {
		riskLevel: 'read',
		description:
			'Retrieve the stock line items associated to the order. The stock line items of an order, as stock line item records: page, filter and sort them as stockLineItems.list does.',
	},
	'orders.listStockReservations': {
		riskLevel: 'read',
		description:
			'Retrieve the stock reservations associated to the order. The stock reservations of an order, as stock reservation records: page, filter and sort them as stockReservations.list does.',
	},
	'orders.listStockTransfers': {
		riskLevel: 'read',
		description:
			'Retrieve the stock transfers associated to the order. The stock transfers of an order, as stock transfer records: page, filter and sort them as stockTransfers.list does.',
	},
	'orders.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the order. The tags of an order, as tag records: page, filter and sort them as tags.list does.',
	},
	'orders.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Update an order. Attributes: number, affiliate_code, autorefresh, place_async, guest, customer_email, customer_password, language_code, freight_taxable, adjustment_taxable, gift_card_taxable, shipping_country_code_lock, coupon_code, cart_url, return_url, terms_url, privacy_url, expires_at and 4 more. Actions (send true): _archive (archive the order); _unarchive (unarchive the order); _pending (move a draft or placing order to pending); _place (place the order); _placeable (check if the order is placeable); _cancel (cancel a placed order); _approve (approve a placed order); _fulfill (mark as fulfilled the order (shipments must be cancelled, shipped or delivered, alternatively order must be approved)); _update_taxes (force tax calculation for this order (a tax calculator must be associated to the order's market)); _validate_tax_exemption_code (check the customer tax exemption code against the order's tax calculator, before taxes are calculated); _billing_address_clone_id (the id of the address that you want to clone to create the order's billing address); _shipping_address_clone_id (the id of the address that you want to clone to create the order's shipping address); _shipping_address_same_as_billing (if you want the shipping address to be cloned from the order's billing address); _billing_address_same_as_shipping (if you want the billing address to be cloned from the order's shipping address); _commit_invoice (if you want commit the sales tax invoice to the associated tax calculator (currently supported by Avalara)); _refund_invoice (if you want refund the sales tax invoice to the associated tax calculator (currently supported by Avalara)); _save_shipping_address_to_customer_address_book (if you want the order's shipping address to be saved in the customer's address book as a customer address); _save_billing_address_to_customer_address_book (if you want the order's billing address to be saved in the customer's address book as a customer address); _refresh (manually refresh the order); _refresh_prices (refresh the prices of the line items associated to this order); _validate (trigger the external validation for the order); _create_subscriptions (upon/after placing the order if you want to create order subscriptions from the line items that have a frequency); _start_editing (edit the order after it is placed); _stop_editing (stop the editing for the order and return back to placed status); _reset_circuit (reset the circuit breaker associated to this resource to 'closed' state and zero failures count). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: market, customer, shipping_address, billing_address, store, tags. Can place, approve, cancel, fulfill or archive the order, commit or refund its tax invoice, and create its subscriptions (_place, _approve, _cancel, _fulfill, _refund_invoice, ...): placing authorizes payment and notifies the customer.",
	},
	'organization.get': {
		riskLevel: 'read',
		description:
			'Returns the organization: its name, slug, domain, currency and support settings. Returns name, slug, domain, support_phone, support_email, logo_url, favicon_url, primary_color, gtm_id, gtm_id_test, config, api_auth_redirect, api_fragment_caching_enabled, api_rules_engine and 47 more; include any of event_stores.',
	},
	'organization.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the organization. The event stores of an organization, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'packages.create': {
		riskLevel: 'write',
		description:
			'Create a package. Attributes: name (required), code, length (required), width (required), height (required), unit_of_length (required), reference, reference_origin, metadata. Relationships: stock_location (required).',
	},
	'packages.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a package: Commerce Layer removes it for good (there is no undo).',
	},
	'packages.get': {
		riskLevel: 'read',
		description:
			'Retrieve a package. Returns name, code, length, width, height, unit_of_length; include any of stock_location, parcels, attachments, event_stores.',
	},
	'packages.getStockLocation': {
		riskLevel: 'read',
		description:
			'Retrieve the stock location associated to the package. The stock location of a package, as one stock location record (include and fields as stockLocations.get takes them).',
	},
	'packages.list': {
		riskLevel: 'read',
		description:
			'List all packages. Each package has name, code, length, width, height, unit_of_length. Relationships to include: stock_location, parcels, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'packages.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the package. The attachments of a package, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'packages.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the package. The event stores of a package, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'packages.listParcels': {
		riskLevel: 'read',
		description:
			'Retrieve the parcels associated to the package. The parcels of a package, as parcel records: page, filter and sort them as parcels.list does.',
	},
	'packages.update': {
		riskLevel: 'write',
		description:
			'Update a package. Attributes: name, code, length, width, height, unit_of_length, reference, reference_origin, metadata. Relationships: stock_location.',
	},
	'parcelLineItems.create': {
		riskLevel: 'write',
		description:
			'Create a parcel line item. Attributes: quantity (required), reference, reference_origin, metadata. Relationships: parcel (required), stock_line_item (required).',
	},
	'parcelLineItems.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a parcel line item: Commerce Layer removes it for good (there is no undo).',
	},
	'parcelLineItems.get': {
		riskLevel: 'read',
		description:
			'Retrieve a parcel line item. Returns sku_code, bundle_code, quantity, name, image_url; include any of parcel, stock_line_item, event_stores.',
	},
	'parcelLineItems.getParcel': {
		riskLevel: 'read',
		description:
			'Retrieve the parcel associated to the parcel line item. The parcel of a parcel line item, as one parcel record (include and fields as parcels.get takes them).',
	},
	'parcelLineItems.getStockLineItem': {
		riskLevel: 'read',
		description:
			'Retrieve the stock line item associated to the parcel line item. The stock line item of a parcel line item, as one stock line item record (include and fields as stockLineItems.get takes them).',
	},
	'parcelLineItems.list': {
		riskLevel: 'read',
		description:
			'List all parcel line items. Each parcel line item has sku_code, bundle_code, quantity, name, image_url. Relationships to include: parcel, stock_line_item, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'parcelLineItems.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the parcel line item. The event stores of a parcel line item, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'parcelLineItems.update': {
		riskLevel: 'write',
		description:
			'Update a parcel line item. Attributes: reference, reference_origin, metadata.',
	},
	'parcels.create': {
		riskLevel: 'write',
		description:
			'Create a parcel. Attributes: weight (required), unit_of_weight (required), eel_pfc, contents_type, contents_explanation, customs_certify, customs_signer, non_delivery_option, restriction_type, restriction_comments, customs_info_required, shipping_label_url, shipping_label_file_type, shipping_label_size, shipping_label_resolution, tracking_number, tracking_status, tracking_status_detail and 9 more. Relationships: shipment (required), package (required).',
	},
	'parcels.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a parcel: Commerce Layer removes it for good (there is no undo).',
	},
	'parcels.get': {
		riskLevel: 'read',
		description:
			'Retrieve a parcel. Returns number, weight, unit_of_weight, eel_pfc, contents_type, contents_explanation, customs_certify, customs_signer, non_delivery_option, restriction_type, restriction_comments, customs_info_required, shipping_label_url, shipping_label_file_type and 11 more; include any of shipment, package, parcel_line_items, attachments, events, event_stores.',
	},
	'parcels.getPackage': {
		riskLevel: 'read',
		description:
			'Retrieve the package associated to the parcel. The package of a parcel, as one package record (include and fields as packages.get takes them).',
	},
	'parcels.getShipment': {
		riskLevel: 'read',
		description:
			'Retrieve the shipment associated to the parcel. The shipment of a parcel, as one shipment record (include and fields as shipments.get takes them).',
	},
	'parcels.list': {
		riskLevel: 'read',
		description:
			'List all parcels. Each parcel has number, weight, unit_of_weight, eel_pfc, contents_type, contents_explanation, customs_certify, customs_signer, non_delivery_option, restriction_type, restriction_comments, customs_info_required, shipping_label_url, shipping_label_file_type and 11 more. Relationships to include: shipment, package, parcel_line_items, attachments, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'parcels.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the parcel. The attachments of a parcel, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'parcels.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the parcel. The event stores of a parcel, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'parcels.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the parcel. The events of a parcel, as event records: page, filter and sort them as events.list does.',
	},
	'parcels.listParcelLineItems': {
		riskLevel: 'read',
		description:
			'Retrieve the parcel line items associated to the parcel. The parcel line items of a parcel, as parcel line item records: page, filter and sort them as parcelLineItems.list does.',
	},
	'parcels.update': {
		riskLevel: 'write',
		description:
			'Update a parcel. Attributes: weight, unit_of_weight, eel_pfc, contents_type, contents_explanation, customs_certify, customs_signer, non_delivery_option, restriction_type, restriction_comments, customs_info_required, shipping_label_url, shipping_label_file_type, shipping_label_size, shipping_label_resolution, tracking_number, tracking_status, tracking_status_detail and 9 more. Relationships: shipment, package.',
	},
	'paymentAuthorizations.create': {
		riskLevel: 'destructive',
		description:
			"Create a payment authorization. Attributes: options, reference, reference_origin, metadata. Actions (send true): _internal_version (force a specific supported internal payload version for this request, overriding the payment setting's configured default). Relationships: payment_session (required). Authorizes the amount on the order's payment session.",
	},
	'paymentAuthorizations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment authorization: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentAuthorizations.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment authorization. Returns type, status, payment_type, token, currency_code, amount_cents, amount_float, formatted_amount, request_data, response_data, options, requires_action_at, processing_at, succeeded_at and 12 more; include any of payment_session, order, payment_setting, attachments, events, event_stores, payment_void, payment_captures.',
	},
	'paymentAuthorizations.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the payment authorization. The order of a payment authorization, as one order record (include and fields as orders.get takes them).',
	},
	'paymentAuthorizations.getPaymentSession': {
		riskLevel: 'read',
		description:
			'Retrieve the payment session associated to the payment authorization. The payment session of a payment authorization, as one payment session record (include and fields as paymentSessions.get takes them).',
	},
	'paymentAuthorizations.getPaymentVoid': {
		riskLevel: 'read',
		description:
			'Retrieve the payment void associated to the payment authorization. The payment void of a payment authorization, as one payment void record (include and fields as paymentVoids.get takes them).',
	},
	'paymentAuthorizations.list': {
		riskLevel: 'read',
		description:
			'List all payment authorizations. Each payment authorization has type, status, payment_type, token, currency_code, amount_cents, amount_float, formatted_amount, request_data, response_data, options, requires_action_at, processing_at, succeeded_at and 12 more. Relationships to include: payment_session, order, payment_setting, attachments, events, event_stores, payment_void, payment_captures. Sorts by any attribute above (`-created_at`).',
	},
	'paymentAuthorizations.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the payment authorization. The attachments of a payment authorization, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'paymentAuthorizations.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment authorization. The event stores of a payment authorization, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentAuthorizations.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment authorization. The events of a payment authorization, as event records: page, filter and sort them as events.list does.',
	},
	'paymentAuthorizations.listPaymentCaptures': {
		riskLevel: 'read',
		description:
			'Retrieve the payment captures associated to the payment authorization. The payment captures of a payment authorization, as payment capture records: page, filter and sort them as paymentCaptures.list does.',
	},
	'paymentAuthorizations.update': {
		riskLevel: 'destructive',
		description:
			"Update a payment authorization. Attributes: reference, reference_origin, metadata. Actions (send true): _payment_details (send additional details for the payment collected by client, such as 3DS authentication result). _payment_details sends the shopper's payment details (such as the 3DS result) to the gateway to complete the authorization, as paymentAuthorizations.create does.",
	},
	'paymentCaptures.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Create a payment capture. Attributes: amount_cents, options, reference, reference_origin, metadata. Actions (send true): _internal_version (force a specific supported internal payload version for this request, overriding the payment setting's configured default). Relationships: payment_session (required), payment_authorization (required). Captures money from the customer.",
	},
	'paymentCaptures.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment capture: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentCaptures.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment capture. Returns type, status, payment_type, token, currency_code, amount_cents, amount_float, formatted_amount, request_data, response_data, options, requires_action_at, processing_at, succeeded_at and 7 more; include any of payment_session, order, payment_setting, attachments, events, event_stores, payment_authorization, payment_refunds.',
	},
	'paymentCaptures.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the payment capture. The order of a payment capture, as one order record (include and fields as orders.get takes them).',
	},
	'paymentCaptures.getPaymentAuthorization': {
		riskLevel: 'read',
		description:
			'Retrieve the payment authorization associated to the payment capture. The payment authorization of a payment capture, as one payment authorization record (include and fields as paymentAuthorizations.get takes them).',
	},
	'paymentCaptures.getPaymentSession': {
		riskLevel: 'read',
		description:
			'Retrieve the payment session associated to the payment capture. The payment session of a payment capture, as one payment session record (include and fields as paymentSessions.get takes them).',
	},
	'paymentCaptures.list': {
		riskLevel: 'read',
		description:
			'List all payment captures. Each payment capture has type, status, payment_type, token, currency_code, amount_cents, amount_float, formatted_amount, request_data, response_data, options, requires_action_at, processing_at, succeeded_at and 7 more. Relationships to include: payment_session, order, payment_setting, attachments, events, event_stores, payment_authorization, payment_refunds. Sorts by any attribute above (`-created_at`).',
	},
	'paymentCaptures.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the payment capture. The attachments of a payment capture, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'paymentCaptures.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment capture. The event stores of a payment capture, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentCaptures.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment capture. The events of a payment capture, as event records: page, filter and sort them as events.list does.',
	},
	'paymentCaptures.listPaymentRefunds': {
		riskLevel: 'read',
		description:
			'Retrieve the payment refunds associated to the payment capture. The payment refunds of a payment capture, as payment refund records: page, filter and sort them as paymentRefunds.list does.',
	},
	'paymentCaptures.update': {
		riskLevel: 'write',
		description:
			'Update a payment capture. Attributes: reference, reference_origin, metadata.',
	},
	'paymentGateways.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment gateway. Returns name, force_payments, idempotency_window_mins, credential_keys, disabled_at; include any of event_stores.',
	},
	'paymentGateways.list': {
		riskLevel: 'read',
		description:
			'List all payment gateways. Each payment gateway has name, force_payments, idempotency_window_mins, credential_keys, disabled_at. Relationships to include: event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentGateways.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment gateway. The event stores of a payment gateway, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentLinks.create': {
		riskLevel: 'destructive',
		description:
			"Create a payment link. Attributes: amount_cents, currency_code, name, return_url, options, reference, reference_origin, metadata. Actions (send true): _internal_version (force a specific supported internal payload version for this request, overriding the payment setting's configured default). Relationships: order, billing_address, payment_setting (required), payment_session. The url is a public payment page for the order: whoever has it can pay the amount it carries (it embeds the link's token).",
	},
	'paymentLinks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment link: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentLinks.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment link. Returns status, amount_cents, amount_float, formatted_amount, currency_code, name, token, url, return_url, options, request_data, response_data, completed_at, expired_at; include any of order, billing_address, payment_setting, payment_session, attachments, events, event_stores.',
	},
	'paymentLinks.getBillingAddress': {
		riskLevel: 'read',
		description:
			'Retrieve the billing address associated to the payment link. The billing address of a payment link, as one address record (include and fields as addresses.get takes them).',
	},
	'paymentLinks.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the payment link. The order of a payment link, as one order record (include and fields as orders.get takes them).',
	},
	'paymentLinks.getPaymentSession': {
		riskLevel: 'read',
		description:
			'Retrieve the payment session associated to the payment link. The payment session of a payment link, as one payment session record (include and fields as paymentSessions.get takes them).',
	},
	'paymentLinks.getPaymentSetting': {
		riskLevel: 'read',
		description:
			'Retrieve the payment setting associated to the payment link. The payment setting of a payment link, as one payment setting record (include and fields as paymentSettings.get takes them).',
	},
	'paymentLinks.list': {
		riskLevel: 'read',
		description:
			'List all payment links. Each payment link has status, amount_cents, amount_float, formatted_amount, currency_code, name, token, url, return_url, options, request_data, response_data, completed_at, expired_at. Relationships to include: order, billing_address, payment_setting, payment_session, attachments, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentLinks.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the payment link. The attachments of a payment link, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'paymentLinks.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment link. The event stores of a payment link, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentLinks.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment link. The events of a payment link, as event records: page, filter and sort them as events.list does.',
	},
	'paymentLinks.update': {
		riskLevel: 'destructive',
		description:
			"Update a payment link. Attributes: return_url, reference, reference_origin, metadata. Actions (send true): _refresh (sync the payment link status with the payment gateway); _cancel (cancel this payment link). The url is a public payment page for the order: whoever has it can pay the amount it carries (it embeds the link's token).",
	},
	'paymentMethods.create': {
		riskLevel: 'destructive',
		description:
			"Create a payment method. Attributes: name, payment_source_type (required), currency_code, moto, require_capture, auto_place, auto_capture, price_amount_cents (required), auto_capture_max_amount_cents, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: market, store. Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentMethods.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment method: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentMethods.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment method. Returns name, payment_source_type, currency_code, moto, require_capture, auto_place, auto_capture, price_amount_cents, price_amount_float, formatted_price_amount, auto_capture_max_amount_cents, auto_capture_max_amount_float, formatted_auto_capture_max_amount, disabled_at; include any of market, store, attachments, event_stores.',
	},
	'paymentMethods.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the payment method. The market of a payment method, as one market record (include and fields as markets.get takes them).',
	},
	'paymentMethods.getStore': {
		riskLevel: 'read',
		description:
			'Retrieve the store associated to the payment method. The store of a payment method, as one store record (include and fields as stores.get takes them).',
	},
	'paymentMethods.list': {
		riskLevel: 'read',
		description:
			'List all payment methods. Each payment method has name, payment_source_type, currency_code, moto, require_capture, auto_place, auto_capture, price_amount_cents, price_amount_float, formatted_price_amount, auto_capture_max_amount_cents, auto_capture_max_amount_float, formatted_auto_capture_max_amount, disabled_at. Relationships to include: market, store, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentMethods.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the payment method. The attachments of a payment method, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'paymentMethods.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment method. The event stores of a payment method, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentMethods.update': {
		riskLevel: 'destructive',
		description:
			"Update a payment method. Attributes: name, payment_source_type, currency_code, moto, require_capture, auto_place, auto_capture, price_amount_cents, auto_capture_max_amount_cents, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: market, store. Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentOptions.create': {
		riskLevel: 'write',
		description:
			'Create a payment option. Attributes: name, payment_source_type (required), data (required), reference, reference_origin, metadata. Relationships: order (required).',
	},
	'paymentOptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment option: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentOptions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment option. Returns name, payment_source_type, data; include any of order, attachments, event_stores.',
	},
	'paymentOptions.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the payment option. The order of a payment option, as one order record (include and fields as orders.get takes them).',
	},
	'paymentOptions.list': {
		riskLevel: 'read',
		description:
			'List all payment options. Each payment option has name, payment_source_type, data. Relationships to include: order, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentOptions.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the payment option. The attachments of a payment option, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'paymentOptions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment option. The event stores of a payment option, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentOptions.update': {
		riskLevel: 'write',
		description:
			'Update a payment option. Attributes: name, data, reference, reference_origin, metadata. Relationships: order.',
	},
	'paymentRefunds.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Create a payment refund. Attributes: amount_cents, options, reference, reference_origin, metadata. Actions (send true): _internal_version (force a specific supported internal payload version for this request, overriding the payment setting's configured default). Relationships: payment_session (required), payment_capture (required), return. Sends money back to the customer.",
	},
	'paymentRefunds.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment refund: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentRefunds.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment refund. Returns type, status, payment_type, token, currency_code, amount_cents, amount_float, formatted_amount, request_data, response_data, options, requires_action_at, processing_at, succeeded_at and 4 more; include any of payment_session, order, payment_setting, attachments, events, event_stores, payment_capture, return.',
	},
	'paymentRefunds.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the payment refund. The order of a payment refund, as one order record (include and fields as orders.get takes them).',
	},
	'paymentRefunds.getPaymentCapture': {
		riskLevel: 'read',
		description:
			'Retrieve the payment capture associated to the payment refund. The payment capture of a payment refund, as one payment capture record (include and fields as paymentCaptures.get takes them).',
	},
	'paymentRefunds.getPaymentSession': {
		riskLevel: 'read',
		description:
			'Retrieve the payment session associated to the payment refund. The payment session of a payment refund, as one payment session record (include and fields as paymentSessions.get takes them).',
	},
	'paymentRefunds.getReturn': {
		riskLevel: 'read',
		description:
			'Retrieve the return associated to the payment refund. The return of a payment refund, as one return record (include and fields as returns.get takes them).',
	},
	'paymentRefunds.list': {
		riskLevel: 'read',
		description:
			'List all payment refunds. Each payment refund has type, status, payment_type, token, currency_code, amount_cents, amount_float, formatted_amount, request_data, response_data, options, requires_action_at, processing_at, succeeded_at and 4 more. Relationships to include: payment_session, order, payment_setting, attachments, events, event_stores, payment_capture, return. Sorts by any attribute above (`-created_at`).',
	},
	'paymentRefunds.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the payment refund. The attachments of a payment refund, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'paymentRefunds.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment refund. The event stores of a payment refund, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentRefunds.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment refund. The events of a payment refund, as event records: page, filter and sort them as events.list does.',
	},
	'paymentRefunds.update': {
		riskLevel: 'write',
		description:
			'Update a payment refund. Attributes: reference, reference_origin, metadata.',
	},
	'paymentRules.create': {
		riskLevel: 'write',
		description:
			'Create a payment rule. Attributes: template_id (required), template_settings (required), expires_at, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: ruleable (required).',
	},
	'paymentRules.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment rule: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentRules.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment rule. Returns template_id, template_settings, expires_at, disabled_at; include any of ruleable, event_stores.',
	},
	'paymentRules.list': {
		riskLevel: 'read',
		description:
			'List all payment rules. Each payment rule has template_id, template_settings, expires_at, disabled_at. Relationships to include: ruleable, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentRules.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment rule. The event stores of a payment rule, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentRules.update': {
		riskLevel: 'write',
		description:
			'Update a payment rule. Attributes: template_settings, expires_at, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled).',
	},
	'paymentSessions.create': {
		riskLevel: 'write',
		description:
			"Create a payment session. Attributes: amount_cents, currency_code, gift_card_code, token, options, vaulting, client_data, expires_at, reference, reference_origin, metadata. Actions (send true): _internal_version (force a specific supported internal payload version for this request, overriding the payment setting's configured default). Relationships: order, payment_setting (required), payment_wallet.",
	},
	'paymentSessions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment session: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentSessions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment session. Returns status, amount_cents, amount_float, formatted_amount, capture_balance_cents, capture_balance_float, formatted_capture_balance, refund_balance_cents, refund_balance_float, formatted_refund_balance, currency_code, gift_card_code, token, options and 9 more; include any of order, payment_setting, payment_wallet, payment_transactions, payment_authorization, payment_void, payment_captures, payment_refunds, attachments, events, event_stores.',
	},
	'paymentSessions.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the payment session. The order of a payment session, as one order record (include and fields as orders.get takes them).',
	},
	'paymentSessions.getPaymentAuthorization': {
		riskLevel: 'read',
		description:
			'Retrieve the payment authorization associated to the payment session. The payment authorization of a payment session, as one payment authorization record (include and fields as paymentAuthorizations.get takes them).',
	},
	'paymentSessions.getPaymentVoid': {
		riskLevel: 'read',
		description:
			'Retrieve the payment void associated to the payment session. The payment void of a payment session, as one payment void record (include and fields as paymentVoids.get takes them).',
	},
	'paymentSessions.getPaymentWallet': {
		riskLevel: 'read',
		description:
			'Retrieve the payment wallet associated to the payment session. The payment wallet of a payment session, as one payment wallet record (include and fields as paymentWallets.get takes them).',
	},
	'paymentSessions.list': {
		riskLevel: 'read',
		description:
			'List all payment sessions. Each payment session has status, amount_cents, amount_float, formatted_amount, capture_balance_cents, capture_balance_float, formatted_capture_balance, refund_balance_cents, refund_balance_float, formatted_refund_balance, currency_code, gift_card_code, token, options and 9 more. Relationships to include: order, payment_setting, payment_wallet, payment_transactions, payment_authorization, payment_void, payment_captures, payment_refunds, attachments, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentSessions.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the payment session. The attachments of a payment session, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'paymentSessions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment session. The event stores of a payment session, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentSessions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment session. The events of a payment session, as event records: page, filter and sort them as events.list does.',
	},
	'paymentSessions.listPaymentCaptures': {
		riskLevel: 'read',
		description:
			'Retrieve the payment captures associated to the payment session. The payment captures of a payment session, as payment capture records: page, filter and sort them as paymentCaptures.list does.',
	},
	'paymentSessions.listPaymentRefunds': {
		riskLevel: 'read',
		description:
			'Retrieve the payment refunds associated to the payment session. The payment refunds of a payment session, as payment refund records: page, filter and sort them as paymentRefunds.list does.',
	},
	'paymentSessions.listPaymentTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment transactions associated to the payment session. The payment transactions of a payment session, as payment transaction records: page, filter and sort them as paymentTransactions.list does.',
	},
	'paymentSessions.update': {
		riskLevel: 'write',
		description:
			'Update a payment session. Attributes: client_data, expires_at, reference, reference_origin, metadata. Actions (send true): _additional_data (request additional data for the payment); _refresh (update the payment session with fresh data from the payment gateway). Relationships: payment_wallet.',
	},
	'paymentSettingAdyens.create': {
		riskLevel: 'destructive',
		description:
			"Create a payment setting adyen. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata, merchant_account (required), api_key (required), public_key, live_url_prefix, webhook_endpoint_secret, token_webhook_endpoint_secret. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (validate the payment gateway credentials using the gateway’s own APIs). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentSettingAdyens.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment setting adyen: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentSettingAdyens.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment setting adyen. Returns type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at, public_key, live_url_prefix, webhook_endpoint_id, webhook_endpoint_url; include any of payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores.',
	},
	'paymentSettingAdyens.list': {
		riskLevel: 'read',
		description:
			'List all payment setting adyens. Each payment setting adyen has type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at, public_key, live_url_prefix, webhook_endpoint_id, webhook_endpoint_url. Relationships to include: payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentSettingAdyens.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment setting adyen. The event stores of a payment setting adyen, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentSettingAdyens.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment setting adyen. The events of a payment setting adyen, as event records: page, filter and sort them as events.list does.',
	},
	'paymentSettingAdyens.listOrderSubscriptions': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscriptions associated to the payment setting adyen. The order subscriptions of a payment setting adyen, as order subscription records: page, filter and sort them as orderSubscriptions.list does.',
	},
	'paymentSettingAdyens.listPaymentLinks': {
		riskLevel: 'read',
		description:
			'Retrieve the payment links associated to the payment setting adyen. The payment links of a payment setting adyen, as payment link records: page, filter and sort them as paymentLinks.list does.',
	},
	'paymentSettingAdyens.listPaymentSessions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment sessions associated to the payment setting adyen. The payment sessions of a payment setting adyen, as payment session records: page, filter and sort them as paymentSessions.list does.',
	},
	'paymentSettingAdyens.listPaymentTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment transactions associated to the payment setting adyen. The payment transactions of a payment setting adyen, as payment transaction records: page, filter and sort them as paymentTransactions.list does.',
	},
	'paymentSettingAdyens.listPaymentWallets': {
		riskLevel: 'read',
		description:
			'Retrieve the payment wallets associated to the payment setting adyen. The payment wallets of a payment setting adyen, as payment wallet records: page, filter and sort them as paymentWallets.list does.',
	},
	'paymentSettingAdyens.update': {
		riskLevel: 'destructive',
		description:
			"Update a payment setting adyen. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata, merchant_account, api_key, public_key, live_url_prefix, webhook_endpoint_secret, token_webhook_endpoint_secret. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (validate the payment gateway credentials using the gateway’s own APIs); _provision_webhook (retry the automatic creation of the gateway webhook for a pending payment setting). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentSettingBraintrees.create': {
		riskLevel: 'destructive',
		description:
			"Create a payment setting braintree. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata, merchant_id (required), public_key (required), private_key (required), merchant_account_id (required), google_pay_merchant_id. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (validate the payment gateway credentials using the gateway’s own APIs). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentSettingBraintrees.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment setting braintree: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentSettingBraintrees.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment setting braintree. Returns type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at, public_key, merchant_account_id, google_pay_merchant_id, webhook_endpoint_url; include any of payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores.',
	},
	'paymentSettingBraintrees.list': {
		riskLevel: 'read',
		description:
			'List all payment setting braintrees. Each payment setting braintree has type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at, public_key, merchant_account_id, google_pay_merchant_id, webhook_endpoint_url. Relationships to include: payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentSettingBraintrees.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment setting braintree. The event stores of a payment setting braintree, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentSettingBraintrees.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment setting braintree. The events of a payment setting braintree, as event records: page, filter and sort them as events.list does.',
	},
	'paymentSettingBraintrees.listOrderSubscriptions': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscriptions associated to the payment setting braintree. The order subscriptions of a payment setting braintree, as order subscription records: page, filter and sort them as orderSubscriptions.list does.',
	},
	'paymentSettingBraintrees.listPaymentLinks': {
		riskLevel: 'read',
		description:
			'Retrieve the payment links associated to the payment setting braintree. The payment links of a payment setting braintree, as payment link records: page, filter and sort them as paymentLinks.list does.',
	},
	'paymentSettingBraintrees.listPaymentSessions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment sessions associated to the payment setting braintree. The payment sessions of a payment setting braintree, as payment session records: page, filter and sort them as paymentSessions.list does.',
	},
	'paymentSettingBraintrees.listPaymentTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment transactions associated to the payment setting braintree. The payment transactions of a payment setting braintree, as payment transaction records: page, filter and sort them as paymentTransactions.list does.',
	},
	'paymentSettingBraintrees.listPaymentWallets': {
		riskLevel: 'read',
		description:
			'Retrieve the payment wallets associated to the payment setting braintree. The payment wallets of a payment setting braintree, as payment wallet records: page, filter and sort them as paymentWallets.list does.',
	},
	'paymentSettingBraintrees.update': {
		riskLevel: 'destructive',
		description:
			"Update a payment setting braintree. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata, merchant_id, public_key, private_key, merchant_account_id, google_pay_merchant_id. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (validate the payment gateway credentials using the gateway’s own APIs). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentSettingCheckoutComs.create': {
		riskLevel: 'destructive',
		description:
			"Create a payment setting checkout com. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata, secret_key (required), public_key (required), entity_id, processing_channel_id. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (validate the payment gateway credentials using the gateway’s own APIs). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentSettingCheckoutComs.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment setting checkout com: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentSettingCheckoutComs.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment setting checkout com. Returns type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at, public_key, entity_id, processing_channel_id, webhook_endpoint_id and 1 more; include any of payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores.',
	},
	'paymentSettingCheckoutComs.list': {
		riskLevel: 'read',
		description:
			'List all payment setting checkout coms. Each payment setting checkout com has type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at, public_key, entity_id, processing_channel_id, webhook_endpoint_id and 1 more. Relationships to include: payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentSettingCheckoutComs.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment setting checkout com. The event stores of a payment setting checkout com, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentSettingCheckoutComs.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment setting checkout com. The events of a payment setting checkout com, as event records: page, filter and sort them as events.list does.',
	},
	'paymentSettingCheckoutComs.listOrderSubscriptions': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscriptions associated to the payment setting checkout com. The order subscriptions of a payment setting checkout com, as order subscription records: page, filter and sort them as orderSubscriptions.list does.',
	},
	'paymentSettingCheckoutComs.listPaymentLinks': {
		riskLevel: 'read',
		description:
			'Retrieve the payment links associated to the payment setting checkout com. The payment links of a payment setting checkout com, as payment link records: page, filter and sort them as paymentLinks.list does.',
	},
	'paymentSettingCheckoutComs.listPaymentSessions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment sessions associated to the payment setting checkout com. The payment sessions of a payment setting checkout com, as payment session records: page, filter and sort them as paymentSessions.list does.',
	},
	'paymentSettingCheckoutComs.listPaymentTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment transactions associated to the payment setting checkout com. The payment transactions of a payment setting checkout com, as payment transaction records: page, filter and sort them as paymentTransactions.list does.',
	},
	'paymentSettingCheckoutComs.listPaymentWallets': {
		riskLevel: 'read',
		description:
			'Retrieve the payment wallets associated to the payment setting checkout com. The payment wallets of a payment setting checkout com, as payment wallet records: page, filter and sort them as paymentWallets.list does.',
	},
	'paymentSettingCheckoutComs.update': {
		riskLevel: 'destructive',
		description:
			"Update a payment setting checkout com. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata, secret_key, public_key, entity_id, processing_channel_id. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (validate the payment gateway credentials using the gateway’s own APIs); _provision_webhook (retry the automatic creation of the gateway webhook for a pending payment setting). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentSettingExternals.create': {
		riskLevel: 'destructive',
		description:
			"Create a payment setting external. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata, external_includes, session_url, authorization_url (required), capture_url (required), void_url (required), refund_url (required), token_url. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured. Commerce Layer sends order data to the URLs set here and acts on their answers (prices, validations, payments, promotions or taxes), signed with a shared secret the plugin leaves out of answers.",
	},
	'paymentSettingExternals.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment setting external: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentSettingExternals.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment setting external. Returns type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at, circuit_state, circuit_failure_count, external_includes, session_url and 6 more; include any of payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores.',
	},
	'paymentSettingExternals.list': {
		riskLevel: 'read',
		description:
			'List all payment setting externals. Each payment setting external has type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at, circuit_state, circuit_failure_count, external_includes, session_url and 6 more. Relationships to include: payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentSettingExternals.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment setting external. The event stores of a payment setting external, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentSettingExternals.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment setting external. The events of a payment setting external, as event records: page, filter and sort them as events.list does.',
	},
	'paymentSettingExternals.listOrderSubscriptions': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscriptions associated to the payment setting external. The order subscriptions of a payment setting external, as order subscription records: page, filter and sort them as orderSubscriptions.list does.',
	},
	'paymentSettingExternals.listPaymentLinks': {
		riskLevel: 'read',
		description:
			'Retrieve the payment links associated to the payment setting external. The payment links of a payment setting external, as payment link records: page, filter and sort them as paymentLinks.list does.',
	},
	'paymentSettingExternals.listPaymentSessions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment sessions associated to the payment setting external. The payment sessions of a payment setting external, as payment session records: page, filter and sort them as paymentSessions.list does.',
	},
	'paymentSettingExternals.listPaymentTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment transactions associated to the payment setting external. The payment transactions of a payment setting external, as payment transaction records: page, filter and sort them as paymentTransactions.list does.',
	},
	'paymentSettingExternals.listPaymentWallets': {
		riskLevel: 'read',
		description:
			'Retrieve the payment wallets associated to the payment setting external. The payment wallets of a payment setting external, as payment wallet records: page, filter and sort them as paymentWallets.list does.',
	},
	'paymentSettingExternals.update': {
		riskLevel: 'destructive',
		description:
			"Update a payment setting external. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata, external_includes, session_url, authorization_url, capture_url, void_url, refund_url, token_url. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _reset_circuit (reset the circuit breaker associated to this resource to 'closed' state and zero failures count). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured. Commerce Layer sends order data to the URLs set here and acts on their answers (prices, validations, payments, promotions or taxes), signed with a shared secret the plugin leaves out of answers.",
	},
	'paymentSettingGiftCards.create': {
		riskLevel: 'destructive',
		description:
			"Create a payment setting gift card. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentSettingGiftCards.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment setting gift card: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentSettingGiftCards.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment setting gift card. Returns type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at; include any of payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores.',
	},
	'paymentSettingGiftCards.list': {
		riskLevel: 'read',
		description:
			'List all payment setting gift cards. Each payment setting gift card has type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at. Relationships to include: payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentSettingGiftCards.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment setting gift card. The event stores of a payment setting gift card, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentSettingGiftCards.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment setting gift card. The events of a payment setting gift card, as event records: page, filter and sort them as events.list does.',
	},
	'paymentSettingGiftCards.listOrderSubscriptions': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscriptions associated to the payment setting gift card. The order subscriptions of a payment setting gift card, as order subscription records: page, filter and sort them as orderSubscriptions.list does.',
	},
	'paymentSettingGiftCards.listPaymentLinks': {
		riskLevel: 'read',
		description:
			'Retrieve the payment links associated to the payment setting gift card. The payment links of a payment setting gift card, as payment link records: page, filter and sort them as paymentLinks.list does.',
	},
	'paymentSettingGiftCards.listPaymentSessions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment sessions associated to the payment setting gift card. The payment sessions of a payment setting gift card, as payment session records: page, filter and sort them as paymentSessions.list does.',
	},
	'paymentSettingGiftCards.listPaymentTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment transactions associated to the payment setting gift card. The payment transactions of a payment setting gift card, as payment transaction records: page, filter and sort them as paymentTransactions.list does.',
	},
	'paymentSettingGiftCards.listPaymentWallets': {
		riskLevel: 'read',
		description:
			'Retrieve the payment wallets associated to the payment setting gift card. The payment wallets of a payment setting gift card, as payment wallet records: page, filter and sort them as paymentWallets.list does.',
	},
	'paymentSettingGiftCards.update': {
		riskLevel: 'destructive',
		description:
			"Update a payment setting gift card. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentSettingManuals.create': {
		riskLevel: 'destructive',
		description:
			"Create a payment setting manual. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentSettingManuals.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment setting manual: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentSettingManuals.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment setting manual. Returns type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at; include any of payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores.',
	},
	'paymentSettingManuals.list': {
		riskLevel: 'read',
		description:
			'List all payment setting manuals. Each payment setting manual has type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at. Relationships to include: payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentSettingManuals.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment setting manual. The event stores of a payment setting manual, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentSettingManuals.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment setting manual. The events of a payment setting manual, as event records: page, filter and sort them as events.list does.',
	},
	'paymentSettingManuals.listOrderSubscriptions': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscriptions associated to the payment setting manual. The order subscriptions of a payment setting manual, as order subscription records: page, filter and sort them as orderSubscriptions.list does.',
	},
	'paymentSettingManuals.listPaymentLinks': {
		riskLevel: 'read',
		description:
			'Retrieve the payment links associated to the payment setting manual. The payment links of a payment setting manual, as payment link records: page, filter and sort them as paymentLinks.list does.',
	},
	'paymentSettingManuals.listPaymentSessions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment sessions associated to the payment setting manual. The payment sessions of a payment setting manual, as payment session records: page, filter and sort them as paymentSessions.list does.',
	},
	'paymentSettingManuals.listPaymentTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment transactions associated to the payment setting manual. The payment transactions of a payment setting manual, as payment transaction records: page, filter and sort them as paymentTransactions.list does.',
	},
	'paymentSettingManuals.listPaymentWallets': {
		riskLevel: 'read',
		description:
			'Retrieve the payment wallets associated to the payment setting manual. The payment wallets of a payment setting manual, as payment wallet records: page, filter and sort them as paymentWallets.list does.',
	},
	'paymentSettingManuals.update': {
		riskLevel: 'destructive',
		description:
			"Update a payment setting manual. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentSettingPaypals.create': {
		riskLevel: 'destructive',
		description:
			"Create a payment setting paypal. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata, client_id (required), client_secret (required). Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (validate the payment gateway credentials using the gateway’s own APIs). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentSettingPaypals.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment setting paypal: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentSettingPaypals.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment setting paypal. Returns type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at, client_id, webhook_id, webhook_endpoint_url; include any of payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores.',
	},
	'paymentSettingPaypals.list': {
		riskLevel: 'read',
		description:
			'List all payment setting paypals. Each payment setting paypal has type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at, client_id, webhook_id, webhook_endpoint_url. Relationships to include: payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentSettingPaypals.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment setting paypal. The event stores of a payment setting paypal, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentSettingPaypals.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment setting paypal. The events of a payment setting paypal, as event records: page, filter and sort them as events.list does.',
	},
	'paymentSettingPaypals.listOrderSubscriptions': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscriptions associated to the payment setting paypal. The order subscriptions of a payment setting paypal, as order subscription records: page, filter and sort them as orderSubscriptions.list does.',
	},
	'paymentSettingPaypals.listPaymentLinks': {
		riskLevel: 'read',
		description:
			'Retrieve the payment links associated to the payment setting paypal. The payment links of a payment setting paypal, as payment link records: page, filter and sort them as paymentLinks.list does.',
	},
	'paymentSettingPaypals.listPaymentSessions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment sessions associated to the payment setting paypal. The payment sessions of a payment setting paypal, as payment session records: page, filter and sort them as paymentSessions.list does.',
	},
	'paymentSettingPaypals.listPaymentTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment transactions associated to the payment setting paypal. The payment transactions of a payment setting paypal, as payment transaction records: page, filter and sort them as paymentTransactions.list does.',
	},
	'paymentSettingPaypals.listPaymentWallets': {
		riskLevel: 'read',
		description:
			'Retrieve the payment wallets associated to the payment setting paypal. The payment wallets of a payment setting paypal, as payment wallet records: page, filter and sort them as paymentWallets.list does.',
	},
	'paymentSettingPaypals.update': {
		riskLevel: 'destructive',
		description:
			"Update a payment setting paypal. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata, client_id, client_secret. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (validate the payment gateway credentials using the gateway’s own APIs); _provision_webhook (retry the automatic creation of the gateway webhook for a pending payment setting). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentSettingStripes.create': {
		riskLevel: 'destructive',
		description:
			"Create a payment setting stripe. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata, api_key (required), public_key, connected_account. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (validate the payment gateway credentials using the gateway’s own APIs). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentSettingStripes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment setting stripe: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentSettingStripes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment setting stripe. Returns type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at, public_key, connected_account, webhook_endpoint_id, webhook_endpoint_url; include any of payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores.',
	},
	'paymentSettingStripes.list': {
		riskLevel: 'read',
		description:
			'List all payment setting stripes. Each payment setting stripe has type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at, public_key, connected_account, webhook_endpoint_id, webhook_endpoint_url. Relationships to include: payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentSettingStripes.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment setting stripe. The event stores of a payment setting stripe, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentSettingStripes.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment setting stripe. The events of a payment setting stripe, as event records: page, filter and sort them as events.list does.',
	},
	'paymentSettingStripes.listOrderSubscriptions': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscriptions associated to the payment setting stripe. The order subscriptions of a payment setting stripe, as order subscription records: page, filter and sort them as orderSubscriptions.list does.',
	},
	'paymentSettingStripes.listPaymentLinks': {
		riskLevel: 'read',
		description:
			'Retrieve the payment links associated to the payment setting stripe. The payment links of a payment setting stripe, as payment link records: page, filter and sort them as paymentLinks.list does.',
	},
	'paymentSettingStripes.listPaymentSessions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment sessions associated to the payment setting stripe. The payment sessions of a payment setting stripe, as payment session records: page, filter and sort them as paymentSessions.list does.',
	},
	'paymentSettingStripes.listPaymentTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment transactions associated to the payment setting stripe. The payment transactions of a payment setting stripe, as payment transaction records: page, filter and sort them as paymentTransactions.list does.',
	},
	'paymentSettingStripes.listPaymentWallets': {
		riskLevel: 'read',
		description:
			'Retrieve the payment wallets associated to the payment setting stripe. The payment wallets of a payment setting stripe, as payment wallet records: page, filter and sort them as paymentWallets.list does.',
	},
	'paymentSettingStripes.update': {
		riskLevel: 'destructive',
		description:
			"Update a payment setting stripe. Attributes: gateway_version, idempotency_window_mins, auto_capture, auto_place, name, reference, reference_origin, metadata, api_key, public_key, connected_account. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (validate the payment gateway credentials using the gateway’s own APIs); _provision_webhook (retry the automatic creation of the gateway webhook for a pending payment setting). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paymentSettings.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment setting. Returns type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at; include any of payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores.',
	},
	'paymentSettings.list': {
		riskLevel: 'read',
		description:
			'List all payment settings. Each payment setting has type, gateway_version, idempotency_window_mins, internal_versions, internal_versionable, auto_capture, auto_place, status, name, disabled_at. Relationships to include: payment_links, payment_sessions, payment_transactions, payment_wallets, order_subscriptions, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentSettings.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment setting. The event stores of a payment setting, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentSettings.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment setting. The events of a payment setting, as event records: page, filter and sort them as events.list does.',
	},
	'paymentSettings.listOrderSubscriptions': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscriptions associated to the payment setting. The order subscriptions of a payment setting, as order subscription records: page, filter and sort them as orderSubscriptions.list does.',
	},
	'paymentSettings.listPaymentLinks': {
		riskLevel: 'read',
		description:
			'Retrieve the payment links associated to the payment setting. The payment links of a payment setting, as payment link records: page, filter and sort them as paymentLinks.list does.',
	},
	'paymentSettings.listPaymentSessions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment sessions associated to the payment setting. The payment sessions of a payment setting, as payment session records: page, filter and sort them as paymentSessions.list does.',
	},
	'paymentSettings.listPaymentTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment transactions associated to the payment setting. The payment transactions of a payment setting, as payment transaction records: page, filter and sort them as paymentTransactions.list does.',
	},
	'paymentSettings.listPaymentWallets': {
		riskLevel: 'read',
		description:
			'Retrieve the payment wallets associated to the payment setting. The payment wallets of a payment setting, as payment wallet records: page, filter and sort them as paymentWallets.list does.',
	},
	'paymentTransactions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment transaction. Returns type, status, payment_type, token, currency_code, amount_cents, amount_float, formatted_amount, request_data, response_data, options, requires_action_at, processing_at, succeeded_at and 4 more; include any of payment_session, order, payment_setting, attachments, events, event_stores.',
	},
	'paymentTransactions.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the payment transaction. The order of a payment transaction, as one order record (include and fields as orders.get takes them).',
	},
	'paymentTransactions.getPaymentSession': {
		riskLevel: 'read',
		description:
			'Retrieve the payment session associated to the payment transaction. The payment session of a payment transaction, as one payment session record (include and fields as paymentSessions.get takes them).',
	},
	'paymentTransactions.list': {
		riskLevel: 'read',
		description:
			'List all payment transactions. Each payment transaction has type, status, payment_type, token, currency_code, amount_cents, amount_float, formatted_amount, request_data, response_data, options, requires_action_at, processing_at, succeeded_at and 4 more. Relationships to include: payment_session, order, payment_setting, attachments, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentTransactions.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the payment transaction. The attachments of a payment transaction, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'paymentTransactions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment transaction. The event stores of a payment transaction, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentTransactions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment transaction. The events of a payment transaction, as event records: page, filter and sort them as events.list does.',
	},
	'paymentVoids.create': {
		riskLevel: 'destructive',
		description:
			"Create a payment void. Attributes: options, reference, reference_origin, metadata. Actions (send true): _internal_version (force a specific supported internal payload version for this request, overriding the payment setting's configured default). Relationships: payment_session (required), payment_authorization (required). Releases an authorization.",
	},
	'paymentVoids.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment void: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentVoids.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment void. Returns type, status, payment_type, token, currency_code, amount_cents, amount_float, formatted_amount, request_data, response_data, options, requires_action_at, processing_at, succeeded_at and 4 more; include any of payment_session, order, payment_setting, attachments, events, event_stores, payment_authorization.',
	},
	'paymentVoids.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the payment void. The order of a payment void, as one order record (include and fields as orders.get takes them).',
	},
	'paymentVoids.getPaymentAuthorization': {
		riskLevel: 'read',
		description:
			'Retrieve the payment authorization associated to the payment void. The payment authorization of a payment void, as one payment authorization record (include and fields as paymentAuthorizations.get takes them).',
	},
	'paymentVoids.getPaymentSession': {
		riskLevel: 'read',
		description:
			'Retrieve the payment session associated to the payment void. The payment session of a payment void, as one payment session record (include and fields as paymentSessions.get takes them).',
	},
	'paymentVoids.list': {
		riskLevel: 'read',
		description:
			'List all payment voids. Each payment void has type, status, payment_type, token, currency_code, amount_cents, amount_float, formatted_amount, request_data, response_data, options, requires_action_at, processing_at, succeeded_at and 4 more. Relationships to include: payment_session, order, payment_setting, attachments, events, event_stores, payment_authorization. Sorts by any attribute above (`-created_at`).',
	},
	'paymentVoids.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the payment void. The attachments of a payment void, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'paymentVoids.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment void. The event stores of a payment void, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentVoids.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment void. The events of a payment void, as event records: page, filter and sort them as events.list does.',
	},
	'paymentVoids.update': {
		riskLevel: 'write',
		description:
			'Update a payment void. Attributes: reference, reference_origin, metadata.',
	},
	'paymentWallets.create': {
		riskLevel: 'write',
		description:
			"Create a payment wallet. Attributes: customer_token, payment_token, options, expires_at, reference, reference_origin, metadata. Actions (send true): _payment_details (on create if you want to send details for the payment to be stored); _internal_version (force a specific supported internal payload version for this request, overriding the payment setting's configured default). Relationships: customer (required), payment_setting (required).",
	},
	'paymentWallets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a payment wallet: Commerce Layer removes it for good (there is no undo).',
	},
	'paymentWallets.get': {
		riskLevel: 'read',
		description:
			'Retrieve a payment wallet. Returns status, token, customer_token, payment_token, options, payment_data, request_data, response_data, requires_action_at, processing_at, succeeded_at, canceled_at, expires_at; include any of customer, payment_setting, payment_sessions, order_subscriptions, attachments, events, event_stores.',
	},
	'paymentWallets.getCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the customer associated to the payment wallet. The customer of a payment wallet, as one customer record (include and fields as customers.get takes them).',
	},
	'paymentWallets.getPaymentSetting': {
		riskLevel: 'read',
		description:
			'Retrieve the payment setting associated to the payment wallet. The payment setting of a payment wallet, as one payment setting record (include and fields as paymentSettings.get takes them).',
	},
	'paymentWallets.list': {
		riskLevel: 'read',
		description:
			'List all payment wallets. Each payment wallet has status, token, customer_token, payment_token, options, payment_data, request_data, response_data, requires_action_at, processing_at, succeeded_at, canceled_at, expires_at. Relationships to include: customer, payment_setting, payment_sessions, order_subscriptions, attachments, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paymentWallets.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the payment wallet. The attachments of a payment wallet, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'paymentWallets.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the payment wallet. The event stores of a payment wallet, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paymentWallets.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the payment wallet. The events of a payment wallet, as event records: page, filter and sort them as events.list does.',
	},
	'paymentWallets.listOrderSubscriptions': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscriptions associated to the payment wallet. The order subscriptions of a payment wallet, as order subscription records: page, filter and sort them as orderSubscriptions.list does.',
	},
	'paymentWallets.listPaymentSessions': {
		riskLevel: 'read',
		description:
			'Retrieve the payment sessions associated to the payment wallet. The payment sessions of a payment wallet, as payment session records: page, filter and sort them as paymentSessions.list does.',
	},
	'paymentWallets.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Update a payment wallet. Attributes: payment_token, expires_at, reference, reference_origin, metadata. Actions (send true): _refresh (update the payment wallet with fresh data from the payment gateway); _cancel (cancel this payment wallet). _cancel cancels the payment wallet, as paymentWallets.delete does; Commerce Layer can't restore it.",
	},
	'paypalGateways.create': {
		riskLevel: 'destructive',
		description:
			"Create a paypal gateway. Attributes: name (required), force_payments, idempotency_window_mins, reference, reference_origin, metadata, client_id (required), client_secret (required). Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (check the credentials against the payment gateway's APIs). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paypalGateways.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a paypal gateway: Commerce Layer removes it for good (there is no undo).',
	},
	'paypalGateways.get': {
		riskLevel: 'read',
		description:
			'Retrieve a paypal gateway. Returns name, force_payments, idempotency_window_mins, credential_keys, disabled_at; include any of event_stores.',
	},
	'paypalGateways.list': {
		riskLevel: 'read',
		description:
			'List all paypal gateways. Each paypal gateway has name, force_payments, idempotency_window_mins, credential_keys, disabled_at. Relationships to include: event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paypalGateways.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the paypal gateway. The event stores of a paypal gateway, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paypalGateways.update': {
		riskLevel: 'destructive',
		description:
			"Update a paypal gateway. Attributes: name, force_payments, idempotency_window_mins, reference, reference_origin, metadata, client_id, client_secret. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (check the credentials against the payment gateway's APIs). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'paypalPayments.create': {
		riskLevel: 'write',
		description:
			'Create a paypal payment. Attributes: return_url (required), cancel_url (required), note_to_payer, reference, reference_origin, metadata. Relationships: order (required).',
	},
	'paypalPayments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a paypal payment: Commerce Layer removes it for good (there is no undo).',
	},
	'paypalPayments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a paypal payment. Returns return_url, cancel_url, note_to_payer, paypal_payer_id, name, paypal_id, status, approval_url, mismatched_amounts, payment_instrument; include any of order, event_stores.',
	},
	'paypalPayments.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the paypal payment. The order of a paypal payment, as one order record (include and fields as orders.get takes them).',
	},
	'paypalPayments.list': {
		riskLevel: 'read',
		description:
			'List all paypal payments. Each paypal payment has return_url, cancel_url, note_to_payer, paypal_payer_id, name, paypal_id, status, approval_url, mismatched_amounts, payment_instrument. Relationships to include: order, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'paypalPayments.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the paypal payment. The event stores of a paypal payment, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'paypalPayments.update': {
		riskLevel: 'write',
		description:
			"Update a paypal payment. Attributes: paypal_payer_id, reference, reference_origin, metadata. Actions (send true): _refresh (refresh the payment's pending transactions and reconcile their status with PayPal). Relationships: order.",
	},
	'percentageDiscountPromotions.create': {
		riskLevel: 'destructive',
		description:
			'Create a percentage discount promotion. Attributes: name (required), currency_code, exclusive, priority, starts_at (required), expires_at (required), total_usage_limit, reference, reference_origin, metadata, percentage (required). Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: market, sku_list, tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'percentageDiscountPromotions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a percentage discount promotion: Commerce Layer removes it for good (there is no undo).',
	},
	'percentageDiscountPromotions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a percentage discount promotion. Returns name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 2 more; include any of market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores, skus.',
	},
	'percentageDiscountPromotions.getCouponCodesPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the coupon codes promotion rule associated to the percentage discount promotion. The coupon codes promotion rule of a percentage discount promotion, as one coupon codes promotion rule record (include and fields as couponCodesPromotionRules.get takes them).',
	},
	'percentageDiscountPromotions.getCustomPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the custom promotion rule associated to the percentage discount promotion. The custom promotion rule of a percentage discount promotion, as one custom promotion rule record (include and fields as customPromotionRules.get takes them).',
	},
	'percentageDiscountPromotions.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the percentage discount promotion. The market of a percentage discount promotion, as one market record (include and fields as markets.get takes them).',
	},
	'percentageDiscountPromotions.getOrderAmountPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the order amount promotion rule associated to the percentage discount promotion. The order amount promotion rule of a percentage discount promotion, as one order amount promotion rule record (include and fields as orderAmountPromotionRules.get takes them).',
	},
	'percentageDiscountPromotions.getSkuList': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list associated to the percentage discount promotion. The sku list of a percentage discount promotion, as one sku list record (include and fields as skuLists.get takes them).',
	},
	'percentageDiscountPromotions.getSkuListPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list promotion rule associated to the percentage discount promotion. The sku list promotion rule of a percentage discount promotion, as one sku list promotion rule record (include and fields as skuListPromotionRules.get takes them).',
	},
	'percentageDiscountPromotions.list': {
		riskLevel: 'read',
		description:
			'List all percentage discount promotions. Each percentage discount promotion has name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 2 more. Relationships to include: market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores, skus. Sorts by any attribute above (`-created_at`).',
	},
	'percentageDiscountPromotions.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the percentage discount promotion. The attachments of a percentage discount promotion, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'percentageDiscountPromotions.listCoupons': {
		riskLevel: 'read',
		description:
			'Retrieve the coupons associated to the percentage discount promotion. The coupons of a percentage discount promotion, as coupon records: page, filter and sort them as coupons.list does.',
	},
	'percentageDiscountPromotions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the percentage discount promotion. The event stores of a percentage discount promotion, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'percentageDiscountPromotions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the percentage discount promotion. The events of a percentage discount promotion, as event records: page, filter and sort them as events.list does.',
	},
	'percentageDiscountPromotions.listSkus': {
		riskLevel: 'read',
		description:
			'Retrieve the skus associated to the percentage discount promotion. The skus of a percentage discount promotion, as sku records: page, filter and sort them as skus.list does.',
	},
	'percentageDiscountPromotions.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the percentage discount promotion. The tags of a percentage discount promotion, as tag records: page, filter and sort them as tags.list does.',
	},
	'percentageDiscountPromotions.update': {
		riskLevel: 'destructive',
		description:
			'Update a percentage discount promotion. Attributes: name, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, reference, reference_origin, metadata, percentage. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: market, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, tags. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'pickups.get': {
		riskLevel: 'read',
		description:
			'Retrieve a pickup. Returns type, status, internal_id; include any of shipment, parcels, events, event_stores.',
	},
	'pickups.getShipment': {
		riskLevel: 'read',
		description:
			'Retrieve the shipment associated to the pickup. The shipment of a pickup, as one shipment record (include and fields as shipments.get takes them).',
	},
	'pickups.list': {
		riskLevel: 'read',
		description:
			'List all pickups. Each pickup has type, status, internal_id. Relationships to include: shipment, parcels, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'pickups.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the pickup. The event stores of a pickup, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'pickups.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the pickup. The events of a pickup, as event records: page, filter and sort them as events.list does.',
	},
	'pickups.listParcels': {
		riskLevel: 'read',
		description:
			'Retrieve the parcels associated to the pickup. The parcels of a pickup, as parcel records: page, filter and sort them as parcels.list does.',
	},
	'priceFrequencyTiers.create': {
		riskLevel: 'destructive',
		description:
			'Create a price frequency tier. Attributes: name (required), up_to, price_amount_cents (required), reference, reference_origin, metadata. Relationships: price (required). Changes what customers pay: prices and price lists apply to every new order in the markets that use them.',
	},
	'priceFrequencyTiers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a price frequency tier: Commerce Layer removes it for good (there is no undo).',
	},
	'priceFrequencyTiers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a price frequency tier. Returns name, type, up_to, price_amount_cents, price_amount_float, formatted_price_amount; include any of price, attachments, event_stores, events.',
	},
	'priceFrequencyTiers.getPrice': {
		riskLevel: 'read',
		description:
			'Retrieve the price associated to the price frequency tier. The price of a price frequency tier, as one price record (include and fields as prices.get takes them).',
	},
	'priceFrequencyTiers.list': {
		riskLevel: 'read',
		description:
			'List all price frequency tiers. Each price frequency tier has name, type, up_to, price_amount_cents, price_amount_float, formatted_price_amount. Relationships to include: price, attachments, event_stores, events. Sorts by any attribute above (`-created_at`).',
	},
	'priceFrequencyTiers.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the price frequency tier. The attachments of a price frequency tier, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'priceFrequencyTiers.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the price frequency tier. The event stores of a price frequency tier, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'priceFrequencyTiers.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the price frequency tier. The events of a price frequency tier, as event records: page, filter and sort them as events.list does.',
	},
	'priceFrequencyTiers.update': {
		riskLevel: 'destructive',
		description:
			'Update a price frequency tier. Attributes: name, up_to, price_amount_cents, reference, reference_origin, metadata. Relationships: price. Changes what customers pay: prices and price lists apply to every new order in the markets that use them.',
	},
	'priceListSchedulers.create': {
		riskLevel: 'destructive',
		description:
			'Create a price list scheduler. Attributes: name (required), starts_at (required), expires_at (required), reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: market (required), price_list (required). Changes what customers pay: prices and price lists apply to every new order in the markets that use them.',
	},
	'priceListSchedulers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a price list scheduler: Commerce Layer removes it for good (there is no undo).',
	},
	'priceListSchedulers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a price list scheduler. Returns name, starts_at, expires_at, active, status, disabled_at; include any of market, price_list, events, event_stores.',
	},
	'priceListSchedulers.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the price list scheduler. The market of a price list scheduler, as one market record (include and fields as markets.get takes them).',
	},
	'priceListSchedulers.getPriceList': {
		riskLevel: 'read',
		description:
			'Retrieve the price list associated to the price list scheduler. The price list of a price list scheduler, as one price list record (include and fields as priceLists.get takes them).',
	},
	'priceListSchedulers.list': {
		riskLevel: 'read',
		description:
			'List all price list schedulers. Each price list scheduler has name, starts_at, expires_at, active, status, disabled_at. Relationships to include: market, price_list, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'priceListSchedulers.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the price list scheduler. The event stores of a price list scheduler, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'priceListSchedulers.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the price list scheduler. The events of a price list scheduler, as event records: page, filter and sort them as events.list does.',
	},
	'priceListSchedulers.update': {
		riskLevel: 'destructive',
		description:
			'Update a price list scheduler. Attributes: name, starts_at, expires_at, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: market, price_list. Changes what customers pay: prices and price lists apply to every new order in the markets that use them.',
	},
	'priceLists.create': {
		riskLevel: 'destructive',
		description:
			'Create a price list. Attributes: name (required), code, currency_code (required), tax_included, reference, reference_origin, rules, metadata. Changes what customers pay: prices and price lists apply to every new order in the markets that use them.',
	},
	'priceLists.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a price list: Commerce Layer removes it for good (there is no undo).',
	},
	'priceLists.get': {
		riskLevel: 'read',
		description:
			'Retrieve a price list. Returns name, code, currency_code, tax_included, rule_outcomes, rules, resource_payload; include any of prices, price_list_schedulers, attachments, event_stores.',
	},
	'priceLists.list': {
		riskLevel: 'read',
		description:
			'List all price lists. Each price list has name, code, currency_code, tax_included, rule_outcomes, rules, resource_payload. Relationships to include: prices, price_list_schedulers, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'priceLists.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the price list. The attachments of a price list, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'priceLists.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the price list. The event stores of a price list, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'priceLists.listPriceListSchedulers': {
		riskLevel: 'read',
		description:
			'Retrieve the price list schedulers associated to the price list. The price list schedulers of a price list, as price list scheduler records: page, filter and sort them as priceListSchedulers.list does.',
	},
	'priceLists.listPrices': {
		riskLevel: 'read',
		description:
			'Retrieve the prices associated to the price list. The prices of a price list, as price records: page, filter and sort them as prices.list does.',
	},
	'priceLists.update': {
		riskLevel: 'destructive',
		description:
			'Update a price list. Attributes: name, code, currency_code, tax_included, reference, reference_origin, rules, metadata. Changes what customers pay: prices and price lists apply to every new order in the markets that use them.',
	},
	'priceTiers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a price tier. Returns name, type, up_to, price_amount_cents, price_amount_float, formatted_price_amount; include any of price, attachments, event_stores.',
	},
	'priceTiers.getPrice': {
		riskLevel: 'read',
		description:
			'Retrieve the price associated to the price tier. The price of a price tier, as one price record (include and fields as prices.get takes them).',
	},
	'priceTiers.list': {
		riskLevel: 'read',
		description:
			'List all price tiers. Each price tier has name, type, up_to, price_amount_cents, price_amount_float, formatted_price_amount. Relationships to include: price, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'priceTiers.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the price tier. The attachments of a price tier, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'priceTiers.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the price tier. The event stores of a price tier, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'priceVolumeTiers.create': {
		riskLevel: 'destructive',
		description:
			'Create a price volume tier. Attributes: name (required), up_to, price_amount_cents (required), reference, reference_origin, metadata. Relationships: price (required). Changes what customers pay: prices and price lists apply to every new order in the markets that use them.',
	},
	'priceVolumeTiers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a price volume tier: Commerce Layer removes it for good (there is no undo).',
	},
	'priceVolumeTiers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a price volume tier. Returns name, type, up_to, price_amount_cents, price_amount_float, formatted_price_amount; include any of price, attachments, event_stores, events.',
	},
	'priceVolumeTiers.getPrice': {
		riskLevel: 'read',
		description:
			'Retrieve the price associated to the price volume tier. The price of a price volume tier, as one price record (include and fields as prices.get takes them).',
	},
	'priceVolumeTiers.list': {
		riskLevel: 'read',
		description:
			'List all price volume tiers. Each price volume tier has name, type, up_to, price_amount_cents, price_amount_float, formatted_price_amount. Relationships to include: price, attachments, event_stores, events. Sorts by any attribute above (`-created_at`).',
	},
	'priceVolumeTiers.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the price volume tier. The attachments of a price volume tier, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'priceVolumeTiers.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the price volume tier. The event stores of a price volume tier, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'priceVolumeTiers.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the price volume tier. The events of a price volume tier, as event records: page, filter and sort them as events.list does.',
	},
	'priceVolumeTiers.update': {
		riskLevel: 'destructive',
		description:
			'Update a price volume tier. Attributes: name, up_to, price_amount_cents, reference, reference_origin, metadata. Relationships: price. Changes what customers pay: prices and price lists apply to every new order in the markets that use them.',
	},
	'prices.create': {
		riskLevel: 'destructive',
		description:
			'Create a price. Attributes: sku_code, amount_cents (required), compare_at_amount_cents, reference, reference_origin, rules, metadata. Relationships: price_list (required), sku (required), price_tiers. Changes what customers pay: prices and price lists apply to every new order in the markets that use them.',
	},
	'prices.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a price: Commerce Layer removes it for good (there is no undo).',
	},
	'prices.get': {
		riskLevel: 'read',
		description:
			'Retrieve a price. Returns currency_code, sku_code, amount_cents, amount_float, formatted_amount, original_amount_cents, formatted_original_amount, compare_at_amount_cents, compare_at_amount_float, formatted_compare_at_amount, rule_outcomes, processed_at, rules, resource_payload and 1 more; include any of price_list, sku, price_tiers, price_volume_tiers, price_frequency_tiers, attachments, jwt_customer, jwt_markets, jwt_stock_locations, event_stores.',
	},
	'prices.getJwtCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the jwt customer associated to the price. The jwt customer of a price, as one customer record (include and fields as customers.get takes them).',
	},
	'prices.getPriceList': {
		riskLevel: 'read',
		description:
			'Retrieve the price list associated to the price. The price list of a price, as one price list record (include and fields as priceLists.get takes them).',
	},
	'prices.getSku': {
		riskLevel: 'read',
		description:
			'Retrieve the sku associated to the price. The sku of a price, as one sku record (include and fields as skus.get takes them).',
	},
	'prices.list': {
		riskLevel: 'read',
		description:
			'List all prices. Each price has currency_code, sku_code, amount_cents, amount_float, formatted_amount, original_amount_cents, formatted_original_amount, compare_at_amount_cents, compare_at_amount_float, formatted_compare_at_amount, rule_outcomes, processed_at, rules, resource_payload and 1 more. Relationships to include: price_list, sku, price_tiers, price_volume_tiers, price_frequency_tiers, attachments, jwt_customer, jwt_markets, jwt_stock_locations, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'prices.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the price. The attachments of a price, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'prices.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the price. The event stores of a price, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'prices.listJwtMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the jwt markets associated to the price. The jwt markets of a price, as market records: page, filter and sort them as markets.list does.',
	},
	'prices.listJwtStockLocations': {
		riskLevel: 'read',
		description:
			'Retrieve the jwt stock locations associated to the price. The jwt stock locations of a price, as stock location records: page, filter and sort them as stockLocations.list does.',
	},
	'prices.listPriceFrequencyTiers': {
		riskLevel: 'read',
		description:
			'Retrieve the price frequency tiers associated to the price. The price frequency tiers of a price, as price frequency tier records: page, filter and sort them as priceFrequencyTiers.list does.',
	},
	'prices.listPriceTiers': {
		riskLevel: 'read',
		description:
			'Retrieve the price tiers associated to the price. The price tiers of a price, as price tier records: page, filter and sort them as priceTiers.list does.',
	},
	'prices.listPriceVolumeTiers': {
		riskLevel: 'read',
		description:
			'Retrieve the price volume tiers associated to the price. The price volume tiers of a price, as price volume tier records: page, filter and sort them as priceVolumeTiers.list does.',
	},
	'prices.update': {
		riskLevel: 'destructive',
		description:
			'Update a price. Attributes: sku_code, amount_cents, compare_at_amount_cents, processed_at, reference, reference_origin, rules, metadata. Relationships: price_list, sku, price_tiers. Changes what customers pay: prices and price lists apply to every new order in the markets that use them.',
	},
	'promotionRules.get': {
		riskLevel: 'read',
		description:
			'Retrieve a promotion rule. Returns type; include any of promotion, event_stores.',
	},
	'promotionRules.list': {
		riskLevel: 'read',
		description:
			'List all promotion rules. Each promotion rule has type. Relationships to include: promotion, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'promotionRules.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the promotion rule. The event stores of a promotion rule, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'promotions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a promotion. Returns name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 1 more; include any of market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores.',
	},
	'promotions.getCouponCodesPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the coupon codes promotion rule associated to the promotion. The coupon codes promotion rule of a promotion, as one coupon codes promotion rule record (include and fields as couponCodesPromotionRules.get takes them).',
	},
	'promotions.getCustomPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the custom promotion rule associated to the promotion. The custom promotion rule of a promotion, as one custom promotion rule record (include and fields as customPromotionRules.get takes them).',
	},
	'promotions.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the promotion. The market of a promotion, as one market record (include and fields as markets.get takes them).',
	},
	'promotions.getOrderAmountPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the order amount promotion rule associated to the promotion. The order amount promotion rule of a promotion, as one order amount promotion rule record (include and fields as orderAmountPromotionRules.get takes them).',
	},
	'promotions.getSkuList': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list associated to the promotion. The sku list of a promotion, as one sku list record (include and fields as skuLists.get takes them).',
	},
	'promotions.getSkuListPromotionRule': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list promotion rule associated to the promotion. The sku list promotion rule of a promotion, as one sku list promotion rule record (include and fields as skuListPromotionRules.get takes them).',
	},
	'promotions.list': {
		riskLevel: 'read',
		description:
			'List all promotions. Each promotion has name, type, currency_code, exclusive, priority, starts_at, expires_at, total_usage_limit, total_usage_count, total_usage_reached, active, status, weight, coupons_count and 1 more. Relationships to include: market, promotion_rules, order_amount_promotion_rule, sku_list_promotion_rule, coupon_codes_promotion_rule, custom_promotion_rule, sku_list, coupons, attachments, events, tags, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'promotions.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the promotion. The attachments of a promotion, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'promotions.listCoupons': {
		riskLevel: 'read',
		description:
			'Retrieve the coupons associated to the promotion. The coupons of a promotion, as coupon records: page, filter and sort them as coupons.list does.',
	},
	'promotions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the promotion. The event stores of a promotion, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'promotions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the promotion. The events of a promotion, as event records: page, filter and sort them as events.list does.',
	},
	'promotions.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the promotion. The tags of a promotion, as tag records: page, filter and sort them as tags.list does.',
	},
	'recurringOrderCopies.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a recurring order copy. Attributes: place_target_order, reference, reference_origin, metadata. Relationships: source_order (required), order_subscription (required). Copies an order and can place the copy (place_target_order), charging its payment source.',
	},
	'recurringOrderCopies.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a recurring order copy: Commerce Layer removes it for good (there is no undo).',
	},
	'recurringOrderCopies.get': {
		riskLevel: 'read',
		description:
			'Retrieve a recurring order copy. Returns type, status, started_at, completed_at, failed_at, errors_log, errors_count, place_target_order; include any of source_order, target_order, events, event_stores, order_subscription.',
	},
	'recurringOrderCopies.getOrderSubscription': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscription associated to the recurring order copy. The order subscription of a recurring order copy, as one order subscription record (include and fields as orderSubscriptions.get takes them).',
	},
	'recurringOrderCopies.getSourceOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the source order associated to the recurring order copy. The source order of a recurring order copy, as one order record (include and fields as orders.get takes them).',
	},
	'recurringOrderCopies.getTargetOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the target order associated to the recurring order copy. The target order of a recurring order copy, as one order record (include and fields as orders.get takes them).',
	},
	'recurringOrderCopies.list': {
		riskLevel: 'read',
		description:
			'List all recurring order copies. Each recurring order copy has type, status, started_at, completed_at, failed_at, errors_log, errors_count, place_target_order. Relationships to include: source_order, target_order, events, event_stores, order_subscription. Sorts by any attribute above (`-created_at`).',
	},
	'recurringOrderCopies.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the recurring order copy. The event stores of a recurring order copy, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'recurringOrderCopies.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the recurring order copy. The events of a recurring order copy, as event records: page, filter and sort them as events.list does.',
	},
	'recurringOrderCopies.update': {
		riskLevel: 'write',
		description:
			'Update a recurring order copy. Attributes: reference, reference_origin, metadata.',
	},
	'refunds.get': {
		riskLevel: 'read',
		description:
			'Retrieve a refund. Returns number, type, payment_method_type, currency_code, amount_cents, amount_float, formatted_amount, succeeded, message, error_code, error_detail, token, gateway_transaction_id, additional_data; include any of order, payment_source, attachments, events, event_stores, reference_capture, return.',
	},
	'refunds.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the refund. The order of a refund, as one order record (include and fields as orders.get takes them).',
	},
	'refunds.getReferenceCapture': {
		riskLevel: 'read',
		description:
			'Retrieve the reference capture associated to the refund. The reference capture of a refund, as one capture record (include and fields as captures.get takes them).',
	},
	'refunds.getReturn': {
		riskLevel: 'read',
		description:
			'Retrieve the return associated to the refund. The return of a refund, as one return record (include and fields as returns.get takes them).',
	},
	'refunds.list': {
		riskLevel: 'read',
		description:
			'List all refunds. Each refund has number, type, payment_method_type, currency_code, amount_cents, amount_float, formatted_amount, succeeded, message, error_code, error_detail, token, gateway_transaction_id, additional_data. Relationships to include: order, payment_source, attachments, events, event_stores, reference_capture, return. Sorts by any attribute above (`-created_at`).',
	},
	'refunds.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the refund. The attachments of a refund, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'refunds.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the refund. The event stores of a refund, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'refunds.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the refund. The events of a refund, as event records: page, filter and sort them as events.list does.',
	},
	'refunds.update': {
		riskLevel: 'destructive',
		description:
			"Update a refund. Attributes: succeeded, reference, reference_origin, metadata. Actions (send true): _forward (forward a stuck transaction to succeeded and update associated order states accordingly). _forward marks a stuck refund succeeded and updates the order's payment status.",
	},
	'reservedStocks.get': {
		riskLevel: 'read',
		description:
			'Retrieve a reserved stock. Returns quantity; include any of stock_item, sku, stock_reservations, event_stores.',
	},
	'reservedStocks.getSku': {
		riskLevel: 'read',
		description:
			'Retrieve the sku associated to the reserved stock. The sku of a reserved stock, as one sku record (include and fields as skus.get takes them).',
	},
	'reservedStocks.getStockItem': {
		riskLevel: 'read',
		description:
			'Retrieve the stock item associated to the reserved stock. The stock item of a reserved stock, as one stock item record (include and fields as stockItems.get takes them).',
	},
	'reservedStocks.list': {
		riskLevel: 'read',
		description:
			'List all reserved stocks. Each reserved stock has quantity. Relationships to include: stock_item, sku, stock_reservations, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'reservedStocks.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the reserved stock. The event stores of a reserved stock, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'reservedStocks.listStockReservations': {
		riskLevel: 'read',
		description:
			'Retrieve the stock reservations associated to the reserved stock. The stock reservations of a reserved stock, as stock reservation records: page, filter and sort them as stockReservations.list does.',
	},
	'resourceErrors.get': {
		riskLevel: 'read',
		description:
			'Retrieve a resource error. Returns name, code, message; include any of resource, event_stores.',
	},
	'resourceErrors.list': {
		riskLevel: 'read',
		description:
			'List all resource errors. Each resource error has name, code, message. Relationships to include: resource, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'resourceErrors.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the resource error. The event stores of a resource error, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'returnLineItems.create': {
		riskLevel: 'write',
		description:
			'Create a return line item. Attributes: quantity (required), return_reason, reference, reference_origin, metadata. Relationships: return (required), line_item (required).',
	},
	'returnLineItems.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a return line item: Commerce Layer removes it for good (there is no undo).',
	},
	'returnLineItems.get': {
		riskLevel: 'read',
		description:
			'Retrieve a return line item. Returns sku_code, bundle_code, quantity, name, image_url, total_amount_cents, total_amount_float, formatted_total_amount, return_reason, restocked_at; include any of return, line_item, event_stores.',
	},
	'returnLineItems.getLineItem': {
		riskLevel: 'read',
		description:
			'Retrieve the line item associated to the return line item. The line item of a return line item, as one line item record (include and fields as lineItems.get takes them).',
	},
	'returnLineItems.getReturn': {
		riskLevel: 'read',
		description:
			'Retrieve the return associated to the return line item. The return of a return line item, as one return record (include and fields as returns.get takes them).',
	},
	'returnLineItems.list': {
		riskLevel: 'read',
		description:
			'List all return line items. Each return line item has sku_code, bundle_code, quantity, name, image_url, total_amount_cents, total_amount_float, formatted_total_amount, return_reason, restocked_at. Relationships to include: return, line_item, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'returnLineItems.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the return line item. The event stores of a return line item, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'returnLineItems.update': {
		riskLevel: 'destructive',
		description:
			'Update a return line item. Attributes: quantity, return_reason, reference, reference_origin, metadata. Actions (send true): _restock (restock the line item). _restock puts the returned items back into stock.',
	},
	'returns.create': {
		riskLevel: 'write',
		description:
			'Create a return. Attributes: reference, reference_origin, metadata. Relationships: order (required), stock_location, tags.',
	},
	'returns.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a return: Commerce Layer removes it for good (there is no undo).',
	},
	'returns.get': {
		riskLevel: 'read',
		description:
			'Retrieve a return. Returns number, status, customer_email, skus_count, approved_at, cancelled_at, shipped_at, rejected_at, received_at, refunded_at, archived_at, estimated_refund_amount_cents, estimated_refund_amount_float, formatted_estimated_refund_amount; include any of order, customer, stock_location, origin_address, destination_address, return_line_items, payment_refunds, attachments, resource_errors, events, tags, event_stores.',
	},
	'returns.getCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the customer associated to the return. The customer of a return, as one customer record (include and fields as customers.get takes them).',
	},
	'returns.getDestinationAddress': {
		riskLevel: 'read',
		description:
			'Retrieve the destination address associated to the return. The destination address of a return, as one address record (include and fields as addresses.get takes them).',
	},
	'returns.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the return. The order of a return, as one order record (include and fields as orders.get takes them).',
	},
	'returns.getOriginAddress': {
		riskLevel: 'read',
		description:
			'Retrieve the origin address associated to the return. The origin address of a return, as one address record (include and fields as addresses.get takes them).',
	},
	'returns.getStockLocation': {
		riskLevel: 'read',
		description:
			'Retrieve the stock location associated to the return. The stock location of a return, as one stock location record (include and fields as stockLocations.get takes them).',
	},
	'returns.list': {
		riskLevel: 'read',
		description:
			'List all returns. Each return has number, status, customer_email, skus_count, approved_at, cancelled_at, shipped_at, rejected_at, received_at, refunded_at, archived_at, estimated_refund_amount_cents, estimated_refund_amount_float, formatted_estimated_refund_amount. Relationships to include: order, customer, stock_location, origin_address, destination_address, return_line_items, payment_refunds, attachments, resource_errors, events, tags, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'returns.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the return. The attachments of a return, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'returns.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the return. The event stores of a return, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'returns.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the return. The events of a return, as event records: page, filter and sort them as events.list does.',
	},
	'returns.listPaymentRefunds': {
		riskLevel: 'read',
		description:
			'Retrieve the payment refunds associated to the return. The payment refunds of a return, as payment refund records: page, filter and sort them as paymentRefunds.list does.',
	},
	'returns.listResourceErrors': {
		riskLevel: 'read',
		description:
			'Retrieve the resource errors associated to the return. The resource errors of a return, as resource error records: page, filter and sort them as resourceErrors.list does.',
	},
	'returns.listReturnLineItems': {
		riskLevel: 'read',
		description:
			'Retrieve the return line items associated to the return. The return line items of a return, as return line item records: page, filter and sort them as returnLineItems.list does.',
	},
	'returns.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the return. The tags of a return, as tag records: page, filter and sort them as tags.list does.',
	},
	'returns.update': {
		riskLevel: 'destructive',
		description:
			'Update a return. Attributes: reference, reference_origin, metadata. Actions (send true): _request (activate this return); _approve (mark this return as approved); _cancel (mark this return as cancelled); _ship (mark this return as shipped); _reject (mark this return as rejected); _receive (mark this return as received); _restock (restock all of the return line items); _archive (archive the return); _unarchive (unarchive the return). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: stock_location, tags. _approve, _reject, _receive, _restock, _ship and _cancel move the return (and its stock) along.',
	},
	'satispayGateways.create': {
		riskLevel: 'destructive',
		description:
			"Create a satispay gateway. Attributes: name (required), force_payments, idempotency_window_mins, reference, reference_origin, metadata, token (required). Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'satispayGateways.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a satispay gateway: Commerce Layer removes it for good (there is no undo).',
	},
	'satispayGateways.get': {
		riskLevel: 'read',
		description:
			'Retrieve a satispay gateway. Returns name, force_payments, idempotency_window_mins, credential_keys, disabled_at, key_id, webhook_endpoint_url; include any of event_stores.',
	},
	'satispayGateways.list': {
		riskLevel: 'read',
		description:
			'List all satispay gateways. Each satispay gateway has name, force_payments, idempotency_window_mins, credential_keys, disabled_at, key_id, webhook_endpoint_url. Relationships to include: event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'satispayGateways.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the satispay gateway. The event stores of a satispay gateway, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'satispayGateways.update': {
		riskLevel: 'destructive',
		description:
			"Update a satispay gateway. Attributes: name, force_payments, idempotency_window_mins, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'satispayPayments.create': {
		riskLevel: 'write',
		description:
			'Create a satispay payment. Attributes: flow, redirect_url, reference, reference_origin, metadata. Relationships: order (required).',
	},
	'satispayPayments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a satispay payment: Commerce Layer removes it for good (there is no undo).',
	},
	'satispayPayments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a satispay payment. Returns payment_id, flow, status, redirect_url, payment_url, payment_response, payment_instrument; include any of order, event_stores.',
	},
	'satispayPayments.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the satispay payment. The order of a satispay payment, as one order record (include and fields as orders.get takes them).',
	},
	'satispayPayments.list': {
		riskLevel: 'read',
		description:
			'List all satispay payments. Each satispay payment has payment_id, flow, status, redirect_url, payment_url, payment_response, payment_instrument. Relationships to include: order, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'satispayPayments.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the satispay payment. The event stores of a satispay payment, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'satispayPayments.update': {
		riskLevel: 'write',
		description:
			'Update a satispay payment. Attributes: redirect_url, reference, reference_origin, metadata. Actions (send true): _refresh (refresh all the pending transactions, can be used as webhooks fallback logic). Relationships: order.',
	},
	'shipmentLineItems.get': {
		riskLevel: 'read',
		description:
			'Retrieve a shipment line item. Returns sku_code, bundle_code, quantity, name, image_url; include any of shipment, line_item, stock_item, sku, stock_reservation, event_stores.',
	},
	'shipmentLineItems.getLineItem': {
		riskLevel: 'read',
		description:
			'Retrieve the line item associated to the shipment line item. The line item of a shipment line item, as one line item record (include and fields as lineItems.get takes them).',
	},
	'shipmentLineItems.getShipment': {
		riskLevel: 'read',
		description:
			'Retrieve the shipment associated to the shipment line item. The shipment of a shipment line item, as one shipment record (include and fields as shipments.get takes them).',
	},
	'shipmentLineItems.getSku': {
		riskLevel: 'read',
		description:
			'Retrieve the sku associated to the shipment line item. The sku of a shipment line item, as one sku record (include and fields as skus.get takes them).',
	},
	'shipmentLineItems.getStockItem': {
		riskLevel: 'read',
		description:
			'Retrieve the stock item associated to the shipment line item. The stock item of a shipment line item, as one stock item record (include and fields as stockItems.get takes them).',
	},
	'shipmentLineItems.getStockReservation': {
		riskLevel: 'read',
		description:
			'Retrieve the stock reservation associated to the shipment line item. The stock reservation of a shipment line item, as one stock reservation record (include and fields as stockReservations.get takes them).',
	},
	'shipmentLineItems.list': {
		riskLevel: 'read',
		description:
			'List all shipment line items. Each shipment line item has sku_code, bundle_code, quantity, name, image_url. Relationships to include: shipment, line_item, stock_item, sku, stock_reservation, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'shipmentLineItems.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the shipment line item. The event stores of a shipment line item, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'shipments.create': {
		riskLevel: 'write',
		description:
			'Create a shipment. Attributes: reference, reference_origin, metadata. Relationships: order (required), shipping_category, inventory_stock_location (required), shipping_address, shipping_method, tags.',
	},
	'shipments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a shipment: Commerce Layer removes it for good (there is no undo).',
	},
	'shipments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a shipment. Returns number, status, currency_code, cost_amount_cents, cost_amount_float, formatted_cost_amount, skus_count, store_shipment_policy, selected_rate_id, rates, purchase_error_code, purchase_error_message, get_rates_errors, get_rates_started_at and 10 more; include any of order, shipping_category, inventory_stock_location, stock_location, origin_address, shipping_address, shipping_method, delivery_lead_time, pickup, stock_line_items, stock_transfers, line_items, available_shipping_methods, carrier_accounts and 5 more.',
	},
	'shipments.getDeliveryLeadTime': {
		riskLevel: 'read',
		description:
			'Retrieve the delivery lead time associated to the shipment. The delivery lead time of a shipment, as one delivery lead time record (include and fields as deliveryLeadTimes.get takes them).',
	},
	'shipments.getInventoryStockLocation': {
		riskLevel: 'read',
		description:
			'Retrieve the inventory stock location associated to the shipment. The inventory stock location of a shipment, as one inventory stock location record (include and fields as inventoryStockLocations.get takes them).',
	},
	'shipments.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the shipment. The order of a shipment, as one order record (include and fields as orders.get takes them).',
	},
	'shipments.getOriginAddress': {
		riskLevel: 'read',
		description:
			'Retrieve the origin address associated to the shipment. The origin address of a shipment, as one address record (include and fields as addresses.get takes them).',
	},
	'shipments.getPickup': {
		riskLevel: 'read',
		description:
			'Retrieve the pickup associated to the shipment. The pickup of a shipment, as one pickup record (include and fields as pickups.get takes them).',
	},
	'shipments.getShippingAddress': {
		riskLevel: 'read',
		description:
			'Retrieve the shipping address associated to the shipment. The shipping address of a shipment, as one address record (include and fields as addresses.get takes them).',
	},
	'shipments.getShippingCategory': {
		riskLevel: 'read',
		description:
			'Retrieve the shipping category associated to the shipment. The shipping category of a shipment, as one shipping category record (include and fields as shippingCategories.get takes them).',
	},
	'shipments.getShippingMethod': {
		riskLevel: 'read',
		description:
			'Retrieve the shipping method associated to the shipment. The shipping method of a shipment, as one shipping method record (include and fields as shippingMethods.get takes them).',
	},
	'shipments.getStockLocation': {
		riskLevel: 'read',
		description:
			'Retrieve the stock location associated to the shipment. The stock location of a shipment, as one stock location record (include and fields as stockLocations.get takes them).',
	},
	'shipments.list': {
		riskLevel: 'read',
		description:
			'List all shipments. Each shipment has number, status, currency_code, cost_amount_cents, cost_amount_float, formatted_cost_amount, skus_count, store_shipment_policy, selected_rate_id, rates, purchase_error_code, purchase_error_message, get_rates_errors, get_rates_started_at and 10 more. Relationships to include: order, shipping_category, inventory_stock_location, stock_location, origin_address, shipping_address, shipping_method, delivery_lead_time, pickup, stock_line_items, stock_transfers, line_items, available_shipping_methods, carrier_accounts and 5 more. Sorts by any attribute above (`-created_at`).',
	},
	'shipments.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the shipment. The attachments of a shipment, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'shipments.listAvailableShippingMethods': {
		riskLevel: 'read',
		description:
			'Retrieve the available shipping methods associated to the shipment. The available shipping methods of a shipment, as shipping method records: page, filter and sort them as shippingMethods.list does.',
	},
	'shipments.listCarrierAccounts': {
		riskLevel: 'read',
		description:
			'Retrieve the carrier accounts associated to the shipment. The carrier accounts of a shipment, as carrier account records: page, filter and sort them as carrierAccounts.list does.',
	},
	'shipments.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the shipment. The event stores of a shipment, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'shipments.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the shipment. The events of a shipment, as event records: page, filter and sort them as events.list does.',
	},
	'shipments.listLineItems': {
		riskLevel: 'read',
		description:
			'Retrieve the line items associated to the shipment. The line items of a shipment, as line item records: page, filter and sort them as lineItems.list does.',
	},
	'shipments.listParcels': {
		riskLevel: 'read',
		description:
			'Retrieve the parcels associated to the shipment. The parcels of a shipment, as parcel records: page, filter and sort them as parcels.list does.',
	},
	'shipments.listStockLineItems': {
		riskLevel: 'read',
		description:
			'Retrieve the stock line items associated to the shipment. The stock line items of a shipment, as stock line item records: page, filter and sort them as stockLineItems.list does.',
	},
	'shipments.listStockTransfers': {
		riskLevel: 'read',
		description:
			'Retrieve the stock transfers associated to the shipment. The stock transfers of a shipment, as stock transfer records: page, filter and sort them as stockTransfers.list does.',
	},
	'shipments.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the shipment. The tags of a shipment, as tag records: page, filter and sort them as tags.list does.',
	},
	'shipments.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update a shipment. Attributes: number, selected_rate_id, reference, reference_origin, metadata. Actions (send true): _upcoming (mark this shipment as upcoming); _cancel (mark this shipment as cancelled (unless already shipped or delivered)); _on_hold (put this shipment on hold); _picking (start picking this shipment); _packing (start packing this shipment); _ready_to_ship (mark this shipment as ready to ship); _ship (mark this shipment as shipped); _deliver (mark this shipment as delivered); _reserve_stock (automatically reserve the stock for each of the associated stock line item); _release_stock (automatically destroy the stock reservations for each of the associated stock line item); _decrement_stock (automatically decrement and release the stock for each of the associated stock line item); _get_rates (if you want get the shipping rates from the associated carrier accounts); _purchase (purchase this shipment with the selected rate). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: shipping_category, inventory_stock_location, shipping_address, shipping_method, tags. _purchase buys the shipping label from the carrier (charged to the carrier account); _ship, _deliver and the other states notify downstream systems.',
	},
	'shippingCategories.create': {
		riskLevel: 'write',
		description:
			'Create a shipping category. Attributes: name (required), code, reference, reference_origin, metadata.',
	},
	'shippingCategories.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a shipping category: Commerce Layer removes it for good (there is no undo).',
	},
	'shippingCategories.get': {
		riskLevel: 'read',
		description:
			'Retrieve a shipping category. Returns name, code; include any of skus, attachments, event_stores.',
	},
	'shippingCategories.list': {
		riskLevel: 'read',
		description:
			'List all shipping categories. Each shipping category has name, code. Relationships to include: skus, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'shippingCategories.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the shipping category. The attachments of a shipping category, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'shippingCategories.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the shipping category. The event stores of a shipping category, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'shippingCategories.listSkus': {
		riskLevel: 'read',
		description:
			'Retrieve the skus associated to the shipping category. The skus of a shipping category, as sku records: page, filter and sort them as skus.list does.',
	},
	'shippingCategories.update': {
		riskLevel: 'write',
		description:
			'Update a shipping category. Attributes: name, code, reference, reference_origin, metadata.',
	},
	'shippingMethodTiers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a shipping method tier. Returns name, type, up_to, price_amount_cents, price_amount_float, formatted_price_amount; include any of shipping_method, attachments, event_stores.',
	},
	'shippingMethodTiers.getShippingMethod': {
		riskLevel: 'read',
		description:
			'Retrieve the shipping method associated to the shipping method tier. The shipping method of a shipping method tier, as one shipping method record (include and fields as shippingMethods.get takes them).',
	},
	'shippingMethodTiers.list': {
		riskLevel: 'read',
		description:
			'List all shipping method tiers. Each shipping method tier has name, type, up_to, price_amount_cents, price_amount_float, formatted_price_amount. Relationships to include: shipping_method, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'shippingMethodTiers.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the shipping method tier. The attachments of a shipping method tier, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'shippingMethodTiers.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the shipping method tier. The event stores of a shipping method tier, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'shippingMethods.create': {
		riskLevel: 'destructive',
		description:
			'Create a shipping method. Attributes: name (required), scheme, currency_code, external_prices_url, price_amount_cents (required), free_over_amount_cents, use_subtotal, min_weight, max_weight, unit_of_weight, tax_code, external_includes, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Relationships: market, shipping_zone, shipping_category, stock_location, shipping_method_tiers, tags. Changes what customers pay for shipping on every new order that uses the method.',
	},
	'shippingMethods.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a shipping method: Commerce Layer removes it for good (there is no undo).',
	},
	'shippingMethods.get': {
		riskLevel: 'read',
		description:
			'Retrieve a shipping method. Returns name, scheme, currency_code, external_prices_url, price_amount_cents, price_amount_float, formatted_price_amount, free_over_amount_cents, free_over_amount_float, formatted_free_over_amount, use_subtotal, price_amount_for_shipment_cents, price_amount_for_shipment_float, formatted_price_amount_for_shipment and 8 more; include any of market, shipping_zone, shipping_category, stock_location, delivery_lead_time_for_shipment, shipping_method_tiers, shipping_weight_tiers, attachments, notifications, events, tags, event_stores.',
	},
	'shippingMethods.getDeliveryLeadTimeForShipment': {
		riskLevel: 'read',
		description:
			'Retrieve the delivery lead time for shipment associated to the shipping method. The delivery lead time for shipment of a shipping method, as one delivery lead time record (include and fields as deliveryLeadTimes.get takes them).',
	},
	'shippingMethods.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the shipping method. The market of a shipping method, as one market record (include and fields as markets.get takes them).',
	},
	'shippingMethods.getShippingCategory': {
		riskLevel: 'read',
		description:
			'Retrieve the shipping category associated to the shipping method. The shipping category of a shipping method, as one shipping category record (include and fields as shippingCategories.get takes them).',
	},
	'shippingMethods.getShippingZone': {
		riskLevel: 'read',
		description:
			'Retrieve the shipping zone associated to the shipping method. The shipping zone of a shipping method, as one shipping zone record (include and fields as shippingZones.get takes them).',
	},
	'shippingMethods.getStockLocation': {
		riskLevel: 'read',
		description:
			'Retrieve the stock location associated to the shipping method. The stock location of a shipping method, as one stock location record (include and fields as stockLocations.get takes them).',
	},
	'shippingMethods.list': {
		riskLevel: 'read',
		description:
			'List all shipping methods. Each shipping method has name, scheme, currency_code, external_prices_url, price_amount_cents, price_amount_float, formatted_price_amount, free_over_amount_cents, free_over_amount_float, formatted_free_over_amount, use_subtotal, price_amount_for_shipment_cents, price_amount_for_shipment_float, formatted_price_amount_for_shipment and 8 more. Relationships to include: market, shipping_zone, shipping_category, stock_location, delivery_lead_time_for_shipment, shipping_method_tiers, shipping_weight_tiers, attachments, notifications, events, tags, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'shippingMethods.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the shipping method. The attachments of a shipping method, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'shippingMethods.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the shipping method. The event stores of a shipping method, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'shippingMethods.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the shipping method. The events of a shipping method, as event records: page, filter and sort them as events.list does.',
	},
	'shippingMethods.listNotifications': {
		riskLevel: 'read',
		description:
			'Retrieve the notifications associated to the shipping method. The notifications of a shipping method, as notification records: page, filter and sort them as notifications.list does.',
	},
	'shippingMethods.listShippingMethodTiers': {
		riskLevel: 'read',
		description:
			'Retrieve the shipping method tiers associated to the shipping method. The shipping method tiers of a shipping method, as shipping method tier records: page, filter and sort them as shippingMethodTiers.list does.',
	},
	'shippingMethods.listShippingWeightTiers': {
		riskLevel: 'read',
		description:
			'Retrieve the shipping weight tiers associated to the shipping method. The shipping weight tiers of a shipping method, as shipping weight tier records: page, filter and sort them as shippingWeightTiers.list does.',
	},
	'shippingMethods.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the shipping method. The tags of a shipping method, as tag records: page, filter and sort them as tags.list does.',
	},
	'shippingMethods.update': {
		riskLevel: 'destructive',
		description:
			"Update a shipping method. Attributes: name, scheme, currency_code, external_prices_url, price_amount_cents, free_over_amount_cents, use_subtotal, min_weight, max_weight, unit_of_weight, tax_code, external_includes, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _reset_circuit (reset the circuit breaker associated to this resource to 'closed' state and zero failures count). Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: market, shipping_zone, shipping_category, stock_location, shipping_method_tiers, tags. Changes what customers pay for shipping on every new order that uses the method.",
	},
	'shippingWeightTiers.create': {
		riskLevel: 'destructive',
		description:
			'Create a shipping weight tier. Attributes: name (required), up_to, price_amount_cents (required), reference, reference_origin, metadata. Relationships: shipping_method (required). Changes what customers pay for shipping on every new order that uses the method.',
	},
	'shippingWeightTiers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a shipping weight tier: Commerce Layer removes it for good (there is no undo).',
	},
	'shippingWeightTiers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a shipping weight tier. Returns name, type, up_to, price_amount_cents, price_amount_float, formatted_price_amount; include any of shipping_method, attachments, event_stores, events.',
	},
	'shippingWeightTiers.getShippingMethod': {
		riskLevel: 'read',
		description:
			'Retrieve the shipping method associated to the shipping weight tier. The shipping method of a shipping weight tier, as one shipping method record (include and fields as shippingMethods.get takes them).',
	},
	'shippingWeightTiers.list': {
		riskLevel: 'read',
		description:
			'List all shipping weight tiers. Each shipping weight tier has name, type, up_to, price_amount_cents, price_amount_float, formatted_price_amount. Relationships to include: shipping_method, attachments, event_stores, events. Sorts by any attribute above (`-created_at`).',
	},
	'shippingWeightTiers.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the shipping weight tier. The attachments of a shipping weight tier, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'shippingWeightTiers.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the shipping weight tier. The event stores of a shipping weight tier, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'shippingWeightTiers.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the shipping weight tier. The events of a shipping weight tier, as event records: page, filter and sort them as events.list does.',
	},
	'shippingWeightTiers.update': {
		riskLevel: 'destructive',
		description:
			'Update a shipping weight tier. Attributes: name, up_to, price_amount_cents, reference, reference_origin, metadata. Relationships: shipping_method. Changes what customers pay for shipping on every new order that uses the method.',
	},
	'shippingZones.create': {
		riskLevel: 'write',
		description:
			'Create a shipping zone. Attributes: name (required), country_code_regex, not_country_code_regex, state_code_regex, not_state_code_regex, zip_code_regex, not_zip_code_regex, reference, reference_origin, metadata.',
	},
	'shippingZones.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a shipping zone: Commerce Layer removes it for good (there is no undo).',
	},
	'shippingZones.get': {
		riskLevel: 'read',
		description:
			'Retrieve a shipping zone. Returns name, country_code_regex, not_country_code_regex, state_code_regex, not_state_code_regex, zip_code_regex, not_zip_code_regex; include any of attachments, event_stores.',
	},
	'shippingZones.list': {
		riskLevel: 'read',
		description:
			'List all shipping zones. Each shipping zone has name, country_code_regex, not_country_code_regex, state_code_regex, not_state_code_regex, zip_code_regex, not_zip_code_regex. Relationships to include: attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'shippingZones.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the shipping zone. The attachments of a shipping zone, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'shippingZones.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the shipping zone. The event stores of a shipping zone, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'shippingZones.update': {
		riskLevel: 'write',
		description:
			'Update a shipping zone. Attributes: name, country_code_regex, not_country_code_regex, state_code_regex, not_state_code_regex, zip_code_regex, not_zip_code_regex, reference, reference_origin, metadata.',
	},
	'skuListItems.create': {
		riskLevel: 'write',
		description:
			'Create a SKU list item. Attributes: position, sku_code, quantity, reference, reference_origin, metadata. Relationships: sku_list (required), sku (required).',
	},
	'skuListItems.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a SKU list item: Commerce Layer removes it for good (there is no undo).',
	},
	'skuListItems.get': {
		riskLevel: 'read',
		description:
			'Retrieve a SKU list item. Returns position, sku_code, quantity; include any of sku_list, sku, event_stores.',
	},
	'skuListItems.getSku': {
		riskLevel: 'read',
		description:
			'Retrieve the sku associated to the SKU list item. The sku of a sku list item, as one sku record (include and fields as skus.get takes them).',
	},
	'skuListItems.getSkuList': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list associated to the SKU list item. The sku list of a sku list item, as one sku list record (include and fields as skuLists.get takes them).',
	},
	'skuListItems.list': {
		riskLevel: 'read',
		description:
			'List all SKU list items. Each sku list item has position, sku_code, quantity. Relationships to include: sku_list, sku, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'skuListItems.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the SKU list item. The event stores of a sku list item, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'skuListItems.update': {
		riskLevel: 'write',
		description:
			'Update a SKU list item. Attributes: position, sku_code, quantity, reference, reference_origin, metadata.',
	},
	'skuListPromotionRules.create': {
		riskLevel: 'destructive',
		description:
			'Create a SKU list promotion rule. Attributes: reference, reference_origin, metadata, all_skus, min_quantity. Relationships: promotion (required), sku_list. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'skuListPromotionRules.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a SKU list promotion rule: Commerce Layer removes it for good (there is no undo).',
	},
	'skuListPromotionRules.get': {
		riskLevel: 'read',
		description:
			'Retrieve a SKU list promotion rule. Returns type, all_skus, min_quantity; include any of promotion, event_stores, sku_list, skus.',
	},
	'skuListPromotionRules.getSkuList': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list associated to the SKU list promotion rule. The sku list of a sku list promotion rule, as one sku list record (include and fields as skuLists.get takes them).',
	},
	'skuListPromotionRules.list': {
		riskLevel: 'read',
		description:
			'List all SKU list promotion rules. Each sku list promotion rule has type, all_skus, min_quantity. Relationships to include: promotion, event_stores, sku_list, skus. Sorts by any attribute above (`-created_at`).',
	},
	'skuListPromotionRules.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the SKU list promotion rule. The event stores of a sku list promotion rule, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'skuListPromotionRules.listSkus': {
		riskLevel: 'read',
		description:
			'Retrieve the skus associated to the SKU list promotion rule. The skus of a sku list promotion rule, as sku records: page, filter and sort them as skus.list does.',
	},
	'skuListPromotionRules.update': {
		riskLevel: 'destructive',
		description:
			'Update a SKU list promotion rule. Attributes: reference, reference_origin, metadata, all_skus, min_quantity. Relationships: promotion, sku_list. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'skuLists.create': {
		riskLevel: 'write',
		description:
			'Create a SKU list. Attributes: name (required), description, image_url, manual, sku_code_regex, reference, reference_origin, metadata. Relationships: customer.',
	},
	'skuLists.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a SKU list: Commerce Layer removes it for good (there is no undo).',
	},
	'skuLists.get': {
		riskLevel: 'read',
		description:
			'Retrieve a SKU list. Returns name, slug, description, image_url, manual, sku_code_regex; include any of customer, skus, sku_list_items, bundles, attachments, links, event_stores.',
	},
	'skuLists.getCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the customer associated to the SKU list. The customer of a sku list, as one customer record (include and fields as customers.get takes them).',
	},
	'skuLists.list': {
		riskLevel: 'read',
		description:
			'List all SKU lists. Each sku list has name, slug, description, image_url, manual, sku_code_regex. Relationships to include: customer, skus, sku_list_items, bundles, attachments, links, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'skuLists.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the SKU list. The attachments of a sku list, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'skuLists.listBundles': {
		riskLevel: 'read',
		description:
			'Retrieve the bundles associated to the SKU list. The bundles of a sku list, as bundle records: page, filter and sort them as bundles.list does.',
	},
	'skuLists.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the SKU list. The event stores of a sku list, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'skuLists.listLinks': {
		riskLevel: 'read',
		description:
			'Retrieve the links associated to the SKU list. The links of a sku list, as link records: page, filter and sort them as links.list does.',
	},
	'skuLists.listSkuListItems': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list items associated to the SKU list. The sku list items of a sku list, as sku list item records: page, filter and sort them as skuListItems.list does.',
	},
	'skuLists.listSkus': {
		riskLevel: 'read',
		description:
			'Retrieve the skus associated to the SKU list. The skus of a sku list, as sku records: page, filter and sort them as skus.list does.',
	},
	'skuLists.update': {
		riskLevel: 'write',
		description:
			'Update a SKU list. Attributes: name, description, image_url, manual, sku_code_regex, reference, reference_origin, metadata. Relationships: customer.',
	},
	'skuOptions.create': {
		riskLevel: 'write',
		description:
			'Create a SKU option. Attributes: name (required), currency_code, description, price_amount_cents, delay_hours, sku_code_regex, reference, reference_origin, metadata. Relationships: market, tags.',
	},
	'skuOptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a SKU option: Commerce Layer removes it for good (there is no undo).',
	},
	'skuOptions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a SKU option. Returns name, currency_code, description, price_amount_cents, price_amount_float, formatted_price_amount, delay_hours, delay_days, sku_code_regex; include any of market, attachments, events, tags, event_stores.',
	},
	'skuOptions.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the SKU option. The market of a sku option, as one market record (include and fields as markets.get takes them).',
	},
	'skuOptions.list': {
		riskLevel: 'read',
		description:
			'List all SKU options. Each sku option has name, currency_code, description, price_amount_cents, price_amount_float, formatted_price_amount, delay_hours, delay_days, sku_code_regex. Relationships to include: market, attachments, events, tags, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'skuOptions.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the SKU option. The attachments of a sku option, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'skuOptions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the SKU option. The event stores of a sku option, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'skuOptions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the SKU option. The events of a sku option, as event records: page, filter and sort them as events.list does.',
	},
	'skuOptions.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the SKU option. The tags of a sku option, as tag records: page, filter and sort them as tags.list does.',
	},
	'skuOptions.update': {
		riskLevel: 'write',
		description:
			'Update a SKU option. Attributes: name, currency_code, description, price_amount_cents, delay_hours, sku_code_regex, reference, reference_origin, metadata. Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: market, tags.',
	},
	'skus.create': {
		riskLevel: 'write',
		description:
			'Create a SKU. Attributes: code (required), name (required), description, image_url, pieces_per_pack, weight, unit_of_weight, hs_tariff_number, do_not_ship, do_not_track, reference, reference_origin, metadata. Relationships: shipping_category (required), tags.',
	},
	'skus.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a SKU: Commerce Layer removes it for good (there is no undo).',
	},
	'skus.get': {
		riskLevel: 'read',
		description:
			'Retrieve a SKU. Returns code, name, description, image_url, pieces_per_pack, weight, unit_of_weight, hs_tariff_number, do_not_ship, do_not_track, inventory, jwt_custom_claim; include any of shipping_category, prices, stock_items, stock_reservations, delivery_lead_times, sku_options, sku_list_items, sku_lists, attachments, links, events, tags, jwt_customer, jwt_markets and 2 more.',
	},
	'skus.getJwtCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve the jwt customer associated to the SKU. The jwt customer of a sku, as one customer record (include and fields as customers.get takes them).',
	},
	'skus.getShippingCategory': {
		riskLevel: 'read',
		description:
			'Retrieve the shipping category associated to the SKU. The shipping category of a sku, as one shipping category record (include and fields as shippingCategories.get takes them).',
	},
	'skus.list': {
		riskLevel: 'read',
		description:
			'List all SKUs. Each sku has code, name, description, image_url, pieces_per_pack, weight, unit_of_weight, hs_tariff_number, do_not_ship, do_not_track, inventory, jwt_custom_claim. Relationships to include: shipping_category, prices, stock_items, stock_reservations, delivery_lead_times, sku_options, sku_list_items, sku_lists, attachments, links, events, tags, jwt_customer, jwt_markets and 2 more. Sorts by any attribute above (`-created_at`).',
	},
	'skus.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the SKU. The attachments of a sku, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'skus.listDeliveryLeadTimes': {
		riskLevel: 'read',
		description:
			'Retrieve the delivery lead times associated to the SKU. The delivery lead times of a sku, as delivery lead time records: page, filter and sort them as deliveryLeadTimes.list does.',
	},
	'skus.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the SKU. The event stores of a sku, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'skus.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the SKU. The events of a sku, as event records: page, filter and sort them as events.list does.',
	},
	'skus.listJwtMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the jwt markets associated to the SKU. The jwt markets of a sku, as market records: page, filter and sort them as markets.list does.',
	},
	'skus.listJwtStockLocations': {
		riskLevel: 'read',
		description:
			'Retrieve the jwt stock locations associated to the SKU. The jwt stock locations of a sku, as stock location records: page, filter and sort them as stockLocations.list does.',
	},
	'skus.listLinks': {
		riskLevel: 'read',
		description:
			'Retrieve the links associated to the SKU. The links of a sku, as link records: page, filter and sort them as links.list does.',
	},
	'skus.listPrices': {
		riskLevel: 'read',
		description:
			'Retrieve the prices associated to the SKU. The prices of a sku, as price records: page, filter and sort them as prices.list does.',
	},
	'skus.listSkuListItems': {
		riskLevel: 'read',
		description:
			'Retrieve the sku list items associated to the SKU. The sku list items of a sku, as sku list item records: page, filter and sort them as skuListItems.list does.',
	},
	'skus.listSkuLists': {
		riskLevel: 'read',
		description:
			'Retrieve the sku lists associated to the SKU. The sku lists of a sku, as sku list records: page, filter and sort them as skuLists.list does.',
	},
	'skus.listSkuOptions': {
		riskLevel: 'read',
		description:
			'Retrieve the sku options associated to the SKU. The sku options of a sku, as sku option records: page, filter and sort them as skuOptions.list does.',
	},
	'skus.listStockItems': {
		riskLevel: 'read',
		description:
			'Retrieve the stock items associated to the SKU. The stock items of a sku, as stock item records: page, filter and sort them as stockItems.list does.',
	},
	'skus.listStockReservations': {
		riskLevel: 'read',
		description:
			'Retrieve the stock reservations associated to the SKU. The stock reservations of a sku, as stock reservation records: page, filter and sort them as stockReservations.list does.',
	},
	'skus.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve the tags associated to the SKU. The tags of a sku, as tag records: page, filter and sort them as tags.list does.',
	},
	'skus.update': {
		riskLevel: 'write',
		description:
			'Update a SKU. Attributes: code, name, description, image_url, pieces_per_pack, weight, unit_of_weight, hs_tariff_number, do_not_ship, do_not_track, reference, reference_origin, metadata. Tags: _add_tags and _remove_tags take comma-separated tag names. Relationships: shipping_category, tags.',
	},
	'stockItems.create': {
		riskLevel: 'write',
		description:
			'Create a stock item. Attributes: sku_code, quantity (required), low_quantity, reference, reference_origin, metadata. Relationships: stock_location (required), sku.',
	},
	'stockItems.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a stock item: Commerce Layer removes it for good (there is no undo).',
	},
	'stockItems.get': {
		riskLevel: 'read',
		description:
			'Retrieve a stock item. Returns sku_code, quantity, low_quantity; include any of stock_location, sku, reserved_stock, stock_reservations, attachments, event_stores.',
	},
	'stockItems.getReservedStock': {
		riskLevel: 'read',
		description:
			'Retrieve the reserved stock associated to the stock item. The reserved stock of a stock item, as one reserved stock record (include and fields as reservedStocks.get takes them).',
	},
	'stockItems.getSku': {
		riskLevel: 'read',
		description:
			'Retrieve the sku associated to the stock item. The sku of a stock item, as one sku record (include and fields as skus.get takes them).',
	},
	'stockItems.getStockLocation': {
		riskLevel: 'read',
		description:
			'Retrieve the stock location associated to the stock item. The stock location of a stock item, as one stock location record (include and fields as stockLocations.get takes them).',
	},
	'stockItems.list': {
		riskLevel: 'read',
		description:
			'List all stock items. Each stock item has sku_code, quantity, low_quantity. Relationships to include: stock_location, sku, reserved_stock, stock_reservations, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'stockItems.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the stock item. The attachments of a stock item, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'stockItems.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the stock item. The event stores of a stock item, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'stockItems.listStockReservations': {
		riskLevel: 'read',
		description:
			'Retrieve the stock reservations associated to the stock item. The stock reservations of a stock item, as stock reservation records: page, filter and sort them as stockReservations.list does.',
	},
	'stockItems.update': {
		riskLevel: 'write',
		description:
			'Update a stock item. Attributes: sku_code, quantity, low_quantity, reference, reference_origin, metadata. Actions (send true): _validate (validate the stock item quantity against the existing reserved stock one, returns an error in case the former is smaller). Relationships: stock_location, sku.',
	},
	'stockLineItems.create': {
		riskLevel: 'write',
		description:
			'Create a stock line item. Attributes: sku_code, quantity (required), reference, reference_origin, metadata. Relationships: shipment, line_item, stock_item, sku.',
	},
	'stockLineItems.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a stock line item: Commerce Layer removes it for good (there is no undo).',
	},
	'stockLineItems.get': {
		riskLevel: 'read',
		description:
			'Retrieve a stock line item. Returns sku_code, bundle_code, quantity, name, image_url; include any of shipment, line_item, stock_item, sku, stock_reservation, event_stores.',
	},
	'stockLineItems.getLineItem': {
		riskLevel: 'read',
		description:
			'Retrieve the line item associated to the stock line item. The line item of a stock line item, as one line item record (include and fields as lineItems.get takes them).',
	},
	'stockLineItems.getShipment': {
		riskLevel: 'read',
		description:
			'Retrieve the shipment associated to the stock line item. The shipment of a stock line item, as one shipment record (include and fields as shipments.get takes them).',
	},
	'stockLineItems.getSku': {
		riskLevel: 'read',
		description:
			'Retrieve the sku associated to the stock line item. The sku of a stock line item, as one sku record (include and fields as skus.get takes them).',
	},
	'stockLineItems.getStockItem': {
		riskLevel: 'read',
		description:
			'Retrieve the stock item associated to the stock line item. The stock item of a stock line item, as one stock item record (include and fields as stockItems.get takes them).',
	},
	'stockLineItems.getStockReservation': {
		riskLevel: 'read',
		description:
			'Retrieve the stock reservation associated to the stock line item. The stock reservation of a stock line item, as one stock reservation record (include and fields as stockReservations.get takes them).',
	},
	'stockLineItems.list': {
		riskLevel: 'read',
		description:
			'List all stock line items. Each stock line item has sku_code, bundle_code, quantity, name, image_url. Relationships to include: shipment, line_item, stock_item, sku, stock_reservation, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'stockLineItems.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the stock line item. The event stores of a stock line item, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'stockLineItems.update': {
		riskLevel: 'write',
		description:
			'Update a stock line item. Attributes: sku_code, quantity, reference, reference_origin, metadata. Actions (send true): _reserve_stock (automatically reserve the stock for this stock line item); _release_stock (automatically destroy the stock reservation for this stock line item); _decrement_stock (automatically decrement and release the stock this stock line item). Relationships: shipment, line_item, stock_item, sku.',
	},
	'stockLocations.create': {
		riskLevel: 'write',
		description:
			'Create a stock location. Attributes: name (required), code, label_format, suppress_etd, reference, reference_origin, metadata. Relationships: address (required).',
	},
	'stockLocations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a stock location: Commerce Layer removes it for good (there is no undo).',
	},
	'stockLocations.get': {
		riskLevel: 'read',
		description:
			'Retrieve a stock location. Returns number, name, code, label_format, suppress_etd; include any of address, inventory_stock_locations, inventory_return_locations, stock_items, stock_transfers, stores, attachments, event_stores.',
	},
	'stockLocations.getAddress': {
		riskLevel: 'read',
		description:
			'Retrieve the address associated to the stock location. The address of a stock location, as one address record (include and fields as addresses.get takes them).',
	},
	'stockLocations.list': {
		riskLevel: 'read',
		description:
			'List all stock locations. Each stock location has number, name, code, label_format, suppress_etd. Relationships to include: address, inventory_stock_locations, inventory_return_locations, stock_items, stock_transfers, stores, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'stockLocations.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the stock location. The attachments of a stock location, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'stockLocations.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the stock location. The event stores of a stock location, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'stockLocations.listInventoryReturnLocations': {
		riskLevel: 'read',
		description:
			'Retrieve the inventory return locations associated to the stock location. The inventory return locations of a stock location, as inventory return location records: page, filter and sort them as inventoryReturnLocations.list does.',
	},
	'stockLocations.listInventoryStockLocations': {
		riskLevel: 'read',
		description:
			'Retrieve the inventory stock locations associated to the stock location. The inventory stock locations of a stock location, as inventory stock location records: page, filter and sort them as inventoryStockLocations.list does.',
	},
	'stockLocations.listStockItems': {
		riskLevel: 'read',
		description:
			'Retrieve the stock items associated to the stock location. The stock items of a stock location, as stock item records: page, filter and sort them as stockItems.list does.',
	},
	'stockLocations.listStockTransfers': {
		riskLevel: 'read',
		description:
			'Retrieve the stock transfers associated to the stock location. The stock transfers of a stock location, as stock transfer records: page, filter and sort them as stockTransfers.list does.',
	},
	'stockLocations.listStores': {
		riskLevel: 'read',
		description:
			'Retrieve the stores associated to the stock location. The stores of a stock location, as store records: page, filter and sort them as stores.list does.',
	},
	'stockLocations.update': {
		riskLevel: 'write',
		description:
			'Update a stock location. Attributes: name, code, label_format, suppress_etd, reference, reference_origin, metadata. Relationships: address.',
	},
	'stockReservations.create': {
		riskLevel: 'write',
		description:
			'Create a stock reservation. Attributes: quantity (required), reference, reference_origin, metadata. Relationships: stock_item (required).',
	},
	'stockReservations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a stock reservation: Commerce Layer removes it for good (there is no undo).',
	},
	'stockReservations.get': {
		riskLevel: 'read',
		description:
			'Retrieve a stock reservation. Returns status, quantity, expires_at; include any of line_item, order, stock_line_item, stock_transfer, stock_item, reserved_stock, sku, event_stores.',
	},
	'stockReservations.getLineItem': {
		riskLevel: 'read',
		description:
			'Retrieve the line item associated to the stock reservation. The line item of a stock reservation, as one line item record (include and fields as lineItems.get takes them).',
	},
	'stockReservations.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the stock reservation. The order of a stock reservation, as one order record (include and fields as orders.get takes them).',
	},
	'stockReservations.getReservedStock': {
		riskLevel: 'read',
		description:
			'Retrieve the reserved stock associated to the stock reservation. The reserved stock of a stock reservation, as one reserved stock record (include and fields as reservedStocks.get takes them).',
	},
	'stockReservations.getSku': {
		riskLevel: 'read',
		description:
			'Retrieve the sku associated to the stock reservation. The sku of a stock reservation, as one sku record (include and fields as skus.get takes them).',
	},
	'stockReservations.getStockItem': {
		riskLevel: 'read',
		description:
			'Retrieve the stock item associated to the stock reservation. The stock item of a stock reservation, as one stock item record (include and fields as stockItems.get takes them).',
	},
	'stockReservations.getStockLineItem': {
		riskLevel: 'read',
		description:
			'Retrieve the stock line item associated to the stock reservation. The stock line item of a stock reservation, as one stock line item record (include and fields as stockLineItems.get takes them).',
	},
	'stockReservations.getStockTransfer': {
		riskLevel: 'read',
		description:
			'Retrieve the stock transfer associated to the stock reservation. The stock transfer of a stock reservation, as one stock transfer record (include and fields as stockTransfers.get takes them).',
	},
	'stockReservations.list': {
		riskLevel: 'read',
		description:
			'List all stock reservations. Each stock reservation has status, quantity, expires_at. Relationships to include: line_item, order, stock_line_item, stock_transfer, stock_item, reserved_stock, sku, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'stockReservations.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the stock reservation. The event stores of a stock reservation, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'stockReservations.update': {
		riskLevel: 'write',
		description:
			'Update a stock reservation. Attributes: quantity, reference, reference_origin, metadata. Actions (send true): _pending (mark this stock reservation as pending).',
	},
	'stockTransfers.create': {
		riskLevel: 'write',
		description:
			'Create a stock transfer. Attributes: number, sku_code, quantity (required), reference, reference_origin, metadata. Relationships: sku (required), origin_stock_location (required), destination_stock_location (required), shipment, line_item.',
	},
	'stockTransfers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a stock transfer: Commerce Layer removes it for good (there is no undo).',
	},
	'stockTransfers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a stock transfer. Returns number, sku_code, status, quantity, on_hold_at, picking_at, in_transit_at, completed_at, cancelled_at; include any of sku, origin_stock_location, destination_stock_location, shipment, line_item, stock_reservation, attachments, events, event_stores.',
	},
	'stockTransfers.getDestinationStockLocation': {
		riskLevel: 'read',
		description:
			'Retrieve the destination stock location associated to the stock transfer. The destination stock location of a stock transfer, as one stock location record (include and fields as stockLocations.get takes them).',
	},
	'stockTransfers.getLineItem': {
		riskLevel: 'read',
		description:
			'Retrieve the line item associated to the stock transfer. The line item of a stock transfer, as one line item record (include and fields as lineItems.get takes them).',
	},
	'stockTransfers.getOriginStockLocation': {
		riskLevel: 'read',
		description:
			'Retrieve the origin stock location associated to the stock transfer. The origin stock location of a stock transfer, as one stock location record (include and fields as stockLocations.get takes them).',
	},
	'stockTransfers.getShipment': {
		riskLevel: 'read',
		description:
			'Retrieve the shipment associated to the stock transfer. The shipment of a stock transfer, as one shipment record (include and fields as shipments.get takes them).',
	},
	'stockTransfers.getSku': {
		riskLevel: 'read',
		description:
			'Retrieve the sku associated to the stock transfer. The sku of a stock transfer, as one sku record (include and fields as skus.get takes them).',
	},
	'stockTransfers.getStockReservation': {
		riskLevel: 'read',
		description:
			'Retrieve the stock reservation associated to the stock transfer. The stock reservation of a stock transfer, as one stock reservation record (include and fields as stockReservations.get takes them).',
	},
	'stockTransfers.list': {
		riskLevel: 'read',
		description:
			'List all stock transfers. Each stock transfer has number, sku_code, status, quantity, on_hold_at, picking_at, in_transit_at, completed_at, cancelled_at. Relationships to include: sku, origin_stock_location, destination_stock_location, shipment, line_item, stock_reservation, attachments, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'stockTransfers.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the stock transfer. The attachments of a stock transfer, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'stockTransfers.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the stock transfer. The event stores of a stock transfer, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'stockTransfers.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the stock transfer. The events of a stock transfer, as event records: page, filter and sort them as events.list does.',
	},
	'stockTransfers.update': {
		riskLevel: 'write',
		description:
			'Update a stock transfer. Attributes: number, sku_code, quantity, reference, reference_origin, metadata. Actions (send true): _upcoming (mark this stock transfer as upcoming); _on_hold (put this stock transfer on hold); _picking (start picking this stock transfer); _in_transit (mark this stock transfer as in transit); _complete (complete this stock transfer); _cancel (cancel this stock transfer). Relationships: sku, origin_stock_location, destination_stock_location, shipment, line_item.',
	},
	'stores.create': {
		riskLevel: 'destructive',
		description:
			"Create a store. Attributes: name (required), code, payment_setting_ids, union_payment_settings, shipment_policy, reference, reference_origin, metadata. Relationships: market (required), merchant, stock_location. Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'stores.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a store: Commerce Layer removes it for good (there is no undo).',
	},
	'stores.get': {
		riskLevel: 'read',
		description:
			'Retrieve a store. Returns name, code, payment_setting_ids, union_payment_settings, shipment_policy; include any of market, merchant, stock_location, orders, events, event_stores.',
	},
	'stores.getMarket': {
		riskLevel: 'read',
		description:
			'Retrieve the market associated to the store. The market of a store, as one market record (include and fields as markets.get takes them).',
	},
	'stores.getMerchant': {
		riskLevel: 'read',
		description:
			'Retrieve the merchant associated to the store. The merchant of a store, as one merchant record (include and fields as merchants.get takes them).',
	},
	'stores.getStockLocation': {
		riskLevel: 'read',
		description:
			'Retrieve the stock location associated to the store. The stock location of a store, as one stock location record (include and fields as stockLocations.get takes them).',
	},
	'stores.list': {
		riskLevel: 'read',
		description:
			'List all stores. Each store has name, code, payment_setting_ids, union_payment_settings, shipment_policy. Relationships to include: market, merchant, stock_location, orders, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'stores.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the store. The event stores of a store, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'stores.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the store. The events of a store, as event records: page, filter and sort them as events.list does.',
	},
	'stores.listOrders': {
		riskLevel: 'read',
		description:
			'Retrieve the orders associated to the store. The orders of a store, as order records: page, filter and sort them as orders.list does.',
	},
	'stores.update': {
		riskLevel: 'destructive',
		description:
			"Update a store. Attributes: name, code, payment_setting_ids, union_payment_settings, shipment_policy, reference, reference_origin, metadata. Relationships: market, merchant, stock_location. Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'stripeGateways.create': {
		riskLevel: 'destructive',
		description:
			"Create a stripe gateway. Attributes: name (required), force_payments, idempotency_window_mins, reference, reference_origin, metadata, login (required), publishable_key, connected_account, auto_payments. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (check the credentials against the payment gateway's APIs). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'stripeGateways.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a stripe gateway: Commerce Layer removes it for good (there is no undo).',
	},
	'stripeGateways.get': {
		riskLevel: 'read',
		description:
			'Retrieve a stripe gateway. Returns name, force_payments, idempotency_window_mins, credential_keys, disabled_at, connected_account, auto_payments, webhook_endpoint_id, webhook_endpoint_url; include any of event_stores.',
	},
	'stripeGateways.list': {
		riskLevel: 'read',
		description:
			'List all stripe gateways. Each stripe gateway has name, force_payments, idempotency_window_mins, credential_keys, disabled_at, connected_account, auto_payments, webhook_endpoint_id, webhook_endpoint_url. Relationships to include: event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'stripeGateways.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the stripe gateway. The event stores of a stripe gateway, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'stripeGateways.update': {
		riskLevel: 'destructive',
		description:
			"Update a stripe gateway. Attributes: name, force_payments, idempotency_window_mins, reference, reference_origin, metadata, connected_account, auto_payments. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _check (check the credentials against the payment gateway's APIs); _refresh_webhook_secrets (refresh the gateway webhook endpoint ID and secret); _update_webhooks (sync the gateway webhook endpoint subscribed event topics). Changes how payments are taken: the gateway credentials and settings decide where customers' money goes and whether orders are authorized or captured.",
	},
	'stripePayments.create': {
		riskLevel: 'write',
		description:
			'Create a stripe payment. Attributes: stripe_id, client_secret, options, return_url, receipt_email, reference, reference_origin, metadata. Relationships: order (required).',
	},
	'stripePayments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a stripe payment: Commerce Layer removes it for good (there is no undo).',
	},
	'stripePayments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a stripe payment. Returns stripe_id, connected_account, charge_id, publishable_key, on_behalf_of, transfer_group, options, payment_method, mismatched_amounts, return_url, receipt_email, payment_instrument; include any of order, event_stores.',
	},
	'stripePayments.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the stripe payment. The order of a stripe payment, as one order record (include and fields as orders.get takes them).',
	},
	'stripePayments.list': {
		riskLevel: 'read',
		description:
			'List all stripe payments. Each stripe payment has stripe_id, connected_account, charge_id, publishable_key, on_behalf_of, transfer_group, options, payment_method, mismatched_amounts, return_url, receipt_email, payment_instrument. Relationships to include: order, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'stripePayments.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the stripe payment. The event stores of a stripe payment, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'stripePayments.update': {
		riskLevel: 'write',
		description:
			'Update a stripe payment. Attributes: options, return_url, reference, reference_origin, metadata. Actions (send true): _update (update the created payment intent with fresh order data); _refresh (refresh the payment status, can be used as webhooks fallback logic). Relationships: order.',
	},
	'stripeTaxAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a stripe tax account. Attributes: name (required), reference, reference_origin, metadata, api_key (required), commit_invoice. Relationships: tax_categories. Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses).',
	},
	'stripeTaxAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a stripe tax account: Commerce Layer removes it for good (there is no undo).',
	},
	'stripeTaxAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a stripe tax account. Returns name, type, commit_invoice; include any of markets, attachments, events, event_stores, tax_categories.',
	},
	'stripeTaxAccounts.list': {
		riskLevel: 'read',
		description:
			'List all stripe tax accounts. Each stripe tax account has name, type, commit_invoice. Relationships to include: markets, attachments, events, event_stores, tax_categories. Sorts by any attribute above (`-created_at`).',
	},
	'stripeTaxAccounts.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the stripe tax account. The attachments of a stripe tax account, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'stripeTaxAccounts.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the stripe tax account. The event stores of a stripe tax account, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'stripeTaxAccounts.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the stripe tax account. The events of a stripe tax account, as event records: page, filter and sort them as events.list does.',
	},
	'stripeTaxAccounts.listMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the markets associated to the stripe tax account. The markets of a stripe tax account, as market records: page, filter and sort them as markets.list does.',
	},
	'stripeTaxAccounts.listTaxCategories': {
		riskLevel: 'read',
		description:
			'Retrieve the tax categories associated to the stripe tax account. The tax categories of a stripe tax account, as tax category records: page, filter and sort them as taxCategories.list does.',
	},
	'stripeTaxAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Update a stripe tax account. Attributes: name, reference, reference_origin, metadata, api_key, commit_invoice. Relationships: tax_categories. Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses).',
	},
	'subscriptionModels.create': {
		riskLevel: 'destructive',
		description:
			'Create a subscription model. Attributes: name (required), strategy, frequencies (required), auto_activate, auto_cancel, reference, reference_origin, metadata. Changes how orders turn into recurring subscriptions (frequencies, automatic activation and cancellation) for every order placed with it.',
	},
	'subscriptionModels.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a subscription model: Commerce Layer removes it for good (there is no undo).',
	},
	'subscriptionModels.get': {
		riskLevel: 'read',
		description:
			'Retrieve a subscription model. Returns name, strategy, frequencies, auto_activate, auto_cancel; include any of markets, order_subscriptions, attachments, event_stores.',
	},
	'subscriptionModels.list': {
		riskLevel: 'read',
		description:
			'List all subscription models. Each subscription model has name, strategy, frequencies, auto_activate, auto_cancel. Relationships to include: markets, order_subscriptions, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'subscriptionModels.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the subscription model. The attachments of a subscription model, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'subscriptionModels.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the subscription model. The event stores of a subscription model, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'subscriptionModels.listMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the markets associated to the subscription model. The markets of a subscription model, as market records: page, filter and sort them as markets.list does.',
	},
	'subscriptionModels.listOrderSubscriptions': {
		riskLevel: 'read',
		description:
			'Retrieve the order subscriptions associated to the subscription model. The order subscriptions of a subscription model, as order subscription records: page, filter and sort them as orderSubscriptions.list does.',
	},
	'subscriptionModels.update': {
		riskLevel: 'destructive',
		description:
			'Update a subscription model. Attributes: name, strategy, frequencies, auto_activate, auto_cancel, reference, reference_origin, metadata. Changes how orders turn into recurring subscriptions (frequencies, automatic activation and cancellation) for every order placed with it.',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Create a tag. Attributes: name (required), reference, reference_origin, metadata.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a tag: Commerce Layer removes it for good (there is no undo).',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Retrieve a tag. Returns name; include any of event_stores.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'List all tags. Each tag has name. Relationships to include: event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'tags.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the tag. The event stores of a tag, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'tags.update': {
		riskLevel: 'write',
		description:
			'Update a tag. Attributes: name, reference, reference_origin, metadata.',
	},
	'talonOneAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a talon one account. Attributes: name (required), manage_gift_cards, options, reference, reference_origin, metadata, api_key (required), baseurl (required). Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'talonOneAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a talon one account: Commerce Layer removes it for good (there is no undo).',
	},
	'talonOneAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a talon one account. Returns name, type, manage_gift_cards, options, api_endpoint; include any of markets, discount_engine_items, attachments, event_stores.',
	},
	'talonOneAccounts.list': {
		riskLevel: 'read',
		description:
			'List all talon one accounts. Each talon one account has name, type, manage_gift_cards, options, api_endpoint. Relationships to include: markets, discount_engine_items, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'talonOneAccounts.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the talon one account. The attachments of a talon one account, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'talonOneAccounts.listDiscountEngineItems': {
		riskLevel: 'read',
		description:
			'Retrieve the discount engine items associated to the talon one account. The discount engine items of a talon one account, as discount engine item records: page, filter and sort them as discountEngineItems.list does.',
	},
	'talonOneAccounts.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the talon one account. The event stores of a talon one account, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'talonOneAccounts.listMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the markets associated to the talon one account. The markets of a talon one account, as market records: page, filter and sort them as markets.list does.',
	},
	'talonOneAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Update a talon one account. Attributes: name, manage_gift_cards, options, reference, reference_origin, metadata, api_key, baseurl. Changes the discounts customers get: a promotion, rule or coupon takes money off matching orders for whoever meets it.',
	},
	'taxCalculators.get': {
		riskLevel: 'read',
		description:
			'Retrieve a tax calculator. Returns name, type; include any of markets, attachments, events, event_stores.',
	},
	'taxCalculators.list': {
		riskLevel: 'read',
		description:
			'List all tax calculators. Each tax calculator has name, type. Relationships to include: markets, attachments, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'taxCalculators.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the tax calculator. The attachments of a tax calculator, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'taxCalculators.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the tax calculator. The event stores of a tax calculator, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'taxCalculators.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the tax calculator. The events of a tax calculator, as event records: page, filter and sort them as events.list does.',
	},
	'taxCalculators.listMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the markets associated to the tax calculator. The markets of a tax calculator, as market records: page, filter and sort them as markets.list does.',
	},
	'taxCategories.create': {
		riskLevel: 'destructive',
		description:
			'Create a tax category. Attributes: code (required), sku_code, reference, reference_origin, metadata. Relationships: sku (required), tax_calculator (required). Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses).',
	},
	'taxCategories.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a tax category: Commerce Layer removes it for good (there is no undo).',
	},
	'taxCategories.get': {
		riskLevel: 'read',
		description:
			'Retrieve a tax category. Returns code, sku_code; include any of sku, tax_calculator, attachments, event_stores.',
	},
	'taxCategories.getSku': {
		riskLevel: 'read',
		description:
			'Retrieve the sku associated to the tax category. The sku of a tax category, as one sku record (include and fields as skus.get takes them).',
	},
	'taxCategories.list': {
		riskLevel: 'read',
		description:
			'List all tax categories. Each tax category has code, sku_code. Relationships to include: sku, tax_calculator, attachments, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'taxCategories.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the tax category. The attachments of a tax category, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'taxCategories.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the tax category. The event stores of a tax category, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'taxCategories.update': {
		riskLevel: 'destructive',
		description:
			'Update a tax category. Attributes: code, sku_code, reference, reference_origin, metadata. Relationships: sku. Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses).',
	},
	'taxRules.create': {
		riskLevel: 'destructive',
		description:
			'Create a tax rule. Attributes: name (required), tax_rate, freight_taxable, gift_card_taxable, adjustment_taxable, country_code_regex, not_country_code_regex, state_code_regex, not_state_code_regex, zip_code_regex, not_zip_code_regex, reference, reference_origin, metadata. Relationships: manual_tax_calculator (required). Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses).',
	},
	'taxRules.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a tax rule: Commerce Layer removes it for good (there is no undo).',
	},
	'taxRules.get': {
		riskLevel: 'read',
		description:
			'Retrieve a tax rule. Returns name, tax_rate, freight_taxable, gift_card_taxable, adjustment_taxable, breakdown, country_code_regex, not_country_code_regex, state_code_regex, not_state_code_regex, zip_code_regex, not_zip_code_regex; include any of manual_tax_calculator, event_stores.',
	},
	'taxRules.getManualTaxCalculator': {
		riskLevel: 'read',
		description:
			'Retrieve the manual tax calculator associated to the tax rule. The manual tax calculator of a tax rule, as one manual tax calculator record (include and fields as manualTaxCalculators.get takes them).',
	},
	'taxRules.list': {
		riskLevel: 'read',
		description:
			'List all tax rules. Each tax rule has name, tax_rate, freight_taxable, gift_card_taxable, adjustment_taxable, breakdown, country_code_regex, not_country_code_regex, state_code_regex, not_state_code_regex, zip_code_regex, not_zip_code_regex. Relationships to include: manual_tax_calculator, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'taxRules.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the tax rule. The event stores of a tax rule, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'taxRules.update': {
		riskLevel: 'destructive',
		description:
			'Update a tax rule. Attributes: name, tax_rate, freight_taxable, gift_card_taxable, adjustment_taxable, country_code_regex, not_country_code_regex, state_code_regex, not_state_code_regex, zip_code_regex, not_zip_code_regex, reference, reference_origin, metadata. Relationships: manual_tax_calculator. Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses).',
	},
	'taxjarAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a taxjar account. Attributes: name (required), reference, reference_origin, metadata, api_key (required). Relationships: tax_categories. Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses).',
	},
	'taxjarAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a taxjar account: Commerce Layer removes it for good (there is no undo).',
	},
	'taxjarAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a taxjar account. Returns name, type; include any of markets, attachments, events, event_stores, tax_categories.',
	},
	'taxjarAccounts.list': {
		riskLevel: 'read',
		description:
			'List all taxjar accounts. Each taxjar account has name, type. Relationships to include: markets, attachments, events, event_stores, tax_categories. Sorts by any attribute above (`-created_at`).',
	},
	'taxjarAccounts.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the taxjar account. The attachments of a taxjar account, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'taxjarAccounts.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the taxjar account. The event stores of a taxjar account, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'taxjarAccounts.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the taxjar account. The events of a taxjar account, as event records: page, filter and sort them as events.list does.',
	},
	'taxjarAccounts.listMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the markets associated to the taxjar account. The markets of a taxjar account, as market records: page, filter and sort them as markets.list does.',
	},
	'taxjarAccounts.listTaxCategories': {
		riskLevel: 'read',
		description:
			'Retrieve the tax categories associated to the taxjar account. The tax categories of a taxjar account, as tax category records: page, filter and sort them as taxCategories.list does.',
	},
	'taxjarAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Update a taxjar account. Attributes: name, reference, reference_origin, metadata, api_key. Relationships: tax_categories. Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses).',
	},
	'transactions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a transaction. Returns number, type, payment_method_type, currency_code, amount_cents, amount_float, formatted_amount, succeeded, message, error_code, error_detail, token, gateway_transaction_id, additional_data; include any of order, payment_source, attachments, events, event_stores.',
	},
	'transactions.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the transaction. The order of a transaction, as one order record (include and fields as orders.get takes them).',
	},
	'transactions.list': {
		riskLevel: 'read',
		description:
			'List all transactions. Each transaction has number, type, payment_method_type, currency_code, amount_cents, amount_float, formatted_amount, succeeded, message, error_code, error_detail, token, gateway_transaction_id, additional_data. Relationships to include: order, payment_source, attachments, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'transactions.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the transaction. The attachments of a transaction, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'transactions.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the transaction. The event stores of a transaction, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'transactions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the transaction. The events of a transaction, as event records: page, filter and sort them as events.list does.',
	},
	'vertexAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a vertex account. Attributes: name (required), reference, reference_origin, metadata, kind, baseurl, audience, client_id (required), client_secret (required), commit_invoice. Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses).',
	},
	'vertexAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a vertex account: Commerce Layer removes it for good (there is no undo).',
	},
	'vertexAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a vertex account. Returns name, type, kind, baseurl, audience, client_id, api_endpoint, commit_invoice, token_expires_at; include any of markets, attachments, events, event_stores.',
	},
	'vertexAccounts.list': {
		riskLevel: 'read',
		description:
			'List all vertex accounts. Each vertex account has name, type, kind, baseurl, audience, client_id, api_endpoint, commit_invoice, token_expires_at. Relationships to include: markets, attachments, events, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'vertexAccounts.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the vertex account. The attachments of a vertex account, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'vertexAccounts.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the vertex account. The event stores of a vertex account, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'vertexAccounts.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the vertex account. The events of a vertex account, as event records: page, filter and sort them as events.list does.',
	},
	'vertexAccounts.listMarkets': {
		riskLevel: 'read',
		description:
			'Retrieve the markets associated to the vertex account. The markets of a vertex account, as market records: page, filter and sort them as markets.list does.',
	},
	'vertexAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Update a vertex account. Attributes: name, reference, reference_origin, metadata, kind, baseurl, audience, client_id, client_secret, commit_invoice. Actions (send true): _refresh_token (manually refresh the access token). Changes how taxes are calculated on every order from then on (tax rates, exemptions and the tax service credentials Commerce Layer uses).',
	},
	'voids.get': {
		riskLevel: 'read',
		description:
			'Retrieve a void. Returns number, type, payment_method_type, currency_code, amount_cents, amount_float, formatted_amount, succeeded, message, error_code, error_detail, token, gateway_transaction_id, additional_data; include any of order, payment_source, attachments, events, event_stores, reference_authorization.',
	},
	'voids.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the void. The order of a void, as one order record (include and fields as orders.get takes them).',
	},
	'voids.getReferenceAuthorization': {
		riskLevel: 'read',
		description:
			'Retrieve the reference authorization associated to the void. The reference authorization of a void, as one authorization record (include and fields as authorizations.get takes them).',
	},
	'voids.list': {
		riskLevel: 'read',
		description:
			'List all voids. Each void has number, type, payment_method_type, currency_code, amount_cents, amount_float, formatted_amount, succeeded, message, error_code, error_detail, token, gateway_transaction_id, additional_data. Relationships to include: order, payment_source, attachments, events, event_stores, reference_authorization. Sorts by any attribute above (`-created_at`).',
	},
	'voids.listAttachments': {
		riskLevel: 'read',
		description:
			'Retrieve the attachments associated to the void. The attachments of a void, as attachment records: page, filter and sort them as attachments.list does.',
	},
	'voids.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the void. The event stores of a void, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'voids.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the events associated to the void. The events of a void, as event records: page, filter and sort them as events.list does.',
	},
	'voids.update': {
		riskLevel: 'destructive',
		description:
			"Update a void. Attributes: succeeded, reference, reference_origin, metadata. Actions (send true): _forward (forward a stuck transaction to succeeded and update associated order states accordingly). _forward marks a stuck void succeeded and updates the order's payment status.",
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			"Create a webhook. Attributes: name, topic (required), callback_url (required), include_resources, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled). Commerce Layer sends every event of the topic, with the resource's data (customer names, emails, addresses, orders), to callback_url from then on. The answer leaves out the webhook's shared secret: copy it from the dashboard into the tenant's webhook secret.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a webhook: Commerce Layer removes it for good (there is no undo).',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Retrieve a webhook. Returns name, topic, callback_url, include_resources, disabled_at, circuit_state, circuit_failure_count; include any of last_event_callbacks, event_stores.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'List all webhooks. Each webhook has name, topic, callback_url, include_resources, disabled_at, circuit_state, circuit_failure_count. Relationships to include: last_event_callbacks, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'webhooks.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the webhook. The event stores of a webhook, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'webhooks.listLastEventCallbacks': {
		riskLevel: 'read',
		description:
			'Retrieve the last event callbacks associated to the webhook. The last event callbacks of a webhook, as event callback records: page, filter and sort them as eventCallbacks.list does.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			"Update a webhook. Attributes: name, topic, callback_url, include_resources, reference, reference_origin, metadata. Actions (send true): _disable (mark this resource as disabled); _enable (mark this resource as enabled); _reset_circuit (reset the circuit breaker associated to this resource to 'closed' state and zero failures count). Commerce Layer sends every event of the topic, with the resource's data (customer names, emails, addresses, orders), to callback_url from then on. The answer leaves out the webhook's shared secret: copy it from the dashboard into the tenant's webhook secret.",
	},
	'wireTransfers.create': {
		riskLevel: 'write',
		description:
			'Create a wire transfer. Attributes: reference, reference_origin, metadata. Relationships: order (required).',
	},
	'wireTransfers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a wire transfer: Commerce Layer removes it for good (there is no undo).',
	},
	'wireTransfers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a wire transfer. Returns payment_instrument; include any of order, event_stores.',
	},
	'wireTransfers.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve the order associated to the wire transfer. The order of a wire transfer, as one order record (include and fields as orders.get takes them).',
	},
	'wireTransfers.list': {
		riskLevel: 'read',
		description:
			'List all wire transfers. Each wire transfer has payment_instrument. Relationships to include: order, event_stores. Sorts by any attribute above (`-created_at`).',
	},
	'wireTransfers.listEventStores': {
		riskLevel: 'read',
		description:
			'Retrieve the event stores associated to the wire transfer. The event stores of a wire transfer, as event store records: page, filter and sort them as eventStores.list does.',
	},
	'wireTransfers.update': {
		riskLevel: 'write',
		description:
			'Update a wire transfer. Attributes: reference, reference_origin, metadata. Relationships: order.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof commercelayerEndpointsNested
>;
